import express from 'express';
import type { Request, Response, NextFunction } from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import crypto from 'crypto';
import fs from 'fs';
import { Type } from '@google/genai';
import {
  consultarTierAssinaturaFirestoreViaRest,
  consultarAssinaturaFirestore,
  executarAcaoAdminFirestoreViaRest,
  extrairAtualizacaoAssinaturaStripe,
  LOOKUP_KEY_POR_PLANO,
  montarCatalogoPlanosStripe,
  type CatalogoPlanosStripe,
  resolverUrlBaseAppSeguro,
  sincronizarAssinaturaFirestoreViaRest,
  type FirestoreRestConfig,
} from './src/utils/stripeWebhookSync.ts';
import {
  GEMINI_MODEL_PADRAO,
  GerenciadorCotaDiariaIA,
  gerarRespostaIAComFallback,
  type MensagemChatIA,
  type TierCotaIA,
} from './src/utils/aiProvider.ts';
import { obterHeadersSegurancaProducao, sanitizarTextoEntradaIA } from './src/utils/securityHardening.ts';
import { validarRequisicaoAcaoAdmin } from './src/utils/adminPrivileges.ts';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.disable('x-powered-by');
app.set('trust proxy', 1);
const PORT = process.env.PORT ? parseInt(process.env.PORT, 10) : 3000;

const PERMITIR_IFRAME_PREVIEW =
  process.env.NODE_ENV !== 'production' ||
  /^https:\/\/ais-(dev|pre)-/i.test(process.env.APP_URL || '');

app.use((req: Request, res: Response, next: NextFunction) => {
  const ehHttps =
    req.secure ||
    String(req.headers['x-forwarded-proto'] || '').split(',')[0].trim() === 'https' ||
    process.env.NODE_ENV === 'production';
  const headers = obterHeadersSegurancaProducao(ehHttps, {
    permitirIframePreview: PERMITIR_IFRAME_PREVIEW,
  });
  for (const [k, v] of Object.entries(headers)) {
    if (v) res.setHeader(k, v);
  }
  next();
});

const webhooksProcessados = new Set<string>();

function comparacaoSegura(a: string, b: string): boolean {
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

const EVENTOS_STRIPE_RELEVANTES = new Set([
  'checkout.session.completed',
  'checkout.session.async_payment_succeeded',
  'checkout.session.async_payment_failed',
  'invoice.payment_succeeded',
  'invoice.payment_failed',
  'customer.subscription.created',
  'customer.subscription.updated',
  'customer.subscription.deleted',
  'mandate.updated',
]);

// Webhook Stripe precisa do corpo bruto (raw body) ANTES de express.json() para validar HMAC-SHA256
app.post(
  '/api/billing/webhook/stripe',
  express.raw({ type: 'application/json', limit: '128kb' }),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const secret = process.env.STRIPE_WEBHOOK_SECRET || '';
      const sigHeader = String(req.headers['stripe-signature'] || '');
      if (!secret || !sigHeader || !Buffer.isBuffer(req.body)) {
        return res.status(401).json({ error: 'Assinatura Stripe ausente ou webhook não configurado.' });
      }

      const parts: Record<string, string[]> = Object.create(null);
      for (const piece of sigHeader.split(',')) {
        const idx = piece.indexOf('=');
        if (idx === -1) continue;
        const k = piece.slice(0, idx).trim();
        const v = piece.slice(idx + 1).trim();
        if (!k) continue;
        if (!parts[k]) parts[k] = [];
        parts[k].push(v);
      }

      const ts = parts.t?.[0] || '';
      const assinaturas = parts.v1 || [];
      const tsNum = Number(ts);
      if (!ts || !Number.isFinite(tsNum) || assinaturas.length === 0) {
        return res.status(401).json({ error: 'Cabeçalho Stripe-Signature inválido.' });
      }

      // Proteção contra replay attack: tolerância de 5 minutos
      const agoraSeg = Math.floor(Date.now() / 1000);
      if (Math.abs(agoraSeg - tsNum) > 300) {
        return res.status(401).json({ error: 'Assinatura Stripe expirada.' });
      }

      const signedPayload = `${ts}.${req.body.toString('utf8')}`;
      const expected = crypto.createHmac('sha256', secret).update(signedPayload).digest('hex');
      const valido = assinaturas.some((sig) => comparacaoSegura(expected, sig));

      if (!valido) {
        return res.status(401).json({ error: 'Assinatura HMAC Stripe inválida.' });
      }

      let event: { id?: string; type?: string; created?: number; data?: { object?: Record<string, unknown> } };
      try {
        event = JSON.parse(req.body.toString('utf8'));
      } catch {
        return res.status(400).json({ error: 'Payload Stripe JSON inválido.' });
      }

      const eventId = String(event.id || '');
      if (eventId && webhooksProcessados.has(`stripe:${eventId}`)) {
        return res.json({ received: true, duplicate: true });
      }

      const eventType = String(event.type || 'unknown');
      let synced = false;
      if (EVENTOS_STRIPE_RELEVANTES.has(eventType)) {
        console.log('Webhook Stripe relevante autenticado:', eventType, eventId);
        const catalogo = await obterCatalogoPlanosStripe();
        const atualizacao = extrairAtualizacaoAssinaturaStripe(event, new Date(), catalogo);
        const firestoreConfig = obterConfigFirestoreAdmin();
        if (atualizacao && !firestoreConfig) {
          console.error(
            'Webhook Stripe recebido sem FIREBASE_METACONCURSOS_SERVICE_ACCOUNT_JSON configurada; retornando 503 para reenvio automático.'
          );
          return res.status(503).json({
            error: 'Sincronização com Firestore indisponível no servidor.',
          });
        }
        if (atualizacao && firestoreConfig) {
          try {
            const resultado = await sincronizarAssinaturaFirestoreViaRest(atualizacao, firestoreConfig);
            synced = resultado.synced;
            if (atualizacao.planoMetadataDesatualizado && atualizacao.planId && atualizacao.gatewaySubscriptionId) {
              await alinharPlanoMetadataAssinaturaStripe(atualizacao.gatewaySubscriptionId, atualizacao.planId);
            }
            if (resultado.uid) cacheTierUsuarioIA.delete(resultado.uid);
            if (resultado.reason === 'uid_not_found' || resultado.reason === 'missing_email_for_create') {
              return res.status(503).json({ error: 'Aguardando vínculo do pagamento com a conta.' });
            }
          } catch (err: any) {
            console.error('Falha ao sincronizar webhook Stripe no Firestore:', err?.message || err);
            return res.status(500).json({ error: 'Falha temporária ao sincronizar assinatura.' });
          }
        }
      }

      if (eventId) {
        webhooksProcessados.add(`stripe:${eventId}`);
        if (webhooksProcessados.size > 2000) webhooksProcessados.clear();
      }

      return res.json({ received: true, type: eventType, synced });
    } catch (err) {
      return next(err);
    }
  }
);

app.use(express.json({ limit: '64kb' }));

function sanitizarUrlHttp(url: unknown): string | null {
  if (typeof url !== 'string') return null;
  const limpa = url.trim();
  if (!limpa || limpa.length > 2048) return null;
  try {
    const parsed = new URL(limpa);
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
      return null;
    }
    return parsed.toString();
  } catch {
    return null;
  }
}

function redigirSegredosStripe(texto: string, maxLen = 140): string {
  return texto
    .replace(/(sk|rk|pk|whsec)_[a-zA-Z0-9_]+/g, '[redacted]')
    .replace(/[\r\n\t]+/g, ' ')
    .trim()
    .slice(0, maxLen);
}

function sanitizarTextoCurto(valor: unknown, padrao: string, maxLen = 120): string {
  if (typeof valor !== 'string') return padrao;
  const limpo = sanitizarTextoEntradaIA(valor, maxLen * 2).replace(/[\r\n\t]+/g, ' ').trim();
  return limpo ? limpo.slice(0, maxLen) : padrao;
}

const CHAVES_PROIBIDAS_OBJ = new Set(['__proto__', 'constructor', 'prototype']);

