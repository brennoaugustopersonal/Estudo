import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  ehRotaAdmin,
  normalizarCaminhoRota,
  resolverDestinoAcesso,
  validarRequisicaoAcaoAdmin,
} from './adminPrivileges';

test('rotas /admin sao normalizadas e identificadas corretamente', () => {
  assert.equal(normalizarCaminhoRota('/admin'), '/admin');
  assert.equal(normalizarCaminhoRota('/admin/'), '/admin');
  assert.equal(normalizarCaminhoRota('/ADMIN/auditoria'), '/admin');
  assert.equal(normalizarCaminhoRota('/'), '/');
  assert.equal(normalizarCaminhoRota('/questoes'), '/');
  assert.equal(ehRotaAdmin('/admin'), true);
  assert.equal(ehRotaAdmin('/estudo'), false);
});

test('resolverDestinoAcesso separa rigorosamente privilegios de Admin e Aluno', () => {
  // Visitante deslogado
  assert.deepEqual(
    resolverDestinoAcesso({
      pathname: '/admin',
      autenticado: false,
      isAdmin: false,
      acessoLiberado: false,
      modoEstudoAdmin: false,
    }),
    { vista: 'publico' }
  );

  // Admin abrindo / vai direto para /admin
  assert.deepEqual(
    resolverDestinoAcesso({
      pathname: '/',
      autenticado: true,
      isAdmin: true,
      acessoLiberado: true,
      modoEstudoAdmin: false,
    }),
    { vista: 'admin', redirecionarPara: '/admin' }
  );

  // Admin em /admin permanece em /admin
  assert.deepEqual(
    resolverDestinoAcesso({
      pathname: '/admin',
      autenticado: true,
      isAdmin: true,
      acessoLiberado: true,
      modoEstudoAdmin: false,
    }),
    { vista: 'admin' }
  );

  // Admin que clicou em "Área de estudo" permanece em estudo em /
  assert.deepEqual(
    resolverDestinoAcesso({
      pathname: '/',
      autenticado: true,
      isAdmin: true,
      acessoLiberado: true,
      modoEstudoAdmin: true,
    }),
    { vista: 'estudo' }
  );

  // Aluno ativo tentando /admin é bloqueado e redirecionado para /
  assert.deepEqual(
    resolverDestinoAcesso({
      pathname: '/admin',
      autenticado: true,
      isAdmin: false,
      acessoLiberado: true,
      modoEstudoAdmin: false,
    }),
    { vista: 'estudo', redirecionarPara: '/', avisoAcessoNegado: true }
  );

  // Aluno expirado tentando /admin é bloqueado e redirecionado para / (paywall)
  assert.deepEqual(
    resolverDestinoAcesso({
      pathname: '/admin',
      autenticado: true,
      isAdmin: false,
      acessoLiberado: false,
      modoEstudoAdmin: false,
    }),
    { vista: 'paywall', redirecionarPara: '/', avisoAcessoNegado: true }
  );
});

test('validarRequisicaoAcaoAdmin aceita payloads validos e recusa entradas perigosas ou fora de faixa', () => {
  const agora = new Date('2026-12-21T12:00:00.000Z');

  const okExtend = validarRequisicaoAcaoAdmin(
    {
      acao: 'EXTEND_DAYS',
      targetUid: 'uid_aluno_123',
      targetEmail: 'ALUNO@EXAMPLE.COM',
      dias: 15,
    },
    agora
  );
  assert.equal(okExtend.ok, true);
  if (okExtend.ok) {
    assert.equal(okExtend.dados.targetEmail, 'aluno@example.com');
    assert.equal(okExtend.dados.detalhes.dias, 15);
  }

  assert.equal(
    validarRequisicaoAcaoAdmin(
      { acao: 'EXTEND_DAYS', targetUid: 'uid_1', targetEmail: 'a@b.com', dias: 0 },
      agora
    ).ok,
    false
  );
  assert.equal(
    validarRequisicaoAcaoAdmin(
      { acao: 'EXTEND_DAYS', targetUid: 'uid_1', targetEmail: 'a@b.com', dias: 9999 },
      agora
    ).ok,
    false
  );
  assert.equal(
    validarRequisicaoAcaoAdmin(
      { acao: 'GRANT_PLAN', targetUid: 'uid_1', targetEmail: 'a@b.com', planId: 'vitalicio' },
      agora
    ).ok,
    false
  );
  assert.equal(
    validarRequisicaoAcaoAdmin(
      {
        acao: 'GRANT_CUSTOM_DATE',
        targetUid: 'uid_1',
        targetEmail: 'a@b.com',
        planId: 'anual',
        dataFimIso: '2020-01-01T00:00:00.000Z',
      },
      agora
    ).ok,
    false
  );
  assert.equal(
    validarRequisicaoAcaoAdmin(
      { acao: 'BLOCK_ACCESS', targetUid: '../invalido', targetEmail: 'a@b.com' },
      agora
    ).ok,
    false
  );
  assert.equal(
    validarRequisicaoAcaoAdmin(
      { acao: 'APAGAR_TUDO', targetUid: 'uid_1', targetEmail: 'a@b.com' },
      agora
    ).ok,
    false
  );
});

test('firestore.rules remove /admins, trava admin no email verificado e protege /admin_audit_logs como imutavel', () => {
  const rules = fs.readFileSync(path.join(process.cwd(), 'firestore.rules'), 'utf8');
  assert.equal(rules.includes('match /admins/'), false, 'coleção /admins deve ter sido removida');
  assert.equal(
    rules.includes('documents/admins/'),
    false,
    'função isAdmin() não deve consultar coleção /admins'
  );
  assert.ok(rules.includes("request.auth.token.email == 'brennoaugusto2012@gmail.com'"));
  assert.ok(rules.includes('request.auth.token.email_verified == true'));
  assert.ok(rules.includes('match /admin_audit_logs/{logId}'));
  assert.ok(rules.includes('match /adminNotes/{userId}'));
  // Assinatura, auditoria e notas só são gravadas pelo servidor, nem o admin grava pelo navegador.
  const bloco = (inicio: string) => rules.slice(rules.indexOf(inicio), rules.indexOf('\n    }', rules.indexOf(inicio)));
  assert.ok(bloco('match /admin_audit_logs/').includes('allow write: if false;'));
  assert.ok(bloco('match /adminNotes/').includes('allow write: if false;'));
  assert.ok(bloco('match /subscriptions/').includes('allow update, delete: if false;'));
});
