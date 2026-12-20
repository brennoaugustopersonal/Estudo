import { execSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';

const MAX_INITIAL_GZIP_KB = 450;
const FORBIDDEN_PRELOADS = ['questoes-', 'teoriaCompleta-', 'teoriaEnrichment-'];

function runStep(title, cmd) {
  console.log(`\n[GAUNTLET] ${title}...`);
  execSync(cmd, { stdio: 'inherit' });
}

runStep('1/4 Typecheck (tsc --noEmit)', 'npm run lint');
runStep('2/4 Suíte Completa de Testes (Unidade + Conteúdo + Segurança)', 'npm test');
runStep('3/4 Build de Produção + PWA', 'npm run build');

console.log('\n[GAUNTLET] 4/4 Verificando Orçamento de Bundle Inicial...');
const distDir = path.resolve(process.cwd(), 'dist');
const indexHtml = fs.readFileSync(path.join(distDir, 'index.html'), 'utf8');

const assetRegex = /(?:src|href)="(\/assets\/[^"]+\.js)"/g;
const initialJsFiles = new Set();
let match;
while ((match = assetRegex.exec(indexHtml)) !== null) {
  initialJsFiles.add(match[1]);
}

let totalRaw = 0;
let totalGzip = 0;
for (const relPath of initialJsFiles) {
  const filename = path.basename(relPath);
  for (const forbidden of FORBIDDEN_PRELOADS) {
    if (filename.startsWith(forbidden)) {
      console.error(`[GAUNTLET FAIL] Chunk pesado pré-carregado no HTML inicial: ${filename}`);
      process.exit(1);
    }
  }
  const fullPath = path.join(distDir, relPath.replace(/^\//, ''));
  const buf = fs.readFileSync(fullPath);
  const gz = zlib.gzipSync(buf);
  totalRaw += buf.length;
  totalGzip += gz.length;
  console.log(`  - ${filename}: ${(buf.length / 1024).toFixed(2)} kB raw | ${(gz.length / 1024).toFixed(2)} kB gzip`);
}

const totalGzipKb = totalGzip / 1024;
console.log(
  `[GAUNTLET] Total JS inicial: ${(totalRaw / 1024).toFixed(2)} kB raw | ${totalGzipKb.toFixed(2)} kB gzip (teto: ${MAX_INITIAL_GZIP_KB} kB)`
);

if (totalGzipKb > MAX_INITIAL_GZIP_KB) {
  console.error(
    `[GAUNTLET FAIL] Orçamento de bundle inicial excedido: ${totalGzipKb.toFixed(2)} kB > ${MAX_INITIAL_GZIP_KB} kB`
  );
  process.exit(1);
}

console.log('\n[GAUNTLET PASS] Todas as 4 barreiras (Lint, Testes, Build e Orçamento de Bundle) passaram com 0 falhas!');
