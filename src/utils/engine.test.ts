import test from 'node:test';
import assert from 'node:assert/strict';
import { calcularResultadoSimulado, calcularDesempenhoPorDisciplina } from './scoring';
import { calcularProximaRevisao, recalcularRevisaoAposReclassificacao } from './spacedRepetition';
import type { ItemRevisaoEspacada } from '../types';
import { calcularProntidaoPreparacao } from './readiness';
import { analisarOcorrenciaCrase } from './craseEngine';

test('scoring: CEBRASPE pontuação líquida com penalização de 1 erro anula 1 acerto', () => {
  const respostas = [
    { questaoId: '1', respostaUsuario: 'C', gabaritoOficial: 'C' },
    { questaoId: '2', respostaUsuario: 'E', gabaritoOficial: 'E' },
    { questaoId: '3', respostaUsuario: 'C', gabaritoOficial: 'C' },
    { questaoId: '4', respostaUsuario: 'C', gabaritoOficial: 'E' }, // erro
    { questaoId: '5', respostaUsuario: '', gabaritoOficial: 'C' },  // em branco
  ];

  const regras = {
    temPenalizacaoErro: true,
    fatorPenalizacao: 1.0,
    notaMinimaAprovacao: 2.0,
    pontuacaoMaxima: 5.0,
  };

  const resultado = calcularResultadoSimulado(respostas, regras);

  assert.equal(resultado.totalAcertos, 3);
  assert.equal(resultado.totalErros, 1);
  assert.equal(resultado.totalEmBranco, 1);
  assert.equal(resultado.penalidadeTotal, 1);
  assert.equal(resultado.pontosLiquidos, 2); // 3 acertos - 1 erro = 2
  assert.equal(resultado.aprovado, true);
});

test('scoring: questão anulada concede pontuação a todos os candidatos', () => {
  const respostas = [
    { questaoId: '1', respostaUsuario: 'A', gabaritoOficial: 'B', foiAnulada: true },
    { questaoId: '2', respostaUsuario: 'B', gabaritoOficial: 'B' },
  ];

  const regras = {
    temPenalizacaoErro: false,
    fatorPenalizacao: 0,
    notaMinimaAprovacao: 1.0,
    pontuacaoMaxima: 2.0,
  };

  const resultado = calcularResultadoSimulado(respostas, regras);

  assert.equal(resultado.totalAnuladas, 1);
  assert.equal(resultado.pontosBrutos, 2);
  assert.equal(resultado.pontosLiquidos, 2);
});

test('scoring: pontuação líquida Cebraspe não fica negativa quando erros superam acertos', () => {
  const respostas = [
    { questaoId: '1', respostaUsuario: 'A', gabaritoOficial: 'B' }, // erro
    { questaoId: '2', respostaUsuario: 'A', gabaritoOficial: 'B' }, // erro
    { questaoId: '3', respostaUsuario: 'A', gabaritoOficial: 'B' }, // erro
    { questaoId: '4', respostaUsuario: 'B', gabaritoOficial: 'B' }, // acerto
  ];

  const regras = {
    temPenalizacaoErro: true,
    fatorPenalizacao: 1.0,
    notaMinimaAprovacao: 2.0,
    pontuacaoMaxima: 4.0,
  };

  const resultado = calcularResultadoSimulado(respostas, regras);
  assert.equal(resultado.totalAcertos, 1);
  assert.equal(resultado.totalErros, 3);
  assert.equal(resultado.penalidadeTotal, 3);
  assert.equal(resultado.pontosLiquidos, 0); // piso em 0
  assert.equal(resultado.aprovado, false);
});

