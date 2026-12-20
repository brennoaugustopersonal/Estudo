import { auth } from '../firebase';

/**
 * Executa requisições às rotas de IA do backend anexando automaticamente
 * o token JWT da sessão Firebase do aluno autenticado (quando disponível),
 * sem exigir nenhum modal manual de token.
 */
export async function fetchIA(input: RequestInfo | URL, init?: RequestInit): Promise<Response> {
  const headers = new Headers(init?.headers || {});

  try {
    const currentUser = auth.currentUser;
    if (currentUser && !headers.has('Authorization')) {
      const idToken = await currentUser.getIdToken();
      if (idToken) {
        headers.set('Authorization', `Bearer ${idToken}`);
      }
    }
  } catch {
    // Segue sem header caso o token temporariamente não esteja disponível.
  }

  return fetch(input, {
    ...init,
    headers,
  });
}
