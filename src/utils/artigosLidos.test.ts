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

test('o progresso vai compacto para a nuvem e volta artigo por artigo', () => {
  const local = lerProgresso({ artigosLidos: ['cp:1', 'cp:2', 'cp:3', 'cf-art5-xi'] });
  const documento = documentoProgresso(local);
  assert.deepEqual(documento.artigosLidos, ['cf-art5-xi', '@cp=1..3']);
  assert.deepEqual(new Set(lerProgresso(documento).artigosLidos), new Set(local.artigosLidos));
});