test('scoring: fator de penalidade proporcional (0.5 = 2 erros anulam 1 acerto)', () => {
  const respostas = [
    { questaoId: '1', respostaUsuario: 'B', gabaritoOficial: 'B' }, // acerto
    { questaoId: '2', respostaUsuario: 'B', gabaritoOficial: 'B' }, // acerto
    { questaoId: '3', respostaUsuario: 'A', gabaritoOficial: 'B' }, // erro
    { questaoId: '4', respostaUsuario: 'A', gabaritoOficial: 'B' }, // erro
  ];

  const regras = {
    temPenalizacaoErro: true,
    fatorPenalizacao: 0.5,
    notaMinimaAprovacao: 1.0,
    pontuacaoMaxima: 4.0,
  };

  const resultado = calcularResultadoSimulado(respostas, regras);
  assert.equal(resultado.totalAcertos, 2);
  assert.equal(resultado.totalErros, 2);
  assert.equal(resultado.penalidadeTotal, 1); // 2 * 0.5 = 1
  assert.equal(resultado.pontosLiquidos, 1); // 2 - 1 = 1
  assert.equal(resultado.aprovado, true);
});

test('scoring: com pesos, o erro desconta o valor da própria questão (edital do Depen 2020)', () => {
  // Bloco com peso 1,5: seis certas e duas erradas dão (6 − 2) × 1,5. Bloco com peso 0,75: duas certas e uma errada.
  const itens = [
    ...Array.from({ length: 8 }, (_, i) => ({ disciplinaId: 'lep', disciplinaNome: 'LEP', respostaUsuario: 'C', gabaritoOficial: i < 6 ? 'C' : 'E', peso: 1.5 })),
    ...Array.from({ length: 3 }, (_, i) => ({ disciplinaId: 'port', disciplinaNome: 'Português', respostaUsuario: 'C', gabaritoOficial: i < 2 ? 'C' : 'E', peso: 0.75 })),
  ];
  const r = calcularResultadoSimulado(itens.map((x, i) => ({ ...x, questaoId: `q${i}` })), {
    temPenalizacaoErro: true, fatorPenalizacao: 1, notaMinimaAprovacao: 6, pontuacaoMaxima: 14.25,
  });
  assert.equal(r.penalidadeTotal, 3.75);
  assert.equal(r.pontosLiquidos, 6.75);
  assert.deepEqual(calcularDesempenhoPorDisciplina(itens, 1).map((d) => d.pontosLiquidos), [6, 0.75]);
});

test('spacedRepetition: acerto por chute NÃO deve consolidar domínio e exige revisão em 24h', () => {
  const resultado = calcularProximaRevisao({
    intervaloAtualDias: 7,
    fatorFacilidade: 2.5,
    repeticoesConsecutivas: 3,
    acertou: true,
    confianca: 'BAIXA',
    tipoErro: 'CHUTE',
  });

  assert.equal(resultado.novoIntervaloDias, 1);
  assert.equal(resultado.novasRepeticoes, 0);
  assert.equal(resultado.requerIntervencaoDidatica, true);
  assert.match(resultado.intervencaoRecomendada, /chute/i);
});

test('spacedRepetition: acerto com alta confiança expande intervalo de repetição', () => {
  const resultado = calcularProximaRevisao({
    intervaloAtualDias: 5,
    fatorFacilidade: 2.5,
    repeticoesConsecutivas: 2,
    acertou: true,
    confianca: 'ALTA',
  });

  assert.equal(resultado.novasRepeticoes, 3);
  assert.ok(resultado.novoIntervaloDias >= 7);
  assert.equal(resultado.requerIntervencaoDidatica, false);
});

test('spacedRepetition: erro conceitual reduz fator de facilidade e gera intervenção pedagógica', () => {
  const resultado = calcularProximaRevisao({
    intervaloAtualDias: 10,
    fatorFacilidade: 2.5,
    repeticoesConsecutivas: 4,
    acertou: false,
    confianca: 'MEDIA',
    tipoErro: 'CONFUSAO_CONCEITUAL',
  });

  assert.equal(resultado.novoIntervaloDias, 1);
  assert.equal(resultado.novasRepeticoes, 0);
  assert.ok(resultado.novoFatorFacilidade < 2.5);
  assert.equal(resultado.requerIntervencaoDidatica, true);
});


