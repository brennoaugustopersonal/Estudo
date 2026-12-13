import test from 'node:test';
import assert from 'node:assert/strict';
import {
  consumirEstadoNavegacaoRecarregado,
  limparRecargaLazy,
  prepararRecargaLazy,
  recargaLazyJaTentada,
  registrarEstadoNavegacao,
} from './navegacaoRecarga';

function definirWindow(valor: unknown) {
  Object.defineProperty(globalThis, 'window', {
    value: valor,
    configurable: true,
    writable: true,
  });
}

function removerWindow() {
  delete (globalThis as { window?: unknown }).window;
}

test('navegação lazy não derruba a interface quando sessionStorage está bloqueado', () => {
  const windowBloqueada = {};
  Object.defineProperty(windowBloqueada, 'sessionStorage', {
    configurable: true,
    get() {
      throw new Error('armazenamento bloqueado');
    },
  });
  definirWindow(windowBloqueada);
  try {
    assert.equal(prepararRecargaLazy('SimuladoView'), false);
    assert.equal(recargaLazyJaTentada('SimuladoView'), false);
    assert.doesNotThrow(() => limparRecargaLazy('SimuladoView'));
  } finally {
    removerWindow();
  }
});

test('navegação lazy preserva aba e tópico solicitados antes da recarga', () => {
  const dados = new Map<string, string>();
  const storage = {
    getItem: (chave: string) => dados.get(chave) ?? null,
    setItem: (chave: string, valor: string) => void dados.set(chave, valor),
    removeItem: (chave: string) => void dados.delete(chave),
  } as Storage;
  definirWindow({ sessionStorage: storage });
  try {
    registrarEstadoNavegacao({
      abaAtiva: 'teoria',
      concursoAtivoId: 'pcma-investigador',
      teoriaPreset: { moduloId: 'dir-penal', topicoId: 'inquerito-policial' },
    });
    assert.equal(prepararRecargaLazy('TeoriaCompletaView'), true);
    assert.equal(recargaLazyJaTentada('TeoriaCompletaView'), true);
    assert.deepEqual(consumirEstadoNavegacaoRecarregado(), {
      abaAtiva: 'teoria',
      concursoAtivoId: 'pcma-investigador',
      teoriaPreset: { moduloId: 'dir-penal', topicoId: 'inquerito-policial' },
    });
    assert.equal(consumirEstadoNavegacaoRecarregado(), null);
  } finally {
    removerWindow();
  }
});
