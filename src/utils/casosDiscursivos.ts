import { CONCURSOS_DATA } from '../data/concursos';
import { CASOS_DISCURSIVOS, type ProvaDiscursivaCaso } from '../data/discursivas';
import type { Concurso } from '../types';

const porId = new Map(CONCURSOS_DATA.map((c) => [c.id as string, c]));

/** Carreiras com provas discursivas parecidas compartilham os casos. */
function familias(concurso: Concurso): string[] {
  const { categoria, subcategoria = '' } = concurso;
  if (categoria === 'CFO') return ['CFO', subcategoria.includes('CBM') || concurso.id.startsWith('cfo-cbm') ? 'CBM' : 'PM'];
  if (concurso.id === 'prf-policial') return ['PRF', 'Trânsito'];
  if (concurso.id === 'pf-agente') return ['PF', 'Polícia Civil'];
  if (/tr[âa]nsito|detran/i.test(subcategoria)) return ['Trânsito'];
  if (categoria === 'OUTRAS') return [subcategoria];
  return categoria ? [categoria] : [];
}

export interface CasosDaCarreira {
  proprios: ProvaDiscursivaCaso[];
  proximos: ProvaDiscursivaCaso[];
}

export function casosDaCarreira(concurso: Concurso): CasosDaCarreira {
  const proprios = CASOS_DISCURSIVOS.filter((c) => c.concursoId === concurso.id);
  const grupos = familias(concurso);
  const proximos = CASOS_DISCURSIVOS.filter((c) => {
    const dono = porId.get(c.concursoId);
    return dono && dono.id !== concurso.id && familias(dono).some((f) => grupos.includes(f));
  });
  // Os casos gerais da família vêm antes dos que citam a lei de outro estado.
  proximos.sort((a, b) => Number(b.id.startsWith('discursiva-geral-')) - Number(a.id.startsWith('discursiva-geral-')));
  return { proprios, proximos };
}

/** Localiza o caso de um registro salvo, inclusive os antigos "discursiva-<carreira>". */
export function casoPorId(id: string): ProvaDiscursivaCaso | undefined {
  const exato = CASOS_DISCURSIVOS.find((c) => c.id === id);
  if (exato) return exato;
  const antiga = porId.get(id.replace(/^discursiva-/, ''));
  if (!antiga) return undefined;
  const geral = antiga.categoria === 'POLICIA_PENAL' ? 'pp' : antiga.id.includes('cbm') ? 'cbm' : 'pm';
  return CASOS_DISCURSIVOS.find((c) => c.id === `discursiva-geral-${geral}`);
}
