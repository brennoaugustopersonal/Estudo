import test from 'node:test';
import assert from 'node:assert/strict';
import { formatarAula } from './formatarAula';
import { TEORIA_COMPLETA_DATA } from '../data/teoriaCompleta';
import { enriquecerTopicoTeoria } from './teoriaEnrichment';

test('enumeração no meio do parágrafo vira lista', () => {
  assert.deepEqual(formatarAula('São três casos: (1) após até; (2) antes de possessivo; e (3) antes de nome próprio. Nos demais, é proibida.'), [
    { tipo: 'paragrafo', texto: 'São três casos:' },
    { tipo: 'lista', itens: ['após até', 'antes de possessivo', 'antes de nome próprio.'] },
    { tipo: 'paragrafo', texto: 'Nos demais, é proibida.' },
  ]);
  assert.equal(formatarAula('Art. 5º (2) e nota (1) soltas.').length, 1);
  assert.equal(formatarAula('a -> b')[0].tipo === 'paragrafo' && formatarAula('a -> b').length, 1);
});

test('nenhuma palavra das aulas se perde na formatação', () => {
  const palavras = (t: string) => t.replace(/->|=>|→/g, ' ').replace(/\(?\b\d{1,2}\)/g, ' ').match(/[\p{L}]{2,}/gu) ?? [];
  let listas = 0;
  for (const modulo of TEORIA_COMPLETA_DATA) for (const topico of modulo.topicos) {
    for (const secao of enriquecerTopicoTeoria(modulo, topico).secoesDoutrina) {
      const blocos = formatarAula(secao.conteudo);
      listas += blocos.filter((b) => b.tipo === 'lista').length;
      assert.deepEqual(palavras(blocos.map((b) => (b.tipo === 'lista' ? b.itens.join(' ') : b.texto)).join(' ')), palavras(secao.conteudo), `${topico.id}: ${secao.titulo}`);
    }
  }
  assert.ok(listas > 50, `só ${listas} listas`);
});
