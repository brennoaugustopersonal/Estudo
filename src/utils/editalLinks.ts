import type { Concurso, ConcursoId, DisciplinaEdital, Questao, TopicoEdital } from '../types';
import { leisDaAula, type RefLei } from '../data/leis/leisPorAula';
import { topicosDaAula } from './indiceTeoria';
import type { CampoChecklistEdital, MapaEditalVerticalizado, ProgressoSubitemEdital } from '../types/autonomy';

export interface LinksTopicoResolvido {
  teoriaModuloId: string;
  teoriaTopicoId?: string;
  questoesDisciplinaId: string;
  leis: RefLei[];
  temAulaEspecial: boolean;
}

export interface EstatisticasEditalVerticalizado {
  totalSubitens: number;
  subitensComTeoria: number;
  subitensComLeiSeca: number;
  subitensComQuestoes: number;
  subitensComRev1: number;
  subitensComRev2: number;
  subitensCompletos: number; // teoria + questoes marcados
  percentualGeral: number; // fração dos 5 campos marcados por subitem
  porDisciplina: Record<
    string,
    {
      totalSubitens: number;
      checksMarcados: number;
      totalChecksPossiveis: number;
      percentual: number;
      subitensComTeoria: number;
      subitensComQuestoes: number;
    }
  >;
}

export const SUBITEM_PADRAO: ProgressoSubitemEdital = {
  teoria: false,
  leiSeca: false,
  questoes: false,
  revisao1: false,
  revisao2: false,
};

export function gerarChaveSubitemEdital(
  concursoId: ConcursoId,
  topicoId: string,
  subitemIndex: number
): string {
  return `${concursoId}::${topicoId}::${subitemIndex}`;
}

/**
 * Mapeamento canônico de módulos de teoria (TEORIA_COMPLETA_DATA) para a disciplina correspondente
 * no banco de questões. As leis de cada aula ficam em leisPorAula.
 */
/** Aulas cujas questões estão em matéria diferente da do módulo: a ligação da aula vale mais que a do edital. */
export const DISCIPLINA_DAS_QUESTOES_POR_AULA: Record<string, string> = {
  'le-ingles-instrumental-prf': 'lingua-estrangeira',
  'le-espanhol-instrumental-prf': 'lingua-estrangeira',
  'le-textos-tecnicos-internacionais': 'lingua-estrangeira',
  'geopolitica-brasileira-fronteiras-prf': 'geohistoria-militar',
  'criminologia-escolas-cifra-negra': 'criminologia',
  'crim-prevencao-vitimologia-reacao': 'criminologia',
  'dh-pactos-1966-convencionalidade': 'direitos-humanos',
  'dh-pndh3-educacao-seguranca': 'direitos-humanos',
  'dh-convencoes-onu-policia': 'direitos-humanos',
  'dh-refugio-9474': 'direitos-humanos',
  'prf-etica-governanca-conflito': 'administracao-geral',
  'prf-carga-peso-amarracao-tacografo': 'ctb-especifica',
  'prf-velocidade-videomonitoramento-placas': 'ctb-especifica',
  'ma-constituicao-estadual': 'constitucional',
  'pj-estatuto-juventude-12852': 'dir-penal',
  'lei-maria-da-penha-desarmamento': 'legislacao-especial',
  'mil-estatuto-militares-6880': 'direito-militar-estadual',
  'estatuto-pmma-6513': 'direito-militar-estadual',
  'mil-estatuto-pmma-rdpm': 'direito-militar-estadual',
  'susp-lei-13675-2018': 'legislacao-especial',
  'cadeia-custodia-provas': 'dir-processual-penal',
  'red-estudo-caso-policial-espelho': 'portugues',
  'fin-orcamento-publico-lrf': 'administracao-geral',
  'prf-fisica-veicular-cinematica': 'fisica-militar',
  'fis-cinematica-frenagem': 'fisica-militar',
  'fis-dinamica-centripeta-atrito': 'fisica-militar',
  'fis-energia-impulso-colisoes': 'fisica-militar',
  'fis-estatica-hidrostatica-optica': 'fisica-militar',
};

export const MAPA_MODULO_TEORIA_PARA_ESTUDO: Record<
  string,
  { questoesDisciplinaId: string }
