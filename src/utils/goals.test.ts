import test from 'node:test';
import assert from 'node:assert/strict';
import {
  METAS_PADRAO,
  sanitizarMetas,
  formatarDataIsoLocal,
  obterDiasDaSemana,
  calcularSequenciaDiasAtivos,
  calcularProgressoMetasSemanais,
} from './goals.js';
import { TentativaRegistro } from '../types/index.js';
import { RegistroHistoricoXP } from '../types/gamification.js';

test('sanitizarMetas enforces valid boundaries', () => {
  const result = sanitizarMetas({
    metaQuestoesDiaria: -10,
    metaLicoesDiaria: 50,
    diasMetaSemanal: 10,
  });

  assert.strictEqual(result.metaQuestoesDiaria, 1);
  assert.strictEqual(result.metaLicoesDiaria, 20);
  assert.strictEqual(result.diasMetaSemanal, 7);
});

test('obterDiasDaSemana returns 7 consecutive days starting on Monday', () => {
  // 2026-10-21 is a Wednesday
  const refDate = new Date(2026, 9, 21, 10, 0, 0); // Month 9 is October (0-indexed)
  const dias = obterDiasDaSemana(refDate);

  assert.strictEqual(dias.length, 7);
  // Monday should be 2026-10-19
  assert.strictEqual(formatarDataIsoLocal(dias[0]), '2026-10-19');
  // Sunday should be 2026-10-25
  assert.strictEqual(formatarDataIsoLocal(dias[6]), '2026-10-25');
});

test('calcularSequenciaDiasAtivos calculates streak accurately', () => {
  const hoje = new Date(2026, 9, 25);
  const diasAtivos = new Set([
    '2026-10-25',
    '2026-10-24',
    '2026-10-23',
    '2026-10-22',
  ]);

  const streak = calcularSequenciaDiasAtivos(diasAtivos, hoje);
  assert.strictEqual(streak, 4);

  // If streak was broken yesterday but active today
  const diasQuebrados = new Set([
    '2026-10-25',
    '2026-10-23',
  ]);
  assert.strictEqual(calcularSequenciaDiasAtivos(diasQuebrados, hoje), 1);

  // If empty
  assert.strictEqual(calcularSequenciaDiasAtivos(new Set(), hoje), 0);
});

test('boas-vindas, TAF e bônus não contam como aulas', () => {
  const data = '2026-12-20T14:00:00Z';
  const historicoXP = ['Boas-vindas ao MetaConcursos', 'Teste Físico TAF registrado', 'Meta Diária Concluída: 2', 'Conclusão da Lição: Direito'].map(
    descricao => ({ id: descricao, descricao, origem: 'LICAO' as const, pontosXP: 50, data })
  );
  assert.equal(calcularProgressoMetasSemanais({ historicoXP, tentativas: [], dataReferencia: new Date(data) }).licoesHoje, 1);
});

test('calcularProgressoMetasSemanais aggregates questions and lessons correctly', () => {
  const refDate = new Date(2026, 9, 25); // 2026-10-25
  const hojeStr = '2026-10-25';

  const tentativas: TentativaRegistro[] = [
    {
      id: 't-1',
      questaoId: 'q-1',
      respostaUsuario: 'A',
      acertou: true,
      tempoSegundos: 45,
      confianca: 'ALTA',
      dataTentativa: `${hojeStr}T10:00:00.000Z`,
    },
    {
      id: 't-2',
      questaoId: 'q-2',
      respostaUsuario: 'B',
      acertou: true,
      tempoSegundos: 30,
      confianca: 'ALTA',
      dataTentativa: `${hojeStr}T11:00:00.000Z`,
    },
    {
      id: 't-3',
      questaoId: 'q-3',
      respostaUsuario: 'C',
      acertou: false,
      tempoSegundos: 60,
      confianca: 'MEDIA',
      dataTentativa: `${hojeStr}T12:00:00.000Z`,
    },
  ];

  const historicoXP: RegistroHistoricoXP[] = [
    {
      id: 'xp-1',
      descricao: 'Lição 1',
      pontosXP: 75,
      origem: 'LICAO',
      data: `${hojeStr}T09:00:00.000Z`,
    },
  ];

  const metas = {
    metaQuestoesDiaria: 5,
    metaLicoesDiaria: 1,
    diasMetaSemanal: 5,
  };

  const resultado = calcularProgressoMetasSemanais({
    tentativas,
    historicoXP,
    metas,
    dataReferencia: refDate,
  });

  assert.strictEqual(resultado.questoesHoje, 3);
  assert.strictEqual(resultado.licoesHoje, 1);
  assert.strictEqual(resultado.percentualQuestoesHoje, 60); // 3 / 5 * 100
  assert.strictEqual(resultado.percentualLicoesHoje, 100);  // 1 / 1 * 100
  assert.strictEqual(resultado.metaHojeBatida, false); // needs 5 questions and 1 lesson

  // 1 lesson completed hits lesson meta
  const hojeProgresso = resultado.diasDaSemana.find(d => d.isHoje);
  assert.ok(hojeProgresso);
  assert.strictEqual(hojeProgresso?.questoesResolvidas, 3);
  assert.strictEqual(hojeProgresso?.licoesCompletadas, 1);
  assert.strictEqual(hojeProgresso?.atingiuMetaLicoes, true);
  assert.strictEqual(hojeProgresso?.atingiuMetaQuestoes, false);
});