function sanitizarMapaStringServidor(valor: unknown, maxLen = 600): Record<string, string> | undefined {
  if (!valor || typeof valor !== 'object' || Array.isArray(valor)) return undefined;
  const out: Record<string, string> = {};
  for (const [k, v] of Object.entries(valor as Record<string, unknown>)) {
    if (CHAVES_PROIBIDAS_OBJ.has(k) || typeof v !== 'string') continue;
    const limpo = v.trim().slice(0, maxLen);
    if (limpo) out[k.slice(0, 12)] = limpo;
  }
  return Object.keys(out).length > 0 ? out : undefined;
}

function criarRateLimiter(maxRequisicoes: number, janelaMs: number) {
  const registros = new Map<string, number[]>();
  return (req: Request, res: Response, next: NextFunction) => {
    const ip = String(req.ip || req.socket.remoteAddress || 'unknown');
    const agora = Date.now();
    const recentes = (registros.get(ip) || []).filter((ts) => agora - ts < janelaMs);
    if (recentes.length >= maxRequisicoes) {
      return res.status(429).json({
        error: 'Limite temporário de requisições de IA atingido. Aguarde alguns minutos e tente novamente.',
      });
    }
    recentes.push(agora);
    registros.set(ip, recentes);
    if (registros.size > 500) {
      for (const [chave, lista] of registros.entries()) {
        if (lista.every((ts) => agora - ts >= janelaMs)) registros.delete(chave);
      }
    }
    return next();
  };
}

const limitarRotasIA = criarRateLimiter(40, 5 * 60 * 1000);

const ADMIN_EMAILS_SET = new Set(['brennoaugusto2012@gmail.com']);

function ehAdminEmailServidor(email?: string | null): boolean {
  return Boolean(email && ADMIN_EMAILS_SET.has(email.trim().toLowerCase()));
}

type RequestComAuth = Request & { authUser?: { uid: string; email?: string; emailVerified?: boolean } };

async function exigirUsuarioAutenticado(
  req: Request,
  res: Response,
  next: NextFunction
) {
  const tokenUser = await verificarFirebaseIdToken(req);
  if (!tokenUser) {
    return res.status(401).json({
      error: 'Autenticação obrigatória. Faça login para utilizar este recurso.',
    });
  }
  (req as RequestComAuth).authUser = tokenUser;
  return next();
}

const cotaDiariaIA = new GerenciadorCotaDiariaIA({
  trial: Number(process.env.AI_DAILY_QUOTA_TRIAL) || 15,
  paid: Number(process.env.AI_DAILY_QUOTA_PAID) || 80,
  admin: 500,
});

const cacheTierUsuarioIA = new Map<string, { tier: TierCotaIA; expiraEm: number }>();

async function resolverTierUsuarioIA(
  uid: string,
  email?: string,
  emailVerified?: boolean
): Promise<TierCotaIA> {
  if (emailVerified && ehAdminEmailServidor(email)) return 'admin';
  const agora = Date.now();
  const cached = cacheTierUsuarioIA.get(uid);
  if (cached && agora < cached.expiraEm) {
    return cached.tier;
  }

  let tier: TierCotaIA = 'trial';
  const fsConfig = obterConfigFirestoreAdmin();
  if (fsConfig) {
    try {
      tier = await consultarTierAssinaturaFirestoreViaRest(uid, fsConfig);
    } catch (err) {
      console.warn('[IA] Falha ao consultar tier no Firestore, aplicando cota trial:', (err as Error)?.message);
    }
  }

  cacheTierUsuarioIA.set(uid, { tier, expiraEm: agora + 5 * 60 * 1000 });
  if (cacheTierUsuarioIA.size > 1000) {
    for (const [k, v] of cacheTierUsuarioIA.entries()) {
      if (agora >= v.expiraEm) cacheTierUsuarioIA.delete(k);
    }
  }
  return tier;
}

function obterConfigProvedorIA() {
  const geminiApiKey = (process.env.GEMINI_API_KEY || '').trim();
  const groqApiKey = (process.env.GROQ_API_KEY || '').trim();
  const geminiModel = (process.env.GEMINI_MODEL || '').trim() || GEMINI_MODEL_PADRAO;
  const groqModelEnv = (process.env.GROQ_MODEL || '').trim();
  return {
    geminiApiKey,
    geminiModel,
    groqApiKey,
    groqModels: groqModelEnv ? [groqModelEnv] : undefined,
    disponivel: Boolean(geminiApiKey || groqApiKey),
  };
}

async function consumirCotaDiariaIA(
  req: Request,
  res: Response
): Promise<{ uid: string; permitido: boolean }> {
  const authUser = (req as RequestComAuth).authUser;
  const uid = authUser?.uid || req.ip || 'anon';
  const tier = await resolverTierUsuarioIA(uid, authUser?.email, authUser?.emailVerified);
  const statusCota = cotaDiariaIA.consumir(uid, tier);

  res.setHeader('X-AI-Quota-Limit', String(statusCota.limite));
  res.setHeader('X-AI-Quota-Remaining', String(statusCota.restante));
  res.setHeader('X-AI-Quota-Tier', statusCota.tier);

  if (!statusCota.permitido) {
    res.status(429).json({
      error:
        statusCota.tier === 'trial'
          ? `Você atingiu sua cota diária de IA (${statusCota.usado}/${statusCota.limite} no teste grátis). Assine um plano para liberar até ${cotaDiariaIA.obterLimite('paid')} consultas/dia ou volte amanhã.`
          : `Você atingiu sua cota diária de IA (${statusCota.usado}/${statusCota.limite}). Sua cota será renovada automaticamente às 00h (horário de Brasília).`,
      quota: statusCota,
    });
    return { uid, permitido: false };
  }

  return { uid, permitido: true };
}

// Rota de Health Check
app.get('/api/health', (_req: Request, res: Response) => {
  const iaCfg = obterConfigProvedorIA();
  res.json({
    status: 'ok',
    aiAvailable: iaCfg.disponivel,
    aiProviders: {
      gemini: Boolean(iaCfg.geminiApiKey),
      groq: Boolean(iaCfg.groqApiKey),
    },
    geminiModel: iaCfg.geminiModel,
    timestamp: new Date().toISOString(),
  });
});

