import test from 'node:test';
import assert from 'node:assert/strict';
import type { ItemRevisaoEspacada } from '../types';
import { CONCURSOS_DATA } from '../data/concursos';
import { gerarCronogramaSemanalAdaptativo } from './cronogramaEngine';
import { CONFIG_CRONOGRAMA_PADRAO } from '../config/cronograma';

const base = {
  concurso: CONCURSOS_DATA.find(c => c.id === 'pcma-investigador')!,
  tentativas: [],
  todasQuestoes: [],
  itensRevisao: [{ proximaRevisaoData: '2020-01-01' } as ItemRevisaoEspacada],
  progressoLeiSeca: { artigosLidos: [], artigosFavoritos: [], notasArtigos: {}, acertosLacunasTotal: 0 },
};

test('PCMA: cada um dos 540 dias ativos usa exatamente a carga configurada', () => {
  let dias = 0;
  let acima = 0;
  let abaixo = 0;
  let maiorExcesso = 0;
  for (let horasPorDia = 1; horasPorDia <= 8; horasPorDia += 0.5) {
    for (const diasSemanaAtivos of [[1, 3, 5], [1, 2, 3, 4, 5, 6]]) {
      for (const incluirTAF of [true, false]) {
        for (const incluirDiscursiva of [true, false]) {
          const config = { ...CONFIG_CRONOGRAMA_PADRAO, horasPorDia, diasSemanaAtivos, incluirTAF, incluirDiscursiva };
          const { blocosPorDia } = gerarCronogramaSemanalAdaptativo({ ...base, config });
          for (const blocos of Object.values(blocosPorDia)) {
            if (!blocos.length) continue;
            dias++;
            assert.equal(blocos[0].tipo, 'REVISAO_SM2');
            assert.ok(blocos.every(b => Number.isInteger(b.duracaoMinutos) && b.duracaoMinutos > 0));
            assert.ok(incluirTAF || !blocos.some(b => b.tipo === 'TAF'));
            assert.ok(incluirDiscursiva || !blocos.some(b => b.tipo === 'DISCURSIVA'));
            const delta = blocos.reduce((soma, b) => soma + b.duracaoMinutos, 0) - horasPorDia * 60;
            if (delta > 0) acima++;
            if (delta < 0) abaixo++;
            maiorExcesso = Math.max(maiorExcesso, delta);
          }
        }
      }
    }
  }
  assert.deepEqual({ dias, acima, abaixo, maiorExcesso }, { dias: 540, acima: 0, abaixo: 0, maiorExcesso: 0 });
});

test('PF: uma hora reserva o TAF, alterna matérias e explica adiamentos', () => {
  const concurso = CONCURSOS_DATA.find(c => c.id === 'pf-agente')!;
  const config = { ...CONFIG_CRONOGRAMA_PADRAO, horasPorDia: 1 };
  const { blocosPorDia, avisosPorDia } = gerarCronogramaSemanalAdaptativo({ ...base, concurso, config });
  assert.deepEqual(blocosPorDia[1].map(b => b.duracaoMinutos), [12, 18, 30]);
  assert.equal(blocosPorDia[1].at(-1)?.tipo, 'TAF');
  assert.match(avisosPorDia[1], /Questões e Lei Seca/);
  assert.deepEqual(blocosPorDia[2].map(b => b.tipo), ['REVISAO_SM2', 'LEI_SECA', 'QUESTOES']);
  assert.match(avisosPorDia[6], /Discursiva adiada/);
  assert.deepEqual(blocosPorDia[6].map(b => b.duracaoMinutos), [12, 48]);
});

test('a conclusão usa o dia da semana local, inclusive no domingo e na virada do ano', () => {
  const hoje = new Date(2027, 0, 3, 23, 55);
  const config = { ...CONFIG_CRONOGRAMA_PADRAO, diasSemanaAtivos: [0, 1, 2, 3], dataProvaAlvo: '2027-01-04' };
  const plano = gerarCronogramaSemanalAdaptativo({ ...base, hoje, config });
  assert.equal(plano.datasPorDia[1], '2026-12-28');
  assert.equal(plano.datasPorDia[0], '2027-01-03');
  assert.equal(plano.diasRestantesProva, 1);
  assert.ok(plano.blocosPorDia[0].some(b => b.tipo === 'DISCURSIVA'));
});

test('blocos de teoria e questões levam aos destinos da disciplina no edital da GMI', () => {
  const gmi = CONCURSOS_DATA.find(c => c.id === 'gmi-imperatriz')!;
  const portugues = gmi.disciplinas.find(d => d.id === 'portugues-gmi')!;
  const concurso = { ...gmi, disciplinas: [portugues] };
  const config = CONFIG_CRONOGRAMA_PADRAO;
  const { blocosPorDia } = gerarCronogramaSemanalAdaptativo({ ...base, concurso, config });
  const teoria = blocosPorDia[1].find(b => b.tipo === 'TEORIA')!;
  const questoes = blocosPorDia[1].find(b => b.tipo === 'QUESTOES')!;
  assert.equal(teoria.disciplinaId, portugues.id);
  assert.equal(teoria.teoriaModuloId, 'lingua-portuguesa-completa');
  assert.equal(questoes.disciplinaId, portugues.id);
  assert.equal(questoes.questoesDisciplinaId, 'portugues');
  assert.equal(questoes.questoesOutrasCarreiras, true);
});
