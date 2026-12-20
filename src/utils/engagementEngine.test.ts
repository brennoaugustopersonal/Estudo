import test from 'node:test';
import assert from 'node:assert/strict';
import { calcularComboAtual, gerarMissoesDiarias } from './engagementEngine';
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
    aulasConcluidasCount: 1,
    agora,
  });
  assert.equal(resumo.concluidas, 3);
  assert.equal(resumo.todasConcluidas, true);
  assert.equal(resumo.progressoGeralPercentual, 100);
  assert.equal(resumo.xpTotalMissoes, 120);
});
