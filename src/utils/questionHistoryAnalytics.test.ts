import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  analisarHistoricoQuestoes,
  filtrarHistoricoDetalhado,
  formatarDuracaoTotal,
} from './questionHistoryAnalytics';
import { calcularProntidaoPreparacao, contarTopicosCumulativosEdital } from './readiness';
import type { Questao, TentativaRegistro } from '../types';

const AGORA = new Date('2026-12-20T18:00:00');

function criarQuestao(parcial: Partial<Questao> & { id: string }): Questao {
  return {
    tipo: 'REAL',
    concursoAlvo: ['pmma-soldado'],
    formato: 'MULTIPLA_ESCOLHA',
    enunciado: `Enunciado da questão ${parcial.id}`,
    gabaritoOficial: 'A',
    banca: 'CEBRASPE',
    concursoOrigem: 'PMMA',
    cargoOrigem: 'Soldado',
    ano: 2024,
    numeroOriginal: 1,
    disciplinaId: 'portugues',
    disciplinaNome: 'Língua Portuguesa',
    topicoId: 'crase',
    topicoNome: 'Crase',
    explicacao: 'Explicação',
    conceitoChave: 'Conceito',
    padraoCobranca: 'Literal',
    padraoErroExplorado: 'Troca',
    armadilhaIdentificada: 'Exceção',
    estrategiaResolucao: 'Eliminação',
    nivelDificuldade: 'Médio',
    statusLegislacao: 'VIGENTE',
    fonteOficialUrl: 'https://exemplo.com',
    fonteNome: 'Fonte',
    ...parcial,
  };
}

const QUESTOES: Questao[] = [
  criarQuestao({ id: 'q1', disciplinaId: 'portugues', disciplinaNome: 'Língua Portuguesa', topicoId: 'crase', topicoNome: 'Crase', nivelDificuldade: 'Fácil', banca: 'CEBRASPE' }),
  criarQuestao({ id: 'q2', disciplinaId: 'penal', disciplinaNome: 'Direito Penal', topicoId: 'crimes-vida', topicoNome: 'Crimes contra a Vida', nivelDificuldade: 'Difícil', banca: 'FGV', gabaritoOficial: 'C' }),
  criarQuestao({ id: 'q3', disciplinaId: 'penal', disciplinaNome: 'Direito Penal', topicoId: 'crimes-vida', topicoNome: 'Crimes contra a Vida', nivelDificuldade: 'Difícil', banca: 'FGV', gabaritoOficial: 'D' }),
  criarQuestao({ id: 'q4', disciplinaId: 'const', disciplinaNome: 'Direito Constitucional', topicoId: 'art5', topicoNome: 'Art. 5º', nivelDificuldade: 'Médio', banca: 'CEBRASPE', gabaritoOficial: 'B' }),
];

const TENTATIVAS: TentativaRegistro[] = [
  { id: 't1', questaoId: 'q1', respostaUsuario: 'A', acertou: true, tempoSegundos: 60, confianca: 'ALTA', dataTentativa: '2026-12-20T10:00:00' },
  { id: 't2', questaoId: 'q2', respostaUsuario: 'A', acertou: false, tempoSegundos: 150, confianca: 'ALTA', tipoErro: 'DESATENCAO', dataTentativa: '2026-12-20T09:00:00' },
  { id: 't3', questaoId: 'q3', respostaUsuario: 'D', acertou: true, tempoSegundos: 110, confianca: 'BAIXA', tipoErro: 'CHUTE', dataTentativa: '2026-12-19T14:00:00' },
  { id: 't4', questaoId: 'q4', respostaUsuario: 'B', acertou: true, tempoSegundos: 90, confianca: 'MEDIA', dataTentativa: '2026-12-18T11:00:00' },
  { id: 't5', questaoId: 'q-antiga', respostaUsuario: 'E', acertou: false, tempoSegundos: 9999, confianca: 'BAIXA', dataTentativa: '2026-10-01T10:00:00' },
  { id: 't-invalida', questaoId: 'q1', respostaUsuario: 'A', acertou: true, tempoSegundos: -5, confianca: 'ALTA', dataTentativa: 'data-invalida' },
];

