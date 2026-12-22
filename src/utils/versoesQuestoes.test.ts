import assert from 'node:assert/strict';
import test from 'node:test';
import { versoesQuestoes } from './resumoPainel';
import { METAS_PADRAO } from './goals';

test('backup antigo mantém tentativas e notas separadas, mas recupera favoritos e revisões', async () => {
  Object.assign(globalThis, { __VERSOES_QUESTOES__: versoesQuestoes });
  const { prepararBackup } = await import('./restoreBackup');
  const { lerProgresso } = await import('./cloudProgress');
  const { vinculos } = await import('./versoesQuestoes');
  const antiga = 'mil-dm-02';
  const nova = 'mil-dm-02-v2';
  const ids = [antiga, 'cad-pmce-q5', 'lm-nuc-mc-1007', 'caderno-completo-pmac-soldado-q1'];
  const revisao = {
    questaoId: antiga, topicoId: 'lei-organica-14751-2023', disciplinaId: 'direito-militar-estadual',
    intervaloDias: 3, fatorFacilidade: 2.5, repeticoes: 1, historicoAcertos: [false],
    ultimaRevisaoData: '2026-12-01', proximaRevisaoData: '2026-12-04',
  };
  const notas = { [antiga]: 'Nota anterior', [nova]: 'Correção' };
  const backup = {
    uid: 'A', versaoBackup: 3, xpTotal: 80, concursoAtivoId: 'pmto-soldado',
    tentativas: [{ id: 't1', questaoId: antiga, acertou: false, respostaUsuario: 'E', tempoSegundos: 30 }],
    anotacoesQuestoes: notas, questoesFavoritas: [...ids, nova, 'recorte-1'], itensRevisao: [revisao],
    progressoLeiSeca: { acertosLacunasTotal: 0, artigosLidos: [], artigosFavoritos: [], notasArtigos: {} },
    metasEstudo: METAS_PADRAO, estadoTAF: { sexo: 'MASCULINO', registros: [] },
    estadoCronograma: { config: { horasPorDia: 3, diasSemanaAtivos: [] }, blocosConcluidosPorData: {} },
    editalVerticalizado: {}, medalhas: [{ id: 'm1' }], topicosEstudados: {}, historicoDiscursivas: [],
    questoesRecortadas: [], licoesConcluidas: [], historicoXP: [],
  };
  const dados = prepararBackup(JSON.stringify(backup), 'A');
  assert.equal(dados.tentativas[0].questaoId, antiga);
  assert.deepEqual(dados.areasLocais, {});
  const comAreas = { ...backup, areasLocais: { notas: { notasTopicos: { a: 'x' } }, flashcards: [], outra: {} } };
  assert.deepEqual(prepararBackup(JSON.stringify(comAreas), 'A').areasLocais, { notas: { notasTopicos: { a: 'x' } } });
  assert.deepEqual({ ...dados.anotacoesQuestoes }, notas);
  assert.deepEqual(vinculos.notasAnteriores(dados.anotacoesQuestoes), [antiga]);
  assert.deepEqual(vinculos.notasAnteriores({}, antiga), [antiga]);
  assert.deepEqual(vinculos.notasAnteriores({}, null), []);
  assert.deepEqual(vinculos.notasAnteriores({}, nova), []);
  assert.deepEqual(dados.questoesFavoritas, [...ids.map(id => `${id}-v2`), 'recorte-1']);
  assert.deepEqual(lerProgresso(backup).questoesFavoritas, dados.questoesFavoritas);
  assert.equal(dados.itensRevisao[0].questaoId, nova);
  assert.equal(dados.itensRevisao[0].proximaRevisaoData, revisao.proximaRevisaoData);
  const atual = { ...revisao, questaoId: nova, intervaloDias: 7 };
  for (const fila of [[atual, revisao], [revisao, atual]]) {
    assert.deepEqual(vinculos.revisoes(fila), [atual]);
  }
});

test('histórico de questão repetida passa para a que ficou no banco, sem perder nota nem revisão', async () => {
  const { QUESTOES_DATA, QUESTOES_REPETIDAS } = await import('../data/questoes');
  const { historicoSemRepetidas } = await import('./versoesQuestoes');
  const banco = new Map(QUESTOES_DATA.map((q) => [q.id, q]));
  for (const [antiga, atual] of QUESTOES_REPETIDAS) {
    assert.ok(banco.has(atual), `${antiga} -> ${atual}`);
    assert.ok(!banco.has(antiga), antiga);
  }

  const [antiga, atual] = [...QUESTOES_REPETIDAS].find(([, id]) => banco.get(id)!.formato === 'MULTIPLA_ESCOLHA')!;
  const gabarito = banco.get(atual)!.gabaritoOficial;
  const outra = ['A', 'B', 'C', 'D'].find((l) => l !== gabarito)!;
  const historico = historicoSemRepetidas(QUESTOES_REPETIDAS, banco);
  const tentativa = { id: 't', questaoId: antiga, tempoSegundos: 9, confianca: 'ALTA', dataTentativa: '2026-12-01' } as const;
  const [certa, errada, ambigua, alheia] = historico.tentativas([
    { ...tentativa, acertou: true, respostaUsuario: outra },
    { ...tentativa, acertou: false, respostaUsuario: outra },
    { ...tentativa, acertou: false, respostaUsuario: gabarito },
    { ...tentativa, questaoId: 'recorte-1', acertou: true, respostaUsuario: 'A' },
  ]);
  assert.deepEqual([certa.questaoId, certa.respostaUsuario], [atual, gabarito]);
  assert.deepEqual([errada.questaoId, errada.respostaUsuario], [atual, outra]);
  assert.equal(ambigua.respostaUsuario, '');
  assert.equal(alheia.questaoId, 'recorte-1');

  assert.deepEqual(historico.favoritas([atual, antiga, 'recorte-1']), [atual, 'recorte-1']);
  assert.deepEqual(historico.anotacoes({ [antiga]: 'uma', [atual]: 'outra' }), { [atual]: 'outra\n\numa' });
  const emDia = { tentativas: [alheia], favoritas: [atual], anotacoes: { [atual]: 'nota' } };
  assert.equal(historico.tentativas(emDia.tentativas), emDia.tentativas);
  assert.equal(historico.favoritas(emDia.favoritas), emDia.favoritas);
  assert.equal(historico.anotacoes(emDia.anotacoes), emDia.anotacoes);
});
