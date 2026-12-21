import test from 'node:test';
import assert from 'node:assert/strict';
import {
  obterHeadersSegurancaProducao,
  sanitizarTextoEntradaIA,
} from './securityHardening';

test('obterHeadersSegurancaProducao aplica CSP, anti-clickjacking e HSTS em HTTPS', () => {
  const httpsHeaders = obterHeadersSegurancaProducao(true);
  assert.equal(httpsHeaders['X-Content-Type-Options'], 'nosniff');
  assert.equal(httpsHeaders['X-Frame-Options'], 'DENY');
  assert.ok(httpsHeaders['Content-Security-Policy'].includes("frame-ancestors 'none'"));
  assert.ok(httpsHeaders['Content-Security-Policy'].includes("object-src 'none'"));
  assert.ok(httpsHeaders['Strict-Transport-Security']?.includes('max-age=31536000'));

  const httpHeaders = obterHeadersSegurancaProducao(false);
  assert.equal(httpHeaders['Strict-Transport-Security'], undefined);

  const previewHeaders = obterHeadersSegurancaProducao(true, { permitirIframePreview: true });
  assert.equal(previewHeaders['X-Frame-Options'], undefined);
  assert.ok(
    previewHeaders['Content-Security-Policy'].includes(
      "frame-ancestors 'self' https://aistudio.google.com https://*.google.com"
    )
  );
  assert.ok(!previewHeaders['Content-Security-Policy'].includes("frame-ancestors 'none'"));
});

test('sanitizarTextoEntradaIA remove caracteres de controle e respeita teto de tamanho', () => {
  const sujo = '  Olá\u0000\u0007 mundo\nLinha 2\u007f  ';
  assert.equal(sanitizarTextoEntradaIA(sujo, 100), 'Olá mundo\nLinha 2');

  const gigante = 'A'.repeat(500);
  assert.equal(sanitizarTextoEntradaIA(gigante, 120).length, 120);
  assert.equal(sanitizarTextoEntradaIA(null, 120), '');
  assert.equal(sanitizarTextoEntradaIA({ malicious: true }, 120), '');
});
