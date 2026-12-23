import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  construirRegistrosAlunosAdmin,
  calcularMetricasPainelAdmin,
  classificarAlertasAdmin,
  filtrarRegistrosAdmin,
  ordenarRegistrosAdmin,
  construirSerieAtividade14Dias,
  construirSerieMensalAdmin,
  sanitizarCelulaCSV,
  gerarCsvAssinantes,
  validarDiasExtensao,
  validarDataCustomizadaAcesso,
  sanitizarNotaAdmin,
  type PerfilAdminRegistro,
  type ConcursoResumoMeta,
} from './adminAnalytics';
import { DATA_ACESSO_PERMANENTE, type AssinaturaRegistro } from './subscription';
import { lerProgresso } from './cloudProgress';

const AGORA = new Date('2026-12-20T12:00:00.000Z');

const CONCURSOS_META: ConcursoResumoMeta[] = [
  { id: 'pmma-soldado', sigla: 'PMMA', nome: 'PM Maranhão', cargo: 'Soldado', uf: 'MA', regiao: 'Nordeste' },
  { id: 'pmsp-soldado', sigla: 'PMSP', nome: 'PM São Paulo', cargo: 'Soldado', uf: 'SP', regiao: 'Sudeste' },
  { id: 'esa-sargento', sigla: 'ESA', nome: 'Exército ESA', cargo: 'Sargento', uf: 'BR', regiao: 'Nacional' },
];

function montarBase() {
  const perfis: PerfilAdminRegistro[] = [
    { uid: 'u1', email: 'ana@ex.com', displayName: 'Ana Silva', concursoAtivoId: 'pmma-soldado', role: 'ALUNO' },
    { uid: 'u2', email: 'bruno@ex.com', displayName: 'Bruno Costa', concursoAtivoId: 'pmsp-soldado', role: 'ALUNO' },
    { uid: 'u3', email: 'carla@ex.com', displayName: 'Carla Souza', concursoAtivoId: 'esa-sargento', role: 'ALUNO' },
    { uid: 'u4', email: 'diego@ex.com', displayName: 'Diego Lima', concursoAtivoId: 'pmma-soldado', role: 'ALUNO' },
    { uid: 'u5', email: 'eva@ex.com', displayName: 'Eva Rocha', concursoAtivoId: 'pmsp-soldado', role: 'ALUNO' },
  ];

  const assinaturas: AssinaturaRegistro[] = [
    {
      uid: 'u1',
      email: 'ana@ex.com',
      status: 'active',
      planId: 'anual',
      gatewayProvider: 'stripe',
      gatewaySubscriptionId: 'sub_123',
      trialEndsAt: new Date('2026-11-01T00:00:00Z'),
      accessUntil: new Date('2027-11-01T00:00:00Z'),
    },
    {
      uid: 'u2',
      email: 'bruno@ex.com',
      status: 'active',
      planId: 'mensal',
      gatewayProvider: 'stripe',
      trialEndsAt: new Date('2026-11-20T00:00:00Z'),
      accessUntil: new Date('2026-12-22T12:00:00Z'), // Pix vencendo em 2d
    },
    {
      uid: 'u3',
      email: 'carla@ex.com',
      status: 'trialing',
      planId: 'trial',
      gatewayProvider: 'none',
      trialEndsAt: new Date('2026-12-22T00:00:00Z'), // Trial vencendo em 2d
      accessUntil: new Date('2026-12-22T00:00:00Z'),
    },
    {
      uid: 'u4',
      email: 'diego@ex.com',
      status: 'active',
      planId: 'vitalicio',
      gatewayProvider: 'manual_admin',
      trialEndsAt: new Date('2026-10-01T00:00:00Z'),
      accessUntil: DATA_ACESSO_PERMANENTE,
      notes: 'Acesso permanente gratuito concedido pelo admin',
    },
    {
      uid: 'u5',
      email: 'eva@ex.com',
      status: 'expired',
      planId: 'trial',
      gatewayProvider: 'none',
      trialEndsAt: new Date('2026-12-15T00:00:00Z'),
      accessUntil: new Date('2026-12-15T00:00:00Z'), // Expirado há 5d
    },
  ];

  const progressos = [
    {
      uid: 'u1',
      data: lerProgresso({
        concursoAtivoId: 'pmma-soldado',
        xpTotal: 1200,
        totalResolvidas: 100,
        totalAcertos: 82,
        resumoDiario: { '2026-12-19': { q: 20, a: 16, t: 900 } },
      }),
    },
    {
      uid: 'u2',
      data: lerProgresso({
        concursoAtivoId: 'pmsp-soldado',
        xpTotal: 450,
        totalResolvidas: 40,
        totalAcertos: 28,
        resumoDiario: { '2026-12-10': { q: 10, a: 7, t: 500 } }, // 10 dias sem estudar
      }),
    },
  ];

  return construirRegistrosAlunosAdmin({
    perfis,
    assinaturas,
    progressos,
    concursosMeta: CONCURSOS_META,
    notasInternas: new Map([['u4', '=SUM(A1:A10) cortesia especial']]),
    agora: AGORA,
  });
}

