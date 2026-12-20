import { GoogleGenAI } from '@google/genai';

export const GEMINI_MODEL_PADRAO = 'gemini-2.5-flash';
export const GROQ_MODELOS_FALLBACK = [
  'openai/gpt-oss-120b',
  'openai/gpt-oss-20b',
  'qwen/qwen3.6-27b',
] as const;

export type TierCotaIA = 'trial' | 'paid' | 'admin';

export interface LimitesCotaIA {
  trial: number;
  paid: number;
  admin: number;
}

export interface ResultadoCotaIA {
  permitido: boolean;
  tier: TierCotaIA;
  usado: number;
  limite: number;
  restante: number;
  diaChave: string;
}

export interface MensagemChatIA {
  role: 'user' | 'assistant';
  content: string;
}

export interface OpcoesGeracaoIA {
  systemInstruction: string;
  messages: MensagemChatIA[];
  enableGoogleSearch?: boolean;
  requireWebGrounding?: boolean;
  jsonMode?: boolean;
  geminiResponseSchema?: Record<string, unknown>;
}

export interface FonteWebIA {
  title: string;
  url: string;
}

export interface ResultadoGeracaoIA {
  text: string;
  sources: FonteWebIA[];
  provider: 'gemini' | 'groq';
  model: string;
}

export function obterDiaChaveBrasilia(agora: Date = new Date()): string {
  // UTC-3 fixo (America/Sao_Paulo sem horário de verão desde 2019)
  const deslocado = new Date(agora.getTime() - 3 * 60 * 60 * 1000);
  return deslocado.toISOString().slice(0, 10);
}

export class GerenciadorCotaDiariaIA {
  private readonly usoPorUsuario = new Map<string, { dia: string; contagem: number }>();
  private readonly limites: LimitesCotaIA;

  constructor(limites?: Partial<LimitesCotaIA>) {
    this.limites = {
      trial: Math.max(1, Math.trunc(limites?.trial ?? 15)),
      paid: Math.max(1, Math.trunc(limites?.paid ?? 80)),
      admin: Math.max(1, Math.trunc(limites?.admin ?? 500)),
    };
  }

  obterLimite(tier: TierCotaIA): number {
    return this.limites[tier];
  }

  consultar(uid: string, tier: TierCotaIA, agora: Date = new Date()): ResultadoCotaIA {
    const diaChave = obterDiaChaveBrasilia(agora);
    const limite = this.obterLimite(tier);
    const registro = this.usoPorUsuario.get(uid);
    const usado = registro && registro.dia === diaChave ? registro.contagem : 0;
    const restante = Math.max(0, limite - usado);
    return {
      permitido: usado < limite,
      tier,
      usado,
      limite,
      restante,
      diaChave,
    };
  }

  consumir(uid: string, tier: TierCotaIA, agora: Date = new Date()): ResultadoCotaIA {
    const diaChave = obterDiaChaveBrasilia(agora);
    const limite = this.obterLimite(tier);
    const registro = this.usoPorUsuario.get(uid);
    const usadoAtual = registro && registro.dia === diaChave ? registro.contagem : 0;

    if (usadoAtual >= limite) {
      return {
        permitido: false,
        tier,
        usado: usadoAtual,
        limite,
        restante: 0,
        diaChave,
      };
    }

    const novoUsado = usadoAtual + 1;
    this.usoPorUsuario.set(uid, { dia: diaChave, contagem: novoUsado });

    if (this.usoPorUsuario.size > 2000) {
      for (const [chave, valor] of this.usoPorUsuario.entries()) {
        if (valor.dia !== diaChave) {
          this.usoPorUsuario.delete(chave);
        }
      }
    }

    return {
      permitido: true,
      tier,
      usado: novoUsado,
      limite,
      restante: Math.max(0, limite - novoUsado),
      diaChave,
    };
  }

  estornar(uid: string, agora: Date = new Date()): void {
    const diaChave = obterDiaChaveBrasilia(agora);
    const registro = this.usoPorUsuario.get(uid);
    if (registro && registro.dia === diaChave && registro.contagem > 0) {
      this.usoPorUsuario.set(uid, { dia: diaChave, contagem: registro.contagem - 1 });
    }
  }
}

function sanitizarUrlHttp(raw: unknown): string | null {
  if (typeof raw !== 'string') return null;
  try {
    const parsed = new URL(raw.trim());
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') return null;
    return parsed.toString();
  } catch {
    return null;
  }
}

function sanitizarTextoCurto(val: unknown, fallback: string, maxLen = 160): string {
  if (typeof val !== 'string') return fallback;
  const limpo = val.replace(/[\r\n\t]+/g, ' ').trim();
  return limpo ? limpo.slice(0, maxLen) : fallback;
}