> = {
  'historia-geo-imperatriz-ma': {
    questoesDisciplinaId: 'geohistoria-imperatriz',
  },
  'raciocinio-logico-matematico': {
    questoesDisciplinaId: 'raciocinio-logico',
  },
  'legislacao-municipal-imperatriz': {
    questoesDisciplinaId: 'legislacao-imperatriz',
  },
  'direito-constitucional-seguranca': {
    questoesDisciplinaId: 'constitucional',
  },
  'direito-penal-completo': {
    questoesDisciplinaId: 'dir-penal',
  },
  'direito-processual-penal-completo': {
    questoesDisciplinaId: 'dir-processual-penal',
  },
  'lingua-portuguesa-completa': {
    questoesDisciplinaId: 'portugues',
  },
  'ctb-legislacao-transito': {
    questoesDisciplinaId: 'ctb-especifica',
  },
  'estatuto-guardas-13022': {
    questoesDisciplinaId: 'especifica-gmi',
  },
  'legislacao-penal-extravagante': {
    questoesDisciplinaId: 'legislacao-especial',
  },
  'informatica-seguranca-cibernetica': {
    questoesDisciplinaId: 'informatica',
  },
  'direito-administrativo-completo': {
    questoesDisciplinaId: 'dir-administrativo',
  },
  'direitos-humanos-completo': {
    questoesDisciplinaId: 'direitos-humanos',
  },
  'estatuto-pcma-leis-policiais': {
    questoesDisciplinaId: 'estatuto-pcma',
  },
  'execucao-penal': {
    questoesDisciplinaId: 'execucao-penal',
  },
  'direito-militar': {
    questoesDisciplinaId: 'direito-militar',
  },
  'contran-mbft': {
    questoesDisciplinaId: 'contran-mbft',
  },
  'contabilidade-pf': {
    questoesDisciplinaId: 'contabilidade-pf',
  },
  'estatistica-pf': {
    questoesDisciplinaId: 'estatistica-pf',
  },
  'ti-avancada-pf': {
    questoesDisciplinaId: 'ti-avancada-pf',
  },
  'historia-geo-tocantins': {
    questoesDisciplinaId: 'geohistoria-tocantins',
  },
  'estatuto-pcto-leis-estaduais': {
    questoesDisciplinaId: 'estatuto-pcto',
  },
  'fisica-prf': {
    questoesDisciplinaId: 'fisica-militar',
  },
  'etica-geopolitica-prf': {
    questoesDisciplinaId: 'dir-administrativo',
  },
  'lingua-estrangeira-prf': {
    questoesDisciplinaId: 'lingua-estrangeira',
  },
  'redacao-oficial-discursiva': {
    questoesDisciplinaId: 'portugues',
  },
  'seguranca-criminologia-susp': {
    questoesDisciplinaId: 'direitos-humanos',
  },
  'quimica-militar-bombeiros': {
    questoesDisciplinaId: 'quimica-militar',
  },
  'fisica-bombeiros-cfo': {
    questoesDisciplinaId: 'fisica-militar',
  },
  'matematica-militar-cfo': {
    questoesDisciplinaId: 'matematica-militar',
  },
  'direito-militar-estadual-14751': {
    questoesDisciplinaId: 'direito-militar-estadual',
  },
  'historia-geo-pi-ce-brasil-militar': {
    questoesDisciplinaId: 'geohistoria-militar',
  },
  'aph-combate-incendio-cbmma': {
    questoesDisciplinaId: 'aph-incendio',
  },
  'enfermagem-sus-legislacao': {
    questoesDisciplinaId: 'enfermagem-sus',
  },
  'enfermagem-pratica-calculos-pni': {
    questoesDisciplinaId: 'enfermagem-clinica',
  },
  'enfermagem-medicacao-urgencia': {
    questoesDisciplinaId: 'enfermagem-clinica',
  },
  'sutran-detran-engenharia-fiscalizacao': {
    questoesDisciplinaId: 'ctb-especifica',
  },
  'atualizacao-legislativa-2025-2026': {
    questoesDisciplinaId: 'dir-penal',
  },
  'medicina-legal-pericia': {
    questoesDisciplinaId: 'medicina-legal',
  },
  'direito-civil-empresarial': {
    questoesDisciplinaId: 'dir-civil',
  },
  'tributario-financeiro': {
    questoesDisciplinaId: 'dir-tributario',
  },
  'direito-ambiental': {
    questoesDisciplinaId: 'dir-ambiental',
  },
  'direito-eleitoral': {
    questoesDisciplinaId: 'dir-eleitoral',
  },
  'administracao-arquivologia': {
    questoesDisciplinaId: 'administracao-geral',
  },
  'historia-geografia-brasil': {
    questoesDisciplinaId: 'geohistoria-militar',
  },
  'biologia-bombeiros-pericia': {
    questoesDisciplinaId: 'biologia',
  },
  'gestao-estrategia-pessoas': {
    questoesDisciplinaId: 'administracao-geral',
  },
  'auditoria-controle-politicas': {
    questoesDisciplinaId: 'auditoria',
  },
  economia: {
    questoesDisciplinaId: 'economia',
  },
  'geociencias-geoprocessamento': {
    questoesDisciplinaId: 'geociencias',
  },
  turismo: {
    questoesDisciplinaId: 'turismo',
  },
  'engenharia-obras-publicas': {
    questoesDisciplinaId: 'engenharia',
  },
  'pesquisa-indicadores': {
    questoesDisciplinaId: 'pesquisa',
  },
  'atendimento-socioeducativo': {
    questoesDisciplinaId: 'socioeducativo',
  },
  'gestao-ambiental-licenciamento': {
    questoesDisciplinaId: 'gestao-ambiental',
  },
  'biodiversidade-fauna-flora': {
    questoesDisciplinaId: 'biodiversidade',
  },
  'agua-saneamento-poluicao': {
    questoesDisciplinaId: 'saneamento-ambiental',
  },
  'quimica-laboratorio-ambiental': {
    questoesDisciplinaId: 'quimica-ambiental',
  },
  'mar-costa-pesca': {
    questoesDisciplinaId: 'mar-pesca',
  },
  'agronomia-producao': {
    questoesDisciplinaId: 'agronomia',
  },
  'defesa-inspecao-agropecuaria': {
    questoesDisciplinaId: 'defesa-agropecuaria',
  },
  'enfermagem-seguranca-crise': {
    questoesDisciplinaId: 'enfermagem-clinica',
  },
  'enfermagem-hospitalar': {
    questoesDisciplinaId: 'enfermagem-clinica',
  },
  'farmacia-assistencia': {
    questoesDisciplinaId: 'farmacia',
  },
  'nutricao-alimentacao': {
    questoesDisciplinaId: 'nutricao',
  },
  'terapia-ocupacional': {
    questoesDisciplinaId: 'terapia-ocupacional',
  },
  'processo-civil': {
    questoesDisciplinaId: 'processo-civil',
  },
  'seguranca-trabalho': {
    questoesDisciplinaId: 'seguranca-trabalho',
  },
  'contabilidade-setor-publico': {
    questoesDisciplinaId: 'contabilidade-pf',
  },
  'suporte-informatica': {
    questoesDisciplinaId: 'informatica',
  },
  'leis-policia-federal': {
    questoesDisciplinaId: 'legislacao-especial',
  },
  'informatica-policia-federal': {
    questoesDisciplinaId: 'informatica',
  },
  'policia-judiciaria': {
    questoesDisciplinaId: 'legislacao-especial',
  },
  'investigacao-digital': {
    questoesDisciplinaId: 'informatica',
  },
  'meteorologia-clima': {
    questoesDisciplinaId: 'meteorologia',
  },
  'direito-previdenciario': {
    questoesDisciplinaId: 'dir-previdenciario',
  },
  'educacao-pedagogia': {
    questoesDisciplinaId: 'educacao',
  },
  'psicologia-escolar': {
    questoesDisciplinaId: 'psicologia',
  },
  'servico-social': {
    questoesDisciplinaId: 'servico-social',
  },
  'arte-ensino': {
    questoesDisciplinaId: 'arte',
  },
  'educacao-fisica-escolar': {
    questoesDisciplinaId: 'educacao-fisica',
  },
  'filosofia-ensino': {
    questoesDisciplinaId: 'filosofia',
  },
  'sociologia-ensino': {
    questoesDisciplinaId: 'sociologia',
  },
  'libras-educacao-surdos': {
    questoesDisciplinaId: 'libras',
  },
  'braille-deficiencia-visual': {
    questoesDisciplinaId: 'braille',
  },
  'lingua-inglesa-docencia': {
    questoesDisciplinaId: 'lingua-estrangeira',
  },
};

