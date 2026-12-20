import test from 'node:test';
import assert from 'node:assert/strict';
import { calcularComboAtual, gerarMissoesDiarias, listarBonusPendentes } from './engagementEngine';
import { sanitizarHistoricoXPImportado } from './urlSecurity';
import type { RegistroHistoricoXP } from '../types/gamification';
import type { TentativaRegistro } from '../types';

function makeTentativa(idx: number, acertou: boolean, dataTentativa: string): TentativaRegistro {
  return {
    id: `t-${idx}`,
    questaoId: `q-${idx}`,
    respostaUsuario: acertou ? 'A' : 'B',
    acertou,
    confianca: acertou ? 'ALTA' : 'MEDIA',
    tempoSegundos: 45,
    dataTentativa,
  };
}

test('missões não repetem XP entre renderizações sem armazenamento ou após restaurar backup', () => {
  const agora = new Date('2026-12-21T02:30:00Z');
  const resumo = gerarMissoesDiarias({
    agora, revisoesPendentes: 0,
    tentativas: Array.from({length: 10}, (_, i) => makeTentativa(i, true, agora.toISOString())),
  });
  const historico: RegistroHistoricoXP[] = [];
  for (let i = 0; i < 5; i++) {
    for (const bonus of listarBonusPendentes(resumo, historico)) {
      historico.push({ ...bonus, id: `xp-${historico.length}`, origem: 'MEDALHA', data: agora.toISOString() });
    }
  }
  assert.equal(historico.length, 3);
  assert.equal(historico.reduce((total, h) => total + h.pontosXP, 0), 120);
  const restaurado = sanitizarHistoricoXPImportado(JSON.parse(JSON.stringify(historico)));
  assert.deepEqual(listarBonusPendentes(resumo, restaurado), []);
  restaurado[0].data = '2026-12-20T02:30:00Z';
  assert.deepEqual(listarBonusPendentes(resumo, restaurado), [
    { descricao: 'Missão Diária: Bloco Tático de 10 Questões', pontosXP: 40 },
  ]);
});

test('fila curta termina ao zerar e não exige treino extra na mesma noite de Brasília', () => {
  const data = '2026-12-21T01:00:00Z';
  const entrada = {
    tentativas: [makeTentativa(1, true, data)],
    historicoXP: [{ id: 'r', origem: 'SM2' as const, data, pontosXP: 5, descricao: 'Revisão' }],
    agora: new Date('2026-12-21T02:59:00Z'),
    revisoesPendentes: 0,
  };
  assert.equal(gerarMissoesDiarias(entrada).missoes[2].concluida, true);
  assert.equal(gerarMissoesDiarias({ ...entrada, historicoXP: [
    { ...entrada.historicoXP[0], origem: 'REVISAO', descricao: 'Revisão de flashcard' },
    { ...entrada.historicoXP[0], origem: 'REVISAO', descricao: 'Modo Lacuna' },
  ] }).missoes[2].concluida, false);
  assert.equal(gerarMissoesDiarias({ ...entrada, revisoesPendentes: 1 }).missoes[2].concluida, false);
  assert.equal(gerarMissoesDiarias({ ...entrada, agora: new Date('2026-12-21T03:01:00Z') }).missoes[2].concluida, false);
});

test('calcularComboAtual calcula sequencia ativa e melhor combo corretamente', () => {
  const tentativas = [
    makeTentativa(1, true, '2026-12-20T12:00:00.000Z'),
    makeTentativa(2, true, '2026-12-20T12:01:00.000Z'),
    makeTentativa(3, true, '2026-12-20T12:02:00.000Z'),
    makeTentativa(4, true, '2026-12-20T12:03:00.000Z'),
    makeTentativa(5, true, '2026-12-20T12:04:00.000Z'),
    makeTentativa(6, false, '2026-12-20T12:05:00.000Z'),
    makeTentativa(7, true, '2026-12-20T12:06:00.000Z'),
    makeTentativa(8, true, '2026-12-20T12:07:00.000Z'),
    makeTentativa(9, true, '2026-12-20T12:08:00.000Z'),
  ];
  const res = calcularComboAtual(tentativas);
  assert.equal(res.comboAtual, 3);
  assert.equal(res.melhorCombo, 5);
  assert.equal(res.rotulo, 'Combo · 3x');
});

test('calcularComboAtual ativa Modo Sniper a partir de 10 acertos seguidos', () => {
  const tentativas = Array.from({ length: 10 }, (_, i) =>
    makeTentativa(i, true, `2026-12-20T12:${String(i).padStart(2, '0')}:00.000Z`)
  );
  const res = calcularComboAtual(tentativas);
  assert.equal(res.comboAtual, 10);
  assert.equal(res.rotulo, 'Modo Sniper · 10x');
});

test('gerarMissoesDiarias contabiliza 3 missoes completas quando metas de hoje sao batidas', () => {
  const agora = new Date('2026-12-20T18:00:00.000Z');
  const tentativas = Array.from({ length: 10 }, (_, i) =>
    makeTentativa(i, i < 8, `2026-12-20T15:${String(i).padStart(2, '0')}:00.000Z`)
  );
  const resumo = gerarMissoesDiarias({
    tentativas,
    revisoesPendentes: 0,
    agora,
  });
  assert.equal(resumo.concluidas, 3);
  assert.equal(resumo.todasConcluidas, true);
  assert.equal(resumo.progressoGeralPercentual, 100);
  assert.equal(resumo.xpTotalMissoes, 120);
});

test('gerarMissoesDiarias exige atividade de hoje na missao SM-2 e aponta para a aba correspondente', () => {
  const agora = new Date('2026-12-20T18:00:00.000Z');
  const semHoje = gerarMissoesDiarias({
    tentativas: [makeTentativa(1, true, '2026-12-19T12:00:00.000Z')],
    revisoesPendentes: 0,
    agora,
  });
  const m3SemHoje = semHoje.missoes.find((m) => m.id === 'revisao-ou-teoria');
  assert.equal(m3SemHoje?.concluida, false);
  assert.equal(m3SemHoje?.abaDestino, 'questoes');

  const comRevisao = gerarMissoesDiarias({
    tentativas: [
      makeTentativa(1, true, '2026-12-20T15:00:00.000Z'),
      makeTentativa(2, true, '2026-12-20T15:01:00.000Z'),
      makeTentativa(3, true, '2026-12-20T15:02:00.000Z'),
    ],
    revisoesPendentes: 2,
    agora,
  });
  const m3ComRev = comRevisao.missoes.find((m) => m.id === 'revisao-ou-teoria');
  assert.equal(m3ComRev?.concluida, false);
  assert.equal(m3ComRev?.abaDestino, 'revisao');
});
