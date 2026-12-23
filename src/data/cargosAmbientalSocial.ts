import type { Cargo } from './editaisGovernoMA';

const PORT = 'port-interp port-tipos port-ortog port-form port-morf port-sint port-pont port-gram port-conc port-reg port-sem port-redof';
const MARANHAO = 'ma-hist-col ma-hist-prov ma-hist-adesao ma-hist-rep ma-geo-fis ma-geo-eco ma-cult';

const REGISTRO = 'com registro no conselho de classe';

// ── AGED ────────────────────────────────────────────────────────────────────
const AGED = { orgao: 'Agência Estadual de Defesa Agropecuária do Maranhão (AGED)', siglaOrgao: 'AGED', edital: 'e2' } as const;
const FISCAL = { ...AGED, nivel: 'superior', remuneracao: 'R$ 5.794,62 (40 horas)' } as const;
const LEIS_AGED =
  'O programa também cobra leis e decretos do Maranhão sobre defesa animal, defesa vegetal e agrotóxicos, como as Leis nº 7.386/1999, nº 8.182/2004 e nº 8.521/2006. O app ensina a regra nacional que elas seguem, mas não traz o texto estadual. Leia essas leis na fonte oficial antes da prova.';

// ── SEMA ────────────────────────────────────────────────────────────────────
const SEMA = {
  orgao: 'Secretaria de Estado de Meio Ambiente e Recursos Naturais do Maranhão (SEMA)', siglaOrgao: 'SEMA', edital: 'e2',
} as const;
const ANALISTA = { ...SEMA, nivel: 'superior', remuneracao: 'R$ 6.046,56 (40 horas)' } as const;
/** Bloco inicial idêntico no programa de todos os analistas, do fiscal florestal e do auxiliar da AGED. */
const GESTAO = 'gestao-ambiental|Gestão Ambiental|8|2|ges-amb ges-aia ges-lic ges-med';
const LEIS_SEMA =
  'O programa também cita a legislação ambiental do estado. O app ensina a lei nacional, mas não traz o texto das leis estaduais. Leia essas normas na fonte oficial antes da prova.';

// ── FASE ────────────────────────────────────────────────────────────────────
const FASE = {
  orgao: 'Fundação de Atendimento Socioeducativo do Maranhão (FASE)', siglaOrgao: 'FASE', edital: 'e2', nivel: 'superior',
  remuneracao: 'R$ 4.787,58 (30 horas)',
  observacao:
    'O programa também cobra a Lei estadual nº 12.900/2026, o Plano Estadual de Atendimento Socioeducativo, as normas internas da FASE e resoluções do Conanda. O app não traz o texto desses documentos. Leia cada um na fonte oficial antes da prova.',
} as const;
const SOCIO = 'socioeducativo|Política de Atendimento Socioeducativo|8|2|soc-prot soc-ato soc-apur soc-sinase soc-exec soc-int soc-rest';

// ── Assistentes técnicos da SEAD ────────────────────────────────────────────
const TECNICO = {
  orgao: 'Secretaria de Estado da Administração do Maranhão (SEAD)', siglaOrgao: 'SEAD', edital: 'e1', nivel: 'médio',
  remuneracao: 'R$ 1.631,76 (30 horas)', escolaridade: 'Curso técnico de nível médio na área e habilitação legal específica',
} as const;

