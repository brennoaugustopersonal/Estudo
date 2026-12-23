import assert from 'node:assert/strict';
import test from 'node:test';
import { CONCURSOS_DATA } from '../data/concursos';
import { idArtigo } from './artigosLidos';
import { calcularEstatisticasEditalVerticalizado, resolverLinksTopicoEdital } from './editalLinks';
import { topicosDaAula } from './indiceTeoria';
import { idAulaLida, nivelPorDesempenho, progressoDoEdital, type NivelTopico } from './progressoEdital';
import { contarTopicosCumulativosEdital } from './readiness';
import { CONFIG_CRONOGRAMA_PADRAO } from '../config/cronograma';
import { gerarCronogramaSemanalAdaptativo } from './cronogramaEngine';

const pcma = CONCURSOS_DATA.find((c) => c.id === 'pcma-investigador')!;

test('estudar no app avança o edital das 231 carreiras até 100%', () => {
  for (const concurso of CONCURSOS_DATA) {
    const estudo: Record<string, NivelTopico> = {};
    const topicos = concurso.disciplinas.flatMap((d) => d.topicos.map((t) => ({ d, t })));
    for (const { d, t } of topicos) {
      const aula = resolverLinksTopicoEdital(concurso.id, d.id, t).teoriaTopicoId!;
      estudo[idAulaLida(aula)] = 'LIDO';
      estudo[topicosDaAula(aula)[0]] = 'DOMINADO';
    }
    const { niveis, mapa } = progressoDoEdital(concurso, {}, estudo, []);
    const contagem = contarTopicosCumulativosEdital(topicos.map(({ t }) => t.id), niveis);
    assert.equal(contagem.topicosDominados, contagem.totalTopicosEdital, concurso.id);
    assert.ok(calcularEstatisticasEditalVerticalizado(concurso, mapa).percentualGeral >= 40, concurso.id);
  }
});

test('aula, questões e artigos marcam só o que foi estudado e preservam a marcação manual', () => {
  const topico = pcma.disciplinas.flatMap((d) => d.topicos.map((t) => ({ d, t })))
    .find(({ d, t }) => resolverLinksTopicoEdital(pcma.id, d.id, t).leis.some((l) => l.artigo))!;
  const { teoriaTopicoId: aula, leis } = resolverLinksTopicoEdital(pcma.id, topico.d.id, topico.t);
  const chave = `${pcma.id}::${topico.t.id}::0`;
  const vazio = progressoDoEdital(pcma, {}, {}, []);
  assert.deepEqual([vazio.mapa, vazio.automaticos, vazio.niveis], [{}, {}, {}]);
  const leu = progressoDoEdital(pcma, {}, { [idAulaLida(aula!)]: 'LIDO' }, []);
  assert.deepEqual(leu.automaticos[topico.t.id], ['teoria']);
  assert.equal(leu.niveis[topico.t.id], 'LIDO');
  const artigos = leis.filter((l) => l.artigo).map((l) => idArtigo(l.id, l.artigo!));
  assert.deepEqual(progressoDoEdital(pcma, {}, {}, artigos).automaticos[topico.t.id], ['leiSeca']);
  const chaves = Object.keys(leu.mapa);
  assert.ok(chaves.length);
  const manual = { [chaves[0]]: { teoria: false, leiSeca: false, questoes: false, revisao1: true, revisao2: false, nota: 'x' } };
  const misto = progressoDoEdital(pcma, manual, { [idAulaLida(aula!)]: 'LIDO' }, []).mapa[chaves[0]];
  assert.deepEqual([misto.teoria, misto.revisao1, misto.nota], [true, true, 'x'], chave);
  assert.equal(manual[chaves[0]].teoria, false);
});

test('domínio exige amostra e acerto recente', () => {
  assert.equal(nivelPorDesempenho([true]), undefined);
  assert.equal(nivelPorDesempenho([true, true, true, true]), undefined);
  assert.equal(nivelPorDesempenho([true, true, true, true, false]), 'DOMINADO');
  assert.equal(nivelPorDesempenho([true, true, true, false, false]), 'PRATICADO');
  assert.equal(nivelPorDesempenho([...Array(10).fill(false), ...Array(10).fill(true)]), 'DOMINADO');
});

test('o cronograma segue para a próxima aula, mas não troca o plano de hoje no meio do dia', () => {
  const gerar = (estudo: Record<string, NivelTopico>, hoje: Date, estudadosHoje: string[] = [], artigosLidos: string[] = []) =>
    gerarCronogramaSemanalAdaptativo({
      concurso: pcma,
      config: CONFIG_CRONOGRAMA_PADRAO,
      tentativas: [],
      todasQuestoes: [],
      itensRevisao: [],
      progressoLeiSeca: { artigosLidos, artigosFavoritos: [], notasArtigos: {}, acertosLacunasTotal: 0 },
      progresso: progressoDoEdital(pcma, {}, estudo, artigosLidos),
      estudadosHoje,
      hoje,
    });
  const terca = new Date(2026, 11, 22, 10);
  const antes = gerar({}, terca).blocosPorDia[2];
  assert.equal(antes.some((b) => b.tipo === 'REVISAO_SM2'), false, 'sem questão vencida não há bloco vazio de revisão');
  const teoria = antes.find((b) => b.tipo === 'TEORIA')!;
  const lei = antes.find((b) => b.tipo === 'LEI_SECA')!;
  assert.ok(teoria.titulo.startsWith('Aula: ') && lei.lei?.artigo);
  const estudo: Record<string, NivelTopico> = { [idAulaLida(teoria.teoriaTopicoId!)]: 'LIDO' };
  const artigo = idArtigo(lei.lei!.id, lei.lei!.artigo!);
  const durante = gerar(estudo, terca, [idAulaLida(teoria.teoriaTopicoId!), artigo], [artigo]).blocosPorDia[2];
  assert.deepEqual(durante.map((b) => b.titulo), antes.map((b) => b.titulo));
  const semanaSeguinte = gerar(estudo, new Date(2026, 11, 29, 10), [], [artigo]);
  const aulas = Object.values(semanaSeguinte.blocosPorDia).flat().filter((b) => b.tipo === 'TEORIA').map((b) => b.teoriaTopicoId);
  assert.ok(!aulas.includes(teoria.teoriaTopicoId));
  assert.equal(new Set(aulas).size, aulas.length, 'a semana não repete aula');
});
