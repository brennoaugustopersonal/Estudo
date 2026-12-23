import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calcularStatusAcesso,
  normalizarData,
  ehAssinaturaPermanente,
  obterRotuloPlano,
  obterRotuloStatusAssinatura,
  obterAvisoVencimentoAcesso,
  obterSituacaoReembolso,
  DATA_ACESSO_PERMANENTE,
  type AssinaturaRegistro,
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

test('obterAvisoVencimentoAcesso exibe banner nos últimos 3 dias do trial e do Pix, mas não em cartão recorrente ou permanente', () => {
  const trial2Dias = {
    uid: 'u5',
    email: 'trial@exemplo.com',
    status: 'trialing' as const,
    planId: 'trial' as const,
    gatewayProvider: 'none' as const,
    trialEndsAt: new Date(AGORA.getTime() + 2 * 24 * 60 * 60 * 1000),
    accessUntil: new Date(AGORA.getTime() + 2 * 24 * 60 * 60 * 1000),
  };
  const avisoTrial = obterAvisoVencimentoAcesso(trial2Dias, calcularStatusAcesso(trial2Dias, AGORA));
  assert.equal(avisoTrial?.tipo, 'trial');
  assert.equal(avisoTrial?.diasRestantes, 2);

  const pix2Dias = {
    uid: 'u6',
    email: 'pix@exemplo.com',
    status: 'active' as const,
    planId: 'mensal' as const,
    gatewayProvider: 'stripe' as const,
    gatewaySubscriptionId: '',
    trialEndsAt: new Date('2026-12-01T12:00:00.000Z'),
    accessUntil: new Date(AGORA.getTime() + 2 * 24 * 60 * 60 * 1000),
  };
  const avisoPix = obterAvisoVencimentoAcesso(pix2Dias, calcularStatusAcesso(pix2Dias, AGORA));
  assert.equal(avisoPix?.tipo, 'pix');
  assert.equal(avisoPix?.diasRestantes, 2);

  const cartaoRecorrente2Dias = {
    ...pix2Dias,
    gatewaySubscriptionId: 'sub_12345',
  };
  assert.equal(
    obterAvisoVencimentoAcesso(
      cartaoRecorrente2Dias,
      calcularStatusAcesso(cartaoRecorrente2Dias, AGORA)
    ),
    null
  );

  const permanente = {
    uid: 'u7',
    email: 'vip@exemplo.com',
    status: 'active' as const,
    planId: 'vitalicio' as const,
    gatewayProvider: 'manual_admin' as const,
    trialEndsAt: new Date('2026-12-01T12:00:00.000Z'),
    accessUntil: DATA_ACESSO_PERMANENTE,
  };
  assert.equal(
    obterAvisoVencimentoAcesso(permanente, calcularStatusAcesso(permanente, AGORA)),
    null
  );
});

test('cartão recusado, renovação cancelada e Pix avisam cada um do seu jeito', () => {
  const agora = new Date('2026-12-20T12:00:00Z');
  const aviso = (a: Partial<AssinaturaRegistro>) => obterAvisoVencimentoAcesso(a, calcularStatusAcesso(a, agora));
  const base = { planId: 'mensal', gatewayProvider: 'stripe', gatewaySubscriptionId: 'sub_1' } as const;
  const em = (dias: number) => new Date(agora.getTime() + dias * 86400000);

  const recusado = aviso({ ...base, status: 'past_due', accessUntil: em(2) });
  assert.equal(recusado?.tipo, 'cartao_recusado');
  assert.match(recusado!.mensagem, /em até 2 dias/);
  assert.equal(aviso({ ...base, status: 'past_due', accessUntil: em(-1) }), null, 'sem acesso, quem fala é a tela de planos');

  assert.equal(aviso({ ...base, status: 'active', accessUntil: em(2) }), null, 'com renovação ligada não há o que avisar');
  assert.equal(aviso({ ...base, status: 'active', accessUntil: em(2), cancelAtPeriodEnd: true })?.tipo, 'renovacao_cancelada');
  assert.equal(aviso({ ...base, status: 'active', accessUntil: em(20), cancelAtPeriodEnd: true }), null);
  assert.equal(aviso({ ...base, gatewaySubscriptionId: '', status: 'active', accessUntil: em(2) })?.tipo, 'pix');
});

test('reembolso: 7 dias contados do último pagamento, só para quem pagou na Stripe', () => {
  const pago = new Date('2026-12-10T12:00:00Z');
  const conta = { status: 'active', gatewayProvider: 'stripe', gatewayCustomerId: 'cus_1', lastPaymentAt: pago } as const;
  assert.equal(obterSituacaoReembolso(conta, new Date('2026-12-17T11:59:00Z')).dentroDoPrazo, true);
  const depois = obterSituacaoReembolso(conta, new Date('2026-12-17T12:01:00Z'));
  assert.equal(depois.dentroDoPrazo, false);
  assert.equal(depois.podePedir, true, 'depois do prazo ainda pode pedir análise');
  assert.equal(obterSituacaoReembolso({ gatewayProvider: 'manual_admin', lastPaymentAt: pago }).podePedir, false);
  assert.equal(obterSituacaoReembolso({ ...conta, status: 'canceled' }, pago).podePedir, false, 'já reembolsado');
  assert.equal(obterSituacaoReembolso(null).podePedir, false);
});