// Endpoint do Tutor Inteligente com Gemini estável + fallback automático Groq + cota diária
app.post('/api/tutor/chat', exigirUsuarioAutenticado, limitarRotasIA, async (req: Request, res: Response) => {
  let cotaConsumidaUid: string | null = null;
  try {
    const { messages, context } = req.body || {};

    if (!messages || !Array.isArray(messages) || messages.length === 0) {
      return res.status(400).json({ error: 'Histórico de mensagens é obrigatório.' });
    }

    const mensagensValidadas: MensagemChatIA[] = messages
      .slice(-20)
      .filter(
        (m: unknown): m is { role: string; content: string } =>
          !!m &&
          typeof m === 'object' &&
          typeof (m as Record<string, unknown>).content === 'string' &&
          (m as Record<string, string>).content.trim().length > 0
      )
      .map((m): MensagemChatIA => ({
        role: m.role === 'assistant' ? 'assistant' : 'user',
        content: sanitizarTextoEntradaIA(m.content, 2000),
      }))
      .filter((m) => m.content.length > 0);

    if (mensagensValidadas.length === 0) {
      return res.status(400).json({ error: 'Nenhuma mensagem de texto válida foi enviada.' });
    }

    const iaCfg = obterConfigProvedorIA();
    if (!iaCfg.disponivel) {
      return res.status(503).json({
        error:
          'O Tutor Pedagógico IA requer GEMINI_API_KEY ou GROQ_API_KEY configurada. Enquanto isso, você pode estudar toda a Teoria Completa, Aulas e Banco de Questões offline.',
      });
    }

    const cota = await consumirCotaDiariaIA(req, res);
    if (!cota.permitido) return;
    cotaConsumidaUid = cota.uid;

    const contextoSeguro =
      context && typeof context === 'object' && !Array.isArray(context)
        ? JSON.stringify({
            concurso: sanitizarTextoCurto((context as Record<string, unknown>).concurso, '', 120),
            banca: sanitizarTextoCurto((context as Record<string, unknown>).banca, '', 80),
            secaoAtual: sanitizarTextoCurto((context as Record<string, unknown>).secaoAtual, '', 80),
          })
        : '';

    const systemInstruction = `Você é o Tutor Especialista em Concursos Públicos da plataforma MetaConcursos, focado na preparação nacional de **151 carreiras em todos os 26 estados + DF**:
- Polícias Militares (PM) e Corpos de Bombeiros Militares (CBM) — Soldado e Oficiais (CFO) de todos os 26 estados + DF
- Forças Armadas: ESA (Exército), EEAR (Aeronáutica), EsPCEx (Cadete Exército) e CFN (Fuzileiro Naval / Marinha)
- Carreiras Federais e Rodoviárias: Polícia Federal (PF), Polícia Rodoviária Federal (PRF) e Polícia Penal Federal (SENAPPEN)
- Polícias Penais estaduais (27 UFs), PCMA, PC-TO, Guarda Municipal de Imperatriz/MA, SETRAN Imperatriz, DETRAN/SUTRAN e Técnico de Enfermagem (Imperatriz/MA)
- Principais bancas atendidas: CEBRASPE/CESPE, FGV, FCC, VUNESP, IBFC, IDECAN, Instituto AOCP, FUNDATEC, SELECON, FSADU, UEMA/PAES, NUCEPE/UESPI, IADES, QUADRIX, DECEx/Exército, DEPENS/FAB e CPESPM/Marinha.

Diretrizes obrigatórias de resposta:
- Seja didático, conciso, preciso e formal, porém acessível.
- Ao responder sobre Direito Penal, Processual Penal, LEP ou CPM/CPPM, mencione os artigos atualizados (CP, CPP, Pacote Anticrime Lei 13.964/19, Lei 14.843/24, Lei 14.994/24, Lei 14.751/23, Lei 13.967/19) e Súmulas Vinculantes do STF/STJ.
- Ao responder sobre Forças Armadas (ESA, EEAR, EsPCEx, CFN), inclua o Estatuto dos Militares (Lei 6.880/80), RDE (Dec. 4.346/02), Art. 142 CF e o estilo objetivo/exatas da banca correspondente.
- Ao responder sobre Crase ou Português, aplique a regra gramatical clara e cite a pegadinha clássica da banca correspondente.
- Ao responder sobre o Código de Trânsito Brasileiro (CTB, Lei 14.599/23) e Resoluções CONTRAN (918/22, 973/22, 985/22 MBFT, 996/23, 1.031/26), diferencie medidas administrativas de penalidades e indique enquadramentos do MBFT.
- Ao responder sobre Técnico de Enfermagem, SUS e Saúde Pública, cite a CF/88 (arts. 196-200), Leis 8.080/90 e 8.142/90, Lei 7.498/86, Código de Ética COFEN 564/2017, Piso da Enfermagem (Lei 14.434/22), PNI/rede de frio, biossegurança (NR-32), urgência/emergência (AHA/BLS) e demonstre o passo a passo de cálculos de medicação e gotejamento.
- Ao responder sobre Contabilidade (CPC/Lei 6.404/76), Estatística ou TI Avançada PF (SQL, Redes, Python), apresente o passo a passo objetivo.
- Quando houver novidades sobre concursos, vagas, editais ou legislação recente, utilize as informações atualizadas da ferramenta Google Search.
${contextoSeguro ? `Contexto atual de estudo do aluno: ${contextoSeguro}` : ''}`;

    // Chamada ao Gemini estável com Google Search Grounding e fallback automático para Groq
    const resultadoIA = await gerarRespostaIAComFallback(iaCfg, {
      systemInstruction,
      messages: mensagensValidadas,
      enableGoogleSearch: true,
    });

    const reply = resultadoIA.text || 'Não foi possível gerar a resposta no momento.';
    return res.json({
      reply,
      sources: resultadoIA.sources,
      provider: resultadoIA.provider,
    });
  } catch (err: any) {
    if (cotaConsumidaUid) cotaDiariaIA.estornar(cotaConsumidaUid);
    console.error('Erro na chamada ao Tutor IA:', err?.message || err);
    return res.status(502).json({
      error:
        'Não foi possível consultar o Tutor IA agora. Tente novamente em instantes.',
    });
  }
});

