import type { Concurso, ConcursoId } from '../types';
import { CARREIRAS_MILITARES_DATA } from '../data/carreirasMilitares';
import { CARREIRAS_GOVERNO_MA_DATA } from '../data/editaisGovernoMA';
import { CARREIRAS_IMPERATRIZ_DATA } from '../data/editaisImperatriz';
import { EDITAIS_POLICIAIS_DATA } from '../data/editaisPoliciais';
import { disciplinasDeTreino, topicosDeTreino } from './editalLinks';
import { aulaDoTopico } from './indiceTeoria';

/** Carreiras em que cada questão chega pelo tópico do edital, e não por uma lista fixa de matérias. */
const PERFIS = [...CARREIRAS_MILITARES_DATA, ...CARREIRAS_GOVERNO_MA_DATA, ...CARREIRAS_IMPERATRIZ_DATA, ...EDITAIS_POLICIAIS_DATA].map((c) => ({
  id: c.id,
  uf: c.uf ?? 'BR',
  topicos: new Set(c.disciplinas.flatMap((d) => [...topicosDeTreino(c.id, d)])),
  disciplinas: new Set(c.disciplinas.flatMap((d) => [...disciplinasDeTreino(c.id, d)])),
}));

/** Conteúdo que só vale no estado de origem: sem aula ligada, não dá para saber se outra carreira o cobra. */
const DO_ESTADO = /^(direito-militar-estadual|geohistoria-(estados|imperatriz|tocantins)|legislacao-(?!especial)|estatuto-)/;

const POLICIA_PENAL_MA = ['pp-ma', 'ma-monitor-ressocializacao'];

/** Assuntos que são lei de um só estado ou município, mesmo quando a matéria é comum a outras carreiras. */
const ASSUNTO_LOCAL: Record<string, string[]> = {
  'pp-ma-lei-11342-carreira': POLICIA_PENAL_MA,
  'pp-ma-lei-11342-deveres': POLICIA_PENAL_MA,
  'ma-constituicao-estadual': [...POLICIA_PENAL_MA, 'pcma-investigador', 'transito-imperatriz'],
  'to-constituicao-seguranca-publica': ['pcto-investigador'],
  'to-leis-especiais-policia-judiciaria': ['pcto-investigador'],
  'lei-organica-imperatriz-setran': ['gmi-imperatriz', 'transito-imperatriz', 'itz-concurso-geral', 'detran-sutran'],
};

/** Tira as carreiras de fora do lugar em que a lei cobrada vale. */
export function soOndeVale(topicoId: string, ids: ConcursoId[]): ConcursoId[] {
  const locais = ASSUNTO_LOCAL[topicoId];
  return locais ? ids.filter((id) => locais.includes(id)) : ids;
}

const IDS = new Set<string>(PERFIS.map((p) => p.id));
const cache = new Map<string, ConcursoId[]>();

/**
 * Carreiras ligadas pelo edital que cobram o assunto da questão.
 * Com aula ligada, vale o tópico do edital. Sem aula, vale a disciplina, menos nas matérias próprias de um estado.
 */
export function carreirasQueCobram(disciplinaId: string, topicoId: string, ufs?: ReadonlySet<string>): ConcursoId[] {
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

export const ligadaPeloEdital = (id: string): boolean => IDS.has(id);

/** Demais carreiras cujo edital traz a aula. As ligadas pelo edital entram por `carreirasQueCobram`. */
export function carreirasPorAula(concursos: Concurso[]): (aula: string) => ConcursoId[] {
  const porAula = new Map<string, ConcursoId[]>();
  for (const c of concursos) {
    if (ligadaPeloEdital(c.id)) continue;
    for (const topico of new Set(c.disciplinas.flatMap((d) => [...topicosDeTreino(c.id, d)]))) {
      porAula.set(topico, [...(porAula.get(topico) ?? []), c.id]);
    }
  }
  return (aula) => porAula.get(aula) ?? [];
}
