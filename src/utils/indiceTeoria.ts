import { AULAS_IRMAS, TOPICOS_DE_TREINO_POR_AULA } from '../data/aulasPorTopico';
import INDICE from '../data/indiceTeoria.json';

type EntradaIndice = [moduloId: string, titulo: string];

export function indexarTeoria(
  modulos: { id: string; topicos: { id: string; titulo: string }[] }[]
): Record<string, EntradaIndice> {
  return Object.fromEntries(
    modulos.flatMap((m) => m.topicos.map((t): [string, EntradaIndice] => [t.id, [m.id, t.titulo.trim()]]))
  );
}

const indice = INDICE as unknown as Record<string, EntradaIndice>;

const aulaDoTreino = new Map(
  Object.entries(TOPICOS_DE_TREINO_POR_AULA).flatMap(([aula, topicos]) => topicos.map((t) => [t, aula] as const))
);

/** Aula correspondente a um tópico de questão, quando existe. */
export function aulaDoTopico(topicoId: string): { moduloId: string; topicoId: string; titulo: string } | undefined {
  const aulaId = Object.hasOwn(indice, topicoId) ? topicoId : aulaDoTreino.get(topicoId);
  const entrada = aulaId ? indice[aulaId] : undefined;
  return entrada && { moduloId: entrada[0], topicoId: aulaId!, titulo: entrada[1] };
}

/** Todos os tópicos de questão que praticam uma aula: o dela, os das aulas irmãs e os do treino. */
export function topicosDaAula(aulaId: string): string[] {
  const aulas = new Set([aulaId, ...AULAS_IRMAS.filter((g) => g.includes(aulaId)).flat()]);
  return [...aulas].flatMap((id) => [id, ...(TOPICOS_DE_TREINO_POR_AULA[id] ?? [])]);
}
