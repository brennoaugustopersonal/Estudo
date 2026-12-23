import { Concurso } from '../types';
import { EDITAIS_POLICIAIS_DATA } from './editaisPoliciais';
import { EDITAIS_POLICIA_CIVIL_DATA } from './editaisPoliciaCivil';
import { CARREIRAS_MILITARES_DATA } from './carreirasMilitares';
import { CARREIRAS_GOVERNO_MA_DATA } from './editaisGovernoMA';
import { CARREIRAS_IMPERATRIZ_DATA } from './editaisImperatriz';
import { EDITAIS_SUTRAN_ENFERMAGEM_DATA } from './editaisSutranEnfermagem';
import { aplicarExpansaoEditais } from './editaisExpansao';
import { EDITAIS_NACIONAIS_DATA, enriquecerConcursoMetadados } from './editaisNacionais';

const CONCURSOS_BASE_DATA: Concurso[] = [
  // ==========================================================
  // 4. TRÂNSITO NACIONAL — DETRANs / AMC / SMTT / PRF
  // ==========================================================
  {
    id: 'transito-nacional',
    nome: 'Agentes de Trânsito Estaduais & Municipais (DETRANs / AMC / SMTT / PRF)',
    sigla: 'TRÂNSITO-BR',
    orgao: 'DETRANs Estaduais (DF, SP, CE, PA, BA, MG), Autarquias Municipais (AMC/SMTT) e PRF',
    cargo: 'Agente de Trânsito / Fiscal de Transportes / Policial Rodoviário',
    banca: 'CEBRASPE / FGV / FCC / VUNESP / IBFC',
    bancaId: 'cebraspe',
    linkEdital: 'https://www.gov.br/senatran/pt-br',
    linkPaginaOficial: 'https://www.gov.br/senatran/pt-br/assuntos/legislacao',
    escolaridade: 'Nível Médio ou Superior (conforme órgão) + CNH categorias AB/B',
    formatoProva: 'Múltipla Escolha (A, B, C, D, E)',
    regrasPontuacao: {
      totalQuestoes: 60,
      pontuacaoMaxima: 100,
      temPenalizacaoErro: false,
      fatorPenalizacao: 0,
      notaMinimaAprovacao: 60,
      temDiscursiva: true,
      pesoDiscursiva: 20,
    },
    resumoBanca:
      'Editais de DETRANs estaduais, autarquias de capitais (AMC, SMTT, CET) e PRF cobram o CTB em profundidade total (Leis 14.071/20, 14.229/21, 14.440/22 e 14.599/23), Resoluções CONTRAN (918/22, 973/22, 985/22 MBFT, 996/23, 1.031/26), Direção Defensiva, Primeiros Socorros, Direito Administrativo, Constitucional e Penal aplicado.',
    legislacaoPrincipal: [
      'Código de Trânsito Brasileiro (Lei nº 9.503/1997 e atualizações até Lei 14.599/2023)',
      'Resolução CONTRAN nº 918/2022 (Processo Administrativo, Multas e Notificações)',
      'Resolução CONTRAN nº 973/2022 (Regulamento de Sinalização Viária)',
      'Resolução CONTRAN nº 985/2022 (Manual Brasileiro de Fiscalização de Trânsito - MBFT)',
      'Resolução CONTRAN nº 996/2023 (Ciclomotores, Bicicletas Elétricas e Autopropelidos)',
      'Resolução CONTRAN nº 1.031/2026 (Alcoolemia e Substâncias Psicoativas)',
    ],
    disciplinas: [
      {
        id: 'ctb-especifica',
        nome: 'Legislação de Trânsito: CTB Integral & Atualizações (Lei 14.599/23)',
        peso: 3.5,
        questoesQtd: 24,
        topicos: [
          {
            id: 'ctb-snv-competencias',
            nome: '1. Sistema Nacional de Trânsito (SNT) e Repartição de Competências (Lei 14.599/23)',
            subitens: [
              'CONTRAN, CETRAN, CONTRANDIFE, SENATRAN, DETRAN, PRF, PM e Órgãos Municipais',
              'Repartição de competências fiscalizatórias entre Estados e Municípios após a Lei 14.599/23',
              'JARI, CETRAN e instâncias recursais administrativas',
            ],
            teoriaModuloId: 'ctb-legislacao-transito',
            teoriaTopicoId: 'ctb-snt-competencias-detalhadas',
            questoesDisciplinaId: 'ctb-especifica',
          },
          {
            id: 'normas-circulacao-conduta',
            nome: '2. Normas Gerais de Circulação, Conduta e Sinalização (Arts. 26–90 CTB)',
            subitens: [
              'Preferência em fluxos, uso de faixas exclusivas, ultrapassagens e conversões',
              'Velocidades máximas regulamentadas para vias urbanas (80/60/40/30) e rurais (110/100/90/60)',
              'Ordem de prevalência da sinalização e classificação (vertical, horizontal, semafórica, gestos e sonora)',
            ],
            teoriaModuloId: 'ctb-legislacao-transito',
            teoriaTopicoId: 'ctb-normas-circulacao-preferencia',
            questoesDisciplinaId: 'ctb-especifica',
          },
          {
            id: 'ctb-habilitacao-infracoes',
            nome: '3. Habilitação, Pontuação (40/30/20), Penalidades, Medidas e Crimes',
            subitens: [
              'Validade CNH (10/5/3 anos), EAR, toxicológico (Arts. 148-A / 165-B/D) e categorias A–E',
              'Infrações gravíssimas com fator multiplicador (2x, 3x, 5x, 10x, 20x, 60x) e pontuação 20/30/40',
              'Penalidades (Art. 256) vs Medidas Administrativas (Art. 269)',
              'Crimes de trânsito em espécie (Arts. 291 a 312-B do CTB)',
            ],
            teoriaModuloId: 'ctb-legislacao-transito',
            teoriaTopicoId: 'ctb-crimes-transito-302-312b',
            questoesDisciplinaId: 'ctb-especifica',
          },
        ],
      },
      {
        id: 'contran-mbft',
        nome: 'Resoluções CONTRAN, MBFT, Direção Defensiva & Primeiros Socorros',
        peso: 3.0,
        questoesQtd: 16,
        topicos: [
          {
            id: 'res-918-985-mbft',
            nome: '1. Resoluções 918/22 (Processo Adm.), 973/22 (Sinalização) e 985/22 (MBFT)',
            subitens: [
              'Notificação de Autuação em 30 dias, Defesa Prévia, identificação do condutor e prazos de decadência (180/360 dias)',
              'Manual Brasileiro de Fiscalização (MBFT): infrações concorrentes, concomitantes e sucessivas',
              'Sinalização Viária completa (Volumes I a VIII da Res. 973/22)',
            ],
            teoriaModuloId: 'contran-mbft',
            teoriaTopicoId: 'contran-985-mbft-973-sinalizacao',
            questoesDisciplinaId: 'contran-mbft',
          },
          {
            id: 'contran-996-1031-sinalizacao',
            nome: '2. Resoluções 996/23 (Mobilidade), 1.031/26 (Alcoolemia), 819 (Cadeirinha) & 882 (Pesos)',
            subitens: [
              'Distinção entre bicicleta, bicicleta elétrica, autopropelido e ciclomotor (potência, velocidade, ACC/CNH)',
              'Protocolo de fiscalização de alcoolemia e substâncias psicoativas (Res. 1.031/26)',
              'Transporte de crianças (Res. 819) e limites de pesos e dimensões (Res. 882)',
            ],
            teoriaModuloId: 'contran-mbft',
            teoriaTopicoId: 'contran-996-1031-mobilidade-alcoolemia',
            questoesDisciplinaId: 'contran-mbft',
          },
          {
            id: 'direcao-defensiva-socorros',
            nome: '3. Direção Defensiva, Mecânica Básica & Primeiros Socorros (XABCDE)',
            subitens: [
              'Elementos da direção defensiva, condições adversas e técnicas de prevenção de colisões',
              'Sistemas veiculares básicos (freios ABS, suspensão, pneus TWI, sistema elétrico)',
              'Atendimento inicial em sinistros de trânsito: sinalização da via, protocolo XABCDE e condutas proibidas',
            ],
            teoriaModuloId: 'contran-mbft',
            teoriaTopicoId: 'contran-primeiros-socorros-mecanica',
            questoesDisciplinaId: 'contran-mbft',
          },
        ],
      },
      {
        id: 'portugues',
        nome: 'Língua Portuguesa & Redação Oficial',
        peso: 1.5,
        questoesQtd: 10,
        topicos: [
          {
            id: 'interpretacao-coesao',
            nome: '1. Interpretação Textual, Tipologia, Coesão e Crase',
            subitens: [
              'Compreensão, inferência e tipologia textual (bancas FGV, CEBRASPE, FCC, VUNESP, IBFC)',
              'Reescrita de frases, conectores de coesão e emprego obrigatório/proibido da crase',
            ],
            teoriaModuloId: 'lingua-portuguesa-completa',
            teoriaTopicoId: 'interpretacao-reescrita-coesao',
            questoesDisciplinaId: 'portugues',
          },
          {
            id: 'port-transito-geral',
            nome: '2. Concordância, Regência, Pontuação e Redação Oficial',
            subitens: [
              'Concordância verbal/nominal, regência verbal e colocação pronominal',
              'Manual de Redação da Presidência da República (3ª edição): Ofício, Relatório e Padrão Oficial',
            ],
            teoriaModuloId: 'lingua-portuguesa-completa',
            teoriaTopicoId: 'port-semantica-tipologia-redacao-oficial',
            questoesDisciplinaId: 'portugues',
          },
        ],
      },
      {
        id: 'dir-administrativo',
        nome: 'Direito Administrativo, Constitucional, RLM & Informática',
        peso: 1.5,
        questoesQtd: 10,
        topicos: [
          {
            id: 'adm-principios-atos',
            nome: '1. Direito Administrativo (Poder de Polícia, Atos, Improbidade) & Constitucional (Art. 5º/37/144)',
            subitens: [
              'Poder de polícia de trânsito (autoexecutoriedade, terceirização de fiscalização — Tema 532 STF)',
              'Atos administrativos, anulação vs revogação e responsabilidade civil do Estado',
              'Art. 144 §10 (Segurança Viária) e direitos fundamentais',
            ],
            teoriaModuloId: 'direito-administrativo-completo',
            teoriaTopicoId: 'principios-atos-administrativos',
            questoesDisciplinaId: 'dir-administrativo',
          },
          {
            id: 'seguranca-redes',
            nome: '2. Raciocínio Lógico-Matemático & Noções de Informática',
            subitens: [
              'Lógica proposicional, porcentagem, regra de três e interpretação de tabelas/gráficos',
              'Segurança da informação, sistemas Windows/Linux, planilhas e sistemas de fiscalização eletrônica',
            ],
            teoriaModuloId: 'informatica-seguranca-cibernetica',
            teoriaTopicoId: 'seguranca-informacao-malware',
            questoesDisciplinaId: 'informatica',
          },
        ],
      },
    ],
  },


  // ==========================================================
  // 6. POLÍCIA PENAL — SEAP-MA & SENAPPEN FEDERAL (CEBRASPE)
  // ==========================================================
  {
    id: 'policia-penal',
    nome: 'Polícia Penal (SEAP-MA & Polícia Penal Federal / SENAPPEN)',
    sigla: 'POL-PENAL',
    orgao: 'SEAP-MA (Maranhão) e SENAPPEN / MJSP (Polícia Penal Federal)',
    cargo: 'Inspetor de Polícia Penal (MA) / Agente Federal de Execução Penal',
    banca: 'CEBRASPE / CESPE',
    bancaId: 'cebraspe',
    anoReferencia: 2020,
    linkEdital: 'https://www.cebraspe.org.br/concursos/depen_20',
    linkPaginaOficial: 'https://www.gov.br/senappen',
    escolaridade: 'Nível Médio (Federal) / Nível Superior (Estados) + CNH B',
    formatoProva: 'Certo / Errado com Penalidade',
    regrasPontuacao: {
      totalQuestoes: 120,
      pontuacaoMaxima: 120,
      temPenalizacaoErro: true,
      fatorPenalizacao: 1,
      notaMinimaAprovacao: 48,
      temDiscursiva: true,
      pesoDiscursiva: 20,
    },
    resumoBanca:
      'O CEBRASPE domina os concursos da Polícia Penal Federal (DEPEN/SENAPPEN) e Polícia Penal do Maranhão (SEAP-MA) no formato Certo/Errado (1 errada anula 1 certa). O coração da prova é a Lei de Execução Penal (LEP - Lei nº 7.210/1984 atualizada pelo Pacote Anticrime e Lei 14.843/2024), RDD, Faltas Graves, Progressão de Regime (Art. 112), Remição, Regras de Mandela/Bangkok, Lei Estadual nº 11.342/2020 (PPMA) e Sistema Penitenciário Federal (Lei nº 11.671/2008).',
    legislacaoPrincipal: [
      'Lei de Execução Penal — LEP (Lei Federal nº 7.210/1984 atualizada pelo Pacote Anticrime e Lei 14.843/2024)',
      'Constituição Federal (EC nº 104/2019 — Criação da Polícia Penal no Art. 144, § 5º-A)',
      'Lei Estadual nº 11.342/2020 (Polícia Penal do Maranhão) e Lei nº 9.664/2012 (Lei Penitenciária MA)',
      'Lei nº 11.671/2008 e Decreto nº 6.049/2007 (Sistema Penitenciário Federal)',
      'Regras Mínimas da ONU para Tratamento de Presos (Regras de Mandela) e Regras de Bangkok',
    ],
    disciplinas: [
      {
        id: 'execucao-penal',
        nome: 'Lei de Execução Penal (LEP) & Legislação Penitenciária',
        peso: 3.5,
        questoesQtd: 45,
        topicos: [
          {
            id: 'lep-assistencias-trabalho',
            nome: '1. Objeto da LEP, Classificação (DNA Art. 9º-A), 6 Assistências e Trabalho Prisional',
            subitens: [
              'Aplicação a preso provisório e condenado na Justiça Militar/Eleitoral (Art. 2º parágrafo único)',
              'Identificação obrigatória do perfil genético (DNA — Art. 9º-A) e recusa como falta grave',
              '6 Assistências ao preso e ao egresso (1 ano após liberação — Art. 11 e 26)',
              'Trabalho do preso (fora da CLT, remuneração >= 3/4 SM; facultativo para preso provisório)',
            ],
            teoriaModuloId: 'execucao-penal',
            teoriaTopicoId: 'lep-orgaos-classificacao-assistencias',
            questoesDisciplinaId: 'execucao-penal',
          },
          {
            id: 'lep-disciplina-rdd',
            nome: '2. Disciplina, Faltas Graves (Art. 50), Sanções e RDD Atualizado (Art. 52 LEP)',
            subitens: [
              'Rol de faltas graves no regime fechado e no aberto; aplicação subsidiária aos provisórios',
              'Competência do Diretor (advertência, suspensão e isolamento até 30d; preventivo até 10d) vs Juiz (RDD)',
              'RDD após Pacote Anticrime: duração de até 2 anos (renovável), visitas quinzenais 2 pessoas, banho de sol 2h',
              'Súmulas 526, 533, 534 e 535 do STJ sobre falta grave',
            ],
            teoriaModuloId: 'execucao-penal',
            teoriaTopicoId: 'lep-faltas-sancoes-rdd',
            questoesDisciplinaId: 'execucao-penal',
          },
          {
            id: 'lep-progressao-remicao',
            nome: '3. Progressão (Art. 112 — 16% a 70%), Remição e Lei nº 14.843/2024',
            subitens: [
              'Tabela completa de progressão de regime (16%, 20%, 25%, 30%, 40%, 50%, 60%, 70%) e regra da gestante (1/8)',
              'Remição por trabalho (3 dias = 1), estudo (12h = 1), conclusão (+1/3) e perda de até 1/3 por falta grave',
              'Restrições da Lei nº 14.843/2024: saída temporária e exame criminológico obrigatório na progressão',
              'Estabelecimentos penais (Penitenciária, Colônia, Casa do Albergado, RDD, Cadeia Pública)',
            ],
            teoriaModuloId: 'execucao-penal',
            teoriaTopicoId: 'lep-progressao-remicao-saida',
            questoesDisciplinaId: 'execucao-penal',
          },
          {
            id: 'pp-sistema-federal-ma',
            nome: '4. Sistema Penitenciário Federal (Lei 11.671/08) & Polícia Penal MA (Lei 11.342/20)',
            subitens: [
              'EC nº 104/2019 (Art. 144 §5º-A): Polícias Penais e atribuição de segurança dos estabelecimentos penais',
              'Presídios Federais: prazo de permanência até 3 anos (renovável) e isolamento preventivo',
              'Lei Estadual nº 11.342/2020 (Polícia Penal MA) e Lei Penitenciária Estadual (9.664/12)',
            ],
            teoriaModuloId: 'execucao-penal',
            teoriaTopicoId: 'policia-penal-ma-federal-mandela',
            questoesDisciplinaId: 'execucao-penal',
          },
        ],
      },
      {
        id: 'direitos-humanos',
        nome: 'Direitos Humanos, Regras de Mandela & Regras de Bangkok',
        peso: 2.0,
        questoesQtd: 18,
        topicos: [
          {
            id: 'mandela-bangkok',
            nome: '1. Regras de Mandela (ONU) e Regras de Bangkok (Mulheres Presas)',
            subitens: [
              'Proibição de confinamento solitário indefinido ou prolongado (>15 dias) e celas escuras',
              'Proibição de revista íntima vexatória e acesso à saúde independente pela equipe médica',
              'Regras de Bangkok: gestantes/lactantes, proibição de algemas no parto (Art. 292 CPP e SV 11 STF)',
            ],
            teoriaModuloId: 'direitos-humanos-completo',
            teoriaTopicoId: 'dh-regras-mandela-bangkok-uso-forca',
            questoesDisciplinaId: 'direitos-humanos',
          },
          {
            id: 'dh-tratados-dudh-edital',
            nome: '2. DUDH (1948), Pacto de San José & Uso Progressivo da Força (Lei 13.060/14)',
            subitens: [
              'Hierarquia constitucional e supralegal dos tratados internacionais no STF',
              'Convenção contra a Tortura da ONU e Protocolo Facultativo',
              'Uso diferenciado da força em escolta, intervenção tática e contenção de motins',
            ],
            teoriaModuloId: 'direitos-humanos-completo',
            teoriaTopicoId: 'tratados-dudh-pacto-san-jose',
            questoesDisciplinaId: 'direitos-humanos',
          },
        ],
      },
      {
        id: 'dir-penal',
        nome: 'Direito Penal, Processual Penal, Constitucional & Administrativo',
        peso: 2.0,
        questoesQtd: 32,
        topicos: [
          {
            id: 'crimes-execucao-tortura',
            nome: '1. Tortura (9.455/97), Hediondos (8.072/90), ORCRIM (12.850/13) & Abuso de Autoridade',
            subitens: [
              'Tortura-castigo e omissão imprópria do agente custodiador (perda automática do cargo)',
              'Rol atualizado de crimes hediondos e equiparados',
              'Fuga de preso, arrebatamento, corrupção e ingresso ilícito de celular em presídio (Art. 349-A CP)',
            ],
            teoriaModuloId: 'legislacao-penal-extravagante',
            teoriaTopicoId: 'leg-interceptacao-9296-tortura-9455',
            questoesDisciplinaId: 'legislacao-especial',
          },
          {
            id: 'dir-constitucional-pp',
            nome: '2. Direito Constitucional (Arts. 5º, 37, 144) & Direito Administrativo',
            subitens: [
              'Direitos do preso (Art. 5º XLVI a LXVII CF/88) e individualização da pena',
              'Poder disciplinar, atos administrativos, responsabilidade civil do Estado por morte de detento (STF Tema 592)',
              'Regime dos agentes públicos (Lei 8.112/90 na Federal / Lei 6.107/94 na SEAP-MA)',
            ],
            teoriaModuloId: 'direito-administrativo-completo',
            teoriaTopicoId: 'responsabilidade-civil-estado',
            questoesDisciplinaId: 'dir-administrativo',
          },
        ],
      },
      {
        id: 'portugues',
        nome: 'Conhecimentos Básicos (Português CEBRASPE, RLM & Informática)',
        peso: 1.5,
        questoesQtd: 25,
        topicos: [
          {
            id: 'interpretacao-coesao',
            nome: '1. Língua Portuguesa & Redação Oficial CEBRASPE',
            subitens: [
              'Compreensão textual, reescrita frasal e coesão',
              'Crase, pontuação, concordância, regência e Manual de Redação da Presidência',
            ],
            teoriaModuloId: 'lingua-portuguesa-completa',
            teoriaTopicoId: 'interpretacao-reescrita-coesao',
            questoesDisciplinaId: 'portugues',
          },
          {
            id: 'proposicoes-tabelas',
            nome: '2. Raciocínio Lógico & Noções de Informática',
            subitens: [
              'Proposições, negação, equivalência lógica e problemas aritméticos/conjuntos',
              'Segurança da informação, sistemas operacionais, planilhas e redes',
            ],
            teoriaModuloId: 'raciocinio-logico-matematico',
            teoriaTopicoId: 'negacao-equivalencia-de-morgan',
            questoesDisciplinaId: 'raciocinio-logico',
          },
        ],
      },
    ],
  },

];

export const CONCURSOS_DATA: Concurso[] = [
  ...EDITAIS_POLICIAIS_DATA,
  ...aplicarExpansaoEditais([
    ...CONCURSOS_BASE_DATA,
    ...EDITAIS_SUTRAN_ENFERMAGEM_DATA,
  ]),
  ...EDITAIS_POLICIA_CIVIL_DATA,
  ...CARREIRAS_MILITARES_DATA,
  ...EDITAIS_NACIONAIS_DATA,
  ...CARREIRAS_GOVERNO_MA_DATA,
  ...CARREIRAS_IMPERATRIZ_DATA,
].map(enriquecerConcursoMetadados);
