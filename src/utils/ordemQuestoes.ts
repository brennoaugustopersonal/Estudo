import type { Concurso, Questao } from '../types';
import { normalizarNomeBanca } from './examClipper';

/**
 * Provas oficiais antes do treino: primeiro as do próprio cargo, depois as da mesma banca,
 * depois as demais, sempre das mais recentes para as mais antigas. O treino mantém a ordem do banco.
 */
export function ordenarPorRelevancia(
  questoes: Questao[],
  concurso: Pick<Concurso, 'id' | 'banca' | 'formatoProva'>
): Questao[] {
  const banca = normalizarNomeBanca(concurso.banca);
  const formato: Questao['formato'] = concurso.formatoProva.startsWith('Certo') ? 'CERTO_ERRADO' : 'MULTIPLA_ESCOLHA';
  const grupos: Questao[][] = [[], [], [], []];
  for (const q of questoes) {
    if (q.tipo !== 'REAL') grupos[3].push(q);
    else if (q.provaDoCargo?.includes(concurso.id)) grupos[0].push(q);
    else if (q.formato === formato && normalizarNomeBanca(q.banca) === banca) grupos[1].push(q);
    else grupos[2].push(q);
  }
  for (const grupo of grupos.slice(0, 3)) grupo.sort((a, b) => b.ano - a.ano);
  return grupos.flat();
}
