import test from 'node:test';
import assert from 'node:assert/strict';
import {
  META_SEGUNDOS_POR_QUESTAO,
  formatarCronometro,
  formatarTempoCurto,
  classificarRitmoItem,
  calcularLarguraBarraTempo,
  calcularEstatisticasTempoSessao,
  type RegistroTempoItem,
} from './tempoQuestoes';

function criarRegistro(overrides: Partial<RegistroTempoItem> = {}): RegistroTempoItem {
  return {
    questaoId: 'q1',
    numeroOrdem: 1,
    disciplinaNome: 'Direito Constitucional',
    topicoNome: 'Direitos Fundamentais',
    respostaUsuario: 'A',
    gabaritoOficial: 'A',
    acertou: true,
    confianca: 'ALTA',
    tempoSegundos: 60,
    respondidaEmIso: '2026-12-19T12:00:00.000Z',
    ...overrides,
  };
}

test('formatarCronometro formata MM:SS e H:MM:SS corretamente', () => {
  assert.equal(formatarCronometro(0), '00:00');
  assert.equal(formatarCronometro(-5), '00:00');
  assert.equal(formatarCronometro(9), '00:09');
  assert.equal(formatarCronometro(75), '01:15');
  assert.equal(formatarCronometro(120), '02:00');
  assert.equal(formatarCronometro(3661), '1:01:01');
});

test('formatarTempoCurto formata segundos e minutos de forma compacta', () => {
  assert.equal(formatarTempoCurto(45), '45s');
  assert.equal(formatarTempoCurto(60), '1m');
  assert.equal(formatarTempoCurto(85), '1m 25s');
  assert.equal(formatarTempoCurto(185), '3m 05s');
});

test('classificarRitmoItem respeita limiares da meta padrão de 120s', () => {
  assert.equal(META_SEGUNDOS_POR_QUESTAO, 120);
  assert.equal(classificarRitmoItem(30), 'RAPIDO');
  assert.equal(classificarRitmoItem(60), 'RAPIDO');
  assert.equal(classificarRitmoItem(61), 'IDEAL');
  assert.equal(classificarRitmoItem(120), 'IDEAL');
  assert.equal(classificarRitmoItem(121), 'ATENCAO');
  assert.equal(classificarRitmoItem(180), 'ATENCAO');
  assert.equal(classificarRitmoItem(181), 'LENTO');
});

test('calcularLarguraBarraTempo mantém visibilidade mínima e teto em 100%', () => {
  assert.equal(calcularLarguraBarraTempo(0, 120), 0);
  assert.equal(calcularLarguraBarraTempo(2, 200), 6);
  assert.equal(calcularLarguraBarraTempo(100, 200), 50);
  assert.equal(calcularLarguraBarraTempo(400, 200), 100);
});

test('calcularEstatisticasTempoSessao retorna zeros seguros para sessão vazia', () => {
  const stats = calcularEstatisticasTempoSessao([]);
  assert.equal(stats.totalRespondidas, 0);
  assert.equal(stats.acertos, 0);
  assert.equal(stats.erros, 0);
  assert.equal(stats.maisRapida, null);
  assert.equal(stats.maisLenta, null);
  assert.equal(stats.pctDentroDaMeta, 0);
  assert.ok(stats.diagnostico.length > 10);
});

test('calcularEstatisticasTempoSessao agrega médias, extremos e alerta de lentidão nos erros', () => {
  const registros: RegistroTempoItem[] = [
    criarRegistro({ questaoId: 'q1', numeroOrdem: 1, tempoSegundos: 40, acertou: true }),
    criarRegistro({ questaoId: 'q2', numeroOrdem: 2, tempoSegundos: 80, acertou: true }),
    criarRegistro({ questaoId: 'q3', numeroOrdem: 3, tempoSegundos: 150, acertou: false, respostaUsuario: 'B' }),
    criarRegistro({ questaoId: 'q4', numeroOrdem: 4, tempoSegundos: 210, acertou: false, respostaUsuario: 'C' }),
  ];

  const stats = calcularEstatisticasTempoSessao(registros, 120);
  assert.equal(stats.totalRespondidas, 4);
  assert.equal(stats.acertos, 2);
  assert.equal(stats.erros, 2);
  assert.equal(stats.taxaAcerto, 50);
  assert.equal(stats.tempoTotalSeg, 480);
  assert.equal(stats.tempoMedioSeg, 120);
  assert.equal(stats.maisRapida?.questaoId, 'q1');
  assert.equal(stats.maisLenta?.questaoId, 'q4');
  assert.equal(stats.dentroDaMetaQtd, 2);
  assert.equal(stats.pctDentroDaMeta, 50);
  assert.equal(stats.alertaLentoQtd, 2);
  assert.equal(stats.tempoMedioAcertosSeg, 60);
  assert.equal(stats.tempoMedioErrosSeg, 180);
  assert.match(stats.diagnostico, /demorou bem mais/i);
});
