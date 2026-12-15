const AI_TOKEN_STORAGE_KEY = 'metaconcursos_ai_access_token_v1';

export function obterTokenAcessoIA(): string {
  try {
    return window.localStorage.getItem(AI_TOKEN_STORAGE_KEY) || '';
  } catch {
    return '';
  }
}

export function salvarTokenAcessoIA(token: string) {
  try {
    const limpo = token.trim();
    if (limpo) {
      window.localStorage.setItem(AI_TOKEN_STORAGE_KEY, limpo);
    } else {
      window.localStorage.removeItem(AI_TOKEN_STORAGE_KEY);
    }
  } catch {
    // Armazenamento indisponível: a requisição atual ainda pode usar o token digitado.
  }
}

export const EVENTO_SOLICITAR_TOKEN_IA = 'metaconcursos:solicitar-token-ia';

let promessaPendente: Promise<string | null> | null = null;
let resolverPendente: ((token: string | null) => void) | null = null;

function solicitarTokenViaModal(): Promise<string | null> {
  if (typeof window === 'undefined') return Promise.resolve(null);
  if (!promessaPendente) {
    promessaPendente = new Promise((resolve) => {
      resolverPendente = resolve;
    });
    window.dispatchEvent(new CustomEvent(EVENTO_SOLICITAR_TOKEN_IA));
  }
  return promessaPendente;
}

export function responderSolicitacaoTokenIA(token: string | null) {
  resolverPendente?.(token);
  resolverPendente = null;
  promessaPendente = null;
}

function headersComToken(init?: RequestInit, token = obterTokenAcessoIA()): Headers {
  const headers = new Headers(init?.headers || {});
  if (token) headers.set('x-ai-access-token', token);
  return headers;
}

export async function fetchIA(input: RequestInfo | URL, init?: RequestInit): Promise<Response> {
  const primeiraResposta = await fetch(input, {
    ...init,
    headers: headersComToken(init),
  });

  if (primeiraResposta.status !== 401 || typeof window === 'undefined') {
    return primeiraResposta;
  }

  const payload = await primeiraResposta.clone().json().catch(() => null);
  if (!payload?.authRequired) return primeiraResposta;

  const digitado = await solicitarTokenViaModal();
  if (!digitado?.trim()) return primeiraResposta;

  const token = digitado.trim();
  salvarTokenAcessoIA(token);
  return fetch(input, {
    ...init,
    headers: headersComToken(init, token),
  });
}
