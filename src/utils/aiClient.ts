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

  const digitado = window.prompt(
    'Este servidor protege as rotas de IA. Cole o token de acesso configurado no servidor (AI_ACCESS_TOKEN). Ele ficará salvo apenas neste navegador.'
  );
  if (!digitado?.trim()) return primeiraResposta;

  const token = digitado.trim();
  salvarTokenAcessoIA(token);
  return fetch(input, {
    ...init,
    headers: headersComToken(init, token),
  });
}
