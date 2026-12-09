import test from 'node:test';
import assert from 'node:assert/strict';
import { QUESTOES_DATA } from '../data/questoes';
import {
  QUESTOES_REAIS_FGV_PCMA_2012,
  QUESTOES_REAIS_OFICIAIS,
  QUESTOES_REAIS_PCMA_2018_ESPECIFICAS,
  QUESTOES_REAIS_PF_2025_BLOCO1,
} from '../data/questoesReaisOficiais';
import { CADERNOS_COMPLETOS_DATA } from '../data/cadernosLongosData';

test('questões reais oficiais possuem procedência, gabarito e comentário por alternativa', () => {
  assert.equal(QUESTOES_REAIS_OFICIAIS.length, 48);
  assert.ok(QUESTOES_REAIS_OFICIAIS.every((q) => q.tipo === 'REAL'));
  assert.ok(QUESTOES_REAIS_OFICIAIS.every((q) => q.fonteOficialUrl.startsWith('https://')));
  assert.ok(QUESTOES_REAIS_OFICIAIS.every((q) => q.explicacao.length > 40));

  const idsBanco = new Set(QUESTOES_DATA.map((q) => q.id));
  assert.ok(QUESTOES_REAIS_OFICIAIS.every((q) => idsBanco.has(q.id)), 'todas as questões reais devem entrar no banco geral');
  assert.equal(
    QUESTOES_DATA.filter((q) => q.tipo === 'REAL').length,
    48,
    'somente questões com caderno e gabarito oficial verificados podem permanecer como REAL'
  );

  for (const q of QUESTOES_REAIS_OFICIAIS) {
    const letras = (q.alternativas || []).map((a) => a.letra);
    assert.ok(letras.includes(q.gabaritoOficial), `gabarito inválido em ${q.id}`);
    assert.ok(q.justificativaAlternativas, `${q.id} sem análise de alternativas`);
    assert.ok(letras.every((letra) => q.justificativaAlternativas?.[letra]), `${q.id} sem comentário completo`);
  }
});

test('recortes reais PCMA e PF estão presentes nos cadernos longos com gabaritos oficiais conferidos', () => {
  const pcma = CADERNOS_COMPLETOS_DATA.find((c) => c.id === 'caderno-real-pcma2018-investigador-q1-q10');
  const pf = CADERNOS_COMPLETOS_DATA.find((c) => c.id === 'caderno-real-pf2025-bloco1-i17-i34');
  const pcmaEsp = CADERNOS_COMPLETOS_DATA.find((c) => c.id === 'caderno-real-pcma2018-especificas-q35-q44');
  const fgv = CADERNOS_COMPLETOS_DATA.find((c) => c.id === 'caderno-real-fgv-pcma2012-q56-q65');
  assert.ok(pcma && pf && pcmaEsp && fgv, 'recortes reais oficiais ausentes');

  assert.equal(pcma.questoes.length, 10);
  assert.deepEqual(
    pcma.questoes.map((q) => q.gabaritoOficial),
    ['D', 'B', 'B', 'D', 'A', 'B', 'C', 'A', 'C', 'D']
  );

  assert.equal(pf.questoes.length, 18);
  assert.deepEqual(
    pf.questoes.map((q) => q.gabaritoOficial),
    ['E', 'E', 'E', 'C', 'C', 'E', 'C', 'C', 'E', 'C', 'E', 'E', 'C', 'E', 'E', 'C', 'C', 'E']
  );

  const gabaritoPf = new Map(QUESTOES_REAIS_PF_2025_BLOCO1.map((q) => [q.numeroOriginal, q.gabaritoOficial]));
  assert.equal(gabaritoPf.get(12), undefined);
  assert.equal(gabaritoPf.get(17), 'E');
  assert.equal(gabaritoPf.get(20), 'C');
  assert.equal(gabaritoPf.get(34), 'E');

  assert.equal(pcmaEsp.questoes.length, 10);
  assert.deepEqual(
    pcmaEsp.questoes.map((q) => q.gabaritoOficial),
    ['B', 'D', 'A', 'A', 'A', 'B', 'D', 'B', 'A', 'A']
  );
  assert.deepEqual(
    QUESTOES_REAIS_PCMA_2018_ESPECIFICAS.map((q) => q.numeroOriginal),
    [35, 36, 37, 38, 39, 40, 41, 42, 43, 44]
  );

  assert.equal(fgv.questoes.length, 10);
  assert.deepEqual(
    fgv.questoes.map((q) => q.gabaritoOficial),
    ['D', 'A', 'E', 'E', 'B', 'D', 'E', 'C', 'D', 'E']
  );
  assert.deepEqual(
    QUESTOES_REAIS_FGV_PCMA_2012.map((q) => q.numeroOriginal),
    [56, 57, 58, 59, 60, 61, 62, 63, 64, 65]
  );
});
