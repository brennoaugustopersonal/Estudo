import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calcularNivelUsuario,
  contarAvaliacoesRevisaoRealizadas,
  normalizarProgressoMemoriaAco,
  verificarMedalhas,
  MEDALHAS_PADRAO,
} from './gamification';
import { ItemRevisaoEspacada, TentativaRegistro } from '../types';

test('gamification: cálculo progressivo de 12 patentes militares por XP', () => {
  const n1 = calcularNivelUsuario(0);
  assert.equal(n1.nivel, 1);
  assert.equal(n1.titulo, 'Soldado');
  assert.equal(n1.progressoNivelPercentual, 0);

  const n2 = calcularNivelUsuario(200);
  assert.equal(n2.nivel, 2);
  assert.equal(n2.titulo, 'Cabo');
  assert.ok(n2.progressoNivelPercentual > 0);

  const n4 = calcularNivelUsuario(1000);
  assert.equal(n4.nivel, 4);
  assert.equal(n4.titulo, '2º Sargento');

  const n12 = calcularNivelUsuario(9000);
  assert.equal(n12.nivel, 12);
  assert.equal(n12.titulo, 'Coronel');
});

test('gamification: desbloqueio de medalha Primeiro Tiro na primeira questão', () => {
  const tentativas: TentativaRegistro[] = [
    {
      id: 't-1',
      questaoId: 'cebraspe-pcma-port-01',
      respostaUsuario: 'A',
      acertou: true,
      tempoSegundos: 45,
      confianca: 'ALTA',
      dataTentativa: new Date().toISOString(),
    },
  ];

  const resultado = verificarMedalhas({
    tentativas,
    licoesConcluidas: [],
    simuladosAprovados: 0,
    revisoesRealizadas: 0,
    prontidaoPercentual: 5,
    medalhasAtuais: MEDALHAS_PADRAO,
  });

  const medalhaTiro = resultado.medalhasAtualizadas.find((m) => m.id === 'badge-primeiro-tiro');
  assert.ok(medalhaTiro);
  assert.equal(medalhaTiro?.desbloqueada, true);
  assert.ok(resultado.novasMedalhasDesbloqueadas.some((m) => m.id === 'badge-primeiro-tiro'));
  assert.ok(resultado.xpGanhoTotal >= 50);
});

test('gamification: conclusão da lição de crase desbloqueia Mestre da Crase', () => {
  const resultado = verificarMedalhas({
    tentativas: [],
    licoesConcluidas: ['aula-crase-23-subtopicos'],
    simuladosAprovados: 0,
    revisoesRealizadas: 0,
    prontidaoPercentual: 10,
    medalhasAtuais: MEDALHAS_PADRAO,
  });

  const mestreCrase = resultado.medalhasAtualizadas.find((m) => m.id === 'badge-mestre-crase');
  assert.ok(mestreCrase);
  assert.equal(mestreCrase?.desbloqueada, true);
  assert.equal(mestreCrase?.progressoAtual, 1);
  assert.equal(resultado.xpGanhoTotal, 150);
});

test('regressão: outra lição qualquer não desbloqueia Mestre da Crase', () => {
  const resultado = verificarMedalhas({
    tentativas: [],
    licoesConcluidas: ['outra-licao'],
    simuladosAprovados: 0,
    revisoesRealizadas: 0,
    prontidaoPercentual: 10,
    medalhasAtuais: MEDALHAS_PADRAO,
  });

  const mestreCrase = resultado.medalhasAtualizadas.find((m) => m.id === 'badge-mestre-crase');
  assert.equal(mestreCrase?.desbloqueada, false);
  assert.equal(mestreCrase?.progressoAtual, 0);
});