// Endpoint de Pesquisa e Recorte Original de Provas (Gemini Grounding + fallback Groq + cota diária)
app.post('/api/provas/pesquisar-recortar', exigirUsuarioAutenticado, limitarRotasIA, async (req: Request, res: Response) => {
  let cotaConsumidaUid: string | null = null;
  try {
    const body = req.body && typeof req.body === 'object' ? req.body : {};
    const banca = sanitizarTextoCurto(body.banca, 'CEBRASPE / CESPE', 100);
    const orgao = sanitizarTextoCurto(body.orgao, 'Polícia Civil do Maranhão (PCMA)', 140);
    const cargo = sanitizarTextoCurto(body.cargo, 'Oficial Investigador de Polícia', 120);
    const anoNumero = Number(body.ano);
    const ano =
      Number.isFinite(anoNumero) && anoNumero >= 1990 && anoNumero <= 2030
        ? Math.trunc(anoNumero)
        : 2018;
    const disciplina = sanitizarTextoCurto(body.disciplina, 'Direito Processual Penal', 120);
    const formato = body.formato === 'CERTO_ERRADO' ? 'CERTO_ERRADO' : 'MULTIPLA_ESCOLHA';
    const qtdSegura = Math.min(10, Math.max(1, Math.trunc(Number(body.quantidade)) || 5));

    const iaCfg = obterConfigProvedorIA();
    if (!iaCfg.geminiApiKey) {
      return res.status(503).json({
        error:
          'A pesquisa online está indisponível. Use o banco local ou cole as questões no recortador manual.',
      });
    }

    const cota = await consumirCotaDiariaIA(req, res);
    if (!cota.permitido) return;
    cotaConsumidaUid = cota.uid;

    const promptPesquisa = `Pesquise na web questões REAIS e ORIGINAIS (ou, quando indisponível na íntegra, recortes fidedignos ao caderno oficial) da prova:
- Banca: ${banca}
- Órgão / Concurso: ${orgao}
- Cargo: ${cargo}
- Ano de referência: ${ano}
- Disciplina foco: ${disciplina}
- Formato desejado: ${formato === 'CERTO_ERRADO' ? 'Certo / Errado (2 alternativas: letra C texto CERTO, letra E texto ERRADO)' : 'Múltipla Escolha (alternativas A, B, C, D ou A, B, C, D, E conforme o padrão original da banca)'}
- Quantidade exata de questões: ${qtdSegura}

REGRAS ESTRITAS:
1. Use a busca na web para localizar questões reais, cadernos de prova, gabaritos definitivos e fundamentos legais atualizados dessa banca e prova.
2. Retorne APENAS um JSON válido (sem texto antes ou depois, sem blocos markdown \`\`\`json) seguindo exatamente esta estrutura:
{
  "resumoPesquisa": "Breve descrição do caderno/prova localizada e critério de recorte.",
  "questoes": [
    {
      "numeroOriginal": 1,
      "disciplinaNome": "${disciplina}",
      "topicoNome": "Nome exato do assunto cobrado",
      "textoBase": "Opcional: trecho/texto de apoio original se houver, ou null",
      "enunciado": "Enunciado completo fiel ao estilo original da banca",
      "alternativas": [
        { "letra": "A", "texto": "Texto da alternativa A" }
      ],
      "gabaritoOficial": "A",
      "explicacao": "Comentário jurídico/gramatical detalhado com artigo de lei ou súmula",
      "justificativaAlternativas": {
        "A": "Por que está correta/incorreta"
      },
      "conceitoChave": "Resumo do conceito central",
      "armadilhaIdentificada": "Pegadinha típica da banca nesta questão",
      "estrategiaResolucao": "Como resolver rapidamente na prova",
      "nivelDificuldade": "Fácil",
      "fonteNome": "Nome do caderno/prova oficial"
    }
  ]
}`;

    const resultadoIA = await gerarRespostaIAComFallback(iaCfg, {
      systemInstruction:
        'Você é um pesquisador especializado em provas de concursos públicos brasileiros (CEBRASPE, FSADU, FGV, FCC, VUNESP). Sempre retorne JSON estritamente válido contendo questões recortadas fielmente com gabarito verificado.',
      messages: [{ role: 'user', content: promptPesquisa }],
      enableGoogleSearch: true,
      requireWebGrounding: true,
    });

    const rawText = resultadoIA.text.trim();
    const jsonMatch = rawText.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      if (cotaConsumidaUid) cotaDiariaIA.estornar(cotaConsumidaUid);
      return res.status(502).json({
        error: 'A resposta da pesquisa não pôde ser estruturada em questões. Tente refinar o nome da prova ou disciplina.',
      });
    }

    const parsed = JSON.parse(jsonMatch[0]);
    const listaBruta = Array.isArray(parsed.questoes) ? parsed.questoes : [];
    const sources = resultadoIA.sources;

    const slug = (s: string) =>
      String(s || 'geral')
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '') || 'geral';

    const timestamp = Date.now();
    const questoesFormatadas = listaBruta
      .filter((q: any) => q && q.enunciado && Array.isArray(q.alternativas) && q.alternativas.length >= 2)
      .map((q: any, idx: number) => {
        const discNome = String(q.disciplinaNome || disciplina);
        const topNome = String(q.topicoNome || discNome);
        const alternativas = q.alternativas.filter(Boolean).map((a: any) => ({
          letra: String(a.letra || '').trim().toUpperCase(),
          texto: String(a.texto || '').trim(),
        }));
        const letrasValidas = alternativas.map((a: any) => a.letra);
        if (alternativas.length < 2 || new Set(letrasValidas).size !== letrasValidas.length ||
            alternativas.some((a: any) => !/^[A-E]$/.test(a.letra) || !a.texto)) return null;
        const gabRaw = String(q.gabaritoOficial || '').trim().toUpperCase();
        const gabaritoOficial = letrasValidas.includes(gabRaw) ? gabRaw : '';

        return {
          id: `web-${slug(banca)}-${ano}-${idx + 1}-${timestamp}`,
          tipo: 'ADAPTADA',
          concursoAlvo: [slug(sanitizarTextoCurto(body.concursoAlvo, 'pcma-investigador', 120))],
          formato: alternativas.length === 2 && letrasValidas.includes('C') && letrasValidas.includes('E') ? 'CERTO_ERRADO' : 'MULTIPLA_ESCOLHA',
          banca: String(banca),
          concursoOrigem: String(orgao),
          cargoOrigem: String(cargo),
          ano: Number(ano) || 2024,
          numeroOriginal: Number(q.numeroOriginal) || idx + 1,
          disciplinaId: slug(discNome),
          disciplinaNome: discNome,
          topicoId: slug(topNome),
          topicoNome: topNome,
          textoBase: q.textoBase ? String(q.textoBase) : undefined,
          enunciado: String(q.enunciado),
          alternativas,
          gabaritoOficial,
          explicacao: `Pesquisa por IA sem conferência documental. ${String(q.explicacao || 'Confira a resposta na fonte de origem.')}`,
          justificativaAlternativas: sanitizarMapaStringServidor(q.justificativaAlternativas, 600),
          conceitoChave: String(q.conceitoChave || topNome),
          padraoCobranca: `Recorte pesquisado no padrão ${banca} (${ano}).`,
          padraoErroExplorado: 'Compare as alternativas com o enunciado.',
          armadilhaIdentificada: String(q.armadilhaIdentificada || 'Atenção à literalidade legal e aos comandos de exceção.'),
          estrategiaResolucao: String(q.estrategiaResolucao || 'Elimine as alternativas incompatíveis com a norma vigente.'),
          nivelDificuldade: ['Fácil', 'Médio', 'Difícil'].includes(q.nivelDificuldade) ? q.nivelDificuldade : 'Médio',
          statusLegislacao: 'VIGENTE',
          fonteOficialUrl: '',
          fonteNome: `Treino por IA · ${orgao} · ${banca} (${ano})`,
        };
      }).filter(Boolean).slice(0, qtdSegura);

    return res.json({
      resumoPesquisa: parsed.resumoPesquisa || `Recorte estruturado para ${orgao} (${banca}, ${ano}).`,
      questoes: questoesFormatadas,
      fontes: sources.map((s) => ({ titulo: s.title, url: s.url })),
      sources,
    });
  } catch (err: any) {
    if (cotaConsumidaUid) cotaDiariaIA.estornar(cotaConsumidaUid);
    console.error('Erro ao pesquisar e recortar prova:', err?.message || err);
    return res.status(502).json({
      error:
        'Falha ao pesquisar a prova online neste momento. Tente novamente ou utilize o Catálogo Oficial e o Recortador Manual.',
    });
  }
});

// Endpoint de Correção Profunda de Discursiva / Redação com Gemini estável + fallback Groq + cota diária
app.post('/api/discursiva/corrigir', exigirUsuarioAutenticado, limitarRotasIA, async (req: Request, res: Response) => {
  let cotaConsumidaUid: string | null = null;
  try {
    const body = req.body && typeof req.body === 'object' ? req.body : {};
    const textoCandidato = sanitizarTextoEntradaIA(body.texto, 4000);
    const tituloCaso = sanitizarTextoCurto(body.tituloCaso, 'Estudo de Caso Discursivo', 180);
    const concurso = sanitizarTextoCurto(body.concurso, 'Concurso Policial / Trânsito', 120);
    const banca = sanitizarTextoCurto(body.banca, 'CEBRASPE / FSADU', 80);
    const comando = sanitizarTextoEntradaIA(body.comando, 2000);
    const espelhoOficial = sanitizarTextoEntradaIA(body.espelhoOficial, 3500);
    const pesoMaximo = Math.min(100, Math.max(5, Number(body.pesoMaximo) || 20));

    if (textoCandidato.length < 60) {
      return res.status(400).json({
        error: 'Escreva ao menos 60 caracteres na folha de resposta antes de solicitar a correção com IA.',
      });
    }

    const iaCfg = obterConfigProvedorIA();
    if (!iaCfg.disponivel) {
      return res.status(503).json({
        error:
          'A Avaliação Profunda com IA requer GEMINI_API_KEY ou GROQ_API_KEY configurada. Sua correção determinística offline continua disponível integralmente sem necessidade de chave.',
      });
    }

    const cota = await consumirCotaDiariaIA(req, res);
    if (!cota.permitido) return;
    cotaConsumidaUid = cota.uid;

    const promptCorrecao = `Você é um examinador sênior de provas discursivas da banca ${banca} para o concurso ${concurso}.
Avalie rigorosamente o texto do candidato frente ao comando e ao espelho oficial abaixo, atribuindo notas realistas (escala total: 0 a ${pesoMaximo} pontos).

TÍTULO DO CASO: ${tituloCaso}
COMANDO DA PROVA:
${comando}

ESPELHO OFICIAL DE RESPOSTA:
${espelhoOficial}

TEXTO DO CANDIDATO (máx. 4000 caracteres):
${textoCandidato.slice(0, 4000)}

Avalie:
1. Macroestrutura (domínio do conteúdo jurídico/técnico, citação correta de artigos/súmulas e resposta direta a cada quesito);
2. Microestrutura (gramática, regência, crase, pontuação, coesão e clareza);
3. Estime a quantidade aproximada de erros gramaticais (NE) e calcule a nota final sugerida (0 a ${pesoMaximo});
4. Aponte pontos fortes concretos, lacunas de conteúdo específicas em relação ao espelho e 2 a 4 sugestões práticas de reescrita.`;

    const resultadoIA = await gerarRespostaIAComFallback(iaCfg, {
      systemInstruction:
        'Você é um examinador sênior de provas discursivas de concursos públicos brasileiros. Responda EXCLUSIVAMENTE com um objeto JSON válido contendo as chaves: notaMacroestrutura (number), notaMicroestrutura (number), notaFinalSugerida (number), errosGramaticaisEstimados (integer), pontosFortes (string[]), lacunasConteudo (string[]), sugestoesReescrita (string[]) e parecerExaminador (string).',
      messages: [{ role: 'user', content: promptCorrecao }],
      jsonMode: true,
      geminiResponseSchema: {
        type: Type.OBJECT,
        properties: {
          notaMacroestrutura: { type: Type.NUMBER },
          notaMicroestrutura: { type: Type.NUMBER },
          notaFinalSugerida: { type: Type.NUMBER },
          errosGramaticaisEstimados: { type: Type.INTEGER },
          pontosFortes: { type: Type.ARRAY, items: { type: Type.STRING } },
          lacunasConteudo: { type: Type.ARRAY, items: { type: Type.STRING } },
          sugestoesReescrita: { type: Type.ARRAY, items: { type: Type.STRING } },
          parecerExaminador: { type: Type.STRING },
        },
        required: [
          'notaMacroestrutura',
          'notaMicroestrutura',
          'notaFinalSugerida',
          'errosGramaticaisEstimados',
          'pontosFortes',
          'lacunasConteudo',
          'sugestoesReescrita',
          'parecerExaminador',
        ],
      },
    });

    const jsonText = resultadoIA.text.match(/\{[\s\S]*\}/)?.[0] || resultadoIA.text;
    const parsed = JSON.parse(jsonText || '{}');
    const clampNota = (val: unknown) => {
      const n = Number(val);
      if (!Number.isFinite(n)) return 0;
      return Math.round(Math.min(pesoMaximo, Math.max(0, n)) * 10) / 10;
    };

    return res.json({
      avaliacao: {
        notaMacroestrutura: clampNota(parsed.notaMacroestrutura),
        notaMicroestrutura: clampNota(parsed.notaMicroestrutura),
        notaFinalSugerida: clampNota(parsed.notaFinalSugerida),
        errosGramaticaisEstimados: Math.max(0, Math.trunc(Number(parsed.errosGramaticaisEstimados) || 0)),
        pontosFortes: Array.isArray(parsed.pontosFortes)
          ? parsed.pontosFortes.map((s: unknown) => String(s)).slice(0, 5)
          : [],
        lacunasConteudo: Array.isArray(parsed.lacunasConteudo)
          ? parsed.lacunasConteudo.map((s: unknown) => String(s)).slice(0, 6)
          : [],
        sugestoesReescrita: Array.isArray(parsed.sugestoesReescrita)
          ? parsed.sugestoesReescrita.map((s: unknown) => String(s)).slice(0, 5)
          : [],
        parecerExaminador: String(parsed.parecerExaminador || 'Parecer técnico concluído pela banca IA.'),
        avaliadoEm: new Date().toISOString(),
      },
    });
  } catch (err: any) {
    if (cotaConsumidaUid) cotaDiariaIA.estornar(cotaConsumidaUid);
    console.error('Erro na correção de discursiva via IA:', err?.message || err);
    return res.status(502).json({
      error:
        'Não foi possível concluir a avaliação profunda com IA neste momento. Utilize a correção determinística offline normalmente ou tente novamente em instantes.',
    });
  }
});

