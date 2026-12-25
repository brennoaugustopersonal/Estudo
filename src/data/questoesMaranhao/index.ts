import type { Questao } from '../../types';
import { BATERIAS_ESTATUTOS_POLICIAIS } from './reforcoEstatutosPoliciais';
import { BATERIAS_REFORCO_ARQUIVOLOGIA } from './reforcoArquivologia';
import { aulaDoTopico } from '../../utils/indiceTeoria';
import { carreirasPorAula } from '../../utils/vinculoEdital';
import { questoesDaBateria, type BateriaDeAula } from '../baterias';
import { CONCURSOS_DATA } from '../concursos';
import { BATERIAS_MA_COMPLEMENTOS } from './complementos';
import { BATERIAS_MA_EDUCACAO } from './educacao';
import { BATERIAS_AMBIENTAL_GESTAO } from './estado/ambientalGestao';
import { BATERIAS_AUDITORIA } from './estado/auditoria';
import { BATERIAS_CONTRATOS_FINANCAS } from './estado/contratosFinancas';
import { BATERIAS_ECONOMIA } from './estado/economia';
import { BATERIAS_ENGENHARIA } from './estado/engenhariaObras';
import { BATERIAS_ESTATISTICA_IMESC } from './estado/estatistica';
import { BATERIAS_GEOCIENCIAS } from './estado/geociencias';
import { BATERIAS_POLITICAS_GESTAO } from './estado/politicasGestao';
import { BATERIAS_TECNICOS } from './estado/tecnicos';
import { BATERIAS_CRIPTOGRAFIA, BATERIAS_INGLES_TECNICO, BATERIAS_TI_CONTROLE } from './estado/tiControle';
import { BATERIAS_REALIDADE_MA, BATERIAS_PESQUISA, BATERIAS_TURISMO } from './estado/turismoPesquisa';
import { BATERIAS_MA_FINANCAS } from './financas';
import { BATERIAS_IMPERATRIZ } from './imperatriz';
import { BATERIAS_LEIS_IMPERATRIZ } from './imperatrizLeis';
import { BATERIAS_ENFERMAGEM_CLINICA } from './enfermagemClinica';
import { BATERIAS_CONSTITUICAO_MARANHAO } from './constituicaoMaranhao';
import { BATERIAS_GUARDA_IMPERATRIZ } from './guardaImperatriz';
import { BATERIAS_REFORCO_COMUM } from './reforcoComum';
import { BATERIAS_REFORCO_MAIS_USADAS } from './reforcoMaisUsadas';
import { BATERIAS_REFORCO_GUARDA } from './reforcoGuarda';
import { BATERIAS_REFORCO_SEMED } from './reforcoSemed';
import { BATERIAS_REFORCO_IMPERATRIZ } from './reforcoImperatriz';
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
import { BATERIAS_INVESTIGACAO_DIGITAL } from '../questoesPoliciais/investigacaoDigital';
import { BATERIAS_POLICIA_JUDICIARIA } from '../questoesPoliciais/policiaJudiciaria';
import { BATERIAS_COMPLEMENTOS_POLICIAIS } from '../questoesPoliciais/complementosPoliciais';
import { BATERIAS_REFORCO_POLICIAL } from '../questoesPoliciais/reforco';
import { BATERIAS_LEIS_POLICIAIS } from '../questoesPoliciais/leisPoliciais';
import { BATERIAS_POLICIA_FEDERAL } from '../questoesPoliciais/policiaFederal';
import { BATERIAS_POLICIA_PENAL } from '../questoesPoliciais/policiaPenal';

const BATERIAS: BateriaDeAula[] = [
  ...BATERIAS_INVESTIGACAO_DIGITAL,
  ...BATERIAS_LEIS_POLICIAIS, ...BATERIAS_COMPLEMENTOS_POLICIAIS, ...BATERIAS_POLICIA_FEDERAL, ...BATERIAS_POLICIA_PENAL,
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
  ...BATERIAS_AUDITORIA,
  ...BATERIAS_POLITICAS_GESTAO,
  ...BATERIAS_CONTRATOS_FINANCAS,
  ...BATERIAS_ECONOMIA,
  ...BATERIAS_ESTATISTICA_IMESC,
  ...BATERIAS_GEOCIENCIAS,
  ...BATERIAS_AMBIENTAL_GESTAO,
  ...BATERIAS_TURISMO,
  ...BATERIAS_PESQUISA,
  ...BATERIAS_TI_CONTROLE,
  ...BATERIAS_INGLES_TECNICO,
  ...BATERIAS_ENGENHARIA,
  ...BATERIAS_TECNICOS,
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
  ...[...BATERIAS_LEIS_IMPERATRIZ, ...BATERIAS_GUARDA_IMPERATRIZ, ...BATERIAS_REFORCO_IMPERATRIZ, ...BATERIAS_CONSTITUICAO_MARANHAO, ...BATERIAS_ENFERMAGEM_CLINICA, ...BATERIAS_PSICOLOGIA_ETICA].flatMap((b) => questoesDaBateria(b, tituloDaAula(b.aula), carreiras(b.aula), 'itzlei')),
  ...BATERIAS_REALIDADE_MA.flatMap((b) => questoesDaBateria(b, tituloDaAula(b.aula), carreiras(b.aula), 'imesc')),
  ...BATERIAS_POLICIA_JUDICIARIA.flatMap((b) => questoesDaBateria(b, tituloDaAula(b.aula), carreiras(b.aula), 'pj')),
  ...BATERIAS_REFORCO_POLICIAL.flatMap((b) => questoesDaBateria(b, tituloDaAula(b.aula), carreiras(b.aula), 'pol')),
  ...[...BATERIAS_REFORCO_GUARDA, ...BATERIAS_REFORCO_COMUM].flatMap((b) => questoesDaBateria(b, tituloDaAula(b.aula), carreiras(b.aula), 'ref')),
  ...BATERIAS_REFORCO_MAIS_USADAS.flatMap((b) => questoesDaBateria(b, tituloDaAula(b.aula), carreiras(b.aula), 'ref3')),
  ...BATERIAS_REFORCO_SEMED.flatMap((b) => questoesDaBateria(b, tituloDaAula(b.aula), carreiras(b.aula), 'ref4')),
  ...BATERIAS_ESTATUTOS_POLICIAIS.flatMap((b) => questoesDaBateria(b, tituloDaAula(b.aula), carreiras(b.aula), 'ref5')),
  ...BATERIAS_REFORCO_ARQUIVOLOGIA.flatMap((b) => questoesDaBateria(b, tituloDaAula(b.aula), carreiras(b.aula), 'ref6')),
  ...BATERIAS_CRIPTOGRAFIA.flatMap((b) => questoesDaBateria(b, tituloDaAula(b.aula), carreiras(b.aula), 'stc')),
];
