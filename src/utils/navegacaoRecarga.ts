export type EstadoNavegacaoRecarregavel = {
  uid?: string;
  abaAtiva?: string;
  concursoAtivoId?: string;
  simuladoPreset?: unknown;
  teoriaPreset?: unknown;
  questoesPreset?: unknown;
  leiSecaPreset?: unknown;
  questaoFocadaId?: string | null;
};

const CHAVE_ESTADO_NAVEGACAO = 'metaconcursos:estado-navegacao-recarga';
let estadoAtual: EstadoNavegacaoRecarregavel = {};

function storageSessao(): Storage | null {
  try {
    return typeof window === 'undefined' ? null : window.sessionStorage;
  } catch {
    return null;
  }
}

export function registrarEstadoNavegacao(estado: EstadoNavegacaoRecarregavel) {
  estadoAtual = { ...estado };
}

function chaveMarcadorLazy(chave: string) {
  return `lazy-reload:${chave}`;
}

export function prepararRecargaLazy(chave: string): boolean {
  const storage = storageSessao();
  if (!storage) return false;
  const marcador = chaveMarcadorLazy(chave);
  try {
    const estadoSerializado = JSON.stringify(estadoAtual);
    storage.setItem(marcador, '1');
    storage.setItem(CHAVE_ESTADO_NAVEGACAO, estadoSerializado);
    return true;
  } catch {
    try {
      storage.removeItem(marcador);
      storage.removeItem(CHAVE_ESTADO_NAVEGACAO);
    } catch {
      // Armazenamento indisponível: o fallback visual será usado sem tentar recarregar.
    }
    return false;
  }
}

export function recargaLazyJaTentada(chave: string): boolean {
  const storage = storageSessao();
  if (!storage) return false;
  try {
    return storage.getItem(chaveMarcadorLazy(chave)) === '1';
  } catch {
    return false;
  }
}

export function limparRecargaLazy(chave: string) {
  const storage = storageSessao();
  if (!storage) return;
  try {
    storage.removeItem(chaveMarcadorLazy(chave));
    storage.removeItem(CHAVE_ESTADO_NAVEGACAO);
  } catch {
    // Falha de armazenamento não deve impedir a renderização da rota.
  }
}

export function consumirEstadoNavegacaoRecarregado(uid?: string): EstadoNavegacaoRecarregavel | null {
  const storage = storageSessao();
  if (!storage) return null;
  try {
    const bruto = storage.getItem(CHAVE_ESTADO_NAVEGACAO);
    if (!bruto) return null;
    storage.removeItem(CHAVE_ESTADO_NAVEGACAO);
    const estado = JSON.parse(bruto) as EstadoNavegacaoRecarregavel | null;
    return estado && typeof estado === 'object' && estado.uid === uid ? estado : null;
  } catch {
    return null;
  }
}
