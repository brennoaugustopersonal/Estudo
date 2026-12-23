import test from 'node:test';
import assert from 'node:assert/strict';
import {
  cobrancaReferenciadaNoEvento,
  extrairAtualizacaoAssinaturaStripe,
  gerarComprovanteId,
  gravarAssinatura,
  montarAtualizacaoReembolso,
  type StripeWebhookEvent,
} from './stripeWebhookSync.ts';
import { calcularStatusAcesso } from './subscription';

const DIA = 86400000;
const seg = (ms: number) => Math.floor(ms / 1000);

type Campo = { stringValue?: string; timestampValue?: string; booleanValue?: boolean };

/** Firestore em memória com as mesmas travas usadas em produção: recibo único e updateTime. */
function montarBanco(t: { mock: { method: typeof import('node:test').mock.method } }, inicial?: Record<string, Campo>) {
  const recibos = new Set<string>();
  const banco = {
    versao: 0,
    doc: inicial ? { ...inicial } : undefined as Record<string, Campo> | undefined,
    antesDeGravar: undefined as (() => void) | undefined,
    canceladas: [] as string[],
    campo: (nome: string) => {
      const c = banco.doc?.[nome];
      return c?.stringValue ?? c?.timestampValue ?? c?.booleanValue;
    },
    acesso: () => calcularStatusAcesso({
      status: banco.campo('status') as never, planId: banco.campo('planId') as never,
      gatewayProvider: banco.campo('gatewayProvider') as never,
      accessUntil: banco.campo('accessUntil'), trialEndsAt: banco.campo('trialEndsAt'),
    }),
    enviar: async (evento: StripeWebhookEvent, cobranca?: Record<string, unknown>) => {
      const dados = extrairAtualizacaoAssinaturaStripe(evento, new Date(), null, cobranca);
      assert.ok(dados, `evento ignorado: ${evento.type}`);
      return gravarAssinatura(dados, { projectId: 'p', databaseId: 'd' }, 'token', {
        cancelarAssinaturaStripe: async id => { banco.canceladas.push(id); },
      });
    },
  };
  t.mock.method(globalThis, 'fetch', async (entrada: string | URL | Request, init?: RequestInit) => {
    const url = String(entrada);
    if (url.endsWith(':runQuery')) {
      return Response.json(banco.doc ? [{ document: { name: 'x/subscriptions/aluno' } }] : [{}]);
    }
    if (url.endsWith('/subscriptions/aluno')) {
      return banco.doc
        ? Response.json({ updateTime: String(banco.versao), fields: banco.doc })
        : new Response(null, { status: 404 });
    }
    if (url.includes('/stripeReceipts/')) {
      return new Response(null, { status: recibos.has(url.split('/').pop()!) ? 200 : 404 });
    }
    banco.antesDeGravar?.();
    banco.antesDeGravar = undefined;
    const { writes: [recibo, assinatura] } = JSON.parse(String(init?.body));
    const chave = recibo.update.name.split('/').pop();
    if (recibos.has(chave)) return new Response(null, { status: 409 });
    if (assinatura.currentDocument.updateTime !== undefined && assinatura.currentDocument.updateTime !== String(banco.versao)) {
      return new Response(null, { status: 400 });
    }
    recibos.add(chave);
    banco.versao++;
    const novo: Record<string, Campo> = { ...banco.doc };
    for (const nome of assinatura.updateMask.fieldPaths as string[]) {
      if (assinatura.update.fields[nome]) novo[nome] = assinatura.update.fields[nome];
      else delete novo[nome];
    }
    novo.updatedAt = { timestampValue: new Date().toISOString() };
    banco.doc = novo;
    return Response.json({});
  });
  return banco;
}

