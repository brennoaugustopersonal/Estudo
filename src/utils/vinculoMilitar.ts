import type { Concurso, ConcursoId } from '../types';
import { CARREIRAS_MILITARES_DATA, IDS_CARREIRAS_MILITARES } from '../data/carreirasMilitares';
import { disciplinasDeTreino, topicosDeTreino } from './editalLinks';
import { aulaDoTopico } from './indiceTeoria';

const PERFIS = CARREIRAS_MILITARES_DATA.map((c) => ({
  id: c.id,
  uf: c.uf ?? 'BR',
  topicos: new Set(c.disciplinas.flatMap((d) => [...topicosDeTreino(c.id, d)])),
  disciplinas: new Set(c.disciplinas.flatMap((d) => [...disciplinasDeTreino(c.id, d)])),
}));

/** Conteúdo que só vale no estado de origem: sem aula ligada, não dá para saber se outra carreira o cobra. */
const DO_ESTADO = /^(direito-militar-estadual|geohistoria-(estados|imperatriz|tocantins)|legislacao-(?!especial)|estatuto-)/;

const cache = new Map<string, ConcursoId[]>();

/**
 * Carreiras militares cujo edital cobra o assunto da questão.
 * Com aula ligada, vale o tópico do edital. Sem aula, vale a disciplina, menos nas matérias próprias de um estado.
 */
export function militaresQueCobram(disciplinaId: string, topicoId: string, ufs?: ReadonlySet<string>): ConcursoId[] {
  const temAula = Boolean(aulaDoTopico(topicoId));
  const doEstado = !temAula && DO_ESTADO.test(disciplinaId);
  const chave = temAula ? topicoId : `${disciplinaId}|${topicoId}|${doEstado && ufs ? [...ufs].sort().join() : ''}`;
  let ids = cache.get(chave);
  if (!ids) {
    ids = PERFIS.filter(
      (p) =>
        p.topicos.has(topicoId) ||
        (!temAula && p.disciplinas.has(disciplinaId) && (!doEstado || Boolean(ufs?.has(p.uf))))
    ).map((p) => p.id);
    cache.set(chave, ids);
  }
  return ids;
}

export const ehCarreiraMilitar = (id: string): boolean => IDS_CARREIRAS_MILITARES.has(id);

/** Carreiras não militares cujo edital traz a aula. As militares entram por `militaresQueCobram`. */
export function carreirasPorAula(concursos: Concurso[]): (aula: string) => ConcursoId[] {
  const porAula = new Map<string, ConcursoId[]>();
  for (const c of concursos) {
    if (ehCarreiraMilitar(c.id)) continue;
    for (const topico of new Set(c.disciplinas.flatMap((d) => [...topicosDeTreino(c.id, d)]))) {
      porAula.set(topico, [...(porAula.get(topico) ?? []), c.id]);
    }
  }
  return (aula) => porAula.get(aula) ?? [];
}
