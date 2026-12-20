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

runStep('1/7 Typecheck (tsc --noEmit)', 'npm run lint');
runStep('2/7 Suíte Completa de Testes (Unidade + Conteúdo + Segurança)', 'npm test');
runStep('3/7 Build de Produção + PWA', 'npm run build');

console.log('\n[GAUNTLET] 4/7 Verificando Orçamento de Bundle Inicial...');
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

console.log('\n[GAUNTLET] 5/7 Verificando integridade de imports do server.ts no Dockerfile...');
const serverSrc = fs.readFileSync(path.resolve(process.cwd(), 'server.ts'), 'utf8');
const dockerfileSrc = fs.readFileSync(path.resolve(process.cwd(), 'Dockerfile'), 'utf8');
const serverImports = [...serverSrc.matchAll(/from\s+['"]\.\/(src\/[^'"]+)['"]/g)].map((m) => m[1]);
for (const relImport of serverImports) {
  if (!dockerfileSrc.includes(relImport)) {
    console.error(`[GAUNTLET FAIL] server.ts importa ${relImport}, mas ele não está copiado no Dockerfile!`);
    process.exit(1);
  }
}
console.log(`  - ${serverImports.length} import(s) locais de server.ts verificados no Dockerfile.`);

console.log('\n[GAUNTLET] 6/7 Verificando SEO, PWA e assets estáticos de produção...');
const robotsPath = path.join(distDir, 'robots.txt');
if (!fs.existsSync(robotsPath)) {
  console.error('[GAUNTLET FAIL] dist/robots.txt ausente!');
  process.exit(1);
}
if (!indexHtml.includes('property="og:image" content="https://') || !indexHtml.includes('content="MetaConcursos"')) {
  console.error('[GAUNTLET FAIL] index.html sem og:image absoluto https:// ou apple-mobile-web-app-title="MetaConcursos"!');
  process.exit(1);
}
console.log('  - dist/robots.txt, og:image e apple-mobile-web-app-title verificados.');

console.log('\n[GAUNTLET] 7/7 Verificando isolamento MetaConcursos e higiene do package.json...');
const pkgJson = JSON.parse(fs.readFileSync(path.join(process.cwd(), 'package.json'), 'utf8'));
if (pkgJson.dependencies?.motion) {
  console.error('[GAUNTLET FAIL] Dependência não utilizada "motion" encontrada em package.json!');
  process.exit(1);
}
if (/brennofit/i.test(indexHtml)) {
  console.error('[GAUNTLET FAIL] Vazamento de referência BrennoFit detectado em dist/index.html!');
  process.exit(1);
}
console.log('  - Isolamento MetaConcursos e higiene de dependências verificados.');

console.log('\n[GAUNTLET PASS] Todas as 7 barreiras (Lint, Testes, Build, Orçamento de Bundle, Dockerfile, SEO/PWA e Isolamento/Higiene) passaram com 0 falhas!');