// ============================================================================
// Billing & Assinaturas via Stripe (Pix único por ciclo + Cartão recorrente)
// ============================================================================
const PLANOS_STRIPE: Record<
  'mensal' | 'trimestral' | 'anual',
  {
    nome: string;
    descricao: string;
    valorCentavos: number;
    duracaoDias: number;
    interval: 'month' | 'year';
    intervalCount: number;
  }
> = {
  mensal: {
    nome: 'MetaConcursos Mensal',
    descricao: 'Acesso completo por 30 dias — 151 carreiras em 27 UFs (PM, CBM, CFO, FFAA, PRF, PF e PP)',
    valorCentavos: 3990,
    duracaoDias: 30,
    interval: 'month',
    intervalCount: 1,
  },
  trimestral: {
    nome: 'MetaConcursos Trimestral',
    descricao: 'Acesso completo por 90 dias (25% OFF) — 151 carreiras em 27 UFs + Forças Armadas',
    valorCentavos: 8970,
    duracaoDias: 90,
    interval: 'month',
    intervalCount: 3,
  },
  anual: {
    nome: 'MetaConcursos Anual Militar Pro',
    descricao: 'Acesso completo por 365 dias (50% OFF) — Catálogo Nacional Completo (151 carreiras)',
    valorCentavos: 23880,
    duracaoDias: 365,
    interval: 'year',
    intervalCount: 1,
  },
};

interface FirebaseAppletConfig {
  apiKey?: string;
  projectId?: string;
  firestoreDatabaseId?: string;
}

function obterConfigFirebaseApplet(): FirebaseAppletConfig | null {
  try {
    const cfgPath = path.resolve(__dirname, 'firebase-applet-config.json');
    if (!fs.existsSync(cfgPath)) return null;
    return JSON.parse(fs.readFileSync(cfgPath, 'utf8')) as FirebaseAppletConfig;
  } catch {
    return null;
  }
}

function obterFirebaseWebApiKey(): string | null {
  const cfg = obterConfigFirebaseApplet();
  return typeof cfg?.apiKey === 'string' && cfg.apiKey.length > 10 ? cfg.apiKey : null;
}

function obterConfigFirestoreAdmin(): FirestoreRestConfig | null {
  const cfg = obterConfigFirebaseApplet();
  const serviceAccountJson = (
    process.env.FIREBASE_METACONCURSOS_SERVICE_ACCOUNT_JSON ||
    ''
  ).trim();
  if (!cfg?.projectId || !serviceAccountJson) return null;
  return {
    projectId: cfg.projectId,
    databaseId: cfg.firestoreDatabaseId || '(default)',
    serviceAccountJson,
  };
}

async function verificarFirebaseIdToken(
  req: Request
): Promise<{ uid: string; email: string; emailVerified: boolean } | null> {
  const authHeader = String(req.headers.authorization || '');
  if (!authHeader.startsWith('Bearer ')) return null;
  const idToken = authHeader.slice(7).trim();
  const webApiKey = obterFirebaseWebApiKey();
  if (!idToken || !webApiKey) return null;

  try {
    const resp = await fetch(
      `https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=${encodeURIComponent(webApiKey)}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ idToken }),
        signal: AbortSignal.timeout(10000),
      }
    );
    if (!resp.ok) return null;
    const data = (await resp.json()) as {
      users?: { localId?: string; email?: string; emailVerified?: boolean }[];
    };
    const user = data?.users?.[0];
    if (!user?.localId || !user?.email) return null;
    return {
      uid: user.localId,
      email: user.email.trim().toLowerCase(),
      emailVerified: Boolean(user.emailVerified),
    };
  } catch {
    return null;
  }
}

const limitarRotasBilling = criarRateLimiter(20, 5 * 60 * 1000);

function resolverUrlBaseApp(req: Request): string {
  return resolverUrlBaseAppSeguro(req.headers.origin, req.headers.host, process.env.APP_URL);
}

// Catálogo Stripe (preços recorrentes com lookup_key) com cache curto; evita depender de env por preço.
let cacheCatalogoStripe: { catalogo: CatalogoPlanosStripe; expiraEm: number } | null = null;
const TTL_CATALOGO_STRIPE_MS = 10 * 60 * 1000;

async function obterCatalogoPlanosStripe(): Promise<CatalogoPlanosStripe | null> {
  const stripeSecretKey = process.env.STRIPE_SECRET_KEY || '';
  if (!stripeSecretKey) return null;
  if (cacheCatalogoStripe && cacheCatalogoStripe.expiraEm > Date.now()) return cacheCatalogoStripe.catalogo;
  try {
    const params = new URLSearchParams();
    params.set('active', 'true');
    params.set('limit', '10');
    for (const chave of Object.values(LOOKUP_KEY_POR_PLANO)) params.append('lookup_keys[]', chave);
    const resp = await fetch(`https://api.stripe.com/v1/prices?${params.toString()}`, {
      headers: { Authorization: `Bearer ${stripeSecretKey}` },
      signal: AbortSignal.timeout(8000),
    });
    if (!resp.ok) {
      console.warn('[Stripe] Catálogo de preços indisponível (HTTP', resp.status, ')');
      return cacheCatalogoStripe?.catalogo ?? null;
    }
    const data = (await resp.json()) as { data?: unknown[] };
    const catalogo = montarCatalogoPlanosStripe(data?.data);
    cacheCatalogoStripe = { catalogo, expiraEm: Date.now() + TTL_CATALOGO_STRIPE_MS };
    return catalogo;
  } catch (err) {
    console.warn('[Stripe] Falha ao consultar catálogo de preços:', (err as Error)?.message);
    return cacheCatalogoStripe?.catalogo ?? null;
  }
}

