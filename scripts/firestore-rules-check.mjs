// Verifica a separação de permissões aluno × admin nas firestore.rules, no banco nomeado.
// Uso: firebase emulators:start --only firestore (firebase.json deste repo, porta 8080)
//      node --import tsx scripts/firestore-rules-check.mjs
import assert from 'node:assert/strict';
import { initializeApp, deleteApp } from 'firebase/app';
import {
  connectFirestoreEmulator, collection, doc, getDocFromServer, getDocsFromServer, getFirestore,
  serverTimestamp, setDoc, setLogLevel, terminate, updateDoc, deleteDoc, Timestamp,
} from 'firebase/firestore';

const firebaseJson = JSON.parse(await import('node:fs').then(fs => fs.readFileSync('firebase.json', 'utf8')));
const databaseId = firebaseJson.firestore[0].database;
const projectId = process.env.RULES_PROJECT_ID || 'project-48b17cfc-8cdf-4f11-847';
const port = Number(process.env.FIRESTORE_EMULATOR_PORT || 8080);
const ADMIN_EMAIL = 'brennoaugusto2012@gmail.com';
const negado = { code: 'permission-denied' };
const contas = [];
setLogLevel('silent');

function conectar(nome, token) {
  const app = initializeApp({ projectId, apiKey: 'emulador' }, `${nome}_${Date.now()}`);
  const db = getFirestore(app, databaseId);
  connectFirestoreEmulator(db, '127.0.0.1', port, { mockUserToken: token });
  contas.push({ app, db });
  return db;
}

const sufixo = Date.now().toString(36);
const uidA = `alunoA_${sufixo}`;
const uidB = `alunoB_${sufixo}`;
const uidAdmin = `admin_${sufixo}`;
const a = conectar('a', { sub: uidA, email: `${uidA}@example.org`, email_verified: true });
const b = conectar('b', { sub: uidB, email: `${uidB}@example.org`, email_verified: true });
const admin = conectar('admin', { sub: uidAdmin, email: ADMIN_EMAIL, email_verified: true });
const adminSemVerificar = conectar('adminNV', { sub: `nv_${sufixo}`, email: ADMIN_EMAIL, email_verified: false });
const impostor = conectar('imp', { sub: `imp_${sufixo}`, email: `admin@metaconcursos.com`, email_verified: true, admin: true });

const perfil = (uid, extra = {}) => ({
  uid, email: `${uid}@example.org`, displayName: 'Aluno Teste', concursoAtivoId: 'pcma-investigador',
  role: 'ALUNO', createdAt: serverTimestamp(), updatedAt: serverTimestamp(), ...extra,
});
const fimTrial = () => Timestamp.fromMillis(Date.now() + 7 * 86400000 - 60000);
const trial = (uid, extra = {}) => ({
  uid, email: `${uid}@example.org`, status: 'trialing', planId: 'trial', gatewayProvider: 'none',
  trialEndsAt: fimTrial(), accessUntil: fimTrial(), createdAt: serverTimestamp(), updatedAt: serverTimestamp(), ...extra,
});
const progresso = (uid, extra = {}) => ({
  uid, concursoAtivoId: 'pcma-investigador', xpTotal: 120, totalResolvidas: 10, totalAcertos: 7,
  tempoMedioSegundos: 80, updatedAt: serverTimestamp(), ...extra,
});
const casos = [];
const caso = async (nome, fn) => { await fn(); casos.push(nome); };

