import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import test from 'node:test';
import { semSublinhado, soSeSublinhado, trechosSublinhados } from './sublinhado';

test('separa o trecho sublinhado do restante', () => {
  assert.deepEqual(trechosSublinhados('Caixa <u>de metal</u>.'), ['Caixa ', 'de metal', '.']);
  assert.equal(semSublinhado('Caixa <u>de metal</u>.'), 'Caixa de metal.');
  assert.equal(soSeSublinhado('Caixa de metal.'), undefined);
});

test('marcas de sublinhado nas provas oficiais abrem e fecham em par', () => {
  const pasta = 'src/data/provasReais/';
  for (const arquivo of readdirSync(pasta).filter((a) => a.endsWith('.json') && a !== 'indice.json')) {
    const pacote = JSON.parse(readFileSync(pasta + arquivo, 'utf8'));
    const textos: string[] = [...pacote.textos, ...pacote.questoes.flatMap((q: { e: string; o?: string[] }) => [q.e, ...(q.o ?? [])])];
    for (const texto of textos) {
      const pares = texto.match(/<u>[^<]+<\/u>/g)?.length ?? 0;
      assert.equal(texto.match(/<\/?u>/g)?.length ?? 0, pares * 2, `marca solta em ${arquivo}: ${texto.slice(0, 80)}`);
    }
  }
});

test('textos das provas oficiais chegam limpos ao aluno', () => {
  const pasta = 'src/data/provasReais/';
  const falhas: string[] = [];
  for (const arquivo of readdirSync(pasta).filter((a) => a.endsWith('.json') && a !== 'indice.json')) {
    const pacote = JSON.parse(readFileSync(pasta + arquivo, 'utf8'));
    for (const q of pacote.questoes) {
      const enunciado: string = q.e;
      const alternativas: string[] = q.o ?? [];
      const base: string = q.b === undefined ? '' : pacote.textos[q.b];
      const comentario = [q.x, q.er, q.ar, q.es].join(' ');
      if (/[\x00-\x08\x0b-\x1f\u00ad\u200b\ue000-\uf8ff\ufffd]/.test([enunciado, ...alternativas, base, comentario].join(' '))) falhas.push(`${q.id}: caractere invisível`);
      if (/\bsublinhad[oa]s?\b/i.test(enunciado) && !/formatação|revisão/i.test(enunciado) && ![enunciado, base, ...alternativas].some((t) => t.includes('<u>'))) falhas.push(`${q.id}: fala em sublinhado e nada está marcado`);
      if (/caderno oficial|(figura|imagem|partitura) oficial|recorte visual|nota editorial/i.test([enunciado, comentario, q.ia].join(' '))) falhas.push(`${q.id}: fala do recorte, não do conteúdo`);
      if (q.i && (!q.ia || q.ia.length < 25 || /associad[oa] à questão|da questão \d/i.test(q.ia))) falhas.push(`${q.id}: figura sem descrição real`);
      // A PC-MA 2026 (questão 32) saiu impressa com duas alternativas iguais.
      if (q.id !== 'real-pcma2026investigador-q32' && new Set(alternativas.map((a) => a.toLowerCase().replace(/\s+/g, ' ').replace(/[.;,\s]+$/, ''))).size !== alternativas.length) falhas.push(`${q.id}: alternativas repetidas`);
    }
  }
  assert.deepEqual(falhas, []);
});
