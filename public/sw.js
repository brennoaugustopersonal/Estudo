// Service Worker do MetaConcursos — offline-first para assets estáticos, network-first para HTML e API.
// Estratégia:
// - /api/*: sempre rede (nunca cacheia — respostas de IA e saúde são dinâmicas)
// - Assets com hash do Vite (/assets/*): cache-first imutável (o hash muda a cada build)
// - HTML/navegação: network-first com fallback ao cache (offline abre o app)
// - Demais estáticos (ícones, imagens de provas): stale-while-revalidate

const CACHE_SHELL = 'metaconcursos-shell-v1';
const CACHE_ASSETS = 'metaconcursos-assets-v1';
const CACHE_STATIC = 'metaconcursos-static-v1';
const CACHES_TODOS = [CACHE_SHELL, CACHE_ASSETS, CACHE_STATIC];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE_SHELL)
      .then((cache) => cache.addAll(['/', '/index.html', '/manifest.webmanifest', '/icon-192.png', '/icon-512.png']))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key.startsWith('metaconcursos-') && !CACHES_TODOS.includes(key))
            .map((key) => caches.delete(key))
        )
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);

  // Nunca intercepta chamadas de API nem domínios externos (fonts, analytics).
  if (url.pathname.startsWith('/api/')) return;
  if (url.origin !== self.location.origin) return;

  // Assets fingerprintados do Vite: imutáveis, cache-first agressivo.
  if (url.pathname.startsWith('/assets/')) {
    event.respondWith(
      caches.match(request).then((cached) => {
        if (cached) return cached;
        return fetch(request).then((resposta) => {
          if (resposta.ok) {
            const clone = resposta.clone();
            caches.open(CACHE_ASSETS).then((cache) => cache.put(request, clone));
          }
          return resposta;
        });
      })
    );
    return;
  }

  // Navegação/HTML: network-first, caindo no cache offline.
  if (request.mode === 'navigate' || url.pathname === '/' || url.pathname === '/index.html') {
    event.respondWith(
      fetch(request)
        .then((resposta) => {
          if (resposta.ok) {
            const clone = resposta.clone();
            caches.open(CACHE_SHELL).then((cache) => cache.put('/index.html', clone));
          }
          return resposta;
        })
        .catch(() =>
          caches.match('/index.html').then((cached) => cached || caches.match('/'))
        )
    );
    return;
  }

  // Demais estáticos same-origin (ícones, imagens de provas, manifest): stale-while-revalidate.
  event.respondWith(
    caches.match(request).then((cached) => {
      const atualizacao = fetch(request)
        .then((resposta) => {
          if (resposta.ok) {
            const clone = resposta.clone();
            caches.open(CACHE_STATIC).then((cache) => cache.put(request, clone));
          }
          return resposta;
        })
        .catch(() => cached);
      return cached || atualizacao;
    })
  );
});
