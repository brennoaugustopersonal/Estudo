import type { Concurso } from '../types';
import { resolverLinksTopicoEdital } from './editalLinks';
import { aulaDoTopico } from './indiceTeoria';

export interface EditalComparado {
  concurso: Concurso;
  total: number;
  /** Tópicos do outro edital que usam as mesmas aulas do edital do aluno. */
  emComum: number;
  percentual: number;
  /** Aulas que faltariam para cobrir o outro edital, por disciplina. */
  falta: { disciplina: string; aulas: { moduloId: string; aulaId: string; titulo: string }[] }[];
}

function aulasPorTopico(concurso: Concurso) {
  return concurso.disciplinas.flatMap((disciplina) =>
    disciplina.topicos.map((topico) => {
      const { teoriaTopicoId } = resolverLinksTopicoEdital(concurso.id, disciplina.id, topico);
      return { disciplina: disciplina.nome, aula: teoriaTopicoId ? aulaDoTopico(teoriaTopicoId) : undefined };
    })
  );
}

/** Quanto de cada outro edital já está no edital do aluno, do mais parecido ao mais distante. */
export function compararEditais(meu: Concurso, concursos: Concurso[]): EditalComparado[] {
  const minhas = new Set(aulasPorTopico(meu).map(({ aula }) => aula?.topicoId));
  return concursos
    .filter((c) => c.id !== meu.id)
    .map((concurso) => {
      const topicos = aulasPorTopico(concurso);
      const falta = new Map<string, EditalComparado['falta'][number]['aulas']>();
      let emComum = 0;
      for (const { disciplina, aula } of topicos) {
        if (aula && minhas.has(aula.topicoId)) emComum++;
        else if (aula) {
          const lista = falta.get(disciplina) ?? [];
          if (!lista.some((a) => a.aulaId === aula.topicoId)) {
            lista.push({ moduloId: aula.moduloId, aulaId: aula.topicoId, titulo: aula.titulo });
          }
          falta.set(disciplina, lista);
        }
      }
      return {
        concurso,
        total: topicos.length,
        emComum,
        percentual: Math.round((emComum / Math.max(1, topicos.length)) * 100),
        falta: [...falta].map(([disciplina, aulas]) => ({ disciplina, aulas })),
      };
    })
    .sort((a, b) => b.percentual - a.percentual || a.concurso.sigla.localeCompare(b.concurso.sigla, 'pt-BR'));
}
