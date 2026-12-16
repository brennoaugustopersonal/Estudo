import express from 'express';
import type { Request, Response, NextFunction } from 'express';
import compression from 'compression';
import crypto from 'crypto';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { GoogleGenAI, Type } from '@google/genai';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT ? parseInt(process.env.PORT, 10) : 3000;
const IS_PROD = process.env.NODE_ENV === 'production';
const AI_ACCESS_TOKEN = process.env.AI_ACCESS_TOKEN || '';
const ALLOW_UNAUTHENTICATED_AI = process.env.ALLOW_UNAUTHENTICATED_AI === 'true' || !IS_PROD;

app.disable('x-powered-by');
app.use(compression());
app.use(express.json({ limit: '64kb' }));

app.use((_req: Request, res: Response, next: NextFunction) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'no-referrer');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
  if (IS_PROD) {
    res.setHeader(
      'Content-Security-Policy',
      [
        "default-src 'self'",
        "script-src 'self'",
        "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
        "font-src 'self' https://fonts.gstatic.com",
        "img-src 'self' data: https:",
        "connect-src 'self'",
        "object-src 'none'",
        "base-uri 'self'",
        "frame-ancestors 'none'",
        "form-action 'self'",
      ].join('; ')
    );
    res.setHeader('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
  }
  next();
});

function extrairTokenIA(req: Request): string {
  const bearer = req.get('authorization') || '';
  if (bearer.toLowerCase().startsWith('bearer ')) return bearer.slice(7).trim();
  return String(req.get('x-ai-access-token') || '').trim();
}

function tokenConfere(token: string, esperado: string): boolean {
  if (!token || !esperado) return false;
  const a = Buffer.from(token);
  const b = Buffer.from(esperado);
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

function protegerRotaIA(req: Request, res: Response, next: NextFunction) {
  if (ALLOW_UNAUTHENTICATED_AI) return next();
  if (!AI_ACCESS_TOKEN) {
    return res.status(503).json({
      error:
        'As rotas de IA estão protegidas. Configure AI_ACCESS_TOKEN no servidor ou, apenas para ambiente controlado, ALLOW_UNAUTHENTICATED_AI=true.',
      authRequired: true,
    });
  }
  if (!tokenConfere(extrairTokenIA(req), AI_ACCESS_TOKEN)) {
    return res.status(401).json({
      error: 'Acesso à IA não autorizado. Configure o token de acesso no aplicativo.',
      authRequired: true,
    });
  }
  return next();
}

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

function sanitizarTextoCurto(valor: unknown, padrao: string, maxLen = 120): string {
  if (typeof valor !== 'string') return padrao;
  const limpo = valor.replace(/[\r\n\t]+/g, ' ').trim();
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

// Inicialização segura do cliente Gemini SDK no backend
const apiKey = process.env.GEMINI_API_KEY || '';
const ai = apiKey
  ? new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    })
  : null;

// Provedor alternativo Groq (API compatível com OpenAI, gratuito e de baixa latência)
const groqKey = process.env.GROQ_API_KEY || '';
const GROQ_MODEL = process.env.GROQ_MODEL || 'openai/gpt-oss-120b';

type MensagemIA = { role: 'user' | 'model'; parts: { text: string }[] };

async function chamarGroq(systemPrompt: string, mensagens: MensagemIA[], jsonMode = false): Promise<string> {
  const msgs = [
    { role: 'system', content: systemPrompt },
    ...mensagens.map((m) => ({
      role: m.role === 'model' ? 'assistant' : 'user',
      content: m.parts.map((p) => p.text).join('\n'),
    })),
  ];
  const resp = await fetch('https://api.groq.com/openai/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${groqKey}`,
    },
    body: JSON.stringify({
      model: GROQ_MODEL,
      messages: msgs,
      temperature: 0.4,
      max_tokens: 4096,
      ...(jsonMode ? { response_format: { type: 'json_object' } } : {}),
    }),
  });
  if (!resp.ok) {
    const corpo = await resp.text().catch(() => '');
    const err: any = new Error(`Groq HTTP ${resp.status}: ${corpo.slice(0, 300)}`);
    err.status = resp.status;
    throw err;
  }
  const data: any = await resp.json();
  const texto = data?.choices?.[0]?.message?.content;
  if (!texto || typeof texto !== 'string') throw new Error('Resposta vazia da Groq');
  return texto;
}

