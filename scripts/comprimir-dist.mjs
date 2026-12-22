// Gera .br e .gz ao lado dos arquivos de texto do build; o server.ts entrega a versão que o navegador aceita.
import { readdir, readFile, stat, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { promisify } from 'node:util';
import { brotliCompress, constants, gzip } from 'node:zlib';

const brotli = promisify(brotliCompress);
const gz = promisify(gzip);
const dist = path.resolve(import.meta.dirname, '../dist');
const nomes = (await readdir(dist, { recursive: true })).filter((n) => /\.(js|css|html|svg|json|webmanifest)$/.test(n));

let antes = 0;
let depois = 0;
await Promise.all(nomes.map(async (nome) => {
  const arquivo = path.join(dist, nome);
  if ((await stat(arquivo)).size < 1024) return;
  const dados = await readFile(arquivo);
  const [br, gzipado] = await Promise.all([
    brotli(dados, { params: { [constants.BROTLI_PARAM_QUALITY]: 10, [constants.BROTLI_PARAM_SIZE_HINT]: dados.length } }),
    gz(dados, { level: 9 }),
  ]);
  antes += dados.length;
  depois += br.length;
  await Promise.all([writeFile(`${arquivo}.br`, br), writeFile(`${arquivo}.gz`, gzipado)]);
}));
const mb = (n) => (n / 1024 / 1024).toFixed(1);
console.log(`Compactação: ${mb(antes)} MB viraram ${mb(depois)} MB em ${nomes.length} arquivos.`);
