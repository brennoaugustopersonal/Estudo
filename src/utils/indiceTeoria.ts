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

/** Aula correspondente a um tópico de questão, quando existe. */
export function aulaDoTopico(topicoId: string): { moduloId: string; topicoId: string; titulo: string } | undefined {
  const entrada = Object.hasOwn(indice, topicoId) ? indice[topicoId] : undefined;
  return entrada && { moduloId: entrada[0], topicoId, titulo: entrada[1] };
}
