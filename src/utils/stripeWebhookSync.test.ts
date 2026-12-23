import test from 'node:test';
import { calcularStatusAcesso, statusAposProrrogacao } from './subscription';
import assert from 'node:assert/strict';
import {
  extrairAtualizacaoAssinaturaStripe,
  gravarAssinatura,
  resolverUrlBaseAppSeguro,
  devePreservarAssinaturaManualPermanente,
  avaliarAplicacaoWebhook,
} from './stripeWebhookSync.ts';

test('renovação Pix que falhou não interrompe os dias já pagos', () => {
  const agora = new Date('2026-12-20T12:00:00Z');
  const vencimento = '2026-12-28T12:00:00Z';
  const falha = extrairAtualizacaoAssinaturaStripe({
    type: 'checkout.session.async_payment_failed',
    data: { object: { mode: 'payment', metadata: { uid: 'aluno' } } },
  }, agora);
  assert.ok(falha);
  const anterior = { status: { stringValue: 'active' }, accessUntil: { timestampValue: vencimento } };
  assert.equal(avaliarAplicacaoWebhook(falha, anterior, agora).aplicar, false);
  const registro = { status: 'active' as const, accessUntil: vencimento };
  assert.equal(calcularStatusAcesso(registro, agora).temAcesso, true);
  assert.equal(calcularStatusAcesso(registro, new Date(vencimento)).temAcesso, false);
});

test('uma notificação antiga não encurta uma renovação mais recente', () => {
  const decisao = avaliarAplicacaoWebhook({
    tipo: 'pagamento', status: 'active', notes: 'Fatura', accessUntilIso: '2026-12-21T00:00:00Z',
    eventCreatedIso: '2026-12-19T00:00:00Z',
  }, {
    status: { stringValue: 'active' }, accessUntil: { timestampValue: '2027-01-28T00:00:00Z' },
  }, new Date('2026-12-20T12:00:00Z'));
  assert.equal(decisao.preservarAccessUntilExistente, true);
});

test('prorrogação manual mantém a categoria do plano, inclusive depois de expirar', () => {
  assert.equal(statusAposProrrogacao('trial'), 'trialing');
  assert.equal(statusAposProrrogacao('mensal'), 'active');
  assert.equal(statusAposProrrogacao('anual'), 'active');
});

test('Pix: dois eventos e reenvio concorrente gravam um único período por sessão', async (t) => {
  const objeto = {
    id: 'cs_test_unica', mode: 'payment', payment_status: 'paid',
    metadata: { uid: 'aluno', planId: 'mensal' },
  };
  const checkout = (type: string, id: string) => extrairAtualizacaoAssinaturaStripe({
    type, id, data: { object: objeto },
  })!;
  const pago = checkout('checkout.session.completed', 'evt_1');
  const repetido = checkout('checkout.session.async_payment_succeeded', 'evt_2');
  assert.equal(pago.comprovanteId, repetido.comprovanteId);
  const recibos = new Set<string>();
  let gravacoes = 0;
  let fim = '2090-02-01T00:00:00.000Z';
  const config = { projectId: 'teste', databaseId: 'teste' };
  t.mock.method(globalThis, 'fetch', async (url: string, init: RequestInit) => {
    if (url.endsWith('/subscriptions/aluno')) {
      return Response.json({ updateTime: String(gravacoes), fields: {
        status: { stringValue: 'active' }, planId: { stringValue: 'mensal' },
        accessUntil: { timestampValue: fim },
      } });
    }
    if (url.includes('/stripeReceipts/')) {
      return new Response(null, { status: recibos.has(url.split('/').pop()!) ? 200 : 404 });
    }
    assert.ok(url.endsWith(':commit'));
    const { writes } = JSON.parse(String(init.body));
    const [recibo, assinatura] = writes;
    const chave = recibo.update.name.split('/').pop();
    assert.deepEqual(recibo.currentDocument, { exists: false });
    assert.deepEqual(Object.keys(recibo.update.fields), ['receivedAt']);
    if (recibos.has(chave) || assinatura.currentDocument.updateTime !== String(gravacoes)) {
      return new Response(null, { status: 409 });
    }
    recibos.add(chave);
    gravacoes++;
    fim = assinatura.update.fields.accessUntil.timestampValue;
    return Response.json({});
  });
  const enviar = (evento: typeof pago) => gravarAssinatura(evento, config, 'simulado');
  const resultados = await Promise.all([enviar(pago), enviar(repetido), enviar(pago)]);
  assert.equal(resultados.filter(r => r.synced).length, 1);
  assert.equal((await enviar(pago)).reason, 'duplicate');
  assert.equal(fim, '2090-03-03T00:00:00.000Z');
  objeto.id = 'cs_test_segunda';
  assert.ok((await enviar(checkout('checkout.session.completed', 'evt_3'))).synced);
  assert.equal(gravacoes, 2);
  assert.equal(fim, '2090-04-02T00:00:00.000Z');
});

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
      updatedAt: { timestampValue: '2026-06-10T12:05:00.000Z' },
    },
    agora
  );
  assert.equal(decisao.aplicar, false);
  assert.equal(decisao.reason, 'stale_activation_after_cancel');
});

