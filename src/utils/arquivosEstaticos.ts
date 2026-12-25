import fs from 'node:fs';
import path from 'node:path';
import express, { type Express, type NextFunction, type Request, type Response } from 'express';

const TIPOS: Record<string, string> = {
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.html': 'text/html; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
};

const UM_ANO = 'public, max-age=31536000, immutable';

function cacheDe(caminho: string): string {
  // Os nomes em /assets levam o hash do conteúdo, então nunca mudam de conteúdo.
  if (caminho.startsWith('/assets/')) return UM_ANO;
  if (/\.(html|js|json|webmanifest)$/.test(caminho)) return 'no-cache';
  return 'public, max-age=86400';
}

/** Lista gerada no build (vite.config.ts) com os arquivos de aulas, questões, provas e leis. */
export const LISTA_PROTEGIDA = 'conteudo-protegido.json';

/** Sem a lista, todo o conteúdo pago sairia aberto: o servidor nem inicia, e a versão anterior continua no ar. */
function lerProtegidos(dist: string): Set<string> {
  const nomes = JSON.parse(fs.readFileSync(path.join(dist, LISTA_PROTEGIDA), 'utf8')) as string[];
  if (!nomes.length) throw new Error(`${LISTA_PROTEGIDA} está vazio`);
  return new Set(nomes.map((nome) => `/${nome}`));
}

/** O caminho do arquivo que o Express abriria: sem %2E, barras repetidas, "..", .br nem .gz. */
function caminhoReal(caminho: string): string | null {
  try {
    return path.posix.normalize(decodeURIComponent(caminho)).replace(/^\/+/, '/').replace(/(\.(br|gz))+$/, '');
  } catch {
    return null;
  }
}

/**
 * Serve o build com as versões .br e .gz geradas por scripts/comprimir-dist.mjs. Com `liberado`, o
 * conteúdo de estudo só sai para quem tem acesso.
 */
export function servirBuild(app: Express, dist: string, liberado?: (req: Request) => boolean) {
  const protegidos = liberado ? lerProtegidos(dist) : new Set<string>();
  // Só o navegador do aluno guarda o arquivo pago, nunca um cache compartilhado.
  const cache = (caminho: string) =>
    protegidos.has(caminho) ? cacheDe(caminho).replace('public', 'private') : cacheDe(caminho);
  const compactados = new Set(
    (fs.readdirSync(dist, { recursive: true }) as string[])
      .filter((nome) => /\.(br|gz)$/.test(nome))
      .map((nome) => `/${nome.split(path.sep).join('/')}`)
  );

  app.use((req, res, next) => {
    const caminho = caminhoReal(req.path);
    if (caminho === null) return res.status(400).end();
    if (caminho === `/${LISTA_PROTEGIDA}`) return res.status(404).end();
    if (!protegidos.has(caminho)) return next();
    if (liberado?.(req)) return next();
    res.setHeader('Cache-Control', 'no-store');
    return res.status(403).type('txt').send('Entre com uma conta com acesso para abrir este conteúdo.');
  });

  const entregar = (caminho: string, req: Request, res: Response, next: NextFunction) => {
    res.setHeader('Cache-Control', cache(caminho));
    const tipo = TIPOS[path.extname(caminho)];
    if (tipo && compactados.has(`${caminho}.gz`)) {
      res.vary('Accept-Encoding');
      const aceitos = req.acceptsEncodings();
      const formato = aceitos.includes('br') ? 'br' : aceitos.includes('gzip') ? 'gz' : null;
      if (formato && compactados.has(`${caminho}.${formato}`)) {
        res.setHeader('Content-Encoding', formato === 'br' ? 'br' : 'gzip');
        res.setHeader('Content-Type', tipo);
        res.sendFile(path.join(dist, `${caminho}.${formato}`), { cacheControl: false }, (erro) => erro && !res.headersSent && next(erro));
        return;
      }
    }
    res.sendFile(path.join(dist, caminho), { cacheControl: false }, (erro) => erro && !res.headersSent && next(erro));
  };

  app.use((req, res, next) => {
    if (req.method !== 'GET' && req.method !== 'HEAD') return next();
    if (/\.(br|gz)$/.test(req.path)) return res.status(404).end();
    return compactados.has(`${req.path}.gz`) ? entregar(req.path, req, res, next) : next();
  });
  app.use(express.static(dist, {
    index: false,
    setHeaders: (res, arquivo) => {
      res.setHeader('Cache-Control', cache(`/${path.relative(dist, arquivo).split(path.sep).join('/')}`));
    },
  }));
  app.use((req, res, next) => {
    if ((req.method !== 'GET' && req.method !== 'HEAD') || req.path.startsWith('/api')) return next();
    // Arquivo de uma versão antiga: responder a página faria o navegador (e o cache offline) tratá-la como script.
    if (req.path.startsWith('/assets/') || req.path.startsWith('/provas/')) return res.status(404).type('txt').send('Arquivo não encontrado.');
    return entregar('/index.html', req, res, next);
  });
}
