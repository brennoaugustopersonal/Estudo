import type { BateriaDeAula } from '../../baterias';
import { BATERIAS_AGUA_POLUICAO } from './aguaPoluicao';
import { BATERIAS_BIODIVERSIDADE } from './biodiversidade';
import { BATERIAS_GEOLOGIA } from './geologia';
import { BATERIAS_GEOPROCESSAMENTO_APLICADO } from './geoprocessamentoAplicado';
import { BATERIAS_GESTAO_AMBIENTAL } from './gestaoAmbiental';
import { BATERIAS_MAR_CLIMA } from './marClima';
import { BATERIAS_QUIMICA_AMBIENTAL } from './quimicaAmbiental';
import { BATERIAS_SOCIOEDUCATIVO } from './socioeducativo';

/** Baterias dos cargos técnicos e ambientais: SEMA, AGED, FASE e técnicos da SEAD. */
export const BATERIAS_TECNICOS: BateriaDeAula[] = [
  ...BATERIAS_SOCIOEDUCATIVO,
  ...BATERIAS_GESTAO_AMBIENTAL,
  ...BATERIAS_AGUA_POLUICAO,
  ...BATERIAS_BIODIVERSIDADE,
  ...BATERIAS_QUIMICA_AMBIENTAL,
  ...BATERIAS_GEOLOGIA,
  ...BATERIAS_GEOPROCESSAMENTO_APLICADO,
  ...BATERIAS_MAR_CLIMA,
];