test('spacedRepetition: reclassificação usa snapshot anterior e não acumula efeitos antigos', () => {
  const item: ItemRevisaoEspacada = {
    questaoId: 'q1',
    topicoId: 't1',
    disciplinaId: 'd1',
    intervaloDias: 13,
    fatorFacilidade: 2.6,
    repeticoes: 3,
    proximaRevisaoData: '2025-01-14',
    ultimaRevisaoData: '2025-01-01',
    historicoAcertos: [true, true, true],
    intervaloAnteriorDias: 5,
    fatorFacilidadeAnterior: 2.5,
    repeticoesAnteriores: 2,
  };

  const comoChute = recalcularRevisaoAposReclassificacao(
    item,
    { acertou: true, confianca: 'ALTA', tipoErro: 'CHUTE' },
    new Date('2025-01-01T12:00:00Z')
  );
  assert.equal(comoChute?.intervaloDias, 1);
  assert.equal(comoChute?.repeticoes, 0);
  assert.equal(comoChute?.fatorFacilidade, 2.5);

  const semChute = recalcularRevisaoAposReclassificacao(
    item,
    { acertou: true, confianca: 'ALTA', tipoErro: undefined },
    new Date('2025-01-01T12:00:00Z')
  );
  assert.equal(semChute?.intervaloDias, 13);
  assert.equal(semChute?.repeticoes, 3);
  assert.equal(semChute?.fatorFacilidade, 2.6);
});

test('spacedRepetition: reclassificação entre causas de erro recalcula fator sem dupla penalidade', () => {
  const item: ItemRevisaoEspacada = {
    questaoId: 'q2',
    topicoId: 't1',
    disciplinaId: 'd1',
    intervaloDias: 1,
    fatorFacilidade: 2.25,
    repeticoes: 0,
    proximaRevisaoData: '2025-01-02',
    ultimaRevisaoData: '2025-01-01',
    historicoAcertos: [false],
    intervaloAnteriorDias: 8,
    fatorFacilidadeAnterior: 2.5,
    repeticoesAnteriores: 4,
  };

  const recalculado = recalcularRevisaoAposReclassificacao(
    item,
    { acertou: false, confianca: 'MEDIA', tipoErro: 'DESATENCAO' },
    new Date('2025-01-01T12:00:00Z')
  );
  assert.equal(recalculado?.fatorFacilidade, 2.45);
  assert.equal(recalculado?.intervaloDias, 1);
  assert.equal(recalculado?.repeticoes, 0);
});

test('spacedRepetition: item legado sem snapshot não recebe recálculo especulativo', () => {
  const item: ItemRevisaoEspacada = {
    questaoId: 'q3',
    topicoId: 't1',
    disciplinaId: 'd1',
    intervaloDias: 1,
    fatorFacilidade: 2.25,
    repeticoes: 0,
    proximaRevisaoData: '2025-01-02',
    ultimaRevisaoData: '2025-01-01',
    historicoAcertos: [false],
  };

  assert.equal(
    recalcularRevisaoAposReclassificacao(item, {
      acertou: false,
      confianca: 'MEDIA',
      tipoErro: 'DESATENCAO',
    }),
    null
  );
});

test('readiness: calcula índice proporcional sem prometer aprovação garantida', () => {
  const dadosIniciais = {
    totalTopicosEdital: 50,
    topicosLidos: 5,
    topicosPraticados: 0,
    topicosRevisados: 0,
    topicosDominados: 0,
    questoesTotaisResolvidas: 10,
    questoesAcertadas: 6,
    questoesDificeisResolvidas: 2,
    questoesDificeisAcertadas: 1,
    simuladosCompletados: 0,
  };

  const resultado = calcularProntidaoPreparacao(dadosIniciais);
  assert.ok(resultado.indiceGeralProntidao < 30);
  assert.equal(resultado.nivelClassificacao, 'Iniciante');
  assert.ok(resultado.limitesEstimativaAviso.includes('Aviso metodológico'));

  // Avançado
  const dadosAvancados = {
    totalTopicosEdital: 50,
    topicosLidos: 50,
    topicosPraticados: 48,
    topicosRevisados: 45,
    topicosDominados: 40,
    questoesTotaisResolvidas: 500,
    questoesAcertadas: 440,
    questoesDificeisResolvidas: 120,
    questoesDificeisAcertadas: 100,
    simuladosCompletados: 5,
  };

  const resultadoAvancado = calcularProntidaoPreparacao(dadosAvancados);
  assert.ok(resultadoAvancado.indiceGeralProntidao >= 85);
  assert.equal(resultadoAvancado.nivelClassificacao, 'Altamente Preparado');
  assert.equal(resultadoAvancado.grauConfiancaEstatistica, 'Alto (amostra representativa)');
});

