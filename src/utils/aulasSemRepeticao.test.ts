import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { FLASHCARDS_BANCO } from '../data/flashcardsBanco';
import { TEORIA_COMPLETA_DATA } from '../data/teoriaCompleta';
import { enriquecerTopicoTeoria } from './teoriaEnrichment';

/** Radicais das palavras longas: mede quanto de uma seção já está em outra. */
const radicais = (texto: string) =>
  new Set(
    (texto.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').match(/[a-z0-9]{5,}/g) ?? []).map(p => p.slice(0, 6)),
  );

/** Leis em sequência, com o mesmo vocabulário e conteúdo diferente. */
const COMPLEMENTARES = new Set(['prev-reformas-transicao-ec20-ec103']);

test('nenhuma aula ensina a mesma coisa em duas seções', () => {
  const repetidas: string[] = [];
  for (const modulo of TEORIA_COMPLETA_DATA) {
    for (const topico of modulo.topicos) {
      if (COMPLEMENTARES.has(topico.id)) continue;
      const secoes = (enriquecerTopicoTeoria(modulo, topico).secoesDoutrina ?? []).map(s => ({
        titulo: s.titulo,
        r: radicais(`${s.titulo} ${s.conteudo}`),
      }));
      for (let i = 0; i < secoes.length; i++) {
        for (let j = i + 1; j < secoes.length; j++) {
          const [a, b] = [secoes[i].r, secoes[j].r];
          const menor = Math.min(a.size, b.size);
          if (menor <= 12) continue;
          const iguais = [...a].filter(x => b.has(x)).length / menor;
          if (iguais >= 0.55) repetidas.push(`${topico.id}: "${secoes[i].titulo}" × "${secoes[j].titulo}" (${iguais.toFixed(2)})`);
        }
      }
    }
  }
  assert.deepEqual(repetidas, []);
});

test('a resposta do flashcard de lei não corta parênteses nem aspas', () => {
  const cortados = FLASHCARDS_BANCO.filter(c => c.id.startsWith('fc-ls-'))
    // Listas "a) … b) …" têm só o parêntese que fecha.
    .filter(c => !/^a\)/.test(c.verso))
    .filter(
      c =>
        ['()', '[]', '“”', '«»'].some(([abre, fecha]) => c.verso.split(abre).length !== c.verso.split(fecha).length) ||
        c.verso.split('"').length % 2 === 0,
    )
    .map(c => `${c.id}: ${c.verso}`);
  assert.deepEqual(cortados, []);
});

test('comentário de prova oficial não começa com artigo repetido', () => {
  const ruins: string[] = [];
  for (const arquivo of readdirSync('src/data/provasReais').filter(a => a.endsWith('.json') && a !== 'indice.json')) {
    const { questoes } = JSON.parse(readFileSync(`src/data/provasReais/${arquivo}`, 'utf8')) as { questoes: { id: string; x?: string }[] };
    for (const q of questoes) if (/(^|[.!?]\s)A A\b(?!\s*[+=×])/.test(q.x ?? '')) ruins.push(q.id);
  }
  assert.deepEqual(ruins, []);
});
