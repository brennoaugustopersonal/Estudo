import test from 'node:test';
import assert from 'node:assert/strict';
import { calcularPrioridadeAdaptativa, selecionarQuestoesAdaptativas } from './adaptiveSelection';
import type { Questao, TentativaRegistro, ItemRevisaoEspacada } from '../types';

function questao(id: string, topico = 't1', disciplina = 'd1', nivel: Questao['nivelDificuldade'] = 'Médio'): Questao {
  return {
    id,
    tipo: 'INEDITA',
    concursoAlvo: ['pcma-investigador'],
    formato: 'CERTO_ERRADO',
    enunciado: `Questão ${id}`,
    alternativas: [
      { letra: 'C', texto: 'Certo' },
      { letra: 'E', texto: 'Errado' },
    ],
    gabaritoOficial: 'C',
    banca: 'CEBRASPE / CESPE',
    concursoOrigem: 'Treino',
    cargoOrigem: 'Cargo',
    ano: 2025,
    numeroOriginal: 1,
    disciplinaId: disciplina,
    disciplinaNome: disciplina,
    topicoId: topico,
    topicoNome: topico,
    explicacao: 'Explicação suficiente.',
    justificativaAlternativas: { C: 'Correta.', E: 'Incorreta.' },
    conceitoChave: 'Conceito suficientemente claro.',
    padraoCobranca: 'Padrão de cobrança objetivo.',
    padraoErroExplorado: 'Erro explorado pela banca.',
    armadilhaIdentificada: 'Armadilha mapeada.',
    estrategiaResolucao: 'Estratégia objetiva.',
    nivelDificuldade: nivel,
    statusLegislacao: 'VIGENTE',
    fonteOficialUrl: 'https://example.com',
    fonteNome: 'Fonte',
  };
}

function tentativa(questaoId: string, acertou: boolean, data = '2026-01-01T10:00:00.000Z'): TentativaRegistro {
  return {
    id: `t-${questaoId}-${data}`,
    questaoId,
    respostaUsuario: acertou ? 'C' : 'E',
    acertou,
    tempoSegundos: 30,
    confianca: acertou ? 'ALTA' : 'MEDIA',
    tipoErro: acertou ? undefined : 'FALTA_CONHECIMENTO',
    dataTentativa: data,
  };
}

function revisao(questaoId: string, topicoId: string, proxima = '2026-01-01'): ItemRevisaoEspacada {
  return {
    questaoId,
    topicoId,
    disciplinaId: 'd1',
    intervaloDias: 1,
    fatorFacilidade: 2.5,
    repeticoes: 0,
    proximaRevisaoData: proxima,
    ultimaRevisaoData: '2025-12-31',
    historicoAcertos: [false],
  };
}

test('adaptiveSelection: revisão vencida da própria questão recebe maior prioridade', () => {
  const qRevisao = questao('revisar');
  const qNova = questao('nova');
  const resultado = selecionarQuestoesAdaptativas(
    [qNova, qRevisao],
    {
      tentativas: [],
      itensRevisao: [revisao('revisar', 't1')],
      concursoAtivoId: 'pcma-investigador',
      dataReferencia: '2026-01-02',
    },
    1
  );

  assert.equal(resultado.selecionadas[0].id, 'revisar');
  assert.equal(resultado.estatisticas.revisoesVencidas, 1);
  assert.match(resultado.motivosPorQuestao.revisar.join(' '), /revisão vencida/);
});

test('adaptiveSelection: tema com alta taxa de erro é priorizado para reconstrução', () => {
  const qFragilA = questao('fragil-a', 'tema-fraco');
  const qFragilB = questao('fragil-b', 'tema-fraco');
  const qForte = questao('forte', 'tema-forte');
  const tentativas = [
    tentativa('fragil-b', false, '2026-01-01T10:00:00.000Z'),
    tentativa('fragil-b', false, '2026-01-01T11:00:00.000Z'),
    tentativa('forte', true, '2026-01-01T12:00:00.000Z'),
    tentativa('forte', true, '2026-01-01T13:00:00.000Z'),
    tentativa('forte', true, '2026-01-01T14:00:00.000Z'),
  ];

  const resultado = selecionarQuestoesAdaptativas(
    [qForte, qFragilA, qFragilB],
    {
      tentativas,
      itensRevisao: [],
      concursoAtivoId: 'pcma-investigador',
      dataReferencia: '2026-01-02',
    },
    2
  );

  assert.equal(resultado.selecionadas[0].id, 'fragil-a');
  assert.ok(resultado.estatisticas.topicosFragis >= 1);
});

test('adaptiveSelection: repetição muito recente é penalizada', () => {
  const q = questao('repetida');
  const prioridadeSemHistorico = calcularPrioridadeAdaptativa(q, {
    tentativas: [],
    itensRevisao: [],
    dataReferencia: '2026-01-02',
  });
  const prioridadeRecente = calcularPrioridadeAdaptativa(q, {
    tentativas: [tentativa('repetida', true, '2026-01-02T10:00:00.000Z')],
    itensRevisao: [],
    dataReferencia: '2026-01-02',
  });

  assert.ok(prioridadeRecente.score < prioridadeSemHistorico.score - 25);
  assert.equal(prioridadeRecente.recentementeTentada, true);
});

test('adaptiveSelection: seleção é determinística e diversifica tópicos quando há empate estrutural', () => {
  const candidatas = [
    questao('a1', 't1', 'd1'),
    questao('a2', 't1', 'd1'),
    questao('b1', 't2', 'd2'),
    questao('c1', 't3', 'd3'),
  ];
  const perfil = {
    tentativas: [],
    itensRevisao: [],
    concursoAtivoId: 'pcma-investigador' as const,
    dataReferencia: '2026-01-02',
  };
  const primeira = selecionarQuestoesAdaptativas(candidatas, perfil, 3);
  const segunda = selecionarQuestoesAdaptativas(candidatas, perfil, 3);

  assert.deepEqual(
    primeira.selecionadas.map((q) => q.id),
    segunda.selecionadas.map((q) => q.id)
  );
  assert.ok(new Set(primeira.selecionadas.map((q) => q.topicoId)).size >= 2);
});
