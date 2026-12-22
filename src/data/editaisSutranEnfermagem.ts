import { Concurso } from '../types';

export const EDITAIS_SUTRAN_ENFERMAGEM_DATA: Concurso[] = [
  // ==========================================================
  // 14. DETRAN / SUTRAN — AGENTE E FISCAL DE TRÂNSITO
  // ==========================================================
  {
    id: 'detran-sutran',
    nome: 'DETRAN / SUTRAN — Agente e Fiscal de Trânsito',
    sigla: 'DETRAN/SUTRAN',
    orgao: 'Departamento Estadual de Trânsito (DETRAN-MA) & Superintendência de Trânsito (SUTRAN)',
    cargo: 'Agente e Fiscal de Trânsito',
    banca: 'FSADU - Fundação Sousândrade',
    bancaId: 'fsadu',
    linkEdital: 'https://www.detran.ma.gov.br',
    linkPaginaOficial: 'https://www.detran.ma.gov.br',
    escolaridade: 'Ensino Médio Completo + CNH categoria B (ou AB conforme edital)',
    formatoProva: 'Múltipla Escolha (A, B, C, D, E)',
    regrasPontuacao: {
      totalQuestoes: 60,
      pontuacaoMaxima: 60,
      temPenalizacaoErro: false,
      fatorPenalizacao: 0,
      notaMinimaAprovacao: 30,
      temDiscursiva: true,
      pesoDiscursiva: 20,
    },
    resumoBanca:
      'A banca avalia domínio literal do Código de Trânsito Brasileiro (Lei nº 9.503/97 e alterações 14.071/20, 14.229/21, 14.599/23), das Resoluções CONTRAN (918/22, 973/22, 985/22 MBFT, 996/23 e 1.031/26), competências entre DETRAN (Art. 22) e órgão municipal/SUTRAN (Art. 24), engenharia/sinalização viária, direção defensiva, primeiros socorros e redação técnica.',
    legislacaoPrincipal: [
      'Código de Trânsito Brasileiro — Lei nº 9.503/1997 (atualizado pelas Leis 14.071/20, 14.229/21 e 14.599/23)',
      'Resolução CONTRAN nº 985/2022 (Manual Brasileiro de Fiscalização de Trânsito — MBFT)',
      'Resolução CONTRAN nº 918/2022 (Processo Administrativo de Trânsito, AIT, Notificações e Penalidades)',
      'Resolução CONTRAN nº 973/2022 (Sinalização Vertical, Horizontal, Semafórica e Obras)',
      'Resolução CONTRAN nº 996/2023 (Ciclomotores, Bicicletas Elétricas e Equipamentos de Mobilidade Individual)',
      'Constituição Federal de 1988 (Arts. 5º, 37 e 144 §10 — Segurança Viária)',
    ],
    disciplinas: [
      {
        id: 'ctb-sutran-detran',
        nome: 'Código de Trânsito Brasileiro (CTB) & Competências SNT',
        peso: 2.0,
        questoesQtd: 18,
        topicos: [
          {
            id: 'snt-competencias-detran-sutran',
            nome: '1. Sistema Nacional de Trânsito: Art. 22 (DETRAN) vs Art. 24 (SUTRAN/Município)',
            subitens: [
              'Estrutura do SNT (CONTRAN, SENATRAN, CETRAN, CONTRANDIFE, JARI, PRF, PM, DETRAN e órgãos municipais)',
              'Competências privativas do DETRAN (registro, licenciamento, CNH, vistoria e formação de condutores)',
              'Competências do órgão executivo municipal / SUTRAN (circulação, estacionamento, parada e engenharia urbana)',
              'Integração ao SNT, fiscalização concorrente e competência sobre infrações (Lei nº 14.599/2023)',
            ],
            teoriaModuloId: 'sutran-detran-engenharia-fiscalizacao',
            teoriaTopicoId: 'sutran-competencias-art22-art24',
            questoesDisciplinaId: 'ctb-especifica',
          },
          {
            id: 'infracoes-penalidades-medidas',
            nome: '2. Infrações, Penalidades (Art. 256) vs Medidas Administrativas (Art. 269)',
            subitens: [
              'Natureza das infrações (Leve 3, Média 4, Grave 5, Gravíssima 7 pontos) e fatores multiplicadores',
              'Penalidades (advertência por escrito, multa, suspensão, cassação, frequência obrigatória em curso)',
              'Medidas administrativas (retenção, remoção, recolhimento de CNH/CRLV, transbordo, etilômetro)',
              'Prazos de defesa prévia, notificação de autuação (30 dias) e recursos JARI/CETRAN',
            ],
            teoriaModuloId: 'ctb-legislacao-transito',
            teoriaTopicoId: 'ctb-penalidades-medidas-adm',
            questoesDisciplinaId: 'ctb-especifica',
          },
          {
            id: 'crimes-transito-ctb',
            nome: '3. Crimes de Trânsito (Arts. 291 a 312-B do CTB)',
            subitens: [
              'Homicídio culposo e lesão corporal culposa na direção de veículo automotor e causas de aumento',
              'Embriaguez ao volante (Art. 306): crime de perigo abstrato e meios de prova',
              'Racha/disputa (Art. 308), omissão de socorro (Art. 304), fuga do local (Art. 305) e inovação artificiosa (Art. 312)',
            ],
            teoriaModuloId: 'sutran-detran-engenharia-fiscalizacao',
            teoriaTopicoId: 'sutran-direcao-crimes-transito',
            questoesDisciplinaId: 'ctb-especifica',
          },
        ],
      },
      {
        id: 'contran-mbft-engenharia',
        nome: 'Resoluções CONTRAN, MBFT & Engenharia/Sinalização Viária',
        peso: 2.0,
        questoesQtd: 14,
        topicos: [
          {
            id: 'mbft-sinalizacao-973-985',
            nome: '1. Manual Brasileiro de Fiscalização (Res. 985/22) & Sinalização Viária (Res. 973/22)',
            subitens: [
              'Requisitos obrigatórios do Auto de Infração de Trânsito (AIT) e abordagem/constatação',
              'Sinalização vertical (regulamentação, advertência, indicação), horizontal e semafórica',
              'Ordem de prevalência da sinalização (Art. 89 CTB): ordens do agente > semáforo > placas > normas gerais',
            ],
            teoriaModuloId: 'sutran-detran-engenharia-fiscalizacao',
            teoriaTopicoId: 'sutran-sinalizacao-mbft-985',
            questoesDisciplinaId: 'contran-mbft',
          },
          {
            id: 'direcao-defensiva-socorros',
            nome: '2. Direção Defensiva, Primeiros Socorros no Trânsito & Mobilidade (Res. 996/23)',
            subitens: [
              'Elementos da direção defensiva (conhecimento, atenção, previsão, decisão, habilidade) e condições adversas',
              'Primeiros socorros iniciais no local do sinistro: sinalização da via, acionamento 192/193 e proteção cervical',
              'Regras da Resolução CONTRAN nº 996/2023 para ciclomotores, bicicletas elétricas e autopropelidos',
            ],
            teoriaModuloId: 'sutran-detran-engenharia-fiscalizacao',
            teoriaTopicoId: 'sutran-direcao-crimes-transito',
            questoesDisciplinaId: 'contran-mbft',
          },
        ],
      },
      {
        id: 'portugues-sutran',
        nome: 'Língua Portuguesa (Padrão FSADU / Banca Técnica)',
        peso: 1.0,
        questoesQtd: 12,
        topicos: [
          {
            id: 'interpretacao-oes-sutran',
            nome: '1. Interpretação de Texto, Coesão, Semântica e Reescrita',
            subitens: [
              'Compreensão literal e inferencial de textos informativos e normativos',
              'Conectivos lógicos, coesão referencial/sequencial e equivalência semântica',
            ],
            teoriaModuloId: 'lingua-portuguesa-completa',
            teoriaTopicoId: 'interpretacao-reescrita-coesao',
            questoesDisciplinaId: 'portugues',
          },
          {
            id: 'gramatica-crase-sutran',
            nome: '2. Concordância, Regência, Crase, Pontuação & Colocação Pronominal',
            subitens: [
              'Emprego obrigatório, proibido e facultativo do acento grave indicativo de crase',
              'Concordância verbal/nominal, regência e emprego dos pronomes relativos',
            ],
            teoriaModuloId: 'lingua-portuguesa-completa',
            teoriaTopicoId: 'crase-regras-ouro',
            questoesDisciplinaId: 'portugues',
          },
        ],
      },
      {
        id: 'dir-const-adm-sutran',
        nome: 'Direito Constitucional, Administrativo & Segurança Viária',
        peso: 1.0,
        questoesQtd: 10,
        topicos: [
          {
            id: 'art144-p10-seguranca-viaria',
            nome: '1. Art. 5º, Art. 37 (LIMPE) & Art. 144 §10 (Segurança Viária)',
            subitens: [
              'Princípios constitucionais da Administração Pública e direitos fundamentais do cidadão',
              'Segurança viária constitucional (EC nº 82/2014 — educação, engenharia e fiscalização)',
            ],
            teoriaModuloId: 'direito-constitucional-seguranca',
            teoriaTopicoId: 'art-144-seguranca-publica',
            questoesDisciplinaId: 'constitucional',
          },
          {
            id: 'poder-policia-atos-sutran',
            nome: '2. Poder de Polícia de Trânsito, Atos Administrativos & Abuso de Autoridade',
            subitens: [
              'Atributos do poder de polícia (discricionariedade, autoexecutoriedade e coercibilidade)',
              'Requisitos, extinção (anulação vs revogação) e Lei nº 13.869/2019 (Abuso de Autoridade)',
            ],
            teoriaModuloId: 'direito-administrativo-completo',
            teoriaTopicoId: 'principios-atos-administrativos',
            questoesDisciplinaId: 'dir-administrativo',
          },
        ],
      },
      {
        id: 'rlm-info-geohist-sutran',
        nome: 'Raciocínio Lógico, Informática & Conhecimentos MA / Imperatriz',
        peso: 1.0,
        questoesQtd: 6,
        topicos: [
          {
            id: 'rlm-sutran-proposicoes',
            nome: '1. Lógica Proposicional, Porcentagem & Regra de Três',
            subitens: [
              'Tabelas-verdade, negação, equivalências e Leis de De Morgan',
              'Razão, proporção, regra de três simples/composta e interpretação de gráficos',
            ],
            teoriaModuloId: 'raciocinio-logico-matematico',
            teoriaTopicoId: 'negacao-equivalencia-de-morgan',
            questoesDisciplinaId: 'raciocinio-logico',
          },
          {
            id: 'geohist-itz-sutran',
            nome: '2. História, Geografia & Legislação de Imperatriz / Maranhão',
            subitens: [
              'História de Imperatriz (Frei Manoel Procópio, BR-010, ciclo da madeira/arroz e polo comercial)',
              'Malha viária regional (Belém-Brasília, Rio Tocantins, Região Tocantina) e Lei Orgânica Municipal',
            ],
            teoriaModuloId: 'historia-geo-imperatriz-ma',
            teoriaTopicoId: 'fundacao-imperatriz',
            questoesDisciplinaId: 'geohistoria-imperatriz',
          },
        ],
      },
    ],
  },

  // ==========================================================
  // 15. TÉCNICO DE ENFERMAGEM — PREFEITURA DE IMPERATRIZ (MA)
  // ==========================================================
  {
    id: 'tec-enfermagem-imperatriz',
    semTaf: true,
    modeloReferencia:
      'Não localizamos edital aberto para este cargo. As matérias, os números e a banca são um modelo do app, montado com o que os concursos municipais de enfermagem costumam cobrar.',
    nome: 'Técnico de Enfermagem — Prefeitura de Imperatriz',
    sigla: 'TÉC-ENF ITZ',
    orgao: 'Prefeitura Municipal de Imperatriz — Secretaria Municipal de Saúde (SEMUS-ITZ)',
    cargo: 'Técnico de Enfermagem (ESF / Urgência / Hospitalar)',
    banca: 'FSADU - Fundação Sousândrade',
    bancaId: 'fsadu',
    linkEdital: 'https://www.imperatriz.ma.gov.br',
    linkPaginaOficial: 'https://www.imperatriz.ma.gov.br/secretarias/saude',
    escolaridade: 'Ensino Médio Completo + Curso Técnico em Enfermagem + Registro ativo no COREN-MA',
    formatoProva: 'Múltipla Escolha (A, B, C, D, E)',
    regrasPontuacao: {
      totalQuestoes: 60,
      pontuacaoMaxima: 60,
      temPenalizacaoErro: false,
      fatorPenalizacao: 0,
      notaMinimaAprovacao: 30,
      temDiscursiva: true,
      pesoDiscursiva: 20,
    },
    resumoBanca:
      'Concurso municipal de saúde (padrão FSADU/Sousândrade) com foco objetivo em Políticas de Saúde/SUS (CF/88 Arts. 196–200, Leis 8.080/90 e 8.142/90), Ética e Lei do Exercício Profissional (7.498/86 e COFEN 564/2017), Biossegurança/NR-32, Imunização/PNI e Rede de Frio, Cálculo de Medicação e Gotejamento, Sinais Vitais/Curativos, Urgência/Emergência (APH/RCP), Língua Portuguesa e Conhecimentos de Imperatriz.',
    legislacaoPrincipal: [
      'Constituição Federal de 1988 (Arts. 196 a 200 — Seguridade e Saúde Pública)',
      'Lei nº 8.080/1990 (Lei Orgânica da Saúde — Princípios, Diretrizes e Competências do SUS)',
      'Lei nº 8.142/1990 (Participação da Comunidade, Conselhos, Conferências e Repasses)',
      'Lei nº 7.498/1986 e Decreto nº 94.406/1987 (Exercício Profissional de Enfermagem)',
      'Resolução COFEN nº 564/2017 (Código de Ética dos Profissionais de Enfermagem)',
      'Lei nº 14.434/2022 (Piso Salarial Nacional da Enfermagem) e NR-32 (Segurança em Saúde)',
    ],
    disciplinas: [
      {
        id: 'sus-legislacao-enf',
        nome: 'Legislação do SUS, Políticas de Saúde & Ética Profissional',
        peso: 2.0,
        questoesQtd: 16,
        topicos: [
          {
            id: 'sus-leis-8080-8142',
            nome: '1. Constituição (Arts. 196–200), Lei nº 8.080/90 & Lei nº 8.142/90',
            subitens: [
              'Saúde como direito de todos e dever do Estado; princípios doutrinários (universalidade, integralidade, equidade)',
              'Diretrizes organizativas (descentralização, regionalização, hierarquização, participação social e comando único)',
              'Conselhos de Saúde (paritários 50% usuários, permanentes e deliberativos) vs Conferências (a cada 4 anos)',
              'Atribuições comuns e específicas da União, Estados, DF e Municípios (SEMUS) no SUS',
            ],
            teoriaModuloId: 'enfermagem-sus-legislacao',
            teoriaTopicoId: 'enf-sus-8080-8142-cf',
            questoesDisciplinaId: 'enfermagem-sus',
          },
          {
            id: 'pnab-esf-vigilancia',
            nome: '2. Atenção Primária (PNAB/ESF), Redes de Atenção & Vigilância em Saúde',
            subitens: [
              'Composição mínima da Equipe de Saúde da Família (eSF) e territorialização/adscrição de clientela',
              'Vigilância epidemiológica, sanitária, ambiental e em saúde do trabalhador; notificação compulsória',
              'Sistemas de informação em saúde (SINAN, SIM, SINASC, SI-PNI, e-SUS APS)',
            ],
            teoriaModuloId: 'enfermagem-sus-legislacao',
            teoriaTopicoId: 'enf-pnab-esf-vigilancia',
            questoesDisciplinaId: 'enfermagem-sus',
          },
          {
            id: 'etica-cofen-7498',
            nome: '3. Lei nº 7.498/86 (Exercício Profissional) & Código de Ética (COFEN 564/2017)',
            subitens: [
              'Atribuições privativas do Enfermeiro vs competências do Técnico e do Auxiliar de Enfermagem',
              'Direitos, deveres, proibições, sigilo profissional e penalidades ético-disciplinares (advertência à cassação)',
              'Supervisão obrigatória pelo Enfermeiro e registro de anotação de enfermagem em prontuário',
            ],
            teoriaModuloId: 'enfermagem-sus-legislacao',
            teoriaTopicoId: 'enf-etica-cofen-7498',
            questoesDisciplinaId: 'enfermagem-sus',
          },
        ],
      },
      {
        id: 'conhecimentos-especificos-enf',
        nome: 'Fundamentos, Biossegurança, Imunização (PNI) & Rede de Frio',
        peso: 2.0,
        questoesQtd: 18,
        topicos: [
          {
            id: 'sinais-vitais-curativos',
            nome: '1. Sinais Vitais, Procedimentos Básicos, Curativos & Prevenção de Lesões',
            subitens: [
              'Parâmetros normais e terminologia: PA, FC, FR, Temperatura, SpO₂ e dor (bradicardia/taquipneia/febre)',
              'Técnicas de sondagem, oxigenoterapia, higienização, mudança de decúbito e escala de Braden',
              'Classificação de feridas, coberturas estéreis e cuidados com drenos e ostomias',
            ],
            teoriaModuloId: 'enfermagem-pratica-calculos-pni',
            teoriaTopicoId: 'enf-sinais-vitais-curativos',
            questoesDisciplinaId: 'enfermagem-clinica',
          },
          {
            id: 'biosseguranca-nr32-esterilizacao',
            nome: '2. Biossegurança, NR-32, Precauções-Padrão & CME/Esterilização',
            subitens: [
              '5 momentos da higienização das mãos (OMS), EPIs, descarte de perfurocortantes (Caixa Descarpack) e RSS',
              'Precauções por contato, gotículas e aerossóis (máscara cirúrgica vs N95/PFF2)',
              'Limpeza, desinfecção (baixo/médio/alto nível) e esterilização em autoclave (calor úmido sob pressão)',
            ],
            teoriaModuloId: 'enfermagem-pratica-calculos-pni',
            teoriaTopicoId: 'enf-biosseguranca-nr32-cme',
            questoesDisciplinaId: 'enfermagem-clinica',
          },
          {
            id: 'pni-vacinas-rede-frio',
            nome: '3. Programa Nacional de Imunizações (PNI), Calendário Vacinal & Rede de Frio',
            subitens: [
              'Faixa de conservação de vacinas na sala local (+2 °C a +8 °C) e controle diário de temperatura',
              'Vias de administração: ID (BCG), SC (Tríplice viral/Febre amarela), IM (Pentavalente/Hepatite B/dTpa) e VO',
              'Calendário básico da criança, adolescente, adulto, gestante e idoso; vacinas vivas atenuadas vs inativadas',
            ],
            teoriaModuloId: 'enfermagem-pratica-calculos-pni',
            teoriaTopicoId: 'enf-pni-calendario-rede-frio',
            questoesDisciplinaId: 'enfermagem-clinica',
          },
        ],
      },
      {
        id: 'medicacao-urgencia-enf',
        nome: 'Cálculo de Medicação, Urgência/Emergência & Saúde Coletiva',
        peso: 2.0,
        questoesQtd: 12,
        topicos: [
          {
            id: 'calculo-medicacao-gotejamento',
            nome: '1. Cálculo de Medicação, Regra de Três, Diluição & Gotejamento',
            subitens: [
              'Os 9/13 certos da administração segura de medicamentos e vias parenterais (angulação de agulha)',
              'Fórmulas de gotejamento: gotas/min = V ÷ (T × 3) e microgotas/min = V ÷ T (ou gotas × 3)',
              'Transformação de soro (SG/SF), insulina (UI) e rediluição/proporção por regra de três simples',
            ],
            teoriaModuloId: 'enfermagem-medicacao-urgencia',
            teoriaTopicoId: 'enf-calculo-medicacao-gotejamento',
            questoesDisciplinaId: 'enfermagem-clinica',
          },
          {
            id: 'urgencia-aph-rcp-enf',
            nome: '2. Urgência, Emergência, APH (XABCDE), RCP/DEA & Tipos de Choque',
            subitens: [
              'RCP adulto (100–120/min, 5–6 cm, 30:2) e pediátrico (15:2 com 2 socorristas); ritmos chocáveis',
              'Protocolo XABCDE, engasgo (Heimlich vs lactente), queimaduras (1º/2º/3º grau) e convulsão',
              'Classificação de risco (Protocolo de Manchester) e manejo inicial de choque hipovolêmico/anafilático',
            ],
            teoriaModuloId: 'enfermagem-medicacao-urgencia',
            teoriaTopicoId: 'enf-urgencia-emergencia-choque',
            questoesDisciplinaId: 'enfermagem-clinica',
          },
          {
            id: 'saude-mulher-crianca-idoso',
            nome: '3. Saúde da Mulher, Criança, Idoso, Hipertensão/Diabetes & Epidemiologia',
            subitens: [
              'Pré-natal de baixo risco, puerpério, aleitamento materno exclusivo até 6 meses e teste do pezinho',
              'Cuidados com HAS, Diabetes Mellitus (hipoglicemia vs hiperglicemia), tuberculose e hanseníase',
              'Saúde do idoso, prevenção de quedas e vigilância de arboviroses (dengue — hidratação e sinais de alarme)',
            ],
            teoriaModuloId: 'enfermagem-medicacao-urgencia',
            teoriaTopicoId: 'enf-saude-mulher-crianca-idoso',
            questoesDisciplinaId: 'enfermagem-clinica',
          },
        ],
      },
      {
        id: 'portugues-enf',
        nome: 'Língua Portuguesa (Padrão FSADU)',
        peso: 1.0,
        questoesQtd: 8,
        topicos: [
          {
            id: 'interpretacao-enf',
            nome: '1. Interpretação Textual, Coesão e Tipologia',
            subitens: [
              'Leitura, interpretação de textos da área de saúde e relações semânticas entre orações',
              'Coesão referencial, conjunções e reescrita com manutenção de sentido',
            ],
            teoriaModuloId: 'lingua-portuguesa-completa',
            teoriaTopicoId: 'interpretacao-reescrita-coesao',
            questoesDisciplinaId: 'portugues',
          },
          {
            id: 'gramatica-enf',
            nome: '2. Concordância, Regência, Crase, Ortografia & Pontuação',
            subitens: [
              'Crase obrigatória, proibida e facultativa; concordância verbal (haver/fazer/se)',
              'Pontuação (uso da vírgula), acentuação gráfica e colocação pronominal',
            ],
            teoriaModuloId: 'lingua-portuguesa-completa',
            teoriaTopicoId: 'crase-regras-ouro',
            questoesDisciplinaId: 'portugues',
          },
        ],
      },
      {
        id: 'geohist-info-enf',
        nome: 'Conhecimentos de Imperatriz / MA & Noções de Informática',
        peso: 1.0,
        questoesQtd: 6,
        topicos: [
          {
            id: 'geohist-itz-enf',
            nome: '1. História, Geografia e Lei Orgânica de Imperatriz',
            subitens: [
              'Fundação de Imperatriz (1852 — Frei Manoel Procópio), Rio Tocantins e polo regional de saúde',
              'Organização político-administrativa municipal e direitos do servidor na Lei Orgânica',
            ],
            teoriaModuloId: 'historia-geo-imperatriz-ma',
            teoriaTopicoId: 'fundacao-imperatriz',
            questoesDisciplinaId: 'geohistoria-imperatriz',
          },
          {
            id: 'informatica-saude-enf',
            nome: '2. Noções de Informática, Editores, Planilhas & Segurança Digital',
            subitens: [
              'Windows, navegadores, suíte Office/LibreOffice e e-mail institucional',
              'Segurança da informação (LGPD/sigilo de prontuário eletrônico e proteção contra phishing)',
            ],
            teoriaModuloId: 'informatica-seguranca-cibernetica',
            teoriaTopicoId: 'seguranca-informacao-malware',
            questoesDisciplinaId: 'informatica',
          },
        ],
      },
    ],
  },
];
