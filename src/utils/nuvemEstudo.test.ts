import test from 'node:test';
import assert from 'node:assert/strict';
import type { ItemRevisaoEspacada, TentativaRegistro } from '../types';
import { MEDALHAS_PADRAO } from './gamification';
import {
  juntar, juntarNotas, lerLinhas, LIMITE_PARTE_BYTES, medalhasGanhas, planejarEnvio, repartir, separarNotas,
  unirHistoricoXP, unirLinhas, unirMedalhas, unirNotas, unirRevisoes, unirTentativas,
  type Estudo, type Linha, type ParteRemota,
} from './nuvemEstudo';
import { unirFlashcards } from './studentStorage';

const tentativa = (id: string, extra: Partial<TentativaRegistro> = {}): TentativaRegistro => ({
  id, questaoId: `q-${id}`, respostaUsuario: 'B', acertou: false, tempoSegundos: 42, confianca: 'MEDIA',
  tipoErro: 'FALTA_CONHECIMENTO', dataTentativa: '2026-12-20T10:00:00.000Z', ...extra,
});
const revisao = (questaoId: string, extra: Partial<ItemRevisaoEspacada> = {}): ItemRevisaoEspacada => ({
  questaoId, topicoId: 'crase', disciplinaId: 'portugues', intervaloDias: 1, fatorFacilidade: 2.36, repeticoes: 0,
  proximaRevisaoData: '2026-12-21', ultimaRevisaoData: '2026-12-20', historicoAcertos: [true, false],
  intervaloAnteriorDias: 1, fatorFacilidadeAnterior: 2.5, repeticoesAnteriores: 0,
  atualizadoEm: '2026-12-20T10:00:00.000Z', ...extra,
});
const vazio = (): Estudo => ({ tentativas: [], itensRevisao: [], notas: {}, flashcards: {}, historicoXP: [], medalhas: {}, extras: {} });
const completo = (): Estudo => ({
  tentativas: [tentativa('b', { dataTentativa: '2026-12-21T09:00:00.000Z', atualizadoEm: '2026-12-21T09:05:00.000Z' }), tentativa('a')],
  itensRevisao: [revisao('q-a'), revisao('q-antiga', { atualizadoEm: undefined, intervaloAnteriorDias: undefined })],
  notas: { 'q-a': { texto: 'Crase só antes de feminino — "à"', em: '2026-12-20T11:00:00.000Z' }, 'q-b': { texto: '', em: '2026-12-20T12:00:00.000Z' } },
  flashcards: { c1: { avaliacao: 'BOM', atualizadoEm: '2026-12-20T10:00:00.000Z', intervalo: 2, proxima: '2026-12-22', primeira: '2026-12-20' }, legado: { avaliacao: 'FACIL', atualizadoEm: '2026-11-01T10:00:00.000Z' } },
  historicoXP: [{ id: 'xp-1', descricao: 'Missão Diária: Bloco', pontosXP: 40, data: '2026-12-20T10:00:00.000Z', origem: 'MEDALHA' }],
  medalhas: { 'badge-primeiro-tiro': '2026-12-20T10:00:00.000Z' },
  extras: { 'l:cf-5': { em: '2026-12-20T10:00:00.000Z', valor: '"Art. 5º"' }, 'w:caso-1': { em: '2026-12-20T10:00:00.000Z', valor: null } },
});

/** Um banco de mentira com a mesma regra do app: a nuvem só recebe o que o plano de envio manda. */
function nuvem() {
  const partes = new Map<string, ParteRemota>();
  return {
    partes,
    enviar(estudo: Estudo, geracao = '') {
      const envio = planejarEnvio(partes, repartir(estudo), geracao);
      for (const [id, linhas] of envio) {
        if (linhas) partes.set(id, { geracao, linhas: lerLinhas(JSON.stringify(linhas)) });
        else partes.delete(id);
      }
      return envio.size;
    },
    baixar: (geracao = '') => juntar([...partes].flatMap(([id, p]): [string, Linha[]][] => (p.geracao === geracao ? [[id, p.linhas]] : []))),
  };
}
const unir = (local: Estudo, remoto: Estudo): Estudo => ({
  tentativas: unirTentativas(local.tentativas, remoto.tentativas),
  itensRevisao: unirRevisoes(local.itensRevisao, remoto.itensRevisao),
  notas: unirNotas(local.notas, remoto.notas),
  flashcards: unirFlashcards(local.flashcards, remoto.flashcards),
  historicoXP: unirHistoricoXP(local.historicoXP, remoto.historicoXP),
  medalhas: { ...remoto.medalhas, ...local.medalhas },
  extras: { ...local.extras, ...remoto.extras },
});