// ---- Troca de plano pelo Portal Stripe (catálogo com lookup_key) ----
import { montarCatalogoPlanosStripe, extrairPlanoDePrecoStripe } from './stripeWebhookSync.ts';

const catalogoTeste = montarCatalogoPlanosStripe([
  { id: 'price_mensal1', active: true, lookup_key: 'metaconcursos_mensal', product: 'prod_m' },
  { id: 'price_trim1', active: true, lookup_key: 'metaconcursos_trimestral', product: 'prod_t' },
  { id: 'price_anual1', active: true, lookup_key: 'metaconcursos_anual', product: 'prod_a' },
  { id: 'price_outro', active: true, lookup_key: 'outro_app', product: 'prod_x' },
  { id: 'price_inativo', active: false, lookup_key: 'metaconcursos_anual', product: 'prod_a' },
]);

test('catálogo Stripe mapeia preço e produto para o plano e ignora preços inativos ou de outro app', () => {
  assert.equal(catalogoTeste.precoPorPlano.anual, 'price_anual1');
  assert.equal(catalogoTeste.planoPorPreco.price_trim1, 'trimestral');
  assert.equal(catalogoTeste.planoPorProduto.prod_m, 'mensal');
  assert.equal(catalogoTeste.planoPorPreco.price_outro, undefined);
  assert.equal(catalogoTeste.planoPorPreco.price_inativo, undefined);
  assert.deepEqual(montarCatalogoPlanosStripe(null).precoPorPlano, {});
});

test('plano do preço vem de lookup_key, catálogo ou recorrência, nessa ordem', () => {
  assert.equal(extrairPlanoDePrecoStripe({ id: 'price_z', lookup_key: 'metaconcursos_anual' }), 'anual');
  assert.equal(extrairPlanoDePrecoStripe('price_trim1', undefined, catalogoTeste), 'trimestral');
  assert.equal(extrairPlanoDePrecoStripe('price_desconhecido', 'prod_a', catalogoTeste), 'anual');
  assert.equal(extrairPlanoDePrecoStripe({ id: 'price_y', recurring: { interval: 'month', interval_count: 3 } }), 'trimestral');
  assert.equal(extrairPlanoDePrecoStripe({ id: 'price_y', recurring: { interval: 'week', interval_count: 1 } }), undefined);
});

