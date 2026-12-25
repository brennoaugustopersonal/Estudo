import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import {readdirSync} from 'node:fs';
import {tsImport} from 'tsx/esm/api';
import {defineConfig, type Plugin} from 'vite';
import {VitePWA} from 'vite-plugin-pwa';
import {ACERVO, numero} from './src/config/numeros.ts';
import {LISTA_PROTEGIDA} from './src/utils/arquivosEstaticos.ts';
import {CACHE_MODULOS, CACHE_PROVAS} from './src/utils/pacotesOffline.ts';

export default defineConfig(async () => {
  const {resumoPainel, versoesQuestoes} = await tsImport('./src/utils/resumoPainel.ts', import.meta.url);
  const modulosOpcionais = new Set<string>();
  return {
    define: {
      __RESUMO_PAINEL__: JSON.stringify(resumoPainel),
      __VERSOES_QUESTOES__: JSON.stringify(versoesQuestoes),
    },
    plugins: [
      react(),
      tailwindcss(),
      {
        // Os textos do Google e das redes usam {{campo}} de ACERVO, para não ficarem com número antigo.
        name: 'numeros-do-acervo',
        transformIndexHtml: (html) =>
          html.replace(/\{\{(\w+)\}\}/g, (_, campo: string) => {
            if (!(campo in ACERVO)) throw new Error(`index.html cita {{${campo}}}, que não existe em ACERVO`);
            return numero(ACERVO[campo as keyof typeof ACERVO]);
          }),
      } satisfies Plugin,
      {
        name: 'pacotes-offline',
        apply: 'build',
        generateBundle(_, bundle) {
          // O painel e todos os seus imports estáticos devem abrir na primeira visita offline.
          const essenciais = new Set<string>();
          function incluir(nome: string) {
            const arquivo = bundle[nome];
            if (essenciais.has(nome) || arquivo?.type !== 'chunk') return;
            essenciais.add(nome);
            arquivo.imports.forEach(incluir);
          }
          for (const arquivo of Object.values(bundle)) {
            if (arquivo.type === 'chunk' && (arquivo.isEntry ||
                ['PerformanceDashboard', 'PerformanceChartsSection'].includes(arquivo.name))) {
              incluir(arquivo.fileName);
            }
          }
          modulosOpcionais.clear();
          for (const nome of Object.keys(bundle)) {
            if (nome.endsWith('.js') && !essenciais.has(nome)) modulosOpcionais.add(nome);
          }
          // Aulas, questões, provas e leis: o servidor só entrega a quem tem acesso (arquivosEstaticos.ts).
          // Fica aberto o que a página de vendas, o login e o service worker baixam antes disso.
          const abertos = new Set<string>(essenciais);
          function abrir(nome: string) {
            const arquivo = bundle[nome];
            if (abertos.has(nome) || arquivo?.type !== 'chunk') return;
            abertos.add(nome);
            arquivo.imports.forEach(abrir);
          }
          for (const arquivo of Object.values(bundle)) {
            if (arquivo.type === 'chunk' && ['AreaDoAluno', 'AdminPanel'].includes(arquivo.name)) abrir(arquivo.fileName);
          }
          const protegidos = Object.values(bundle).flatMap((arquivo) =>
            arquivo.type === 'chunk' && !abertos.has(arquivo.fileName) &&
            arquivo.moduleIds.some((id) => id.replaceAll('\\', '/').includes('/src/data/')) ? [arquivo.fileName] : []);
          if (protegidos.length < 50) throw new Error(`Só ${protegidos.length} arquivos de conteúdo protegidos: confira a divisão do build`);
          this.emitFile({type: 'asset', fileName: LISTA_PROTEGIDA, source: JSON.stringify(protegidos)});
          const provas = readdirSync('public/provas', {recursive: true, encoding: 'utf8'})
            .filter((nome) => /\.(png|jpe?g|webp|svg)$/i.test(nome))
            .map((nome) => 'provas/' + nome.split(path.sep).join('/'));
          this.emitFile({
            type: 'asset',
            fileName: 'pacotes-offline.json',
            source: JSON.stringify({estudo: [...modulosOpcionais], provas}),
          });
        },
      } satisfies Plugin,
      VitePWA({
        registerType: 'autoUpdate',
        includeAssets: ['favicon.ico', 'icon.svg', 'apple-touch-icon.png'],
        manifest: {
          id: '/',
          name: 'MetaConcursos — Preparatório Militar, Policial e Carreiras Públicas',
          short_name: 'MetaConcursos',
          description:
            `Plataforma com ${ACERVO.carreiras} carreiras: PM, CBM, CFO e Polícia Penal dos 26 estados + DF, Forças Armadas (ESA, EEAR, EsPCEx, CFN), PRF, PF, Governo do Maranhão e Prefeitura de Imperatriz.`,
          theme_color: '#050506',
          background_color: '#050506',
          display: 'standalone',
          start_url: '/',
          scope: '/',
          lang: 'pt-BR',
          icons: [
            {
              src: '/pwa-192x192.png',
              sizes: '192x192',
              type: 'image/png',
              purpose: 'any',
            },
            {
              src: '/pwa-512x512.png',
              sizes: '512x512',
              type: 'image/png',
              purpose: 'any',
            },
            {
              src: '/pwa-maskable-512x512.png',
              sizes: '512x512',
              type: 'image/png',
              purpose: 'maskable',
            },
          ],
        },
        workbox: {
          maximumFileSizeToCacheInBytes: 10 * 1024 * 1024,
          globPatterns: ['**/*.{js,css,html,ico,png,svg,woff,woff2}', 'pacotes-offline.json'],
          globIgnores: ['provas/**'],
          manifestTransforms: [async (entradas) => ({
            manifest: entradas.filter(({url}) => !modulosOpcionais.has(url)),
          })],
          runtimeCaching: [
            {
              urlPattern: ({sameOrigin, url}) => sameOrigin && /^\/assets\/.+\.js$/.test(url.pathname),
              handler: 'CacheFirst',
              options: {
                cacheName: CACHE_MODULOS,
                expiration: {maxEntries: 250},
                cacheableResponse: {statuses: [200]},
              },
            },
            {
              urlPattern: ({sameOrigin, url}) => sameOrigin && /^\/provas\/.+\.(png|jpe?g|webp|svg)$/i.test(url.pathname),
              // O nome do arquivo não muda quando a figura é corrigida: mostra a guardada e busca a nova.
              handler: 'StaleWhileRevalidate',
              options: {
                cacheName: CACHE_PROVAS,
                expiration: {
                  maxEntries: 250,
                  maxAgeSeconds: 60 * 60 * 24 * 30,
                },
                cacheableResponse: {
                  statuses: [0, 200],
                },
              },
            },
            {
              urlPattern: /^https:\/\/fonts\.googleapis\.com\/.*/i,
              handler: 'CacheFirst',
              options: {
                cacheName: 'google-fonts-cache',
                expiration: {
                  maxEntries: 10,
                  maxAgeSeconds: 60 * 60 * 24 * 365,
                },
                cacheableResponse: {
                  statuses: [0, 200],
                },
              },
            },
            {
              urlPattern: /^https:\/\/fonts\.gstatic\.com\/.*/i,
              handler: 'CacheFirst',
              options: {
                cacheName: 'gstatic-fonts-cache',
                expiration: {
                  maxEntries: 10,
                  maxAgeSeconds: 60 * 60 * 24 * 365,
                },
                cacheableResponse: {
                  statuses: [0, 200],
                },
              },
            },
          ],
        },
        devOptions: {
          enabled: false,
        },
      }),
    ],
    build: {
      chunkSizeWarningLimit: 3000,
      rollupOptions: {
        output: {
          // Grupos com prioridade: o rolldown inclui dependências do grupo recursivamente, então
          // sem prioridade o grupo de gráficos capturava o React e forçava o recharts no carregamento inicial.
          codeSplitting: {
            groups: [
              { name: 'vendor-react', test: /node_modules[\\/](react|react-dom|scheduler)[\\/]/, priority: 40 },
              { name: 'vendor-firebase', test: /node_modules[\\/](@firebase|firebase)[\\/]/, priority: 30 },
              { name: 'vendor-icons', test: /node_modules[\\/]lucide-react[\\/]/, priority: 30 },
              {
                name: 'vendor-charts',
                test: /node_modules[\\/](recharts|d3-[^\\/]+|victory-vendor|react-redux|@reduxjs|redux|redux-thunk|reselect|immer|decimal\.js-light|es-toolkit|eventemitter3|react-is|tiny-invariant)[\\/]/,
                priority: 20,
              },
            ],
          },
        },
      },
    },
    resolve: {
      alias: {
        '@': path.resolve(import.meta.dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
