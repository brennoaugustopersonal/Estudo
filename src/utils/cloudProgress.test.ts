import test from 'node:test';
import assert from 'node:assert/strict';
import { documentoProgresso, lerProgresso, reconciliarProgresso, temProgressoParaRecuperar } from './cloudProgress';
import { prepararBackup } from './restoreBackup';
import { sanitizarHistoricoXPImportado } from './urlSecurity';

test('o resumo mantém o formato legado até o primeiro reset e preserva gerações posteriores', () => {
  const inicial = lerProgresso({ xpTotal: 150 });
  assert.ok(!Object.hasOwn(documentoProgresso(inicial), 'geracao'));
  for (const geracao of ['', 'reset', 'restauracao']) {
    const atual = { ...inicial, geracao };
    assert.deepEqual(lerProgresso(documentoProgresso(atual)), atual);
  }
});

test('a cópia de recuperação ignora a conta vazia, mas inclui a primeira sessão de estudo', () => {
  const inicial = {
    xpTotal: 80, historicoXP: [{ id: 'xp-init' }], tentativas: [], itensRevisao: [],
    topicosEstudados: {}, questoesFavoritas: [], artigosLidos: [], licoesConcluidas: [], medalhas: [],
  };
  assert.equal(temProgressoParaRecuperar(inicial), false);
  assert.equal(temProgressoParaRecuperar({ ...inicial, xpTotal: 0, historicoXP: [] }), false);
  assert.ok(temProgressoParaRecuperar({ ...inicial, tentativas: [{ questaoId: 'q' }] }));
  assert.ok(temProgressoParaRecuperar({ ...inicial, artigosLidos: ['artigo'] }));
});

test('reset e restauração substituem o resumo e ignoram gravações de aparelhos antigos', () => {
  const antigo = lerProgresso({ xpTotal: 999, totalResolvidas: 10, questoesFavoritas: ['antiga'] });
  const reset = lerProgresso({ geracao: 'reset' });
  const backup = lerProgresso({ geracao: 'backup', xpTotal: 15, questoesFavoritas: ['nova'] });
  assert.deepEqual(reconciliarProgresso(antigo, reset, antigo, antigo.geracao), reset);
  assert.deepEqual(reconciliarProgresso(reset, antigo, antigo), reset);
  assert.deepEqual(reconciliarProgresso(antigo, backup, antigo, antigo.geracao), backup);
  assert.deepEqual(reconciliarProgresso(backup, reset, backup, antigo.geracao), backup);
  assert.deepEqual(reconciliarProgresso(backup, reset, reset), backup);
});

test('o histórico de XP exportado não perde registros depois do item 5000', () => {
  const registros = Array.from({ length: 5001 }, (_, i) => ({
    id: `x${i}`, descricao: 'Teste', pontosXP: 5, data: '2026-12-20T18:00:00Z', origem: 'QUESTAO',
  }));
  assert.deepEqual(sanitizarHistoricoXPImportado(registros), registros);
});

test('aparelho novo não reduz o XP nem apaga o resumo consolidado', () => {
  const remoto = lerProgresso({
    xpTotal: 950, totalResolvidas: 25, totalAcertos: 20,
    resumoDiario: { '2026-12-20': { q: 25, a: 20, t: 30 } },
    topicosEstudados: { sql: 'DOMINADO' },
    questoesFavoritas: ['a'], artigosLidos: ['2'],
  });
  const local = lerProgresso({ xpTotal: 80, topicosEstudados: { sql: 'LIDO' } });
  assert.deepEqual(reconciliarProgresso(remoto, local, lerProgresso()), remoto);
});

test('não avaliado remove só o nível carregado, sem apagar avanço de outro aparelho', () => {
  const anterior = lerProgresso({ topicosEstudados: { sql: 'LIDO', rede: 'LIDO' } });
  const remoto = lerProgresso({ topicosEstudados: { sql: 'LIDO', rede: 'DOMINADO', dados: 'LIDO' } });
  assert.deepEqual(reconciliarProgresso(remoto, lerProgresso(), anterior).topicosEstudados,
    { rede: 'DOMINADO', dados: 'LIDO' });
});

test('troca de favorita com contagem constante preserva adição concorrente', () => {
  const anterior = lerProgresso({ questoesFavoritas: ['x'] });
  const remoto = lerProgresso({ questoesFavoritas: ['x', 'z'] });
  const local = lerProgresso({ questoesFavoritas: ['y'] });
  assert.deepEqual(reconciliarProgresso(remoto, local, anterior).questoesFavoritas, ['z', 'y']);
});

test('backup parcial, inválido ou de outra conta não pode ser aplicado', () => {
  for (const item of [{ xpTotal: 0 }, { versaoBackup: 3, tentativas: [null] }, { uid: 'B', versaoBackup: 3 }]) {
    assert.throws(() => prepararBackup(JSON.stringify(item), 'A'));
  }
});