// Após troca de plano no Portal, alinha metadata.planId da assinatura para faturas futuras e ações do admin.
async function alinharPlanoMetadataAssinaturaStripe(subscriptionId: string, planId: string): Promise<void> {
  const stripeSecretKey = process.env.STRIPE_SECRET_KEY || '';
  if (!stripeSecretKey || !/^sub_[a-zA-Z0-9_]+$/.test(subscriptionId)) return;
  try {
    const body = new URLSearchParams();
    body.set('metadata[planId]', planId);
    const resp = await fetch(`https://api.stripe.com/v1/subscriptions/${encodeURIComponent(subscriptionId)}`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${stripeSecretKey}`,
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: body.toString(),
      signal: AbortSignal.timeout(8000),
    });
    if (!resp.ok) console.warn('[Stripe] Não foi possível alinhar metadata.planId (HTTP', resp.status, ')');
  } catch (err) {
    console.warn('[Stripe] Falha ao alinhar metadata.planId:', (err as Error)?.message);
  }
}

function obterPriceIdOpcional(planId: 'mensal' | 'trimestral' | 'anual'): string | null {
  const mapa: Record<'mensal' | 'trimestral' | 'anual', string | undefined> = {
    mensal: process.env.STRIPE_PRICE_MENSAL,
    trimestral: process.env.STRIPE_PRICE_TRIMESTRAL,
    anual: process.env.STRIPE_PRICE_ANUAL,
  };
  const val = (mapa[planId] || '').trim();
  return /^price_[a-zA-Z0-9]+$/.test(val) ? val : null;
}

app.get('/api/billing/status', (_req: Request, res: Response) => {
  const secretOk = Boolean(process.env.STRIPE_SECRET_KEY);
  const webhookOk = Boolean(process.env.STRIPE_WEBHOOK_SECRET);
  const publishableOk = Boolean(process.env.VITE_STRIPE_PUBLISHABLE_KEY);

  res.json({
    configured: secretOk,
    provider: 'stripe',
    mode: secretOk ? 'configured' : 'unconfigured',
    webhookConfigured: webhookOk,
    firestoreSyncConfigured: Boolean(obterConfigFirestoreAdmin()),
    publishableKeyConfigured: publishableOk,
    supportsPix: true,
    supportsCardSubscription: true,
    supportsCustomerPortal: secretOk,
  });
});

app.post('/api/billing/checkout', limitarRotasBilling, async (req: Request, res: Response) => {
  try {
    const body = req.body && typeof req.body === 'object' ? req.body : {};
    const planIdRaw = String(body.planId || '').toLowerCase();
    const tokenUser = await verificarFirebaseIdToken(req);
    if (!tokenUser) {
      return res.status(401).json({ error: 'Sessão inválida ou expirada. Faça login novamente.' });
    }

    if (planIdRaw !== 'mensal' && planIdRaw !== 'trimestral' && planIdRaw !== 'anual') {
      return res.status(400).json({ error: 'Plano de assinatura inválido.' });
    }
    const plano = PLANOS_STRIPE[planIdRaw];
    const billingType = body.billingType === 'CREDIT_CARD' ? 'CREDIT_CARD' : 'PIX';

    const email = tokenUser.email;
    const uid = tokenUser.uid;

    if (!email || !email.includes('@')) {
      return res.status(400).json({ error: 'E-mail válido do aluno é obrigatório.' });
    }

    const stripeSecretKey = process.env.STRIPE_SECRET_KEY || '';
    if (!stripeSecretKey) {
      return res.status(503).json({
        mode: 'unconfigured',
        provider: 'stripe',
        error:
          'O Stripe Checkout aguarda a chave secreta STRIPE_SECRET_KEY em Settings > Secrets (ela começa com sk_test_ ou sk_live_). Assim que configurada — e com o Pix ativado no painel da Stripe — os pagamentos funcionarão automaticamente.',
      });
    }

    const config = obterConfigFirestoreAdmin();
    if (!config || !process.env.STRIPE_WEBHOOK_SECRET) {
      return res.status(503).json({ error: 'Pagamento indisponível. Tente novamente em alguns minutos.' });
    }
    const assinatura = await consultarAssinaturaFirestore(uid, config);
    if (!assinatura) {
      return res.status(409).json({ error: 'Cadastro ainda não sincronizado. Atualize a página antes de pagar.' });
    }
    if (assinatura.gatewaySubscriptionId?.stringValue && assinatura.status?.stringValue === 'active'
      && Date.parse(assinatura.accessUntil?.timestampValue ?? '') > Date.now()) {
      return res.status(409).json({ error: 'Você já tem assinatura recorrente. Gerencie-a em Minha Conta.' });
    }
    const baseUrl = resolverUrlBaseApp(req);
    const params = new URLSearchParams();
    const cliente = assinatura.gatewayCustomerId?.stringValue;
    if (cliente) {
      params.set('customer', cliente);
      params.set('customer_update[name]', 'auto');
      params.set('customer_update[address]', 'auto');
    } else {
      params.set('customer_email', email);
    }
    params.set('client_reference_id', uid || email);
    params.set('success_url', `${baseUrl}/?checkout=sucesso&session_id={CHECKOUT_SESSION_ID}`);
    params.set('cancel_url', `${baseUrl}/?checkout=cancelado`);
    params.set('locale', 'pt-BR');
    params.set('allow_promotion_codes', 'true');
    params.set('tax_id_collection[enabled]', 'true');
    params.set('metadata[planId]', planIdRaw);
    params.set('metadata[email]', email);
    params.set('metadata[uid]', uid);
    params.set('metadata[duracaoDias]', String(plano.duracaoDias));
    params.set('metadata[billingType]', billingType);
    params.set('line_items[0][quantity]', '1');

    const catalogoStripe = billingType === 'CREDIT_CARD' ? await obterCatalogoPlanosStripe() : null;
    const priceIdConfigurado = catalogoStripe?.precoPorPlano[planIdRaw] || obterPriceIdOpcional(planIdRaw);
    if (billingType === 'CREDIT_CARD' && priceIdConfigurado) {
      params.set('line_items[0][price]', priceIdConfigurado);
    } else {
      params.set('line_items[0][price_data][currency]', 'brl');
      params.set('line_items[0][price_data][unit_amount]', String(plano.valorCentavos));
      params.set('line_items[0][price_data][product_data][name]', plano.nome);
      params.set('line_items[0][price_data][product_data][description]', plano.descricao);
    }

    if (billingType === 'PIX') {
      params.set('mode', 'payment');
      if (!cliente) params.set('customer_creation', 'always');
      params.set('allowed_payment_method_types[0]', 'pix');
      params.set('payment_method_options[pix][expires_after_seconds]', '3600');
    } else {
      params.set('mode', 'subscription');
      params.set('allowed_payment_method_types[0]', 'card');
      if (!priceIdConfigurado) {
        params.set('line_items[0][price_data][recurring][interval]', plano.interval);
        params.set('line_items[0][price_data][recurring][interval_count]', String(plano.intervalCount));
      }
      params.set('subscription_data[metadata][planId]', planIdRaw);
      params.set('subscription_data[metadata][uid]', uid);
      params.set('subscription_data[metadata][email]', email);
    }

    // Janela curta de idempotência (por minuto) evita sessões duplicadas em cliques repetidos
    const janelaMin = Math.floor(Date.now() / 60000);
    const idempotencyKey = crypto
      .createHash('sha256')
      .update(`${uid || email}:${planIdRaw}:${billingType}:${janelaMin}`)
      .digest('hex');

    const stripeResp = await fetch('https://api.stripe.com/v1/checkout/sessions', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${stripeSecretKey}`,
        'Content-Type': 'application/x-www-form-urlencoded',
        'Idempotency-Key': idempotencyKey,
      },
      body: params.toString(),
      signal: AbortSignal.timeout(15000),
    });

    const stripeData = (await stripeResp.json()) as {
      id?: string;
      url?: string;
      error?: { type?: string; code?: string; param?: string; message?: string };
    };

    const checkoutUrl = sanitizarUrlHttp(stripeData?.url);
    if (!stripeResp.ok || !checkoutUrl) {
      const msgSegura = typeof stripeData?.error?.message === 'string'
        ? redigirSegredosStripe(stripeData.error.message, 220)
        : '';
      console.error('Erro Stripe Checkout:', stripeResp.status, stripeData?.error?.code, stripeData?.error?.param, msgSegura);
      return res.status(502).json({
        error:
          billingType === 'PIX'
            ? 'Não foi possível criar a sessão Pix na Stripe. Confira se o método Pix está ativado no painel da Stripe e se STRIPE_SECRET_KEY é válida.'
            : 'Não foi possível criar a sessão de cartão na Stripe. Confira sua chave STRIPE_SECRET_KEY em Settings > Secrets.',
      });
    }

    return res.json({
      mode: 'configured',
      provider: 'stripe',
      sessionId: stripeData.id,
      paymentUrl: checkoutUrl,
    });
  } catch (err: any) {
    console.error('Erro no checkout Stripe:', err?.message || err);
    return res.status(502).json({
      error: 'Erro temporário ao iniciar checkout na Stripe. Tente novamente em instantes.',
    });
  }
});

