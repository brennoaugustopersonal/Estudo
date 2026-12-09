import test from 'node:test';
import assert from 'node:assert/strict';
import {
  sanitizarHistoricoXPImportado,
  sanitizarItensRevisaoImportados,
  sanitizarMedalhasImportadas,
  sanitizarTentativasImportadas,
} from './urlSecurity';
import { MEDALHAS_PADRAO } from './gamification';

test('backup sanitizado descarta tentativas malformadas e tipoErro desconhecido', () => {
  const limpas = sanitizarTentativasImportadas([
    {
      id: 't-ok',
      questaoId: 'q-1',
      respostaUsuario: 'a',
      acertou: true,
      tempoSegundos: 12.6,
      confianca: 'BAIXA',
      tipoErro: 'INJECTION',
      dataTentativa: new Date().toISOString(),
    },
    { id: 't-ruim', questaoId: 'q-1', respostaUsuario: 'A', acertou: 'sim', tempoSegundos: -5 },
    null,
  ]);

  assert.equal(limpas.length, 1);
  assert.equal(limpas[0].respostaUsuario, 'A');
  assert.equal(limpas[0].tempoSegundos, 13);
  assert.equal(limpas[0].tipoErro, undefined);
});

test('backup sanitizado impede itens SM-2 com fator ou datas corrompidas', () => {
  const itens = sanitizarItensRevisaoImportados([
    {
      questaoId: 'q-1',
      topicoId: 'topico',
      disciplinaId: 'disciplina',
      intervaloDias: 3,
      fatorFacilidade: 2.5,
      repeticoes: 2,
      proximaRevisaoData: new Date().toISOString(),
      ultimaRevisaoData: new Date().toISOString(),
      historicoAcertos: [true, false, 'sim'],
    },
    {
      questaoId: 'q-corrompida',
      topicoId: 'topico',
      disciplinaId: 'disciplina',
      intervaloDias: 999999,
      fatorFacilidade: 0.2,
      repeticoes: -2,
      proximaRevisaoData: 'nunca',
      ultimaRevisaoData: 'ontem',
    },
  ]);

  assert.equal(itens.length, 1);
  assert.deepEqual(itens[0].historicoAcertos, [true, false]);
});

test('histórico XP importado preserva somente origem conhecida e XP finito', () => {
  const historico = sanitizarHistoricoXPImportado([
    {
      id: 'xp-1',
      descricao: 'Questão respondida',
      pontosXP: 10,
      data: new Date().toISOString(),
      origem: 'QUESTAO',
    },
    {
      id: 'xp-ruim',
      descricao: 'Fraude',
      pontosXP: 999999999,
      data: new Date().toISOString(),
      origem: 'ADMIN',
    },
  ]);

  assert.equal(historico.length, 1);
  assert.equal(historico[0].origem, 'QUESTAO');
});

test('medalhas importadas não aceitam medalha arbitrária nem progresso fora da meta', () => {
  const padrao = MEDALHAS_PADRAO;
  const primeira = padrao[0];
  const resultado = sanitizarMedalhasImportadas(
    [
      { id: primeira.id, desbloqueada: true, progressoAtual: primeira.metaProgresso + 99, dataDesbloqueio: new Date().toISOString() },
      { id: 'medalha-injetada', desbloqueada: true, progressoAtual: 999 },
    ],
    padrao
  );

  assert.equal(resultado.length, padrao.length);
  assert.equal(resultado.some((m) => m.id === 'medalha-injetada'), false);
  assert.equal(resultado[0].desbloqueada, true);
  assert.equal(resultado[0].progressoAtual, primeira.metaProgresso);
});