const MAPA_TOPICO_EDITAL_PARA_TEORIA: Record<string, { moduloId: string; topicoId: string; questoesDisciplinaId?: string }> = {
  // Português
  crase: { moduloId: 'lingua-portuguesa-completa', topicoId: 'crase-regras-ouro' },
  'crase-fsadu': { moduloId: 'lingua-portuguesa-completa', topicoId: 'crase-regras-ouro' },
  'crase-transito': { moduloId: 'lingua-portuguesa-completa', topicoId: 'crase-regras-ouro' },
  'sintaxe-concordancia': { moduloId: 'lingua-portuguesa-completa', topicoId: 'concordancia-verbal-nominal' },
  'gramatica-normativa': { moduloId: 'lingua-portuguesa-completa', topicoId: 'ortografia-acentuacao-colocacao-pronominal' },
  pontuacao: { moduloId: 'lingua-portuguesa-completa', topicoId: 'pontuacao-virgula-sintaxe' },
  'interpretacao-coesao': { moduloId: 'lingua-portuguesa-completa', topicoId: 'interpretacao-reescrita-coesao' },
  'regencia-pronomes': { moduloId: 'lingua-portuguesa-completa', topicoId: 'regencia-pronomes-relativos' },
  'port-transito-geral': { moduloId: 'lingua-portuguesa-completa', topicoId: 'interpretacao-reescrita-coesao' },

  // Penal
  'teoria-crime': { moduloId: 'direito-penal-completo', topicoId: 'teoria-do-crime-tripartite' },
  'crimes-patrimonio-vida': { moduloId: 'direito-penal-completo', topicoId: 'crimes-contra-vida-feminicidio-2024' },
  'crimes-adm-publica': { moduloId: 'direito-penal-completo', topicoId: 'crimes-contra-administracao-publica' },
  'penal-aplicacao-concurso': { moduloId: 'direito-penal-completo', topicoId: 'penal-aplicacao-lei-tempo-espaco' },
  'crimes-execucao-tortura': { moduloId: 'legislacao-penal-extravagante', topicoId: 'leg-interceptacao-9296-tortura-9455' },

  // Processo Penal
  'inquerito-policial': { moduloId: 'direito-processual-penal-completo', topicoId: 'inquerito-policial-caracteristicas' },
  'prisao-flagrante-cautelares': { moduloId: 'direito-processual-penal-completo', topicoId: 'prisoes-flagrante-cautelares' },
  'provas-cadeia-custodia': { moduloId: 'direito-processual-penal-completo', topicoId: 'provas-busca-domiciliar-interceptacao' },

  // Constitucional
  'direitos-individuais': { moduloId: 'direito-constitucional-seguranca', topicoId: 'art-5-garantias-fundamentais' },
  'seguranca-publica': { moduloId: 'direito-constitucional-seguranca', topicoId: 'art-144-seguranca-publica' },
  'const-nacionalidade-adm': { moduloId: 'direito-constitucional-seguranca', topicoId: 'administracao-publica-cf-37-41' },
  'const-organizacao-poderes': { moduloId: 'direito-constitucional-seguranca', topicoId: 'const-organizacao-estado-competencias' },

  // Administrativo
  'adm-principios-atos': { moduloId: 'direito-administrativo-completo', topicoId: 'principios-atos-administrativos' },
  'adm-organizacao-resp': { moduloId: 'direito-administrativo-completo', topicoId: 'organizacao-administrativa-indireta' },
  'adm-improbidade-licitacoes': { moduloId: 'direito-administrativo-completo', topicoId: 'improbidade-administrativa-14230' },

  // Legislação Especial & Estatutos
  'drogas-armas-abuso': { moduloId: 'legislacao-penal-extravagante', topicoId: 'lei-drogas-porte-trafico' },
  'abuso-autoridade-edital': { moduloId: 'legislacao-penal-extravagante', topicoId: 'abuso-autoridade-13869' },
  'maria-penha-desarmamento-edital': { moduloId: 'estatuto-pcma-leis-policiais', topicoId: 'lei-maria-da-penha-desarmamento', questoesDisciplinaId: 'legislacao-especial' },
  'estatuto-pcma-ma-edital': { moduloId: 'estatuto-pcma-leis-policiais', topicoId: 'estatuto-pcma-8508' },
  'lei-13022': { moduloId: 'estatuto-guardas-13022', topicoId: 'guardas-principios-competencias' },
  'gmi-porte-susp-stf': { moduloId: 'estatuto-guardas-13022', topicoId: 'gmi-stf-re608588-poder-policia-2025' },
  'lei-municipal-844': { moduloId: 'legislacao-municipal-imperatriz', topicoId: 'estatuto-imperatriz-prazos' },
  'itz-lei-organica-pad': { moduloId: 'legislacao-municipal-imperatriz', topicoId: 'regime-disciplinar-pad-imperatriz' },

  // Direitos Humanos
  'dh-tratados-dudh-edital': { moduloId: 'direitos-humanos-completo', topicoId: 'tratados-dudh-pacto-san-jose' },
  'dh-uso-forca-grupos-edital': { moduloId: 'direitos-humanos-completo', topicoId: 'uso-forca-regras-mandela-vulneraveis' },
  'mandela-bangkok': { moduloId: 'direitos-humanos-completo', topicoId: 'dh-regras-mandela-bangkok-uso-forca' },

  // Informática & RLM
  'seguranca-redes': { moduloId: 'informatica-seguranca-cibernetica', topicoId: 'seguranca-informacao-malware' },
  'windows-office': { moduloId: 'informatica-seguranca-cibernetica', topicoId: 'sistemas-operacionais-office-backup' },
  'proposicoes-tabelas': { moduloId: 'raciocinio-logico-matematico', topicoId: 'negacao-equivalencia-de-morgan' },
  'rlm-conjuntos-quantificadores': { moduloId: 'raciocinio-logico-matematico', topicoId: 'conjuntos-diagramas-quantificadores' },
  'rlm-matematica-combinatoria': { moduloId: 'raciocinio-logico-matematico', topicoId: 'matematica-porcentagem-regra-tres-combinatoria' },

  // História e Geografia
  'imperatriz-formacao': { moduloId: 'historia-geo-imperatriz-ma', topicoId: 'fundacao-imperatriz' },
  'malha-urbana-itz': { moduloId: 'historia-geo-imperatriz-ma', topicoId: 'mobilidade-urbana-biomas-maranhao' },
  'ma-historia-geografia': { moduloId: 'historia-geo-imperatriz-ma', topicoId: 'geo-logistica-maranhao-tocantina' },

  // Trânsito / CTB / CONTRAN
  'penalidades-medidas': { moduloId: 'ctb-legislacao-transito', topicoId: 'ctb-penalidades-medidas-adm' },
  'normas-circulacao-conduta': { moduloId: 'ctb-legislacao-transito', topicoId: 'normas-circulacao-conduta-ctb' },
  'infracoes-crime-transito': { moduloId: 'ctb-legislacao-transito', topicoId: 'ctb-alcool-recusa-crimes' },
  'ctb-snv-competencias': { moduloId: 'ctb-legislacao-transito', topicoId: 'snt-competencias-municipais-art24' },
  'ctb-habilitacao-infracoes': { moduloId: 'ctb-legislacao-transito', topicoId: 'habilitacao-pontuacao-processo-administrativo' },
  'ctb-sinalizacao-processo': { moduloId: 'ctb-legislacao-transito', topicoId: 'sinalizacao-transito-ordem-prevalencia' },
  'res-918-985-mbft': { moduloId: 'contran-mbft', topicoId: 'contran-918-processo-adm' },
  'contran-996-1031-sinalizacao': { moduloId: 'contran-mbft', topicoId: 'contran-996-1031-mobilidade-alcoolemia' },
  'direcao-defensiva-socorros': { moduloId: 'contran-mbft', topicoId: 'direcao-defensiva-primeiros-socorros' },

  // Militar PMMA
  'estatuto-pmma-6513': { moduloId: 'direito-militar', topicoId: 'estatuto-pmma-6513' },

  // Execução Penal
  'lep-disciplina-rdd': { moduloId: 'execucao-penal', topicoId: 'lep-faltas-sancoes-rdd' },
  'lep-progressao-remicao': { moduloId: 'execucao-penal', topicoId: 'lep-progressao-remicao-saida' },
  'lep-assistencias-trabalho': { moduloId: 'execucao-penal', topicoId: 'lep-orgaos-classificacao-assistencias' },
  'pp-sistema-federal-ma': { moduloId: 'execucao-penal', topicoId: 'policia-penal-ma-federal-mandela' },

  // PF Contabilidade / Estatística / TI
  'contab-equacao-fatos': { moduloId: 'contabilidade-pf', topicoId: 'contab-cpc00-equacao' },
  'contab-bp-dre-estoques': { moduloId: 'contabilidade-pf', topicoId: 'contab-bp-dre-lei6404' },
  'contab-imobilizado-dfc-analise': { moduloId: 'contabilidade-pf', topicoId: 'cont-dfc-dmpl-dva-analise' },
  'estat-descritiva-prob': { moduloId: 'estatistica-pf', topicoId: 'estat-posicao-dispersao' },
  'estat-bayes-distribuicoes-testes': { moduloId: 'estatistica-pf', topicoId: 'estat-probabilidade-bayes' },
  'estat-inferencia-regressao': { moduloId: 'estatistica-pf', topicoId: 'est-amostragem-ic-regressao' },
  'ti-bd-sql-normalizacao': { moduloId: 'ti-avancada-pf', topicoId: 'ti-pf-bd-sql-acid' },
  'ti-redes-python-ml': { moduloId: 'ti-avancada-pf', topicoId: 'ti-pf-redes-osi-tcpip-cidr' },
  'ti-python-bigdata-cripto': { moduloId: 'ti-avancada-pf', topicoId: 'ti-pf-python-dados' },
  'ti-seguranca-owasp-scrum': { moduloId: 'ti-avancada-pf', topicoId: 'ti-redes-osi-seguranca-owasp' },
  'pf-bloco1-integrado': { moduloId: 'legislacao-penal-extravagante', topicoId: 'leg-orcrim-12850-lavagem-9613' },

  // PC-TO (Tocantins)
  'pcto-info-so-redes': { moduloId: 'informatica-seguranca-cibernetica', topicoId: 'sistemas-operacionais-office-backup' },
  'pcto-info-seguranca-lgpd': { moduloId: 'informatica-seguranca-cibernetica', topicoId: 'seguranca-informacao-malware' },
  'pcto-info-office-dados': { moduloId: 'ti-avancada-pf', topicoId: 'ti-pf-bd-sql-acid' },
  'pcto-info-forense-evidencia': { moduloId: 'ti-avancada-pf', topicoId: 'pf-auditoria-sistemas-governanca-forense' },
  'pcto-port-interpretacao-reescrita': { moduloId: 'lingua-portuguesa-completa', topicoId: 'interpretacao-reescrita-coesao' },
  'pcto-port-gramatica-crase': { moduloId: 'lingua-portuguesa-completa', topicoId: 'crase-regras-ouro' },
  'pcto-rlm-logica': { moduloId: 'raciocinio-logico-matematico', topicoId: 'negacao-equivalencia-de-morgan' },
  'pcto-rlm-matematica': { moduloId: 'raciocinio-logico-matematico', topicoId: 'matematica-porcentagem-regra-tres-combinatoria' },
  'pcto-adm-principios-atos-poderes': { moduloId: 'direito-administrativo-completo', topicoId: 'principios-atos-administrativos' },
  'pcto-adm-lia-licitacoes-estatuto': { moduloId: 'direito-administrativo-completo', topicoId: 'improbidade-administrativa-14230' },
  'pcto-const-art5-garantias': { moduloId: 'direito-constitucional-seguranca', topicoId: 'art-5-garantias-fundamentais' },
  'pcto-const-144-estado': { moduloId: 'direito-constitucional-seguranca', topicoId: 'art-144-seguranca-publica' },
  'pcto-penal-teoria': { moduloId: 'direito-penal-completo', topicoId: 'teoria-do-crime-tripartite' },
  'pcto-penal-especial': { moduloId: 'direito-penal-completo', topicoId: 'crimes-contra-vida-feminicidio-2024' },
  'pcto-cpp-ip-provas': { moduloId: 'direito-processual-penal-completo', topicoId: 'inquerito-policial-caracteristicas' },
  'pcto-cpp-prisoes': { moduloId: 'direito-processual-penal-completo', topicoId: 'prisoes-flagrante-cautelares' },
  'pcto-contab-equacao': { moduloId: 'contabilidade-pf', topicoId: 'contab-cpc00-equacao' },
  'pcto-contab-demonstracoes': { moduloId: 'contabilidade-pf', topicoId: 'contab-bp-dre-lei6404' },
  'pcto-dh-tratados': { moduloId: 'direitos-humanos-completo', topicoId: 'tratados-dudh-pacto-san-jose' },
  'pcto-dh-seguranca': { moduloId: 'direitos-humanos-completo', topicoId: 'uso-forca-regras-mandela-vulneraveis' },
  'pcto-est-descritiva': { moduloId: 'estatistica-pf', topicoId: 'estat-posicao-dispersao' },
  'pcto-est-prob-inferencia': { moduloId: 'estatistica-pf', topicoId: 'estat-probabilidade-bayes' },
  'pcto-to-historia-emancipacao': { moduloId: 'historia-geo-tocantins', topicoId: 'to-colonizacao-movimentos-separatistas' },
  'pcto-to-geo-economia': { moduloId: 'historia-geo-tocantins', topicoId: 'to-geografia-cerrado-hidrografia' },
  'pcto-to-sociedade-cultura': { moduloId: 'historia-geo-tocantins', topicoId: 'to-sociedade-cultura-povos-indigenas' },
  'pcto-estatuto-3461-4653': { moduloId: 'estatuto-pcto-leis-estaduais', topicoId: 'pcto-estatuto-3461-carreira-unificada' },
  'pcto-leis-extravagantes': { moduloId: 'legislacao-penal-extravagante', topicoId: 'lei-drogas-porte-trafico' },
};

