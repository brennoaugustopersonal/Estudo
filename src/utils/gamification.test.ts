import test from 'node:test';
import assert from 'node:assert/strict';
import { calcularNivelUsuario, verificarMedalhas, MEDALHAS_PADRAO } from './gamification';
import { TentativaRegistro } from '../types';

test('gamification: cálculo progressivo de níveis por XP', () => {
  const n1 = calcularNivelUsuario(0);
  assert.equal(n1.nivel, 1);
  assert.equal(n1.titulo, 'Recruta do Edital');
  assert.equal(n1.progressoNivelPercentual, 0);

  const n2 = calcularNivelUsuario(200);
  assert.equal(n2.nivel, 2);
  assert.equal(n2.titulo, 'Aspirante Operacional');
  assert.ok(n2.progressoNivelPercentual > 0);

  const n4 = calcularNivelUsuario(1000);
  assert.equal(n4.nivel, 4);
  assert.equal(n4.titulo, 'Especialista em Bancas');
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
