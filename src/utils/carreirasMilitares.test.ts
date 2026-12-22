import assert from 'node:assert/strict';
import test from 'node:test';
import { CARREIRAS_MILITARES_DATA } from '../data/carreirasMilitares';
import { CONCURSOS_DATA } from '../data/concursos';
import { CARREIRAS_GOVERNO_MA_DATA } from '../data/editaisGovernoMA';
import { CARREIRAS_IMPERATRIZ_DATA } from '../data/editaisImperatriz';
import { QUESTOES_DATA } from '../data/questoes';
import { minutosDaProva, montarSimuladoAdaptativo } from './adaptiveSimulado';
import { BANCO_PROVAS, INDICE_PROVAS } from './bancoProvasTeste';
import { indexarTreinoEdital, resolverLinksTopicoEdital, resolverTreinoEdital } from './editalLinks';
import indiceTeoria from '../data/indiceTeoria.json';
import { concursosDaProva } from './provasReais';
import { avaliarSimulado } from './scoring';

const QUESTOES = [...QUESTOES_DATA, ...BANCO_PROVAS.questoes];
/** Carreiras montadas pelo quadro do edital: militares, Governo do Maranhão e Imperatriz. */
const CARREIRAS = [...CARREIRAS_MILITARES_DATA, ...CARREIRAS_GOVERNO_MA_DATA, ...CARREIRAS_IMPERATRIZ_DATA];
const soma = (valores: number[]) => Math.round(valores.reduce((s, v) => s + v, 0) * 100) / 100;

test('todo tópico de edital tem aula e pelo menos dez questões', () => {
  const fracos: string[] = [];
  for (const concurso of CARREIRAS) {
    const indice = indexarTreinoEdital(concurso.id, QUESTOES);
    for (const disciplina of concurso.disciplinas) {
      for (const topico of disciplina.topicos) {
        const { teoriaTopicoId, questoesDisciplinaId } = resolverLinksTopicoEdital(concurso.id, disciplina.id, topico);
        const treino = resolverTreinoEdital(indice, topico.id, questoesDisciplinaId, teoriaTopicoId);
        if (!teoriaTopicoId || !treino?.topicosIds || treino.total < 10) fracos.push(`${concurso.id}/${topico.id}: ${treino?.total ?? 0}`);
      }
    }
  }
  assert.deepEqual(fracos, []);
});

test('número de edital só aparece com o link do edital; sem ele, a tela avisa que é modelo', () => {
  for (const c of CARREIRAS) {
    assert.match(c.linkEdital, /^https:\/\//, c.id);
    if (!c.edital) {
      assert.ok(c.modeloReferencia, `${c.id} não avisa que é modelo de referência`);
      assert.equal(c.totalVagas ?? c.remuneracao, undefined, `${c.id} mostra vagas ou salário sem edital`);
      continue;
    }
    assert.ok(c.edital.documento && c.anoReferencia, c.id);
    assert.equal(soma(c.disciplinas.map((d) => d.questoesQtd)), c.regrasPontuacao.totalQuestoes, `${c.id}: total de questões`);
  }
});

test('o perfil segue a prova oficial do acervo quando ela é do mesmo ano', () => {
  let comparadas = 0;
  for (const prova of INDICE_PROVAS.filter((p) => ['PM', 'CBM', 'CFO'].includes(p.categoria))) {
    // Cabo, músico e especialista fazem outra prova.
    if (/cabo|músico|especialista/i.test(prova.cargo)) continue;
    for (const id of concursosDaProva(prova)) {
      const c = CONCURSOS_DATA.find((x) => x.id === id)!;
      if (!c.edital || c.anoReferencia !== prova.ano) continue;
      comparadas++;
      assert.equal(c.formatoProva.startsWith('Certo'), prova.formato === 'CERTO_ERRADO', `${id} × ${prova.id}: formato`);
      if (prova.formato === 'MULTIPLA_ESCOLHA') assert.equal(c.formatoProva.includes('E)'), prova.letras === 5, `${id} × ${prova.id}: alternativas`);
      assert.ok(prova.ultimaNumerada <= c.regrasPontuacao.totalQuestoes, `${id} × ${prova.id}: ${prova.ultimaNumerada} questões na prova`);
    }
  }
  assert.ok(comparadas >= 8, `só ${comparadas} provas comparadas`);
});

test('nenhum texto de carreira mostra código interno', () => {
  const codigos = new Set([...Object.keys(indiceTeoria), ...CONCURSOS_DATA.flatMap((c) => c.disciplinas.flatMap((d) => d.topicos.map((t) => t.id)))]);
  for (const c of CONCURSOS_DATA) {
    const textos = [
      c.nome, c.cargo, c.orgao, c.resumoBanca, c.modeloReferencia, c.observacaoEdital, ...c.legislacaoPrincipal,
      ...c.disciplinas.flatMap((d) => [d.nome, ...d.topicos.flatMap((t) => [t.nome, ...t.subitens])]),
    ].join(' ');
    for (const palavra of textos.match(/\b[a-z0-9]+(?:-[a-z0-9]+){1,}\b/g) ?? []) assert.ok(!codigos.has(palavra), `${c.id}: ${palavra}`);
  }
});

test('simulado inteiro sai com o total, os pesos, o tempo e a divisão do edital', () => {
  for (const concurso of CARREIRAS) {
    const { id } = concurso;
    const { totalQuestoes, pontuacaoMaxima } = concurso.regrasPontuacao;
    const s = montarSimuladoAdaptativo({ concurso, tentativas: [], questoes: QUESTOES, totalDesejado: totalQuestoes, multibancas: true });
    assert.equal(s.questoes.length, totalQuestoes, id);
    for (const d of concurso.disciplinas) {
      assert.equal(s.distribuicao.find((x) => x.disciplinaId === d.id)?.cotaQuestoes, d.questoesQtd, `${id}/${d.id}`);
    }
    assert.equal(soma([s.pontosMaximos]), soma(concurso.disciplinas.map((d) => d.questoesQtd * (d.valorQuestao ?? d.peso))), `${id}: pontos`);
    assert.ok(s.pontosMaximos <= pontuacaoMaxima + 0.01, `${id}: ${s.pontosMaximos} pontos na objetiva, ${pontuacaoMaxima} no edital`);
    const minutos = minutosDaProva(concurso.edital?.duracao);
    if (minutos) assert.equal(s.duracaoMinutosSugerida, minutos, id);
    const gabarito = Object.fromEntries(s.questoes.map((q) => [q.id, q.gabaritoOficial]));
    const { resultado } = avaliarSimulado(s.questoes, gabarito, {}, concurso.regrasPontuacao, s.pesos);
    assert.equal(soma([resultado.pontosLiquidos]), soma([s.pontosMaximos]), `${id}: gabarito inteiro não dá nota máxima`);
  }
});

test('"4h30" vira minutos e prova de dois dias não tem tempo único', () => {
  assert.equal(minutosDaProva('4h30'), 270);
  assert.equal(minutosDaProva('5h'), 300);
  assert.equal(minutosDaProva('4 horas'), 240);
  assert.equal(minutosDaProva('4 horas na objetiva e 3 horas nos estudos de caso'), 240);
  assert.equal(minutosDaProva('4h30 por dia, em dois dias'), null);
  assert.equal(minutosDaProva(undefined), null);
});