test('aparelho novo recebe tudo o que o outro gravou, e nada precisa ser gravado de novo', () => {
  const banco = nuvem();
  assert.ok(banco.enviar(completo()) > 0);
  const novo = unir(vazio(), banco.baixar());
  assert.deepEqual(JSON.parse(JSON.stringify(novo)), JSON.parse(JSON.stringify(completo())));
  assert.equal(banco.enviar(novo), 0);
  assert.equal(banco.enviar(completo()), 0);
});

test('aparelho sem nada não apaga a nuvem', () => {
  const banco = nuvem();
  banco.enviar(completo());
  assert.equal(banco.enviar(vazio()), 0);
  assert.equal(banco.baixar().tentativas.length, 2);
});

test('estudo feito sem internet em dois aparelhos se soma, em qualquer ordem', () => {
  const celular = { ...vazio(), tentativas: [tentativa('cel')], itensRevisao: [revisao('q-1', { intervaloDias: 6, atualizadoEm: '2026-12-22T10:00:00.000Z' })] };
  const notebook = { ...vazio(), tentativas: [tentativa('note', { dataTentativa: '2026-12-22T08:00:00.000Z' })], itensRevisao: [revisao('q-1')] };
  for (const [a, b] of [[celular, notebook], [notebook, celular]]) {
    const banco = nuvem();
    banco.enviar(a);
    const bDepois = unir(b, banco.baixar());
    banco.enviar(bDepois);
    const aDepois = unir(a, banco.baixar());
    assert.equal(banco.enviar(aDepois), 0);
    for (const e of [aDepois, bDepois]) {
      assert.deepEqual(e.tentativas.map((t) => t.id), ['note', 'cel']);
      assert.deepEqual(e.itensRevisao.map((i) => i.intervaloDias), [6]);
    }
  }
});

test('motivo do erro trocado, anotação editada e cartão reavaliado: vale o mais recente', () => {
  const antes = completo();
  const depois: Estudo = {
    ...antes,
    tentativas: antes.tentativas.map((t) => (t.id === 'a' ? { ...t, tipoErro: 'DESATENCAO', atualizadoEm: '2026-12-23T10:00:00.000Z' } : t)),
    notas: { ...antes.notas, 'q-a': { texto: 'nova', em: '2026-12-23T10:00:00.000Z' } },
    flashcards: { ...antes.flashcards, c1: { avaliacao: 'ERREI', atualizadoEm: '2026-12-23T10:00:00.000Z', intervalo: 0 } },
  };
  for (const [a, b] of [[antes, depois], [depois, antes]]) {
    const banco = nuvem();
    banco.enviar(a);
    banco.enviar(b);
    const final = unir(b, banco.baixar());
    assert.equal(final.tentativas.find((t) => t.id === 'a')?.tipoErro, 'DESATENCAO');
    assert.equal(final.notas['q-a'].texto, 'nova');
    assert.equal(final.flashcards.c1.avaliacao, 'ERREI');
  }
});

test('anotação apagada some no outro aparelho e não volta', () => {
  const banco = nuvem();
  const a = completo();
  banco.enviar(a);
  const apagada = { ...a, notas: { ...a.notas, 'q-a': { texto: '', em: '2026-12-23T10:00:00.000Z' } } };
  banco.enviar(apagada);
  assert.equal(banco.enviar(a), 0);
  const outro = unir(a, banco.baixar());
  assert.deepEqual(separarNotas(outro.notas).textos, {});
  assert.equal(banco.enviar(outro), 0);
});

test('anotações antigas e diferentes, sem hora, ficam as duas e o texto não cresce a cada sincronização', () => {
  const com = (texto: string): Estudo => ({ ...vazio(), notas: juntarNotas({ q: texto }, {}) });
  const banco = nuvem();
  banco.enviar(com('uma'));
  let b = unir(com('outra'), banco.baixar());
  banco.enviar(b);
  let a = unir(com('uma'), banco.baixar());
  for (let i = 0; i < 3; i++) {
    banco.enviar(a);
    b = unir(b, banco.baixar());
    banco.enviar(b);
    a = unir(a, banco.baixar());
  }
  assert.equal(a.notas.q.texto, 'outra\n\numa');
  assert.equal(b.notas.q.texto, 'outra\n\numa');
});