const MAPA_DISCIPLINA_EDITAL_PARA_MODULO: Record<string, string> = {
  portugues: 'lingua-portuguesa-completa',
  'dir-penal': 'direito-penal-completo',
  'dir-processual-penal': 'direito-processual-penal-completo',
  'dir-constitucional': 'direito-constitucional-seguranca',
  'dir-administrativo': 'direito-administrativo-completo',
  'legislacao-especial': 'legislacao-penal-extravagante',
  'direitos-humanos': 'direitos-humanos-completo',
  'estatuto-pcma': 'estatuto-pcma-leis-policiais',
  'estatuto-pcto': 'estatuto-pcto-leis-estaduais',
  'legislacao-pcto': 'estatuto-pcto-leis-estaduais',
  informatica: 'informatica-seguranca-cibernetica',
  rlm: 'raciocinio-logico-matematico',
  'especifica-gmi': 'estatuto-guardas-13022',
  'legislacao-imperatriz': 'legislacao-municipal-imperatriz',
  'geohistoria-imperatriz': 'historia-geo-imperatriz-ma',
  'geohistoria-tocantins': 'historia-geo-tocantins',
  'ctb-especifica': 'ctb-legislacao-transito',
  'contran-mbft': 'contran-mbft',
  'direito-militar': 'direito-militar',
  'execucao-penal': 'execucao-penal',
  'contabilidade-pf': 'contabilidade-pf',
  'estatistica-pf': 'estatistica-pf',
  'ti-avancada-pf': 'ti-avancada-pf',
  'matematica-militar': 'matematica-militar-cfo',
  'fisica-militar': 'fisica-bombeiros-cfo',
  'quimica-militar': 'quimica-militar-bombeiros',
  'aph-incendio': 'aph-combate-incendio-cbmma',
  'direito-militar-estadual': 'direito-militar-estadual-14751',
  'geohistoria-militar': 'historia-geo-pi-ce-brasil-militar',
  'ctb-sutran-detran': 'sutran-detran-engenharia-fiscalizacao',
  'contran-mbft-engenharia': 'sutran-detran-engenharia-fiscalizacao',
  'portugues-sutran': 'lingua-portuguesa-completa',
  'dir-const-adm-sutran': 'direito-constitucional-seguranca',
  'rlm-info-geohist-sutran': 'raciocinio-logico-matematico',
  'enfermagem-sus': 'enfermagem-sus-legislacao',
  'enfermagem-clinica': 'enfermagem-pratica-calculos-pni',
};

