import type { Cargo } from './editaisGovernoMA';

const STC = { orgao: 'Secretaria de Estado de Transparência e Controle do Maranhão (STC)', siglaOrgao: 'STC', edital: 'e1', nivel: 'superior' } as const;
const SEPLAN = { orgao: 'Secretaria de Estado do Planejamento e Orçamento do Maranhão (SEPLAN)', siglaOrgao: 'SEPLAN', edital: 'e1', nivel: 'superior' } as const;
const IMESC = { orgao: 'Instituto Maranhense de Estudos Socioeconômicos e Cartográficos (IMESC)', siglaOrgao: 'IMESC', edital: 'e1' } as const;

const PORT = 'port-interp port-tipos port-ortog port-form port-morf port-sint port-pont port-gram port-conc port-reg port-sem port-redof';
const MARANHAO = 'ma-hist-col ma-hist-prov ma-hist-adesao ma-hist-rep ma-geo-fis ma-geo-eco ma-cult';
const INFO = 'inf-hw inf-so inf-off inf-plan inf-colab inf-net inf-seg inf-ia inf-gov';

/** Prova dos auditores da STC: 30 gerais e 50 específicas, com dois estudos de caso em outro período. */
const PROVA_STC = {
  remuneracao: 'R$ 14.950,78 (30 horas)',
  divisao: 'o edital fixa 30 questões de conhecimentos gerais (peso 1) e 50 de específicos (peso 2), sem dividir por matéria',
  regraMinima: 'média ponderada das objetivas de 6,00 ou mais, sem zerar nenhuma disciplina, e média de pelo menos 6,00 nos estudos de caso',
  discursiva: 'Dois estudos de caso sobre os conhecimentos específicos, com até 30 linhas cada e nota de 0 a 10, em prova separada de 3 horas',
  duracao: '4 horas na objetiva e 3 horas nos estudos de caso',
} as const;
const GERAIS_STC = [
  `portugues|Língua Portuguesa|10|1|${PORT}`,
  'raciocinio-logico|Matemática e Raciocínio Lógico|6|1|rlm-assoc rlm-mat mat-basica estat',
  `geohistoria-imperatriz|Geografia e História do Maranhão|7|1|${MARANHAO}`,
  `informatica|Noções de Informática|7|1|${INFO}`,
];
const AUDITORIA = 'auditoria|Auditoria, Controle e Fiscalização|18|2|aud-fund aud-gov aud-plan aud-ci aud-tec aud-ach aud-risc aud-conf aud-cons ctrl-tc';
const INGLES = 'lingua-estrangeira|Inglês Técnico|4|2|ing-tec ing-read';

const REMUNERACAO_SEPLAN = 'R$ 11.662,98 (40 horas)';
const REMUNERACAO_IMESC = 'R$ 4.787,58 (30 horas), com adicional de qualificação previsto na Lei nº 9.040/2009';
const POS_ORCAMENTO =
  'Graduação em Administração, Contabilidade, Direito ou Economia, pós-graduação em Orçamento Público e Finanças Públicas ou equivalente e registro profissional';
const LEIS_ESTADUAIS_AMBIENTAIS =
  'O programa também cobra as políticas ambientais do estado e os zoneamentos das Leis nº 11.269/2020 e nº 11.734/2022. O app explica o zoneamento e a regra nacional, mas não traz o texto dessas leis estaduais.';

