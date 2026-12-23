// Roteiro completo de cobrança contra o server.ts real, os emuladores do Firebase e a Stripe falsa.
// Antes: siga os 3 passos de scripts/qa-local-server.mjs. Uso: node scripts/qa-cobranca.mjs
import assert from 'node:assert/strict';

const APP = process.env.QA_APP || 'http://127.0.0.1:3000';
const STRIPE = process.env.QA_STRIPE || 'http://127.0.0.1:12111';
const AUTH = 'http://127.0.0.1:9099/identitytoolkit.googleapis.com/v1';
const PROJETO = 'project-48b17cfc-8cdf-4f11-847';
const BANCO = 'ai-studio-plataformaconcur-a67474c1-1696-4f27-9ae6-cac483b1a07c';
const DOCS = `http://127.0.0.1:8080/v1/projects/${PROJETO}/databases/${BANCO}/documents`;
const ADMIN = 'brennoaugusto2012@gmail.com';
const SENHA = 'senha-qa-123';
const DIA = 86400000;
const dono = { Authorization: 'Bearer owner', 'Content-Type': 'application/json' };
const sufixo = Date.now().toString(36);
let contas = Math.floor(Math.random() * 60000);

const post = async (url, corpo, headers = {}) => {
  const r = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json', ...headers }, body: JSON.stringify(corpo) });
  return { status: r.status, ...(await r.json().catch(() => ({}))) };
};
async function entrar(email) {
  let r = await post(`${AUTH}/accounts:signUp?key=qa`, { email, password: SENHA, returnSecureToken: true });
  if (!r.idToken) r = await post(`${AUTH}/accounts:signInWithPassword?key=qa`, { email, password: SENHA, returnSecureToken: true });
  await post(`${AUTH}/projects/${PROJETO}/accounts:update`, { localId: r.localId, emailVerified: true }, dono);
  r = await post(`${AUTH}/accounts:signInWithPassword?key=qa`, { email, password: SENHA, returnSecureToken: true });
  // Cada conta sai de um IP próprio: o limite de tentativas por IP continua valendo dentro de cada caso.
  const ip = `10.${++contas >> 8}.${contas & 255}.1`;
  return { uid: r.localId, email, token: { Authorization: `Bearer ${r.idToken}`, 'X-Forwarded-For': ip } };
}
const valor = c => c?.stringValue ?? c?.timestampValue ?? c?.booleanValue ?? (c?.integerValue !== undefined ? Number(c.integerValue) : undefined);
async function lerDoc(caminho) {
  const r = await fetch(`${DOCS}/${caminho}`, { headers: dono });
  if (r.status === 404) return null;
  return Object.fromEntries(Object.entries((await r.json()).fields || {}).map(([k, v]) => [k, valor(v)]));
}
async function novoAluno(nome) {
  const a = await entrar(`${nome}.${sufixo}@example.org`);
  const fim = new Date(Date.now() + 5 * DIA).toISOString();
  const agora = new Date().toISOString();
  const ts = v => ({ timestampValue: v });
  const st = v => ({ stringValue: v });
  await fetch(`${DOCS}/subscriptions/${a.uid}`, { method: 'PATCH', headers: dono, body: JSON.stringify({ fields: {
    uid: st(a.uid), email: st(a.email), status: st('trialing'), planId: st('trial'), gatewayProvider: st('none'),
    trialEndsAt: ts(fim), accessUntil: ts(fim), createdAt: ts(agora), updatedAt: ts(agora),
  } }) });
  a.sub = () => lerDoc(`subscriptions/${a.uid}`);
  a.dias = async () => (Date.parse((await a.sub()).accessUntil) - Date.now()) / DIA;
  a.checkout = (planId, billingType) => post(`${APP}/api/billing/checkout`, { planId, billingType }, a.token);
  a.comprar = async (planId, billingType, extra) => {
    const c = await a.checkout(planId, billingType);
    assert.equal(c.status, 200, JSON.stringify(c));
    return { ...(await acao('pagar', { sessao: c.sessionId, ...extra })), sessao: c.sessionId };
  };
  return a;
}
async function acao(nome, dados = {}) {
  const r = await post(`${STRIPE}/__qa/acao`, { acao: nome, ...dados });
  assert.equal(r.status, 200, `${nome}: ${JSON.stringify(r)}`);
  for (const e of r.entregas || []) {
    if (nome !== 'assinatura_falsa') assert.equal(e.status, 200, `${e.type} respondeu ${e.status}: ${JSON.stringify(e.resposta)}`);
  }
  return r;
}
const perto = (real, esperado, folga = 0.02) => assert.ok(Math.abs(real - esperado) <= folga, `esperava ${esperado} dias, veio ${real.toFixed(3)}`);

