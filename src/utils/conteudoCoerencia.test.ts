import assert from 'node:assert/strict';
import test from 'node:test';
import { QUESTOES_DATA } from '../data/questoes';
import { TEORIA_COMPLETA_DATA } from '../data/teoriaCompleta';
import { enriquecerTopicoTeoria } from './teoriaEnrichment';
import { semAcento } from './buscaTexto';

const AULAS = TEORIA_COMPLETA_DATA.flatMap((m) => m.topicos.map((t) => enriquecerTopicoTeoria(m, t)));

test('na regressão linear, a inclinação da reta tem o sinal da correlação', () => {
  let conferidas = 0;
  for (const q of QUESTOES_DATA) {
    const texto = `${q.enunciado}`;
    const reta = texto.match(/Ŷ = [\d.,]+ ([+−-]) [\d.,]+ ?X/);
    const r = texto.match(/\br = ([-−+]?)\d/);
    if (!reta || !r) continue;
    conferidas += 1;
    assert.equal(reta[1] === '+', !/[-−]/.test(r[1]), `${q.id}: ${texto}`);
  }
  assert.ok(conferidas > 10, `só ${conferidas} questões conferidas`);
});

test('aula e questão de treino não atribuem hábito à banca sem fonte', () => {
  const habito = /\bbancas? (trocam?|invertem?|misturam?|confundem?|exploram?|tentam?)\b/i;
  const textos = [
    ...AULAS.map((a) => [a.id, JSON.stringify(a)]),
    ...QUESTOES_DATA.filter((q) => q.tipo !== 'REAL').map((q) => [q.id, JSON.stringify(q)]),
  ];
  const achados = textos.flatMap(([id, t]) => { const m = t.match(habito); return m ? [`${id}: ${m[0]}`] : []; });
  assert.deepEqual(achados, []);
});

test('a mesma pegadinha não aparece duas vezes na aula', () => {
  const palavras = (s: string) => new Set(semAcento(s).match(/[a-z0-9]{4,}/g) ?? []);
  const repetidas = AULAS.flatMap((aula) => {
    const lista = (aula.pegadinhasComparadas ?? []).map((p) => palavras(`${p.certo} ${p.pegadinha}`));
    return lista.flatMap((a, i) => lista.slice(i + 1).flatMap((b) => {
      if (Math.min(a.size, b.size) < 6) return [];
      const comuns = [...a].filter((x) => b.has(x)).length;
      return comuns / Math.min(a.size, b.size) >= 0.7 ? [aula.id] : [];
    }));
  });
  assert.deepEqual(repetidas, []);
});