// Portal do Cliente Stripe (atualizar cartão, baixar faturas, trocar/cancelar assinatura)
app.post('/api/billing/portal', limitarRotasBilling, async (req: Request, res: Response) => {
  try {
    const tokenUser = await verificarFirebaseIdToken(req);
    if (!tokenUser) {
      return res.status(401).json({ error: 'Autenticação obrigatória para abrir o portal de assinatura.' });
    }

    const stripeSecretKey = process.env.STRIPE_SECRET_KEY || '';
    if (!stripeSecretKey) {
      return res.status(503).json({
        mode: 'unconfigured',
        error: 'O Portal do Cliente Stripe requer STRIPE_SECRET_KEY configurada em Settings > Secrets.',
      });
    }

    const config = obterConfigFirestoreAdmin();
    if (!config) return res.status(503).json({ error: 'Consulta de assinatura indisponível.' });
    const assinatura = await consultarAssinaturaFirestore(tokenUser.uid, config);
    const customerId = assinatura?.gatewayCustomerId?.stringValue;

    if (!customerId || !/^cus_[a-zA-Z0-9_]+$/.test(customerId)) {
      return res.status(404).json({
        error: 'Ainda não encontramos faturas vinculadas a esta conta.',
      });
    }

    const corpo = req.body && typeof req.body === 'object' ? (req.body as Record<string, unknown>) : {};
    const trocarPlano = corpo.fluxo === 'trocar_plano';
    const subscriptionId = assinatura?.gatewaySubscriptionId?.stringValue || '';
    if (trocarPlano && !/^sub_[a-zA-Z0-9_]+$/.test(subscriptionId)) {
      return res.status(409).json({
        error: 'A troca de plano pelo portal vale para assinaturas no cartão. No Pix, escolha o novo plano em "Renovar ou trocar de plano".',
      });
    }

    const baseUrl = resolverUrlBaseApp(req);
    const portalParams = new URLSearchParams();
    portalParams.set('customer', customerId);
    portalParams.set('return_url', `${baseUrl}/`);
    portalParams.set('locale', 'pt-BR');
    if (trocarPlano) {
      portalParams.set('flow_data[type]', 'subscription_update');
      portalParams.set('flow_data[subscription_update][subscription]', subscriptionId);
      portalParams.set('flow_data[after_completion][type]', 'redirect');
      portalParams.set('flow_data[after_completion][redirect][return_url]', `${baseUrl}/?plano=atualizado`);
    }

    const portalResp = await fetch('https://api.stripe.com/v1/billing_portal/sessions', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${stripeSecretKey}`,
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: portalParams.toString(),
      signal: AbortSignal.timeout(15000),
    });
    const portalData = (await portalResp.json()) as { url?: string };
    const urlSegura = sanitizarUrlHttp(portalData?.url);

    if (!portalResp.ok || !urlSegura) {
      return res.status(502).json({
        error: 'Não foi possível abrir o Portal do Cliente Stripe agora. Verifique se o Billing Portal está ativado no painel da Stripe.',
      });
    }

    return res.json({ url: urlSegura });
  } catch (err: any) {
    console.error('Erro no portal Stripe:', err?.message || err);
    return res.status(502).json({ error: 'Erro temporário ao abrir o portal de assinatura.' });
  }
});

app.get('/api/billing/session-status', limitarRotasBilling, async (req: Request, res: Response) => {
  const tokenUser = await verificarFirebaseIdToken(req);
  if (!tokenUser) {
    return res.status(401).json({ error: 'Autenticação obrigatória para consultar status do pagamento.' });
  }

  const sessionId = String(req.query.session_id || '').trim();
  if (!sessionId || !/^cs_(test|live)_[a-zA-Z0-9_]+$/.test(sessionId)) {
    return res.status(400).json({ error: 'Identificador de sessão inválido.' });
  }

  const stripeSecretKey = process.env.STRIPE_SECRET_KEY || '';
  if (!stripeSecretKey) {
    return res.status(503).json({ error: 'STRIPE_SECRET_KEY não configurada.' });
  }

  try {
    const resp = await fetch(
      `https://api.stripe.com/v1/checkout/sessions/${encodeURIComponent(sessionId)}`,
      { headers: { Authorization: `Bearer ${stripeSecretKey}` }, signal: AbortSignal.timeout(15000) }
    );
    const data = (await resp.json()) as {
      status?: string;
      payment_status?: string;
      client_reference_id?: string;
      customer_email?: string;
      customer_details?: { email?: string };
      metadata?: { planId?: string; uid?: string; email?: string };
    };
    if (!resp.ok) {
      return res.status(404).json({ error: 'Sessão de pagamento não encontrada.' });
    }

    const pertenceAoUsuario = (data.metadata?.uid || data.client_reference_id) === tokenUser.uid;

    if (!pertenceAoUsuario) {
      return res.status(403).json({ error: 'Sessão de pagamento não pertence ao usuário autenticado.' });
    }

    return res.json({
      status: data.status || 'open',
      paymentStatus: data.payment_status || 'unpaid',
      planId: data.metadata?.planId || null,
    });
  } catch {
    return res.status(502).json({ error: 'Falha ao consultar status da sessão Stripe.' });
  }
});

// Endpoint exclusivo do Admin: valida ações sensíveis de assinatura e registra auditoria imutável
app.post('/api/admin/subscriptions/action', limitarRotasBilling, async (req: Request, res: Response) => {
  const tokenUser = await verificarFirebaseIdToken(req);
  if (!tokenUser) {
    return res.status(401).json({ ok: false, error: 'Autenticação obrigatória.' });
  }
  if (!tokenUser.emailVerified || !ehAdminEmailServidor(tokenUser.email)) {
    return res.status(403).json({
      ok: false,
      error: 'Acesso restrito ao administrador principal com e-mail verificado.',
    });
  }

  const validacao = validarRequisicaoAcaoAdmin(req.body, new Date());
  if (!validacao.ok) {
    return res.status(400).json({ ok: false, error: validacao.erro });
  }

  const dados = validacao.dados;
  const auditLogId = `aud_${crypto.randomBytes(12).toString('hex')}`;
  const fsConfig = obterConfigFirestoreAdmin();

  if (fsConfig) {
    try {
      const resultado = await executarAcaoAdminFirestoreViaRest(
        {
          auditLogId,
          adminEmail: tokenUser.email,
          ...dados,
        },
        fsConfig,
        new Date()
      );
      if (!resultado.applied) {
        return res.status(404).json({
          ok: false,
          error:
            resultado.reason === 'subscription_not_found'
              ? 'Registro de assinatura não encontrado para este aluno.'
              : 'Não foi possível aplicar a ação administrativa.',
        });
      }
      return res.json({
        ok: true,
        appliedOnServer: true,
        requiresClientCommit: false,
        auditLogId,
        origem: 'server_firestore',
        resumo: dados.resumo,
        detalhes: dados.detalhes,
      });
    } catch (err: unknown) {
      console.error(
        'Erro ao aplicar ação admin via REST:',
        err instanceof Error ? err.message : 'erro desconhecido'
      );
      return res.status(502).json({
        ok: false,
        error: 'Falha ao persistir a ação administrativa no servidor.',
      });
    }
  }

  return res.json({
    ok: true,
    appliedOnServer: false,
    requiresClientCommit: true,
    auditLogId,
    origem: 'server_verified',
    resumo: dados.resumo,
    detalhes: dados.detalhes,
  });
});

