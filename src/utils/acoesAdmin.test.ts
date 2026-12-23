import test from 'node:test';
import assert from 'node:assert/strict';
import { definirNivelIA, montarCamposAcaoAdmin, type EntradaExecucaoAcaoAdminRest } from './stripeWebhookSync.ts';
import { validarPedidoReembolsoAdmin, validarRequisicaoAcaoAdmin } from './adminPrivileges.ts';

const AGORA = new Date('2026-12-20T12:00:00.000Z');
const DIA = 86400000;
const em = (dias: number) => new Date(AGORA.getTime() + dias * DIA).toISOString();

type Conta = { status: string; plano?: string; provedor?: string; sub?: string; fim: number };
function aplicar(acao: EntradaExecucaoAcaoAdminRest['acao'], conta: Conta, extra: Partial<EntradaExecucaoAcaoAdminRest> = {}) {
  const r = montarCamposAcaoAdmin(
    { auditLogId: 'aud_1', adminEmail: 'a@b.com', acao, targetUid: 'u', targetEmail: 'u@b.com', resumo: 'x', detalhes: {}, ...extra },
    {
      status: { stringValue: conta.status }, planId: { stringValue: conta.plano ?? 'mensal' },
      gatewayProvider: { stringValue: conta.provedor ?? 'stripe' }, gatewaySubscriptionId: { stringValue: conta.sub ?? '' },
      accessUntil: { timestampValue: em(conta.fim) },
    },
    AGORA
  );
  if ('recusa' in r) return { recusa: r.recusa };
  return Object.fromEntries(Object.entries(r.campos).map(([k, v]) => [k, v.stringValue ?? v.timestampValue ?? v.booleanValue]));
}

test('estender soma ao prazo vigente; vencido conta de hoje e vira cortesia', () => {
  const ativo = aplicar('EXTEND_DAYS', { status: 'active', fim: 5 }, { dias: 10 });
  assert.equal(ativo.accessUntil, em(15));
  assert.equal(ativo.gatewayProvider, undefined, 'quem paga continua como pagante');
  const vencido = aplicar('EXTEND_DAYS', { status: 'expired', fim: -40 }, { dias: 10 });
  assert.equal(vencido.accessUntil, em(10));
  assert.equal(vencido.gatewayProvider, 'manual_admin');
  assert.equal(aplicar('EXTEND_DAYS', { status: 'trialing', plano: 'trial', provedor: 'none', fim: 1 }, { dias: 3 }).status, 'trialing');
  assert.equal(aplicar('EXTEND_DAYS', { status: 'past_due', sub: 'sub_1', fim: 1 }, { dias: 3 }).status, 'past_due');
});

test('liberar plano nunca encurta o prazo nem registra pagamento, e não mexe em quem tem cartão ativo', () => {
  assert.equal(aplicar('GRANT_PLAN', { status: 'active', plano: 'anual', fim: 200 }, { planId: 'mensal' }).accessUntil, em(200));
  const novo = aplicar('GRANT_PLAN', { status: 'expired', fim: -3 }, { planId: 'anual' });
  assert.equal(novo.accessUntil, em(365));
  assert.equal(novo.lastPaymentAt, undefined);
  assert.deepEqual(aplicar('GRANT_PLAN', { status: 'active', sub: 'sub_1', fim: 20 }, { planId: 'anual' }), { recusa: 'has_active_recurrence' });
});

test('cancelar recorrência preserva o período pago; em atraso encerra na hora', () => {
  const pago = aplicar('CANCEL_STRIPE', { status: 'active', sub: 'sub_1', fim: 20 }, { recorrenciasCanceladas: 1 });
  assert.equal(pago.status, undefined);
  assert.equal(pago.accessUntil, undefined);
  assert.match(String(pago.notes), /acesso mantido até/);
  const atraso = aplicar('CANCEL_STRIPE', { status: 'past_due', sub: 'sub_1', fim: 2 }, { recorrenciasCanceladas: 1 });
  assert.equal(atraso.status, 'canceled');
  assert.equal(atraso.accessUntil, em(0));
});

test('pedido de reembolso do admin exige aluno, pagamento, motivo e valor válidos', () => {
  const ok = { uid: 'aluno_1', cobrancaId: 'ch_1', motivo: 'desistência' };
  assert.equal(validarPedidoReembolsoAdmin(ok).ok, true);
  for (const ruim of [
    null, {}, { ...ok, uid: '../x' }, { ...ok, cobrancaId: 'pi_1' }, { ...ok, motivo: ' a ' },
    { ...ok, valorCentavos: 0 }, { ...ok, valorCentavos: -5 }, { ...ok, valorCentavos: 1.5 }, { ...ok, valorCentavos: 'abc' },
  ]) {
    assert.equal(validarPedidoReembolsoAdmin(ruim).ok, false, JSON.stringify(ruim));
  }
  assert.equal(
    validarRequisicaoAcaoAdmin({ acao: 'REFUND', targetUid: 'aluno_1', targetEmail: 'a@b.com' }, AGORA).ok, false,
    'reembolso só pela rota própria, que fala com a Stripe');
});

test('IA: quem pagou usa a cota paga, o teste usa a do teste e acesso vencido não usa', () => {
  const nivel = (status: string, plano: string, dias: number) =>
    definirNivelIA(
      { status: { stringValue: status }, planId: { stringValue: plano }, accessUntil: { timestampValue: em(dias) }, trialEndsAt: { timestampValue: em(plano === 'trial' ? dias : -30) } },
      AGORA
    );
  assert.equal(nivel('active', 'mensal', 5), 'paid');
  assert.equal(nivel('past_due', 'mensal', 1), 'paid');
  assert.equal(nivel('trialing', 'trial', 2), 'trial');
  assert.equal(nivel('trialing', 'trial', -1), 'sem_acesso');
  assert.equal(nivel('active', 'mensal', -1), 'sem_acesso');
  assert.equal(nivel('canceled', 'anual', 0), 'sem_acesso');
  assert.equal(definirNivelIA(undefined, AGORA), 'trial');
});
