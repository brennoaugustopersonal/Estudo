import crypto from 'node:crypto';

/**
 * Passe que libera os arquivos de estudo no servidor. Vai em um cookie que só /assets recebe: quem não
 * tem acesso não baixa aulas, questões e provas nem pelo endereço direto do arquivo.
 */
const COOKIE = 'mc_conteudo';
export const DURACAO_SESSAO_MS = 12 * 60 * 60 * 1000;

const assinar = (texto: string, chave: Buffer) => crypto.createHmac('sha256', chave).update(texto).digest('base64url');

/** Todas as instâncias do servidor chegam à mesma chave sem um segredo novo para configurar. */
export function derivarChaveSessao(...segredos: (string | undefined)[]): Buffer {
  const segredo = segredos.map((s) => s?.trim()).find(Boolean);
  return segredo ? crypto.createHmac('sha256', segredo).update('metaconcursos:sessao-conteudo:v1').digest() : crypto.randomBytes(32);
}

export function criarPasse(uid: string, expiraEm: number, chave: Buffer): string {
  const corpo = Buffer.from(JSON.stringify([uid, expiraEm])).toString('base64url');
  return `${corpo}.${assinar(corpo, chave)}`;
}

export function passeValido(passe: string | undefined, chave: Buffer, agora = Date.now()): boolean {
  const [corpo, marca, sobra] = (passe ?? '').split('.');
  if (!corpo || !marca || sobra !== undefined) return false;
  const esperada = Buffer.from(assinar(corpo, chave));
  const recebida = Buffer.from(marca);
  if (esperada.length !== recebida.length || !crypto.timingSafeEqual(esperada, recebida)) return false;
  try {
    const [, expiraEm] = JSON.parse(Buffer.from(corpo, 'base64url').toString()) as [string, number];
    return typeof expiraEm === 'number' && expiraEm > agora;
  } catch {
    return false;
  }
}

export function lerPasse(cookies: string | undefined): string | undefined {
  return cookies?.split(';').map((c) => c.trim()).find((c) => c.startsWith(`${COOKIE}=`))?.slice(COOKIE.length + 1);
}

export function cookieDoPasse(passe: string, expiraEm: number, seguro: boolean, agora = Date.now()): string {
  const duracao = Math.max(0, Math.floor((expiraEm - agora) / 1000));
  return `${COOKIE}=${passe}; Path=/assets; Max-Age=${duracao}; HttpOnly; SameSite=Lax${seguro ? '; Secure' : ''}`;
}
