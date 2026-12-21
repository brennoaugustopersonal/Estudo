import assert from 'node:assert/strict';
import test from 'node:test';
import { QUESTOES_DATA } from '../data/questoes';
import { criarBuscaQuestoes, filtrarEstadoDaSessao, filtrarQuestoesPorIds } from './filtrosQuestoes';

function buscaOriginal(termo: string) {
  const normalizar = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const chave = normalizar(termo).trim();
  return QUESTOES_DATA.filter((q) =>
    normalizar(`${q.enunciado} ${q.topicoNome} ${q.conceitoChave} ${q.concursoOrigem}`).includes(chave)
  );
}

const ids = QUESTOES_DATA.slice(0, 5000).map((q) => q.id);
const errosOriginal = () => QUESTOES_DATA.filter((q) => ids.includes(q.id));

test('busca preserva resultados e ordem do acervo e distingue recortes de mesmo id', () => {
  const buscar = criarBuscaQuestoes();
  for (const termo of ['constitucional', '  AÇãO ', 'sem-resultado-xx123', '']) {
    assert.deepEqual(buscar(QUESTOES_DATA, termo), buscaOriginal(termo));
  }
  const recorte = { ...QUESTOES_DATA[0], enunciado: 'nova edição XYZ123' };
  assert.deepEqual(buscar([recorte], 'edicao xyz123'), [recorte]);
});

test('filtro de erros preserva ordem, ignora IDs externos e repetidos e mantém respostas na sessão', () => {
  assert.deepEqual(filtrarQuestoesPorIds(QUESTOES_DATA, ids), errosOriginal());
  const [a, b, c] = QUESTOES_DATA;
  const questoes = [a, b, c];
  assert.deepEqual(filtrarQuestoesPorIds(questoes, [c.id, a.id, 'externo', c.id]), [a, c]);
  assert.deepEqual(filtrarEstadoDaSessao(questoes, [], 'ERRADAS_RECENTES', []), []);
  assert.deepEqual(filtrarEstadoDaSessao(questoes, [], 'ERRADAS_RECENTES', [c.id, b.id]), [b, c]);
});

test('benchmark com duas passagens de aquecimento e mediana de onze execuções', {
  skip: !process.env.BENCH_FILTROS,
}, () => {
  const buscar = criarBuscaQuestoes();
  const medir = (fn: () => unknown[]) => {
    const tempos: number[] = [];
    for (let i = 0; i < 13; i++) {
      const inicio = performance.now();
      fn();
      if (i >= 2) tempos.push(performance.now() - inicio);
    }
    return tempos.sort((a, b) => a - b)[5];
  };
  const inicio = performance.now();
  const resultado = buscar(QUESTOES_DATA, 'constitucional');
  const primeiraBusca = performance.now() - inicio;
  console.table({
    itens: QUESTOES_DATA.length,
    resultados: resultado.length,
    primeiraBusca,
    buscaAntes: medir(() => buscaOriginal('constitucional')),
    buscaDepois: medir(() => buscar(QUESTOES_DATA, 'constitucional')),
    errosAntes: medir(errosOriginal),
    errosDepois: medir(() => filtrarQuestoesPorIds(QUESTOES_DATA, ids)),
  });
});
