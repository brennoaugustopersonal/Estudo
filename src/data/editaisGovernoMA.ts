import type { Concurso } from '../types';
import { CARGOS_AMBIENTAL_SOCIAL } from './cargosAmbientalSocial';
import { CARGOS_CONTROLE_GESTAO } from './cargosControleGestao';
import { CARGOS_SEDUC } from './cargosSeduc';
import { montarConcurso, type Identidade } from './carreirasMilitares';
import type { EditalReferencia } from './editaisReferencia';

const FCC = 'https://www.concursosfcc.com.br/concursos/';

/** Os dois editais do Concurso Unificado do Governo do Maranhão, com a suspensão publicada pela FCC. */
const EDITAIS = {
  e1: { edital: 'Edital nº 01/2026 do Concurso Unificado do Maranhão, com a retificação de 11/12/2026', pagina: `${FCC}seadm226/index.html`, comunicado: `${FCC}seadm226/comunicado_suspensao.pdf` },
  e2: { edital: 'Edital nº 02/2026 do Concurso Unificado do Maranhão', pagina: `${FCC}seadm126/index.html`, comunicado: `${FCC}seadm126/comunicado_suspensao.pdf` },
} as const;

const PORT = 'port-interp port-tipos port-ortog port-form port-morf port-sint port-pont port-gram port-conc port-reg port-sem port-redof';
const GERAIS = [
  'raciocinio-logico|Matemática e Raciocínio Lógico|4|1|rlm-assoc rlm-mat mat-basica estat',
  'geohistoria-imperatriz|Geografia e História do Maranhão|4|1|ma-hist-col ma-hist-prov ma-hist-adesao ma-hist-rep ma-geo-fis ma-geo-eco ma-cult',
  'informatica|Noções de Informática|4|1|inf-hw inf-so inf-off inf-plan inf-colab inf-net inf-seg inf-ia inf-gov',
];
const GERAIS_MEDIO = [`portugues|Língua Portuguesa|8|1|${PORT}`, ...GERAIS];
const GERAIS_SUPERIOR = [`portugues|Língua Portuguesa e Redação|8|1|${PORT} red-fcc`, ...GERAIS];

const DIVISAO = 'o edital fixa 20 questões de conhecimentos gerais (peso 1) e 30 de específicos (peso 2), sem dividir por matéria';

export interface Cargo {
  id: string;
  prefixo: string;
  edital: keyof typeof EDITAIS;
  nivel: 'médio' | 'superior';
  orgao: string;
  siglaOrgao: string;
  cargo: string;
  sigla: string;
  escolaridade: string;
  vagas: string;
  remuneracao: string;
  especificas: string[];
  /** Conhecimentos gerais próprios, quando o edital dispensa o cargo de uma das matérias comuns. */
  gerais?: string[];
  observacao?: string;
  destaque?: boolean;
  /** Formato próprio da prova, quando difere do padrão de 20 gerais e 30 específicas do edital. */
  divisao?: string;
  regraMinima?: string;
  discursiva?: string;
  duracao?: string;
}

const ORGAO = {
  sead: { orgao: 'Secretaria de Estado da Administração do Maranhão (SEAD)', siglaOrgao: 'SEAD' },
  detran: { orgao: 'Departamento Estadual de Trânsito do Maranhão (Detran-MA)', siglaOrgao: 'Detran-MA' },
  iprev: { orgao: 'Instituto de Previdência dos Servidores do Estado do Maranhão (IPREV)', siglaOrgao: 'IPREV' },
} as const;

const LEIS_CITADAS =
  'O edital cita as Leis nº 6.123/1968 e nº 11.781/2000. No Maranhão, o estatuto do servidor é a Lei nº 6.107/1994 e o processo administrativo é a Lei nº 8.959/2009. Acompanhe se a FCC corrige esse ponto quando o concurso for retomado.';

