// Stripe falsa e com estado, para testar cobrança sem dinheiro real.
// Guarda clientes, assinaturas e cobranças, responde às rotas que o server.ts usa e envia webhooks assinados.
//
// Controle (só em 127.0.0.1):
//   GET  /__qa/requisicoes  o que o servidor pediu à "Stripe"
//   POST /__qa/limpar       esvazia essa lista
//   GET  /__qa/estado       clientes, assinaturas e cobranças
//   POST /__qa/acao         { "acao": "...", ... } simula o que acontece do lado da Stripe (veja ACOES)
import http from 'node:http';
import crypto from 'node:crypto';

export const CHAVE_QA = 'sk_test_qa_local';
export const SEGREDO_WEBHOOK_QA = 'whsec_qa_local';
const DIA = 86400;

export function assinarWebhookQa(payload, segredo = SEGREDO_WEBHOOK_QA) {
  const t = Math.floor(Date.now() / 1000);
  const v1 = crypto.createHmac('sha256', segredo).update(`${t}.${payload}`).digest('hex');
  return `t=${t},v1=${v1}`;
}

const PLANOS = {
  mensal: { preco: 'price_1UonGJI23XhiiTa8cTBInRxf', produto: 'prod_VqUExyuPIeHvC7', centavos: 3990, dias: 30, recorrencia: { interval: 'month', interval_count: 1 } },
  trimestral: { preco: 'price_1UonGKI23XhiiTa8YLDuLG2k', produto: 'prod_VqUETfBqoaqizy', centavos: 8970, dias: 90, recorrencia: { interval: 'month', interval_count: 3 } },
  anual: { preco: 'price_1UonGLI23XhiiTa8u1WXiFHf', produto: 'prod_VqUEmBSm6AAckb', centavos: 23880, dias: 365, recorrencia: { interval: 'year', interval_count: 1 } },
};
const precoStripe = nome => ({
  object: 'price', id: PLANOS[nome].preco, product: PLANOS[nome].produto, lookup_key: `metaconcursos_${nome}`,
  unit_amount: PLANOS[nome].centavos, recurring: PLANOS[nome].recorrencia, active: true, currency: 'brl', type: 'recurring',
});

const novoId = prefixo => `${prefixo}_${crypto.randomBytes(9).toString('hex')}`;
const agoraSeg = () => Math.floor(Date.now() / 1000);

/** Converte "a[b][c]=1" do corpo form-urlencoded em objeto. */
export function lerFormulario(texto) {
  const raiz = {};
  for (const [chave, valor] of new URLSearchParams(texto)) {
    const partes = chave.replace(/\]/g, '').split('[');
    let alvo = raiz;
    for (const parte of partes.slice(0, -1)) alvo = alvo[parte] ??= {};
    alvo[partes.at(-1)] = valor;
  }
  return raiz;
}