try {
  // ---- Aluno: perfil e assinatura ----
  await caso('aluno não se cadastra como ADMIN', () =>
    assert.rejects(setDoc(doc(a, 'users', uidA), perfil(uidA, { role: 'ADMIN' })), negado));
  await caso('aluno cria o próprio perfil ALUNO', () => setDoc(doc(a, 'users', uidA), perfil(uidA)));
  await caso('aluno não cria perfil de outra pessoa', () =>
    assert.rejects(setDoc(doc(a, 'users', uidB), perfil(uidB)), negado));
  await caso('aluno não promove o próprio papel', () =>
    assert.rejects(updateDoc(doc(a, 'users', uidA), { role: 'ADMIN', updatedAt: serverTimestamp() }), negado));
  await caso('aluno não se dá plano pago', () =>
    assert.rejects(setDoc(doc(a, 'subscriptions', uidA), trial(uidA, { status: 'active', planId: 'anual' })), negado));
  await caso('aluno não estende o trial além de 7 dias', () =>
    assert.rejects(setDoc(doc(a, 'subscriptions', uidA), trial(uidA, {
      trialEndsAt: Timestamp.fromMillis(Date.now() + 30 * 86400000),
      accessUntil: Timestamp.fromMillis(Date.now() + 30 * 86400000),
    })), negado));
  await caso('aluno cria o próprio trial de 7 dias', () => setDoc(doc(a, 'subscriptions', uidA), trial(uidA)));
  await caso('aluno não edita a própria assinatura', () =>
    assert.rejects(updateDoc(doc(a, 'subscriptions', uidA), { status: 'active', updatedAt: serverTimestamp() }), negado));
  await caso('aluno não apaga a própria assinatura', () =>
    assert.rejects(deleteDoc(doc(a, 'subscriptions', uidA)), negado));

  // ---- Isolamento entre alunos ----
  await setDoc(doc(b, 'users', uidB), perfil(uidB));
  await setDoc(doc(b, 'subscriptions', uidB), trial(uidB));
  await caso('aluno B não lê perfil do aluno A', () => assert.rejects(getDocFromServer(doc(b, 'users', uidA)), negado));
  await caso('aluno B não lê assinatura do aluno A', () =>
    assert.rejects(getDocFromServer(doc(b, 'subscriptions', uidA)), negado));
  await caso('aluno não lista alunos', () => assert.rejects(getDocsFromServer(collection(a, 'users')), negado));
  await caso('aluno não lista assinaturas', () => assert.rejects(getDocsFromServer(collection(a, 'subscriptions')), negado));
  await caso('aluno lê a própria assinatura', async () =>
    assert.equal((await getDocFromServer(doc(a, 'subscriptions', uidA))).data().status, 'trialing'));

  // ---- Progresso sincronizado (campos ampliados e limites) ----
  const simulado = i => ({ id: `sim_${i}`, titulo: 'Simulado', acertos: 10, total: 20, data: new Date().toISOString() });
  await caso('progresso aceita meta, onboarding, lições e simulados recentes', () =>
    setDoc(doc(a, 'progress', uidA), progresso(uidA, {
      metaSemanalQuestoes: 100, onboardingConcluido: true, licoesConcluidas: ['l1', 'l2'],
      simuladosRecentes: [simulado(1), simulado(2)],
    })));
  await caso('progresso recusa meta semanal abaixo de 10', () =>
    assert.rejects(setDoc(doc(a, 'progress', uidA), progresso(uidA, { metaSemanalQuestoes: 5 })), negado));
  await caso('progresso recusa mais de 20 simulados', () =>
    assert.rejects(setDoc(doc(a, 'progress', uidA), progresso(uidA, {
      simuladosRecentes: Array.from({ length: 21 }, (_, i) => simulado(i)),
    })), negado));
  await caso('progresso recusa mais de 100 lições', () =>
    assert.rejects(setDoc(doc(a, 'progress', uidA), progresso(uidA, {
      licoesConcluidas: Array.from({ length: 101 }, (_, i) => `l${i}`),
    })), negado));
  await caso('progresso recusa acertos maiores que resolvidas', () =>
    assert.rejects(setDoc(doc(a, 'progress', uidA), progresso(uidA, { totalAcertos: 99 })), negado));
  await caso('aluno B não lê progresso do aluno A', () =>
    assert.rejects(getDocFromServer(doc(b, 'progress', uidA)), negado));

  // ---- Caderno de erros e flashcards ----
  const pasta = (db, uid) => collection(db, 'estudos', uid, 'partes');
  const parte = (uid, extra = {}) => ({ uid, geracao: '', dados: '[["t1","","q1"]]', updatedAt: serverTimestamp(), ...extra });
  await caso('aluno grava, lista, troca e apaga as próprias partes do estudo', async () => {
    for (const id of ['t-2026-12-2', 'x-2026-12-0', 'r-7', 'n-0', 'f-3', 'm-0']) await setDoc(doc(pasta(a, uidA), id), parte(uidA));
    assert.equal((await getDocsFromServer(pasta(a, uidA))).size, 6);
    await setDoc(doc(pasta(a, uidA), 'r-7'), parte(uidA, { geracao: 'g2', dados: '[]' }));
    await deleteDoc(doc(pasta(a, uidA), 'r-7'));
  });
  await caso('aluno B não lê, não lista, não grava nem apaga o estudo do aluno A', async () => {
    await assert.rejects(getDocFromServer(doc(pasta(b, uidA), 'm-0')), negado);
    await assert.rejects(getDocsFromServer(pasta(b, uidA)), negado);
    await assert.rejects(setDoc(doc(pasta(b, uidA), 'm-0'), parte(uidA)), negado);
    await assert.rejects(deleteDoc(doc(pasta(b, uidA), 'm-0')), negado);
  });
  await caso('nem o admin lê as respostas e anotações do aluno', () =>
    assert.rejects(getDocsFromServer(pasta(admin, uidA)), negado));
  await caso('estudo recusa parte com nome fora do padrão', async () => {
    for (const id of ['qualquer', 't-2026-13-0', 't-1999-01-0', 'r-100', 'm-1']) {
      await assert.rejects(setDoc(doc(pasta(a, uidA), id), parte(uidA)), negado);
    }
  });
  await caso('estudo recusa campo extra, dono trocado, hora do aparelho e texto grande demais', async () => {
    for (const extra of [{ admin: true }, { uid: uidB }, { updatedAt: Timestamp.now() }, { dados: [1] }, { dados: 'x'.repeat(1000001) }]) {
      await assert.rejects(setDoc(doc(pasta(a, uidA), 'm-0'), parte(uidA, extra)), negado);
    }
  });
  await caso('estudo aceita parte cheia, no limite que o app usa', () =>
    setDoc(doc(pasta(a, uidA), 'f-0'), parte(uidA, { dados: 'x'.repeat(950000) })));

  // ---- Admin verificado ----
  await caso('admin verificado lista alunos', async () =>
    assert.ok((await getDocsFromServer(collection(admin, 'users'))).size >= 2));
  await caso('admin verificado lista assinaturas e progresso', async () => {
    assert.ok((await getDocsFromServer(collection(admin, 'subscriptions'))).size >= 2);
    assert.ok((await getDocsFromServer(collection(admin, 'progress'))).size >= 1);
  });
  await caso('nem o admin altera assinatura direto pelo navegador', () =>
    assert.rejects(updateDoc(doc(admin, 'subscriptions', uidA), {
      status: 'active', planId: 'anual', gatewayProvider: 'manual_admin',
      accessUntil: Timestamp.fromMillis(Date.now() + 365 * 86400000), updatedAt: serverTimestamp(),
    }), negado));
  await caso('nem o admin apaga assinatura pelo navegador', () =>
    assert.rejects(deleteDoc(doc(admin, 'subscriptions', uidA)), negado));
  await caso('admin lê as notas internas', () => getDocsFromServer(collection(admin, 'adminNotes')));
  await caso('aluno não lê nota interna, nem a dele', () =>
    assert.rejects(getDocFromServer(doc(a, 'adminNotes', uidA)), negado));
  await caso('ninguém no cliente grava nota interna', () =>
    assert.rejects(setDoc(doc(admin, 'adminNotes', uidA), { uid: uidA, nota: 'x' }), negado));

  // ---- Quem não é admin ----
  await caso('e-mail do admin sem verificação não lista alunos', () =>
    assert.rejects(getDocsFromServer(collection(adminSemVerificar, 'users')), negado));
  await caso('claim admin=true de outro e-mail não dá acesso', () =>
    assert.rejects(getDocsFromServer(collection(impostor, 'subscriptions')), negado));

  // ---- Auditoria imutável ----
  const logId = `aud_${sufixo}`;
  const log = {
    acao: 'GRANT_PLAN', adminEmail: ADMIN_EMAIL, targetUid: uidA, targetEmail: `${uidA}@example.org`,
    resumo: 'Plano anual liberado', origem: 'server_verified', createdAt: serverTimestamp(),
  };
  await caso('aluno não grava auditoria', () =>
    assert.rejects(setDoc(doc(a, 'admin_audit_logs', logId), { ...log, adminEmail: `${uidA}@example.org` }), negado));
  await caso('nem o admin grava auditoria pelo navegador', () =>
    assert.rejects(setDoc(doc(admin, 'admin_audit_logs', logId), log), negado));
  await caso('admin lê a auditoria', () => getDocsFromServer(collection(admin, 'admin_audit_logs')));
  await caso('aluno não lê auditoria', () =>
    assert.rejects(getDocsFromServer(collection(a, 'admin_audit_logs')), negado));

  // ---- Coleções do servidor ----
  await caso('ninguém no cliente grava recibos Stripe', () =>
    assert.rejects(setDoc(doc(admin, 'stripeReceipts', 'x'), { a: 1 }), negado));
  await caso('coleção desconhecida é negada', () =>
    assert.rejects(setDoc(doc(a, 'qualquer', 'x'), { a: 1 }), negado));

  console.log(`PASS ${casos.length} regras:\n - ${casos.join('\n - ')}`);
} finally {
  await Promise.all(contas.map(async ({ app, db }) => { await terminate(db); await deleteApp(app); }));
}