/** Defesa agropecuária, meio ambiente, socioeducativo e técnicos: Editais nº 01/2026 (SEAD) e nº 02/2026 (AGED, SEMA e FASE). */
export const CARGOS_AMBIENTAL_SOCIAL: Cargo[] = [
  {
    ...FISCAL, id: 'ma-aged-veterinario', prefixo: 'ma-aged-vet', destaque: true, observacao: LEIS_AGED,
    cargo: 'Fiscal Estadual Agropecuário: Médico Veterinário', sigla: 'AGED-MA Veterinário', vagas: '32',
    escolaridade: 'Graduação em Medicina Veterinária',
    especificas: [
      'defesa-agropecuaria|Programas Sanitários, Trânsito Animal e Inspeção|26|2|dsa-aft dsa-raiva dsa-aves dsa-gta poa-insp poa-abate poa-leite poa-auto',
      'agronomia|Produção Animal, Bem-Estar e Resíduos|4|2|agr-ani',
    ],
  },
  {
    ...FISCAL, id: 'ma-aged-agronomo', prefixo: 'ma-aged-agr', observacao: LEIS_AGED,
    cargo: 'Fiscal Estadual Agropecuário: Engenheiro Agrônomo', sigla: 'AGED-MA Agrônomo', vagas: '12',
    escolaridade: 'Graduação em Engenharia Agronômica',
    especificas: [
      'defesa-agropecuaria|Defesa e Inspeção Sanitária Vegetal, Sementes e Agrotóxicos|21|2|dsv-prag dsv-sem dsv-agro',
      'agronomia|Manejo de Pragas, Plantas Invasoras e Métodos Alternativos|7|2|agr-mip agr-eco agr-veg',
      'dir-ambiental|Crimes Ambientais e Embalagens de Agrotóxicos|2|2|leg-amb amb-resid',
    ],
  },
  {
    ...FISCAL, id: 'ma-aged-florestal', prefixo: 'ma-aged-flo', observacao: LEIS_AGED,
    cargo: 'Fiscal Estadual Agropecuário: Engenheiro Florestal', sigla: 'AGED-MA Florestal', vagas: '1',
    escolaridade: 'Graduação em Engenharia Florestal',
    especificas: [
      GESTAO,
      'defesa-agropecuaria|Defesa e Inspeção Sanitária Vegetal, Sementes e Agrotóxicos|12|2|dsv-prag dsv-sem dsv-agro',
      'biodiversidade|Viveiros e Manejo Florestal|3|2|flo-silv',
      'agronomia|Entomologia e Patologia Florestal|3|2|agr-mip',
      'dir-ambiental|Código Florestal, Crimes Ambientais e Incêndios|4|2|amb-flor leg-amb amb-fogo',
    ],
  },
  {
    ...AGED, id: 'ma-aged-tecnico', prefixo: 'ma-aged-tec', nivel: 'médio', destaque: true, remuneracao: 'R$ 3.081,68 (40 horas)', observacao: LEIS_AGED,
    cargo: 'Técnico de Fiscalização Agropecuária', sigla: 'AGED-MA Técnico', vagas: '50',
    escolaridade: 'Nível médio profissionalizante na área de Agropecuária e Agronegócios',
    especificas: [
      'agronomia|Produção Vegetal e Animal, Extensão Rural e Agroecologia|15|2|agr-veg agr-mip agr-ani agr-ext agr-eco agr-solo',
      'defesa-agropecuaria|Defesa e Fiscalização Agropecuária|13|2|dsa-gta dsa-aft dsa-raiva dsa-aves dsv-prag dsv-agro dsv-sem poa-insp',
      'dir-ambiental|Crimes Ambientais e Embalagens de Agrotóxicos|2|2|leg-amb amb-resid',
    ],
  },
  {
    ...AGED, id: 'ma-aged-auxiliar', prefixo: 'ma-aged-aux', nivel: 'médio', remuneracao: 'R$ 2.132,33 (40 horas)', observacao: LEIS_AGED,
    cargo: 'Auxiliar de Fiscalização Agropecuária', sigla: 'AGED-MA Auxiliar', vagas: '37',
    escolaridade: 'Nível médio completo',
    especificas: [
      GESTAO,
      'dir-administrativo|Noções de Direito Administrativo e Administração Pública|10|2|adm-org adm-pod adm-atos adm-ag ctrl-tc',
      'defesa-agropecuaria|Trânsito Animal, Biosseguridade e Defesa Vegetal|7|2|dsa-gta dsa-aft dsv-prag',
      'administracao-geral|Noções de Arquivologia e Comunicação|5|2|arq-gestao arq-desc org-com',
    ],
  },
  {
    ...ANALISTA, id: 'ma-sema-biologo', prefixo: 'ma-sema-bio', destaque: true, observacao: LEIS_SEMA,
    cargo: 'Analista Ambiental: Biólogo', sigla: 'SEMA-MA Biólogo', vagas: '9',
    escolaridade: 'Graduação em Biologia, com registro no órgão competente',
    especificas: [
      GESTAO,
      'biodiversidade|Ecologia, Fauna, Flora e Restauração|12|2|bio-pop bio-ecol bio-fauna bio-veg bio-ecotox bio-limno amb-rest',
      'saneamento-ambiental|Qualidade e Tratamento da Água, Saúde Pública e Prevenção|5|2|san-qual san-trat san-resid pol-prev',
      'quimica-ambiental|Coleta de Amostras e Microbiologia Aplicada|3|2|lab-qual mic-amb',
      'dir-ambiental|Áreas Protegidas e Supressão de Vegetação|2|2|amb-flor',
    ],
  },
  {
    ...ANALISTA, id: 'ma-sema-bioquimico', prefixo: 'ma-sema-bqm', observacao: LEIS_SEMA,
    cargo: 'Analista Ambiental: Bioquímico', sigla: 'SEMA-MA Bioquímico', vagas: '3',
    escolaridade: 'Graduação em Farmácia com habilitação em Bioquímica e registro no órgão competente',
    especificas: [
      GESTAO,
      'quimica-ambiental|Química, Análises Laboratoriais e Microbiologia|11|2|qui-anal qui-instr qui-amb lab-qual mic-amb',
      'biologia|Bioquímica|2|2|bio-bioq',
      'saneamento-ambiental|Água, Efluentes, Solo e Ar|6|2|san-qual san-trat pol-solo pol-ar',
      'biodiversidade|Ecotoxicologia e Toxicologia Ambiental|3|2|bio-ecotox',
    ],
  },
  {
    ...ANALISTA, id: 'ma-sema-agronomo', prefixo: 'ma-sema-agr', observacao: LEIS_SEMA,
    cargo: 'Analista Ambiental: Engenheiro Agrônomo', sigla: 'SEMA-MA Agrônomo', vagas: '9',
    escolaridade: 'Graduação em Engenharia Agronômica, com registro no órgão competente',
    especificas: [
      GESTAO,
      'agronomia|Solos, Agroecologia, Pecuária e Dejetos|6|2|agr-solo agr-eco agr-ani agr-mip',
      'saneamento-ambiental|Água, Efluentes e Áreas Contaminadas|6|2|san-qual san-trat pol-solo pol-prev',
      'dir-ambiental|Áreas Protegidas, Recursos Hídricos e Conflitos Territoriais|5|2|amb-flor amb-agua amb-povos',
      'biodiversidade|Conservação, Vegetação e Restauração|3|2|bio-pop bio-veg amb-rest',
      'geociencias|Geoprocessamento e Uso da Terra|2|2|geoc-geod gis-mde',
    ],
  },
  {
    ...ANALISTA, id: 'ma-sema-ambiental', prefixo: 'ma-sema-amb', destaque: true, observacao: LEIS_SEMA,
    cargo: 'Analista Ambiental: Engenheiro Ambiental', sigla: 'SEMA-MA Eng. Ambiental', vagas: '8',
    escolaridade: 'Graduação em Engenharia Ambiental, com registro no órgão competente',
    especificas: [
      GESTAO,
      'saneamento-ambiental|Água, Efluentes, Resíduos, Ar e Solo|14|2|san-qual san-trat san-resid hid-vazao hid-sub pol-ar pol-solo pol-prev',
      'biodiversidade|Ecologia e Limnologia|3|2|bio-pop bio-limno amb-rest',
      'dir-ambiental|Resíduos Sólidos e Recursos Hídricos|3|2|amb-resid amb-agua',
      'geociencias|Hidrologia e Bacias Hidrográficas|2|2|geoc-hidro',
    ],
  },
  {
    ...ANALISTA, id: 'ma-sema-civil', prefixo: 'ma-sema-civ', observacao: LEIS_SEMA,
    cargo: 'Analista Ambiental: Engenheiro Civil', sigla: 'SEMA-MA Eng. Civil', vagas: '5',
    escolaridade: 'Graduação em Engenharia Civil, com registro no órgão competente',
    especificas: [
      GESTAO,
      'engenharia|Projetos, Materiais, Estruturas, Instalações e Gestão de Obras|15|2|eng-plan eng-orc eng-med civ-gest civ-mat civ-estr civ-inst civ-topo',
      'geociencias|Mecânica dos Solos e Geoprocessamento|3|2|geol-mec geoc-geod',
      'saneamento-ambiental|Hidráulica, Saneamento e Drenagem|3|2|san-trat san-resid hid-vazao',
      'licitacoes|Lei de Licitações|1|2|adm-lic',
    ],
  },
  {
    ...ANALISTA, id: 'ma-sema-pesca', prefixo: 'ma-sema-pes', observacao: LEIS_SEMA,
    cargo: 'Analista Ambiental: Engenheiro de Pesca', sigla: 'SEMA-MA Eng. de Pesca', vagas: '4',
    escolaridade: 'Graduação em Engenharia de Pesca, com registro no órgão competente',
    especificas: [
      GESTAO,
      'mar-pesca|Aquicultura, Pesca e Ambientes Costeiros|13|2|pes-aqui pes-lei oce-ger oce-cost',
      'biodiversidade|Ecologia Aquática, Limnologia e Espécies|3|2|bio-limno bio-pop',
      'dir-ambiental|Unidades de Conservação, Recursos Hídricos e Povos da Pesca|4|2|amb-flor amb-agua amb-povos amb-comp',
      'saneamento-ambiental|Qualidade da Água|1|2|san-qual',
      'geociencias|Geoprocessamento Aplicado à Pesca|1|2|geoc-geod',
    ],
  },
  {
    ...ANALISTA, id: 'ma-sema-florestal', prefixo: 'ma-sema-flo', observacao: LEIS_SEMA,
    cargo: 'Analista Ambiental: Engenheiro Florestal', sigla: 'SEMA-MA Eng. Florestal', vagas: '14',
    escolaridade: 'Graduação em Engenharia Florestal, com registro no órgão competente',
    especificas: [
      GESTAO,
      'biodiversidade|Ecologia, Silvicultura, Inventário e Restauração|9|2|bio-pop bio-veg flo-silv amb-rest',
      'dir-ambiental|Código Florestal, Unidades de Conservação e Fogo|5|2|amb-flor amb-fogo',
      'saneamento-ambiental|Emissões, Prevenção da Poluição e Áreas Contaminadas|4|2|pol-ar pol-prev pol-solo',
      'geociencias|Geoprocessamento e Monitoramento Florestal|3|2|geoc-geod gis-img gis-mde',
      'economia|Serviços Ambientais e REDD+|1|2|eco-amb',
    ],
  },
  {
    ...ANALISTA, id: 'ma-sema-geografo', prefixo: 'ma-sema-geo', observacao: LEIS_SEMA,
    cargo: 'Analista Ambiental: Geógrafo', sigla: 'SEMA-MA Geógrafo', vagas: '5',
    escolaridade: 'Graduação em Geografia, com registro no órgão competente',
    especificas: [
      GESTAO,
      'geociencias|SIG, Sensoriamento Remoto, Relevo, Solos e Ecologia|12|2|geoc-geod geoc-sens gis-img gis-mde geoc-hidro geoc-solo geoc-geom geoc-eco',
      'dir-ambiental|Zoneamento, Planejamento Territorial, Água e Povos Tradicionais|5|2|amb-zee amb-povos amb-agua',
      'saneamento-ambiental|Qualidade da Água e Prevenção da Poluição|2|2|san-qual pol-prev',
      'biodiversidade|Recuperação de Áreas Degradadas|1|2|amb-rest',
      'sociologia|Noções de Sociologia e Antropologia|1|2|soc-cult soc-desig',
      'economia|Noções de Economia Ambiental|1|2|eco-amb',
    ],
  },
  {
    ...ANALISTA, id: 'ma-sema-geologo', prefixo: 'ma-sema-gel', observacao: LEIS_SEMA,
    cargo: 'Analista Ambiental: Geólogo', sigla: 'SEMA-MA Geólogo', vagas: '5',
    escolaridade: 'Graduação em Geologia, com registro no órgão competente',
    especificas: [
      GESTAO,
      'geociencias|Geologia, Riscos, Geotecnia e Cartografia|17|2|geol-min geol-ma geol-risco geol-inv geol-mec geoc-geom geoc-solo geoc-geod',
      'saneamento-ambiental|Hidrogeologia e Áreas Contaminadas|4|2|hid-sub pol-solo pol-prev',
      'biodiversidade|Plano de Recuperação de Áreas Degradadas|1|2|amb-rest',
    ],
  },
  {
    ...ANALISTA, id: 'ma-sema-geoprocessamento', prefixo: 'ma-sema-gis', destaque: true, observacao: LEIS_SEMA,
    cargo: 'Analista Ambiental: Geoprocessamento', sigla: 'SEMA-MA Geoprocessamento', vagas: '4',
    escolaridade: 'Graduação em Geografia, com pós-graduação em Tecnologia de Geoprocessamento e registro no órgão competente',
    especificas: [
      GESTAO,
      'geociencias|Cartografia, SIG, Imagens, Bancos Espaciais e Território|17|2|geoc-geod geoc-sens gis-img gis-bd gis-mde gis-gnss',
      'dir-ambiental|Legislação Ambiental, Zoneamento e Queimadas|4|2|ambiental amb-flor amb-zee amb-fogo',
      'biodiversidade|Cadastro Ambiental Rural e Regularização|1|2|amb-rest',
    ],
  },
  {
    ...ANALISTA, id: 'ma-sema-hidrologo', prefixo: 'ma-sema-hid', observacao: LEIS_SEMA,
    cargo: 'Analista Ambiental: Hidrólogo', sigla: 'SEMA-MA Hidrólogo', vagas: '1',
    escolaridade: 'Graduação em Ciências Aquáticas ou Oceanografia, com pós-graduação em Hidrologia e registro no órgão competente',
    especificas: [
      GESTAO,
      'saneamento-ambiental|Hidrometria, Águas Subterrâneas, Qualidade e Drenagem|12|2|hid-vazao hid-sub san-qual san-trat san-resid pol-prev',
      'geociencias|Hidrologia, Bacias e Geotecnologias|6|2|geoc-hidro gis-mde geoc-geod',
      'dir-ambiental|Política Nacional de Recursos Hídricos|3|2|amb-agua',
      'biodiversidade|Limnologia|1|2|bio-limno',
    ],
  },
  {
    ...ANALISTA, id: 'ma-sema-oceanografo', prefixo: 'ma-sema-oce', observacao: LEIS_SEMA,
    cargo: 'Analista Ambiental: Oceanógrafo', sigla: 'SEMA-MA Oceanógrafo', vagas: '3',
    escolaridade: 'Graduação em Oceanografia ou Ciências Aquáticas, com registro no órgão competente',
    especificas: [
      GESTAO,
      'mar-pesca|Oceanografia, Ecossistemas e Gestão Costeira|13|2|oce-ger oce-cost pes-lei',
      'dir-ambiental|Zona Costeira e Unidades de Conservação|3|2|amb-comp amb-flor',
      'biodiversidade|Comunidades Aquáticas e Contaminantes|2|2|bio-limno bio-ecotox',
      'saneamento-ambiental|Qualidade da Água|2|2|san-qual',
      'geociencias|Cartografia, SIG e Sensoriamento Remoto|2|2|geoc-geod geoc-sens',
    ],
  },
  {
    ...ANALISTA, id: 'ma-sema-pedagogo', prefixo: 'ma-sema-ped', observacao: LEIS_SEMA,
    cargo: 'Analista Ambiental: Pedagogo', sigla: 'SEMA-MA Pedagogo', vagas: '1',
    escolaridade: 'Graduação em Pedagogia, com registro no órgão competente',
    especificas: [
      GESTAO,
      'educacao|Fundamentos, Planejamento, Modalidades e Educação Corporativa|16|2|edu-fund edu-did edu-ppp edu-ldb edu-eja edu-incl edu-dua edu-rede edu-corp',
      'socioeducativo|Políticas para a Infância e Atendimento Socioeducativo|3|2|soc-prot soc-exec',
      'dir-ambiental|Política Nacional de Educação Ambiental|3|2|amb-comp',
    ],
  },
  {
    ...ANALISTA, id: 'ma-sema-quimico', prefixo: 'ma-sema-qui', observacao: LEIS_SEMA,
    cargo: 'Analista Ambiental: Químico', sigla: 'SEMA-MA Químico', vagas: '2',
    escolaridade: 'Graduação em Química ou Química Industrial, com registro no órgão competente',
    especificas: [
      GESTAO,
      'quimica-ambiental|Química Analítica, Instrumental e Ambiental|11|2|qui-anal qui-instr qui-amb lab-qual',
      'quimica-militar|Química Geral, Inorgânica e Orgânica|7|2|qui-atom qui-comb qui-perig qui-org qui-geom qui-sol qui-reac',
      'saneamento-ambiental|Padrões de Água, Ar e Solo e Tratamento de Efluentes|4|2|san-qual san-trat pol-ar pol-solo',
    ],
  },
  {
    ...ANALISTA, id: 'ma-sema-meteorologista', prefixo: 'ma-sema-met', observacao: LEIS_SEMA,
    cargo: 'Analista Ambiental: Meteorologista', sigla: 'SEMA-MA Meteorologista', vagas: '2',
    escolaridade: 'Graduação em Meteorologia, com registro no órgão competente',
    especificas: [
      GESTAO,
      'meteorologia|Meteorologia, Climatologia e Previsão do Tempo|14|2|met-atm met-clima met-prev',
      'saneamento-ambiental|Hidrometeorologia, Qualidade do Ar e Mudança do Clima|4|2|hid-vazao pol-ar pol-prev',
      'estatistica-pf|Estatística e Análise de Dados|2|2|estat est-prob est-amos est-serie',
      'aph-incendio|Gestão de Riscos e Defesa Civil|1|2|cbm-defciv',
      'geociencias|Sensoriamento Remoto e SIG|1|2|geoc-sens geoc-geod',
    ],
  },
  {
    ...SEMA, id: 'ma-sema-tecnico', prefixo: 'ma-sema-tec', nivel: 'médio', destaque: true, remuneracao: 'R$ 3.160,70 (40 horas)', observacao: LEIS_SEMA,
    cargo: 'Técnico Ambiental', sigla: 'SEMA-MA Técnico', vagas: '35',
    escolaridade: 'Nível médio profissionalizante em Contabilidade, Química, Saneamento, Agrimensura e Agropecuária ou Laboratório',
    especificas: [
      GESTAO,
      'saneamento-ambiental|Água, Saneamento, Resíduos e Poluição|11|2|san-qual san-trat san-resid pol-ar pol-prev',
      'biodiversidade|Ecologia e Conservação|4|2|bio-pop bio-ecol',
      'geociencias|Hidrologia e Georreferenciamento Básico|3|2|geoc-hidro geoc-geod',
      'quimica-ambiental|Coleta e Conservação de Amostras|2|2|lab-qual',
      'dir-ambiental|Política Nacional de Resíduos Sólidos|2|2|amb-resid',
    ],
  },
  {
    ...FASE, id: 'ma-fase-administracao', prefixo: 'ma-fase-adm',
    cargo: 'Especialista Socioeducativo: Administração', sigla: 'FASE-MA Administração', vagas: '2',
    escolaridade: `Graduação em Administração, ${REGISTRO}`,
    especificas: [
      SOCIO,
      'administracao-geral|Administração, Estratégia, Processos e Projetos|8|2|ges-teo admg adm-mod ges-estr ges-matr adm-bpm ges-proj adm-inov arq-gestao',
      'gestao-pessoas|Gestão de Pessoas, Cultura e Comunicação|6|2|admg-pes rh-sel rh-comp org-cult org-eq org-com',
      'dir-administrativo|Licitações, Contratos, Materiais e Logística|5|2|adm-lic lic-fisc ges-mat ges-log',
      'dir-tributario|Orçamento Público e Responsabilidade Fiscal|3|2|fin-orc fin-4320 fin-lrf',
    ],
  },
  {
    ...FASE, id: 'ma-fase-agronomia', prefixo: 'ma-fase-agr',
    cargo: 'Especialista Socioeducativo: Agronomia', sigla: 'FASE-MA Agronomia', vagas: '1',
    escolaridade: `Graduação em Agronomia, ${REGISTRO}`,
    especificas: [
      SOCIO,
      'agronomia|Agroecologia, Hortas, Criações e Extensão Rural|15|2|agr-eco agr-solo agr-veg agr-mip agr-ani agr-ext',
      'biodiversidade|Áreas Degradadas, Viveiros e Áreas Verdes|2|2|amb-rest flo-silv',
      'educacao|Profissionalização e Aprendizagem|3|2|edu-medida',
      'seguranca-trabalho|Segurança no Trabalho Agrícola|1|2|sst-cipa',
      'saneamento-ambiental|Prevenção da Poluição|1|2|pol-prev',
    ],
  },
  {
    ...FASE, id: 'ma-fase-contabilidade', prefixo: 'ma-fase-con',
    cargo: 'Especialista Socioeducativo: Contabilidade', sigla: 'FASE-MA Contabilidade', vagas: '2',
    escolaridade: `Graduação em Ciências Contábeis, ${REGISTRO}`,
    especificas: [
      SOCIO,
      'auditoria|Auditoria Governamental e Controle Interno|7|2|aud-fund aud-gov aud-plan aud-tec aud-ach aud-risc aud-conf aud-ci',
      'dir-tributario|Administração Financeira, Orçamentária e Finanças Públicas|6|2|fin-orc fin-4320 fin-lrf fin-tec fin-div fin-eco',
      'contabilidade-publica|Contabilidade Aplicada ao Setor Público|5|2|cont-pub cont-nbc cont-dcasp',
      'contabilidade-pf|Contabilidade Geral|4|2|cont-eq cont-fatos cont-escr cont-bp cont-dfc',
    ],
  },
  {
    ...FASE, id: 'ma-fase-direito', prefixo: 'ma-fase-dir', destaque: true,
    cargo: 'Especialista Socioeducativo: Direito', sigla: 'FASE-MA Direito', vagas: '15', escolaridade: 'Graduação em Direito',
    observacao:
      'O programa também cobra a Constituição do Maranhão, o processo administrativo e o regime jurídico dos servidores do estado, a Lei estadual nº 12.900/2026, normas internas da FASE e resoluções do Conanda. O app não traz o texto desses documentos. Leia cada um na fonte oficial antes da prova.',
    especificas: [
      SOCIO,
      'constitucional|Direito Constitucional|4|2|const-teoria const-cc const-princ const-5 const-nac const-org const-adm const-pod const-ordsoc',
      'dir-administrativo|Direito Administrativo|6|2|adm-org adm-pod adm-atos adm-ag adm-resp adm-proc adm-improb adm-lic ctrl-tc',
      'dir-civil|Direito Civil|3|2|civ-pes civ-neg civ-coisa civ-obr',
      'processo-civil|Direito Processual Civil e Fazenda Pública em Juízo|6|2|cpc-tut cpc-conh cpc-rec cpc-faz',
      'legislacao-especial|ECA, Tortura, Abuso de Autoridade e Juizados|3|2|leg-eca leg-tortura leg-abuso leg-jecrim',
    ],
  },
  {
    ...FASE, id: 'ma-fase-economia', prefixo: 'ma-fase-eco',
    cargo: 'Especialista Socioeducativo: Economia', sigla: 'FASE-MA Economia', vagas: '1',
    escolaridade: `Graduação em Ciências Econômicas, ${REGISTRO}`,
    especificas: [
      SOCIO,
      'economia|Microeconomia, Macroeconomia e Avaliação de Projetos|13|2|eco-dem eco-prod eco-merc eco-contas eco-renda eco-moeda eco-econ eco-proj eco-trab',
      'estatistica-pf|Elementos de Estatística e Econometria|5|2|estat est-prob est-var est-teste est-amos est-anova est-serie est-gini',
      'dir-tributario|Orçamento e Finanças Públicas|4|2|fin-orc fin-4320 fin-lrf fin-eco',
    ],
  },
  {
    ...FASE, id: 'ma-fase-educacao-fisica', prefixo: 'ma-fase-edf',
    cargo: 'Especialista Socioeducativo: Educação Física', sigla: 'FASE-MA Educação Física', vagas: '2',
    escolaridade: `Graduação em Educação Física, ${REGISTRO}`,
    especificas: [
      SOCIO,
      'educacao-fisica|Práticas Corporais, Esporte, Saúde e Socioeducação|18|2|ef-abord ef-esp ef-prat ef-saude ef-motor ef-socio',
      'educacao|Planejamento, Avaliação e Trabalho na Medida Socioeducativa|4|2|edu-did edu-medida',
    ],
  },
  {
    ...FASE, id: 'ma-fase-enfermagem', prefixo: 'ma-fase-enf', destaque: true,
    cargo: 'Especialista Socioeducativo: Enfermagem', sigla: 'FASE-MA Enfermagem', vagas: '15',
    escolaridade: `Graduação em Enfermagem, ${REGISTRO}`,
    especificas: [
      SOCIO,
      'enfermagem-clinica|Processo de Enfermagem, Procedimentos, Urgência e Saúde Mental|16|2|enf-proc enf-sv enf-calc enf-biosseg enf-pni enf-urg enf-adol enf-ciclos far-farmaco',
      'enfermagem-sus|Legislação Profissional, SUS e Vigilância|6|2|enf-lei enf-sus enf-aps',
    ],
  },
  {
    ...FASE, id: 'ma-fase-farmacia', prefixo: 'ma-fase-far',
    cargo: 'Especialista Socioeducativo: Farmácia', sigla: 'FASE-MA Farmácia', vagas: '2',
    escolaridade: `Graduação em Farmácia, ${REGISTRO}`,
    especificas: [
      SOCIO,
      'farmacia|Assistência Farmacêutica, Farmacologia e Legislação|19|2|far-ciclo far-farmaco far-lei far-clin',
      'enfermagem-sus|Sistema Único de Saúde e Vigilância|3|2|enf-sus enf-aps',
    ],
  },
  {
    ...FASE, id: 'ma-fase-nutricao', prefixo: 'ma-fase-nut',
    cargo: 'Especialista Socioeducativo: Nutrição', sigla: 'FASE-MA Nutrição', vagas: '3',
    escolaridade: `Graduação em Nutrição, ${REGISTRO}`,
    especificas: [
      SOCIO,
      'nutricao|Nutrição do Adolescente, Alimentação Coletiva e Segurança dos Alimentos|20|2|nut-fund nut-aval nut-uan nut-san',
      'enfermagem-sus|Sistema Único de Saúde e Promoção da Saúde|2|2|enf-sus enf-aps',
    ],
  },
  {
    ...FASE, id: 'ma-fase-pedagogia', prefixo: 'ma-fase-ped', destaque: true,
    cargo: 'Especialista Socioeducativo: Pedagogia', sigla: 'FASE-MA Pedagogia', vagas: '14', escolaridade: 'Graduação em Pedagogia',
    especificas: [
      SOCIO,
      'educacao|Fundamentos, Currículo, Modalidades e Escolarização na Medida|20|2|edu-fund edu-ppp edu-did edu-ldb edu-eja edu-medida edu-incl edu-etnico edu-dua edu-rede',
      'dir-ambiental|Política Nacional de Educação Ambiental|2|2|amb-comp',
    ],
  },
  {
    ...FASE, id: 'ma-fase-psicologia', prefixo: 'ma-fase-psi', destaque: true,
    cargo: 'Especialista Socioeducativo: Psicologia', sigla: 'FASE-MA Psicologia', vagas: '21',
    escolaridade: `Graduação em Psicologia, ${REGISTRO}`,
    especificas: [
      SOCIO,
      'psicologia|Avaliação, Desenvolvimento, Psicopatologia e Socioeducação|20|2|psi-aval psi-etica psi-teo psi-patol psi-crise psi-socio',
      'gestao-pessoas|Gestão de Pessoas nas Organizações|2|2|admg-pes org-eq',
    ],
  },
  {
    ...FASE, id: 'ma-fase-servico-social', prefixo: 'ma-fase-sso', destaque: true,
    cargo: 'Especialista Socioeducativo: Serviço Social', sigla: 'FASE-MA Serviço Social', vagas: '21',
    escolaridade: `Graduação em Serviço Social, ${REGISTRO}`,
    especificas: [
      SOCIO,
      'servico-social|Fundamentos, Instrumentos, Seguridade e Campo Sociojurídico|17|2|ss-8662 ss-etico ss-instr ss-segur ss-jur',
      'direitos-humanos|Direitos Humanos e Prevenção da Tortura|5|2|dh-teoria dh-trat leg-tortura',
    ],
  },
  {
    ...FASE, id: 'ma-fase-terapia-ocupacional', prefixo: 'ma-fase-toc',
    cargo: 'Especialista Socioeducativo: Terapia Ocupacional', sigla: 'FASE-MA Terapia Ocupacional', vagas: '1',
    escolaridade: `Graduação em Terapia Ocupacional, ${REGISTRO}`,
    especificas: [
      SOCIO,
      'terapia-ocupacional|Ocupação, Contexto Social, Oficinas e Saúde Mental|19|2|toc-fund toc-soc toc-sm',
      'psicologia|Desenvolvimento, Uso de Drogas e Rede Psicossocial|3|2|psi-teo psi-patol psi-crise',
    ],
  },
  {
    ...TECNICO, id: 'ma-sead-agrimensura', prefixo: 'ma-sead-agm',
    cargo: 'Assistente Técnico: Agrimensura', sigla: 'SEAD-MA Agrimensura', vagas: '8',
    especificas: [
      'geociencias|Cartografia, GNSS, Geoprocessamento e Regularização Fundiária|21|2|geoc-geod gis-gnss agrim-reg gis-bd gis-mde geoc-sens',
      'engenharia|Topografia: Levantamentos e Cálculos|6|2|civ-topo',
      'dir-civil|Noções de Direito de Propriedade|3|2|civ-coisa',
    ],
  },
  {
    ...TECNICO, id: 'ma-sead-agropecuaria', prefixo: 'ma-sead-agp',
    cargo: 'Assistente Técnico: Agropecuária', sigla: 'SEAD-MA Agropecuária', vagas: '7',
    especificas: [
      'agronomia|Solos, Lavouras, Criações, Extensão Rural e Agroecologia|26|2|agr-solo agr-veg agr-mip agr-ani agr-ext agr-eco',
      'defesa-agropecuaria|Manejo Sanitário e Prevenção de Doenças|4|2|dsa-aft dsa-raiva dsa-aves',
    ],
  },
  {
    ...TECNICO, id: 'ma-sead-enfermagem-trabalho', prefixo: 'ma-sead-ent', destaque: true,
    cargo: 'Assistente Técnico em Saúde: Enfermagem do Trabalho', sigla: 'SEAD-MA Enf. do Trabalho', vagas: '10',
    escolaridade: 'Nível médio com curso técnico em Enfermagem, especialização em Enfermagem do Trabalho e registro profissional',
    especificas: [
      'enfermagem-clinica|Técnicas, Imunização, Urgência e Saúde do Trabalhador|15|2|enf-sv enf-calc enf-biosseg enf-pni enf-urg enf-ciclos enf-trab enf-proc',
      'enfermagem-sus|Ética, Legislação e SUS|6|2|enf-lei enf-sus enf-aps',
      'seguranca-trabalho|Higiene, Ergonomia, Riscos e Acidentes|9|2|sst-gro sst-cipa sst-hig sst-ergo sst-acid',
    ],
  },
  {
    ...TECNICO, id: 'ma-sead-edificacoes', prefixo: 'ma-sead-edi',
    cargo: 'Assistente Técnico: Edificações', sigla: 'SEAD-MA Edificações', vagas: '1',
    especificas: [
      'engenharia|Projeto, Materiais, Execução e Manutenção de Obras|18|2|civ-mat civ-estr civ-inst civ-topo civ-gest civ-manut eng-plan',
      'geociencias|Mecânica dos Solos, Sondagens e Geoprocessamento|4|2|geol-mec geol-inv geoc-geod',
      'seguranca-trabalho|Normas Regulamentadoras|8|2|sst-gro sst-cipa sst-hig sst-ergo sst-crit',
    ],
  },
  {
    ...TECNICO, id: 'ma-sead-informatica', prefixo: 'ma-sead-inf', destaque: true,
    cargo: 'Assistente Técnico: Informática', sigla: 'SEAD-MA Informática', vagas: '10',
    observacao: 'Neste cargo, o edital dispensa a matéria Noções de Informática dos conhecimentos gerais.',
    gerais: [
      `portugues|Língua Portuguesa|8|1|${PORT}`,
      'raciocinio-logico|Matemática e Raciocínio Lógico|6|1|rlm-assoc rlm-mat mat-basica estat',
      `geohistoria-imperatriz|Geografia e História do Maranhão|6|1|${MARANHAO}`,
    ],
    especificas: [
      'informatica|Sistemas Operacionais, Aplicativos, Hardware e Suporte|16|2|inf-so inf-perm inf-hw inf-off inf-plan inf-net inf-seg sup-atend sup-rede',
      'ti-avancada-pf|Redes, Segurança, Banco de Dados e Nuvem|14|2|ti-redes tic-seg ti-cripto tic-infra ti-sql tic-contr',
    ],
  },
  {
    ...TECNICO, id: 'ma-sead-seguranca-trabalho', prefixo: 'ma-sead-sst', destaque: true,
    cargo: 'Assistente Técnico: Segurança do Trabalho', sigla: 'SEAD-MA Segurança do Trabalho', vagas: '12',
    especificas: [
      'seguranca-trabalho|Normas Regulamentadoras, Higiene, Ergonomia e Acidentes|20|2|sst-gro sst-cipa sst-hig sst-ergo sst-crit sst-acid',
      'enfermagem-clinica|Primeiros Socorros e Doenças Ocupacionais|4|2|enf-urg enf-trab enf-biosseg',
      'aph-incendio|Prevenção e Combate a Incêndio|2|2|cbm-fogo',
      'gestao-pessoas|Legislação Trabalhista|1|2|rh-clt',
      'gestao-ambiental|Gestão Ambiental e Estudos de Impacto|2|2|ges-aia ges-amb',
      'auditoria|Gestão de Riscos (ISO 31000)|1|2|aud-ci',
    ],
  },
  {
    ...TECNICO, id: 'ma-sead-contabilidade', prefixo: 'ma-sead-con', destaque: true,
    cargo: 'Assistente Técnico: Contabilidade', sigla: 'SEAD-MA Contabilidade', vagas: '13',
    especificas: [
      'contabilidade-pf|Contabilidade Geral|11|2|cont-eq cont-fatos cont-escr cont-bp cont-dfc',
      'contabilidade-publica|Contabilidade Aplicada ao Setor Público|9|2|cont-pub cont-nbc cont-dcasp',
      'dir-tributario|Orçamento Público e Administração Financeira|10|2|fin-orc fin-4320 fin-lrf fin-sis fin-tec fin-div',
    ],
  },
];
