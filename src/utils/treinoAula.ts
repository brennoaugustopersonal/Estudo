import type { ConcursoId, Questao } from '../types';
import { topicosDaAula } from './indiceTeoria';

export interface TreinoDaAula {
  topicosIds: string[];
  total: number;
  oficiais: number;
  /** A lista é só da carreira ativa; quando falso, reúne todas as carreiras. */
  daCarreira: boolean;
}

/** Abaixo disso a lista da carreira é curta demais para praticar a aula. */
const MINIMO_DA_CARREIRA = 10;

/** Questões que praticam uma aula: as da carreira, ou as de todas as carreiras quando aquelas são poucas. */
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
  const soDaCarreira = daCarreira.length >= MINIMO_DA_CARREIRA || daCarreira.length === todas.length;
  const lista = soDaCarreira ? daCarreira : todas;
  return {
    topicosIds,
    total: lista.length,
    oficiais: lista.filter((q) => q.tipo === 'REAL').length,
    daCarreira: soDaCarreira,
  };
}

export function rotuloTreino(treino: { total: number; oficiais: number }): string {
  const total = treino.total.toLocaleString('pt-BR');
  if (!treino.oficiais) return `${total} ${treino.total === 1 ? 'questão' : 'questões'} de treino`;
  const oficiais = `${treino.oficiais.toLocaleString('pt-BR')} de prova oficial`;
  return treino.oficiais === treino.total ? oficiais : `${total} questões, ${oficiais}`;
}
