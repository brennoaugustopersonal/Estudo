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
