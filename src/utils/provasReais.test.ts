import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { CONCURSOS_DATA } from '../data/concursos';
import { TEORIA_COMPLETA_DATA } from '../data/teoriaCompleta';
import { QUESTOES_DATA } from '../data/questoes';
import { AULAS_IRMAS, TOPICOS_DE_TREINO_POR_AULA } from '../data/aulasPorTopico';
import INDICE_TEORIA from '../data/indiceTeoria.json';
import { avisarMudancaLegislativa } from './atualizacaoLegislativa';
import { BANCO_PROVAS, INDICE_PROVAS, PACOTES_PROVAS } from './bancoProvasTeste';
import { aulaDoTopico, indexarTeoria, topicosDaAula } from './indiceTeoria';
import { ordenarPorRelevancia } from './ordemQuestoes';
import { minutosSugeridos, penalidadeDaProva, questoesDaProva } from './provasReais';
import { resolverTreinoDaAula, rotuloTreino } from './treinoAula';

const { questoes, provas, apelidos } = BANCO_PROVAS;
const porId = new Map(questoes.map((q) => [q.id, q]));
const aulas = TEORIA_COMPLETA_DATA.flatMap((m) => m.topicos.map((t) => ({ modulo: m.id, id: t.id })));

test('cadernos oficiais: índice e pacotes contam a mesma história', () => {
  assert.ok(INDICE_PROVAS.length >= 85, `${INDICE_PROVAS.length} provas`);
  assert.ok(questoes.length >= 6300, `${questoes.length} questões`);
  assert.equal(porId.size, questoes.length, 'IDs repetidos');
  const pacotes = new Set(PACOTES_PROVAS.map((p) => p.nome));
  for (const prova of INDICE_PROVAS) {
    const itens = provas.get(prova.id) ?? [];
    assert.ok(pacotes.has(prova.pacote), prova.id);
    assert.equal(itens.length, prova.questoes, prova.id);
    assert.ok(itens.every(([, id]) => porId.has(id)), `${prova.id}: questão ausente`);
    assert.equal(new Set(itens.map(([n]) => n)).size, itens.length, `${prova.id}: número repetido`);
    assert.equal(Math.max(...itens.map(([n]) => n)), prova.ultimaNumerada, prova.id);
    assert.equal(Object.values(prova.disciplinas).reduce((a, b) => a + b, 0), prova.questoes, prova.id);
    assert.match(prova.fonteUrl, /^https:\/\//, prova.id);
  }
});

test('cadernos oficiais: toda questão tem gabarito válido, prova de origem e tópico existente', () => {
  const idsAulas = new Set(aulas.map((a) => a.id));
  const carreiras = new Set(CONCURSOS_DATA.map((c) => c.id));
  for (const { pacote } of PACOTES_PROVAS) {
    for (const q of pacote.questoes) if (q.t) assert.ok(idsAulas.has(q.t), `${q.id}: aula ${q.t}`);
  }
  for (const q of questoes) {
    assert.ok(q.alternativas!.some((a) => a.letra === q.gabaritoOficial), `${q.id}: gabarito ${q.gabaritoOficial}`);
    assert.ok(q.alternativas!.every((a) => a.texto.trim()), `${q.id}: alternativa vazia`);
    assert.ok(q.enunciado.trim().length > 5, q.id);
    assert.ok(q.provas?.length && q.fonteOficialUrl && q.numeroOriginal, q.id);
    assert.ok(q.concursoAlvo.every((c) => carreiras.has(c)), q.id);
    if (q.imagemBaseUrl) {
      assert.ok(existsSync(new URL(`../../public${q.imagemBaseUrl}`, import.meta.url)), `${q.id}: ${q.imagemBaseUrl}`);
      assert.ok(q.imagemBaseAlt, `${q.id}: imagem sem descrição`);
    }
  }
});

test('IDs antigos continuam levando a uma questão que existe', () => {
  for (const [antigo, atual] of apelidos) {
    assert.ok(porId.has(atual), `${antigo} -> ${atual}`);
    assert.ok(!porId.has(antigo), antigo);
  }
});

test('questoesDaProva segue o caderno e usa o número daquela aplicação', () => {
  const prova = INDICE_PROVAS.find((p) => p.id === 'pcma2026delegado')!;
  const lista = questoesDaProva(prova, provas.get(prova.id), porId);
  assert.equal(lista.length, prova.questoes);
  assert.deepEqual(lista.map((q) => q.numeroOriginal), [...lista.map((q) => q.numeroOriginal!)].sort((a, b) => a - b));
  assert.equal(minutosSugeridos(prova) % 5, 0);
  assert.equal(penalidadeDaProva({ formato: 'CERTO_ERRADO', banca: 'CEBRASPE / CESPE' }), 1);
  assert.equal(penalidadeDaProva({ formato: 'MULTIPLA_ESCOLHA', banca: 'CEBRASPE / CESPE' }), 0);
});

test('índice leve da teoria está em dia com as aulas (npm run gerar:indice-teoria)', () => {
  assert.deepEqual(INDICE_TEORIA, indexarTeoria(TEORIA_COMPLETA_DATA));
});

test('tópicos do banco de treino apontam para aulas que existem', () => {
  const ids = new Set(aulas.map((a) => a.id));
  const treino = new Set(QUESTOES_DATA.map((q) => q.topicoId));
  const vistos = new Set<string>();
  for (const [aula, topicos] of Object.entries(TOPICOS_DE_TREINO_POR_AULA)) {
    assert.ok(ids.has(aula), aula);
    for (const t of topicos) {
      assert.ok(!vistos.has(t), `${t} em duas aulas`);
      assert.ok(treino.has(t), `${t} não existe no banco`);
      vistos.add(t);
      assert.equal(aulaDoTopico(t)?.topicoId, aula);
    }
  }
  for (const id of AULAS_IRMAS.flat()) assert.ok(ids.has(id), id);
  const semAula = [...treino].filter((t) => !aulaDoTopico(t));
  assert.deepEqual(semAula, [], 'tópicos de treino sem aula');
});

/** Aulas de redação: o treino é escrever, na aba Discursivas. */
const SEM_OBJETIVA = new Set(['red-dissertacao-policial-cebraspe', 'red-estudo-caso-policial-espelho']);

test('cada aula tem questões para praticar', () => {
  const banco = [...questoes, ...QUESTOES_DATA];
  const sem = aulas.filter((a) => !SEM_OBJETIVA.has(a.id) && !resolverTreinoDaAula(banco, a.id, 'pcma-investigador'));
  assert.deepEqual(sem.map((a) => a.id), []);
});

test('treino da aula reúne aulas irmãs e conta as oficiais da carreira', () => {
  assert.ok(topicosDaAula('crimes-contra-patrimonio').includes('crimes-patrimonio'));
  assert.ok(topicosDaAula('leg-drogas-11343-tema506').includes('lei-drogas-porte-trafico'));
  const treino = resolverTreinoDaAula(questoes, 'crimes-contra-patrimonio', 'pcma-investigador')!;
  assert.ok(treino.daCarreira);
  assert.equal(treino.oficiais, treino.total);
  assert.equal(rotuloTreino({ total: 1, oficiais: 0 }), '1 questão de treino');
  assert.equal(rotuloTreino({ total: 1200, oficiais: 200 }), '1.200 questões, 200 de prova oficial');
  assert.equal(resolverTreinoDaAula(questoes, 'inexistente', 'pcma-investigador'), undefined);
});

test('ordenarPorRelevancia: prova do cargo, mesma banca, outras provas e só então treino', () => {
  const concurso = CONCURSOS_DATA.find((c) => c.id === 'pcma-investigador')!;
  const lista = ordenarPorRelevancia([...QUESTOES_DATA.slice(0, 50), ...questoes], concurso);
  const primeira = lista[0];
  assert.ok(primeira.provaDoCargo?.includes(concurso.id), primeira.id);
  const ultimaReal = lista.findLastIndex((q) => q.tipo === 'REAL');
  const primeiroTreino = lista.findIndex((q) => q.tipo !== 'REAL');
  assert.ok(ultimaReal < primeiroTreino);
});

test('avisos de mudança legislativa só aparecem quando a questão trata do ponto alterado', () => {
  const comAviso = questoes.filter((q) => q.notaAdaptacao);
  assert.ok(comAviso.length > 0 && comAviso.length < questoes.length * 0.1, `${comAviso.length} avisos`);
  const semRelacao = questoes.filter((q) => ['raciocinio-logico', 'biologia'].includes(q.disciplinaId));
  assert.ok(semRelacao.every((q) => !avisarMudancaLegislativa(q)));
});
