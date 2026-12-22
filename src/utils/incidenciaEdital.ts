import type { Concurso, Questao } from '../types';
import { questaoPertenceABanca } from './bancaEditalIntelligence';
import { resolverLinksTopicoEdital } from './editalLinks';
import { aulaDoTopico } from './indiceTeoria';

/** Com menos questões oficiais que isso, a banca não sustenta uma comparação entre assuntos. */
const MINIMO_DA_BANCA = 300;

export interface IncidenciaEdital {
  /** Banca cujas provas foram contadas; ausente quando a contagem junta todas as bancas do acervo. */
  banca?: string;
  /** Questões de prova oficial por tópico do edital. */
  porTopico: Record<string, number>;
  /** Contagem mínima para o tópico estar no terço mais cobrado deste edital. */
  corteMaisCobrados: number;
}

/** Conta, nas provas oficiais do acervo, quantas questões caíram do assunto de cada tópico do edital. */
export function calcularIncidenciaEdital(concurso: Concurso, questoes: Questao[]): IncidenciaEdital {
  const oficiais = questoes.filter((q) => q.tipo === 'REAL' && !q.id.startsWith('recorte-'));
  const daBanca = oficiais.filter((q) => questaoPertenceABanca(q, concurso.bancaId));
  const usaBanca = daBanca.length >= MINIMO_DA_BANCA;

  const porAula = new Map<string, number>();
  for (const q of usaBanca ? daBanca : oficiais) {
    const aula = aulaDoTopico(q.topicoId)?.topicoId;
    if (aula) porAula.set(aula, (porAula.get(aula) ?? 0) + 1);
  }

  const porTopico: Record<string, number> = {};
  for (const disciplina of concurso.disciplinas) {
    for (const topico of disciplina.topicos) {
      const aula = resolverLinksTopicoEdital(concurso.id, disciplina.id, topico).teoriaTopicoId;
      porTopico[topico.id] = (aula && porAula.get(aulaDoTopico(aula)?.topicoId ?? aula)) || 0;
    }
  }
  const contagens = Object.values(porTopico).sort((a, b) => b - a);
  return {
    banca: usaBanca ? concurso.banca : undefined,
    porTopico,
    corteMaisCobrados: Math.max(1, contagens[Math.floor(contagens.length / 3)] ?? 1),
  };
}
