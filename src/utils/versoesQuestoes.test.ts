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