function registroDe(assinatura: Partial<AssinaturaRegistro>) {
  const base = {
    uid: 'x', email: 'x@ex.com', status: 'active', planId: 'mensal', gatewayProvider: 'stripe',
    gatewayCustomerId: 'cus_1', gatewaySubscriptionId: 'sub_1',
    trialEndsAt: new Date('2026-11-01T00:00:00Z'), accessUntil: new Date('2027-01-10T12:00:00Z'),
  } as const;
  return construirRegistrosAlunosAdmin({
    perfis: [{ uid: 'x', email: 'x@ex.com', displayName: 'X', concursoAtivoId: 'pmma-soldado', role: 'ALUNO' }],
    assinaturas: [{ ...base, ...assinatura }],
    progressos: [],
    concursosMeta: CONCURSOS_META,
    agora: AGORA,
  });
}

describe('adminAnalytics', () => {
  it('separa nota interna de último evento de cobrança', () => {
    const u4 = montarBase().find((r) => r.uid === 'u4')!;
    assert.match(u4.notas, /cortesia especial/);
    assert.match(u4.ultimoEvento, /concedido pelo admin/);
  });

  it('filas de cobrança: pedido de reembolso, cartão recusado, contestação e renovação cancelada', () => {
    const filas = (a: Partial<AssinaturaRegistro>) => {
      const alertas = classificarAlertasAdmin(registroDe(a), AGORA);
      return Object.entries(alertas).filter(([, l]) => l.length > 0).map(([id]) => id);
    };
    assert.deepEqual(filas({}), []);
    assert.deepEqual(filas({ refundRequestedAt: new Date('2026-12-19T00:00:00Z'), refundRequestReason: 'desisti' }), ['reembolso_pedido']);
    assert.deepEqual(filas({ status: 'past_due' }), ['cobranca_problema']);
    assert.deepEqual(filas({ cancelAtPeriodEnd: true }), ['renovacao_cancelada']);
    assert.deepEqual(filas({ notes: 'ATENÇÃO: o reembolso de R$ 39,90 falhou no banco.' }), ['cobranca_problema']);
  });

  it('cartão recusado dentro da folga conta como atraso, não como bloqueado, e renovação desligada não é automática', () => {
    const atrasado = registroDe({ status: 'past_due', accessUntil: new Date('2026-12-22T12:00:00Z') });
    const m = calcularMetricasPainelAdmin(atrasado, AGORA);
    assert.equal(m.emAtraso, 1);
    assert.equal(m.bloqueados, 0);
    const vencido = registroDe({ status: 'past_due', accessUntil: new Date('2026-12-19T12:00:00Z') });
    assert.equal(calcularMetricasPainelAdmin(vencido, AGORA).bloqueados, 1);
    assert.equal(registroDe({})[0].temRenovacaoAutomatica, true);
    const [desligado] = registroDe({ cancelAtPeriodEnd: true });
    assert.equal(desligado.temRenovacaoAutomatica, false);
    assert.equal(desligado.renovacaoDesligada, true);
  });

  it('gráfico mensal usa a receita da Stripe quando ela está disponível', () => {
    const registros = registroDe({ lastPaymentAt: new Date('2026-12-05T12:00:00Z') });
    const estimada = construirSerieMensalAdmin(registros, [], AGORA);
    assert.equal(estimada.at(-1)!.receitaEstimadaReais, 39.9);
    const real = construirSerieMensalAdmin(registros, [], AGORA, 6, new Map([['2026-12', 120.5]]));
    assert.equal(real.at(-1)!.receitaEstimadaReais, 120.5);
    assert.equal(real[0].receitaEstimadaReais, 0);
  });

  it('cruza perfis, assinaturas, progresso e calcula MRR excluindo permanentes e trials', () => {
    const registros = montarBase();
    assert.equal(registros.length, 5);

    const metricas = calcularMetricasPainelAdmin(registros, AGORA);
    assert.equal(metricas.totalAlunos, 5);
    assert.equal(metricas.ativosPagos, 2);
    assert.equal(metricas.emTeste, 1);
    assert.equal(metricas.permanentes, 1);
    assert.equal(metricas.bloqueados, 1);
    // Anual (19.90) + Mensal (39.90) = 59.80
    assert.equal(metricas.mrrEstimadoReais, 59.8);
    assert.equal(metricas.arrEstimadoReais, 717.6);
    // Conversão = 2 pagos / (2 pagos + 1 bloqueado) = 66.7%
    assert.equal(metricas.taxaConversaoPercent, 66.7);
    assert.equal(metricas.totalQuestoesResolvidas, 140);
    assert.equal(metricas.alunosComEstudo, 2);
  });

  it('classifica corretamente as filas de alerta operacional', () => {
    const registros = montarBase();
    const alertas = classificarAlertasAdmin(registros, AGORA);

    assert.deepEqual(alertas.trial_vencendo.map((r) => r.uid), ['u3']);
    assert.deepEqual(alertas.pix_vencendo.map((r) => r.uid), ['u2']);
    assert.deepEqual(alertas.inativos.map((r) => r.uid), ['u2']);
    assert.deepEqual(alertas.expirados_recentes.map((r) => r.uid), ['u5']);
  });

  it('filtra por carreira, regiao, inatividade e ordena por questoes', () => {
    const registros = montarBase();

    const nordeste = filtrarRegistrosAdmin(registros, {
      busca: '',
      status: 'todos',
      carreiraId: 'todas',
      regiao: 'Nordeste',
      inatividade: 'todos',
    });
    assert.deepEqual(nordeste.map((r) => r.uid).sort(), ['u1', 'u4']);

    const inativos7_14 = filtrarRegistrosAdmin(registros, {
      busca: '',
      status: 'todos',
      carreiraId: 'todas',
      regiao: 'todas',
      inatividade: '7_14d',
    });
    assert.deepEqual(inativos7_14.map((r) => r.uid), ['u2']);

    const ordenados = ordenarRegistrosAdmin(registros, 'questoes', 'desc');
    assert.equal(ordenados[0].uid, 'u1');
    assert.equal(ordenados[1].uid, 'u2');
  });

  it('neutraliza injecao de formula no CSV exportado e inclui BOM UTF-8', () => {
    assert.equal(sanitizarCelulaCSV('=SUM(A1:A2)'), "'=SUM(A1:A2)");
    assert.equal(sanitizarCelulaCSV('+cmd'), "'+cmd");
    assert.equal(sanitizarCelulaCSV('-1+1'), "'-1+1");
    assert.equal(sanitizarCelulaCSV('@hack'), "'@hack");
    assert.equal(sanitizarCelulaCSV('Texto; normal'), '"Texto; normal"');

    const registros = montarBase();
    const csv = gerarCsvAssinantes(registros);
    assert.ok(csv.startsWith('\uFEFF'));
    assert.ok(csv.includes("'=SUM(A1:A10) cortesia especial"));
  });

  it('gera serie de 14 dias e valida dias/datas/notas', () => {
    const registros = montarBase();
    const u1 = registros.find((r) => r.uid === 'u1')!;
    const serie = construirSerieAtividade14Dias(u1.progresso, AGORA);
    assert.equal(serie.length, 14);
    assert.equal(serie.find((s) => s.data === '2026-12-19')?.questoes, 20);

    assert.equal(validarDiasExtensao('15'), 15);
    assert.equal(validarDiasExtensao('0'), null);
    assert.equal(validarDiasExtensao('9999'), null);
    assert.equal(validarDiasExtensao('7.5'), null);

    assert.ok(validarDataCustomizadaAcesso('2027-06-30', AGORA));
    assert.equal(validarDataCustomizadaAcesso('2020-01-01', AGORA), null);
    assert.equal(validarDataCustomizadaAcesso('2150-01-01', AGORA), null);

    assert.equal(sanitizarNotaAdmin('  teste\x00ok  '), 'testeok');
    assert.equal(sanitizarNotaAdmin('a'.repeat(500)).length, 300);
  });
});

