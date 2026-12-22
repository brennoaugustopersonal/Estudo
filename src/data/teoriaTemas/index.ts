import type { ModuloDisciplinaTeoria, TopicoTeoriaItem } from '../teoriaCompleta';
import { MODULO_ADMINISTRACAO_ARQUIVOLOGIA } from './administracaoArquivologia';
import { MODULO_AMBIENTAL } from './ambiental';
import { MODULO_ATUALIZACAO_LEGISLATIVA } from './atualizacaoLegislativa';
import { MODULO_BIOLOGIA } from './biologia';
import { AULAS_CRIMINOLOGIA_INTELIGENCIA, MODULO_ELEITORAL } from './criminologiaInteligenciaEleitoral';
import { MODULO_DIREITO_CIVIL } from './direitoCivil';
import { MODULO_HISTORIA_GEOGRAFIA } from './historiaGeografia';
import { AULAS_LEGISLACAO_ESPECIAL } from './legislacaoEspecial';
import { MODULO_MEDICINA_LEGAL } from './medicinaLegal';
import { AULAS_GEOHISTORIA_ESTADOS } from './militaresEstados';
import { AULAS_ESTATUTOS_ESTADUAIS } from './militaresEstatutos';
import {
  AULA_FIS_ELETROMAGNETISMO, AULA_FIS_OPTICA, AULA_MAT_BASICA, AULA_MAT_POLINOMIOS, AULA_QUI_ATOMISTICA, AULA_QUI_TERMOQUIMICA,
} from './militaresExatas';
import { AULA_HIST_ANTIGA, AULA_HIST_CONTEMPORANEA, AULA_LITERATURA, AULA_SOCIOLOGIA } from './militaresHumanas';
import {
  AULA_CONTRAVENCOES, AULA_DL667_R200, AULA_ESTATUTO_MILITARES, AULA_HENRY_BOREL, AULA_IGUALDADE_RACIAL_GENERO, AULA_LAI_LGPD,
  AULA_PROCESSO_CIVIL, AULA_RELACOES_INTERPESSOAIS, AULA_SEGURANCA_INCENDIO,
} from './militaresLegislacao';
import {
  AULA_MA_COLONIA, AULA_MA_GEO_ECONOMIA, AULA_MA_GEO_FISICA, AULA_MA_INCENDIO, AULA_MA_ORGANIZACAO, AULA_MA_REPUBLICA,
} from './militaresMaranhao';
import { AULAS_DIREITO_PENAL, AULAS_PROCESSO_PENAL } from './penalProcessoPenal';
import { AULAS_INFORMATICA, AULAS_PORTUGUES } from './portuguesInformatica';
import { AULAS_ADMINISTRATIVO, AULAS_CONSTITUCIONAL } from './publico';
import { MODULO_TRIBUTARIO_FINANCEIRO } from './tributarioFinanceiro';

/** Módulos criados a partir dos temas que as provas oficiais cobram e o acervo não cobria. */
export const TEORIA_MODULOS_TEMAS: ModuloDisciplinaTeoria[] = [
  MODULO_ATUALIZACAO_LEGISLATIVA,
  MODULO_MEDICINA_LEGAL,
  MODULO_DIREITO_CIVIL,
  MODULO_TRIBUTARIO_FINANCEIRO,
  MODULO_AMBIENTAL,
  MODULO_ELEITORAL,
  MODULO_ADMINISTRACAO_ARQUIVOLOGIA,
  MODULO_HISTORIA_GEOGRAFIA,
  MODULO_BIOLOGIA,
];

/** Aulas novas de módulos que já existiam. */
export const TEORIA_AULAS_TEMAS: Record<string, TopicoTeoriaItem[]> = {
  'direito-constitucional-seguranca': AULAS_CONSTITUCIONAL,
  'direito-administrativo-completo': [...AULAS_ADMINISTRATIVO, AULA_LAI_LGPD],
  'direito-penal-completo': AULAS_DIREITO_PENAL,
  'direito-processual-penal-completo': AULAS_PROCESSO_PENAL,
  'legislacao-penal-extravagante': [
    ...AULAS_LEGISLACAO_ESPECIAL, AULA_CONTRAVENCOES, AULA_HENRY_BOREL, AULA_IGUALDADE_RACIAL_GENERO,
  ],
  'lingua-portuguesa-completa': [...AULAS_PORTUGUES, AULA_LITERATURA],
  'informatica-seguranca-cibernetica': AULAS_INFORMATICA,
  'seguranca-criminologia-susp': AULAS_CRIMINOLOGIA_INTELIGENCIA,
  'administracao-arquivologia': [AULA_RELACOES_INTERPESSOAIS],
  'direito-civil-empresarial': [AULA_PROCESSO_CIVIL],
  'direito-militar-estadual-14751': [
    AULA_ESTATUTO_MILITARES, AULA_DL667_R200, AULA_MA_ORGANIZACAO, ...AULAS_ESTATUTOS_ESTADUAIS,
  ],
  'aph-combate-incendio-cbmma': [AULA_SEGURANCA_INCENDIO, AULA_MA_INCENDIO],
  'matematica-militar-cfo': [AULA_MAT_BASICA, AULA_MAT_POLINOMIOS],
  'fisica-bombeiros-cfo': [AULA_FIS_OPTICA, AULA_FIS_ELETROMAGNETISMO],
  'quimica-militar-bombeiros': [AULA_QUI_ATOMISTICA, AULA_QUI_TERMOQUIMICA],
  'historia-geografia-brasil': [AULA_HIST_ANTIGA, AULA_HIST_CONTEMPORANEA, AULA_SOCIOLOGIA],
  'historia-geo-imperatriz-ma': [AULA_MA_COLONIA, AULA_MA_REPUBLICA, AULA_MA_GEO_FISICA, AULA_MA_GEO_ECONOMIA],
  'historia-geo-pi-ce-brasil-militar': AULAS_GEOHISTORIA_ESTADOS,
};