const admin = await entrar(ADMIN);
const agir = (aluno, acaoAdmin, extra = {}) =>
  post(`${APP}/api/admin/subscriptions/action`, { acao: acaoAdmin, targetUid: aluno.uid, targetEmail: aluno.email, ...extra }, admin.token);
const devolver = (aluno, cobrancaId, valorCentavos) =>
  post(`${APP}/api/admin/refund`, { uid: aluno.uid, cobrancaId, motivo: 'desistência da compra', ...(valorCentavos ? { valorCentavos } : {}) }, admin.token);
const pagamentos = async aluno => (await fetch(`${APP}/api/admin/payments?uid=${aluno.uid}`, { headers: admin.token })).json();

const feitos = [];
const caso = async (nome, fn) => { try { await fn(); } catch (e) { e.message = `[${nome}] ${e.message}`; throw e; } feitos.push(nome); };

await caso('Pix: compra libera o plano, segunda compra soma os dias e o evento repetido não soma', async () => {
  const a = await novoAluno('pix');
  const c = await a.comprar('mensal', 'PIX');
  let s = await a.sub();
  assert.equal(s.status, 'active'); assert.equal(s.planId, 'mensal'); assert.equal(s.gatewayProvider, 'stripe');
  perto(await a.dias(), 30);
  await acao('repetir', { evento: c.entregas[0].id });
  perto(await a.dias(), 30);
  await a.comprar('trimestral', 'PIX');
  perto(await a.dias(), 120);
  s = await a.sub();
  assert.equal(s.gatewaySubscriptionId || '', '', 'Pix não cria recorrência');
  const situacao = await (await fetch(`${APP}/api/billing/session-status?session_id=${c.sessao}`, { headers: a.token })).json();
  assert.equal(situacao.paymentStatus, 'paid');
});

await caso('checkout abandonado e webhook com assinatura falsa não liberam nada', async () => {
  const a = await novoAluno('abandono');
  const c = await a.checkout('anual', 'PIX');
  await acao('expirar_checkout', { sessao: c.sessionId });
  const falso = await acao('assinatura_falsa', { uid: a.uid, email: a.email });
  assert.equal(falso.entregas[0].status, 401);
  assert.equal((await a.sub()).status, 'trialing');
});

await caso('cartão: assina, renova, sobe de plano e cancela no Portal mantendo o período pago', async () => {
  const a = await novoAluno('cartao');
  const c = await a.comprar('mensal', 'CREDIT_CARD');
  let s = await a.sub();
  assert.equal(s.status, 'active'); assert.equal(s.gatewaySubscriptionId, c.assinatura);
  const dias = await a.dias();
  assert.ok(dias >= 29.9 && dias < 34, `período do cartão: ${dias}`);

  const dupla = await a.checkout('anual', 'CREDIT_CARD');
  assert.equal(dupla.status, 409); assert.equal(dupla.code, 'assinatura_ativa');

  await acao('renovar', { assinatura: c.assinatura });
  assert.equal((await a.sub()).status, 'active');

  await acao('trocar_plano', { assinatura: c.assinatura, plano: 'anual' });
  s = await a.sub();
  assert.equal(s.planId, 'anual');
  assert.ok((await a.dias()) > 360);

  await acao('cancelar_no_fim', { assinatura: c.assinatura });
  s = await a.sub();
  assert.equal(s.cancelAtPeriodEnd, true); assert.equal(s.status, 'active');
  assert.ok((await a.dias()) > 360, 'cancelar a renovação não tira os dias pagos');
  await acao('cancelar_no_fim', { assinatura: c.assinatura, desfazer: true });
  assert.equal((await a.sub()).cancelAtPeriodEnd, false);
});

