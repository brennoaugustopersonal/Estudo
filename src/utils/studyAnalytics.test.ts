import test from 'node:test';
import assert from 'node:assert/strict';
import {
  obterRotuloTipoErro,
  calcularCausaMaisFrequente,
  calcularMetricasReaisProntidao,
  obterProximaDataRevisaoFormatada,
  contarAnotacoesPreenchidas,
  buscarTopicosTeoriaGlobal,
} from './studyAnalytics';
import { QUESTOES_DATA } from '../data/questoes';
import { TEORIA_COMPLETA_DATA } from '../data/teoriaCompleta';
import { ItemRevisaoEspacada, TentativaRegistro } from '../types';
import { RegistroHistoricoXP } from '../types/gamification';

test('obterRotuloTipoErro traduz enums técnicos para português legível', () => {
  assert.equal(obterRotuloTipoErro('FALTA_CONHECIMENTO'), 'Falta de Conhecimento Teórico');
  assert.equal(obterRotuloTipoErro('DESATENCAO'), 'Desatenção / Pegadinha da Banca');
  assert.equal(obterRotuloTipoErro('CHUTE'), 'Acerto por Chute (Não consolidado)');
  assert.equal(obterRotuloTipoErro(undefined), 'Falta de Conhecimento Teórico');
});

test('calcularCausaMaisFrequente retorna null sem erros e identifica a maior causa real', () => {
  assert.equal(
    calcularCausaMaisFrequente({ FALTA_CONHECIMENTO: 0, DESATENCAO: 0 }),
    null
  );

  const top = calcularCausaMaisFrequente({
    FALTA_CONHECIMENTO: 1,
    INTERPRETACAO: 4,
    DESATENCAO: 2,
  });

  assert.ok(top);
  assert.equal(top.tipo, 'INTERPRETACAO');
  assert.equal(top.quantidade, 4);
  assert.equal(top.rotulo, 'Erro de Interpretação do Enunciado');
});

test('calcularMetricasReaisProntidao conta apenas questões Difíceis e simulados reais', () => {
  const dificil = QUESTOES_DATA.find((q) => q.nivelDificuldade === 'Difícil');
  const facilOuMedia = QUESTOES_DATA.find((q) => q.nivelDificuldade !== 'Difícil');
  assert.ok(dificil && facilOuMedia);

  const tentativas: TentativaRegistro[] = [
    {
      id: 't1',
      questaoId: dificil.id,
      respostaUsuario: dificil.gabaritoOficial,
      acertou: true,
      tempoSegundos: 50,
      confianca: 'ALTA',
      dataTentativa: '2026-05-01T10:00:00Z',
    },
    {
      id: 't2',
      questaoId: dificil.id,
      respostaUsuario: 'X',
      acertou: false,
      tempoSegundos: 70,
      confianca: 'BAIXA',
      tipoErro: 'CONFUSAO_CONCEITUAL',
      dataTentativa: '2026-05-01T10:05:00Z',
    },
    {
      id: 't3',
      questaoId: facilOuMedia.id,
      respostaUsuario: facilOuMedia.gabaritoOficial,
      acertou: true,
      tempoSegundos: 30,
      confianca: 'MEDIA',
      dataTentativa: '2026-05-01T10:10:00Z',
    },
  ];

  const historicoXP: RegistroHistoricoXP[] = [
    {
      id: 'xp1',
      descricao: 'Simulado Concluído (PCMA) - Aprovado',
      pontosXP: 150,
      data: '2026-05-01T11:00:00Z',
      origem: 'SIMULADO',
    },
    {
      id: 'xp2',
      descricao: 'Simulado Concluído (GMI) - Treino',
      pontosXP: 80,
      data: '2026-05-02T11:00:00Z',
      origem: 'SIMULADO',
    },
  ];

  const metricas = calcularMetricasReaisProntidao({
    tentativas,
    todasQuestoes: QUESTOES_DATA,
    historicoXP,
  });

  assert.equal(metricas.questoesDificeisResolvidas, 2);
  assert.equal(metricas.questoesDificeisAcertadas, 1);
  assert.equal(metricas.simuladosCompletados, 2);
  assert.equal(metricas.simuladosAprovados, 1);
});

test('obterProximaDataRevisaoFormatada ordena corretamente e formata em pt-BR', () => {
  assert.equal(obterProximaDataRevisaoFormatada([], '2026-05-10'), 'Nenhuma agendada');

  const futuros: ItemRevisaoEspacada[] = [
    {
      questaoId: 'q1',
      topicoId: 't1',
      disciplinaId: 'd1',
      intervaloDias: 7,
      fatorFacilidade: 2.5,
      repeticoes: 2,
      proximaRevisaoData: '2026-05-18',
      ultimaRevisaoData: '2026-05-11',
      historicoAcertos: [true, true],
    },
    {
      questaoId: 'q2',
      topicoId: 't2',
      disciplinaId: 'd1',
      intervaloDias: 3,
      fatorFacilidade: 2.3,
      repeticoes: 1,
      proximaRevisaoData: '2026-05-13',
      ultimaRevisaoData: '2026-05-10',
      historicoAcertos: [true],
    },
  ];

  assert.equal(obterProximaDataRevisaoFormatada(futuros, '2026-05-10'), '13/05/2026');

  const comPendenteHoje: ItemRevisaoEspacada[] = [
    ...futuros,
    {
      ...futuros[0],
      questaoId: 'q3',
      proximaRevisaoData: '2026-05-09',
    },
  ];
  assert.equal(obterProximaDataRevisaoFormatada(comPendenteHoje, '2026-05-10'), 'Hoje');
});

test('contarAnotacoesPreenchidas ignora strings vazias ou apenas espaços', () => {
  assert.equal(
    contarAnotacoesPreenchidas({ q1: 'Revisar art. 17 CPP', q2: '   ', q3: '' }),
    1
  );
  assert.equal(contarAnotacoesPreenchidas(undefined), 0);
});

test('buscarTopicosTeoriaGlobal encontra tópicos em qualquer disciplina do edital', () => {
  const resultados = buscarTopicosTeoriaGlobal(TEORIA_COMPLETA_DATA, 'LIMPE');
  assert.ok(resultados.length >= 1, 'Deve encontrar LIMPE em Direito Administrativo');
  assert.equal(buscarTopicosTeoriaGlobal(TEORIA_COMPLETA_DATA, 'xyznonexistent123').length, 0);
});
