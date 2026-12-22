import { execSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';

const MAX_INITIAL_GZIP_KB = 300;
const MAX_AREA_ALUNO_GZIP_KB = 260;
const FORBIDDEN_PRELOADS = ['questoes-', 'teoriaCompleta-', 'teoriaEnrichment-'];

function runStep(title, cmd) {
  console.log(`\n[GAUNTLET] ${title}...`);
  execSync(cmd, { stdio: 'inherit' });
}

runStep('1/8 Typecheck (tsc --noEmit)', 'npm run lint');
runStep('2/8 Suíte Completa de Testes (Unidade + Conteúdo + Segurança)', 'npm test');
runStep('3/8 Build de Produção + PWA', 'npm run build');

console.log('\n[GAUNTLET] 4/8 Verificando Orçamento de Bundle Inicial...');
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

// A área do aluno chega depois do login: soma tudo o que ela importa de forma estática.
const manifesto = new Map(
  fs.readdirSync(path.join(distDir, 'assets')).filter((f) => f.endsWith('.js')).map((f) => [f, fs.readFileSync(path.join(distDir, 'assets', f))])
);
const daArea = new Set();
const fila = [...manifesto.keys()].filter((f) => f.startsWith('AreaDoAluno-'));
if (!fila.length) {
  console.error('[GAUNTLET FAIL] A área do aluno voltou para o pacote inicial.');
  process.exit(1);
}
while (fila.length) {
  const f = fila.pop();
  if (daArea.has(f) || initialJsFiles.has(`/assets/${f}`)) continue;
  daArea.add(f);
  for (const m of manifesto.get(f).toString('utf8').matchAll(/(?:from|import)"\.\/([^"]+\.js)"/g)) fila.push(m[1]);
}
const areaKb = [...daArea].reduce((n, f) => n + zlib.gzipSync(manifesto.get(f)).length, 0) / 1024;
console.log(`[GAUNTLET] Área do aluno (depois do login): ${areaKb.toFixed(2)} kB gzip em ${daArea.size} arquivo(s) (teto: ${MAX_AREA_ALUNO_GZIP_KB} kB)`);
if (areaKb > MAX_AREA_ALUNO_GZIP_KB) {
  console.error('[GAUNTLET FAIL] Área do aluno acima do teto.');
  process.exit(1);
}

console.log('\n[GAUNTLET] 5/8 Verificando integridade de imports do server.ts no Dockerfile...');
const serverSrc = fs.readFileSync(path.resolve(process.cwd(), 'server.ts'), 'utf8');
const dockerfileSrc = fs.readFileSync(path.resolve(process.cwd(), 'Dockerfile'), 'utf8');
const serverImports = [...serverSrc.matchAll(/from\s+['"]\.\/(src\/[^'"]+)['"]/g)].map((m) => m[1]);
// Caminhos copiados para a imagem final (arquivos ou pastas inteiras), ex.: COPY src/utils ./src/utils
const copiasDocker = [...dockerfileSrc.matchAll(/^COPY\s+(?!--from)(.+)$/gm)]
  .flatMap((m) => m[1].trim().split(/\s+/).slice(0, -1))
  .map((p) => p.replace(/^\.\//, '').replace(/\/$/, ''));
const copiadoNaImagem = (rel) => copiasDocker.some((c) => rel === c || rel.startsWith(`${c}/`));
// Segue também os imports relativos dos utilitários (um util que importe ../data quebraria a imagem)
const pendentes = [...serverImports];
const verificados = new Set();
while (pendentes.length) {
  const relImport = pendentes.pop();
  if (verificados.has(relImport)) continue;
  verificados.add(relImport);
  if (!copiadoNaImagem(relImport)) {
    console.error(`[GAUNTLET FAIL] server.ts depende de ${relImport}, mas ele não está copiado no Dockerfile!`);
    process.exit(1);
  }
  const conteudo = fs.readFileSync(path.resolve(process.cwd(), relImport), 'utf8');
  for (const m of conteudo.matchAll(/(?:from|import)\s*\(?\s*['"](\.{1,2}\/[^'"]+)['"]/g)) {
    let alvo = path.posix.normalize(path.posix.join(path.posix.dirname(relImport), m[1]));
    if (!/\.(ts|tsx|js|mjs|json)$/.test(alvo)) alvo += fs.existsSync(path.resolve(process.cwd(), `${alvo}.ts`)) ? '.ts' : '.tsx';
    pendentes.push(alvo);
  }
}
console.log(`  - ${verificados.size} arquivo(s) locais usados por server.ts verificados no Dockerfile.`);

console.log('\n[GAUNTLET] 6/8 Verificando SEO, PWA e assets estáticos de produção...');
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

console.log('\n[GAUNTLET] 7/8 Verificando isolamento MetaConcursos e higiene do package.json...');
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

runStep(
  '8/8 Auditoria de Conteúdo (gabaritos, texto de modelo na teoria, legislação desatualizada)',
  'npx tsx scripts/auditoria-conteudo.ts --estrito'
);

console.log('\n[GAUNTLET PASS] Todas as 8 barreiras (Lint, Testes, Build, Orçamento de Bundle, Dockerfile, SEO/PWA, Isolamento/Higiene e Auditoria de Conteúdo) passaram com 0 falhas!');
