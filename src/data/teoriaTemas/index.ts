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
  'direito-administrativo-completo': AULAS_ADMINISTRATIVO,
  'direito-penal-completo': AULAS_DIREITO_PENAL,
  'direito-processual-penal-completo': AULAS_PROCESSO_PENAL,
  'legislacao-penal-extravagante': AULAS_LEGISLACAO_ESPECIAL,
  'lingua-portuguesa-completa': AULAS_PORTUGUES,
  'informatica-seguranca-cibernetica': AULAS_INFORMATICA,
  'seguranca-criminologia-susp': AULAS_CRIMINOLOGIA_INTELIGENCIA,
};
