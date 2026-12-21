import test from 'node:test';
import assert from 'node:assert/strict';
import { montarComentarioPedagogico, obterPlanoAcaoTipoErro, avaliarCoberturaPedagogica } from './questionPedagogy';
import { QUESTOES_DATA } from '../data/questoes';
import type { Questao } from '../types';

const questaoBase: Questao = {
  id: 'q-teste',
  tipo: 'ADAPTADA',
  concursoAlvo: ['pcma-investigador'],
  formato: 'MULTIPLA_ESCOLHA',
  enunciado: 'Enunciado de teste',
  alternativas: [
    { letra: 'A', texto: 'Errada' },
    { letra: 'B', texto: 'Certa' },
  ],
  gabaritoOficial: 'B',
  banca: 'CEBRASPE / CESPE',
  concursoOrigem: 'Prova teste',
  cargoOrigem: 'Cargo teste',
  ano: 2025,
  numeroOriginal: 1,
  disciplinaId: 'd1',
  disciplinaNome: 'Disciplina',
  topicoId: 't1',
  topicoNome: 'Tópico',
  explicacao: 'Fundamentação central.',
  justificativaAlternativas: {
    A: 'Incorreta por violar a regra.',
    B: 'Correta por aplicar a regra.',
  },
  conceitoChave: 'Conceito nuclear.',
  padraoCobranca: 'Cobrança de exceção.',
  padraoErroExplorado: 'Troca de regra por exceção.',
  armadilhaIdentificada: 'Distrator com generalização indevida.',
  estrategiaResolucao: 'Identifique exceção antes da regra.',
  nivelDificuldade: 'Médio',
  statusLegislacao: 'VIGENTE',
  fonteOficialUrl: 'https://example.com/fonte',
  fonteNome: 'Fonte teste',
};

test('questionPedagogy: monta comentário estruturado preservando metadados pedagógicos', () => {
  const comentario = montarComentarioPedagogico(questaoBase, 'DESATENCAO');
  assert.equal(comentario.fundamentacao, questaoBase.explicacao);
  // O gabarito já está na fundamentação: só as alternativas erradas ganham justificativa própria.
  assert.deepEqual(
    comentario.justificativas.map((j) => j.letra),
    Object.keys(questaoBase.justificativaAlternativas!).filter((l) => l !== questaoBase.gabaritoOficial)
  );
  assert.deepEqual(
    comentario.destaques.map((d) => d.texto),
    [
      questaoBase.conceitoChave,
      questaoBase.padraoErroExplorado,
      questaoBase.armadilhaIdentificada,
      questaoBase.estrategiaResolucao,
    ]
  );
  assert.equal(comentario.planoAcao?.titulo, 'Reduzir perda por distratores e pressa');
});

test('questionPedagogy: chute recebe plano explícito de não consolidar acerto por sorte', () => {
  const plano = obterPlanoAcaoTipoErro('CHUTE');
  assert.match(plano?.acaoImediata || '', /Mesmo que tenha acertado/i);
  assert.match(plano?.focoRevisao || '', /24h/i);
});

test('questionPedagogy: cobertura estrutural mínima é válida em todo o banco local', () => {
  const invalidas = QUESTOES_DATA.filter((q) => !avaliarCoberturaPedagogica(q).completa);
  assert.equal(
    invalidas.length,
    0,
    `Questões sem comentário estrutural completo: ${invalidas.slice(0, 5).map((q) => q.id).join(', ')}`
  );
});
