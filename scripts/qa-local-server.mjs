// Servidor de QA local: roda o server.ts real contra os emuladores do Firebase e um Stripe falso.
// Nada aqui vai para produção; o server.ts não é alterado.
//
// 1) firebase emulators:start --only auth,firestore --project project-48b17cfc-8cdf-4f11-847
// 2) VITE_FIREBASE_EMULATORS=true npm run build
// 3) node --import tsx scripts/qa-local-server.mjs
//
// Stripe falso em http://127.0.0.1:12111. GET /__qa/requisicoes lista o que o servidor enviou à "Stripe".
// Webhooks: assine com STRIPE_WEBHOOK_SECRET=whsec_qa_local (veja assinarWebhookQa abaixo).
import http from 'node:http';
import crypto from 'node:crypto';

const PORTA_STRIPE = Number(process.env.QA_STRIPE_PORT || 12111);
const FIRESTORE = process.env.FIRESTORE_EMULATOR_HOST || '127.0.0.1:8080';
const AUTH = process.env.FIREBASE_AUTH_EMULATOR_HOST || '127.0.0.1:9099';

const { privateKey } = crypto.generateKeyPairSync('rsa', { modulusLength: 2048 });
process.env.NODE_ENV ||= 'production';
process.env.PORT ||= '3000';
process.env.STRIPE_SECRET_KEY = 'sk_test_qa_local';
process.env.STRIPE_WEBHOOK_SECRET = 'whsec_qa_local';
process.env.VITE_STRIPE_PUBLISHABLE_KEY = 'pk_test_qa_local';
process.env.FIREBASE_METACONCURSOS_SERVICE_ACCOUNT_JSON = JSON.stringify({
  type: 'service_account',
  project_id: 'project-48b17cfc-8cdf-4f11-847',
  client_email: 'qa-local@project-48b17cfc-8cdf-4f11-847.iam.gserviceaccount.com',
  private_key: privateKey.export({ type: 'pkcs8', format: 'pem' }),
});

// ---------------- Stripe falso ----------------
const requisicoes = [];
const sessoes = new Map();
const catalogo = [
  { id: 'price_1UonGJI23XhiiTa8cTBInRxf', product: 'prod_VqUExyuPIeHvC7', lookup_key: 'metaconcursos_mensal', unit_amount: 3990, recurring: { interval: 'month', interval_count: 1 } },
  { id: 'price_1UonGKI23XhiiTa8YLDuLG2k', product: 'prod_VqUETfBqoaqizy', lookup_key: 'metaconcursos_trimestral', unit_amount: 8970, recurring: { interval: 'month', interval_count: 3 } },
  { id: 'price_1UonGLI23XhiiTa8u1WXiFHf', product: 'prod_VqUEmBSm6AAckb', lookup_key: 'metaconcursos_anual', unit_amount: 23880, recurring: { interval: 'year', interval_count: 1 } },
].map(p => ({ object: 'price', active: true, currency: 'brl', type: 'recurring', ...p }));

const lerCorpo = req => new Promise(resolve => {
  let dados = '';
  req.on('data', c => { dados += c; });
  req.on('end', () => resolve(dados));
});
const json = (res, status, corpo) => {
  res.writeHead(status, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify(corpo));
};

http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);
  const corpo = await lerCorpo(req);
  if (url.pathname === '/__qa/requisicoes') return json(res, 200, requisicoes);
  if (url.pathname === '/__qa/limpar') { requisicoes.length = 0; return json(res, 200, { ok: true }); }
  if (req.headers.authorization !== 'Bearer sk_test_qa_local') {
    return json(res, 401, { error: { message: 'Invalid API Key provided' } });
  }
  const params = Object.fromEntries(new URLSearchParams(corpo));
  requisicoes.push({ metodo: req.method, caminho: url.pathname, query: url.search, params });

  if (req.method === 'GET' && url.pathname === '/v1/prices') {
    const chaves = url.searchParams.getAll('lookup_keys[]');
    return json(res, 200, { object: 'list', data: catalogo.filter(p => chaves.includes(p.lookup_key)) });
  }
  if (req.method === 'POST' && url.pathname === '/v1/checkout/sessions') {
    const id = `cs_test_${crypto.randomBytes(8).toString('hex')}`;
    const metadata = Object.fromEntries(Object.entries(params)
      .filter(([k]) => k.startsWith('metadata[')).map(([k, v]) => [k.slice(9, -1), v]));
    sessoes.set(id, { id, status: 'complete', payment_status: 'paid', client_reference_id: params.client_reference_id, metadata, mode: params.mode });
    return json(res, 200, { id, url: `https://checkout.stripe.com/c/pay/${id}` });
  }
  if (req.method === 'GET' && url.pathname.startsWith('/v1/checkout/sessions/')) {
    const sessao = sessoes.get(decodeURIComponent(url.pathname.split('/').pop()));
    return sessao ? json(res, 200, sessao) : json(res, 404, { error: { message: 'No such checkout session' } });
  }
  if (req.method === 'POST' && url.pathname === '/v1/billing_portal/sessions') {
    return json(res, 200, { id: 'bps_qa', url: `https://billing.stripe.com/p/session/test_${params['flow_data[type]'] || 'home'}` });
  }
  if (req.method === 'POST' && url.pathname.startsWith('/v1/subscriptions/')) {
    return json(res, 200, { id: url.pathname.split('/').pop(), object: 'subscription' });
  }
  if (req.method === 'GET' && url.pathname === '/v1/customers') return json(res, 200, { object: 'list', data: [] });
  if (req.method === 'GET' && url.pathname === '/v1/subscriptions') return json(res, 200, { object: 'list', data: [] });
  return json(res, 404, { error: { message: `QA: rota não simulada ${req.method} ${url.pathname}` } });
}).listen(PORTA_STRIPE, '127.0.0.1');

// ---------------- Redirecionamento do fetch do servidor ----------------
const fetchOriginal = globalThis.fetch;
globalThis.fetch = async (entrada, opcoes) => {
  const alvo = new URL(typeof entrada === 'string' ? entrada : entrada.url);
  if (alvo.hostname === 'api.stripe.com') {
    return fetchOriginal(`http://127.0.0.1:${PORTA_STRIPE}${alvo.pathname}${alvo.search}`, opcoes);
  }
  if (alvo.hostname === 'oauth2.googleapis.com') {
    return new Response(JSON.stringify({ access_token: 'owner', expires_in: 3600 }), {
      status: 200, headers: { 'Content-Type': 'application/json' },
    });
  }
  if (alvo.hostname === 'firestore.googleapis.com') {
    return fetchOriginal(`http://${FIRESTORE}${alvo.pathname}${alvo.search}`, opcoes);
  }
  if (alvo.hostname === 'identitytoolkit.googleapis.com') {
    return fetchOriginal(`http://${AUTH}/identitytoolkit.googleapis.com${alvo.pathname}${alvo.search}`, opcoes);
  }
  return fetchOriginal(entrada, opcoes);
};

export function assinarWebhookQa(payload, segredo = 'whsec_qa_local') {
  const t = Math.floor(Date.now() / 1000);
  const v1 = crypto.createHmac('sha256', segredo).update(`${t}.${payload}`).digest('hex');
  return `t=${t},v1=${v1}`;
}

await import('../server.ts');
console.log(`[QA] Stripe falso em http://127.0.0.1:${PORTA_STRIPE}`);
