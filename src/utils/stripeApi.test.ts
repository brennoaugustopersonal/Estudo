import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ErroStripe,
  assinaturaAindaCobra,
  cancelarAssinaturaStripe,
  cancelarRecorrenciasDoAluno,
  listarPagamentosAluno,
  reembolsarCobranca,
  redigirSegredosStripe,
  resumirReceitaStripe,
  type ClienteStripe,
  type ObjetoStripe,
} from './stripeApi.ts';

type Resposta = ObjetoStripe | ErroStripe | ((dados?: Record<string, string>) => ObjetoStripe);

function clienteFalso(rotas: Record<string, Resposta>) {
  const chamadas: { rota: string; dados?: Record<string, string>; chave?: string }[] = [];
  const responder = async (rota: string, dados?: Record<string, string>, chave?: string) => {
    chamadas.push({ rota, dados, chave });
    const r = rotas[rota];
    if (!r) throw new ErroStripe(404, 'resource_missing', `sem rota ${rota}`);
    if (r instanceof ErroStripe) throw r;
    return typeof r === 'function' ? r(dados) : r;
  };
  const cliente: ClienteStripe = {
    get: (c, p) => responder(`GET ${c}`, p),
    post: (c, p, chave) => responder(`POST ${c}`, p, chave),
    apagar: c => responder(`DELETE ${c}`),
  };
  return { cliente, chamadas };
}

const cobranca = (extra: ObjetoStripe = {}): ObjetoStripe => ({
  id: 'ch_1', customer: 'cus_1', amount: 3990, amount_refunded: 0, status: 'succeeded', currency: 'brl',
  created: 1798000000, payment_method_details: { type: 'card', card: { last4: '4242' } }, ...extra,
});
const pedido = { cobrancaId: 'ch_1', clienteId: 'cus_1', uid: 'aluno', motivo: 'desistência' };

test('reembolso total devolve o que resta e usa chave que impede devolução em dobro', async () => {
  const { cliente, chamadas } = clienteFalso({
    'GET /charges/ch_1': cobranca({ amount_refunded: 1000 }),
    'POST /refunds': { id: 're_1', status: 'succeeded' },
  });
  const r = await reembolsarCobranca(cliente, pedido);
  assert.ok(r.ok);
  assert.equal(r.valorCentavos, 2990);
  assert.equal(r.total, true);
  assert.equal(r.cobranca.amount_refunded, 3990);
  const envio = chamadas.at(-1)!;
  assert.equal(envio.chave, 'refund:ch_1:1000:2990');
  assert.equal(envio.dados?.amount, '2990');
});

test('reembolso é recusado sem chamar a Stripe quando a cobrança não permite', async () => {
  const casos: [ObjetoStripe, Partial<typeof pedido> & { valorCentavos?: number }, number][] = [
    [cobranca({ customer: 'cus_outro' }), {}, 403],
    [cobranca(), { clienteId: '' }, 403],
    [cobranca({ status: 'failed' }), {}, 409],
    [cobranca({ status: 'pending' }), {}, 409],
    [cobranca({ disputed: true }), {}, 409],
    [cobranca({ amount_refunded: 3990 }), {}, 409],
    [cobranca(), { valorCentavos: 4000 }, 400],
    [cobranca(), { valorCentavos: 0 }, 400],
    [cobranca(), { valorCentavos: 10.5 }, 400],
    [cobranca(), { cobrancaId: 'ch_1/../x' }, 400],
  ];
  for (const [charge, extra, status] of casos) {
    const { cliente, chamadas } = clienteFalso({ 'GET /charges/ch_1': charge, 'POST /refunds': { id: 're_1' } });
    const r = await reembolsarCobranca(cliente, { ...pedido, ...extra });
    assert.equal(r.ok, false);
    assert.equal(!r.ok && r.status, status);
    assert.equal(chamadas.some(c => c.rota === 'POST /refunds'), false);
  }
});

test('reembolso recusado pelo banco não conta como devolvido', async () => {
  const { cliente } = clienteFalso({ 'GET /charges/ch_1': cobranca(), 'POST /refunds': { id: 're_1', status: 'failed' } });
  const r = await reembolsarCobranca(cliente, pedido);
  assert.equal(r.ok, false);
});

test('cancelar assinatura já encerrada é sucesso; falha real é repassada', async () => {
  await cancelarAssinaturaStripe(clienteFalso({}).cliente, 'sub_x');
  const erro = new ErroStripe(400, 'invalid', 'já cancelada');
  await cancelarAssinaturaStripe(
    clienteFalso({ 'DELETE /subscriptions/sub_x': erro, 'GET /subscriptions/sub_x': { status: 'canceled' } }).cliente, 'sub_x');
  await assert.rejects(cancelarAssinaturaStripe(
    clienteFalso({ 'DELETE /subscriptions/sub_x': new ErroStripe(500, '', 'fora'), 'GET /subscriptions/sub_x': { status: 'active' } }).cliente, 'sub_x'));
});