test('troca de plano no Portal: subscription.updated usa o preço novo e sinaliza metadata desatualizada', () => {
  const fim = Math.floor(Date.parse('2027-12-21T00:00:00Z') / 1000);
  const res = extrairAtualizacaoAssinaturaStripe({
    id: 'evt_upgrade',
    type: 'customer.subscription.updated',
    created: Math.floor(Date.parse('2026-12-21T10:00:00Z') / 1000),
    data: {
      object: {
        id: 'sub_troca',
        customer: 'cus_troca',
        status: 'active',
        metadata: { uid: 'uid_troca', email: 'aluno@teste.com', planId: 'mensal' },
        items: { data: [{ current_period_start: fim - 365 * 86400, current_period_end: fim, price: { id: 'price_anual1', lookup_key: 'metaconcursos_anual', recurring: { interval: 'year', interval_count: 1 } } }] },
      },
    },
  }, new Date('2026-12-21T10:00:00Z'), catalogoTeste);
  assert.ok(res);
  assert.equal(res.planId, 'anual');
  assert.equal(res.planoMetadataDesatualizado, true);
  // A troca só estende o acesso quando a fatura é paga; o aviso sozinho dá 3 dias de folga.
  assert.equal(res.accessUntilIso, '2026-12-24T00:00:00.000Z');
});

test('subscription.updated sem troca não pede para alinhar metadata', () => {
  const res = extrairAtualizacaoAssinaturaStripe({
    id: 'evt_sem_troca',
    type: 'customer.subscription.updated',
    data: { object: { id: 'sub_1', status: 'active', metadata: { uid: 'u1', planId: 'mensal' },
      items: { data: [{ price: { id: 'price_mensal1', lookup_key: 'metaconcursos_mensal' } }] } } },
  }, new Date(), catalogoTeste);
  assert.ok(res);
  assert.equal(res.planId, 'mensal');
  assert.equal(res.planoMetadataDesatualizado, false);
});

test('fatura de proração usa a linha positiva do plano novo, não o crédito do plano antigo', () => {
  const fimNovo = Math.floor(Date.parse('2027-12-21T00:00:00Z') / 1000);
  const fimAntigo = Math.floor(Date.parse('2027-01-10T00:00:00Z') / 1000);
  const res = extrairAtualizacaoAssinaturaStripe({
    id: 'evt_fatura_proracao',
    type: 'invoice.payment_succeeded',
    created: Math.floor(Date.parse('2026-12-21T10:00:00Z') / 1000),
    data: {
      object: {
        customer: 'cus_troca',
        parent: { subscription_details: { subscription: 'sub_troca', metadata: { uid: 'uid_troca', planId: 'mensal' } } },
        lines: { data: [
          { amount: -2500, period: { end: fimAntigo }, pricing: { price_details: { price: 'price_mensal1', product: 'prod_m' } } },
          { amount: 23880, period: { end: fimNovo }, pricing: { price_details: { price: 'price_anual1', product: 'prod_a' } } },
        ] },
      },
    },
  }, new Date('2026-12-21T10:00:00Z'), catalogoTeste);
  assert.ok(res);
  assert.equal(res.planId, 'anual');
  assert.equal(res.accessUntilIso, '2027-12-21T00:00:00.000Z');
  assert.equal(res.gatewaySubscriptionId, 'sub_troca');
});

test('fatura sem catálogo continua usando metadata do plano (compatibilidade)', () => {
  const res = extrairAtualizacaoAssinaturaStripe({
    id: 'evt_fatura_meta',
    type: 'invoice.payment_succeeded',
    data: { object: { subscription: 'sub_1', subscription_details: { metadata: { uid: 'u1', planId: 'trimestral' } },
      lines: { data: [{ amount: 8970, pricing: { price_details: { price: 'price_desconhecido' } } }] } } },
  });
  assert.ok(res);
  assert.equal(res.planId, 'trimestral');
});

test('mandate.updated é aceito sem alterar assinatura', () => {
  assert.equal(extrairAtualizacaoAssinaturaStripe({ id: 'evt_m', type: 'mandate.updated', data: { object: { id: 'mandate_1', status: 'active' } } }), null);
});
