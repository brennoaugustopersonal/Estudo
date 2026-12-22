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

/** Serve o build com as versões .br e .gz geradas por scripts/comprimir-dist.mjs. */
export function servirBuild(app: Express, dist: string) {
  const compactados = new Set(
    (fs.readdirSync(dist, { recursive: true }) as string[])
      .filter((nome) => /\.(br|gz)$/.test(nome))
      .map((nome) => `/${nome.split(path.sep).join('/')}`)
  );

  const entregar = (caminho: string, req: Request, res: Response, next: NextFunction) => {
    res.setHeader('Cache-Control', cacheDe(caminho));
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
      res.setHeader('Cache-Control', cacheDe(`/${path.relative(dist, arquivo).split(path.sep).join('/')}`));
    },
  }));
  app.use((req, res, next) => {
    if ((req.method !== 'GET' && req.method !== 'HEAD') || req.path.startsWith('/api')) return next();
    // Arquivo de uma versão antiga: responder a página faria o navegador (e o cache offline) tratá-la como script.
    if (req.path.startsWith('/assets/') || req.path.startsWith('/provas/')) return res.status(404).type('txt').send('Arquivo não encontrado.');
    return entregar('/index.html', req, res, next);
  });
}
