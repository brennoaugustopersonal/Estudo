import assert from 'node:assert/strict';
import test from 'node:test';
import { CADERNOS_COMPLETOS_DATA } from '../data/cadernosLongosData';
import { DIPLOMAS_LEI_SECA } from '../data/leiSecaData';
import { resumoPainel } from './resumoPainel';
import { CACHE_MODULOS, CACHE_PROVAS, prepararPacoteOffline } from './pacotesOffline';

test('resumo do painel preserva os atalhos e as contagens sem enviar os textos', () => {
  assert.equal(resumoPainel.cadernos.length, CADERNOS_COMPLETOS_DATA.length);
  for (const [i, caderno] of CADERNOS_COMPLETOS_DATA.entries()) {
    assert.deepEqual(resumoPainel.cadernos[i], {
      id: caderno.id,
      concursoId: caderno.concursoId,
      banca: caderno.banca,
      totalItens: caderno.questoes.length,
    });
  }
  assert.equal(resumoPainel.diplomas.length, DIPLOMAS_LEI_SECA.length);
  for (const [i, diploma] of DIPLOMAS_LEI_SECA.entries()) {
    assert.deepEqual(resumoPainel.diplomas[i], {
      concursosAlvo: diploma.concursosAlvo,
      artigos: diploma.artigos.map(({ id }) => id),
    });
  }
});

test('pacotes offline separam os caches e rejeitam HTML de fallback ou URLs externas', async (t) => {
  const catalogo = { estudo: ['assets/modulo.js'], provas: ['provas/figura.png'] };
  const gravados: string[] = [];
  const removidos: string[] = [];
  const ambiente = {
    navigator: { serviceWorker: { controller: {} } },
    location: new URL('https://localhost/'),
    caches: {
      open: async (nome: string) => ({
        put: async (url: URL) => gravados.push(nome + url.pathname),
        delete: async (url: URL) => removidos.push(url.pathname),
      }),
    },
    fetch: async (url: URL | string) => {
      if (url === '/pacotes-offline.json') return Response.json(catalogo);
      const tipos: Record<string, string> = {
        '/assets/modulo.js': 'text/javascript; charset=utf-8',
        '/provas/figura.png': 'image/png',
      };
      const tipo = tipos[new URL(url).pathname] ?? 'text/html';
      return new Response('', { headers: { 'content-type': tipo } });
    },
  };
  for (const [nome, value] of Object.entries(ambiente)) {
    const anterior = Object.getOwnPropertyDescriptor(globalThis, nome);
    Object.defineProperty(globalThis, nome, { value, configurable: true });
    t.after(() => {
      if (anterior) Object.defineProperty(globalThis, nome, anterior);
      else Reflect.deleteProperty(globalThis, nome);
    });
  }
  await prepararPacoteOffline('estudo');
  await prepararPacoteOffline('provas');
  catalogo.estudo = ['assets/ausente.js'];
  await assert.rejects(prepararPacoteOffline('estudo'), /indisponível/);
  catalogo.provas = ['/externo.example/provas/figura.png'];
  await assert.rejects(prepararPacoteOffline('provas'), /fora do pacote/);
  assert.deepEqual(removidos, ['/assets/ausente.js']);
  assert.deepEqual(gravados, [CACHE_MODULOS + '/assets/modulo.js', CACHE_PROVAS + '/provas/figura.png']);
});
