import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
import test from 'node:test';
import { CATALOGO_LEIS } from '../data/leis/catalogo';
import INDICE from '../data/leis/indice.json';
import { compactarArtigos, expandirArtigos, idArtigo } from './artigosLidos';
import { documentoProgresso, lerProgresso } from './cloudProgress';

test('a leitura de todas as leis cabe no limite de 500 textos e volta igual', () => {
  const ids = ['cf-art5-xi', ...CATALOGO_LEIS.flatMap(({ id }) =>
    // O pior caso para compactar: um artigo sim, outro não.
    Array.from({ length: INDICE[id as keyof typeof INDICE].artigos }, (_, i) => idArtigo(id, `${2 * i + 1}º`)))];
  const linhas = compactarArtigos([...ids, 'cp:121-A', 'codigo-civil:1.228']);
  assert.ok(linhas.length <= 500, `${linhas.length} linhas`);
  assert.ok(linhas.every((linha) => linha.length <= 160));
  assert.deepEqual(new Set(expandirArtigos(linhas)), new Set([...ids, 'cp:121-A', 'codigo-civil:1.228']));
});

test('todos os artigos do acervo, lidos por inteiro ou salteados, sobrevivem à ida e volta', () => {
  const pasta = new URL('../data/leis/', import.meta.url);
  const todos = CATALOGO_LEIS.flatMap(({ id }) => {
    const { blocos } = JSON.parse(readFileSync(new URL(`${id}.json`, pasta), 'utf8')) as { blocos: { n?: string }[] };
    return blocos.flatMap((b) => (b.n ? [idArtigo(id, b.n)] : []));
  });
  for (const lidos of [todos, todos.filter((_, i) => i % 2), todos.filter((_, i) => i % 3 === 0)]) {
    const linhas = compactarArtigos(lidos);
    assert.ok(linhas.length <= 400, `${linhas.length} linhas`);
    assert.ok(linhas.every((linha) => linha.length <= 160));
    assert.deepEqual(new Set(expandirArtigos(linhas)), new Set(lidos));
  }
  assert.deepEqual(compactarArtigos(['codigo-civil:1.227', 'codigo-civil:1.228']), ['@.codigo-civil=1227..1228']);
});

test('o progresso vai compacto para a nuvem e volta artigo por artigo', () => {
  const local = lerProgresso({ artigosLidos: ['cp:1', 'cp:2', 'cp:3', 'cf-art5-xi'] });
  const documento = documentoProgresso(local);
  assert.deepEqual(documento.artigosLidos, ['cf-art5-xi', '@cp=1..3']);
  assert.deepEqual(new Set(lerProgresso(documento).artigosLidos), new Set(local.artigosLidos));
});
