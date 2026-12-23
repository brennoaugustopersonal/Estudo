import { CONCURSOS_DATA } from '../data/concursos';
import { CASOS_DISCURSIVOS, type ProvaDiscursivaCaso } from '../data/discursivas';
import type { Concurso } from '../types';

const porId = new Map(CONCURSOS_DATA.map((c) => [c.id as string, c]));

/** Carreiras com provas discursivas parecidas compartilham os casos. A primeira família é a mais próxima da prova. */
function familias(concurso: Concurso): string[] {
  const { categoria, subcategoria = '' } = concurso;
  if (categoria === 'CFO') return ['CFO', subcategoria.includes('CBM') || concurso.id.startsWith('cfo-cbm') ? 'CBM' : 'PM'];
  if (concurso.id === 'prf-policial') return ['PRF', 'Trânsito'];
  if (concurso.id === 'pf-agente') return ['PF', 'Polícia Civil'];
  if (categoria === 'GOVERNO_MA') {
    if (/detran/i.test(subcategoria)) return [categoria, 'ADMINISTRATIVO', 'Trânsito'];
    // Os auditores da STC fazem estudos de caso no lugar da redação.
    if (subcategoria === 'STC') return ['STC', 'ADMINISTRATIVO'];
    if (['SEMA', 'AGED', 'FASE'].includes(subcategoria)) return [categoria, subcategoria];
    if (/-(seguranca|enfermagem)-trabalho$/.test(concurso.id)) return [categoria, 'SST'];
    return subcategoria === 'IPREV' ? [categoria, 'PREVIDENCIA', 'ADMINISTRATIVO'] : [categoria, 'ADMINISTRATIVO'];
  }
  if (categoria === 'IMPERATRIZ') return subcategoria === 'Semed' ? ['SEMED', categoria] : [categoria, 'ADMINISTRATIVO'];
  if (/tr[âa]nsito|detran/i.test(subcategoria)) return ['Trânsito'];
  if (categoria === 'OUTRAS') return [subcategoria];
  return categoria ? [categoria] : [];
}

export interface CasosDaCarreira {
  proprios: ProvaDiscursivaCaso[];
  proximos: ProvaDiscursivaCaso[];
}

export function casosDaCarreira(concurso: Concurso): CasosDaCarreira {
  const grupos = familias(concurso);
  const ehProprio = (c: ProvaDiscursivaCaso) => c.concursoId === concurso.id || Boolean(c.para?.some((f) => f === concurso.id || grupos.includes(f)));
  // Caso só da carreira vem antes; os compartilhados seguem a ordem das famílias.
  const ordem = (c: ProvaDiscursivaCaso) => grupos.findIndex((g) => c.para?.includes(g));
  const proprios = CASOS_DISCURSIVOS.filter(ehProprio).sort((a, b) => ordem(a) - ordem(b));
  const proximos = CASOS_DISCURSIVOS.filter((c) => {
    const dono = porId.get(c.concursoId);
    return dono && !ehProprio(c) && familias(dono).some((f) => grupos.includes(f));
  });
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
