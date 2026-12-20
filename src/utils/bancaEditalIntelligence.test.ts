import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calcularDominioDisciplinasEdital,
  calcularProximosPassosEdital,
  calcularRaioXBanca,
  calcularTrilhaProgressaoEdital,
  questaoPertenceABanca,
} from './bancaEditalIntelligence';
import { PERFIS_BANCAS } from '../data/bancasPerfil';
import { CONCURSOS_DATA } from '../data/concursos';
import type { Questao, TentativaRegistro } from '../types';
import type { MapaEditalVerticalizado } from '../types/autonomy';

function criarQuestaoFake(parcial: Partial<Questao>): Questao {
  return {
    id: parcial.id || 'q-1',
    tipo: parcial.tipo || 'REAL',
    concursoAlvo: parcial.concursoAlvo || ['pf-agente'],
    formato: parcial.formato || 'CERTO_ERRADO',
    enunciado: 'Enunciado de teste',
    alternativas: [
      { letra: 'C', texto: 'Certo' },
      { letra: 'E', texto: 'Errado' },
    ],
    gabaritoOficial: 'C',
    banca: parcial.banca || 'CEBRASPE',
    concursoOrigem: 'PF',
    cargoOrigem: 'Agente',
    ano: parcial.ano || 2024,
    numeroOriginal: 1,
    disciplinaId: parcial.disciplinaId || 'direito-constitucional',
    disciplinaNome: parcial.disciplinaNome || 'Direito Constitucional',
    topicoId: parcial.topicoId || 'direitos-fundamentais',
    topicoNome: parcial.topicoNome || 'Direitos Fundamentais',
    explicacao: 'Explicação',
    conceitoChave: 'Conceito',
    padraoCobranca: 'Literal',
    padraoErroExplorado: 'Troca de termo',
    armadilhaIdentificada: 'Absolutismo',
    estrategiaResolucao: 'Ler com atenção',
    nivelDificuldade: parcial.nivelDificuldade || 'Médio',
    statusLegislacao: 'VIGENTE',
    fonteOficialUrl: 'https://www.cebraspe.org.br',
    fonteNome: 'CEBRASPE',
  };
}

test('PERFIS_BANCAS cobre pelo menos 19 bancas com engenharia de distratores', () => {
  const keys = Object.keys(PERFIS_BANCAS);
  assert.ok(keys.length >= 19, `Esperado >= 19 bancas, encontrado ${keys.length}`);
  for (const key of [
    'cebraspe',
    'fgv',
    'cesgranrio',
    'quadrix',
    'iades',
    'consulplan',
    'decex',
    'depens',
    'marinha',
  ]) {
    const perfil = PERFIS_BANCAS[key as keyof typeof PERFIS_BANCAS];
    assert.ok(perfil, `Banca ${key} ausente em PERFIS_BANCAS`);
    assert.ok(perfil.estruturaDistratores.length >= 1, `Banca ${key} sem distratores mapeados`);
  }
});

test('calcularRaioXBanca cruza banco, formato, disciplinas e desempenho real do aluno', () => {
  const questoes: Questao[] = [
    criarQuestaoFake({
      id: 'real-1',
      banca: 'CESPE/UnB',
      formato: 'CERTO_ERRADO',
      disciplinaId: 'portugues',
      disciplinaNome: 'Português',
      tipo: 'REAL',
    }),
    criarQuestaoFake({
      id: 'q-2',
      banca: 'CEBRASPE',
      formato: 'CERTO_ERRADO',
      disciplinaId: 'portugues',
      disciplinaNome: 'Português',
      tipo: 'INEDITA',
    }),
    criarQuestaoFake({
      id: 'real-3',
      banca: 'CEBRASPE',
      formato: 'MULTIPLA_ESCOLHA',
      disciplinaId: 'direito-penal',
      disciplinaNome: 'Direito Penal',
      tipo: 'REAL',
    }),
    criarQuestaoFake({
      id: 'q-fgv',
      banca: 'FGV',
      formato: 'MULTIPLA_ESCOLHA',
    }),
  ];

  assert.equal(questaoPertenceABanca(questoes[0], 'cebraspe'), true);
  assert.equal(questaoPertenceABanca(questoes[3], 'cebraspe'), false);

  const tentativas: TentativaRegistro[] = [
    {
      id: 't1',
      questaoId: 'real-1',
      respostaUsuario: 'C',
      acertou: true,
      tempoSegundos: 40,
      dataTentativa: '2026-01-01T10:00:00Z',
      confianca: 'ALTA',
    },
    {
      id: 't2',
      questaoId: 'q-2',
      respostaUsuario: 'E',
      acertou: false,
      tempoSegundos: 80,
      dataTentativa: '2026-01-01T10:02:00Z',
      confianca: 'MEDIA',
    },
  ];

  const raio = calcularRaioXBanca('cebraspe', questoes, tentativas);
  assert.equal(raio.totalQuestoesBanco, 3);
  assert.equal(raio.questoesReaisOficiais, 2);
  assert.equal(raio.percentualCertoErrado, 67);
  assert.equal(raio.topDisciplinas[0].disciplinaId, 'portugues');
  assert.equal(raio.desempenhoAluno.resolvidas, 2);
  assert.equal(raio.desempenhoAluno.taxaAcerto, 50);
  assert.equal(raio.desempenhoAluno.tempoMedioSegundos, 60);
});

