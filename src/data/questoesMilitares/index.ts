import type { Questao } from '../../types';
import { aulaDoTopico } from '../../utils/indiceTeoria';
import { questoesDaBateria, type BateriaDeAula } from '../baterias';
import { BATERIAS_ESTADOS } from './estados';
import { BATERIAS_ESTATUTOS } from './estatutos';
import { BATERIAS_EXATAS } from './exatas';
import { BATERIAS_HUMANAS } from './humanas';
import { BATERIAS_LEGISLACAO } from './legislacao';
import { BATERIAS_MARANHAO } from './maranhao';
import { BATERIAS_REFORCO } from './reforco';

function tituloDaAula(id: string): string {
  const aula = aulaDoTopico(id);
  if (!aula) throw new Error(`Bateria sem aula no índice: ${id}`);
  return aula.titulo;
}

const BATERIAS: BateriaDeAula[] = [
  ...BATERIAS_LEGISLACAO,
  ...BATERIAS_EXATAS,
  ...BATERIAS_HUMANAS,
  ...BATERIAS_MARANHAO,
  ...BATERIAS_ESTADOS,
  ...BATERIAS_ESTATUTOS,
];

/** Treino das aulas do pacote militar. O edital de cada carreira decide quem recebe cada questão. */
export const QUESTOES_MILITARES_POR_AULA: Questao[] = [
  ...BATERIAS.flatMap((b) => questoesDaBateria(b, tituloDaAula(b.aula), [])),
  ...BATERIAS_REFORCO.flatMap((b) => questoesDaBateria(b, tituloDaAula(b.aula), [], 'reforco')),
];
