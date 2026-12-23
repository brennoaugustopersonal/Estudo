import type { CategoriaCarreira, Concurso } from '../types';

/** Grupo do seletor: os concursos municipais antigos de Imperatriz continuam na categoria de origem. */
export function grupoDaCarreira(c: Concurso): CategoriaCarreira | undefined {
  return /imperatriz/i.test(`${c.id} ${c.orgao}`) ? 'IMPERATRIZ' : c.categoria;
}