const CARGOS: Cargo[] = [
  {
    ...ORGAO.sead, id: 'ma-sead-administracao', prefixo: 'ma-sead-adm', edital: 'e1', nivel: 'médio', destaque: true,
    cargo: 'Assistente Técnico: Assistente de Administração', sigla: 'SEAD-MA Administração',
    escolaridade: 'Nível médio com curso técnico na área', vagas: '30', remuneracao: 'R$ 1.631,76 (30 horas)',
    especificas: [
      'administracao-geral|Administração Geral e Estratégica|9|2|admg ges-teo ges-estr ges-matr ges-proj ges-esg',
      'dir-tributario|Administração Financeira e Orçamento Público|5|2|ges-fin fin-4320 fin-lrf',
      'dir-administrativo|Materiais, Logística e Licitações|5|2|ges-mat ges-log adm-lic',
      'gestao-pessoas|Gestão de Pessoas|6|2|admg-pes rh-sel rh-comp',
      'comportamento-organizacional|Cultura, Comportamento e Comunicação|5|2|org-cult org-eq org-com etica',
    ],
  },
  {
    ...ORGAO.detran, id: 'ma-detran-assistente', prefixo: 'ma-detran-ass', edital: 'e2', nivel: 'médio', destaque: true,
    cargo: 'Assistente de Trânsito', sigla: 'Detran-MA Assistente',
    escolaridade: 'Nível médio completo', vagas: '55', remuneracao: 'R$ 2.080,24 (30 horas)',
    especificas: [
      'dir-administrativo|Noções de Direito Constitucional e Administrativo|7|2|const-princ const-5 const-org const-adm adm-org adm-atos adm-pod adm-ag adm-proc adm-lai',
      'ctb-especifica|Legislação e Educação para o Trânsito|12|2|ctb-snt ctb-normas ctb-sin ctb-pen ctb-proc ctb-hab ctb-dd ctb-mob',
      'atendimento-publico|Atendimento ao Público e Comunicação|5|2|atend org-com etica',
      'administracao-geral|Administração Pública e Gestão de Documentos|6|2|admg arq-gestao arq-desc org-eq',
    ],
  },
  {
    ...ORGAO.detran, id: 'ma-detran-analista', prefixo: 'ma-detran-ana', edital: 'e2', nivel: 'superior', destaque: true,
    cargo: 'Analista de Trânsito', sigla: 'Detran-MA Analista',
    escolaridade: 'Nível superior em qualquer área', vagas: '30', remuneracao: 'R$ 4.922,75 (30 horas)',
    especificas: [
      'ctb-especifica|Legislação de Trânsito|10|2|ctb-snt ctb-normas ctb-sin ctb-hab ctb-reg ctb-pen ctb',
      'contran-mbft|Normas e Regulamentação de Trânsito|9|2|ctb-autu ctb-proc ctb-susp',
      'constitucional|Direito Constitucional e Administrativo|7|2|const-5 const-org const-adm adm-org adm-pod adm-atos adm-ag adm-resp adm-proc adm-improb',
      'dir-administrativo|Licitações e Contratos|4|2|adm-lic',
    ],
  },
  {
    ...ORGAO.iprev, id: 'ma-iprev-tecnico', prefixo: 'ma-iprev-tec', edital: 'e2', nivel: 'médio', destaque: true,
    cargo: 'Técnico Previdenciário', sigla: 'IPREV-MA Técnico',
    escolaridade: 'Nível médio completo', vagas: '13', remuneracao: 'R$ 2.507,00 (30 horas)',
    especificas: [
      'constitucional|Noções de Direito Constitucional|6|2|const-princ const-5 const-nac const-org const-adm const-pod const-ordsoc',
      'dir-administrativo|Noções de Direito Administrativo|6|2|adm-org adm-pod adm-atos adm-ag adm-proc adm-resp adm-improb adm-lic',
      'dir-previdenciario|Noções de Direito Previdenciário|6|2|prev-rgps prev-rpps prev-ben',
      'dir-tributario|Orçamento e Finanças Públicas|5|2|fin-orc fin-4320 fin-lrf fin-sis',
      'contabilidade-pf|Administração Financeira e Contabilidade|3|2|ges-fin cont-eq cont-fatos',
      'gestao-pessoas|Gestão de Pessoas|4|2|admg-pes rh-sel rh-comp rh-clt',
    ],
  },
  {
    ...ORGAO.iprev, id: 'ma-iprev-administrativa', prefixo: 'ma-iprev-adm', edital: 'e2', nivel: 'superior',
    cargo: 'Analista Previdenciário: Administrativa Previdenciária', sigla: 'IPREV-MA Administrativa',
    escolaridade: 'Nível superior em Direito ou Administração', vagas: '2', remuneracao: 'R$ 11.662,98 (30 horas)',
    observacao: LEIS_CITADAS,
    especificas: [
      'constitucional|Direito Constitucional|6|2|const-princ const-cc const-5 const-nac const-org const-adm const-pod const-ordsoc trib-esp',
      'dir-administrativo|Direito Administrativo|7|2|adm-atos adm-org adm-pod adm-ag adm-improb adm-lic adm-resp adm-proc',
      'dir-previdenciario|Direito Previdenciário|6|2|prev-rgps prev-rpps prev-ref prev-ben',
      'dir-tributario|Administração Orçamentária e Financeira|5|2|fin-orc fin-4320 fin-lrf fin-sis fin-eco',
      'administracao-financeira|Noções de Administração Financeira|2|2|mat-fin ges-fin',
      'gestao-pessoas|Gestão de Pessoas|4|2|admg-pes rh-sel rh-comp rh-clt',
    ],
  },
  {
    ...ORGAO.iprev, id: 'ma-iprev-financeira', prefixo: 'ma-iprev-fin', edital: 'e2', nivel: 'superior',
    cargo: 'Analista Previdenciário: Financeira e Contábil', sigla: 'IPREV-MA Contábil',
    escolaridade: 'Nível superior em Ciências Contábeis ou Economia', vagas: '4', remuneracao: 'R$ 11.662,98 (30 horas)',
    especificas: [
      'administracao-geral|Auditoria Governamental e Controle Interno|7|2|aud-gov aud-ci',
      'dir-tributario|Administração Financeira e Orçamentária|7|2|fin-orc fin-4320 fin-lrf fin-sis fin-eco',
      'contabilidade-pf|Contabilidade Geral|5|2|cont-eq cont-fatos cont-escr cont-bp cont-dfc',
      'contabilidade-publica|Contabilidade Aplicada ao Setor Público|4|2|cont-pub cont-nbc cont-dcasp',
      'dir-administrativo|Direito Administrativo|5|2|adm-atos adm-org adm-pod adm-ag adm-improb adm-lic adm-resp adm-corrup',
      'politicas-publicas|Avaliação de Políticas Públicas|2|2|pol-pub',
    ],
  },
];

