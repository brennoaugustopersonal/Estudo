import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';

const PASTA = path.join(process.cwd(), 'src/data/provasReais');
const CAMPOS = ['x', 'er', 'ar', 'es'] as const;

type QuestaoCrua = { id: string; g: string } & Partial<Record<(typeof CAMPOS)[number], string>>;

const questoes: QuestaoCrua[] = fs.readdirSync(PASTA)
  .filter(nome => nome.endsWith('.json') && nome !== 'indice.json')
  .flatMap(nome => JSON.parse(fs.readFileSync(path.join(PASTA, nome), 'utf8')).questoes);

const procurar = (padrao: RegExp) => questoes.flatMap(q => CAMPOS
  .filter(campo => padrao.test(q[campo] ?? ''))
  .map(campo => `${q.id} ${campo}: ${(q[campo] ?? '').match(padrao)?.[0]}`));

test('comentários oficiais não têm fórmula quebrada', () => {
  assert.ok(questoes.length > 6000);
  // Barra invertida perdida em \times, \frac e \to vira caractere de controle.
  assert.deepEqual(procurar(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]|\t(?:imes|ext|o\b)|\\(?:frac|times|cdot|text|sqrt)\b/), []);
});

test('comentários oficiais explicam o motivo em vez de só repetir a chave', () => {
  assert.deepEqual(procurar(
    /conforme (?:a )?avaliação do item|contexto cobrado|preserve o gabarito|preserve a chave|corresponde(?:m)? à alternativa [A-E]\.?$|confirmado pelo gabarito|As demais alternativas alteram o sentido, a interpretação/i,
  ), []);
});

test('armadilha e erro comum não repetem o mesmo texto', () => {
  const iguais = questoes.filter(q => q.er && q.ar && q.er === q.ar).map(q => q.id);
  assert.deepEqual(iguais, []);
});
