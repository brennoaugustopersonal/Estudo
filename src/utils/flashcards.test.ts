import test from 'node:test';
import assert from 'node:assert/strict';
import { CONCURSOS_DATA } from '../data/concursos';
import { FLASHCARDS_BANCO, cartaoDeLei, cartaoDeMacete, cartaoDePegadinha } from '../data/flashcardsBanco';
import {
  avaliarCartao, cartoesDoEdital, montarFila, novosRestantesHoje, NOVOS_POR_DIA, resumirBaralho, venceEm,
  type RegistrosFlashcards,
} from './flashcards';

const hoje = '2026-12-22';

test('a agenda cresce com acertos e recomeça no erro', () => {
  const primeira = avaliarCartao(undefined, 'BOM', hoje);
  assert.deepEqual([primeira.intervalo, primeira.proxima, primeira.primeira], [2, '2026-12-24', hoje]);
  const segunda = avaliarCartao(primeira, 'BOM', '2026-12-24');
  assert.equal(segunda.proxima, '2026-12-28');
  assert.equal(segunda.primeira, hoje);
  const erro = avaliarCartao(segunda, 'ERREI', '2026-12-28');
  assert.deepEqual([erro.intervalo, erro.proxima], [0, '2026-12-28']);
  let r = primeira;
  for (let i = 0; i < 12; i++) r = avaliarCartao(r, 'FACIL', hoje);
  assert.equal(r.intervalo, 180);
});

test('registros antigos sem agenda continuam valendo', () => {
  assert.equal(venceEm({ avaliacao: 'ERREI', atualizadoEm: '2026-12-20T10:00:00.000Z' }), '2026-12-20');
  assert.equal(venceEm({ avaliacao: 'BOM', atualizadoEm: '2026-12-20T10:00:00.000Z' }), '2026-12-23');
});

test('a fila traz os vencidos antes e respeita o limite de novos', () => {
  const [a, b, c] = FLASHCARDS_BANCO;
  const registros: RegistrosFlashcards = {
    [a.id]: { ...avaliarCartao(undefined, 'BOM', '2026-12-20'), proxima: '2026-12-22' },
    [b.id]: { ...avaliarCartao(undefined, 'BOM', '2026-12-10'), proxima: '2026-12-12' },
    [c.id]: { ...avaliarCartao(undefined, 'FACIL', hoje) },
  };
  const fila = montarFila(FLASHCARDS_BANCO, registros, hoje, novosRestantesHoje(registros, hoje));
  assert.deepEqual(fila.slice(0, 2).map((x) => x.id), [b.id, a.id]);
  assert.equal(fila.length, 2 + NOVOS_POR_DIA - 1);
  assert.equal(new Set(fila.map((x) => x.id)).size, fila.length);
  assert.ok(new Set(fila.slice(2).map((x) => x.disciplinaId)).size >= 10);
  assert.equal(resumirBaralho(FLASHCARDS_BANCO, registros, hoje).vencidos, 2);
});

test('cartões têm pergunta que se entende sozinha', () => {
  assert.deepEqual(cartaoDeLei('Art. 17. A autoridade policial não poderá mandar arquivar autos de inquérito.', 'não poderá mandar arquivar', 'nota'),
    { comando: 'Complete o texto da lei', frente: 'Art. 17. A autoridade policial _____ autos de inquérito.', verso: 'não poderá mandar arquivar', detalhe: 'nota' });
  assert.equal(cartaoDeMacete({ sigla: 'LIMPE', significado: 'Legalidade...', aplicacao: '' }).frente, 'LIMPE');
  assert.equal(cartaoDeMacete({ sigla: 'EXIGIR = CONCUSSÃO', significado: 'Verbo da concussão', aplicacao: '' }).verso, 'EXIGIR = CONCUSSÃO');
  assert.equal(cartaoDePegadinha('A lista de inexigibilidade é exemplificativa.', 'Chamá-la de taxativa.').verso, 'Certo.');
  assert.match(
    cartaoDePegadinha('O policial que exige dinheiro comete concussão.', 'Dizer que o policial que exige dinheiro comete corrupção passiva (ERRADO!).').frente,
    /^O policial que exige dinheiro comete corrupção passiva$/
  );

  const ids = new Set(FLASHCARDS_BANCO.map((c) => c.id));
  assert.equal(ids.size, FLASHCARDS_BANCO.length);
  const julgar = FLASHCARDS_BANCO.filter((c) => c.comando === 'Certo ou errado?');
  const certos = julgar.filter((c) => c.verso === 'Certo.').length / julgar.length;
  assert.ok(certos > 0.35 && certos < 0.65, `${certos} de respostas "certo"`);
  for (const c of FLASHCARDS_BANCO) {
    assert.ok(c.frente && c.verso && !/ERRADO|undefined/.test(c.frente), `${c.id}: ${c.frente}`);
    if (c.comando === 'Certo ou errado?') {
      assert.doesNotMatch(c.frente, /![)"”]*\.?$|\([^)]*(?:revogad|é a regra|na verdade)[^)]*\)/i, `${c.id} entrega a resposta: ${c.frente}`);
    }
    if (c.categoria === 'LEI_SECA') assert.ok(!c.frente.includes(c.verso), `${c.id} mostra a resposta`);
  }
});

test('toda carreira tem baralho próprio', () => {
  for (const concurso of CONCURSOS_DATA) {
    const total = cartoesDoEdital(concurso, FLASHCARDS_BANCO).length;
    assert.ok(total >= 40, `${concurso.id}: ${total}`);
  }
});
