import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';
import type { AddressInfo } from 'node:net';
import { gzipSync } from 'node:zlib';
import express from 'express';
import { servirBuild } from './arquivosEstaticos';
import { cookieDoPasse, criarPasse, derivarChaveSessao, lerPasse, passeValido } from './sessaoConteudo';

const chave = derivarChaveSessao(undefined, 'segredo-de-teste');
const dist = fs.mkdtempSync(path.join(os.tmpdir(), 'dist-pago-'));
fs.mkdirSync(path.join(dist, 'assets'));
for (const nome of ['assets/aula-1.js', 'assets/abre-1.js', 'index.html']) {
  fs.writeFileSync(path.join(dist, nome), `conteudo de ${nome}`);
  fs.writeFileSync(path.join(dist, `${nome}.gz`), gzipSync(`conteudo de ${nome}`));
}
fs.writeFileSync(path.join(dist, 'conteudo-protegido.json'), '["assets/aula-1.js"]');
const app = express();
servirBuild(app, dist, (req) => passeValido(lerPasse(req.headers.cookie), chave));
const servidor = http.createServer(app);

function pedir(caminho: string, cookie?: string): Promise<{ status: number; h: http.IncomingHttpHeaders; corpo: string }> {
  return new Promise((ok, erro) => {
    http.get({ port: (servidor.address() as AddressInfo).port, path: caminho, headers: cookie ? { cookie } : {} }, (r) => {
      let corpo = '';
      r.on('data', (p) => { corpo += p; }).on('end', () => ok({ status: r.statusCode!, h: r.headers, corpo }));
    }).on('error', erro);
  });
}
test.before(() => new Promise<void>((ok) => servidor.listen(0, ok)));
test.after(() => {
  servidor.close();
  fs.rmSync(dist, { recursive: true });
});

test('conteúdo pago só sai com passe válido, e nunca para cache compartilhado', async () => {
  const semPasse = await pedir('/assets/aula-1.js');
  assert.equal(semPasse.status, 403);
  assert.equal(semPasse.h['cache-control'], 'no-store');
  const passe = criarPasse('aluno', Date.now() + 60_000, chave);
  const comPasse = await pedir('/assets/aula-1.js', `outro=1; mc_conteudo=${passe}`);
  assert.equal(comPasse.status, 200);
  assert.match(comPasse.corpo, /conteudo de/);
  assert.match(comPasse.h['cache-control']!, /^private,.*immutable/);
  const aberto = await pedir('/assets/abre-1.js');
  assert.equal(aberto.status, 200);
  assert.match(aberto.h['cache-control']!, /^public/);
  assert.equal((await pedir('/')).status, 200);
});

test('nenhuma variação do endereço contorna o bloqueio', async () => {
  for (const caminho of [
    '/assets/aula%2D1.js', '/assets/aula-1%2Ejs', '//assets/aula-1.js', '/assets//aula-1.js', '/assets/./aula-1.js',
    '/x/../assets/aula-1.js', '/assets/%2e/aula-1.js', '/assets/aula-1.js?x=1', '/assets/aula-1.js.gz',
    '/assets/aula-1.js%2Egz', '/%61ssets/aula-1.js', '/assets%2Faula-1.js', '/assets/aula-1.js/', '/conteudo-protegido.json',
  ]) {
    const { status, corpo } = await pedir(caminho);
    assert.ok(status >= 300 && !corpo.includes('conteudo de assets'), `${caminho} devolveu ${status}`);
  }
  assert.equal((await pedir('/assets/%zz')).status, 400);
});

test('passe vencido, adulterado ou de outra chave não vale', () => {
  const agora = Date.now();
  const passe = criarPasse('aluno', agora + 1000, chave);
  assert.ok(passeValido(passe, chave, agora));
  assert.ok(!passeValido(passe, chave, agora + 1001));
  assert.ok(!passeValido(passe, derivarChaveSessao('outro'), agora));
  const [, marca] = passe.split('.');
  const longo = Buffer.from(JSON.stringify(['aluno', agora + 9e9])).toString('base64url');
  for (const ruim of [`${longo}.${marca}`, passe + 'x', `${passe}.x`, '', '.', undefined]) assert.ok(!passeValido(ruim, chave, agora));
});

test('o cookie só vai para os arquivos e não é lido pela página', () => {
  const cookie = cookieDoPasse('p', 60_000, true, 0);
  assert.match(cookie, /^mc_conteudo=p; Path=\/assets; Max-Age=60; HttpOnly; SameSite=Lax; Secure$/);
  assert.doesNotMatch(cookieDoPasse('p', 60_000, false, 0), /Secure/);
  assert.deepEqual(derivarChaveSessao('a'), derivarChaveSessao(' ', 'a '));
});

test('sem a lista de arquivos protegidos o servidor não inicia', () => {
  const vazio = fs.mkdtempSync(path.join(os.tmpdir(), 'sem-lista-'));
  assert.throws(() => servirBuild(express(), vazio, () => false));
  fs.writeFileSync(path.join(vazio, 'conteudo-protegido.json'), '[]');
  assert.throws(() => servirBuild(express(), vazio, () => false), /vazio/);
  fs.rmSync(vazio, { recursive: true });
});