test('depois de zerar ou restaurar, o que é de antes sai da nuvem e não volta', () => {
  const banco = nuvem();
  banco.enviar(completo(), '');
  const restaurado = { ...vazio(), tentativas: [tentativa('backup')] };
  banco.enviar(restaurado, 'g2');
  assert.deepEqual([...banco.partes.values()].map((p) => p.geracao), ['g2']);
  assert.deepEqual(banco.baixar('g2').tentativas.map((t) => t.id), ['backup']);
  banco.enviar(vazio(), 'g3');
  assert.equal(banco.partes.size, 0);
});

test('só vai para a nuvem a parte que mudou', () => {
  const banco = nuvem();
  const a = completo();
  banco.enviar(a);
  assert.equal(banco.enviar({ ...a, tentativas: [tentativa('c', { dataTentativa: '2026-12-22T10:00:00.000Z' }), ...a.tentativas] }), 1);
});

test('linha com campos de uma versão futura do app não é regravada nem perdida', () => {
  const linha: Linha = ['c1', '2026-12-20T10:00:00.000Z', 'BOM', 2, '2026-12-22', '2026-12-20', 'campo-novo'];
  const { flashcards } = juntar([['f-0', [linha]]]);
  const [[parte, linhas]] = [...repartir({ ...vazio(), flashcards })];
  assert.equal(planejarEnvio(new Map([[parte, { geracao: '', linhas: [linha] }]]), new Map([[parte, linhas]]), '').size, 0);
});

test('documento cheio nunca passa do limite do Firestore e não fica regravando', () => {
  const grande = Array.from({ length: 40 }, (_, i): Linha => [`n${i}`, '1', 'ã'.repeat(20_000)]);
  const unida = unirLinhas([], grande);
  assert.ok(unida.length > 10 && unida.length < 40);
  assert.ok(new TextEncoder().encode(JSON.stringify(unida)).length <= LIMITE_PARTE_BYTES);
  assert.equal(unirLinhas(unida, grande), unida);
});

test('conteúdo ilegível na nuvem é ignorado sem derrubar o app', () => {
  assert.deepEqual(lerLinhas('{quebrado'), []);
  assert.deepEqual(lerLinhas(undefined), []);
  assert.deepEqual(lerLinhas('[1,["x"],["",""],["ok","",2]]'), [['ok', '', 2]]);
  const { tentativas, itensRevisao, flashcards } = juntar([['t-2026-12-2', [['x', '']]], ['r-1', [['q', '']]], ['f-1', [['c', '', 'OUTRA']]]]);
  assert.deepEqual([tentativas, itensRevisao, flashcards], [[], [], {}]);
});

test('os nomes dos documentos são os que as regras do banco aceitam', () => {
  const regra = /^([tx]-20(2[4-9]|3[0-9])-(0[1-9]|1[0-2])-[0-3]|[rnf]-[0-9]{1,2}|m-0)$/;
  const estranhas = ['1970-01-01T00:00:00.000Z', '2099-05-31T00:00:00.000Z', 'Dec 20, 2026'].map((d, i) => tentativa(`e${i}`, { dataTentativa: d }));
  const e = completo();
  for (const parte of repartir({ ...e, tentativas: [...e.tentativas, ...estranhas] }).keys()) assert.match(parte, regra);
});

test('medalha ganha em um aparelho chega desbloqueada no outro', () => {
  const ganhas = { [MEDALHAS_PADRAO[0].id]: '2026-12-20T10:00:00.000Z' };
  const unidas = unirMedalhas(MEDALHAS_PADRAO, ganhas);
  assert.deepEqual(medalhasGanhas(unidas), ganhas);
  assert.equal(unidas[0].progressoAtual, unidas[0].metaProgresso);
  assert.equal(unirMedalhas(unidas, ganhas), unidas);
});

test('25 mil respostas cabem na nuvem e a união é rápida', () => {
  const tentativas = Array.from({ length: 25_000 }, (_, i) => tentativa(`tentativa-${1766500000000 + i}-0-abcde`, {
    questaoId: `questao-de-treino-portugues-${i % 6000}`, dataTentativa: new Date(Date.UTC(2026, 11, 23) - i * 1_200_000).toISOString(),
  }));
  const estudo = { ...vazio(), tentativas };
  const banco = nuvem();
  banco.enviar(estudo);
  for (const { linhas } of banco.partes.values()) assert.ok(JSON.stringify(linhas).length < LIMITE_PARTE_BYTES);
  const inicio = performance.now();
  assert.equal(unirTentativas([], banco.baixar().tentativas).length, 25_000);
  assert.equal(banco.enviar(estudo), 0);
  assert.ok(performance.now() - inicio < 3000);
});