describe('cortesias manuais do admin', () => {
  it('plano liberado manualmente não entra em MRR, pagantes nem receita mensal', async () => {
    const { construirSerieMensalAdmin } = await import('./adminAnalytics');
    const agora = new Date('2026-12-20T12:00:00Z');
    const ate = new Date('2027-01-19T12:00:00Z');
    const assinaturas: AssinaturaRegistro[] = [
      { uid: 'pago', email: 'pago@ex.com', status: 'active', planId: 'mensal', gatewayProvider: 'stripe',
        trialEndsAt: agora, accessUntil: ate, lastPaymentAt: new Date('2026-12-19T12:00:00Z') },
      { uid: 'cortesia', email: 'cortesia@ex.com', status: 'active', planId: 'anual', gatewayProvider: 'manual_admin',
        trialEndsAt: agora, accessUntil: ate, lastPaymentAt: new Date('2026-12-19T12:00:00Z') },
    ];
    const perfis: PerfilAdminRegistro[] = assinaturas.map(a => ({ uid: a.uid, email: a.email, displayName: a.uid, concursoAtivoId: 'pf-agente', role: 'ALUNO' as const }));
    const registros = construirRegistrosAlunosAdmin({ perfis, assinaturas, progressos: [], concursosMeta: [], agora });
    const metricas = calcularMetricasPainelAdmin(registros, agora);
    assert.equal(metricas.ativosPagos, 1);
    assert.equal(metricas.cortesiasAtivas, 1);
    assert.equal(metricas.bloqueados, 0);
    assert.equal(metricas.mrrEstimadoReais, 39.9);
    const dezembro = construirSerieMensalAdmin(registros, [], agora).at(-1)!;
    assert.equal(dezembro.ativacoesRenovacoes, 2);
    assert.equal(dezembro.receitaEstimadaReais, 39.9);
    assert.equal(filtrarRegistrosAdmin(registros, { busca: '', status: 'ativo', carreiraId: 'todas' } as never).length, 2);
  });
});
