import type { Concurso, Questao } from '../types';
import { disciplinasDeTreino } from './editalLinks';
import { normalizarNomeBanca } from './examClipper';

/**
 * Provas oficiais antes do treino: primeiro as do próprio cargo, depois as da mesma banca,
 * depois as demais, sempre das mais recentes para as mais antigas e, no mesmo ano, das matérias
 * que mais valem pontos no edital para as que menos valem. O treino mantém a ordem do banco.
 */
export function ordenarPorRelevancia(
  questoes: Questao[],
  concurso: Pick<Concurso, 'id' | 'banca' | 'formatoProva' | 'disciplinas'>
): Questao[] {
  const banca = normalizarNomeBanca(concurso.banca);
  const formato: Questao['formato'] = concurso.formatoProva.startsWith('Certo') ? 'CERTO_ERRADO' : 'MULTIPLA_ESCOLHA';
  const pesos = new Map<string, number>();
  for (const d of concurso.disciplinas) {
    for (const id of disciplinasDeTreino(concurso.id, d)) pesos.set(id, Math.max(pesos.get(id) ?? 0, d.peso * d.questoesQtd));
  }
  const peso = (q: Questao) => pesos.get(q.disciplinaId) ?? 0;
  const grupos: Questao[][] = [[], [], [], []];
  for (const q of questoes) {
    if (q.tipo !== 'REAL') grupos[3].push(q);
    else if (q.provaDoCargo?.includes(concurso.id)) grupos[0].push(q);
    else if (q.formato === formato && normalizarNomeBanca(q.banca) === banca) grupos[1].push(q);
    else grupos[2].push(q);
  }
  for (const grupo of grupos.slice(0, 3)) grupo.sort((a, b) => b.ano - a.ano || peso(b) - peso(a));
  return grupos.flat();
}