test('cancela todas as recorrências do aluno e nenhuma de outra pessoa', async () => {
  const { cliente, chamadas } = clienteFalso({
    'GET /subscriptions': { data: [
      { id: 'sub_a', status: 'active', metadata: { uid: 'aluno' } },
      { id: 'sub_b', status: 'past_due', metadata: {} },
      { id: 'sub_c', status: 'active', metadata: { uid: 'outro' } },
      { id: 'sub_d', status: 'canceled', metadata: { uid: 'aluno' } },
    ] },
    'DELETE /subscriptions/sub_a': {}, 'DELETE /subscriptions/sub_b': {},
  });
  const ids = await cancelarRecorrenciasDoAluno(cliente, { uid: 'aluno', email: 'a@b.com', assinaturaId: 'sub_a', clienteId: 'cus_1' });
  assert.deepEqual(ids.sort(), ['sub_a', 'sub_b']);
  assert.equal(chamadas.some(c => c.rota.includes('sub_c')), false);
});

test('sem vínculo gravado, só cancela assinatura que traga o uid do aluno', async () => {
  const { cliente } = clienteFalso({
    'GET /customers': { data: [{ id: 'cus_9', metadata: {} }] },
    'GET /subscriptions': { data: [{ id: 'sub_sem_uid', status: 'active', metadata: {} }] },
  });
  assert.deepEqual(await cancelarRecorrenciasDoAluno(cliente, { uid: 'aluno', email: 'a@b.com' }), []);
});

test('assinatura que ainda cobra impede a compra em dobro', async () => {
  const com = (status: string) => assinaturaAindaCobra(clienteFalso({ 'GET /subscriptions/sub_1': { status } }).cliente, 'sub_1');
  assert.equal(await com('past_due'), true);
  assert.equal(await com('active'), true);
  assert.equal(await com('canceled'), false);
  assert.equal(await assinaturaAindaCobra(clienteFalso({}).cliente, 'sub_1'), false);
});

test('lista de pagamentos traduz cada situação e ignora link que não é da Stripe', async () => {
  const { cliente } = clienteFalso({
    'GET /charges': { data: [
      cobranca({ receipt_url: 'https://pay.stripe.com/receipts/x' }),
      cobranca({ id: 'ch_2', status: 'failed', failure_message: 'Cartão recusado', receipt_url: 'https://golpe.example/stripe.com/' }),
      cobranca({ id: 'py_3', amount_refunded: 990, payment_method_details: { type: 'pix' } }),
      cobranca({ id: 'ch_4', amount_refunded: 3990 }),
      cobranca({ id: 'ch_5', disputed: true }),
    ] },
    'GET /subscriptions/sub_1': { id: 'sub_1', status: 'active', cancel_at: 1799000000, items: { data: [{ current_period_end: 1799000000 }] } },
  });
  const r = await listarPagamentosAluno(cliente, { clienteId: 'cus_1', assinaturaId: 'sub_1' });
  assert.deepEqual(r.pagamentos.map(p => p.situacao), ['pago', 'recusado', 'reembolso_parcial', 'reembolsado', 'contestado']);
  assert.equal(r.pagamentos[0].reciboUrl, 'https://pay.stripe.com/receipts/x');
  assert.equal(r.pagamentos[1].reciboUrl, null);
  assert.equal(r.pagamentos[2].metodo, 'pix');
  assert.equal(r.recorrencia?.cancelaNoFim, true);
  assert.ok(r.recorrencia?.renovaEm);
  assert.deepEqual(await listarPagamentosAluno(cliente, {}), { pagamentos: [], recorrencia: null });
});

test('receita separa os meses pelo horário de Brasília e ignora recusas', async () => {
  const seg = (iso: string) => Date.parse(iso) / 1000;
  const paginas = [
    { has_more: true, data: [
      cobranca({ id: 'ch_a', created: seg('2026-12-01T02:59:00Z') }), // 30/11, 23h59 em Brasília
      cobranca({ id: 'ch_b', created: seg('2026-12-01T03:00:00Z'), amount_refunded: 990 }),
    ] },
    { has_more: false, data: [
      cobranca({ id: 'ch_c', created: seg('2026-12-10T12:00:00Z'), status: 'failed' }),
      cobranca({ id: 'ch_d', created: seg('2026-12-10T12:00:00Z'), currency: 'usd' }),
    ] },
  ];
  const { cliente, chamadas } = clienteFalso({ 'GET /charges': () => paginas.shift()! });
  const r = await resumirReceitaStripe(cliente, new Date('2026-12-23T12:00:00Z'));
  assert.equal(r.completa, true);
  assert.deepEqual(r.meses.map(m => m.mes), ['2026-07', '2026-08', '2026-09', '2026-10', '2026-11', '2026-12']);
  assert.deepEqual(r.meses.at(-2), { mes: '2026-11', recebidoCentavos: 3990, devolvidoCentavos: 0, pagamentos: 1 });
  assert.deepEqual(r.meses.at(-1), { mes: '2026-12', recebidoCentavos: 3990, devolvidoCentavos: 990, pagamentos: 1 });
  assert.equal(chamadas[1].dados?.starting_after, 'ch_b');
  assert.equal(chamadas[0].dados?.['created[gte]'], String(seg('2026-07-01T03:00:00Z')));
});

test('mensagens de erro não levam chaves', () => {
  assert.equal(redigirSegredosStripe('Invalid key sk_live_abc123 e whsec_zz9'), 'Invalid key [redacted] e [redacted]');
});