export async function chamarGroqFallback(
  groqApiKey: string,
  opcoes: OpcoesGeracaoIA,
  modelos: readonly string[] = GROQ_MODELOS_FALLBACK,
  fetchImpl: typeof fetch = fetch
): Promise<ResultadoGeracaoIA> {
  const openAiMessages: { role: 'system' | 'user' | 'assistant'; content: string }[] = [
    { role: 'system', content: opcoes.systemInstruction },
    ...opcoes.messages.map((m) => ({
      role: m.role,
      content: m.content,
    })),
  ];

  let ultimoErro: Error | null = null;

  for (const model of modelos) {
    try {
      const bodyPayload: Record<string, unknown> = {
        model,
        messages: openAiMessages,
        temperature: opcoes.jsonMode ? 0.2 : 0.4,
      };
      if (opcoes.jsonMode) {
        bodyPayload.response_format = { type: 'json_object' };
      }

      const resp = await fetchImpl('https://api.groq.com/openai/v1/chat/completions', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${groqApiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(bodyPayload),
      });

      if (!resp.ok) {
        const errText = await resp.text().catch(() => '');
        ultimoErro = new Error(`Groq ${model} HTTP ${resp.status}: ${errText.slice(0, 200)}`);
        // Se for 401/403 (chave inválida), não adianta testar outros modelos
        if (resp.status === 401 || resp.status === 403) {
          throw ultimoErro;
        }
        continue;
      }

      const data = (await resp.json()) as {
        choices?: { message?: { content?: string } }[];
      };
      const text = (data.choices?.[0]?.message?.content || '').trim();
      if (!text) {
        ultimoErro = new Error(`Groq ${model} retornou resposta vazia.`);
        continue;
      }

      return {
        text,
        sources: [],
        provider: 'groq',
        model,
      };
    } catch (err) {
      ultimoErro = err instanceof Error ? err : new Error(String(err));
      if (ultimoErro.message.includes('HTTP 401') || ultimoErro.message.includes('HTTP 403')) {
        throw ultimoErro;
      }
    }
  }

  throw ultimoErro || new Error('Todos os modelos de fallback do Groq falharam.');
}

export interface ProvedorIAConfig {
  geminiApiKey?: string;
  geminiModel?: string;
  groqApiKey?: string;
  groqModels?: readonly string[];
  fetchImpl?: typeof fetch;
}

export async function gerarRespostaIAComFallback(
  config: ProvedorIAConfig,
  opcoes: OpcoesGeracaoIA
): Promise<ResultadoGeracaoIA> {
  const geminiKey = (config.geminiApiKey || '').trim();
  const groqKey = (config.groqApiKey || '').trim();
  const geminiModel = (config.geminiModel || '').trim() || GEMINI_MODEL_PADRAO;
  const groqModels =
    config.groqModels && config.groqModels.length > 0 ? config.groqModels : GROQ_MODELOS_FALLBACK;

  if (!geminiKey && !groqKey) {
    throw new Error('NO_AI_PROVIDER_CONFIGURED');
  }

  let erroGemini: Error | null = null;

  if (geminiKey) {
    try {
      const ai = new GoogleGenAI({ apiKey: geminiKey });
      const geminiContents = opcoes.messages.map((m) => ({
        role: m.role === 'assistant' ? 'model' : 'user',
        parts: [{ text: m.content }],
      }));

      const geminiConfig: Record<string, unknown> = {
        systemInstruction: opcoes.systemInstruction,
      };
      if (opcoes.enableGoogleSearch) {
        geminiConfig.tools = [{ googleSearch: {} }];
      }
      if (opcoes.jsonMode) {
        geminiConfig.responseMimeType = 'application/json';
      }
      if (opcoes.geminiResponseSchema) {
        geminiConfig.responseSchema = opcoes.geminiResponseSchema;
      }

      const response = await ai.models.generateContent({
        model: geminiModel,
        contents: geminiContents,
        config: geminiConfig,
      });

      const text = (response.text || '').trim();
      if (!text) {
        throw new Error(`Gemini ${geminiModel} retornou resposta vazia.`);
      }

      const groundingChunks = (response.candidates?.[0] as any)?.groundingMetadata?.groundingChunks;
      const sources: FonteWebIA[] = [];
      if (Array.isArray(groundingChunks)) {
        groundingChunks.forEach((chunk: any) => {
          const urlSegura = sanitizarUrlHttp(chunk?.web?.uri);
          if (urlSegura) {
            sources.push({
              title: sanitizarTextoCurto(chunk?.web?.title, 'Referência Web Oficial', 160),
              url: urlSegura,
            });
          }
        });
      }

      return {
        text,
        sources,
        provider: 'gemini',
        model: geminiModel,
      };
    } catch (err) {
      erroGemini = err instanceof Error ? err : new Error(String(err));
      console.warn(`[IA] Gemini (${geminiModel}) falhou, tentando fallback Groq:`, erroGemini.message);
    }
  }

  if (groqKey && !opcoes.requireWebGrounding) {
    return chamarGroqFallback(groqKey, opcoes, groqModels, config.fetchImpl || fetch);
  }

  if (opcoes.requireWebGrounding) {
    throw (
      erroGemini ||
      new Error('Pesquisa oficial com fontes web exige GEMINI_API_KEY com Google Search Grounding.')
    );
  }

  throw erroGemini || new Error('Nenhum provedor de IA respondeu.');
}
