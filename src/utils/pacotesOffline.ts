export const CACHE_MODULOS = 'metaconcursos-modulos';
export const CACHE_PROVAS = 'provas-images-cache';
export type PacoteOffline = 'estudo' | 'provas';

export async function prepararPacoteOffline(pacote: PacoteOffline) {
  if (!navigator.serviceWorker?.controller) throw new Error('Aguardando ativação do modo offline.');
  const resposta = await fetch('/pacotes-offline.json');
  if (!resposta.ok) throw new Error('Catálogo indisponível.');
  const arquivos: string[] = (await resposta.json())[pacote];
  const estudo = pacote === 'estudo';
  const prefixo = estudo ? 'assets/' : 'provas/';
  const tipo = estudo ? /^(text|application)\/javascript\b/i : /^image\//i;
  if (!Array.isArray(arquivos) || !arquivos.length) throw new Error('Pacote indisponível.');
  const cache = await caches.open(estudo ? CACHE_MODULOS : CACHE_PROVAS);

  // Os lotes limitam o uso de memória. Uma nova tentativa reaproveita o que já foi baixado.
  for (let i = 0; i < arquivos.length; i += 4) {
    await Promise.all(arquivos.slice(i, i + 4).map(async (arquivo) => {
      const url = new URL('/' + arquivo, location.origin);
      if (url.origin !== location.origin || !url.pathname.startsWith('/' + prefixo)) {
        throw new Error('Arquivo fora do pacote.');
      }
      const recurso = await fetch(url, { redirect: 'error' });
      // Uma rota inexistente pode devolver o HTML da aplicação com status 200.
      if (!recurso.ok || !tipo.test(recurso.headers.get('content-type') ?? '')) {
        await cache.delete(url);
        throw new Error('Arquivo indisponível.');
      }
      await cache.put(url, recurso);
    }));
  }
}