async function chamarGeminiTexto(systemPrompt: string, mensagens: MensagemIA[]): Promise<string> {
  if (!ai) throw new Error('Gemini indisponível');
  const response = await ai.models.generateContent({
    model: 'gemini-4-hydrogen',
    contents: mensagens,
    config: { systemInstruction: systemPrompt },
  });
  return response.text || '';
}

// Cadeia de provedores para texto puro (sem busca web): Groq primeiro, Gemini como fallback
async function gerarTextoIA(systemPrompt: string, mensagens: MensagemIA[]): Promise<{ texto: string; provedor: string }> {
  const erros: string[] = [];
  if (groqKey) {
    try {
      return { texto: await chamarGroq(systemPrompt, mensagens), provedor: 'groq' };
    } catch (err: any) {
      erros.push(`groq: ${err?.message || err}`);
    }
  }
  if (ai) {
    try {
      return { texto: await chamarGeminiTexto(systemPrompt, mensagens), provedor: 'gemini' };
    } catch (err: any) {
      erros.push(`gemini: ${err?.message || err}`);
    }
  }
  throw new Error(erros.join(' | ') || 'Nenhum provedor de IA configurado');
}

const iaTextoDisponivel = !!(groqKey || ai);

// Rota de Health Check
app.get('/api/health', (_req: Request, res: Response) => {
  res.json({
    status: 'ok',
    aiAvailable: iaTextoDisponivel,
    aiProviders: { groq: !!groqKey, gemini: !!ai },
    aiAuthRequired: !ALLOW_UNAUTHENTICATED_AI,
    timestamp: new Date().toISOString(),
  });
});

