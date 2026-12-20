import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calcularStatusAcesso,
  normalizarData,
  ehAssinaturaPermanente,
  obterRotuloPlano,
  obterRotuloStatusAssinatura,
  DATA_ACESSO_PERMANENTE,
} from './subscription';

const AGORA = new Date('2026-12-20T12:00:00.000Z');

test('admin sempre tem acesso liberado mesmo sem assinatura', () => {
  const res = calcularStatusAcesso(null, AGORA, true);
  assert.equal(res.temAcesso, true);
  assert.equal(res.estado, 'admin');
});

test('sem assinatura e não admin fica bloqueado', () => {
  const res = calcularStatusAcesso(null, AGORA, false);
  assert.equal(res.temAcesso, false);
  assert.equal(res.estado, 'none');
});

test('trial dentro dos 7 dias libera acesso e calcula dias restantes', () => {
  const fim = new Date('2026-12-25T12:00:00.000Z');
  const res = calcularStatusAcesso(
    {
      uid: 'u1',
      email: 'aluno@exemplo.com',
      status: 'trialing',
      planId: 'trial',
      gatewayProvider: 'none',
      trialEndsAt: fim,
      accessUntil: fim,
    },
    AGORA
  );
  assert.equal(res.temAcesso, true);
  assert.equal(res.estado, 'trialing');
  assert.equal(res.diasRestantesTrial, 5);
});

test('trial expirado bloqueia acesso automaticamente', () => {
  const fim = new Date('2026-12-19T11:59:59.000Z');
  const res = calcularStatusAcesso(
    {
      uid: 'u1',
      email: 'aluno@exemplo.com',
      status: 'trialing',
      planId: 'trial',
      gatewayProvider: 'none',
      trialEndsAt: fim,
      accessUntil: fim,
    },
    AGORA
  );
  assert.equal(res.temAcesso, false);
  assert.equal(res.estado, 'trial_expired');
  assert.equal(res.diasRestantesTrial, 0);
});

test('assinatura ativa com validade futura libera acesso', () => {
  const res = calcularStatusAcesso(
    {
      uid: 'u1',
      email: 'aluno@exemplo.com',
      status: 'active',
      planId: 'anual',
      gatewayProvider: 'stripe',
      trialEndsAt: new Date('2026-12-10T12:00:00.000Z'),
      accessUntil: new Date('2027-01-19T12:00:00.000Z'),
    },
    AGORA
  );
  assert.equal(res.temAcesso, true);
  assert.equal(res.estado, 'active');
  assert.equal(res.diasRestantesAcesso, 30);
});

test('assinatura ativa vencida bloqueia acesso como expired', () => {
  const res = calcularStatusAcesso(
    {
      uid: 'u1',
      email: 'aluno@exemplo.com',
      status: 'active',
      planId: 'mensal',
      gatewayProvider: 'stripe',
      trialEndsAt: new Date('2026-11-01T12:00:00.000Z'),
      accessUntil: new Date('2026-12-01T12:00:00.000Z'),
    },
    AGORA
  );
  assert.equal(res.temAcesso, false);
  assert.equal(res.estado, 'expired');
});

test('normaliza objeto Firestore Timestamp com toDate()', () => {
  const d = normalizarData({ toDate: () => AGORA });
  assert.equal(d?.toISOString(), AGORA.toISOString());
});

test('assinatura vitalicio (cortesia admin) libera acesso permanente sem data de expiração', () => {
  const sub = {
    uid: 'u2',
    email: 'cortesia@exemplo.com',
    status: 'active' as const,
    planId: 'vitalicio' as const,
    gatewayProvider: 'manual_admin' as const,
    trialEndsAt: new Date('2026-12-10T12:00:00.000Z'),
    accessUntil: DATA_ACESSO_PERMANENTE,
  };
  assert.equal(ehAssinaturaPermanente(sub), true);
  const res = calcularStatusAcesso(sub, AGORA);
  assert.equal(res.temAcesso, true);
  assert.equal(res.estado, 'active');
  assert.equal(res.isPermanente, true);
  assert.equal(res.expiraEmIso, null);
  assert.equal(obterRotuloPlano(sub.planId, sub), 'Permanente (Cortesia · Sem cobrança)');
  assert.equal(obterRotuloStatusAssinatura(sub.status, sub), 'Permanente (Grátis)');
});

test('fallback manual_admin com accessUntil em 2099 também é reconhecido como permanente', () => {
  const sub = {
    uid: 'u3',
    email: 'fallback@exemplo.com',
    status: 'active' as const,
    planId: 'anual' as const,
    gatewayProvider: 'manual_admin' as const,
    trialEndsAt: new Date('2026-12-10T12:00:00.000Z'),
    accessUntil: DATA_ACESSO_PERMANENTE,
  };
  assert.equal(ehAssinaturaPermanente(sub), true);
  const res = calcularStatusAcesso(sub, AGORA);
  assert.equal(res.temAcesso, true);
  assert.equal(res.isPermanente, true);
  assert.equal(obterRotuloPlano(sub.planId, sub), 'Permanente (Cortesia · Sem cobrança)');
});

test('assinatura vitalicio bloqueada (expired) não concede acesso', () => {
  const sub = {
    uid: 'u4',
    email: 'bloqueado@exemplo.com',
    status: 'expired' as const,
    planId: 'vitalicio' as const,
    gatewayProvider: 'manual_admin' as const,
    trialEndsAt: new Date('2026-12-10T12:00:00.000Z'),
    accessUntil: new Date('2026-12-01T12:00:00.000Z'),
  };
  assert.equal(ehAssinaturaPermanente(sub), false);
  const res = calcularStatusAcesso(sub, AGORA);
  assert.equal(res.temAcesso, false);
  assert.equal(res.estado, 'expired');
});