describe('questionHistoryAnalytics', () => {
  it('calcula metricas, streaks, disciplinas, dificuldades, bancas e calibracao no periodo 7d', () => {
    const analise = analisarHistoricoQuestoes({
      tentativas: TENTATIVAS,
      todasQuestoes: QUESTOES,
      periodo: '7d',
      agora: AGORA,
    });

    assert.equal(analise.totalResolvidas, 4);
    assert.equal(analise.totalAcertos, 3);
    assert.equal(analise.totalErros, 1);
    assert.equal(analise.taxaAcerto, 75);
    assert.equal(analise.streakAtualDias, 3);
    assert.equal(analise.maiorStreakDias, 3);
    assert.equal(analise.errosAltaConfianca, 1);
    assert.equal(analise.acertosBaixaConfianca, 1);

    // Penal deve vir primeiro por ter menor taxa de acerto (50%)
    assert.equal(analise.porDisciplina[0].disciplinaId, 'penal');
    assert.equal(analise.porDisciplina[0].taxaAcerto, 50);
    assert.equal(analise.porDisciplina[0].status, 'Prioridade');

    // Dificuldade
    const dif = analise.porDificuldade.find((d) => d.nivel === 'Difícil')!;
    assert.equal(dif.total, 2);
    assert.equal(dif.taxaAcerto, 50);

    // Bancas
    assert.equal(analise.porBanca.length, 2);

    // Calibração de confiança
    const confAlta = analise.calibracaoConfianca.find((c) => c.confianca === 'ALTA')!;
    assert.equal(confAlta.erros, 1);
    assert.ok(confAlta.alerta?.includes('alta certeza'));

    // Taxonomia (1 erro DESATENCAO + 1 acerto marcado CHUTE)
    assert.equal(analise.taxonomiaErros.length, 2);

    // Tópico crítico
    assert.equal(analise.topicosCriticos[0].topicoId, 'crimes-vida');
  });

  it('respeita filtro de disciplina e trata questoes nao catalogadas e tempos extremos', () => {
    const analise = analisarHistoricoQuestoes({
      tentativas: TENTATIVAS,
      todasQuestoes: QUESTOES,
      periodo: 'all',
      agora: AGORA,
    });
    assert.equal(analise.totalResolvidas, 5); // ignora data inválida
    const antiga = analise.historicoDetalhado.find((h) => h.tentativaId === 't5')!;
    assert.equal(antiga.disciplinaNome, 'Não catalogada');
    assert.equal(antiga.tempoSegundos, 900); // clamped 900s

    const soPenal = analisarHistoricoQuestoes({
      tentativas: TENTATIVAS,
      todasQuestoes: QUESTOES,
      periodo: 'all',
      disciplinaFiltro: 'penal',
      agora: AGORA,
    });
    assert.equal(soPenal.totalResolvidas, 2);
    assert.equal(soPenal.disciplinasDisponiveis.length, 4);
  });

  it('filtra historico detalhado por resultado, alta confianca errada, chute e busca textual', () => {
    const analise = analisarHistoricoQuestoes({
      tentativas: TENTATIVAS,
      todasQuestoes: QUESTOES,
      periodo: 'all',
      agora: AGORA,
    });

    assert.equal(filtrarHistoricoDetalhado(analise.historicoDetalhado, 'alta_confianca_erro', '').length, 1);
    assert.equal(filtrarHistoricoDetalhado(analise.historicoDetalhado, 'chute_ou_baixa', '').length, 2);
    assert.equal(filtrarHistoricoDetalhado(analise.historicoDetalhado, 'todos', 'fgv').length, 2);
    assert.equal(filtrarHistoricoDetalhado(analise.historicoDetalhado, 'acertos', 'crase').length, 1);
  });

  it('formata duracao total corretamente', () => {
    assert.equal(formatarDuracaoTotal(45), '45s');
    assert.equal(formatarDuracaoTotal(125), '2m05s');
    assert.equal(formatarDuracaoTotal(3660), '1h01m');
    assert.equal(formatarDuracaoTotal(7199), '2h');
  });

  it('conta topicos cumulativamente apenas no edital ativo (evita teto de 30% e dupla contagem)', () => {
    const contagem = contarTopicosCumulativosEdital(
      ['t1', 't2', 't3'],
      { t1: 'DOMINADO', t2: 'DOMINADO', t3: 'DOMINADO', 'outra-carreira': 'DOMINADO' }
    );
    assert.equal(contagem.totalTopicosEdital, 3);
    assert.equal(contagem.topicosLidos, 3);
    assert.equal(contagem.topicosPraticados, 3);
    assert.equal(contagem.topicosRevisados, 3);
    assert.equal(contagem.topicosDominados, 3);
    assert.equal(contagem.topicosAvancadosUnicos, 3);

    const prontidao = calcularProntidaoPreparacao({
      ...contagem,
      questoesTotaisResolvidas: 60,
      questoesAcertadas: 54,
      questoesDificeisResolvidas: 10,
      questoesDificeisAcertadas: 8,
      simuladosCompletados: 4,
    });
    assert.equal(prontidao.coberturaEditalPercentual, 100);
    assert.equal(prontidao.estabilidadeRetencao, 100);

    const metade = contarTopicosCumulativosEdital(
      ['t1', 't2', 't3', 't4'],
      { t1: 'DOMINADO', t2: 'DOMINADO' }
    );
    const prontidaoMetade = calcularProntidaoPreparacao({
      ...metade,
      questoesTotaisResolvidas: 20,
      questoesAcertadas: 15,
      questoesDificeisResolvidas: 0,
      questoesDificeisAcertadas: 0,
      simuladosCompletados: 0,
    });
    assert.equal(prontidaoMetade.estabilidadeRetencao, 50);
  });
});