// Endpoint do Tutor Inteligente com Gemini e Google Search Grounding
app.post('/api/tutor/chat', protegerRotaIA, limitarRotasIA, async (req: Request, res: Response) => {
  try {
    const { messages, context } = req.body || {};

    if (!messages || !Array.isArray(messages) || messages.length === 0) {
      return res.status(400).json({ error: 'Histórico de mensagens é obrigatório.' });
    }

    const mensagensValidadas = messages
      .slice(-20)
      .filter(
        (m: unknown): m is { role: string; content: string } =>
          !!m &&
          typeof m === 'object' &&
          typeof (m as Record<string, unknown>).content === 'string' &&
          (m as Record<string, string>).content.trim().length > 0
      )
      .map((m): MensagemIA => ({
        role: m.role === 'assistant' ? 'model' : 'user',
        parts: [{ text: m.content.trim().slice(0, 2000) }],
      }));

    if (mensagensValidadas.length === 0) {
      return res.status(400).json({ error: 'Nenhuma mensagem de texto válida foi enviada.' });
    }

    if (!iaTextoDisponivel) {
      return res.status(503).json({
        error:
          'O Tutor Pedagógico IA requer chave de IA configurada no servidor (GROQ_API_KEY ou GEMINI_API_KEY). Enquanto isso, você pode estudar toda a Teoria Completa, Aulas e Banco de Questões offline.',
      });
    }

    const contextoSeguro =
      context && typeof context === 'object' && !Array.isArray(context)
        ? JSON.stringify({
            concurso: sanitizarTextoCurto((context as Record<string, unknown>).concurso, '', 120),
            banca: sanitizarTextoCurto((context as Record<string, unknown>).banca, '', 80),
            secaoAtual: sanitizarTextoCurto((context as Record<string, unknown>).secaoAtual, '', 80),
          })
        : '';

    const systemInstruction = `Você é o Tutor Especialista em Concursos Públicos da plataforma MetaConcursos — um professor particular de elite, didático e estratégico, focado nas carreiras policiais e de trânsito cobertas pelos editais:
1. PCMA (Polícia Civil do Maranhão - Oficial Investigador de Polícia - CEBRASPE)
2. Guarda Municipal de Imperatriz/MA (FSADU - Fundação Sousândrade)
3. Agente de Trânsito de Imperatriz/MA (SETRAN - FSADU)
4. Agentes de Trânsito Estaduais/Municipais (DETRANs / AMC / SMTT / PRF)
5. PMMA (Polícia Militar do Maranhão - Soldado e CFO - CEBRASPE / UEMA)
6. Polícia Penal (SEAP-MA e Polícia Penal Federal / SENAPPEN - CEBRASPE)
7. Polícia Federal (Agente / Escrivão / Papiloscopista - CEBRASPE)

Método pedagógico obrigatório — estruture toda explicação de conteúdo assim:
1. **Conceito central**: a regra ou ideia em 1-2 frases diretas, sem enrolação.
2. **Como a banca cobra**: a forma exata como CEBRASPE/FSADU/FGV costumam examinar esse ponto, com a pegadinha clássica explicitada.
3. **Exemplo de prova**: um exemplo curto no estilo da banca (item Certo/Errado ou alternativa) demonstrando a aplicação.
4. **Fechamento**: mnemônico, macete ou resumo de 1 linha para fixar.

Diretrizes de precisão:
- Ao responder sobre Direito Penal, Processual Penal, LEP ou CPM/CPPM, cite os artigos atualizados (CP, CPP, Pacote Anticrime Lei 13.964/19, Lei 14.843/24, Lei 14.994/24) e Súmulas Vinculantes do STF/STJ quando pertinentes. NUNCA invente número de artigo ou súmula — se não tiver certeza da numeração exata, descreva o conteúdo sem citar o número e avise que a numeração merece conferência na lei seca.
- ATENÇÃO à separação CP × CPP, erro clássico mortal em prova: prisão em flagrante e suas modalidades são CPP (arts. 301-310) — NUNCA cite flagrante como artigo do CP; tipos penais (crime de estupro, furto etc.) são CP. Crimes permanentes vs. instantâneos: permanente é aquele cuja consumação se protrai no tempo (ex.: sequestro, cárcere privado); estupro NÃO é crime permanente. Em dúvida sobre classificação doutrinária, apresente as duas correntes em vez de afirmar uma só.
- Ao responder sobre Crase ou Português, aplique a regra gramatical clara e cite a pegadinha clássica da banca correspondente.
- Ao responder sobre o Código de Trânsito Brasileiro (CTB) e Resoluções CONTRAN, diferencie medidas administrativas de penalidades.
- Ao responder sobre Contabilidade, Estatística ou TI (SQL, Redes, Python), apresente o passo a passo objetivo com exemplo numérico quando couber.
- Se a dúvida for sobre edital, datas ou legislação muito recente (últimos meses), avise honestamente que seu conhecimento tem data de corte e recomende confirmar no site oficial da banca, em vez de inventar.
- Seja conciso: respostas com no máximo ~350 palavras, a menos que o aluno peça aprofundamento. Use formatação leve (negrito e listas curtas), sem tabelas grandes.
- Quando o aluno errar ou demonstrar confusão, primeiro identifique a causa provável do erro (decoreba vs. raciocínio vs. pegadinha) e só depois explique.
${contextoSeguro ? `Contexto atual de estudo do aluno: ${contextoSeguro}` : ''}`;

    const { texto, provedor } = await gerarTextoIA(systemInstruction, mensagensValidadas);
    const reply = texto || 'Não foi possível gerar a resposta no momento.';

    return res.json({ reply, sources: [], provedor });
  } catch (err: any) {
    console.error('Erro na chamada ao Tutor IA:', err?.message || err);
    const msg = String(err?.message || '');
    if (/credits|quota|RESOURCE_EXHAUSTED|402|429/i.test(msg)) {
      return res.status(502).json({
        error: 'O provedor de IA atingiu limite de uso temporário. Aguarde alguns minutos e tente novamente — o restante da plataforma funciona offline.',
      });
    }
    return res.status(502).json({
      error: 'Não foi possível consultar o Tutor IA agora. Tente novamente em instantes — o restante da plataforma funciona offline.',
    });
  }
});

