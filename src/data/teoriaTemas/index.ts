import type { ModuloDisciplinaTeoria, TopicoTeoriaItem } from '../teoriaCompleta';
import { MODULO_ADMINISTRACAO_ARQUIVOLOGIA } from './administracaoArquivologia';
import { MODULO_AMBIENTAL } from './ambiental';
import { AULAS_DETRAN } from './atendimentoTransito';
import { MODULO_ATUALIZACAO_LEGISLATIVA } from './atualizacaoLegislativa';
import { MODULO_BIOLOGIA } from './biologia';
import { AULAS_BIOLOGIA_DOCENCIA } from './biologiaDocencia';
import {
  AULA_ASSOCIACAO_SEQUENCIAS, AULA_CLT_ROTINAS, AULA_FORMACAO_PALAVRAS, AULA_SISTEMAS_ORCAMENTO,
} from './complementosMaranhao';
import { AULAS_CRIMINOLOGIA_INTELIGENCIA, MODULO_ELEITORAL } from './criminologiaInteligenciaEleitoral';
import { MODULO_DIREITO_CIVIL } from './direitoCivil';
import { AULAS_EDUCACAO_BASICA } from './educacaoBasica';
import { AULAS_EDUCACAO_DOCENCIA } from './educacaoDocencia';
import { AULAS_FINANCAS_PUBLICAS } from './financasControle';
import { AULAS_FISICA_DOCENCIA, AULAS_QUIMICA_DOCENCIA } from './fisicaQuimicaDocencia';
import { AULAS_GEOGRAFIA_DOCENCIA } from './geografiaDocencia';
import { AULAS_GESTAO_ESTRATEGIA } from './gestaoEstrategia';
import { AULAS_GESTAO_PESSOAS } from './gestaoPessoasOrganizacao';
import { AULAS_HISTORIA_DOCENCIA } from './historiaDocencia';
import { AULAS_AMBIENTAL_GESTAO } from './ambientalGestao';
import { AULAS_AUDITORIA } from './auditoria';
import {
  AULA_EQUACOES_GRAFICOS, AULA_PLANO_CONTAS_OPERACOES, AULA_PRINCIPIOS_PROCESSO_PENAL, AULA_PSIQUIATRIA_FORENSE_EXUMACAO,
} from './complementosPoliciais';
import { AULAS_CONTRATOS_INTEGRIDADE, AULAS_FINANCAS_ESTADO } from './contratosFinancas';
import { AULAS_ECONOMIA } from './economia';
import { AULAS_ENGENHARIA } from './engenhariaObras';
import { AULAS_ESTATISTICA } from './estatistica';
import { AULAS_GEOCIENCIAS } from './geociencias';
import { AULAS_ENGENHARIA_CIVIL } from './engenhariaCivil';
import { AULAS_GEOLOGIA } from './geologia';
import { AULAS_TECNICO_TERRITORIO_EDIFICACAO } from './tecnicosSead';
import { AULAS_GEOPROCESSAMENTO_APLICADO } from './geoprocessamentoAplicado';
import { MODULO_HISTORIA_GEOGRAFIA } from './historiaGeografia';
import { AULAS_LEGISLACAO_ESPECIAL } from './legislacaoEspecial';
import {
  AULA_GOVERNO_DIGITAL, AULA_INF_COLABORACAO, AULA_MA_CULTURA, AULA_MA_PROVINCIA, AULA_REDACAO_FCC,
} from './maranhaoGerais';
import { AULA_CONSTITUICAO_MARANHAO } from './constituicaoMaranhao';
import { AULA_SIMBOLOS_IMPERATRIZ, AULAS_GUARDA_IMPERATRIZ } from './guardaImperatriz';
import { AULAS_LEIS_IMPERATRIZ } from './leisImperatriz';
import { AULA_CRIME_ORGANIZADO_15358, AULA_INCOLUMIDADE_PAZ_PUBLICA, AULA_REGIME_POLICIAL_UNIAO } from './leisPoliciais';
import { AULAS_MATEMATICA_DOCENCIA, AULAS_PORTUGUES_DOCENCIA } from './linguasMatematicaDocencia';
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
import { MODULOS_DOCENCIA } from './modulosDocencia';
import { AULAS_DIREITO_PENAL, AULAS_PROCESSO_PENAL } from './penalProcessoPenal';
import { AULAS_INFORMATICA, AULAS_PORTUGUES } from './portuguesInformatica';
import { AULAS_PREVIDENCIARIO } from './previdenciario';
import { AULAS_PSICOLOGIA_SOCIOEDUCATIVA, AULAS_SERVICO_SOCIAL_SOCIOJURIDICO, AULAS_EDUCACAO_SOCIOEDUCATIVA, AULA_ECO_JUVENTUDE } from './humanasSocioeducativo';
import { AULAS_PSICOLOGIA_ETICA } from './psicologiaEtica';
import { AULAS_PSICOLOGIA_ESCOLAR, AULAS_SERVICO_SOCIAL } from './psicologiaServicoSocial';
import { AULA_TEORIAS_APRENDIZAGEM } from './teoriasAprendizagem';
import { AULAS_ADMINISTRATIVO, AULAS_CONSTITUCIONAL } from './publico';
import { AULAS_GESTAO_PUBLICA, AULAS_POLITICAS } from './politicasGestao';
import { AULAS_INGLES_TECNICO, AULAS_TI_CONTROLE } from './tiControle';
import { MODULO_TRIBUTARIO_FINANCEIRO } from './tributarioFinanceiro';
import { AULAS_PESQUISA, AULAS_TURISMO } from './turismoPesquisa';
import { MODULOS_TECNICOS } from './modulosTecnicos';

