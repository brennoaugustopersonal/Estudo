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
];
