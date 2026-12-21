// node --import tsx scripts/firestore-emulator.mjs (emulator: demo-meta, port 8811, firestore.rules)
import assert from 'node:assert/strict';
import { initializeApp, deleteApp } from 'firebase/app';
import { connectFirestoreEmulator, doc, getDocFromServer, getFirestore, runTransaction,
  serverTimestamp, setDoc, setLogLevel, terminate } from 'firebase/firestore';
import { documentoProgresso, lerProgresso, reconciliarProgresso } from '../src/utils/cloudProgress.ts';
import { extrairAtualizacaoAssinaturaStripe, gravarAssinatura } from '../src/utils/stripeWebhookSync.ts';

const projectId = 'demo-meta';
const port = Number(process.env.DEMO_FIRESTORE_PORT || 8811);
const config = { projectId, databaseId: '(default)' };
const contas = [];
setLogLevel('silent');
function conectar(uid) {
  const app = initializeApp({ projectId }, uid);
  const db = getFirestore(app);
  connectFirestoreEmulator(db, '127.0.0.1', port, {
    mockUserToken: { sub: uid, email: `${uid}@example.org`, email_verified: true },
  });
  contas.push({ app, db });
  return db;
}
const uid = `aluno_${Date.now()}`;
const a = conectar(uid);
const b = conectar(`outro_${uid}`);
const original = globalThis.fetch;
try {
  const progresso = doc(a, 'progress', uid);
  const inicial = lerProgresso({ concursoAtivoId: 'pcma-investigador', xpTotal: 950, questoesFavoritas: ['x'] });
  const documento = dados => ({ uid, ...documentoProgresso(dados), updatedAt: serverTimestamp() });
  await setDoc(progresso, documento(inicial));
  await runTransaction(a, async tx => {
    const remoto = lerProgresso((await tx.get(progresso)).data());
    const local = lerProgresso({ concursoAtivoId: 'pcma-investigador', xpTotal: 80, questoesFavoritas: ['x', 'y'] });
    tx.set(progresso, documento(reconciliarProgresso(remoto, local, inicial)));
  });
  const salvo = (await getDocFromServer(progresso)).data();
  assert.equal(salvo.xpTotal, 950);
  assert.ok(!Object.hasOwn(salvo, 'geracao'));
  assert.deepEqual(salvo.questoesFavoritas, ['x', 'y']);
  const negado = { code: 'permission-denied' };
  await assert.rejects(getDocFromServer(doc(b, 'progress', uid)), negado);
  if (process.env.DEMO_LEGACY_RULES === '1') {
    await assert.rejects(setDoc(progresso, documento({ ...inicial, geracao: 'reset', xpTotal: 0 })), negado);
    assert.equal((await getDocFromServer(progresso)).data().xpTotal, 950);
  } else for (const [geracao, xpTotal] of [['reset', 0], ['restauracao', 42]]) {
    const atual = lerProgresso({ geracao, xpTotal, concursoAtivoId: inicial.concursoAtivoId });
    for (const local of [atual, inicial]) {
      await runTransaction(a, async tx => {
        const remoto = lerProgresso((await tx.get(progresso)).data());
        const base = geracao === 'reset' ? '' : 'reset';
        const dados = reconciliarProgresso(remoto, local, inicial, local === atual ? base : undefined);
        tx.set(progresso, documento(dados));
      });
    }
    assert.deepEqual(lerProgresso((await getDocFromServer(progresso)).data()), atual);
    await assert.rejects(setDoc(progresso, documento(inicial)), negado);
    await assert.rejects(setDoc(progresso, { ...documento(inicial), geracao: '' }), negado);
  }
  const assinatura = doc(a, 'subscriptions', uid);
  const fim = new Date(Date.now() + 7 * 86400000);
  await setDoc(assinatura, { uid, email: `${uid}@example.org`, status: 'trialing', planId: 'trial',
    gatewayProvider: 'none', trialEndsAt: fim, accessUntil: fim,
    createdAt: serverTimestamp(), updatedAt: serverTimestamp() });
  globalThis.fetch = (url, opts) => {
    const destino = new URL(url);
    assert.equal(destino.hostname, 'firestore.googleapis.com');
    return original(`http://127.0.0.1:${port}${destino.pathname}`, opts);
  };
  const evento = extrairAtualizacaoAssinaturaStripe({
    type: 'checkout.session.async_payment_succeeded', id: `evt_${uid}`,
    data: { object: { id: `cs_${uid}`, mode: 'payment', payment_status: 'paid',
      metadata: { uid, planId: 'mensal' } } },
  });
  const enviar = () => gravarAssinatura(evento, config, 'owner');
  const resultados = await Promise.all([enviar(), enviar(), enviar()]);
  assert.equal(resultados.filter(r => r.synced).length, 1);
  assert.equal((await enviar()).reason, 'duplicate');
  globalThis.fetch = original;
  const pago = (await getDocFromServer(assinatura)).data();
  assert.equal(pago.status, 'active');
  assert.equal(pago.planId, 'mensal');
  assert.ok(pago.accessUntil.toMillis() > Date.now() + 29 * 86400000);
  assert.ok(pago.accessUntil.toMillis() < Date.now() + 38 * 86400000);
  const recibo = doc(a, 'stripeReceipts', evento.comprovanteId);
  await assert.rejects(getDocFromServer(recibo), negado);
  await assert.rejects(setDoc(recibo, { receivedAt: serverTimestamp() }), negado);
  console.log('PASS: progress transaction, account isolation, trial, concurrent Pix, retry, private receipt');
} finally {
  globalThis.fetch = original;
  await Promise.all(contas.map(async ({ app, db }) => { await terminate(db); await deleteApp(app); }));
}