export function resolverLinksTopicoEdital(
  _concursoId: ConcursoId,
  disciplinaId: string,
  topico: TopicoEdital
): LinksTopicoResolvido {
  const mapeadoDireto = MAPA_TOPICO_EDITAL_PARA_TEORIA[topico.id];
  const teoriaModuloId =
    topico.teoriaModuloId ||
    mapeadoDireto?.moduloId ||
    MAPA_DISCIPLINA_EDITAL_PARA_MODULO[disciplinaId] || '';

  const teoriaTopicoId = topico.teoriaTopicoId || mapeadoDireto?.topicoId;
  const defaultsModulo = MAPA_MODULO_TEORIA_PARA_ESTUDO[teoriaModuloId];

  const questoesDisciplinaId =
    DISCIPLINA_DAS_QUESTOES_POR_AULA[teoriaTopicoId ?? ''] ||
    topico.questoesDisciplinaId ||
    mapeadoDireto?.questoesDisciplinaId ||
    defaultsModulo?.questoesDisciplinaId || disciplinaId;

  const leis = leisDaAula(teoriaTopicoId);
  if (topico.leiDaCarreira) leis.push({ id: topico.leiDaCarreira });

  const temAulaEspecial =
    topico.id.includes('crase') ||
    topico.id === 'lei-13022' ||
    topico.id === 'estatuto-pcma-ma-edital' ||
    topico.id === 'infracoes-crime-transito';

  return {
    teoriaModuloId,
    teoriaTopicoId,
    questoesDisciplinaId,
    leis,
    temAulaEspecial,
  };
}