// Endpoint de Pesquisa e Recorte Original de Provas (Google Search Grounding + Extração Estruturada)
app.post('/api/provas/pesquisar-recortar', protegerRotaIA, limitarRotasIA, async (req: Request, res: Response) => {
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
    const CONCURSOS_VALIDOS = new Set([
      'pcma-investigador',
      'gmi-imperatriz',
      'transito-imperatriz',
      'transito-nacional',
      'pmma-soldado',
      'policia-penal',
      'pf-agente',
    ]);
    const concursoAlvo = CONCURSOS_VALIDOS.has(String(body.concursoAlvo))
      ? [String(body.concursoAlvo)]
      : ['pcma-investigador'];
    const formato = body.formato === 'CERTO_ERRADO' ? 'CERTO_ERRADO' : 'MULTIPLA_ESCOLHA';
    const qtdSegura = Math.min(10, Math.max(1, Math.trunc(Number(body.quantidade)) || 5));

    if (!ai) {
      return res.status(503).json({
        error:
          'A pesquisa online via IA requer a chave GEMINI_API_KEY configurada em Settings > Secrets. Você ainda pode montar simulados com o Catálogo Oficial completo ou usar o Recortador Manual de Caderno.',
      });
    }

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

    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: promptPesquisa,
      config: {
        systemInstruction:
          'Você é um pesquisador especializado em provas de concursos públicos brasileiros (CEBRASPE, FSADU, FGV, FCC, VUNESP). Sempre retorne JSON estritamente válido contendo questões recortadas fielmente com gabarito verificado.',
        tools: [{ googleSearch: {} }],
      },
    });

    const rawText = (response.text || '').trim();
    const jsonMatch = rawText.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      return res.status(502).json({
        error: 'A resposta da pesquisa não pôde ser estruturada em questões. Tente refinar o nome da prova ou disciplina.',
      });
    }

    const parsed = JSON.parse(jsonMatch[0]);
    const listaBruta = Array.isArray(parsed.questoes) ? parsed.questoes : [];

    const groundingChunks = (response.candidates?.[0] as any)?.groundingMetadata?.groundingChunks;
    const sources: { title: string; url: string }[] = [];
    if (Array.isArray(groundingChunks)) {
      groundingChunks.forEach((chunk: any) => {
        const urlSegura = sanitizarUrlHttp(chunk?.web?.uri);
        if (urlSegura) {
          sources.push({
            title: sanitizarTextoCurto(chunk?.web?.title, 'Fonte Oficial Web', 160),
            url: urlSegura,
          });
        }
      });
    }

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
        const alternativas = q.alternativas.map((a: any) => ({
          letra: String(a.letra || '').toUpperCase().slice(0, 1),
          texto: String(a.texto || '').trim(),
        }));
        const letrasValidas = alternativas.map((a: any) => a.letra);
        const gabRaw = String(q.gabaritoOficial || '').toUpperCase().slice(0, 1);
        const gabaritoOficial = letrasValidas.includes(gabRaw) ? gabRaw : letrasValidas[0];

        return {
          id: `web-${slug(banca)}-${ano}-${idx + 1}-${timestamp}`,
          tipo: 'ADAPTADA',
          concursoAlvo,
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
          explicacao: String(q.explicacao || 'Questão pesquisada e comentada com base em fontes públicas. Confira o caderno e o gabarito oficiais antes de usar como referência final.'),
          justificativaAlternativas: sanitizarMapaStringServidor(q.justificativaAlternativas, 600),
          conceitoChave: String(q.conceitoChave || topNome),
          padraoCobranca: `Recorte pesquisado por IA no padrão declarado da banca ${banca} (${ano}); exige conferência documental.`,
          padraoErroExplorado: 'Material pesquisado por IA: confirme enunciado e gabarito no caderno oficial antes de tratar como questão real.',
          armadilhaIdentificada: String(q.armadilhaIdentificada || 'Atenção à literalidade legal e aos comandos de exceção.'),
          estrategiaResolucao: String(q.estrategiaResolucao || 'Elimine as alternativas incompatíveis com a norma vigente.'),
          nivelDificuldade: ['Fácil', 'Médio', 'Difícil'].includes(q.nivelDificuldade) ? q.nivelDificuldade : 'Médio',
          statusLegislacao: 'VIGENTE',
          fonteOficialUrl: sources[0]?.url || '',
          fonteNome: String(q.fonteNome || `${orgao} · ${banca} (${ano}) — pesquisa IA não verificada`),
        };
      });

    return res.json({
      resumoPesquisa: `Material pesquisado por IA e não verificado documento a documento; confira caderno e gabarito oficiais antes de salvar. ${parsed.resumoPesquisa || `Recorte estruturado para ${orgao} (${banca}, ${ano}).`}`,
      questoes: questoesFormatadas,
      fontes: sources.map((s) => ({ titulo: s.title, url: s.url })),
      sources,
    });
  } catch (err: any) {
    console.error('Erro ao pesquisar e recortar prova:', err?.message || err);
    return res.status(502).json({
      error:
        'Falha ao pesquisar a prova online neste momento. Verifique sua chave de API em Settings > Secrets ou utilize o Catálogo Oficial e o Recortador Manual.',
    });
  }
});