await caso('cartão recusado na renovação: 3 dias de folga, compra dupla barrada, volta ao pagar', async () => {
  const a = await novoAluno('recusa');
  const c = await a.comprar('mensal', 'CREDIT_CARD', { diasAtras: 30 });
  await acao('renovar', { assinatura: c.assinatura, ok: false });
  const s = await a.sub();
  assert.equal(s.status, 'past_due');
  perto(await a.dias(), 3, 0.1);
  for (const tipo of ['CREDIT_CARD', 'PIX']) {
    const dupla = await a.checkout('mensal', tipo);
    assert.equal(dupla.status, 409); assert.equal(dupla.code, 'pagamento_pendente');
  }
  const portal = await post(`${APP}/api/billing/portal`, { fluxo: 'gerenciar' }, a.token);
  assert.equal(portal.status, 200);
  await acao('regularizar', { assinatura: c.assinatura });
  assert.equal((await a.sub()).status, 'active');
  assert.ok((await a.dias()) > 29);
});

await caso('cartão recusado até o fim: a Stripe encerra e o acesso acaba; depois dá para comprar de novo', async () => {
  const a = await novoAluno('inadimplente');
  const c = await a.comprar('mensal', 'CREDIT_CARD', { diasAtras: 30 });
  await acao('renovar', { assinatura: c.assinatura, ok: false });
  await acao('encerrar', { assinatura: c.assinatura });
  assert.equal((await a.sub()).status, 'canceled');
  assert.ok((await a.dias()) <= 0.01);
  await a.comprar('mensal', 'PIX');
  assert.equal((await a.sub()).status, 'active');
  perto(await a.dias(), 30);
});

await caso('reembolso total no cartão pelo admin: devolve uma vez só, cancela a recorrência e corta o acesso', async () => {
  const a = await novoAluno('reembcartao');
  const c = await a.comprar('anual', 'CREDIT_CARD');
  const pedido = await post(`${APP}/api/billing/refund-request`, { motivo: 'Mudei de ideia' }, a.token);
  assert.equal(pedido.status, 200);
  assert.ok((await a.sub()).refundRequestedAt);

  const lista = await pagamentos(a);
  assert.equal(lista.pagamentos.length, 1); assert.equal(lista.pagamentos[0].situacao, 'pago');
  assert.equal(lista.recorrencia.status, 'active');

  const [r1, r2] = await Promise.all([devolver(a, c.cobranca), devolver(a, c.cobranca)]);
  assert.ok(r1.ok || r2.ok, JSON.stringify([r1, r2]));
  const estado = await (await fetch(`${STRIPE}/__qa/estado`)).json();
  assert.equal(estado.cobrancas.find(x => x.id === c.cobranca).devolvido, 23880, 'devolvido uma vez só');
  assert.equal(estado.assinaturas.find(x => x.id === c.assinatura).status, 'canceled');
  let s = await a.sub();
  assert.equal(s.status, 'canceled'); assert.equal(s.refundRequestedAt, undefined);
  await acao('enviar_pendentes');
  s = await a.sub();
  assert.equal(s.status, 'canceled'); assert.ok((await a.dias()) <= 0.01);
  assert.equal((await devolver(a, c.cobranca)).status, 409);
  assert.equal((await pagamentos(a)).pagamentos[0].situacao, 'reembolsado');
});