function montarCargo(c: Cargo): Concurso {
  const doc = EDITAIS[c.edital];
  const superior = c.nivel === 'superior';
  const identidade: Identidade = {
    nome: `${c.siglaOrgao}: ${c.cargo}`, sigla: c.sigla, orgao: c.orgao, cargo: c.cargo, linkPaginaOficial: doc.pagina,
    uf: 'MA', regiao: 'Nordeste', categoria: 'GOVERNO_MA', subcategoria: c.siglaOrgao, destaque: c.destaque,
    remuneracao: c.remuneracao, semTaf: true,
    situacao: {
      rotulo: 'Suspenso pelo TCE-MA',
      texto: 'Comunicado de 14/12/2026: inscrições e provas estão suspensas até nova decisão do Tribunal de Contas. O programa continua válido como guia de estudo.',
      fonteNome: 'Comunicado na FCC', fonteUrl: doc.comunicado,
    },
  };
  const ref: EditalReferencia = {
    banca: 'FCC', bancaId: 'fcc', ano: '2026', edital: doc.edital, fonteUrl: doc.pagina, formato: 'ME5',
    pontos: 10, minimo: 6, mediaPonderada: true, divisaoEstimada: c.divisao ?? DIVISAO,
    regraMinima: c.regraMinima ?? `média ponderada das objetivas de 6,00 ou mais${superior ? ' e pelo menos 6,00 na redação' : ''}`,
    discursiva: c.discursiva ?? (superior ? 'Redação dissertativo-argumentativa de 20 a 30 linhas, de 0 a 10' : undefined),
    duracao: c.duracao ?? (superior ? '4 horas' : '3 horas'),
    escolaridade: c.escolaridade, vagas: c.vagas, observacao: c.observacao,
    quadro: [...(c.gerais ?? (superior ? GERAIS_SUPERIOR : GERAIS_MEDIO)), ...c.especificas],
  };
  return montarConcurso(c.id, identidade, ref, c.prefixo);
}

export const CARREIRAS_GOVERNO_MA_DATA: Concurso[] = [...CARGOS, ...CARGOS_SEDUC, ...CARGOS_CONTROLE_GESTAO, ...CARGOS_AMBIENTAL_SOCIAL].map(montarCargo);