test('craseEngine: classifica casos obrigatórios, proibidos e facultativos rigorosamente', () => {
  // Locução adverbial feminina -> Obrigatória
  const locucao = analisarOcorrenciaCrase({
    termoRegente: 'saiu',
    exigePreposicaoA: false,
    termoRegido: 'noite',
    categoriaTermoRegido: 'locucao_adverbial_feminina',
  });
  assert.equal(locucao.classificacao, 'OBRIGATORIA');

  // Antes de verbo -> Proibida
  const verbo = analisarOcorrenciaCrase({
    termoRegente: 'começou',
    exigePreposicaoA: true,
    termoRegido: 'investigar',
    categoriaTermoRegido: 'verbo',
  });
  assert.equal(verbo.classificacao, 'PROIBIDA');

  // Antes de pronome possessivo feminino singular -> Facultativa
  const possessivo = analisarOcorrenciaCrase({
    termoRegente: 'referiu-se',
    exigePreposicaoA: true,
    termoRegido: 'sua mãe',
    categoriaTermoRegido: 'pronome_possessivo_feminino_singular',
  });
  assert.equal(possessivo.classificacao, 'FACULTATIVA');

  // Pronome demonstrativo 'aquele' com regência de preposição -> Obrigatória ('àquele')
  const demonstrativo = analisarOcorrenciaCrase({
    termoRegente: 'desobedeceu',
    exigePreposicaoA: true,
    termoRegido: 'aquele policial',
    categoriaTermoRegido: 'pronome_demonstrativo_aquele',
  });
  assert.equal(demonstrativo.classificacao, 'OBRIGATORIA');
});

test('scoring: calcularDesempenhoPorDisciplina agrupa por matéria, aplica penalidade e respeita piso zero', () => {
  const itens = [
    { disciplinaId: 'constitucional', disciplinaNome: 'Direito Constitucional', respostaUsuario: 'C', gabaritoOficial: 'C' },
    { disciplinaId: 'constitucional', disciplinaNome: 'Direito Constitucional', respostaUsuario: 'E', gabaritoOficial: 'E' },
    { disciplinaId: 'constitucional', disciplinaNome: 'Direito Constitucional', respostaUsuario: '', gabaritoOficial: 'C' },
    { disciplinaId: 'ti-avancada-pf', disciplinaNome: 'TI Avançada PF', respostaUsuario: 'C', gabaritoOficial: 'E' },
    { disciplinaId: 'ti-avancada-pf', disciplinaNome: 'TI Avançada PF', respostaUsuario: 'C', gabaritoOficial: 'E' },
  ];

  const resumo = calcularDesempenhoPorDisciplina(itens, 1);
  assert.equal(resumo.length, 2);

  const constItem = resumo.find((r) => r.disciplinaId === 'constitucional')!;
  assert.equal(constItem.acertos, 2);
  assert.equal(constItem.erros, 0);
  assert.equal(constItem.emBranco, 1);
  assert.equal(constItem.pontosLiquidos, 2);
  assert.equal(constItem.percentual, 66.7);

  const tiItem = resumo.find((r) => r.disciplinaId === 'ti-avancada-pf')!;
  assert.equal(tiItem.acertos, 0);
  assert.equal(tiItem.erros, 2);
  assert.equal(tiItem.pontosLiquidos, 0);
  assert.equal(tiItem.percentual, 0);
});