const AULAS_AVULSAS = [...AULAS_FINANCAS_PUBLICAS, ...AULAS_DETRAN, ...AULAS_BIOLOGIA_DOCENCIA];
const aulas = (...ids: string[]): TopicoTeoriaItem[] =>
  ids.map((id) => {
    const achada = AULAS_AVULSAS.find((a) => a.id === id);
    if (!achada) throw new Error(`Aula fora da lista: ${id}`);
    return achada;
  });

const MODULOS_MARANHAO: ModuloDisciplinaTeoria[] = [
  {
    id: 'gestao-estrategia-pessoas',
    nome: 'Gestão, Estratégia, Pessoas e Atendimento ao Público',
    sigla: 'GESTÃO',
    concursosAlvo: [],
    descricao:
      'Teorias da administração, estratégia, projetos, ESG, finanças, materiais, logística, gestão de pessoas, comportamento organizacional e atendimento ao usuário do serviço público.',
    topicos: [
      ...AULAS_GESTAO_ESTRATEGIA, ...AULAS_GESTAO_PESSOAS, AULA_CLT_ROTINAS, ...aulas('adm-atendimento-publico-usuario-13460'),
      ...AULAS_GESTAO_PUBLICA,
    ],
  },
  {
    id: 'auditoria-controle-politicas',
    nome: 'Auditoria, Controle Interno e Políticas Públicas',
    sigla: 'AUDITORIA',
    concursosAlvo: [],
    descricao: 'Normas, planejamento, evidências, achados, fraude, controle interno, Tribunais de Contas e avaliação de políticas públicas.',
    topicos: [
      ...aulas('aud-governamental-normas-testes', 'aud-controle-interno-coso-iso31000'), ...AULAS_AUDITORIA,
      ...aulas('adm-politicas-publicas-ciclo-avaliacao'), ...AULAS_POLITICAS,
    ],
  },
  {
    id: 'economia',
    nome: 'Economia: Micro, Macro, Econometria e Projetos',
    sigla: 'ECONOMIA',
    concursosAlvo: [],
    descricao: 'Demanda, oferta, custos, mercados, contas nacionais, renda, moeda, regressão, avaliação de projetos e economia ambiental.',
    topicos: [...AULAS_ECONOMIA, AULA_ECO_JUVENTUDE],
  },
  {
    id: 'geociencias-geoprocessamento',
    nome: 'Geociências e Geoprocessamento',
    sigla: 'GEO-TEC',
    concursosAlvo: [],
    descricao: 'Sensoriamento remoto, geodésia, SIG, hidrologia, solos, geomorfologia, biomas e ciclos biogeoquímicos.',
    topicos: [...AULAS_GEOCIENCIAS, ...AULAS_GEOLOGIA, ...AULAS_GEOPROCESSAMENTO_APLICADO, AULAS_TECNICO_TERRITORIO_EDIFICACAO[0]],
  },
  {
    id: 'turismo',
    nome: 'Turismo, Uso Público e Concessões',
    sigla: 'TURISMO',
    concursosAlvo: [],
    descricao: 'Política Nacional de Turismo, planejamento, áreas protegidas, base comunitária, aventura, segurança e parcerias.',
    topicos: AULAS_TURISMO,
  },
  {
    id: 'engenharia-obras-publicas',
    nome: 'Engenharia e Auditoria de Obras Públicas',
    sigla: 'OBRAS',
    concursosAlvo: [],
    descricao: 'Projetos, orçamento, BDI, regimes de execução, sobrepreço, medição, recebimento e inspeção de obras.',
    topicos: [...AULAS_ENGENHARIA, ...AULAS_ENGENHARIA_CIVIL, AULAS_TECNICO_TERRITORIO_EDIFICACAO[1]],
  },
  {
    id: 'pesquisa-indicadores',
    nome: 'Pesquisa Social e Indicadores',
    sigla: 'PESQUISA',
    concursosAlvo: [],
    descricao: 'Etapas da pesquisa, coleta de campo, organização de dados, amostragem e indicadores demográficos e sociais.',
    topicos: AULAS_PESQUISA,
  },
  {
    id: 'direito-previdenciario',
    nome: 'Direito Previdenciário e Regimes Próprios',
    sigla: 'PREV',
    concursosAlvo: [],
    descricao: 'Seguridade social, RGPS, regimes próprios, reformas da previdência, regras de transição, cálculo e previdência complementar.',
    topicos: AULAS_PREVIDENCIARIO,
  },
  {
    id: 'educacao-pedagogia',
    nome: 'Educação: Legislação, Didática e Inclusão',
    sigla: 'EDUCAÇÃO',
    concursosAlvo: [],
    descricao:
      'LDB, novo ensino médio, BNCC, didática, supervisão escolar, relações étnico-raciais, educação especial, ensino de Ciências, violência escolar e rede de proteção.',
    topicos: [...AULAS_EDUCACAO_BASICA, ...AULAS_EDUCACAO_DOCENCIA, ...aulas('cie-ensino-ciencias-cts-investigacao'), ...AULAS_EDUCACAO_SOCIOEDUCATIVA],
  },
  {
    id: 'psicologia-escolar',
    nome: 'Psicologia Escolar e Educacional',
    sigla: 'PSI-ESC',
    concursosAlvo: [],
    descricao: 'Atuação institucional da psicologia na escola pública e limites com o atendimento clínico.',
    topicos: [...AULAS_PSICOLOGIA_ESCOLAR, ...AULAS_PSICOLOGIA_ETICA, AULA_TEORIAS_APRENDIZAGEM, ...AULAS_PSICOLOGIA_SOCIOEDUCATIVA],
  },
  {
    id: 'servico-social',
    nome: 'Serviço Social e Política de Educação',
    sigla: 'SERV-SOC',
    concursosAlvo: [],
    descricao: 'Regulamentação da profissão, projeto ético-político e atuação de assistentes sociais na educação.',
    topicos: [...AULAS_SERVICO_SOCIAL, ...AULAS_SERVICO_SOCIAL_SOCIOJURIDICO],
  },
  ...MODULOS_DOCENCIA,
  ...MODULOS_TECNICOS,
];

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
  ...MODULOS_MARANHAO,
];