export function disciplinasDeTreino(concursoId: ConcursoId, disciplina: DisciplinaEdital): Set<string> {
  const ids = new Set([disciplina.id]);
  for (const topico of disciplina.topicos) {
    ids.add(resolverLinksTopicoEdital(concursoId, disciplina.id, topico).questoesDisciplinaId);
  }
  return ids;
}

/** Tópicos do banco reunidos por assunto do edital. O mesmo assunto pode ter vários ids no banco. */
export function assuntosDeTreino(concursoId: ConcursoId, disciplina: DisciplinaEdital): { assunto: string; topicos: string[] }[] {
  return disciplina.topicos.map((topico) => {
    const { teoriaTopicoId } = resolverLinksTopicoEdital(concursoId, disciplina.id, topico);
    return { assunto: topico.id, topicos: [topico.id, ...(teoriaTopicoId ? topicosDaAula(teoriaTopicoId) : [])] };
  });
}

/** Tópicos do banco que o botão "Praticar" abre a partir de cada item da disciplina. */
export function topicosDeTreino(concursoId: ConcursoId, disciplina: DisciplinaEdital): Set<string> {
  return new Set(assuntosDeTreino(concursoId, disciplina).flatMap((a) => a.topicos));
}

export function topicosTeoriaDoEdital(concurso: Concurso): Map<string, Set<string>> {
  const modulos = new Map<string, Set<string>>();
  for (const disciplina of concurso.disciplinas) {
    for (const topico of disciplina.topicos) {
      const { teoriaModuloId, teoriaTopicoId } = resolverLinksTopicoEdital(concurso.id, disciplina.id, topico);
      if (!teoriaModuloId) continue;
      const ids = modulos.get(teoriaModuloId) ?? new Set<string>();
      if (teoriaTopicoId) ids.add(teoriaTopicoId);
      modulos.set(teoriaModuloId, ids);
    }
  }
  return modulos;
}

