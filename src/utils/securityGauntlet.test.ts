import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { sanitizarUrlExterna, sanitizarMapaSeguro } from './urlSecurity';
import { obterHeadersSegurancaProducao, sanitizarTextoEntradaIA } from './securityHardening';
import { resolverUrlBaseAppSeguro } from './stripeWebhookSync';

test('gauntlet-sec: bloqueia vetores XSS e esquemas perigosos (incluindo ofuscacao)', () => {
  const vetores = [
    'javascript:alert(1)',
    'JaVaScRiPt:alert(document.cookie)',
    '   javascript:alert(1)',
    'data:text/html,<script>alert(1)</script>',
    'vbscript:msgbox(1)',
    'file:///etc/passwd',
    'blob:https://evil.com/abc',
  ];
  for (const v of vetores) {
    assert.equal(sanitizarUrlExterna(v), null, `Vetor deveria ser bloqueado: ${v}`);
  }
  assert.equal(sanitizarUrlExterna('https://www.cebraspe.org.br/concursos/'), 'https://www.cebraspe.org.br/concursos/');
});

test('gauntlet-sec: bloqueia open redirect e spoofing de dominio', () => {
  const baseProd = 'https://app.metaconcursos.com.br';
  const origensMaliciosas = [
    'https://evil.com',
    'https://app.metaconcursos.com.br.evil.com',
    'https://evil.com/@app.metaconcursos.com.br',
    'javascript:alert(1)',
  ];
  for (const origem of origensMaliciosas) {
    const res = resolverUrlBaseAppSeguro(origem, 'evil.com', baseProd);
    assert.equal(res, baseProd, `Open redirect deveria resolver para APP_URL fixa: ${origem}`);
  }
});

test('gauntlet-sec: bloqueia prototype pollution em mapas importados', () => {
  const payloadMalicioso = JSON.parse(
    '{"__proto__":{"polluted":true},"constructor":{"prototype":{"polluted":true}},"prototype":{"polluted":true},"ok":"valor"}'
  );
  const limpo = sanitizarMapaSeguro<string>(payloadMalicioso, (v): v is string => typeof v === 'string');
  assert.equal(limpo.ok, 'valor');
  assert.equal(({} as Record<string, unknown>).polluted, undefined);
  assert.equal(Object.prototype.hasOwnProperty.call(limpo, '__proto__'), false);
  assert.equal(Object.prototype.hasOwnProperty.call(limpo, 'constructor'), false);
});

test('gauntlet-sec: headers HTTP de producao endurecem clickjacking, MIME sniffing e CSP sem ws:', () => {
  const prod = obterHeadersSegurancaProducao(true);
  assert.equal(prod['X-Frame-Options'], 'DENY');
  assert.equal(prod['X-Content-Type-Options'], 'nosniff');
  assert.ok(prod['Content-Security-Policy'].includes("frame-ancestors 'none'"));
  assert.ok(prod['Content-Security-Policy'].includes("object-src 'none'"));
  assert.ok(prod['Content-Security-Policy'].includes("base-uri 'self'"));
  assert.ok(!prod['Content-Security-Policy'].includes(' ws:'), 'CSP de produção HTTPS não deve liberar ws:');
  assert.ok(prod['Strict-Transport-Security']?.includes('max-age=31536000'));
});

test('gauntlet-sec: sanitizacao de entrada IA remove null bytes e caracteres de controle', () => {
  const entrada = 'Questão\u0000\u0001\u0002\u001b[31m maliciosa\u007f';
  const saida = sanitizarTextoEntradaIA(entrada, 500);
  assert.ok(!saida.includes('\u0000'));
  assert.ok(!saida.includes('\u001b'));
  assert.ok(!saida.includes('\u007f'));
});

test('gauntlet-sec: invariante de isolamento MetaConcursos vs BrennoFit', () => {
  const root = process.cwd();
  const serverTs = fs.readFileSync(path.join(root, 'server.ts'), 'utf8');
  assert.equal(
    serverTs.includes('FIREBASE_SERVICE_ACCOUNT_JSON'),
    false,
    'server.ts não deve referenciar FIREBASE_SERVICE_ACCOUNT_JSON (BrennoFit)'
  );
  assert.equal(
    serverTs.toLowerCase().includes('brennofit'),
    false,
    'server.ts não deve conter referências ao BrennoFit'
  );
  const firebaseCfg = JSON.parse(fs.readFileSync(path.join(root, 'firebase-applet-config.json'), 'utf8'));
  assert.equal(firebaseCfg.projectId, 'project-48b17cfc-8cdf-4f11-847');
});