const META = { uid: 'aluno', email: 'aluno@example.org', planId: 'mensal' };
let serie = 0;
const evento = (type: string, object: Record<string, unknown>, criadoMs = Date.now()): StripeWebhookEvent => ({
  id: `evt_${++serie}`, type, created: seg(criadoMs), data: { object },
});
const fatura = (id: string, inicio: number, fim: number, extra: Record<string, unknown> = {}) => ({
  id, customer: 'cus_1',
  parent: { subscription_details: { subscription: 'sub_1', metadata: META } },
  lines: { data: [{ amount: 3990, period: { start: seg(inicio), end: seg(fim) } }] }, ...extra,
});
const assinaturaStripe = (inicio: number, fim: number, extra: Record<string, unknown> = {}) => ({
  id: 'sub_1', customer: 'cus_1', status: 'active', metadata: META,
  items: { data: [{ current_period_start: seg(inicio), current_period_end: seg(fim), price: { recurring: { interval: 'month', interval_count: 1 } } }] },
  ...extra,
});
const checkout = (modo: 'payment' | 'subscription', id: string) => ({
  id, mode: modo, payment_status: 'paid', customer: 'cus_1',
  ...(modo === 'subscription' ? { subscription: 'sub_1' } : {}),
  metadata: { ...META, duracaoDias: '30' },
});
const cobranca = (id: string, criadoMs: number, metodo: 'card' | 'pix', reembolsado: number, extra: Record<string, unknown> = {}) => ({
  id, customer: 'cus_1', amount: 3990, amount_refunded: reembolsado, refunded: reembolsado >= 3990,
  created: seg(criadoMs), payment_method_details: { type: metodo },
  metadata: metodo === 'pix' ? { ...META, duracaoDias: '30' } : {}, ...extra,
});
const emTeste = (): Record<string, Campo> => ({
  uid: { stringValue: 'aluno' }, email: { stringValue: META.email }, status: { stringValue: 'trialing' },
  planId: { stringValue: 'trial' }, gatewayProvider: { stringValue: 'none' },
  trialEndsAt: { timestampValue: new Date(Date.now() + 5 * DIA).toISOString() },
  accessUntil: { timestampValue: new Date(Date.now() + 5 * DIA).toISOString() },
});
async function assinarNoCartao(banco: ReturnType<typeof montarBanco>, inicio = Date.now()) {
  const fim = inicio + 30 * DIA;
  await banco.enviar(evento('customer.subscription.created', assinaturaStripe(inicio, fim), inicio));
  await banco.enviar(evento('invoice.payment_succeeded', fatura(`in_${++serie}`, inicio, fim), inicio));
  await banco.enviar(evento('checkout.session.completed', checkout('subscription', `cs_${++serie}`), inicio));
  return fim;
}

test('renovação avisada mas não paga dá só 3 dias; com o cartão recusado o acesso acaba', async t => {
  const banco = montarBanco(t, emTeste());
  const agora = Date.now();
  // Ciclo anterior terminou agora; a Stripe já informa o novo período, sem ter cobrado.
  await assinarNoCartao(banco, agora - 30 * DIA);
  await banco.enviar(evento('customer.subscription.updated', assinaturaStripe(agora, agora + 30 * DIA)));
  const folga = Date.parse(String(banco.campo('accessUntil')));
  assert.ok(Math.abs(folga - (agora + 3 * DIA)) < 5000, 'folga de 3 dias, não o mês inteiro');

  await banco.enviar(evento('invoice.payment_failed', fatura('in_falhou', agora, agora + 30 * DIA)));
  assert.equal(banco.campo('status'), 'past_due');
  assert.equal(banco.acesso().temAcesso, true, 'segue estudando durante a folga');
  assert.equal(banco.acesso().estado, 'past_due');
  assert.equal(calcularStatusAcesso({ status: 'past_due', accessUntil: banco.campo('accessUntil') }, new Date(agora + 4 * DIA)).temAcesso, false);

  // Cartão atualizado: a fatura é paga e o ciclo inteiro entra.
  await banco.enviar(evento('invoice.payment_succeeded', fatura('in_falhou', agora, agora + 30 * DIA), agora + 1000));
  assert.equal(banco.campo('status'), 'active');
  assert.ok(Date.parse(String(banco.campo('accessUntil'))) > agora + 29 * DIA);
});

test('desistência após várias recusas encerra o acesso', async t => {
  const banco = montarBanco(t, emTeste());
  const agora = Date.now();
  await assinarNoCartao(banco, agora - 30 * DIA);
  await banco.enviar(evento('customer.subscription.updated', assinaturaStripe(agora, agora + 30 * DIA)));
  await banco.enviar(evento('customer.subscription.updated', assinaturaStripe(agora, agora + 30 * DIA, { status: 'past_due' })));
  await banco.enviar(evento('customer.subscription.deleted', assinaturaStripe(agora, agora + 30 * DIA, { status: 'canceled' })));
  assert.equal(banco.campo('status'), 'canceled');
  assert.equal(banco.acesso().temAcesso, false);
});

test('desligar a renovação no Portal mantém o acesso e fica registrado; religar limpa o aviso', async t => {
  const banco = montarBanco(t, emTeste());
  const inicio = Date.now();
  const fim = await assinarNoCartao(banco, inicio);
  await banco.enviar(evento('customer.subscription.updated', assinaturaStripe(inicio, fim, { cancel_at_period_end: true })));
  assert.equal(banco.campo('cancelAtPeriodEnd'), true);
  assert.equal(banco.campo('status'), 'active');
  assert.ok(Date.parse(String(banco.campo('accessUntil'))) >= seg(fim) * 1000);
  // Contas novas da Stripe informam a data em cancel_at em vez de cancel_at_period_end.
  await banco.enviar(evento('customer.subscription.updated', assinaturaStripe(inicio, fim)));
  assert.equal(banco.campo('cancelAtPeriodEnd'), false);
  await banco.enviar(evento('customer.subscription.updated', assinaturaStripe(inicio, fim, { cancel_at: seg(fim) })));
  assert.equal(banco.campo('cancelAtPeriodEnd'), true);
});

