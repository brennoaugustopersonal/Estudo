import assert from 'node:assert/strict';
import test from 'node:test';
import { CONCURSOS_DATA } from '../data/concursos';
import type { Questao } from '../types';
import { calcularProximosPassosEdital } from './bancaEditalIntelligence';
import { BANCO_PROVAS } from './bancoProvasTeste';
import { compararEditais } from './comparacaoEditais';
import { calcularIncidenciaEdital } from './incidenciaEdital';

const pcma = CONCURSOS_DATA.find((c) => c.id === 'pcma-investigador')!;
const oficiais = BANCO_PROVAS.questoes;

test('incidência conta só questões de prova oficial, da banca do edital quando há amostra', () => {
  const real = calcularIncidenciaEdital(pcma, oficiais);
  assert.equal(real.banca, pcma.banca);
  const contagens = Object.values(real.porTopico);
  assert.equal(contagens.length, pcma.disciplinas.flatMap((d) => d.topicos).length);
  assert.ok(contagens.some((n) => n >= 20));
  const terco = contagens.filter((n) => n >= real.corteMaisCobrados).length / contagens.length;
  assert.ok(terco > 0.2 && terco < 0.5, String(terco));

  const treino = oficiais.map((q) => ({ ...q, tipo: 'INEDITA' }) as unknown as Questao);
  assert.ok(Object.values(calcularIncidenciaEdital(pcma, treino).porTopico).every((n) => n === 0));

  const outraBanca = CONCURSOS_DATA.find((c) => c.bancaId === 'ibfc');
  if (outraBanca) assert.equal(calcularIncidenciaEdital(outraBanca, oficiais).banca, undefined);
});

test('os próximos passos variam de disciplina e começam pelo que mais cai', () => {
  const { porTopico } = calcularIncidenciaEdital(pcma, oficiais);
  const passos = calcularProximosPassosEdital(pcma, {}, {}, 3, porTopico);
  assert.equal(new Set(passos.map((p) => p.disciplinaId)).size, 3);
  for (const passo of passos) {
    const irmaos = pcma.disciplinas.find((d) => d.id === passo.disciplinaId)!.topicos;
    assert.equal(passo.questoesOficiais, Math.max(...irmaos.map((t) => porTopico[t.id])));
  }
});

test('comparação de editais é calculada para todas as outras carreiras', () => {
  const lista = compararEditais(pcma, CONCURSOS_DATA);
  assert.equal(lista.length, CONCURSOS_DATA.length - 1);
  assert.ok(lista[0].percentual >= lista.at(-1)!.percentual);
  for (const { emComum, total, percentual, falta } of lista) {
    assert.ok(emComum <= total && percentual <= 100);
    if (percentual === 100) assert.equal(falta.length, 0);
  }
  const copia = { ...pcma, id: 'copia' as typeof pcma.id };
  assert.equal(compararEditais(pcma, [copia])[0].percentual, 100);
});
