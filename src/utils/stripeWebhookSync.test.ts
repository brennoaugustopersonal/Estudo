import test from 'node:test';
import assert from 'node:assert/strict';
import {
  extrairAtualizacaoAssinaturaStripe,
  resolverUrlBaseAppSeguro,
  devePreservarAssinaturaManualPermanente,
  avaliarAplicacaoWebhook,
} from './stripeWebhookSync.ts';

test('checkout.session.completed pago gera ativacao com duracao correta', () => {
  const agora = new Date('2026-06-01T12:00:00.000Z');
  const res = extrairAtualizacaoAssinaturaStripe(
    {
      id: 'evt_1',
      type: 'checkout.session.completed',
      data: {
        object: {
          payment_status: 'paid',
          customer: 'cus_123',
          subscription: 'sub_123',
          customer_email: 'aluno@teste.com',
          metadata: { uid: 'uid_abc', planId: 'anual', duracaoDias: '365' },
        },
      },
    },
    agora
  );

  assert.ok(res);
  assert.equal(res.uid, 'uid_abc');
  assert.equal(res.email, 'aluno@teste.com');
  assert.equal(res.status, 'active');
  assert.equal(res.planId, 'anual');
  assert.equal(res.gatewayCustomerId, 'cus_123');
  assert.equal(res.gatewaySubscriptionId, 'sub_123');
  assert.equal(res.accessUntilIso, '2027-06-01T12:00:00.000Z');
});

test('checkout.session.completed ainda nao pago (Pix pendente) nao libera acesso', () => {
  const res = extrairAtualizacaoAssinaturaStripe({
    id: 'evt_2',
    type: 'checkout.session.completed',
    data: {
      object: {
        payment_status: 'unpaid',
        metadata: { uid: 'uid_abc', planId: 'mensal' },
      },
    },
  });
  assert.equal(res, null);
});

test('checkout.session.async_payment_succeeded libera Pix pago', () => {
  const agora = new Date('2026-06-01T12:00:00.000Z');
  const res = extrairAtualizacaoAssinaturaStripe(
    {
      id: 'evt_3',
      type: 'checkout.session.async_payment_succeeded',
      data: {
        object: {
          payment_status: 'paid',
          client_reference_id: 'uid_pix',
          metadata: { planId: 'trimestral' },
        },
      },
    },
    agora
  );
  assert.ok(res);
  assert.equal(res.uid, 'uid_pix');
  assert.equal(res.status, 'active');
  assert.equal(res.planId, 'trimestral');
});

test('invoice.payment_succeeded usa period.end da fatura para renovar accessUntil', () => {
  const periodEndSec = Math.floor(new Date('2026-07-01T00:00:00.000Z').getTime() / 1000);
  const res = extrairAtualizacaoAssinaturaStripe({
    id: 'evt_4',
    type: 'invoice.payment_succeeded',
    data: {
      object: {
        customer: 'cus_123',
        subscription: 'sub_123',
        customer_email: 'aluno@teste.com',
        subscription_details: { metadata: { uid: 'uid_abc', planId: 'mensal' } },
        lines: { data: [{ period: { end: periodEndSec } }] },
      },
    },
  });

  assert.ok(res);
  assert.equal(res.status, 'active');
  assert.equal(res.accessUntilIso, '2026-07-01T00:00:00.000Z');
});

test('customer.subscription.deleted marca assinatura como canceled', () => {
  const res = extrairAtualizacaoAssinaturaStripe({
    id: 'evt_5',
    type: 'customer.subscription.deleted',
    data: {
      object: {
        id: 'sub_123',
        customer: 'cus_123',
        metadata: { uid: 'uid_abc' },
      },
    },
  });

  assert.ok(res);
  assert.equal(res.status, 'canceled');
  assert.equal(res.gatewaySubscriptionId, 'sub_123');
});

test('devePreservarAssinaturaManualPermanente protege cortesia vitalicia e manual_admin 2099', () => {
  assert.equal(
    devePreservarAssinaturaManualPermanente({
      status: { stringValue: 'active' },
      planId: { stringValue: 'vitalicio' },
    }),
    true
  );
  assert.equal(
    devePreservarAssinaturaManualPermanente({
      status: { stringValue: 'active' },
      planId: { stringValue: 'anual' },
      gatewayProvider: { stringValue: 'manual_admin' },
      accessUntil: { timestampValue: '2099-12-31T23:59:59.000Z' },
    }),
    true
  );
  assert.equal(
    devePreservarAssinaturaManualPermanente({
      status: { stringValue: 'active' },
      planId: { stringValue: 'mensal' },
      gatewayProvider: { stringValue: 'stripe' },
    }),
    false
  );
});