test('cancelamento imediato preserva os dias pagos e um aviso atrasado não religa a renovação', async t => {
  const banco = montarBanco(t, emTeste());
  const inicio = Date.now() - 2 * DIA;
  const fim = await assinarNoCartao(banco, inicio);
  await banco.enviar(evento('customer.subscription.deleted', assinaturaStripe(inicio, fim, { status: 'canceled' })));
  assert.equal(banco.campo('status'), 'active');
  assert.equal(banco.campo('gatewaySubscriptionId'), '');
  assert.equal(banco.acesso().temAcesso, true);
  assert.match(String(banco.campo('notes')), /acesso mantido até/);

  const atrasado = await banco.enviar(evento('customer.subscription.updated', assinaturaStripe(inicio, fim), inicio));
  assert.equal(atrasado.reason, 'stale_subscription_event');
  assert.equal(banco.campo('gatewaySubscriptionId'), '');
});

test('reembolso total no cartão encerra o acesso, cancela a recorrência e não se repete', async t => {
  const banco = montarBanco(t, emTeste());
  await assinarNoCartao(banco);
  const charge = cobranca('ch_1', Date.now(), 'card', 3990);
  await banco.enviar(evento('charge.refunded', charge));
  assert.deepEqual(banco.canceladas, ['sub_1']);
  assert.equal(banco.campo('status'), 'canceled');
  assert.equal(banco.acesso().temAcesso, false);

  // O painel do admin usa o mesmo recibo do webhook.
  const peloAdmin = montarAtualizacaoReembolso(charge, new Date().toISOString())!;
  peloAdmin.comprovanteId = gerarComprovanteId(peloAdmin);
  const repetido = await gravarAssinatura(peloAdmin, { projectId: 'p', databaseId: 'd' }, 'token');
  assert.equal(repetido.synced, false);

  // A Stripe ainda manda o cancelamento e, às vezes, a confirmação antiga do pagamento.
  await banco.enviar(evento('customer.subscription.deleted', assinaturaStripe(Date.now(), Date.now() + 30 * DIA, { status: 'canceled' })));
  assert.equal(banco.acesso().temAcesso, false);
  const antigo = await banco.enviar(evento('invoice.payment_succeeded', fatura('in_antiga', Date.now(), Date.now() + 30 * DIA), Date.now() - 60000));
  assert.equal(antigo.reason, 'stale_activation_after_cancel');
  assert.equal(banco.acesso().temAcesso, false);
});

test('se a Stripe não confirmar o cancelamento, nada é gravado e o evento volta', async t => {
  const banco = montarBanco(t, emTeste());
  await assinarNoCartao(banco);
  const dados = extrairAtualizacaoAssinaturaStripe(evento('charge.refunded', cobranca('ch_2', Date.now(), 'card', 3990)))!;
  await assert.rejects(gravarAssinatura(dados, { projectId: 'p', databaseId: 'd' }, 'token', {
    cancelarAssinaturaStripe: async () => { throw new Error('Stripe fora do ar'); },
  }), /fora do ar/);
  assert.equal(banco.campo('status'), 'active');
});

test('reembolso e cancelamento ao mesmo tempo: o conflito é relido e o acesso termina', async t => {
  const banco = montarBanco(t, emTeste());
  await assinarNoCartao(banco);
  banco.antesDeGravar = () => {
    banco.versao++;
    banco.doc!.gatewaySubscriptionId = { stringValue: '' };
  };
  const r = await banco.enviar(evento('charge.refunded', cobranca('ch_3', Date.now(), 'card', 3990)));
  assert.equal(r.synced, true);
  assert.equal(banco.acesso().temAcesso, false);
});

test('reembolso parcial e de cobrança antiga só ficam anotados', async t => {
  const banco = montarBanco(t, emTeste());
  await assinarNoCartao(banco);
  await banco.enviar(evento('charge.refunded', cobranca('ch_4', Date.now(), 'card', 1000)));
  assert.equal(banco.acesso().temAcesso, true);
  assert.match(String(banco.campo('notes')), /parcial de R\$ 10,00/);
  await banco.enviar(evento('charge.refunded', cobranca('ch_velha', Date.now() - 31 * DIA, 'card', 3990)));
  assert.equal(banco.acesso().temAcesso, true);
  assert.deepEqual(banco.canceladas, []);
});

