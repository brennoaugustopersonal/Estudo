import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calcularRaioXPosSimulado,
  filtrarQuestoesPorEstadoEstudo,
} from './simuladoQuestoesIntelligence';
import type { Questao, TentativaRegistro } from '../types';

function questaoMock(parcial: Partial<Questao>): Questao {
  return {
    id: parcial.id || 'q-1',
    tipo: parcial.tipo || 'REAL',
    concursoAlvo: ['pf-agente'],
    formato: 'MULTIPLA_ESCOLHA',
    enunciado: 'Teste',
    alternativas: [
      { letra: 'A', texto: 'A' },
      { letra: 'B', texto: 'B' },
    ],
    gabaritoOficial: parcial.gabaritoOficial || 'A',
    banca: 'CEBRASPE',
    concursoOrigem: 'PF',
    cargoOrigem: 'Agente',
    ano: 2024,
    numeroOriginal: 1,
    disciplinaId: parcial.disciplinaId || 'portugues',
    disciplinaNome: parcial.disciplinaNome || 'Português',
    topicoId: 't1',
    topicoNome: 'Tópico 1',
    explicacao: 'Exp',
    conceitoChave: 'Conceito',
    padraoCobranca: 'Literal',
    padraoErroExplorado: 'Erro',
    armadilhaIdentificada: 'Armadilha',
    estrategiaResolucao: 'Estratégia',
    nivelDificuldade: 'Médio',
    statusLegislacao: 'VIGENTE',
    fonteOficialUrl: 'https://www.cebraspe.org.br',
    fonteNome: 'CEBRASPE',
  };
}

test('filtrarQuestoesPorEstadoEstudo filtra nao resolvidas, erradas recentes e so prova real', () => {
  const qs = [
    questaoMock({ id: 'q1', tipo: 'REAL' }),
    questaoMock({ id: 'q2', tipo: 'INEDITA' }),
    questaoMock({ id: 'q3', tipo: 'REAL' }),
  ];

  const tentativas: TentativaRegistro[] = [
    {
      id: 't1',
      questaoId: 'q1',
      respostaUsuario: 'B',
      acertou: false,
      tempoSegundos: 30,
      confianca: 'BAIXA',
      dataTentativa: '2026-01-01T10:00:00Z',
    },
    {
      id: 't2',
      questaoId: 'q1',
      respostaUsuario: 'A',
      acertou: true,
      tempoSegundos: 25,
      confianca: 'ALTA',
      dataTentativa: '2026-01-02T10:00:00Z',
    },
    {
      id: 't3',
      questaoId: 'q2',
      respostaUsuario: 'B',
      acertou: false,
      tempoSegundos: 50,
      confianca: 'MEDIA',
      dataTentativa: '2026-01-02T11:00:00Z',
    },
  ];

  assert.deepEqual(
    filtrarQuestoesPorEstadoEstudo(qs, tentativas, 'NAO_RESOLVIDAS').map((q) => q.id),
    ['q3']
  );
  assert.deepEqual(
    filtrarQuestoesPorEstadoEstudo(qs, tentativas, 'ERRADAS_RECENTES').map((q) => q.id),
    ['q2']
  );
  assert.deepEqual(
    filtrarQuestoesPorEstadoEstudo(qs, tentativas, 'FAVORITAS', ['q1', 'q3']).map((q) => q.id),
    ['q1', 'q3']
  );
});

test('calcularRaioXPosSimulado ordena disciplinas criticas e compara tempo em acertos vs erros', () => {
  const qs = [
    questaoMock({ id: 'q1', disciplinaId: 'portugues', disciplinaNome: 'Português', gabaritoOficial: 'A' }),
    questaoMock({ id: 'q2', disciplinaId: 'rlm', disciplinaNome: 'Raciocínio Lógico', gabaritoOficial: 'B' }),
    questaoMock({ id: 'q3', disciplinaId: 'rlm', disciplinaNome: 'Raciocínio Lógico', gabaritoOficial: 'B' }),
  ];

  const raio = calcularRaioXPosSimulado(
    qs,
    { q1: 'A', q2: 'A', q3: 'A' },
    { q1: 40, q2: 110, q3: 90 }
  );

  assert.equal(raio.tempoMedioAcertosSeg, 40);
  assert.equal(raio.tempoMedioErrosSeg, 100);
  assert.equal(raio.disciplinasCriticas.length, 1);
  assert.equal(raio.disciplinasCriticas[0].disciplinaId, 'rlm');
  assert.equal(raio.disciplinasCriticas[0].taxaAcerto, 0);
  assert.ok(raio.veredito.includes('Raciocínio Lógico'));
});