test('regressão: erro consciente não conta como chute, mas baixa confiança não entra na medalha Estrategista', () => {
  const tentativas: TentativaRegistro[] = Array.from({ length: 10 }, (_, i) => ({
    id: 't-sem-chute-' + i,
    questaoId: 'q-' + i,
    respostaUsuario: 'A',
    acertou: i % 2 === 0,
    tempoSegundos: 40,
    confianca: i === 0 ? 'BAIXA' : 'MEDIA',
    tipoErro: i % 2 === 0 ? undefined : 'FALTA_CONHECIMENTO',
    dataTentativa: new Date().toISOString(),
  }));

  const resultado = verificarMedalhas({
    tentativas,
    licoesConcluidas: [],
    simuladosAprovados: 0,
    revisoesRealizadas: 0,
    prontidaoPercentual: 10,
    medalhasAtuais: MEDALHAS_PADRAO,
  });

  const estrategista = resultado.medalhasAtualizadas.find((m) => m.id === 'badge-sem-chute');
  assert.equal(estrategista?.progressoAtual, 9);
  assert.equal(estrategista?.desbloqueada, false);
});

test('regressão: primeira inserção na fila SM-2 não conta como avaliação de revisão realizada', () => {
  const itens = Array.from({ length: 5 }, (_, index): ItemRevisaoEspacada => ({
    questaoId: `q-${index}`,
    topicoId: 'topico',
    disciplinaId: 'disciplina',
    intervaloDias: 1,
    fatorFacilidade: 2.5,
    repeticoes: 1,
    proximaRevisaoData: '2026-01-01',
    ultimaRevisaoData: '2025-12-31',
    historicoAcertos: [true],
  }));

  assert.equal(contarAvaliacoesRevisaoRealizadas(itens), 0);

  const comReavaliacoes = itens.map((item) => ({ ...item, historicoAcertos: [true, true] }));
  assert.equal(contarAvaliacoesRevisaoRealizadas(comReavaliacoes), 5);

  const normalizadasLegadas = normalizarProgressoMemoriaAco(
    MEDALHAS_PADRAO.map((medalha) =>
      medalha.id === 'badge-memoria-aco' ? { ...medalha, progressoAtual: 4 } : medalha
    ),
    itens
  );
  assert.equal(normalizadasLegadas.find((m) => m.id === 'badge-memoria-aco')?.progressoAtual, 0);
});

test('regressão: Memória Blindada não desbloqueia com apenas 4 avaliações de revisão', () => {
  const resultado = verificarMedalhas({
    tentativas: [],
    licoesConcluidas: [],
    simuladosAprovados: 0,
    revisoesRealizadas: 4,
    prontidaoPercentual: 10,
    medalhasAtuais: MEDALHAS_PADRAO,
  });

  const memoria = resultado.medalhasAtualizadas.find((m) => m.id === 'badge-memoria-aco');
  assert.equal(memoria?.progressoAtual, 4);
  assert.equal(memoria?.desbloqueada, false);
  assert.equal(resultado.novasMedalhasDesbloqueadas.some((m) => m.id === 'badge-memoria-aco'), false);
});

test('regressão: datas inválidas não quebram obterDataChaveLocal nem listarBonusPendentes', async () => {
  const { obterDataChaveLocal, gerarMissoesDiarias, listarBonusPendentes } = await import('./engagementEngine');
  assert.equal(obterDataChaveLocal(new Date('data-invalida')), '');
  const resumo = gerarMissoesDiarias({
    tentativas: [
      {
        id: 't-hoje-1',
        questaoId: 'q-1',
        respostaUsuario: 'A',
        acertou: true,
        tempoSegundos: 20,
        confianca: 'ALTA',
        dataTentativa: new Date().toISOString(),
      },
      {
        id: 't-hoje-2',
        questaoId: 'q-2',
        respostaUsuario: 'A',
        acertou: true,
        tempoSegundos: 20,
        confianca: 'ALTA',
        dataTentativa: new Date().toISOString(),
      },
      {
        id: 't-hoje-3',
        questaoId: 'q-3',
        respostaUsuario: 'A',
        acertou: true,
        tempoSegundos: 20,
        confianca: 'ALTA',
        dataTentativa: new Date().toISOString(),
      },
    ],
    historicoXP: [
      { id: 'bad-1', descricao: 'Registro corrompido', pontosXP: 5, data: 'invalida', origem: 'SM2' },
    ],
    revisoesPendentes: 0,
  });
  const bonus = listarBonusPendentes(resumo, [
    { id: 'bad-2', descricao: 'Missão Diária: Fila SM-2 em Dia', pontosXP: 30, data: 'invalida', origem: 'MEDALHA' },
  ]);
  assert.equal(bonus.length, 1);
});