test('Pix: o reembolso retira só os dias daquela compra', async t => {
  const banco = montarBanco(t, emTeste());
  const agora = Date.now();
  await banco.enviar(evento('checkout.session.completed', checkout('payment', 'cs_pix_1')));
  await banco.enviar(evento('checkout.session.completed', checkout('payment', 'cs_pix_2')));
  assert.ok(Date.parse(String(banco.campo('accessUntil'))) > agora + 59 * DIA, 'duas compras somam');
  await banco.enviar(evento('charge.refunded', cobranca('ch_pix_2', agora, 'pix', 3990)));
  const fim = Date.parse(String(banco.campo('accessUntil')));
  assert.ok(Math.abs(fim - (agora + 30 * DIA)) < 10000);
  assert.equal(banco.acesso().temAcesso, true);
  await banco.enviar(evento('charge.refunded', cobranca('ch_pix_1', agora, 'pix', 3990)));
  assert.equal(banco.campo('status'), 'canceled');
  assert.equal(banco.acesso().temAcesso, false);
});

test('reembolso de Pix antigo não derruba a assinatura do cartão nem a cortesia do admin', async t => {
  const banco = montarBanco(t, emTeste());
  await assinarNoCartao(banco);
  await banco.enviar(evento('charge.refunded', cobranca('ch_pix_3', Date.now() - DIA, 'pix', 3990)));
  assert.equal(banco.acesso().temAcesso, true);
  assert.deepEqual(banco.canceladas, []);
  banco.doc!.gatewayProvider = { stringValue: 'manual_admin' };
  await banco.enviar(evento('charge.refunded', cobranca('ch_5', Date.now(), 'card', 3990)));
  assert.equal(banco.acesso().temAcesso, true);
  assert.match(String(banco.campo('notes')), /cortesia mantido/);
});

test('contestação suspende o acesso e cancela a recorrência; consulta prévia só avisa', async t => {
  const banco = montarBanco(t, emTeste());
  await assinarNoCartao(banco);
  const charge = cobranca('ch_6', Date.now(), 'card', 0);
  const disputa = (type: string, status: string) =>
    evento(type, { id: 'dp_1', charge: 'ch_6', amount: 3990, reason: 'fraudulent', status });
  assert.equal(cobrancaReferenciadaNoEvento(disputa('charge.dispute.created', 'needs_response')), 'ch_6');

  await banco.enviar(disputa('charge.dispute.created', 'warning_needs_response'), charge);
  assert.equal(banco.acesso().temAcesso, true);
  await banco.enviar(disputa('charge.dispute.created', 'needs_response'), charge);
  assert.equal(banco.acesso().temAcesso, false);
  assert.deepEqual(banco.canceladas, ['sub_1']);
  assert.match(String(banco.campo('notes')), /não reconhecida/);
  await banco.enviar(disputa('charge.dispute.closed', 'won'), charge);
  assert.equal(banco.acesso().temAcesso, false, 'quem reativa é o admin');
  assert.match(String(banco.campo('notes')), /reative o acesso/);
});

test('reembolso que falhou no banco vira alerta e não devolve acesso', async t => {
  const banco = montarBanco(t, emTeste());
  await assinarNoCartao(banco);
  const charge = cobranca('ch_7', Date.now(), 'card', 3990);
  await banco.enviar(evento('charge.refunded', charge));
  await banco.enviar(evento('refund.failed', { id: 're_1', charge: 'ch_7', amount: 3990 }), charge);
  assert.match(String(banco.campo('notes')), /^ATENÇÃO/);
  assert.equal(banco.acesso().temAcesso, false);
});

test('primeira cobrança recusada não muda a conta de quem ainda não assinou', async t => {
  const banco = montarBanco(t, {
    ...emTeste(), status: { stringValue: 'expired' },
    accessUntil: { timestampValue: new Date(Date.now() - DIA).toISOString() },
  });
  const r = await banco.enviar(evento('invoice.payment_failed',
    fatura('in_1a', Date.now(), Date.now() + 30 * DIA, { billing_reason: 'subscription_create' })));
  assert.equal(r.reason, 'first_payment_not_completed');
  assert.equal(banco.campo('status'), 'expired');
});

test('reembolso de compra que não é do app é ignorado sem erro', async t => {
  montarBanco(t);
  const dados = extrairAtualizacaoAssinaturaStripe(evento('charge.refunded', cobranca('ch_x', Date.now(), 'card', 3990)))!;
  const r = await gravarAssinatura(dados, { projectId: 'p', databaseId: 'd' }, 'token');
  assert.equal(r.reason, 'uid_not_found');
});
