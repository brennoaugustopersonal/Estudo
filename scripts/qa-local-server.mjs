// Servidor de QA local: roda o server.ts real contra os emuladores do Firebase e um Stripe falso.
// Nada aqui vai para produção; o server.ts não é alterado.
//
// 1) firebase emulators:start --only auth,firestore --project project-48b17cfc-8cdf-4f11-847
// 2) VITE_FIREBASE_EMULATORS=true npm run build
// 3) node --import tsx scripts/qa-local-server.mjs
//
// Stripe falsa em http://127.0.0.1:12111, com os comandos descritos em qa-stripe-falsa.mjs.
// Roteiro completo de cobrança: node scripts/qa-cobranca.mjs
import crypto from 'node:crypto';
import { CHAVE_QA, SEGREDO_WEBHOOK_QA, criarStripeFalsa } from './qa-stripe-falsa.mjs';

const PORTA_STRIPE = Number(process.env.QA_STRIPE_PORT || 12111);
const FIRESTORE = process.env.FIRESTORE_EMULATOR_HOST || '127.0.0.1:8080';
const AUTH = process.env.FIREBASE_AUTH_EMULATOR_HOST || '127.0.0.1:9099';

const { privateKey } = crypto.generateKeyPairSync('rsa', { modulusLength: 2048 });
process.env.NODE_ENV ||= 'production';
process.env.PORT ||= '3000';
process.env.STRIPE_SECRET_KEY = CHAVE_QA;
process.env.STRIPE_WEBHOOK_SECRET = SEGREDO_WEBHOOK_QA;
process.env.VITE_STRIPE_PUBLISHABLE_KEY = 'pk_test_qa_local';
process.env.FIREBASE_METACONCURSOS_SERVICE_ACCOUNT_JSON = JSON.stringify({
  type: 'service_account',
  project_id: 'project-48b17cfc-8cdf-4f11-847',
  client_email: 'qa-local@project-48b17cfc-8cdf-4f11-847.iam.gserviceaccount.com',
  private_key: privateKey.export({ type: 'pkcs8', format: 'pem' }),
});

criarStripeFalsa({ urlWebhook: `http://127.0.0.1:${process.env.PORT}/api/billing/webhook/stripe` }).listen(PORTA_STRIPE, '127.0.0.1');

// ---------------- Redirecionamento do fetch do servidor ----------------
const fetchOriginal = globalThis.fetch;
globalThis.fetch = async (entrada, opcoes) => {
  const alvo = new URL(entrada instanceof Request ? entrada.url : entrada);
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

await import('../server.ts');
console.log(`[QA] Stripe falso em http://127.0.0.1:${PORTA_STRIPE}`);
