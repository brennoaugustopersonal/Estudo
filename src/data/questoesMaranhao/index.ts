import type { Questao } from '../../types';
import { aulaDoTopico } from '../../utils/indiceTeoria';
import { carreirasPorAula } from '../../utils/vinculoEdital';
import { questoesDaBateria, type BateriaDeAula } from '../baterias';
import { CONCURSOS_DATA } from '../concursos';
import { BATERIAS_MA_COMPLEMENTOS } from './complementos';
import { BATERIAS_MA_EDUCACAO } from './educacao';
import { BATERIAS_MA_FINANCAS } from './financas';
import { BATERIAS_IMPERATRIZ } from './imperatriz';
import { BATERIAS_LEIS_IMPERATRIZ } from './imperatrizLeis';
import { BATERIAS_MA_GERAIS } from './gerais';
import { BATERIAS_MA_GESTAO } from './gestao';
import { BATERIAS_MA_PESSOAS } from './pessoas';
import { BATERIAS_MA_PREVIDENCIA } from './previdencia';
import { BATERIAS_PSICOLOGIA_ETICA } from './psicologiaEtica';
import { BATERIAS_MA_PSICO_SOCIAL } from './psicologiaServicoSocial';
import { BATERIAS_SEDUC_ARTE_EF } from './seduc/arteEducacaoFisica';
import { BATERIAS_SEDUC_BIOLOGIA } from './seduc/biologia';
import { BATERIAS_SEDUC_EDUCACAO } from './seduc/educacao';
import { BATERIAS_SEDUC_FIL_SOC } from './seduc/filosofiaSociologia';
import { BATERIAS_SEDUC_FISICA_QUIMICA } from './seduc/fisicaQuimica';
import { BATERIAS_SEDUC_GEO_HIS } from './seduc/geografiaHistoria';
import { BATERIAS_SEDUC_LIBRAS_BRAILLE } from './seduc/librasBraille';
import { BATERIAS_SEDUC_LINGUAS_MATEMATICA } from './seduc/linguasMatematica';
import { BATERIAS_MA_TRANSITO_EDUCACAO } from './transitoEducacao';

const BATERIAS: BateriaDeAula[] = [
  ...BATERIAS_MA_GERAIS,
  ...BATERIAS_MA_GESTAO,
  ...BATERIAS_MA_PESSOAS,
  ...BATERIAS_MA_FINANCAS,
  ...BATERIAS_MA_PREVIDENCIA,
  ...BATERIAS_MA_TRANSITO_EDUCACAO,
  ...BATERIAS_MA_PSICO_SOCIAL,
  ...BATERIAS_MA_COMPLEMENTOS,
  ...BATERIAS_MA_EDUCACAO,
  ...BATERIAS_SEDUC_EDUCACAO,
  ...BATERIAS_SEDUC_ARTE_EF,
  ...BATERIAS_SEDUC_FIL_SOC,
  ...BATERIAS_SEDUC_LIBRAS_BRAILLE,
  ...BATERIAS_SEDUC_BIOLOGIA,
  ...BATERIAS_SEDUC_FISICA_QUIMICA,
  ...BATERIAS_SEDUC_GEO_HIS,
  ...BATERIAS_SEDUC_LINGUAS_MATEMATICA,
];

const carreiras = carreirasPorAula(CONCURSOS_DATA);

function tituloDaAula(id: string): string {
  const aula = aulaDoTopico(id);
  if (!aula) throw new Error(`Bateria sem aula no índice: ${id}`);
  return aula.titulo;
}

/** Treino das aulas do Governo do Maranhão e de Imperatriz. O edital de cada cargo decide quem recebe cada questão. */
export const QUESTOES_MARANHAO: Questao[] = [
  ...BATERIAS.flatMap((b) => questoesDaBateria(b, tituloDaAula(b.aula), carreiras(b.aula))),
  // Estas aulas já tinham bateria em questoesPorAula: o prefixo próprio evita ID repetido.
  ...BATERIAS_IMPERATRIZ.flatMap((b) => questoesDaBateria(b, tituloDaAula(b.aula), carreiras(b.aula), 'itz')),
  ...[...BATERIAS_LEIS_IMPERATRIZ, ...BATERIAS_PSICOLOGIA_ETICA].flatMap((b) => questoesDaBateria(b, tituloDaAula(b.aula), carreiras(b.aula), 'itzlei')),
];
