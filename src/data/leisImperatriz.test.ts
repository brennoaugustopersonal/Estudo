import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import test from 'node:test';
import { QUESTOES_DATA } from './questoes';

const PASTAS = ['src/data', 'src/data/teoriaTemas', 'src/data/questoesMaranhao', 'src/utils'];
const fontes = PASTAS.flatMap((pasta) =>
  readdirSync(pasta).filter((f) => f.endsWith('.ts') && !f.endsWith('.test.ts')).map((f) => [`${pasta}/${f}`, readFileSync(`${pasta}/${f}`, 'utf8')] as const)
);

test('nenhum texto dá 15 dias para o exercício em Imperatriz (Lei 1.593/2015, art. 14: 5 dias úteis)', () => {
  const erro = /exerc[íi]cio (?:em|ocorre em|é de)(?: até| apenas)? 15[^'.;]{0,40}(?:imperatriz|1\.593)|(?:imperatriz|1\.593)[^'.;]{0,60}(?:15 ?d|15 dias)[^'.;]{0,12}exerc[íi]cio|30d posse \/ 15d exercício\)?!?'|suspensão \(até 90 dias\), demissão e cassação/i;
  for (const [arquivo, texto] of fontes) {
    const linhas = texto.split('\n').filter((l) => /imperatriz|1\.593/i.test(l) && erro.test(l) && !/5 dias úteis/.test(l));
    assert.deepEqual(linhas, [], `${arquivo} voltou a ensinar prazo errado de Imperatriz`);
  }
});

test('a questão do prazo de exercício em Imperatriz tem gabarito de 5 dias úteis', () => {
  const q = QUESTOES_DATA.find((x) => x.id === 'fsadu-gmi-estatuto-848-01');
  assert.ok(q);
  assert.match(q.alternativas?.find((a) => a.letra === q.gabaritoOficial)?.texto ?? '', /5 \(cinco\) dias úteis/);
});