await caso('reembolso parcial mantém o acesso; valor acima do pago e cobrança de outro aluno são recusados', async () => {
  const a = await novoAluno('parcial');
  const b = await novoAluno('vizinho');
  const c = await a.comprar('trimestral', 'PIX');
  await b.comprar('mensal', 'PIX');
  assert.equal((await devolver(a, c.cobranca, 99999)).status, 400);
  assert.equal((await devolver(b, c.cobranca)).status, 403);
  const r = await devolver(a, c.cobranca, 2000);
  assert.equal(r.ok, true); assert.equal(r.total, false);
  await acao('enviar_pendentes');
  assert.equal((await a.sub()).status, 'active');
  perto(await a.dias(), 90);
  const resto = await devolver(a, c.cobranca);
  assert.equal(resto.valorCentavos, 6970); assert.equal(resto.total, true);
  await acao('enviar_pendentes');
  assert.equal((await a.sub()).status, 'canceled');
});

await caso('reembolso feito no painel da Stripe também corta o acesso, só dos dias daquela compra', async () => {
  const a = await novoAluno('painelstripe');
  const c1 = await a.comprar('mensal', 'PIX');
  const c2 = await a.comprar('mensal', 'PIX');
  await acao('reembolsar', { cobranca: c2.cobranca });
  perto(await a.dias(), 30);
  assert.equal((await a.sub()).status, 'active');
  await acao('reembolsar', { cobranca: c1.cobranca });
  assert.equal((await a.sub()).status, 'canceled');
  await acao('reembolso_falhou', { cobranca: c1.cobranca });
  assert.match((await a.sub()).notes, /^ATENÇÃO/);
});

await caso('contestação no banco suspende o acesso e para a recorrência', async () => {
  const a = await novoAluno('contesta');
  const c = await a.comprar('mensal', 'CREDIT_CARD');
  await acao('contestar', { cobranca: c.cobranca, status: 'warning_needs_response' });
  assert.equal((await a.sub()).status, 'active');
  await acao('contestar', { cobranca: c.cobranca });
  const s = await a.sub();
  assert.equal(s.status, 'canceled'); assert.match(s.notes, /Contestação|contest/i);
  assert.equal((await devolver(a, c.cobranca)).status, 409, 'não devolve em dobro durante a contestação');
  const estado = await (await fetch(`${STRIPE}/__qa/estado`)).json();
  assert.equal(estado.assinaturas.find(x => x.id === c.assinatura).status, 'canceled');
});

await caso('admin cancela a recorrência: o período pago continua e a Stripe para de cobrar', async () => {
  const a = await novoAluno('admincancela');
  const c = await a.comprar('trimestral', 'CREDIT_CARD');
  const r = await agir(a, 'CANCEL_STRIPE');
  assert.equal(r.recorrenciasCanceladas, 1, JSON.stringify(r));
  await acao('enviar_pendentes');
  const s = await a.sub();
  assert.equal(s.status, 'active'); assert.equal(s.gatewaySubscriptionId || '', '');
  assert.ok((await a.dias()) > 89);
  assert.equal((await agir(a, 'CANCEL_STRIPE')).recorrenciasCanceladas, 0);
  assert.ok(c.assinatura);
});

await caso('admin: bloqueio e acesso permanente encerram a cobrança; plano manual é recusado com cartão ativo', async () => {
  const a = await novoAluno('bloqueio');
  await a.comprar('mensal', 'CREDIT_CARD');
  assert.equal((await agir(a, 'GRANT_PLAN', { planId: 'anual' })).status, 409);
  assert.equal((await agir(a, 'BLOCK_ACCESS')).recorrenciasCanceladas, 1);
  await acao('enviar_pendentes');
  assert.ok((await a.dias()) <= 0.01);
  const b = await novoAluno('permanente');
  await b.comprar('mensal', 'CREDIT_CARD');
  assert.equal((await agir(b, 'GRANT_PERMANENT')).recorrenciasCanceladas, 1);
  await acao('enviar_pendentes');
  const s = await b.sub();
  assert.equal(s.planId, 'vitalicio'); assert.equal(s.status, 'active');
});