export interface MateriaDoEdital {
  id: string;
  nome: string;
  aulas: { moduloId: string; aulaId: string }[];
}

/** As matérias com o nome e a ordem do edital, cada uma só com as aulas que ele cobra. */
export function materiasDoEdital(concurso: Concurso): MateriaDoEdital[] {
  return concurso.disciplinas.flatMap((disciplina) => {
    const aulas = new Map<string, string>();
    for (const topico of disciplina.topicos) {
      const { teoriaModuloId, teoriaTopicoId } = resolverLinksTopicoEdital(concurso.id, disciplina.id, topico);
      if (teoriaModuloId && teoriaTopicoId && !aulas.has(teoriaTopicoId)) aulas.set(teoriaTopicoId, teoriaModuloId);
    }
    if (!aulas.size) return [];
    return [{ id: disciplina.id, nome: disciplina.nome, aulas: [...aulas].map(([aulaId, moduloId]) => ({ moduloId, aulaId })) }];
  });
}

interface TreinoDisciplina {
  nome: string;
  porTopico: Map<string, { total: number; oficiais: number }>;
}

export function indexarTreinoEdital(concursoId: ConcursoId, questoes: Questao[]) {
  const disciplinas = new Map<string, TreinoDisciplina>();
  const porTopico: TreinoDisciplina['porTopico'] = new Map();
  for (const q of questoes) {
    if (!q.concursoAlvo.includes(concursoId)) continue;
    // Os totais por tópico valem para todas as disciplinas: a mesma aula pode ser cobrada em mais de uma.
    if (!disciplinas.has(q.disciplinaId)) disciplinas.set(q.disciplinaId, { nome: q.disciplinaNome, porTopico });
    const contagem = porTopico.get(q.topicoId) ?? { total: 0, oficiais: 0 };
    contagem.total++;
    if (q.tipo === 'REAL') contagem.oficiais++;
    porTopico.set(q.topicoId, contagem);
  }
  return disciplinas;
}

