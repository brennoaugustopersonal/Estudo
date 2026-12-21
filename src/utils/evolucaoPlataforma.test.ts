import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  calcularMetricasPainelAdmin,
  construirRegistrosAlunosAdmin,
  construirSerieMensalAdmin,
  filtrarRegistrosAdmin,
} from './adminAnalytics.ts';
import {
  LIMITE_LICOES_SYNC,
  LIMITE_SIMULADOS_RECENTES_SYNC,
  lerProgresso,
  reconciliarProgresso,
} from './cloudProgress.ts';
import { calcularResumoSemanal } from './engagementEngine.ts';
import { resumirCartaoResposta } from './simuladoCartao.ts';

describe('Evolução da plataforma — Admin, Sincronização, Resumo Semanal e Simulado', () => {
  it('calcula métrica emAtraso, filtra past_due e gera série mensal real de 6 meses', () => {
    const agora = new Date('2026-12-15T15:00:00Z');
    const registros = construirRegistrosAlunosAdmin({
      perfis: [
        { uid: 'u1', email: 'a@test.com', displayName: 'Ana', concursoAtivoId: 'pf-agente', role: 'ALUNO' },
        { uid: 'u2', email: 'b@test.com', displayName: 'Bruno', concursoAtivoId: 'pf-agente', role: 'ALUNO' },
      ],
      assinaturas: [
        {
          uid: 'u1',
          email: 'a@test.com',
          status: 'active',
          planId: 'mensal',
          gatewayProvider: 'stripe',
          trialEndsAt: '2026-11-10T00:00:00Z',
          accessUntil: '2027-01-10T00:00:00Z',
          lastPaymentAt: '2026-12-10T12:00:00Z',
          createdAt: '2026-11-01T00:00:00Z',
          updatedAt: '2026-12-10T12:00:00Z',
        },
        {
          uid: 'u2',
          email: 'b@test.com',
          status: 'past_due',
          planId: 'anual',
          gatewayProvider: 'stripe',
          trialEndsAt: '2026-10-05T00:00:00Z',
          accessUntil: '2026-12-01T00:00:00Z',
          createdAt: '2026-10-01T00:00:00Z',
          updatedAt: '2026-12-05T12:00:00Z',
        },
      ],
      progressos: [],
      concursosMeta: [],
      agora,
    });

    const metricas = calcularMetricasPainelAdmin(registros, agora);
    assert.equal(metricas.ativosPagos, 1);
    assert.equal(metricas.emAtraso, 1);

    const atrasados = filtrarRegistrosAdmin(registros, {
      busca: '',
      status: 'atrasado',
      carreiraId: 'todas',
      regiao: 'todas',
      inatividade: 'todos',
    });
    assert.equal(atrasados.length, 1);
    assert.equal(atrasados[0].uid, 'u2');

    const serie = construirSerieMensalAdmin(registros, [], agora, 6);
    assert.equal(serie.length, 6);
    const dez = serie[5];
    assert.equal(dez.chaveMes, '2026-12');
    assert.ok(dez.receitaEstimadaReais > 0);
    assert.equal(dez.ativacoesRenovacoes, 1);
    assert.equal(dez.cancelamentosAtrasos, 1);
  });

  it('sanitiza e reconcilia campos ampliados da sincronização respeitando limites do Firestore', () => {
    const licoesExcessivas = Array.from({ length: 150 }, (_, i) => `lic-${i}`);
    const simuladosExcessivos = Array.from({ length: 30 }, (_, i) => ({
      id: `sim-${i}`,
      titulo: `Simulado ${i}`,
      acertos: 8,
      total: 10,
      dataIso: `2026-12-${String((i % 28) + 1).padStart(2, '0')}T12:00:00Z`,
    }));

    const remoto = lerProgresso({
      concursoAtivoId: 'pf-agente',
      xpTotal: 100,
      totalResolvidas: 10,
      totalAcertos: 8,
      metaSemanalQuestoes: 100,
      onboardingConcluido: true,
      licoesConcluidas: licoesExcessivas,
      simuladosRecentes: simuladosExcessivos,
    });
    assert.equal(remoto.licoesConcluidas.length, LIMITE_LICOES_SYNC);
    assert.equal(remoto.simuladosRecentes.length, LIMITE_SIMULADOS_RECENTES_SYNC);
    assert.equal(remoto.metaSemanalQuestoes, 100);
    assert.equal(remoto.onboardingConcluido, true);

    const local = lerProgresso({
      concursoAtivoId: 'prf-policial',
      xpTotal: 120,
      totalResolvidas: 12,
      totalAcertos: 9,
      metaSemanalQuestoes: 150,
      licoesConcluidas: ['lic-extra'],
      simuladosRecentes: [
        { id: 'sim-novo', titulo: 'Novo Simulado', acertos: 9, total: 10, dataIso: '2026-12-31T10:00:00Z' },
      ],
    });
    const anterior = lerProgresso({ concursoAtivoId: 'pf-agente', metaSemanalQuestoes: 100 });
    const unido = reconciliarProgresso(remoto, local, anterior);

    assert.equal(unido.metaSemanalQuestoes, 150);
    assert.equal(unido.onboardingConcluido, true);
    assert.equal(unido.simuladosRecentes[0].id, 'sim-novo');
    assert.equal(unido.simuladosRecentes.length, LIMITE_SIMULADOS_RECENTES_SYNC);
  });

  it('calcula resumo semanal automático comparando últimos 7 dias com os 7 anteriores', () => {
    const agora = new Date('2026-12-15T15:00:00Z');
    const mk = (id: string, data: string, acertou: boolean, tempoSegundos: number) => ({
      id: `tent-${id}`,
      questaoId: id,
      concursoId: 'pf-agente' as const,
      disciplinaId: 'portugues',
      topicoId: 't1',
      respostaUsuario: acertou ? 'A' : 'B',
      gabaritoCorreto: 'A',
      acertou,
      dataTentativa: data,
      tempoSegundos,
      confianca: 'MEDIA' as const,
    });

    const resumo = calcularResumoSemanal({
      tentativas: [
        mk('q1', '2026-12-15T12:00:00Z', true, 40),
        mk('q2', '2026-12-14T12:00:00Z', true, 60),
        mk('q3', '2026-12-06T12:00:00Z', false, 50),
      ],
      historicoXP: [
        { id: 'h1', descricao: 'SM2', pontosXP: 20, data: '2026-12-14T12:00:00Z', origem: 'SM2' },
      ],
      revisoesPendentes: 6,
      agora,
    });

    assert.equal(resumo.questoesSemana, 2);
    assert.equal(resumo.questoesSemanaAnterior, 1);
    assert.equal(resumo.deltaQuestoes, 1);
    assert.equal(resumo.taxaAcertoSemana, 100);
    assert.equal(resumo.deltaTaxaAcerto, 100);
    assert.equal(resumo.tempoMedioSegundos, 50);
    assert.equal(resumo.revisoesFeitasSemana, 1);
    assert.equal(resumo.acaoSugerida, 'revisao');
  });

  it('resume cartão-resposta distinguindo respondidas, em branco e marcadas para revisão', () => {
    const resumo = resumirCartaoResposta(
      [{ id: 'q1' }, { id: 'q2' }, { id: 'q3' }, { id: 'q4' }],
      { q1: 'A', q3: 'C' },
      ['q2', 'q3']
    );
    assert.equal(resumo.total, 4);
    assert.equal(resumo.respondidas, 2);
    assert.equal(resumo.emBranco, 2);
    assert.equal(resumo.marcadas, 2);
    assert.deepEqual(resumo.itensEmBranco.map((i) => i.numero), [2, 4]);
    assert.deepEqual(resumo.itensMarcados.map((i) => i.numero), [2, 3]);
  });
});

// ---- Meta semanal exata (onboarding) ----
import test from 'node:test';
import { obterMetaSemanalQuestoes, sanitizarMetas, metaDiariaDaSemanal } from './goals';

test('meta semanal escolhida no onboarding é preservada sem arredondar (100 continua 100)', () => {
  const metas = sanitizarMetas({ metaQuestoesDiaria: metaDiariaDaSemanal(100), metaQuestoesSemanal: 100 });
  assert.equal(metas.metaQuestoesDiaria, 14);
  assert.equal(obterMetaSemanalQuestoes(metas), 100);
  assert.equal(obterMetaSemanalQuestoes(sanitizarMetas({ metaQuestoesDiaria: 36, metaQuestoesSemanal: 250 })), 250);
});

test('meta semanal volta a derivar da diária quando o aluno muda a diária depois', () => {
  assert.equal(obterMetaSemanalQuestoes(sanitizarMetas({ metaQuestoesDiaria: 20, metaQuestoesSemanal: 100 })), 140);
  assert.equal(obterMetaSemanalQuestoes(sanitizarMetas({ metaQuestoesDiaria: 14 })), 98);
  assert.equal(sanitizarMetas({ metaQuestoesSemanal: 5 }).metaQuestoesSemanal, undefined);
});