/** Aulas novas de módulos que já existiam. */
export const TEORIA_AULAS_TEMAS: Record<string, TopicoTeoriaItem[]> = {
  'direito-constitucional-seguranca': [...AULAS_CONSTITUCIONAL, AULA_CONSTITUICAO_MARANHAO],
  'direito-administrativo-completo': [
    ...AULAS_ADMINISTRATIVO, AULA_LAI_LGPD, ...aulas('adm-anticorrupcao-12846-estatais-lindb'), ...AULAS_CONTRATOS_INTEGRIDADE,
    AULA_REGIME_POLICIAL_UNIAO,
  ],
  'direito-penal-completo': [...AULAS_DIREITO_PENAL, AULA_INCOLUMIDADE_PAZ_PUBLICA],
  'direito-processual-penal-completo': [...AULAS_PROCESSO_PENAL, AULA_PRINCIPIOS_PROCESSO_PENAL],
  'legislacao-penal-extravagante': [
    ...AULAS_LEGISLACAO_ESPECIAL, AULA_CRIME_ORGANIZADO_15358, AULA_CONTRAVENCOES, AULA_HENRY_BOREL, AULA_IGUALDADE_RACIAL_GENERO,
  ],
  'lingua-portuguesa-completa': [...AULAS_PORTUGUES, AULA_FORMACAO_PALAVRAS, AULA_LITERATURA, AULA_REDACAO_FCC, ...AULAS_PORTUGUES_DOCENCIA],
  'raciocinio-logico-matematico': [AULA_ASSOCIACAO_SEQUENCIAS, AULA_EQUACOES_GRAFICOS],
  'informatica-seguranca-cibernetica': [...AULAS_INFORMATICA, AULA_INF_COLABORACAO, AULA_GOVERNO_DIGITAL],
  'tributario-financeiro': [
    ...aulas('fin-lei-4320-receita-despesa', 'fin-lrf-artigos-1-59', 'fin-economia-setor-publico'), AULA_SISTEMAS_ORCAMENTO, ...AULAS_FINANCAS_ESTADO,
  ],
  'direito-ambiental': AULAS_AMBIENTAL_GESTAO,
  'estatistica-pf': AULAS_ESTATISTICA,
  'ti-avancada-pf': AULAS_TI_CONTROLE,
  'lingua-inglesa-docencia': AULAS_INGLES_TECNICO,
  'contabilidade-pf': [AULA_PLANO_CONTAS_OPERACOES, ...aulas('cont-publica-mcasp-pcasp-dcasp')],
  'ctb-legislacao-transito': aulas('ctb-registro-licenciamento-remocao-leilao', 'ctb-habilitacao-educacao-transito'),
  'medicina-legal-pericia': [AULA_PSIQUIATRIA_FORENSE_EXUMACAO],
  'seguranca-criminologia-susp': AULAS_CRIMINOLOGIA_INTELIGENCIA,
  'administracao-arquivologia': [AULA_RELACOES_INTERPESSOAIS],
  'direito-civil-empresarial': [AULA_PROCESSO_CIVIL],
  'direito-militar-estadual-14751': [
    AULA_ESTATUTO_MILITARES, AULA_DL667_R200, AULA_MA_ORGANIZACAO, ...AULAS_ESTATUTOS_ESTADUAIS,
  ],
  'aph-combate-incendio-cbmma': [AULA_SEGURANCA_INCENDIO, AULA_MA_INCENDIO],
  'matematica-militar-cfo': [AULA_MAT_BASICA, AULA_MAT_POLINOMIOS, ...AULAS_MATEMATICA_DOCENCIA],
  'fisica-bombeiros-cfo': [AULA_FIS_OPTICA, AULA_FIS_ELETROMAGNETISMO, ...AULAS_FISICA_DOCENCIA],
  'quimica-militar-bombeiros': [AULA_QUI_ATOMISTICA, AULA_QUI_TERMOQUIMICA, ...AULAS_QUIMICA_DOCENCIA],
  'biologia-bombeiros-pericia': AULAS_BIOLOGIA_DOCENCIA.filter((a) => a.id.startsWith('bio-')),
  'historia-geografia-brasil': [
    AULA_HIST_ANTIGA, AULA_HIST_CONTEMPORANEA, AULA_SOCIOLOGIA, ...AULAS_HISTORIA_DOCENCIA, ...AULAS_GEOGRAFIA_DOCENCIA,
  ],
  'estatuto-guardas-13022': AULAS_GUARDA_IMPERATRIZ,
  'legislacao-municipal-imperatriz': AULAS_LEIS_IMPERATRIZ,
  'historia-geo-imperatriz-ma': [
    AULA_MA_COLONIA, AULA_MA_PROVINCIA, AULA_MA_REPUBLICA, AULA_MA_CULTURA, AULA_MA_GEO_FISICA, AULA_MA_GEO_ECONOMIA, AULA_SIMBOLOS_IMPERATRIZ,
  ],
  'historia-geo-pi-ce-brasil-militar': AULAS_GEOHISTORIA_ESTADOS,
};
