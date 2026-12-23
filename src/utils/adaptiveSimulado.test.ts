import test from 'node:test';
import assert from 'node:assert/strict';
import { calcularPesosAdaptativos, montarSimuladoAdaptativo } from './adaptiveSimulado';
import type { Concurso, Questao, TentativaRegistro } from '../types';

const criarConcursoBase = (): Concurso => ({
  id: 'pcto-investigador',
  nome: 'PC-TO Teste',
  sigla: 'PC-TO',
  orgao: 'SSP-TO',
  cargo: 'Investigador',
  banca: 'CEBRASPE',
  bancaId: 'cebraspe',
  anoReferencia: 2027,
  linkEdital: 'https://example.com/edital',
  linkPaginaOficial: 'https://example.com',
  totalVagas: '100',
  escolaridade: 'Superior',
  remuneracao: 'R$ 10.000',
  formatoProva: 'Múltipla Escolha (A, B, C, D, E)',
  regrasPontuacao: {
    totalQuestoes: 80,
    pontuacaoMaxima: 80,
    temPenalizacaoErro: false,
    fatorPenalizacao: 0,
    notaMinimaAprovacao: 40,
    temDiscursiva: true,
  },
  disciplinas: [
    { id: 'informatica', nome: 'Informática', peso: 1, questoesQtd: 10, topicos: [] },
    { id: 'lingua-portuguesa', nome: 'Língua Portuguesa', peso: 1, questoesQtd: 10, topicos: [] },
    { id: 'direito-penal', nome: 'Direito Penal', peso: 1, questoesQtd: 10, topicos: [] },
  ],
  resumoBanca: 'Resumo',
  legislacaoPrincipal: [],
});

const criarQuestao = (
  id: string,
  disciplinaId: string,
  disciplinaNome: string,
  formato: Questao['formato'] = 'MULTIPLA_ESCOLHA',
  concursoAlvo: Concurso['id'][] = ['pcto-investigador']
): Questao => ({
  id,
  tipo: 'INEDITA',
  concursoAlvo,
  formato,
  enunciado: `Enunciado ${id}`,
  gabaritoOficial: 'A',
  banca: 'CEBRASPE',
  concursoOrigem: 'PC-TO',
  cargoOrigem: 'Investigador',
  ano: 2026,
  numeroOriginal: 1,
  disciplinaId,
  disciplinaNome,
  topicoId: 't1',
  topicoNome: 'Tópico 1',
  explicacao: 'Exp',
  conceitoChave: 'Chave',
  padraoCobranca: 'Padrao',
  padraoErroExplorado: 'Erro',
  armadilhaIdentificada: 'Armadilha',
  estrategiaResolucao: 'Estrategia',
  nivelDificuldade: 'Médio',
  statusLegislacao: 'VIGENTE',
  fonteOficialUrl: 'https://example.com',
  fonteNome: 'Fonte',
});

const criarBanco = (): Questao[] => {
  const lista: Questao[] = [];
  for (let i = 1; i <= 15; i += 1) {
    lista.push(criarQuestao(`info-${i}`, 'informatica', 'Informática'));
    lista.push(criarQuestao(`port-${i}`, 'lingua-portuguesa', 'Língua Portuguesa'));
    lista.push(criarQuestao(`pen-${i}`, 'direito-penal', 'Direito Penal'));
  }
  return lista;
};

const criarTentativa = (questaoId: string, acertou: boolean, iso: string): TentativaRegistro => ({
  id: `t-${questaoId}-${iso}`,
  questaoId,
  respostaUsuario: acertou ? 'A' : 'B',
  acertou,
  tempoSegundos: 40,
  confianca: 'MEDIA',
  dataTentativa: iso,
});

test('calcularPesosAdaptativos soma exatamente o total desejado sem histórico', () => {
  const concurso = criarConcursoBase();
  const questoes = criarBanco();
  const pesos = calcularPesosAdaptativos(concurso, [], questoes, 20);
  const soma = pesos.reduce((acc, p) => acc + p.cotaQuestoes, 0);
  assert.equal(soma, 20);
  assert.equal(pesos.length, 3);
});