test('resolverUrlBaseAppSeguro bloqueia open redirect para origem externa', () => {
  assert.equal(
    resolverUrlBaseAppSeguro('https://evil.example', 'app.metaconcursos.com.br', ''),
    'http://localhost:3000'
  );
  assert.equal(
    resolverUrlBaseAppSeguro('https://app.metaconcursos.com.br', 'app.metaconcursos.com.br', ''),
    'https://app.metaconcursos.com.br'
  );
  assert.equal(
    resolverUrlBaseAppSeguro('https://evil.example', 'app.metaconcursos.com.br', 'https://metaconcursos.com.br/'),
    'https://metaconcursos.com.br'
  );
  assert.equal(
    resolverUrlBaseAppSeguro('http://localhost:3002', 'localhost:3002', ''),
    'http://localhost:3002'
  );
});

test('falha em cartao antigo nao bloqueia acesso ativo pago via Pix', () => {
  const agora = new Date('2026-06-10T12:00:00.000Z');
  const falhaCartaoAntigo = extrairAtualizacaoAssinaturaStripe(
    {
      id: 'evt_fail_old_card',
      type: 'invoice.payment_failed',
      created: Math.floor(agora.getTime() / 1000),
      data: {
        object: {
          subscription: 'sub_old_card',
          customer: 'cus_123',
          subscription_details: { metadata: { uid: 'uid_abc' } },
        },
      },
    },
    agora
  );
  assert.ok(falhaCartaoAntigo);

  const decisao = avaliarAplicacaoWebhook(
    falhaCartaoAntigo,
    {
      status: { stringValue: 'active' },
      gatewayProvider: { stringValue: 'stripe' },
      gatewaySubscriptionId: { stringValue: '' },
      accessUntil: { timestampValue: '2026-07-10T12:00:00.000Z' },
    },
    agora
  );
  assert.equal(decisao.aplicar, false);
  assert.equal(decisao.reason, 'stale_different_subscription');
});

test('falha atrasada de fatura nao desfaz renovacao ja paga', () => {
  const agora = new Date('2026-06-10T12:05:00.000Z');
  const falhaAnterior = extrairAtualizacaoAssinaturaStripe(
    {
      id: 'evt_fail_late',
      type: 'invoice.payment_failed',
      created: Math.floor(new Date('2026-06-10T12:00:00.000Z').getTime() / 1000),
      data: {
        object: {
          subscription: 'sub_123',
          customer: 'cus_123',
          subscription_details: { metadata: { uid: 'uid_abc' } },
        },
      },
    },
    agora
  );
  assert.ok(falhaAnterior);

  const decisao = avaliarAplicacaoWebhook(
    falhaAnterior,
    {
      status: { stringValue: 'active' },
      gatewayProvider: { stringValue: 'stripe' },
      gatewaySubscriptionId: { stringValue: 'sub_123' },
      accessUntil: { timestampValue: '2026-07-10T12:00:00.000Z' },
      lastPaymentAt: { timestampValue: '2026-06-10T12:03:00.000Z' },
    },
    agora
  );
  assert.equal(decisao.aplicar, false);
  assert.equal(decisao.reason, 'stale_failure_after_payment');
});

test('checkout.session.completed de assinatura preserva accessUntil real ja gravado pela fatura', () => {
  const agora = new Date('2026-06-10T12:00:00.000Z');
  const checkoutSub = extrairAtualizacaoAssinaturaStripe(
    {
      id: 'evt_chk_sub',
      type: 'checkout.session.completed',
      created: Math.floor(agora.getTime() / 1000),
      data: {
        object: {
          mode: 'subscription',
          payment_status: 'paid',
          customer: 'cus_123',
          subscription: 'sub_123',
          metadata: { uid: 'uid_abc', planId: 'mensal' },
        },
      },
    },
    agora
  );
  assert.ok(checkoutSub);
  assert.equal(checkoutSub.accessUntilEstimado, true);

  const decisao = avaliarAplicacaoWebhook(
    checkoutSub,
    {
      status: { stringValue: 'active' },
      gatewayProvider: { stringValue: 'stripe' },
      gatewaySubscriptionId: { stringValue: 'sub_123' },
      accessUntil: { timestampValue: '2026-07-11T00:00:00.000Z' },
    },
    agora
  );
  assert.equal(decisao.aplicar, true);
  assert.equal(decisao.preservarAccessUntilExistente, true);
});

