import test from 'node:test';
import assert from 'node:assert/strict';
import {
  construirSerieDesempenhoTemporal,
  formatarLabelDataCurta,
  formatarSegundosCurto,
} from './dashboardCharts';
import type { TentativaRegistro } from '../types';

const criarTentativa = (
  id: string,
  dataTentativa: string,
  acertou: boolean,
  tempoSegundos: number
): TentativaRegistro => ({
  id,
  questaoId: `q-${id}`,
  respostaUsuario: acertou ? 'A' : 'B',
  acertou,
  tempoSegundos,
  confianca: 'MEDIA',
  dataTentativa,
});

test('retorna série vazia quando não há tentativas', () => {
  const res = construirSerieDesempenhoTemporal([], '30d', new Date('2026-12-20T12:00:00'));
  assert.equal(res.series.length, 0);
  assert.equal(res.totalQuestoesPeriodo, 0);
  assert.equal(res.taxaAcertoPeriodo, 0);
  assert.equal(res.deltaTaxaVsInicio, null);
});

test('agrupa tentativas por dia, ordena cronologicamente e calcula médias', () => {
  const agora = new Date('2026-12-20T12:00:00');
  const tentativas: TentativaRegistro[] = [
    criarTentativa('1', '2026-12-19T10:00:00', true, 60),
    criarTentativa('2', '2026-12-19T14:00:00', false, 120),
    criarTentativa('3', '2026-12-18T09:00:00', true, 90),
    criarTentativa('4', '2026-12-20T08:00:00', true, 80),
  ];

  const res = construirSerieDesempenhoTemporal(tentativas, '7d', agora);
  assert.equal(res.series.length, 3);
  assert.equal(res.series[0].dataIso, '2026-12-18');
  assert.equal(res.series[1].dataIso, '2026-12-19');
  assert.equal(res.series[1].questoes, 2);
  assert.equal(res.series[1].acertos, 1);
  assert.equal(res.series[1].taxaAcerto, 50);
  assert.equal(res.series[1].tempoMedioSeg, 90);
  assert.equal(res.series[2].dataIso, '2026-12-20');
  assert.equal(res.totalQuestoesPeriodo, 4);
  assert.equal(res.totalAcertosPeriodo, 3);
  assert.equal(res.taxaAcertoPeriodo, 75);
});

test('filtra corretamente por período 7d vs all', () => {
  const agora = new Date('2026-12-20T12:00:00');
  const tentativas: TentativaRegistro[] = [
    criarTentativa('old', '2026-11-01T10:00:00', false, 150),
    criarTentativa('recent', '2026-12-18T10:00:00', true, 75),
  ];

  const res7d = construirSerieDesempenhoTemporal(tentativas, '7d', agora);
  assert.equal(res7d.totalQuestoesPeriodo, 1);
  assert.equal(res7d.taxaAcertoPeriodo, 100);

  const resAll = construirSerieDesempenhoTemporal(tentativas, 'all', agora);
  assert.equal(resAll.totalQuestoesPeriodo, 2);
  assert.equal(resAll.taxaAcertoPeriodo, 50);
  assert.equal(resAll.deltaTaxaVsInicio, 100);
});

test('formata labels curtos de data e segundos corretamente', () => {
  assert.equal(formatarLabelDataCurta('2026-12-05'), '05/12');
  assert.equal(formatarSegundosCurto(45), '45s');
  assert.equal(formatarSegundosCurto(120), '2m');
  assert.equal(formatarSegundosCurto(135), '2m15s');
});