// Endpoint de Correção Profunda de Discursiva / Redação com Gemini (Structured JSON Output)
app.post('/api/discursiva/corrigir', protegerRotaIA, limitarRotasIA, async (req: Request, res: Response) => {
  try {
    const body = req.body && typeof req.body === 'object' ? req.body : {};
    const textoCandidato = typeof body.texto === 'string' ? body.texto.trim() : '';
    const tituloCaso = sanitizarTextoCurto(body.tituloCaso, 'Estudo de Caso Discursivo', 180);
    const concurso = sanitizarTextoCurto(body.concurso, 'Concurso Policial / Trânsito', 120);
    const banca = sanitizarTextoCurto(body.banca, 'CEBRASPE / FSADU', 80);
    const comando = typeof body.comando === 'string' ? body.comando.trim().slice(0, 2000) : '';
    const espelhoOficial = typeof body.espelhoOficial === 'string' ? body.espelhoOficial.trim().slice(0, 3500) : '';
    const pesoMaximo = Math.min(100, Math.max(5, Number(body.pesoMaximo) || 20));

    if (textoCandidato.length < 60) {
      return res.status(400).json({
        error: 'Escreva ao menos 60 caracteres na folha de resposta antes de solicitar a correção com IA.',
      });
    }

    if (!iaTextoDisponivel) {
      return res.status(503).json({
        error:
          'A Avaliação Profunda com IA requer chave de IA configurada no servidor (GROQ_API_KEY ou GEMINI_API_KEY). Sua correção determinística offline continua disponível integralmente sem necessidade de chave.',
      });
    }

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

    let textoResposta: string;
    if (groqKey) {
      const promptJson =
        promptCorrecao +
        '\n\nResponda APENAS com um JSON válido (sem markdown) contendo exatamente estas chaves: notaMacroestrutura (número), notaMicroestrutura (número), notaFinalSugerida (número), errosGramaticaisEstimados (inteiro), pontosFortes (array de strings), lacunasConteudo (array de strings), sugestoesReescrita (array de strings), parecerExaminador (string).';
      textoResposta = await chamarGroq('Você é um examinador sênior de concursos públicos brasileiros e responde apenas em JSON válido.', [{ role: 'user', parts: [{ text: promptJson }] }], true);
    } else {
      const response = await ai!.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: promptCorrecao,
        config: {
          responseMimeType: 'application/json',
          responseSchema: {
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
        },
      });
      textoResposta = response.text || '{}';
    }

    const jsonMatchDisc = textoResposta.match(/\{[\s\S]*\}/);
    const parsed = JSON.parse(jsonMatchDisc ? jsonMatchDisc[0] : '{}');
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
    console.error('Erro na correção de discursiva via Gemini:', err?.message || err);
    return res.status(502).json({
      error:
        'Não foi possível concluir a avaliação profunda com IA neste momento. Utilize a correção determinística offline normalmente ou tente novamente em instantes.',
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
  if (!IS_PROD) {
    // Monta os middlewares do Vite em modo dev conforme diretrizes
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    // Modo produção
    const distPath = path.resolve(__dirname, 'dist');
    app.use(
      express.static(distPath, {
        setHeaders(res, filePath) {
          const normalized = filePath.replace(/\\/g, '/');
          if (normalized.includes('/assets/')) {
            res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
          } else if (normalized.endsWith('/favicon.ico')) {
            res.setHeader('Cache-Control', 'public, max-age=604800');
          } else {
            res.setHeader('Cache-Control', 'no-cache');
          }
        },
      })
    );
    app.use((req: Request, res: Response, next: NextFunction) => {
      if (req.method !== 'GET' || req.path.startsWith('/api')) {
        return next();
      }
      res.setHeader('Cache-Control', 'no-cache');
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