test('confirmacao antiga nao retrocede lastPaymentAt mais recente', () => {
  const agora = new Date('2026-06-10T12:10:00.000Z');
  const confirmacaoAntiga = extrairAtualizacaoAssinaturaStripe(
    {
      id: 'evt_old_chk',
      type: 'checkout.session.completed',
      created: Math.floor(new Date('2026-06-10T12:00:00.000Z').getTime() / 1000),
      data: {
        object: {
          mode: 'subscription',
          payment_status: 'paid',
          customer: 'cus_123',
          subscription: 'sub_123',
          metadata: { uid: 'uid_abc', planId: 'mensal' },
        },
      },
    },
    agora
  );
  assert.ok(confirmacaoAntiga);

  const decisao = avaliarAplicacaoWebhook(
    confirmacaoAntiga,
    {
      status: { stringValue: 'active' },
      gatewayProvider: { stringValue: 'stripe' },
      gatewaySubscriptionId: { stringValue: 'sub_123' },
      accessUntil: { timestampValue: '2026-07-11T00:00:00.000Z' },
      lastPaymentAt: { timestampValue: '2026-06-10T12:05:00.000Z' },
    },
    agora
  );
  assert.equal(decisao.aplicar, true);
  assert.equal(decisao.preservarLastPaymentAtExistente, true);

  const decisaoAposManualTemporaria = avaliarAplicacaoWebhook(
    confirmacaoAntiga,
    {
      status: { stringValue: 'active' },
      gatewayProvider: { stringValue: 'manual_admin' },
      accessUntil: { timestampValue: '2026-07-11T00:00:00.000Z' },
      lastPaymentAt: { timestampValue: '2026-06-10T12:05:00.000Z' },
    },
    agora
  );
  assert.equal(decisaoAposManualTemporaria.aplicar, true);
  assert.equal(decisaoAposManualTemporaria.preservarLastPaymentAtExistente, false);
});

test('renovacao antecipada por Pix soma dias restantes ja pagos ao novo ciclo', () => {
  const agora = new Date('2026-06-10T12:00:00.000Z');
  const renovacaoPix = extrairAtualizacaoAssinaturaStripe(
    {
      id: 'evt_pix_early',
      type: 'checkout.session.completed',
      created: Math.floor(agora.getTime() / 1000),
      data: {
        object: {
          mode: 'payment',
          payment_status: 'paid',
          customer: 'cus_pix',
          metadata: { uid: 'uid_pix', planId: 'mensal', duracaoDias: '30' },
        },
      },
    },
    agora
  );
  assert.ok(renovacaoPix);
  assert.equal(renovacaoPix.duracaoDiasAvulso, 30);

  const decisao = avaliarAplicacaoWebhook(
    renovacaoPix,
    {
      status: { stringValue: 'active' },
      planId: { stringValue: 'mensal' },
      gatewayProvider: { stringValue: 'stripe' },
      accessUntil: { timestampValue: '2026-06-13T12:00:00.000Z' },
    },
    agora
  );
  assert.equal(decisao.aplicar, true);
  assert.equal(decisao.accessUntilCalculadoIso, '2026-07-13T12:00:00.000Z');
});

test('checkout de cartao incompleto nao bloqueia teste gratis ativo', () => {
  const agora = new Date('2026-06-10T12:00:00.000Z');
  const subIncompleta = extrairAtualizacaoAssinaturaStripe(
    {
      id: 'evt_sub_inc',
      type: 'customer.subscription.created',
      created: Math.floor(agora.getTime() / 1000),
      data: {
        object: {
          id: 'sub_incompleta',
          status: 'incomplete',
          customer: 'cus_trial',
          metadata: { uid: 'uid_trial', planId: 'mensal' },
        },
      },
    },
    agora
  );
  assert.ok(subIncompleta);
  assert.equal(subIncompleta.status, 'past_due');

  const decisao = avaliarAplicacaoWebhook(
    subIncompleta,
    {
      status: { stringValue: 'trial' },
      planId: { stringValue: 'trial' },
      gatewayProvider: { stringValue: 'none' },
      trialEndsAt: { timestampValue: '2026-06-13T12:00:00.000Z' },
    },
    agora
  );
  assert.equal(decisao.aplicar, false);
  assert.equal(decisao.reason, 'preserved_active_trial');
});

test('confirmacao atrasada nao reativa assinatura ja cancelada posteriormente', () => {
  const agora = new Date('2026-06-10T12:10:00.000Z');
  const ativacaoAtrasada = extrairAtualizacaoAssinaturaStripe(
    {
      id: 'evt_pay_old',
      type: 'invoice.payment_succeeded',
      created: Math.floor(new Date('2026-06-10T12:00:00.000Z').getTime() / 1000),
      data: {
        object: {
          subscription: 'sub_cancelada',
          customer: 'cus_123',
          subscription_details: { metadata: { uid: 'uid_abc', planId: 'mensal' } },
          lines: { data: [{ period: { end: Math.floor(new Date('2026-07-10T12:00:00.000Z').getTime() / 1000) } }] },
        },
      },
    },
    agora
  );
  assert.ok(ativacaoAtrasada);

  const decisao = avaliarAplicacaoWebhook(
    ativacaoAtrasada,
    {
      status: { stringValue: 'canceled' },
      gatewayProvider: { stringValue: 'stripe' },
      gatewaySubscriptionId: { stringValue: 'sub_cancelada' },
      lastStripeEventAt: { timestampValue: '2026-06-10T12:05:00.000Z' },
    },
    agora
  );
  assert.equal(decisao.aplicar, false);
  assert.equal(decisao.reason, 'stale_activation_after_cancel');
});