// Endpoint exclusivo do Admin: cancela assinaturas recorrentes na Stripe ao conceder acesso Permanente (Grátis)
app.post('/api/admin/cancel-stripe-subscription', limitarRotasBilling, async (req: Request, res: Response) => {
  const tokenUser = await verificarFirebaseIdToken(req);
  if (!tokenUser) {
    return res.status(401).json({ error: 'Autenticação obrigatória.' });
  }
  if (!tokenUser.emailVerified || !ehAdminEmailServidor(tokenUser.email)) {
    return res.status(403).json({ error: 'Acesso restrito a administradores com e-mail verificado.' });
  }

  const stripeSecretKey = process.env.STRIPE_SECRET_KEY || '';
  if (!stripeSecretKey) {
    return res.status(503).json({
      error: 'STRIPE_SECRET_KEY não configurada no servidor.',
    });
  }

  const body = req.body && typeof req.body === 'object' ? (req.body as Record<string, unknown>) : {};
  const uidBruto = typeof body.uid === 'string' ? body.uid.trim() : '';
  const uidRaw = /^[a-zA-Z0-9_-]{1,128}$/.test(uidBruto) ? uidBruto : '';
  const subscriptionIdRaw = typeof body.subscriptionId === 'string' ? body.subscriptionId.trim() : '';
  const customerIdRaw = typeof body.customerId === 'string' ? body.customerId.trim() : '';
  const emailRaw = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';

  const idsParaCancelar = new Set<string>();
  if (/^sub_[a-zA-Z0-9_]+$/.test(subscriptionIdRaw)) {
    idsParaCancelar.add(subscriptionIdRaw);
  }

  try {
    let customerIds: string[] = /^cus_[a-zA-Z0-9_]+$/.test(customerIdRaw) ? [customerIdRaw] : [];
    const buscandoPorEmailSemVinculo =
      customerIds.length === 0 && idsParaCancelar.size === 0 && Boolean(emailRaw) && Boolean(uidRaw);
    if (buscandoPorEmailSemVinculo) {
      const buscaResp = await fetch(
        `https://api.stripe.com/v1/customers?email=${encodeURIComponent(emailRaw)}&limit=10`,
        { headers: { Authorization: `Bearer ${stripeSecretKey}` }, signal: AbortSignal.timeout(15000) }
      );
      if (!buscaResp.ok) {
        const errText = await buscaResp.text().catch(() => '');
        return res.status(502).json({
          ok: false,
          error: `Falha ao consultar cliente na Stripe (HTTP ${buscaResp.status}): ${redigirSegredosStripe(errText)}`,
        });
      }
      const buscaJson = (await buscaResp.json()) as {
        data?: { id?: string; metadata?: Record<string, string> }[];
      };
      customerIds = (buscaJson.data || [])
        .filter((c) => c.id && (!c.metadata?.uid || c.metadata.uid === uidRaw))
        .map((c) => c.id as string);
    }

    for (const customerId of customerIds) {
      const subsResp = await fetch(
        `https://api.stripe.com/v1/subscriptions?customer=${encodeURIComponent(customerId)}&status=all&limit=20`,
        { headers: { Authorization: `Bearer ${stripeSecretKey}` }, signal: AbortSignal.timeout(15000) }
      );
      if (!subsResp.ok) {
        const errText = await subsResp.text().catch(() => '');
        return res.status(502).json({
          ok: false,
          error: `Falha ao listar assinaturas na Stripe (HTTP ${subsResp.status}): ${redigirSegredosStripe(errText)}`,
        });
      }
      const subsJson = (await subsResp.json()) as {
        data?: { id?: string; status?: string; metadata?: Record<string, string> }[];
      };
      for (const sub of subsJson.data || []) {
        const uidStripe = sub.metadata?.uid || '';
        const pertenceAoAluno = !buscandoPorEmailSemVinculo
          ? !uidRaw || !uidStripe || uidStripe === uidRaw
          : Boolean(uidRaw && uidStripe === uidRaw);
        if (
          sub.id &&
          /^sub_[a-zA-Z0-9_]+$/.test(sub.id) &&
          sub.status !== 'canceled' &&
          sub.status !== 'incomplete_expired' &&
          pertenceAoAluno
        ) {
          idsParaCancelar.add(sub.id);
        }
      }
    }

    if (idsParaCancelar.size === 0) {
      return res.json({
        ok: true,
        canceledIds: [],
        message: 'Nenhuma assinatura recorrente ativa encontrada na Stripe (provável pagamento avulso via Pix ou já cancelada).',
      });
    }

    const canceledIds: string[] = [];
    const falhas: string[] = [];

    for (const subId of idsParaCancelar) {
      const delResp = await fetch(
        `https://api.stripe.com/v1/subscriptions/${encodeURIComponent(subId)}`,
        {
          method: 'DELETE',
          headers: { Authorization: `Bearer ${stripeSecretKey}` },
          signal: AbortSignal.timeout(15000),
        }
      );
      if (delResp.ok || delResp.status === 404) {
        canceledIds.push(subId);
      } else {
        const errText = await delResp.text().catch(() => '');
        falhas.push(`${subId} (HTTP ${delResp.status}): ${redigirSegredosStripe(errText, 120)}`);
      }
    }

    if (falhas.length > 0) {
      return res.status(502).json({
        error: `Falha ao cancelar assinatura(s) na Stripe: ${falhas.join('; ')}`,
        canceledIds,
      });
    }

    return res.json({
      ok: true,
      canceledIds,
      message: `${canceledIds.length} assinatura(s) recorrente(s) cancelada(s) na Stripe.`,
    });
  } catch (err: any) {
    console.error('Erro ao cancelar assinatura Stripe pelo Admin:', err?.message || err);
    return res.status(502).json({
      error: 'Erro ao comunicar com a Stripe para cancelar a assinatura recorrente.',
    });
  }
});

// 404 estruturado em JSON para rotas /api/* desconhecidas
app.use('/api', (_req: Request, res: Response) => {
  res.status(404).json({ error: 'Endpoint da API não encontrado.' });
});

// Middleware global de tratamento seguro de erros JSON (evita vazamento de stack/HTML)
app.use((err: any, _req: Request, res: Response, next: NextFunction) => {
  if (res.headersSent) return next(err);
  if (err?.type === 'entity.too.large' || err?.status === 413) {
    return res.status(413).json({ error: 'Conteúdo enviado excede o limite máximo permitido.' });
  }
  if (err instanceof SyntaxError || err?.type === 'entity.parse.failed' || err?.status === 400) {
    return res.status(400).json({ error: 'Corpo da requisição JSON inválido.' });
  }
  console.error('Erro interno inesperado na API:', err?.message || 'Erro desconhecido');
  return res.status(500).json({ error: 'Erro interno ao processar a solicitação.' });
});

async function startServer() {
  const isProd = process.env.NODE_ENV === 'production';

  if (!isProd) {
    // Monta os middlewares do Vite em modo dev conforme diretrizes
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: false,
        ws: false,
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    // Modo produção
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.use((req: Request, res: Response, next: NextFunction) => {
      if (req.method !== 'GET' || req.path.startsWith('/api')) {
        return next();
      }
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Servidor MetaConcursos ativo na porta ${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Falha ao iniciar o servidor:', err);
  process.exit(1);
});