export function criarStripeFalsa({ urlWebhook }) {
  const requisicoes = [];
  const clientes = new Map();
  const sessoes = new Map();
  const assinaturas = new Map();
  const cobrancas = new Map();
  const idempotencia = new Map();
  const entregas = [];
  const falhas = { proximas: [] };

  async function enviar(type, object, { criado = agoraSeg(), id = novoId('evt'), segredo } = {}) {
    const payload = JSON.stringify({ id, type, created: criado, api_version: '2026-01-28.clover', data: { object } });
    const resp = await fetch(urlWebhook, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Stripe-Signature': assinarWebhookQa(payload, segredo) },
      body: payload,
    });
    const entrega = { id, type, status: resp.status, resposta: await resp.json().catch(() => null), object, criado };
    entregas.push(entrega);
    return entrega;
  }

  const verAssinatura = s => ({
    id: s.id, object: 'subscription', customer: s.cliente, status: s.status, metadata: s.metadata,
    cancel_at_period_end: s.cancelaNoFim, cancel_at: s.cancelaNoFim ? s.fim : null, canceled_at: s.canceladaEm ?? null,
    items: { data: [{ current_period_start: s.inicio, current_period_end: s.fim, price: precoStripe(s.plano) }] },
  });
  const verCobranca = c => ({
    id: c.id, object: 'charge', customer: c.cliente, amount: c.centavos, amount_refunded: c.devolvido, refunded: c.devolvido >= c.centavos,
    currency: 'brl', status: c.status, disputed: c.contestada, created: c.criado, metadata: c.metadata,
    failure_message: c.status === 'failed' ? 'Seu cartão foi recusado.' : null,
    payment_method_details: c.metodo === 'pix' ? { type: 'pix', pix: {} } : { type: 'card', card: { last4: '4242' } },
    receipt_url: `https://pay.stripe.com/receipts/qa/${c.id}`,
  });
  const verFatura = (s, motivo, linhas) => ({
    id: novoId('in'), object: 'invoice', customer: s.cliente, billing_reason: motivo,
    parent: { subscription_details: { subscription: s.id, metadata: s.metadata } },
    lines: { data: linhas.map(l => ({ amount: l.centavos, period: { start: l.inicio, end: l.fim }, pricing: { price_details: { price: PLANOS[l.plano].preco, product: PLANOS[l.plano].produto } } })) },
  });
  const cobrar = (cliente, centavos, metodo, { status = 'succeeded', criado = agoraSeg(), metadata = {} } = {}) => {
    const c = { id: novoId('ch'), cliente, centavos, devolvido: 0, contestada: false, metodo, status, criado, metadata };
    cobrancas.set(c.id, c);
    return c;
  };
  const exigir = (mapa, id, nome) => {
    const item = mapa.get(id);
    if (!item) throw Object.assign(new Error(`No such ${nome}: '${id}'`), { status: 404, code: 'resource_missing' });
    return item;
  };

  function devolver(chargeId, centavos) {
    const c = exigir(cobrancas, chargeId, 'charge');
    const restante = c.centavos - c.devolvido;
    if (restante <= 0) throw Object.assign(new Error('Charge has already been refunded.'), { status: 400, code: 'charge_already_refunded' });
    const valor = centavos ?? restante;
    if (valor > restante) throw Object.assign(new Error('Refund amount is greater than unrefunded amount'), { status: 400 });
    c.devolvido += valor;
    return { id: novoId('re'), object: 'refund', status: c.metodo === 'pix' ? 'pending' : 'succeeded', amount: valor, charge: verCobranca(c) };
  }

  const ACOES = {
    /** Aluno conclui o Checkout. diasAtras recua a compra no tempo. */
    async pagar({ sessao, diasAtras = 0 }) {
      const s = exigir(sessoes, sessao, 'checkout session');
      if (s.status !== 'open') throw Object.assign(new Error(`checkout já está ${s.status}`), { status: 400 });
      const criado = agoraSeg() - diasAtras * DIA;
      const { uid, email, planId } = s.metadata;
      const cliente = s.pedido.customer || novoId('cus');
      clientes.set(cliente, { id: cliente, email, metadata: {} });
      Object.assign(s, { status: 'complete', payment_status: 'paid', customer: cliente });
      const plano = PLANOS[planId];
      if (s.mode === 'payment') {
        const c = cobrar(cliente, plano.centavos, 'pix', { criado, metadata: s.pedido.payment_intent_data?.metadata });
        const entrega = await enviar('checkout.session.completed', verSessao(s), { criado });
        return { cliente, cobranca: c.id, entregas: [entrega] };
      }
      const sub = {
        id: novoId('sub'), cliente, plano: planId, status: 'active', cancelaNoFim: false,
        metadata: { ...s.pedido.subscription_data?.metadata }, inicio: criado, fim: criado + plano.dias * DIA,
      };
      assinaturas.set(sub.id, sub);
      s.subscription = sub.id;
      const c = cobrar(cliente, plano.centavos, 'card', { criado });
      // A Stripe não garante a ordem: aqui a criação chega antes do pagamento.
      const lista = [
        await enviar('customer.subscription.created', { ...verAssinatura(sub), status: 'incomplete' }, { criado }),
        await enviar('invoice.payment_succeeded', verFatura(sub, 'subscription_create', [{ centavos: plano.centavos, inicio: sub.inicio, fim: sub.fim, plano: planId }]), { criado }),
        await enviar('customer.subscription.updated', verAssinatura(sub), { criado }),
        await enviar('checkout.session.completed', verSessao(s), { criado }),
      ];
      return { cliente, assinatura: sub.id, cobranca: c.id, entregas: lista, uid };
    },
    async expirar_checkout({ sessao }) {
      const s = exigir(sessoes, sessao, 'checkout session');
      s.status = 'expired';
      return { entregas: [await enviar('checkout.session.expired', verSessao(s))] };
    },
    /** Fim do período: a Stripe avisa o novo ciclo e depois tenta cobrar. */
    async renovar({ assinatura, ok = true, soAviso = false }) {
      const s = exigir(assinaturas, assinatura, 'subscription');
      const plano = PLANOS[s.plano];
      s.inicio = agoraSeg();
      s.fim = s.inicio + plano.dias * DIA;
      const lista = [await enviar('customer.subscription.updated', verAssinatura(s))];
      if (soAviso) return { entregas: lista };
      const c = cobrar(s.cliente, plano.centavos, 'card', { status: ok ? 'succeeded' : 'failed' });
      const linhas = [{ centavos: plano.centavos, inicio: s.inicio, fim: s.fim, plano: s.plano }];
      if (ok) {
        lista.push(await enviar('invoice.payment_succeeded', verFatura(s, 'subscription_cycle', linhas)));
      } else {
        s.status = 'past_due';
        lista.push(await enviar('invoice.payment_failed', verFatura(s, 'subscription_cycle', linhas)));
        lista.push(await enviar('customer.subscription.updated', verAssinatura(s)));
      }
      return { cobranca: c.id, entregas: lista };
    },
    /** Aluno troca o cartão no Portal e paga a fatura em aberto. */
    async regularizar({ assinatura }) {
      const s = exigir(assinaturas, assinatura, 'subscription');
      s.status = 'active';
      const plano = PLANOS[s.plano];
      const c = cobrar(s.cliente, plano.centavos, 'card');
      return { cobranca: c.id, entregas: [
        await enviar('invoice.payment_succeeded', verFatura(s, 'subscription_cycle', [{ centavos: plano.centavos, inicio: s.inicio, fim: s.fim, plano: s.plano }])),
        await enviar('customer.subscription.updated', verAssinatura(s)),
      ] };
    },
    /** Subir de plano no Portal: cobra a diferença na hora e abre um período novo. */
    async trocar_plano({ assinatura, plano: novo }) {
      const s = exigir(assinaturas, assinatura, 'subscription');
      const antigo = s.plano;
      const fimAntigo = s.fim;
      s.plano = novo;
      s.inicio = agoraSeg();
      s.fim = s.inicio + PLANOS[novo].dias * DIA;
      const centavos = PLANOS[novo].centavos - PLANOS[antigo].centavos;
      const c = cobrar(s.cliente, Math.max(centavos, 50), 'card');
      return { cobranca: c.id, entregas: [
        await enviar('customer.subscription.updated', verAssinatura(s)),
        await enviar('invoice.payment_succeeded', verFatura(s, 'subscription_update', [
          { centavos: -PLANOS[antigo].centavos, inicio: s.inicio, fim: fimAntigo, plano: antigo },
          { centavos: PLANOS[novo].centavos, inicio: s.inicio, fim: s.fim, plano: novo },
        ])),
      ] };
    },
    async cancelar_no_fim({ assinatura, desfazer = false }) {
      const s = exigir(assinaturas, assinatura, 'subscription');
      s.cancelaNoFim = !desfazer;
      return { entregas: [await enviar('customer.subscription.updated', verAssinatura(s))] };
    },
    /** A Stripe desiste de cobrar, ou o período cancelado termina. */
    async encerrar({ assinatura }) {
      const s = exigir(assinaturas, assinatura, 'subscription');
      s.status = 'canceled';
      s.canceladaEm = agoraSeg();
      return { entregas: [await enviar('customer.subscription.deleted', verAssinatura(s))] };
    },
    /** Reembolso feito fora do app, no painel da Stripe. */
    async reembolsar({ cobranca, centavos }) {
      const r = devolver(cobranca, centavos);
      return { reembolso: r.id, entregas: [await enviar('charge.refunded', verCobranca(cobrancas.get(cobranca)))] };
    },
    async reembolso_falhou({ cobranca, centavos }) {
      const c = exigir(cobrancas, cobranca, 'charge');
      c.devolvido -= centavos ?? c.devolvido;
      return { entregas: [await enviar('refund.failed', { id: novoId('re'), object: 'refund', charge: cobranca, amount: centavos ?? c.centavos, status: 'failed' })] };
    },
    async contestar({ cobranca, status = 'needs_response', fechar = false }) {
      const c = exigir(cobrancas, cobranca, 'charge');
      c.contestada = !fechar || status !== 'won';
      return { entregas: [await enviar(fechar ? 'charge.dispute.closed' : 'charge.dispute.created',
        { id: novoId('dp'), object: 'dispute', charge: cobranca, amount: c.centavos, reason: 'fraudulent', status })] };
    },
    /** Reenvia uma entrega já feita, com o mesmo id: a Stripe repete eventos. */
    async repetir({ evento }) {
      const e = entregas.find(x => x.id === evento);
      return { entregas: [await enviar(e.type, e.object, { id: e.id, criado: e.criado })] };
    },
    async assinatura_falsa({ uid, email }) {
      return { entregas: [await enviar('checkout.session.completed',
        { id: novoId('cs_test'), mode: 'payment', payment_status: 'paid', customer: 'cus_falso', metadata: { uid, email, planId: 'anual', duracaoDias: '365' } },
        { segredo: 'whsec_errado' })] };
    },
    /** A próxima chamada do servidor que casar com o método e o começo do caminho responde 500. */
    async falhar({ metodo, caminho, vezes = 1 }) {
      for (let i = 0; i < vezes; i++) falhas.proximas.push({ metodo, caminho });
      return {};
    },
    async enviar_pendentes() {
      const pendentes = aguardando.splice(0);
      const feitas = [];
      for (const p of pendentes) feitas.push(await enviar(p.type, p.object));
      return { entregas: feitas };
    },
  };
  // Eventos que a Stripe geraria pelas chamadas do próprio servidor (reembolso e cancelamento pelo admin).
  const aguardando = [];
  const verSessao = ({ pedido, ...s }) => s;

  const lerCorpo = req => new Promise(resolve => {
    let dados = '';
    req.on('data', c => { dados += c; });
    req.on('end', () => resolve(dados));
  });

  return http.createServer(async (req, res) => {
    const responder = (status, corpo) => {
      res.writeHead(status, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify(corpo));
    };
    const url = new URL(req.url, `http://${req.headers.host}`);
    const corpo = await lerCorpo(req);
    const listar = data => responder(200, { object: 'list', data, has_more: false });
    try {
      if (url.pathname === '/__qa/requisicoes') return responder(200, requisicoes);
      if (url.pathname === '/__qa/limpar') { requisicoes.length = 0; return responder(200, { ok: true }); }
      if (url.pathname === '/__qa/estado') {
        return responder(200, { clientes: [...clientes.values()], assinaturas: [...assinaturas.values()], cobrancas: [...cobrancas.values()] });
      }
      if (url.pathname === '/__qa/acao') {
        const { acao, ...dados } = JSON.parse(corpo);
        if (!ACOES[acao]) return responder(400, { erro: `ação desconhecida: ${acao}` });
        return responder(200, await ACOES[acao](dados));
      }
      if (req.headers.authorization !== `Bearer ${CHAVE_QA}`) {
        return responder(401, { error: { message: 'Invalid API Key provided' } });
      }

      const params = lerFormulario(corpo);
      requisicoes.push({ metodo: req.method, caminho: url.pathname, query: url.search, params });
      const falha = falhas.proximas.findIndex(f => f.metodo === req.method && url.pathname.startsWith(f.caminho));
      if (falha >= 0) {
        falhas.proximas.splice(falha, 1);
        return responder(500, { error: { message: 'Falha simulada', code: 'api_error' } });
      }
      const chave = req.headers['idempotency-key'];
      const anterior = chave && idempotencia.get(chave);
      if (anterior && anterior.corpo !== corpo) {
        throw Object.assign(new Error('Keys for idempotent requests can only be used with the same parameters'), { status: 400, code: 'idempotency_error' });
      }
      if (anterior) return responder(200, anterior.resposta);
      const guardar = resposta => { if (chave) idempotencia.set(chave, { corpo, resposta }); return responder(200, resposta); };
      const [, , recurso, id, sub] = url.pathname.split('/').map(decodeURIComponent);
      const rota = `${req.method} ${recurso}${id ? '/:id' : ''}`;

      if (rota === 'GET prices') {
        const chaves = url.searchParams.getAll('lookup_keys[]');
        return listar(Object.keys(PLANOS).map(precoStripe).filter(p => chaves.includes(p.lookup_key)));
      }
      if (req.method === 'POST' && url.pathname === '/v1/checkout/sessions') {
        const s = {
          id: novoId('cs_test'), object: 'checkout.session', status: 'open', payment_status: 'unpaid', mode: params.mode,
          client_reference_id: params.client_reference_id, metadata: params.metadata, customer: params.customer ?? null, pedido: params,
        };
        sessoes.set(s.id, s);
        return guardar({ ...verSessao(s), url: `https://checkout.stripe.com/c/pay/${s.id}` });
      }
      if (req.method === 'GET' && recurso === 'checkout' && sub) return responder(200, verSessao(exigir(sessoes, sub, 'checkout session')));
      if (req.method === 'POST' && url.pathname === '/v1/billing_portal/sessions') {
        exigir(clientes, params.customer, 'customer');
        return responder(200, { id: 'bps_qa', url: `https://billing.stripe.com/p/session/test_${params.flow_data?.type || 'home'}` });
      }
      if (rota === 'GET customers') {
        return listar([...clientes.values()].filter(c => c.email === url.searchParams.get('email')));
      }
      if (rota === 'GET subscriptions') {
        return listar([...assinaturas.values()].filter(s => s.cliente === url.searchParams.get('customer')).map(verAssinatura));
      }
      if (rota === 'GET subscriptions/:id') return responder(200, verAssinatura(exigir(assinaturas, id, 'subscription')));
      if (rota === 'POST subscriptions/:id') {
        const s = exigir(assinaturas, id, 'subscription');
        Object.assign(s.metadata, params.metadata);
        return responder(200, verAssinatura(s));
      }
      if (rota === 'DELETE subscriptions/:id') {
        const s = exigir(assinaturas, id, 'subscription');
        if (s.status === 'canceled') throw Object.assign(new Error('No such subscription'), { status: 404, code: 'resource_missing' });
        s.status = 'canceled';
        s.canceladaEm = agoraSeg();
        aguardando.push({ type: 'customer.subscription.deleted', object: verAssinatura(s) });
        return responder(200, verAssinatura(s));
      }
      if (rota === 'GET charges') {
        const cliente = url.searchParams.get('customer');
        const desde = Number(url.searchParams.get('created[gte]') || 0);
        return listar([...cobrancas.values()].filter(c => (!cliente || c.cliente === cliente) && c.criado >= desde)
          .sort((a, b) => b.criado - a.criado).map(verCobranca));
      }
      if (rota === 'GET charges/:id') return responder(200, verCobranca(exigir(cobrancas, id, 'charge')));
      if (rota === 'POST refunds') {
        const r = devolver(params.charge, params.amount ? Number(params.amount) : undefined);
        aguardando.push({ type: 'charge.refunded', object: r.charge });
        return guardar(r);
      }
      return responder(404, { error: { message: `QA: rota não simulada ${req.method} ${url.pathname}` } });
    } catch (erro) {
      return responder(erro.status || 500, { error: { message: erro.message, code: erro.code } });
    }
  });
}
