import { Concurso } from '../types';

/**
 * 5 Editais Militares completos e estaduais rigorosamente separados:
 * - CFO-PM/MA (UEMA/PAES — Lei Estadual MA nº 6.513/1995 + Lei 14.751/2023)
 * - CBMMA Soldado (Corpo de Bombeiros Militar do MA — Química, Física, APH/Incêndio + Lei 6.513/95)
 * - PMTO Soldado (FGV — Lei Estadual TO nº 2.578/2012 + LC TO nº 128/2021)
 * - PMPI Soldado (NUCEPE/UESPI — Lei Estadual PI nº 3.808/1981)
 * - PMCE Soldado (IDECAN — Lei Estadual CE nº 13.729/2006 + Lei CE nº 13.407/2003)
 */
export const EDITAIS_MILITARES_DATA: Concurso[] = [
  // ==========================================================
  // 1. CFO-PMMA — OFICIAL DA POLÍCIA MILITAR DO MARANHÃO (UEMA/PAES)
  // ==========================================================
  {
    id: 'cfo-pmma',
    nome: 'Curso de Formação de Oficiais — Polícia Militar do Maranhão',
    sigla: 'CFO-PMMA',
    orgao: 'Polícia Militar do Estado do Maranhão (PMMA) / UEMA (PAES)',
    cargo: 'Cadete / Aspirante-a-Oficial Combatente (QOPM)',
    banca: 'UEMA / PAES',
    bancaId: 'uema',
    linkEdital: 'https://www.paes.uema.br',
    linkPaginaOficial: 'https://www.pm.ma.gov.br',
    escolaridade: 'Ensino Médio Completo (ingresso via PAES/UEMA com etapas militares)',
    formatoProva: 'Múltipla Escolha (A, B, C, D, E)',
    regrasPontuacao: {
      totalQuestoes: 60,
      pontuacaoMaxima: 60,
      temPenalizacaoErro: false,
      fatorPenalizacao: 0,
      notaMinimaAprovacao: 30,
      temDiscursiva: true,
      pesoDiscursiva: 10,
    },
    resumoBanca:
      'O ingresso no CFO-PMMA ocorre via PAES/UEMA em 1ª fase objetiva multidisciplinar (60 questões A–E de Português, Literatura, Matemática, Física, Química, História e Geografia) seguida de redação dissertativo-argumentativa, além das etapas internas militares (TAF, psicotécnico, exames médicos e investigação social). Dominar Matemática, Física, Química e Redação ao lado da legislação militar estadual (Lei 6.513/95 e Lei 14.751/23) é decisivo para a aprovação.',
    legislacaoPrincipal: [
      'Constituição Federal de 1988 (Art. 42, Art. 125 §4º e Art. 144 §5º)',
      'Lei Orgânica Nacional das PMs e CBMs (Lei Federal nº 14.751/2023)',
      'Estatuto dos Policiais Militares do Maranhão (Lei Estadual MA nº 6.513/1995)',
      'Código Penal Militar (Decreto-Lei nº 1.001/1969 — atualizado pela Lei 13.491/17)',
      'Código de Processo Penal Militar (Decreto-Lei nº 1.002/1969)',
      'STF, ADI 6.595: inconstitucionalidade da Lei nº 13.967/2019',
    ],
    disciplinas: [
      {
        id: 'matematica-militar',
        nome: 'Matemática Militar (CFO / PAES)',
        peso: 1.5,
        questoesQtd: 12,
        topicos: [
          {
            id: 'cfo-funcoes-exp-log',
            nome: '1. Funções, Exponenciais, Logaritmos e Progressões (PA e PG)',
            subitens: [
              'Função afim (1º grau), quadrática (vértice, raízes, sinal) e função modular',
              'Funções e equações exponenciais e logarítmicas (mudança de base e propriedades)',
              'Progressão Aritmética (termo geral e soma) e Progressão Geométrica (finita e infinita)',
              'Problemas contextualizados de crescimento populacional e juros compostos',
            ],
            teoriaModuloId: 'matematica-militar-cfo',
            teoriaTopicoId: 'mat-funcoes-pa-pg-log',
            questoesDisciplinaId: 'matematica-militar',
          },
          {
            id: 'cfo-geometria-trig',
            nome: '2. Geometria Plana, Espacial e Trigonometria',
            subitens: [
              'Relações métricas no triângulo retângulo, áreas de figuras planas e semelhança',
              'Volumes e áreas totais de prismas, cilindros, cones, pirâmides e esferas',
              'Razões trigonométricas, lei dos senos, lei dos cossenos e ciclo trigonométrico',
            ],
            teoriaModuloId: 'matematica-militar-cfo',
            teoriaTopicoId: 'mat-geometria-trigonometria',
            questoesDisciplinaId: 'matematica-militar',
          },
          {
            id: 'cfo-combinatoria-matrizes',
            nome: '3. Combinatória, Probabilidade, Matrizes e Estatística Básica',
            subitens: [
              'Princípio Fundamental da Contagem, permutação, arranjo e combinação',
              'Probabilidade da união, condicional e distribuição binomial introdutória',
              'Operações com matrizes, determinantes (2x2 e 3x3) e sistemas lineares',
            ],
            teoriaModuloId: 'matematica-militar-cfo',
            teoriaTopicoId: 'mat-combinatoria-probabilidade-matrizes',
            questoesDisciplinaId: 'matematica-militar',
          },
        ],
      },
      {
        id: 'fisica-militar',
        nome: 'Física Aplicada (CFO / PAES)',
        peso: 1.5,
        questoesQtd: 10,
        topicos: [
          {
            id: 'cfo-fis-termo-calor',
            nome: '1. Termologia, Calorimetria e Termodinâmica',
            subitens: [
              'Escalas termométricas (Celsius, Fahrenheit e Kelvin) e dilatação térmica',
              'Calor sensível (Q = m·c·ΔT), calor latente (Q = m·L) e trocas de calor',
              'Formas de propagação de calor (condução, convecção e irradiação) e 1ª Lei da Termodinâmica',
            ],
            teoriaModuloId: 'fisica-bombeiros-cfo',
            teoriaTopicoId: 'fis-termodinamica-calorimetria',
            questoesDisciplinaId: 'fisica-militar',
          },
          {
            id: 'cfo-fis-hidro-eletr',
            nome: '2. Hidrostática, Hidrodinâmica e Eletricidade Básica',
            subitens: [
              'Pressão hidrostática (Teorema de Stevin), Princípio de Pascal e Empuxo (Arquimedes)',
              'Equação da continuidade e noções de Bernoulli aplicadas a vazão em tubulações',
              'Leis de Ohm, associação de resistores, potência elétrica e segurança (efeito Joule/disjuntores)',
            ],
            teoriaModuloId: 'fisica-bombeiros-cfo',
            teoriaTopicoId: 'fis-hidrostatica-eletricidade',
            questoesDisciplinaId: 'fisica-militar',
          },
          {
            id: 'cfo-fis-mec-cinematica',
            nome: '3. Cinemática, Leis de Newton, Trabalho e Energia',
            subitens: [
              'MRU, MRUV, queda livre, lançamento oblíquo e gráficos velocidade × tempo',
              'Dinâmica: Leis de Newton, atrito, plano inclinado e força centrípeta',
              'Trabalho, potência, conservação da energia mecânica e impulso/quantidade de movimento',
            ],
            teoriaModuloId: 'fisica-bombeiros-cfo',
            teoriaTopicoId: 'fis-mecanica-dinamica-energia',
            questoesDisciplinaId: 'fisica-militar',
          },
        ],
      },
      {
        id: 'quimica-militar',
        nome: 'Química Geral & Aplicada',
        peso: 1.0,
        questoesQtd: 8,
        topicos: [
          {
            id: 'cfo-qui-combustao-esteq',
            nome: '1. Estequiometria, Gases e Reações de Combustão',
            subitens: [
              'Conceito de mol, massa molar, balanceamento e cálculos estequiométricos',
              'Equação de Clapeyron (PV = nRT) e transformações gasosas (isobárica, isotérmica, isovolumétrica)',
              'Reações de combustão completa e incompleta (CO e fuligem) e termoquímica (ΔH)',
            ],
            teoriaModuloId: 'quimica-militar-bombeiros',
            teoriaTopicoId: 'qui-combustao-gases-estequiometria',
            questoesDisciplinaId: 'quimica-militar',
          },
          {
            id: 'cfo-qui-solucoes-ph',
            nome: '2. Soluções, Ácidos, Bases, pH e Produtos Perigosos',
            subitens: [
              'Concentração comum, molaridade, diluição e mistura de soluções',
              'Funções inorgânicas (ácidos, bases, sais e óxidos), escala de pH e neutralização',
              'Cinética química (fatores que aceleram reações) e produtos químicos perigosos/NR',
            ],
            teoriaModuloId: 'quimica-militar-bombeiros',
            teoriaTopicoId: 'qui-acidos-bases-solucoes-perigosos',
            questoesDisciplinaId: 'quimica-militar',
          },
        ],
      },
      {
        id: 'portugues-cfo',
        nome: 'Língua Portuguesa & Redação Oficial',
        peso: 1.5,
        questoesQtd: 12,
        topicos: [
          {
            id: 'interpretacao-coesao',
            nome: '1. Leitura, Interpretação Textual, Coesão e Coerência',
            subitens: [
              'Inferência, pressupostos, figuras de linguagem e progressão temática',
              'Coesão referencial e sequencial, valores semânticos de conjunções e reescrita',
            ],
            teoriaModuloId: 'lingua-portuguesa-completa',
            teoriaTopicoId: 'interpretacao-reescrita-coesao',
            questoesDisciplinaId: 'portugues',
          },
          {
            id: 'sintaxe-concordancia',
            nome: '2. Concordância, Regência, Crase e Pontuação',
            subitens: [
              'Concordância verbal/nominal, regência e emprego obrigatório/proibido da crase',
              'Pontuação sintática e colocação pronominal segundo a norma culta',
            ],
            teoriaModuloId: 'lingua-portuguesa-completa',
            teoriaTopicoId: 'concordancia-verbal-nominal',
            questoesDisciplinaId: 'portugues',
          },
        ],
      },
      {
        id: 'direito-militar-cfo',
        nome: 'Legislação Militar, Lei 14.751/23 & História do MA/Brasil',
        peso: 1.5,
        questoesQtd: 18,
        topicos: [
          {
            id: 'cfo-lei-14751-6513',
            nome: '1. Lei Orgânica Nacional das PMs/CBMs (Lei nº 14.751/2023) & Estatuto MA (Lei 6.513/95)',
            subitens: [
              'Princípios, competências privativas, patentes, garantias e vedações da Lei nº 14.751/2023',
              'Hierarquia, disciplina, ingresso, direitos e estabilidade na Lei Estadual MA nº 6.513/1995',
              'ADI 6.595 e Código de Ética da corporação',
            ],
            teoriaModuloId: 'direito-militar-estadual-14751',
            teoriaTopicoId: 'lei-organica-14751-2023',
            questoesDisciplinaId: 'direito-militar-estadual',
            leiDaCarreira: 'lei-14751-militares',
          },
          {
            id: 'cfo-hist-brasil-ma',
            nome: '2. História do Brasil Militar & História/Geografia do Maranhão',
            subitens: [
              'Brasil Colônia, Independência, Guerra do Paraguai, República da Espada e Tenentismo',
              'FEB na Segunda Guerra Mundial, Redemocratização e Constitucionalismo brasileiro',
              'Formação histórica do Maranhão (França Equinocial, Balaiada, geopolítica e biomas)',
            ],
            teoriaModuloId: 'historia-geo-pi-ce-brasil-militar',
            teoriaTopicoId: 'historia-brasil-militar-republica',
            questoesDisciplinaId: 'geohistoria-militar',
          },
          {
            id: 'cpm-cppm-essencial',
            nome: '3. Direito Constitucional Militar (Art. 144 §5º, 125 §4º) e CPM/CPPM',
            subitens: [
              'Crimes militares próprios e impróprios (Art. 9º CPM pós-Lei 13.491/17)',
              'Competência do Tribunal do Júri em homicídio doloso contra civil e prazos do IPM',
            ],
            teoriaModuloId: 'direito-militar',
            teoriaTopicoId: 'cpm-crime-militar-art9',
            questoesDisciplinaId: 'direito-militar',
          },
        ],
      },
    ],
  },

  // ==========================================================
  // 2. CBMMA — CORPO DE BOMBEIROS MILITAR DO MARANHÃO (SOLDADO)
  // ==========================================================
  {
    id: 'cbmma-soldado',
    nome: 'Corpo de Bombeiros Militar do Estado do Maranhão',
    sigla: 'CBMMA',
    orgao: 'Corpo de Bombeiros Militar do Maranhão (CBMMA / SSP-MA)',
    cargo: 'Soldado Combatente Bombeiro Militar (QPBM)',
    banca: 'CEBRASPE / CESPE',
    bancaId: 'cebraspe',
    linkEdital: 'https://www.cbm.ma.gov.br',
    linkPaginaOficial: 'https://www.cbm.ma.gov.br',
    escolaridade: 'Ensino Médio Completo + CNH categoria B (idade conforme estatuto MA)',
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
      'Concurso de perfil altamente técnico-operacional: alia Língua Portuguesa, RLM/Matemática, História/Geografia do Maranhão e Legislação Militar (Lei MA nº 6.513/95 e Lei 14.751/23) ao tripé bombeiro militar: Química da Combustão, Física Aplicada (Calorimetria e Hidráulica) e Atendimento Pré-Hospitalar / Combate a Incêndio e Defesa Civil.',
    legislacaoPrincipal: [
      'Constituição Federal de 1988 (Art. 42 e Art. 144, V e § 5º)',
      'Lei Orgânica Nacional das PMs e CBMs (Lei Federal nº 14.751/2023)',
      'Estatuto dos Policiais e Bombeiros Militares do MA (Lei Estadual MA nº 6.513/1995)',
      'Política Nacional de Proteção e Defesa Civil (Lei Federal nº 12.608/2012)',
      'Lei Kiss — Prevenção e Combate a Incêndio (Lei Federal nº 13.425/2017)',
      'Código Penal Militar e Lei nº 13.967/2019',
    ],
    disciplinas: [
      {
        id: 'aph-incendio',
        nome: 'Combate a Incêndio, APH & Defesa Civil',
        peso: 2.0,
        questoesQtd: 16,
        topicos: [
          {
            id: 'cbm-fogo-extintores',
            nome: '1. Teoria do Fogo, Classes de Incêndio (A/B/C/D/K) e Agentes Extintores',
            subitens: [
              'Triângulo e Tetraedro do Fogo (combustível, comburente, calor e reação em cadeia)',
              'Métodos de extinção: resfriamento, abafamento, isolamento e extinção química',
              'Classes A, B, C, D e K; extintores (água, espuma, PQS, CO2, classe K) e flashover/backdraft',
            ],
            teoriaModuloId: 'aph-combate-incendio-cbmma',
            teoriaTopicoId: 'cbm-teoria-fogo-classes-extintores',
            questoesDisciplinaId: 'aph-incendio',
          },
          {
            id: 'cbm-aph-rcp-trauma',
            nome: '2. Atendimento Pré-Hospitalar (APH), RCP/DEA e Controle de Hemorragias',
            subitens: [
              'Protocolo XABCDE no trauma (hemorragia exsanguinante em primeiro lugar!)',
              'Suporte Básico de Vida (BLS/AHA): compressões 100–120/min, 30:2 adulto e uso do DEA',
              'Queimaduras (1º, 2º e 3º graus, Regra dos Nove), OVACE (Heimlich) e imobilização cervical',
            ],
            teoriaModuloId: 'aph-combate-incendio-cbmma',
            teoriaTopicoId: 'cbm-aph-xabcde-rcp-queimaduras',
            questoesDisciplinaId: 'aph-incendio',
          },
          {
            id: 'cbm-salvamento-defesa-civil',
            nome: '3. Salvamento (Altura/Aquático), Defesa Civil (Lei 12.608/12) e Lei Kiss (13.425/17)',
            subitens: [
              'Princípios de salvamento aquático, afogamento e nós/amarrações básicas em altura',
              'SINPDEC (Lei 12.608/12): prevenção, mitigação, preparação, resposta e recuperação',
              'Prevenção contra incêndio e pânico em edificações (Lei 13.425/17 — Lei Kiss)',
            ],
            teoriaModuloId: 'aph-combate-incendio-cbmma',
            teoriaTopicoId: 'cbm-salvamento-defesa-civil-12608',
            questoesDisciplinaId: 'aph-incendio',
          },
        ],
      },
      {
        id: 'quimica-militar',
        nome: 'Química Aplicada a Incêndios & Produtos Perigosos',
        peso: 1.5,
        questoesQtd: 10,
        topicos: [
          {
            id: 'cbm-qui-combustao',
            nome: '1. Combustão, Gases, Estequiometria e Termoquímica',
            subitens: [
              'Reações de combustão completa vs incompleta, ponto de fulgor, combustão e ignição',
              'Gases ideais (PV=nRT), expansão térmica e riscos de BLEVE em botijões/tanques',
              'Entalpia de combustão, estequiometria e reações exotérmicas/endotérmicas',
            ],
            teoriaModuloId: 'quimica-militar-bombeiros',
            teoriaTopicoId: 'qui-combustao-gases-estequiometria',
            questoesDisciplinaId: 'quimica-militar',
          },
          {
            id: 'cbm-qui-perigosos',
            nome: '2. Ácidos, Bases, pH, Neutralização e Produtos Perigosos (ONU)',
            subitens: [
              'Escala de pH, ácidos/bases fortes, corrosivos e segurança na neutralização',
              'Classificação de produtos perigosos (classes 1 a 9 da ONU) e Diamante de Hommel (NFPA 704)',
            ],
            teoriaModuloId: 'quimica-militar-bombeiros',
            teoriaTopicoId: 'qui-acidos-bases-solucoes-perigosos',
            questoesDisciplinaId: 'quimica-militar',
          },
        ],
      },
      {
        id: 'fisica-militar',
        nome: 'Física Aplicada (Hidráulica, Calor & Eletricidade)',
        peso: 1.5,
        questoesQtd: 10,
        topicos: [
          {
            id: 'cbm-fis-calor',
            nome: '1. Calorimetria, Propagação de Calor e Termodinâmica',
            subitens: [
              'Escalas termométricas, calor sensível/latente e mecanismos de propagação em incêndios',
              '1ª e 2ª Leis da Termodinâmica e dilatação de sólidos/líquidos',
            ],
            teoriaModuloId: 'fisica-bombeiros-cfo',
            teoriaTopicoId: 'fis-termodinamica-calorimetria',
            questoesDisciplinaId: 'fisica-militar',
          },
          {
            id: 'cbm-fis-hidro',
            nome: '2. Hidrostática, Hidráulica de Combate a Incêndio e Eletricidade (NR-10)',
            subitens: [
              'Teorema de Stevin, Pascal (desencarceradores hidráulicos!) e Empuxo',
              'Vazão (Q = A·v), equação da continuidade, perda de carga e Bernoulli',
              'Circuitos elétricos, efeito Joule, curto-circuito e risco de choque (Classe C)',
            ],
            teoriaModuloId: 'fisica-bombeiros-cfo',
            teoriaTopicoId: 'fis-hidrostatica-eletricidade',
            questoesDisciplinaId: 'fisica-militar',
          },
        ],
      },
      {
        id: 'portugues-cbm',
        nome: 'Língua Portuguesa & Matemática Básica/RLM',
        peso: 1.0,
        questoesQtd: 12,
        topicos: [
          {
            id: 'interpretacao-coesao',
            nome: '1. Interpretação de Textos, Coesão, Crase e Concordância',
            subitens: [
              'Interpretação textual, inferência, tipologia e reescrita normativa',
              'Concordância verbal/nominal, regência, crase e pontuação sintática',
            ],
            teoriaModuloId: 'lingua-portuguesa-completa',
            teoriaTopicoId: 'interpretacao-reescrita-coesao',
            questoesDisciplinaId: 'portugues',
          },
          {
            id: 'rlm-matematica-combinatoria',
            nome: '2. Porcentagem, Regra de Três, Razão/Proporção e Lógica',
            subitens: [
              'Razões, proporções, porcentagem e regra de três simples e composta',
              'Lógica proposicional, conectivos, equivalências e tabelas-verdade',
            ],
            teoriaModuloId: 'raciocinio-logico-matematico',
            teoriaTopicoId: 'matematica-porcentagem-regra-tres-combinatoria',
            questoesDisciplinaId: 'raciocinio-logico',
          },
        ],
      },
      {
        id: 'legislacao-militar-cbm',
        nome: 'Estatuto MA (6.513/95), Lei 14.751/23 & Geo-História MA',
        peso: 1.0,
        questoesQtd: 12,
        topicos: [
          {
            id: 'cbm-estatuto-ma',
            nome: '1. Lei Orgânica Nacional (14.751/23), Estatuto MA (6.513/95) e Art. 144 CF',
            subitens: [
              'Atribuições constitucionais dos CBMs (defesa civil, incêndio, salvamento, APH)',
              'Hierarquia, disciplina, deveres e garantias da Lei MA 6.513/95 e Lei 14.751/23',
            ],
            teoriaModuloId: 'direito-militar-estadual-14751',
            teoriaTopicoId: 'lei-organica-14751-2023',
            questoesDisciplinaId: 'direito-militar-estadual',
            leiDaCarreira: 'lei-14751-militares',
          },
          {
            id: 'ma-historia-geografia',
            nome: '2. História, Geografia e Biomas do Maranhão (Riscos & Hidrografia)',
            subitens: [
              'Amazônia maranhense, Cerrado, Cocais, bacias hidrográficas e regime de chuvas/secas',
              'Formação histórica do Maranhão e polos logísticos estratégicos',
            ],
            teoriaModuloId: 'historia-geo-imperatriz-ma',
            teoriaTopicoId: 'geo-logistica-maranhao-tocantina',
            questoesDisciplinaId: 'geohistoria-imperatriz',
          },
        ],
      },
    ],
  },

  // ==========================================================
  // 3. PMTO — POLÍCIA MILITAR DO TOCANTINS (SOLDADO · FGV)
  // ==========================================================
  {
    id: 'pmto-soldado',
    nome: 'Polícia Militar do Estado do Tocantins',
    sigla: 'PMTO',
    orgao: 'Polícia Militar do Tocantins (PMTO)',
    cargo: 'Soldado Combatente (QPPM)',
    banca: 'FGV',
    bancaId: 'fgv',
    anoReferencia: 2025,
    linkEdital: 'https://conhecimento.fgv.br/concursos/pmto',
    linkPaginaOficial: 'https://www.pm.to.gov.br',
    escolaridade: 'Ensino Médio Completo + CNH categoria B (idade mínima 18 e máxima 32 anos)',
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
      'A banca FGV cobra enunciados interpretativos exigentes em Língua Portuguesa, casos práticos de Direito Penal/Constitucional/Direitos Humanos, além de História e Geografia do Tocantins e Legislação Específica da PMTO — ATENÇÃO: no Tocantins militar vigem a Lei Estadual nº 2.578/2012 (Estatuto PM/BM-TO) e a LC nº 128/2021 (Organização Básica), NÃO confundir com a Lei 3.461/19 da Polícia Civil!',
    legislacaoPrincipal: [
      'Constituição Federal de 1988 (Art. 5º, Art. 42, Art. 125 §4º e Art. 144 §5º)',
      'Lei Orgânica Nacional das PMs e CBMs (Lei Federal nº 14.751/2023)',
      'Estatuto dos Policiais e Bombeiros Militares do Tocantins (Lei Estadual TO nº 2.578/2012)',
      'Lei de Organização Básica da PMTO (Lei Complementar TO nº 128/2021)',
      'Código Penal Brasileiro, CPM (DL 1.001/69) e Lei nº 13.967/2019',
      'Lei Maria da Penha (11.340/06), Abuso de Autoridade (13.869/19) e ECA (8.069/90)',
    ],
    disciplinas: [
      {
        id: 'portugues-pmto',
        nome: 'Língua Portuguesa (Padrão FGV)',
        peso: 1.5,
        questoesQtd: 18,
        topicos: [
          {
            id: 'interpretacao-coesao',
            nome: '1. Interpretação Inferencial, Semântica e Reescrita FGV',
            subitens: [
              'Tipos e gêneros textuais, ironia, implícitos e coesão textual',
              'Reescrita, paralelismo, colocação pronominal e valores de "que", "se" e "como"',
            ],
            teoriaModuloId: 'lingua-portuguesa-completa',
            teoriaTopicoId: 'interpretacao-reescrita-coesao',
            questoesDisciplinaId: 'portugues',
          },
          {
            id: 'regencia-pronomes',
            nome: '2. Crase, Regência, Concordância e Pontuação',
            subitens: [
              'Emprego da vírgula, dois-pontos e travessão em reescritas FGV',
              'Regência verbal e nominal e casos obrigatórios/proibidos de crase',
            ],
            teoriaModuloId: 'lingua-portuguesa-completa',
            teoriaTopicoId: 'regencia-pronomes-relativos',
            questoesDisciplinaId: 'portugues',
          },
        ],
      },
      {
        id: 'legislacao-pmto',
        nome: 'Estatuto PMTO (Lei 2.578/12), LC 128/21 & Lei 14.751/23',
        peso: 2.0,
        questoesQtd: 10,
        topicos: [
          {
            id: 'pmto-estatuto-2578',
            nome: '1. Estatuto PM/BM-TO (Lei nº 2.578/2012) & Organização Básica (LC 128/2021)',
            subitens: [
              'Hierarquia, círculos hierárquicos, ingresso, direitos e prerrogativas na Lei TO nº 2.578/2012',
              'Deveres, ética policial militar, agregação, reversão e reforma no Tocantins',
              'Organização Básica da PMTO (LC TO nº 128/2021): órgãos de direção, apoio e execução',
            ],
            teoriaModuloId: 'direito-militar-estadual-14751',
            teoriaTopicoId: 'estatutos-comparados-to-pi-ce-ma',
            questoesDisciplinaId: 'direito-militar-estadual',
            leiDaCarreira: 'lei-14751-militares',
          },
          {
            id: 'pmto-lei-14751',
            nome: '2. Lei Orgânica Nacional das PMs/CBMs (Lei nº 14.751/2023) & CPM',
            subitens: [
              'Princípios nacionais, garantias e competências da Lei nº 14.751/2023',
              'Crime militar (Art. 9º CPM pós-Lei 13.491/17) e Justiça Militar Estadual',
            ],
            teoriaModuloId: 'direito-militar-estadual-14751',
            teoriaTopicoId: 'lei-organica-14751-2023',
            questoesDisciplinaId: 'direito-militar-estadual',
            leiDaCarreira: 'lei-14751-militares',
          },
        ],
      },
      {
        id: 'nocoes-direito-pmto',
        nome: 'Direito Constitucional, Penal, Processo Penal & Direitos Humanos',
        peso: 1.5,
        questoesQtd: 14,
        topicos: [
          {
            id: 'direitos-individuais',
            nome: '1. CF/88 (Arts. 5º, 42 e 144) & Direitos Humanos',
            subitens: [
              'Direitos e garantias fundamentais, inviolabilidade de domicílio e segurança pública',
              'DUDH, Pacto de San José e Uso Progressivo da Força (Lei nº 13.060/2014)',
            ],
            teoriaModuloId: 'direito-constitucional-seguranca',
            teoriaTopicoId: 'art-5-garantias-fundamentais',
            questoesDisciplinaId: 'constitucional',
          },
          {
            id: 'teoria-crime',
            nome: '2. Direito Penal, Prisão em Flagrante & Leis Especiais',
            subitens: [
              'Teoria do crime, legítima defesa, homicídio/feminicídio (14.994/24) e crimes patrimoniais',
              'Prisão em flagrante, Abuso de Autoridade (13.869/19) e Lei Maria da Penha (11.340/06)',
            ],
            teoriaModuloId: 'direito-penal-completo',
            teoriaTopicoId: 'teoria-do-crime-tripartite',
            questoesDisciplinaId: 'dir-penal',
          },
        ],
      },
      {
        id: 'rlm-info-pmto',
        nome: 'Matemática / RLM & Noções de Informática',
        peso: 1.0,
        questoesQtd: 12,
        topicos: [
          {
            id: 'rlm-matematica-combinatoria',
            nome: '1. Matemática Básica, Lógica, Combinatória e Probabilidade',
            subitens: [
              'Equações, funções, PA/PG, porcentagem e regra de três aplicada',
              'Análise combinatória (arranjo x combinação), probabilidade e lógica proposicional',
            ],
            teoriaModuloId: 'matematica-militar-cfo',
            teoriaTopicoId: 'mat-combinatoria-probabilidade-matrizes',
            questoesDisciplinaId: 'matematica-militar',
          },
          {
            id: 'seguranca-redes',
            nome: '2. Windows, Office, Redes, Segurança da Informação e LGPD',
            subitens: [
              'Sistemas operacionais, suítes de escritório (planilhas/editores) e atalhos',
              'Malware, backup, redes/navegadores e princípios de segurança da informação',
            ],
            teoriaModuloId: 'informatica-seguranca-cibernetica',
            teoriaTopicoId: 'seguranca-informacao-malware',
            questoesDisciplinaId: 'informatica',
          },
        ],
      },
      {
        id: 'geohistoria-tocantins',
        nome: 'História e Geografia do Tocantins',
        peso: 1.0,
        questoesQtd: 6,
        topicos: [
          {
            id: 'pmto-geo-hist-to',
            nome: '1. Formação Histórica (ADCT 1988) & Emancipação do Tocantins',
            subitens: [
              'Comarca do Norte, Teotônio Segurado, Siqueira Campos e movimentos separatistas do norte goiano',
              'Criação do Estado pela CF/88 (Art. 13 do ADCT), implantação em 1989 e construção planejada de Palmas',
              'Povos indígenas (Krahô, Karajá, Apinajé), ciclos econômicos históricos e identidade tocantinense',
            ],
            teoriaModuloId: 'historia-geo-tocantins',
            teoriaTopicoId: 'to-colonizacao-movimentos-separatistas',
            questoesDisciplinaId: 'geohistoria-tocantins',
          },
          {
            id: 'pmto-geo-fisica-matopiba',
            nome: '2. Geografia Física, Cerrado, Bacia Araguaia-Tocantins & MATOPIBA',
            subitens: [
              'Relevo, clima tropical, bioma Cerrado, Parque Estadual do Jalapão e Ilha do Bananal',
              'Bacia hidrográfica Araguaia-Tocantins, usinas hidrelétricas e abastecimento regional',
              'Região do Bico do Papagaio, eixo da BR-153, ferrovia Norte-Sul e fronteira agrícola MATOPIBA',
              'Dinâmica populacional, polos urbanos (Palmas, Araguaína, Gurupi) e integração viária com MA/PI/PA/GO',
              'Aspectos ambientais: queimadas sazonais no Cerrado, unidades de conservação e desenvolvimento sustentável',
            ],
            teoriaModuloId: 'historia-geo-tocantins',
            teoriaTopicoId: 'to-geografia-cerrado-hidrografia',
            questoesDisciplinaId: 'geohistoria-tocantins',
          },
        ],
      },
    ],
  },

  // ==========================================================
  // 4. PMPI — POLÍCIA MILITAR DO PIAUÍ (SOLDADO · NUCEPE/UESPI)
  // ==========================================================
  {
    id: 'pmpi-soldado',
    nome: 'Polícia Militar do Estado do Piauí',
    sigla: 'PMPI',
    orgao: 'Polícia Militar do Piauí (PMPI / SSP-PI)',
    cargo: 'Soldado Policial Militar (QPPM)',
    banca: 'NUCEPE / UESPI',
    bancaId: 'nucepe',
    linkEdital: 'https://nucepe.uespi.br',
    linkPaginaOficial: 'https://www.pm.pi.gov.br',
    escolaridade: 'Ensino Médio Completo + CNH categoria AB (idade 18 a 35 anos)',
    formatoProva: 'Múltipla Escolha (A, B, C, D, E)',
    regrasPontuacao: {
      totalQuestoes: 80,
      pontuacaoMaxima: 80,
      temPenalizacaoErro: false,
      fatorPenalizacao: 0,
      notaMinimaAprovacao: 40,
      temDiscursiva: true,
      pesoDiscursiva: 20,
    },
    resumoBanca:
      'A banca NUCEPE/UESPI aplica prova objetiva extensa (80 questões A–E) com foco objetivo em literalidade constitucional, penal e estatutária estadual (Lei Estadual PI nº 3.808/1981), somada a Redação dissertativa e grande peso em Conhecimentos Regionais do Piauí (História, Geografia e Semiárido/Parnaíba/Cerrado).',
    legislacaoPrincipal: [
      'Constituição Federal de 1988 (Arts. 5º, 37, 42, 125 §4º e 144 §5º)',
      'Lei Orgânica Nacional das PMs e CBMs (Lei Federal nº 14.751/2023)',
      'Estatuto dos Policiais Militares do Piauí (Lei Estadual PI nº 3.808/1981)',
      'Código Penal Brasileiro e Código de Processo Penal',
      'Lei Maria da Penha (11.340/06), Drogas (11.343/06) e Abuso de Autoridade (13.869/19)',
      'STF, ADI 6.595: inconstitucionalidade da Lei nº 13.967/2019',
    ],
    disciplinas: [
      {
        id: 'portugues-pmpi',
        nome: 'Língua Portuguesa (Padrão NUCEPE)',
        peso: 1.0,
        questoesQtd: 14,
        topicos: [
          {
            id: 'interpretacao-coesao',
            nome: '1. Interpretação de Textos, Tipologia e Coesão',
            subitens: [
              'Compreensão, interpretação textual e semântica contextual',
              'Tipologia textual, figuras de linguagem e mecanismos de coesão',
            ],
            teoriaModuloId: 'lingua-portuguesa-completa',
            teoriaTopicoId: 'interpretacao-reescrita-coesao',
            questoesDisciplinaId: 'portugues',
          },
          {
            id: 'crase',
            nome: '2. Ortografia, Acentuação, Concordância, Regência e Crase',
            subitens: [
              'Ortografia oficial, acentuação gráfica e concordância verbal/nominal',
              'Regência verbal/nominal, sinal indicativo de crase e pontuação normativa',
            ],
            teoriaModuloId: 'lingua-portuguesa-completa',
            teoriaTopicoId: 'crase-regras-ouro',
            questoesDisciplinaId: 'portugues',
          },
        ],
      },
      {
        id: 'matematica-info-pmpi',
        nome: 'Matemática / RLM & Informática',
        peso: 1.0,
        questoesQtd: 14,
        topicos: [
          {
            id: 'pmpi-mat-rlm',
            nome: '1. Funções, PA/PG, Porcentagem, Geometria e Lógica Proposicional',
            subitens: [
              'Função afim/quadrática, progressões, porcentagem, regra de três e probabilidade',
              'Proposições, negação, equivalências e diagramas lógicos',
            ],
            teoriaModuloId: 'matematica-militar-cfo',
            teoriaTopicoId: 'mat-funcoes-pa-pg-log',
            questoesDisciplinaId: 'matematica-militar',
          },
          {
            id: 'seguranca-redes',
            nome: '2. Sistemas Operacionais, Office, Redes e Segurança Digital',
            subitens: [
              'Sistemas operacionais (Windows/Linux), planilhas e editores de texto',
              'Navegadores, correio eletrônico, ameaças malware e segurança digital',
            ],
            teoriaModuloId: 'informatica-seguranca-cibernetica',
            teoriaTopicoId: 'seguranca-informacao-malware',
            questoesDisciplinaId: 'informatica',
          },
        ],
      },
      {
        id: 'conhecimentos-regionais-pi',
        nome: 'História e Geografia do Piauí & Brasil',
        peso: 1.0,
        questoesQtd: 12,
        topicos: [
          {
            id: 'pmpi-hist-geo-pi',
            nome: '1. História do Piauí (Batalha do Jenipapo, Oeiras → Teresina) & Geografia PI',
            subitens: [
              'Colonização pelo interior (gado/vaqueiros), Batalha do Jenipapo (1823) e mudança da capital para Teresina (1852)',
              'Delta do Parnaíba, Rio Parnaíba, Serra da Capivara, Semiárido/Caatinga e Cerrado do Sul do PI (MATOPIBA)',
            ],
            teoriaModuloId: 'historia-geo-pi-ce-brasil-militar',
            teoriaTopicoId: 'historia-geo-piaui',
            questoesDisciplinaId: 'geohistoria-militar',
          },
          {
            id: 'pmpi-hist-brasil',
            nome: '2. História do Brasil Militar & República',
            subitens: [
              'Independência do Brasil, Guerra do Paraguai e República da Espada',
              'Tenentismo, Era Vargas, FEB na 2ª Guerra e Redemocratização',
            ],
            teoriaModuloId: 'historia-geo-pi-ce-brasil-militar',
            teoriaTopicoId: 'historia-brasil-militar-republica',
            questoesDisciplinaId: 'geohistoria-militar',
          },
        ],
      },
      {
        id: 'legislacao-pmpi',
        nome: 'Estatuto PMPI (Lei 3.808/81) & Lei Orgânica 14.751/23',
        peso: 2.0,
        questoesQtd: 16,
        topicos: [
          {
            id: 'pmpi-estatuto-3808',
            nome: '1. Estatuto dos Policiais Militares do Piauí (Lei Estadual PI nº 3.808/1981)',
            subitens: [
              'Hierarquia, disciplina, postos e graduações, ingressos e obrigações policiais militares',
              'Direitos, prerrogativas, estabilidade, licenças, agregação e reforma na Lei PI 3.808/81',
              'Situação especial, transferência para a reserva remunerada, demissão e licenciamento',
            ],
            teoriaModuloId: 'direito-militar-estadual-14751',
            teoriaTopicoId: 'estatutos-comparados-to-pi-ce-ma',
            questoesDisciplinaId: 'direito-militar-estadual',
            leiDaCarreira: 'lei-14751-militares',
          },
          {
            id: 'pmpi-lei-14751-13967',
            nome: '2. Lei Orgânica Nacional das PMs/CBMs (14.751/23) & ADI 6.595 (13.967/19)',
            subitens: [
              'Princípios institucionais, competências, garantias e direitos previstos na Lei nº 14.751/2023',
              'Efeitos da ADI 6.595 nos regimes disciplinares estaduais',
              'Competência da Justiça Militar Estadual (Art. 125 §4º CF/88) vs. Tribunal do Júri em crimes dolosos contra a vida',
              'Dever de continência, sinais de respeito, cadeia de comando e responsabilidade disciplinar e penal militar',
            ],
            teoriaModuloId: 'direito-militar-estadual-14751',
            teoriaTopicoId: 'lei-organica-14751-2023',
            questoesDisciplinaId: 'direito-militar-estadual',
            leiDaCarreira: 'lei-14751-militares',
          },
        ],
      },
      {
        id: 'direitos-pmpi',
        nome: 'Direito Constitucional, Penal, Processo Penal & Leis Especiais',
        peso: 1.5,
        questoesQtd: 24,
        topicos: [
          {
            id: 'seguranca-publica',
            nome: '1. Direito Constitucional (Arts. 5º, 42, 125 §4º e 144) & Direitos Humanos',
            subitens: [
              'Direitos individuais, inviolabilidade domiciliar, militares dos Estados e segurança pública',
              'DUDH, Pacto de San José e Lei nº 13.060/2014 (uso diferenciado da força)',
            ],
            teoriaModuloId: 'direito-constitucional-seguranca',
            teoriaTopicoId: 'art-144-seguranca-publica',
            questoesDisciplinaId: 'constitucional',
          },
          {
            id: 'crimes-patrimonio-vida',
            nome: '2. Direito Penal, Crimes Militares (CPM) & Flagrante/CPP',
            subitens: [
              'Homicídio/feminicídio (14.994/24), furto, roubo, crimes contra a Administração Pública',
              'Prisão em flagrante, busca pessoal (Art. 244 CPP) e Art. 9º do CPM',
            ],
            teoriaModuloId: 'direito-penal-completo',
            teoriaTopicoId: 'crimes-contra-vida-feminicidio-2024',
            questoesDisciplinaId: 'dir-penal',
          },
          {
            id: 'drogas-armas-abuso',
            nome: '3. Legislação Extravagante (Drogas, Maria da Penha, Abuso e Desarmamento)',
            subitens: [
              'Lei de Drogas (Lei nº 11.343/06) e Lei Maria da Penha (Lei nº 11.340/06)',
              'Abuso de Autoridade (Lei nº 13.869/19) e Estatuto do Desarmamento (Lei nº 10.826/03)',
            ],
            teoriaModuloId: 'legislacao-penal-extravagante',
            teoriaTopicoId: 'lei-drogas-porte-trafico',
            questoesDisciplinaId: 'legislacao-especial',
          },
        ],
      },
    ],
  },

  // ==========================================================
  // 5. PMCE — POLÍCIA MILITAR DO CEARÁ (SOLDADO · IDECAN)
  // ==========================================================
  {
    id: 'pmce-soldado',
    nome: 'Polícia Militar do Estado do Ceará',
    sigla: 'PMCE',
    orgao: 'Polícia Militar do Ceará (PMCE / SSPDS-CE)',
    cargo: 'Soldado Combatente (QPPM)',
    banca: 'IDECAN',
    bancaId: 'idecan',
    linkEdital: 'https://www.idecan.org.br',
    linkPaginaOficial: 'https://www.pm.ce.gov.br',
    escolaridade: 'Ensino Médio Completo + CNH categoria B (idade 18 a 29 anos)',
    formatoProva: 'Múltipla Escolha (A, B, C, D, E)',
    regrasPontuacao: {
      totalQuestoes: 100,
      pontuacaoMaxima: 100,
      temPenalizacaoErro: false,
      fatorPenalizacao: 0,
      notaMinimaAprovacao: 50,
      temDiscursiva: false,
    },
    resumoBanca:
      'A banca IDECAN exige altíssima resistência (100 questões A–E) e domínio literal das leis estaduais cearenses: Estatuto dos Militares Estaduais do Ceará (Lei nº 13.729/2006) e Código Disciplinar da PM/BM-CE (Lei nº 13.407/2003 — atenção à decisão do STF na ADI 6.595!), além de Criminologia, Segurança Pública, História/Geografia do Ceará e Administração Pública.',
    legislacaoPrincipal: [
      'Constituição Federal de 1988 (Arts. 5º, 37, 42, 125 §4º e 144 §5º)',
      'Lei Orgânica Nacional das PMs e CBMs (Lei Federal nº 14.751/2023)',
      'Estatuto dos Militares Estaduais do Ceará (Lei Estadual CE nº 13.729/2006)',
      'Código Disciplinar da PMCE e CBMCE (Lei Estadual CE nº 13.407/2003)',
      'STF, ADI 6.595: inconstitucionalidade da Lei nº 13.967/2019',
      'Código Penal Militar (DL 1.001/69), Lei Maria da Penha e Lei de Abuso de Autoridade',
    ],
    disciplinas: [
      {
        id: 'legislacao-pmce',
        nome: 'Estatuto CE (13.729/06), Código Disciplinar (13.407/03) & Lei 14.751/23',
        peso: 2.0,
        questoesQtd: 24,
        topicos: [
          {
            id: 'pmce-estatuto-cdm',
            nome: '1. Estatuto dos Militares do Ceará (Lei 13.729/06) & Código Disciplinar (Lei 13.407/03)',
            subitens: [
              'Hierarquia, disciplina, círculos, direitos, deveres e reserva/reforma na Lei CE nº 13.729/2006',
              'Transgressões disciplinares (leve, média, grave), sanções e Conselho de Disciplina na Lei CE nº 13.407/2003',
              'Código Disciplinar do Ceará e alcance da ADI 6.595',
            ],
            teoriaModuloId: 'direito-militar-estadual-14751',
            teoriaTopicoId: 'codigo-disciplinar-ceara-13407',
            questoesDisciplinaId: 'direito-militar-estadual',
            leiDaCarreira: 'lei-14751-militares',
          },
          {
            id: 'pmce-14751-cpm',
            nome: '2. Lei Orgânica Nacional (14.751/23), CPM & CPPM',
            subitens: [
              'Princípios, competências, garantias e direitos na Lei nº 14.751/2023',
              'Crimes militares próprios/impróprios (Art. 9º CPM) e competência do Júri',
            ],
            teoriaModuloId: 'direito-militar-estadual-14751',
            teoriaTopicoId: 'lei-organica-14751-2023',
            questoesDisciplinaId: 'direito-militar-estadual',
            leiDaCarreira: 'lei-14751-militares',
          },
        ],
      },
      {
        id: 'portugues-pmce',
        nome: 'Língua Portuguesa (Padrão IDECAN)',
        peso: 1.0,
        questoesQtd: 12,
        topicos: [
          {
            id: 'interpretacao-coesao',
            nome: '1. Interpretação, Tipologia Textual & Reescrita IDECAN',
            subitens: [
              'Compreensão, inferência e interpretação de texto e tipologia discursiva IDECAN',
              'Coesão referencial e sequencial, conectivos, semântica e equivalência de sentido',
              'Acentuação gráfica, ortografia oficial e colocação pronominal (próclise, mesóclise e ênclise)',
            ],
            teoriaModuloId: 'lingua-portuguesa-completa',
            teoriaTopicoId: 'interpretacao-reescrita-coesao',
            questoesDisciplinaId: 'portugues',
          },
          {
            id: 'pmce-morfossintaxe-crase',
            nome: '2. Morfossintaxe, Concordância, Regência, Crase & Pontuação',
            subitens: [
              'Funções sintáticas, período composto por coordenação e subordinação e pontuação',
              'Concordância verbal e nominal (verbos impessoais e partícula "se")',
              'Regência verbal e nominal, pronomes relativos e emprego obrigatório/proibido da crase',
              'Vozes verbais, transposição sintática (ativa, passiva e reflexiva) e valores semânticos dos tempos verbais',
              'Uso de hífen, figuras de linguagem e vícios de linguagem cobrados em questões IDECAN',
            ],
            teoriaModuloId: 'lingua-portuguesa-completa',
            teoriaTopicoId: 'concordancia-verbal-nominal',
            questoesDisciplinaId: 'portugues',
          },
        ],
      },
      {
        id: 'rlm-adm-pmce',
        nome: 'Raciocínio Lógico, Administração Pública & Atualidades CE',
        peso: 1.0,
        questoesQtd: 20,
        topicos: [
          {
            id: 'proposicoes-tabelas',
            nome: '1. Lógica Proposicional, Combinatória & Matemática Militar',
            subitens: [
              'Lógica proposicional: tabelas-verdade, Leis de De Morgan e equivalências',
              'Conjuntos, sequências PA/PG, combinatória e probabilidade aplicada',
            ],
            teoriaModuloId: 'raciocinio-logico-matematico',
            teoriaTopicoId: 'negacao-equivalencia-de-morgan',
            questoesDisciplinaId: 'raciocinio-logico',
          },
          {
            id: 'pmce-hist-geo-ce',
            nome: '2. História, Geografia e Atualidades do Ceará',
            subitens: [
              'Abolição precoce no Ceará (1884 — Dragão do Mar), Sedição de Juazeiro e Padre Cícero',
              'Caatinga, serras úmidas, bacias do Jaguaribe/Açude Castanhão, turismo, Porto do Pecém e energias renováveis',
            ],
            teoriaModuloId: 'historia-geo-pi-ce-brasil-militar',
            teoriaTopicoId: 'historia-geo-ceara',
            questoesDisciplinaId: 'geohistoria-militar',
          },
          {
            id: 'adm-principios-atos',
            nome: '3. Noções de Direito Administrativo & Segurança Pública/SUSP',
            subitens: [
              'Princípios do LIMPE, atos administrativos, poderes e responsabilidade civil',
              'Organização administrativa e Sistema Único de Segurança Pública (Lei nº 13.675/18)',
            ],
            teoriaModuloId: 'direito-administrativo-completo',
            teoriaTopicoId: 'principios-atos-administrativos',
            questoesDisciplinaId: 'dir-administrativo',
          },
        ],
      },
      {
        id: 'direitos-pmce',
        nome: 'Direito Constitucional, Penal, Processo Penal, DH & Criminologia',
        peso: 1.5,
        questoesQtd: 44,
        topicos: [
          {
            id: 'direitos-individuais',
            nome: '1. Direito Constitucional (Art. 5º, 42, 144) & Direitos Humanos',
            subitens: [
              'Direitos e garantias individuais (art. 5º), remédios constitucionais e art. 144',
              'Tratados de Direitos Humanos, Pacto de San José e uso diferenciado da força',
            ],
            teoriaModuloId: 'direito-constitucional-seguranca',
            teoriaTopicoId: 'art-5-garantias-fundamentais',
            questoesDisciplinaId: 'constitucional',
          },
          {
            id: 'teoria-crime',
            nome: '2. Direito Penal & Processo Penal (Flagrante, Provas e Busca)',
            subitens: [
              'Teoria do crime, excludentes, homicídio/feminicídio (14.994/24), roubo e crimes funcionais',
              'Prisão em flagrante, cadeia de custódia e busca pessoal (Art. 244 CPP)',
            ],
            teoriaModuloId: 'direito-penal-completo',
            teoriaTopicoId: 'teoria-do-crime-tripartite',
            questoesDisciplinaId: 'dir-penal',
          },
          {
            id: 'pmce-criminologia-susp',
            nome: '3. Criminologia, Segurança Pública (SUSP) & Leis Penais Especiais',
            subitens: [
              'Conceito de criminologia, vitimologia, prevenção primária/secundária/terciária e teorias sociológicas',
              'Abuso de autoridade, drogas, desarmamento, tortura e crimes hediondos',
            ],
            teoriaModuloId: 'seguranca-criminologia-susp',
            teoriaTopicoId: 'criminologia-escolas-cifra-negra',
            questoesDisciplinaId: 'direitos-humanos',
          },
        ],
      },
    ],
  },
];
