import type { ConcursoId, Questao } from '../types';
import { topicosDaAula } from './indiceTeoria';

export interface TreinoDaAula {
  topicosIds: string[];
  total: number;
  oficiais: number;
  /** Há questões da aula direcionadas à carreira ativa. */
  daCarreira: boolean;
}

/** Questões que praticam uma aula: primeiro as da carreira; sem elas, as de qualquer carreira. */
export function resolverTreinoDaAula(
  questoes: Questao[],
  aulaId: string,
  concursoId: ConcursoId
): TreinoDaAula | undefined {
  const topicosIds = topicosDaAula(aulaId);
  const ids = new Set(topicosIds);
  const todas = questoes.filter((q) => ids.has(q.topicoId));
  if (!todas.length) return undefined;
  const daCarreira = todas.filter((q) => q.concursoAlvo.includes(concursoId));
  const lista = daCarreira.length ? daCarreira : todas;
  return {
    topicosIds,
    total: lista.length,
    oficiais: lista.filter((q) => q.tipo === 'REAL').length,
    daCarreira: daCarreira.length > 0,
  };
}

export function rotuloTreino(treino: { total: number; oficiais: number }): string {
  const total = treino.total.toLocaleString('pt-BR');
  if (!treino.oficiais) return `${total} ${treino.total === 1 ? 'questão' : 'questões'} de treino`;
  const oficiais = `${treino.oficiais.toLocaleString('pt-BR')} de prova oficial`;
  return treino.oficiais === treino.total ? oficiais : `${total} questões, ${oficiais}`;
}