test('calcularDominioDisciplinasEdital, calcularProximosPassosEdital e trilha de progressao', () => {
  const concurso = CONCURSOS_DATA[0];
  const disc1 = concurso.disciplinas[0];
  const disc2 = concurso.disciplinas[1];

  const questoes: Questao[] = [
    criarQuestaoFake({ id: 'q-d1-1', disciplinaId: disc1.id, disciplinaNome: disc1.nome }),
    criarQuestaoFake({ id: 'q-d1-2', disciplinaId: disc1.id, disciplinaNome: disc1.nome }),
    criarQuestaoFake({ id: 'q-d2-1', disciplinaId: disc2.id, disciplinaNome: disc2.nome }),
    criarQuestaoFake({ id: 'q-d2-2', disciplinaId: disc2.id, disciplinaNome: disc2.nome }),
  ];

  const tentativas: TentativaRegistro[] = [
    {
      id: 't1',
      questaoId: 'q-d1-1',
      respostaUsuario: 'C',
      acertou: false,
      tempoSegundos: 50,
      dataTentativa: '2026-01-01T10:00:00Z',
      confianca: 'BAIXA',
    },
    {
      id: 't2',
      questaoId: 'q-d1-2',
      respostaUsuario: 'C',
      acertou: false,
      tempoSegundos: 50,
      dataTentativa: '2026-01-01T10:01:00Z',
      confianca: 'BAIXA',
    },
    {
      id: 't3',
      questaoId: 'q-d2-1',
      respostaUsuario: 'C',
      acertou: true,
      tempoSegundos: 30,
      dataTentativa: '2026-01-01T10:02:00Z',
      confianca: 'ALTA',
    },
    {
      id: 't4',
      questaoId: 'q-d2-2',
      respostaUsuario: 'C',
      acertou: true,
      tempoSegundos: 30,
      dataTentativa: '2026-01-01T10:03:00Z',
      confianca: 'ALTA',
    },
  ];

  const dominio = calcularDominioDisciplinasEdital(concurso, questoes, tentativas);
  assert.equal(dominio[disc1.id].nivel, 'CRITICO');
  assert.equal(dominio[disc1.id].taxaAcerto, 0);
  assert.equal(dominio[disc2.id].nivel, 'CONSOLIDADO');
  assert.equal(dominio[disc2.id].taxaAcerto, 100);

  const checklistVazio: MapaEditalVerticalizado = {};
  const passos = calcularProximosPassosEdital(concurso, checklistVazio, dominio, 5);
  assert.ok(passos.length > 0 && passos.length <= 5);
  assert.ok(passos[0].scoreImpacto >= passos[passos.length - 1].scoreImpacto);

  const trilha = calcularTrilhaProgressaoEdital(
    concurso,
    checklistVazio,
    dominio,
    questoes,
    tentativas
  );
  assert.equal(trilha.etapaAtual, 'BASE');
  assert.equal(trilha.etapas.length, 3);
  assert.equal(trilha.totalResolvidasEdital, 4);
  assert.equal(trilha.taxaAcertoEdital, 50);
});
