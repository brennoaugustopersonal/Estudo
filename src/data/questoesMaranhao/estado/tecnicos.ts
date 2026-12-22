import type { BateriaDeAula } from '../../baterias';
import { BATERIAS_AGUA_POLUICAO } from './aguaPoluicao';
import { BATERIAS_BIODIVERSIDADE } from './biodiversidade';
import { BATERIAS_GEOLOGIA } from './geologia';
import { BATERIAS_GEOPROCESSAMENTO_APLICADO } from './geoprocessamentoAplicado';
import { BATERIAS_GESTAO_AMBIENTAL } from './gestaoAmbiental';
import { BATERIAS_MAR_CLIMA } from './marClima';
import { BATERIAS_QUIMICA_AMBIENTAL } from './quimicaAmbiental';
import { BATERIAS_ENGENHARIA_CIVIL } from './engenhariaCivil';
import { BATERIAS_AGRONOMIA } from './agronomia';
import { BATERIAS_DEFESA_VEGETAL } from './defesaVegetal';
import { BATERIAS_DEFESA_ANIMAL } from './defesaAnimal';
import { BATERIAS_SAUDE_SOCIOEDUCATIVO } from './saudeSocioeducativo';
import { BATERIAS_HUMANAS_SOCIOEDUCATIVO } from './humanasSocioeducativo';
import { BATERIAS_SEGURANCA_TRABALHO } from './segurancaTrabalho';
import { BATERIAS_TECNICOS_SEAD } from './tecnicosSead';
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
  ...BATERIAS_ENGENHARIA_CIVIL,
  ...BATERIAS_AGRONOMIA,
  ...BATERIAS_DEFESA_VEGETAL,
  ...BATERIAS_DEFESA_ANIMAL,
  ...BATERIAS_SAUDE_SOCIOEDUCATIVO,
  ...BATERIAS_HUMANAS_SOCIOEDUCATIVO,
  ...BATERIAS_SEGURANCA_TRABALHO,
  ...BATERIAS_TECNICOS_SEAD,
];