/** Controle, planejamento e pesquisa: STC, SEPLAN e IMESC no Edital nº 01/2026, já com a retificação. */
export const CARGOS_CONTROLE_GESTAO: Cargo[] = [
  {
    ...STC, ...PROVA_STC, id: 'ma-stc-auditor-geral', prefixo: 'ma-stc-ger', destaque: true,
    cargo: 'Auditor: Área Geral', sigla: 'STC-MA Auditor Geral', vagas: '14',
    escolaridade: 'Graduação em Administração, Ciências Contábeis, Economia ou Direito e registro profissional',
    gerais: GERAIS_STC,
    especificas: [
      'auditoria|Auditoria, Controle e Fiscalização|18|2|aud-fund aud-gov aud-plan aud-ci aud-tec aud-ach aud-risc aud-conf aud-cons',
      'controle-responsabilizacao|Controle da Administração e Responsabilização|5|2|ctrl-tc adm-improb adm-proc',
      'dir-administrativo|Administração Pública e Direito Administrativo|6|2|adm-atos adm-org adm-pod adm-ag adm-resp adm-mod',
      'contabilidade-publica|Contabilidade Aplicada ao Setor Público|4|2|cont-pub cont-nbc cont-dcasp',
      'dir-tributario|Orçamento, Finanças e Responsabilidade Fiscal|6|2|fin-orc fin-4320 fin-lrf fin-tec fin-div',
      'licitacoes|Licitações, Contratos e Gestão de Recursos|4|2|adm-lic lic-fisc adm-corrup',
      'integridade|Transparência, Integridade e Acesso à Informação|3|2|adm-lai adm-integr',
      'politicas-publicas|Avaliação de Políticas Públicas|4|2|pol-pub pol-agenda pol-logico pol-tipos pol-causal',
    ],
  },
  {
    ...STC, ...PROVA_STC, id: 'ma-stc-auditor-ti', prefixo: 'ma-stc-ti',
    cargo: 'Auditor: Tecnologia da Informação', sigla: 'STC-MA Auditor TI', vagas: '3',
    escolaridade: 'Nível superior em Tecnologia da Informação',
    gerais: [
      `portugues|Língua Portuguesa|12|1|${PORT}`,
      'raciocinio-logico|Matemática e Raciocínio Lógico|9|1|rlm-assoc rlm-mat mat-basica estat',
      `geohistoria-imperatriz|Geografia e História do Maranhão|9|1|${MARANHAO}`,
    ],
    especificas: [
      AUDITORIA,
      'ti-avancada-pf|Tecnologia da Informação|28|2|tic-gov tic-aud tic-seg ti-cripto tic-dev ti-model ti-sql tic-dados ti-big ti-redes tic-infra tic-contr tic-leg',
      INGLES,
    ],
    observacao: 'Neste cargo, o edital dispensa a matéria Noções de Informática dos conhecimentos gerais.',
  },
  {
    ...STC, ...PROVA_STC, id: 'ma-stc-auditor-engenharia', prefixo: 'ma-stc-eng',
    cargo: 'Auditor: Engenharia', sigla: 'STC-MA Auditor Engenharia', vagas: '3',
    escolaridade: 'Graduação em Engenharia Civil e registro profissional',
    gerais: GERAIS_STC,
    especificas: [
      AUDITORIA,
      'engenharia|Auditoria de Obras e Serviços de Engenharia|22|2|eng-plan eng-orc eng-sobre eng-reg eng-med eng-insp',
      'licitacoes|Licitações e Contratos de Engenharia|6|2|adm-lic lic-fisc',
      INGLES,
    ],
  },
  {
    ...SEPLAN, id: 'ma-seplan-gestao-publica', prefixo: 'ma-spl-ges', destaque: true,
    cargo: 'Especialista em Gestão Pública', sigla: 'SEPLAN-MA Gestão Pública', vagas: '8', remuneracao: REMUNERACAO_SEPLAN,
    escolaridade: 'Graduação em qualquer área, pós-graduação em Gestão Pública ou equivalente e registro profissional',
    especificas: [
      'administracao-geral|Administração, Estratégia, Pessoas e Processos|11|2|ges-teo admg org-cult org-eq ges-estr ges-matr adm-mod adm-lai rh-comp ges-proj adm-bpm',
      'politicas-publicas|Políticas Públicas: Formulação, Monitoramento e Avaliação|11|2|pol-pub pol-agenda pol-logico pol-tipos pol-causal ges-esg',
      'dir-tributario|Administração Financeira e Orçamentária|8|2|fin-orc fin-4320 fin-lrf fin-tec',
    ],
    observacao: 'O programa também cobra o Decreto estadual nº 39.336/2013, sobre valor público. O app ensina planejamento e avaliação de políticas, mas não traz o texto desse decreto. Leia na fonte oficial antes da prova.',
  },
  {
    ...SEPLAN, id: 'ma-seplan-planejamento', prefixo: 'ma-spl-pla',
    cargo: 'Analista de Planejamento e Finanças Públicas: Planejamento e Orçamento', sigla: 'SEPLAN-MA Planejamento', vagas: '5',
    remuneracao: REMUNERACAO_SEPLAN, escolaridade: POS_ORCAMENTO,
    especificas: [
      'administracao-geral|Administração Pública e Planejamento Estratégico|7|2|ges-teo admg adm-mod rh-comp ges-estr ges-matr',
      'politicas-publicas|Formulação, Monitoramento e Avaliação de Políticas Públicas|6|2|pol-pub pol-agenda pol-logico pol-tipos pol-causal ges-esg',
      'dir-tributario|Administração Financeira e Orçamentária|7|2|fin-orc fin-4320 fin-tec fin-sis',
      'financas-publicas|Finanças Públicas, Responsabilidade Fiscal e Transparência|6|2|fin-eco fin-lrf fin-div adm-lai',
      'projetos-inovacao|Projetos, Processos e Inovação|4|2|ges-proj adm-bpm adm-inov',
    ],
    observacao: 'O programa também cobra o planejamento e o orçamento do Maranhão: Plano Plurianual, Maranhão 2050, SIGEF/MA, Manual Técnico de Orçamento e a Constituição do estado. O app ensina as regras nacionais, mas não traz esses documentos. Leia cada um na fonte oficial antes da prova.',
  },
  {
    ...SEPLAN, id: 'ma-seplan-financas-controle', prefixo: 'ma-spl-fin',
    cargo: 'Analista de Planejamento e Finanças Públicas: Finanças e Controle', sigla: 'SEPLAN-MA Finanças e Controle', vagas: '6',
    remuneracao: REMUNERACAO_SEPLAN, escolaridade: POS_ORCAMENTO,
    especificas: [
      'auditoria|Auditoria Governamental e Controle Interno|8|2|aud-fund aud-gov aud-plan aud-tec aud-ach aud-conf aud-cons aud-ci',
      'dir-tributario|Administração Financeira, Orçamentária e Finanças Públicas|7|2|fin-orc fin-4320 fin-lrf fin-eco fin-div trib-esp',
      'contabilidade-pf|Contabilidade Geral|5|2|cont-eq cont-fatos cont-escr cont-bp cont-dfc',
      'contabilidade-publica|Contabilidade Aplicada ao Setor Público|4|2|cont-pub cont-nbc cont-dcasp',
      'dir-administrativo|Direito Administrativo|4|2|adm-atos adm-pod adm-org adm-ag adm-improb adm-lic adm-resp',
      'politicas-publicas|Avaliação de Políticas Públicas|2|2|pol-pub pol-agenda pol-tipos',
    ],
  },
  {
    ...IMESC, nivel: 'superior', id: 'ma-imesc-economia', prefixo: 'ma-ime-eco',
    cargo: 'Pesquisador: Economia', sigla: 'IMESC Economia', vagas: '6', remuneracao: REMUNERACAO_IMESC, escolaridade: 'Graduação em Ciências Econômicas',
    especificas: [
      'economia|Microeconomia|7|2|eco-dem eco-prod eco-merc',
      'macroeconomia|Macroeconomia|6|2|eco-contas eco-renda eco-moeda',
      'estatistica-pf|Estatística e Econometria|8|2|estat est-prob est-var est-cont est-teste est-amos est-estim eco-econ est-serie est-gini',
      'projetos|Avaliação Econômica de Projetos e Análise de Dados|4|2|eco-proj ti-big',
      'setor-publico|Economia do Setor Público e do Meio Ambiente|5|2|fin-eco eco-amb pol-tipos',
    ],
  },
  {
    ...IMESC, nivel: 'superior', id: 'ma-imesc-estatistica', prefixo: 'ma-ime-est',
    cargo: 'Pesquisador: Estatística', sigla: 'IMESC Estatística', vagas: '1', remuneracao: REMUNERACAO_IMESC, escolaridade: 'Graduação em Estatística',
    especificas: [
      'probabilidade|Probabilidade e Variáveis Aleatórias|8|2|est-prob est-var est-tcl est-cont',
      'estatistica-pf|Descritiva, Amostragem, Inferência e Regressão|11|2|estat est-box est-amos pesq-amos est-estim est-teste est-np est-anova',
      'estatistica-avancada|Computação, Processos, Multivariada e Séries|7|2|est-r est-proc est-multi est-serie',
      'dados|Índices, Indicadores e Governança de Dados|4|2|est-gini pesq-ind tic-dados ti-big adm-lai',
    ],
  },
  {
    ...IMESC, nivel: 'superior', id: 'ma-imesc-geografia', prefixo: 'ma-ime-geo',
    cargo: 'Pesquisador: Geografia', sigla: 'IMESC Geografia', vagas: '6', remuneracao: REMUNERACAO_IMESC, escolaridade: 'Bacharelado ou licenciatura em Geografia',
    especificas: [
      'geociencias|Geoprocessamento e Sensoriamento Remoto|8|2|geoc-geod geoc-sens geo-cart',
      'geografia-fisica|Relevo, Solos, Água e Ecologia|8|2|geoc-geom geoc-solo geoc-hidro geoc-eco geo-nat',
      'dir-ambiental|Legislação e Gestão Ambiental|8|2|ambiental amb-flor leg-amb amb-agua amb-comp amb-resid amb-resp amb-fogo',
      'territorio|Território, Cidade e Sociedade|6|2|amb-zee amb-povos geo-pop geo-ind soc-cult soc-desig eco-amb pesq-col',
    ],
    observacao: LEIS_ESTADUAIS_AMBIENTAIS,
  },
  {
    ...IMESC, nivel: 'superior', id: 'ma-imesc-turismo', prefixo: 'ma-ime-tur',
    cargo: 'Pesquisador: Turismo', sigla: 'IMESC Turismo', vagas: '1', remuneracao: REMUNERACAO_IMESC, escolaridade: 'Graduação em Turismo',
    especificas: [
      'turismo|Turismo: Planejamento, Uso Público e Comunidade|20|2|tur-pol tur-plan tur-uc tur-com tur-avent tur-conc',
      'dir-ambiental|Legislação Ambiental|10|2|ambiental amb-flor leg-amb amb-agua amb-comp amb-resid amb-resp amb-povos',
    ],
    observacao: 'O programa também cobra as políticas ambientais do estado, cujo texto o app não traz.',
  },
  {
    ...IMESC, nivel: 'médio', id: 'ma-imesc-tecnico-pesquisa', prefixo: 'ma-ime-tec',
    cargo: 'Técnico em Pesquisa', sigla: 'IMESC Técnico em Pesquisa', vagas: '3', remuneracao: 'R$ 1.631,76 (30 horas)', escolaridade: 'Ensino médio completo',
    especificas: [
      'pesquisa|Pesquisa, Coleta de Dados e Indicadores|15|2|pesq-met pesq-col pesq-ind pesq-amos',
      'estatistica-pf|Noções de Estatística|6|2|estat est-box',
      'informatica-pesquisa|Informática Aplicada à Pesquisa|5|2|inf-plan inf-off inf-seg',
      'realidade-maranhense|Realidade Socioeconômica do Maranhão|4|2|ma-geo-eco',
    ],
    observacao: 'O programa cobra indicadores socioeconômicos atuais do Maranhão. O app ensina a economia do estado e a leitura de indicadores. Confira os números mais recentes no IBGE e no IMESC antes da prova.',
  },
];
