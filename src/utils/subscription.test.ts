import test from 'node:test';
import assert from 'node:assert/strict';
import { calcularStatusAcesso, normalizarData } from './subscription';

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
