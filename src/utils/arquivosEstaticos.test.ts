import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';
import { brotliCompressSync, brotliDecompressSync, gunzipSync, gzipSync } from 'node:zlib';
import type { AddressInfo } from 'node:net';
import express from 'express';
import { servirBuild } from './arquivosEstaticos';

const dist = fs.mkdtempSync(path.join(os.tmpdir(), 'dist-'));
const script = 'console.log("aula");\n'.repeat(100);
const pagina = `<!doctype html>${'<p>MetaConcursos</p>'.repeat(100)}`;
fs.mkdirSync(path.join(dist, 'assets'));
for (const [nome, texto] of [['assets/a-1.js', script], ['index.html', pagina]]) {
  fs.writeFileSync(path.join(dist, nome), texto);
  fs.writeFileSync(path.join(dist, `${nome}.br`), brotliCompressSync(texto));
  fs.writeFileSync(path.join(dist, `${nome}.gz`), gzipSync(texto));
}
fs.writeFileSync(path.join(dist, 'icone.png'), 'png');

const app = express();
servirBuild(app, dist);
const servidor = http.createServer(app);

function pedir(url: string, aceita = '', metodo = 'GET'): Promise<{ status: number; h: http.IncomingHttpHeaders; corpo: Buffer }> {
  const { port } = servidor.address() as AddressInfo;
  return new Promise((resolve, reject) => {
    http.request({ port, path: url, method: metodo, headers: aceita ? { 'accept-encoding': aceita } : {} }, (r) => {
      const partes: Buffer[] = [];
      r.on('data', (p) => partes.push(p)).on('end', () => resolve({ status: r.statusCode!, h: r.headers, corpo: Buffer.concat(partes) }));
    }).on('error', reject).end();
  });
}

test.before(() => new Promise<void>((ok) => servidor.listen(0, ok)));
test.after(() => {
  servidor.close();
  fs.rmSync(dist, { recursive: true });
});

test('scripts saem compactados e com cache longo', async () => {
  const br = await pedir('/assets/a-1.js', 'gzip, deflate, br');
  assert.equal(br.h['content-encoding'], 'br');
  assert.match(br.h['content-type']!, /javascript/);
  assert.match(br.h['cache-control']!, /immutable/);
  assert.match(br.h.vary!, /Accept-Encoding/);
  assert.equal(brotliDecompressSync(br.corpo).toString(), script);
  const gz = await pedir('/assets/a-1.js', 'gzip');
  assert.equal(gunzipSync(gz.corpo).toString(), script);
  const puro = await pedir('/assets/a-1.js');
  assert.equal(puro.h['content-encoding'], undefined);
  assert.equal(puro.corpo.toString(), script);
});

test('a página nunca fica presa no cache e responde a qualquer rota do app', async () => {
  for (const rota of ['/', '/index.html', '/questoes?x=1']) {
    const r = await pedir(rota, 'br');
    assert.equal(r.status, 200);
    assert.equal(r.h['cache-control'], 'no-cache');
    assert.match(r.h['content-type']!, /text\/html/);
    assert.equal(brotliDecompressSync(r.corpo).toString(), pagina);
  }
  const cabecalho = await pedir('/', 'br', 'HEAD');
  assert.equal(cabecalho.status, 200);
  assert.equal(cabecalho.corpo.length, 0);
});

test('arquivo de versão antiga responde 404, não a página', async () => {
  for (const url of ['/assets/antigo-9.js', '/provas/x/1.png', '/assets/a-1.js.br', '/api/nada', '/assets/..%2f..%2fpackage.json']) {
    assert.equal((await pedir(url, 'br')).status, 404, url);
  }
  assert.equal((await pedir('/icone.png')).h['cache-control'], 'public, max-age=86400');
});