export function resolverTreinoEdital(
  indice: Map<string, TreinoDisciplina>,
  topicoId: string,
  disciplinaId: string,
  teoriaTopicoId?: string
) {
  const treino = indice.get(disciplinaId);
  if (!treino) return undefined;
  const idBanco = topicoId === 'prf-geo-fronteiras' ? 'prf-geopolitica-direitos-rodovias' : topicoId;
  const candidatos = new Set([idBanco, ...(teoriaTopicoId ? topicosDaAula(teoriaTopicoId) : [])]);
  const topicosIds = [...candidatos].filter((id) => treino.porTopico.has(id));
  const soma = { total: 0, oficiais: 0 };
  for (const id of topicosIds) {
    soma.total += treino.porTopico.get(id)!.total;
    soma.oficiais += treino.porTopico.get(id)!.oficiais;
  }
  return { disciplinaId, topicosIds: topicosIds.length ? topicosIds : undefined, nome: treino.nome, ...soma };
}

export function obterProgressoSubitem(
  mapa: MapaEditalVerticalizado,
  chave: string
): ProgressoSubitemEdital {
  return mapa[chave] || SUBITEM_PADRAO;
}

export function alternarCampoSubitem(
  mapa: MapaEditalVerticalizado,
  chave: string,
  campo: CampoChecklistEdital
): MapaEditalVerticalizado {
  const atual = mapa[chave] || { ...SUBITEM_PADRAO };
  const proximo: ProgressoSubitemEdital = {
    ...atual,
    [campo]: !atual[campo],
  };

  const temAlgo =
    proximo.teoria ||
    proximo.leiSeca ||
    proximo.questoes ||
    proximo.revisao1 ||
    proximo.revisao2 ||
    Boolean(proximo.nota?.trim());

  if (!temAlgo) {
    const copia = { ...mapa };
    delete copia[chave];
    return copia;
  }

  return {
    ...mapa,
    [chave]: proximo,
  };
}

export function calcularEstatisticasEditalVerticalizado(
  concurso: Concurso,
  mapa: MapaEditalVerticalizado
): EstatisticasEditalVerticalizado {
  let totalSubitens = 0;
  let subitensComTeoria = 0;
  let subitensComLeiSeca = 0;
  let subitensComQuestoes = 0;
  let subitensComRev1 = 0;
  let subitensComRev2 = 0;
  let subitensCompletos = 0;
  let totalChecksMarcados = 0;

  const porDisciplina: EstatisticasEditalVerticalizado['porDisciplina'] = {};

  for (const disc of concurso.disciplinas) {
    let discSubitens = 0;
    let discChecks = 0;
    let discTeoria = 0;
    let discQuestoes = 0;

    for (const topico of disc.topicos) {
      topico.subitens.forEach((_sub, idx) => {
        totalSubitens++;
        discSubitens++;
        const chave = gerarChaveSubitemEdital(concurso.id, topico.id, idx);
        const item = mapa[chave] || SUBITEM_PADRAO;

        let checksSubitem = 0;
        if (item.teoria) {
          subitensComTeoria++;
          discTeoria++;
          checksSubitem++;
        }
        if (item.leiSeca) {
          subitensComLeiSeca++;
          checksSubitem++;
        }
        if (item.questoes) {
          subitensComQuestoes++;
          discQuestoes++;
          checksSubitem++;
        }
        if (item.revisao1) {
          subitensComRev1++;
          checksSubitem++;
        }
        if (item.revisao2) {
          subitensComRev2++;
          checksSubitem++;
        }

        if (item.teoria && item.questoes) {
          subitensCompletos++;
        }

        discChecks += checksSubitem;
        totalChecksMarcados += checksSubitem;
      });
    }

    const totalChecksPossiveis = discSubitens * 5;
    porDisciplina[disc.id] = {
      totalSubitens: discSubitens,
      checksMarcados: discChecks,
      totalChecksPossiveis,
      percentual:
        totalChecksPossiveis > 0 ? Math.round((discChecks / totalChecksPossiveis) * 100) : 0,
      subitensComTeoria: discTeoria,
      subitensComQuestoes: discQuestoes,
    };
  }

  const totalPossivelGeral = totalSubitens * 5;
  const percentualGeral =
    totalPossivelGeral > 0 ? Math.round((totalChecksMarcados / totalPossivelGeral) * 100) : 0;

  return {
    totalSubitens,
    subitensComTeoria,
    subitensComLeiSeca,
    subitensComQuestoes,
    subitensComRev1,
    subitensComRev2,
    subitensCompletos,
    percentualGeral,
    porDisciplina,
  };
}