test('disciplina com 100% de erros recebe estritamente mais questões que disciplina com 0% de erros', () => {
  const concurso = criarConcursoBase();
  const questoes = criarBanco();
  const tentativas: TentativaRegistro[] = [
    criarTentativa('info-1', false, '2026-12-10T10:00:00Z'),
    criarTentativa('info-2', false, '2026-12-10T10:05:00Z'),
    criarTentativa('info-3', false, '2026-12-10T10:10:00Z'),
    criarTentativa('port-1', true, '2026-12-10T10:15:00Z'),
    criarTentativa('port-2', true, '2026-12-10T10:20:00Z'),
    criarTentativa('port-3', true, '2026-12-10T10:25:00Z'),
    criarTentativa('pen-1', true, '2026-12-10T10:30:00Z'),
  ];

  const pesos = calcularPesosAdaptativos(concurso, tentativas, questoes, 24);
  const info = pesos.find((p) => p.disciplinaId === 'informatica')!;
  const port = pesos.find((p) => p.disciplinaId === 'lingua-portuguesa')!;

  assert.equal(info.taxaErro, 1);
  assert.equal(port.taxaErro, 0);
  assert.ok(info.cotaQuestoes > port.cotaQuestoes, `Esperado info (${info.cotaQuestoes}) > port (${port.cotaQuestoes})`);

  // A prova inteira segue a divisão do edital, mesmo com erros concentrados em uma matéria.
  const provaInteira = calcularPesosAdaptativos(concurso, tentativas, questoes, 30);
  assert.deepEqual(provaInteira.map((p) => p.cotaQuestoes), [10, 10, 10]);
});

test('montarSimuladoAdaptativo prioriza questões erradas, evita duplicatas e respeita o limite', () => {
  const concurso = criarConcursoBase();
  const questoes = criarBanco();
  const tentativas: TentativaRegistro[] = [
    criarTentativa('info-5', false, '2026-12-11T09:00:00Z'),
    criarTentativa('port-3', false, '2026-12-11T09:05:00Z'),
    criarTentativa('info-1', true, '2026-12-11T09:10:00Z'),
  ];

  const resultado = montarSimuladoAdaptativo({
    concurso,
    tentativas,
    questoes,
    totalDesejado: 18,
  });

  assert.equal(resultado.questoes.length, 18);
  const ids = resultado.questoes.map((q) => q.id);
  assert.equal(new Set(ids).size, 18);
  assert.ok(ids.includes('info-5'));
  assert.ok(ids.includes('port-3'));
  assert.equal(resultado.totalErrosPriorizados, 2);
  assert.equal(resultado.fatorPenalidadeSugerido, 0);
});

test('montarSimuladoAdaptativo completa até o total quando uma disciplina tem poucos itens', () => {
  const concurso = criarConcursoBase();
  const questoes = [
    criarQuestao('info-1', 'informatica', 'Informática'),
    criarQuestao('port-1', 'lingua-portuguesa', 'Língua Portuguesa'),
    criarQuestao('port-2', 'lingua-portuguesa', 'Língua Portuguesa'),
    criarQuestao('pen-1', 'direito-penal', 'Direito Penal'),
    criarQuestao('pen-2', 'direito-penal', 'Direito Penal'),
    criarQuestao('pen-3', 'direito-penal', 'Direito Penal'),
  ];

  const resultado = montarSimuladoAdaptativo({
    concurso,
    tentativas: [],
    questoes,
    totalDesejado: 5,
  });

  assert.equal(resultado.questoes.length, 5);
  assert.equal(new Set(resultado.questoes.map((q) => q.id)).size, 5);
});

test('assunto que só tem treino entra no simulado junto com os que têm prova oficial', () => {
  const concurso = criarConcursoBase();
  concurso.disciplinas = [concurso.disciplinas[0]];
  const questoes: Questao[] = [];
  for (const t of ['a', 'b', 'c', 'd', 'e', 'f']) {
    for (let i = 1; i <= 12; i += 1) {
      const q = criarQuestao(`${t}-${i}`, 'informatica', 'Informática');
      questoes.push({ ...q, topicoId: t, tipo: t < 'd' ? 'REAL' : 'INEDITA' });
    }
  }
  const primeiro = montarSimuladoAdaptativo({ concurso, tentativas: [], questoes, totalDesejado: 6 });
  assert.deepEqual([...new Set(primeiro.questoes.map((q) => q.topicoId))].sort(), ['a', 'b', 'c', 'd', 'e', 'f']);

  // Com menos vagas que assuntos, o simulado seguinte traz os que ficaram de fora.
  const vistos = new Set<string>();
  const tentativas: TentativaRegistro[] = [];
  for (let k = 0; k < 2; k += 1) {
    for (const q of montarSimuladoAdaptativo({ concurso, tentativas, questoes, totalDesejado: 3 }).questoes) {
      vistos.add(q.topicoId);
      tentativas.push(criarTentativa(q.id, true, `2026-12-1${k}T10:00:00Z`));
    }
  }
  assert.equal(vistos.size, 6);
});

test('questões erradas ocupam no máximo metade de cada matéria enquanto houver questão nova', () => {
  const concurso = criarConcursoBase();
  const questoes = criarBanco();
  const tentativas = questoes.filter((q) => Number(q.id.split('-')[1]) <= 8).map((q) => criarTentativa(q.id, false, '2026-12-11T09:00:00Z'));
  const { totalErrosPriorizados, totalIneditas } = montarSimuladoAdaptativo({ concurso, tentativas, questoes, totalDesejado: 24 });
  assert.equal(totalErrosPriorizados, 12);
  assert.equal(totalIneditas, 12);
});