await caso('se a Stripe falhar no cancelamento, o admin é avisado e o acesso não muda', async () => {
  const a = await novoAluno('stripefora');
  const c = await a.comprar('mensal', 'CREDIT_CARD');
  await acao('falhar', { metodo: 'DELETE', caminho: '/v1/subscriptions/' });
  const r = await agir(a, 'BLOCK_ACCESS');
  assert.equal(r.status, 502, JSON.stringify(r));
  assert.equal((await a.sub()).status, 'active');
  assert.equal((await a.sub()).gatewaySubscriptionId, c.assinatura);
  await acao('falhar', { metodo: 'POST', caminho: '/v1/refunds' });
  assert.equal((await devolver(a, c.cobranca)).status, 502);
  assert.equal((await a.sub()).status, 'active', 'sem dinheiro devolvido, sem corte');
});

await caso('admin: dias, cortesia, data, nota interna e auditoria; nada disso vira receita', async () => {
  const a = await novoAluno('cortesia');
  assert.equal((await agir(a, 'EXTEND_DAYS', { dias: 10 })).ok, true);
  assert.equal((await a.sub()).status, 'trialing', 'teste prorrogado continua sendo teste');
  perto(await a.dias(), 15);
  assert.equal((await agir(a, 'GRANT_PLAN', { planId: 'mensal' })).ok, true);
  const s = await a.sub();
  assert.equal(s.gatewayProvider, 'manual_admin');
  assert.equal(s.lastPaymentAt, undefined);
  const nota = await agir(a, 'UPDATE_NOTE', { nota: 'Cliente pediu ajuda por telefone' });
  assert.equal(nota.ok, true);
  assert.equal((await lerDoc(`adminNotes/${a.uid}`)).nota, 'Cliente pediu ajuda por telefone');
  assert.doesNotMatch((await a.sub()).notes || '', /telefone/, 'o aluno não recebe a nota');
  const logs = await post(`${DOCS}:runQuery`, { structuredQuery: { from: [{ collectionId: 'admin_audit_logs' }],
    where: { fieldFilter: { field: { fieldPath: 'targetUid' }, op: 'EQUAL', value: { stringValue: a.uid } } } } }, dono);
  assert.equal(Object.values(logs).filter(l => l?.document).length, 3);
});

await caso('permissões: aluno e visitante não usam as rotas do admin', async () => {
  const a = await novoAluno('curioso');
  for (const [caminho, corpo] of [['subscriptions/action', { acao: 'GRANT_PERMANENT', targetUid: a.uid, targetEmail: a.email }], ['refund', { uid: a.uid, cobrancaId: 'ch_1', motivo: 'teste' }]]) {
    assert.equal((await post(`${APP}/api/admin/${caminho}`, corpo, a.token)).status, 403);
    assert.equal((await post(`${APP}/api/admin/${caminho}`, corpo)).status, 401);
  }
  for (const caminho of [`payments?uid=${a.uid}`, 'revenue']) {
    assert.equal((await fetch(`${APP}/api/admin/${caminho}`, { headers: a.token })).status, 403);
  }
  assert.equal((await post(`${APP}/api/billing/refund-request`, { motivo: 'nunca paguei' }, a.token)).status, 409);
  assert.equal((await a.sub()).status, 'trialing');
});

await caso('receita: soma o recebido e o devolvido do mês', async () => {
  const antes = await (await fetch(`${APP}/api/admin/revenue`, { headers: admin.token })).json();
  const a = await novoAluno('receita');
  const c = await a.comprar('mensal', 'PIX');
  await devolver(a, c.cobranca, 990);
  await acao('enviar_pendentes');
  const depois = await (await fetch(`${APP}/api/admin/revenue`, { headers: admin.token })).json();
  assert.equal(depois.meses.length, 6);
  assert.equal(depois.meses.at(-1).recebidoCentavos - antes.meses.at(-1).recebidoCentavos, 3990);
  assert.equal(depois.meses.at(-1).devolvidoCentavos - antes.meses.at(-1).devolvidoCentavos, 990);
});

console.log(`PASS ${feitos.length} casos de cobrança:\n - ${feitos.join('\n - ')}`);
