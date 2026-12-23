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
  // 2. GMI — GUARDA MUNICIPAL DE IMPERATRIZ (FSADU)
  // ==========================================================
  {
    id: 'gmi-imperatriz',
    nome: 'Prefeitura Municipal de Imperatriz - MA',
    sigla: 'GMI',
    orgao: 'Secretaria Municipal de Segurança Pública de Imperatriz',
    cargo: 'Guarda Municipal de Imperatriz (GMI)',
    banca: 'FSADU - Fundação Sousândrade',
    bancaId: 'fsadu',
    anoReferencia: 2019,
    linkEdital: 'https://www.sousandrade.org.br/concursos/imperatriz2019',
    linkPaginaOficial: 'https://www.sousandrade.org.br',
    totalVagas: '60 vagas (30 imediatas e 30 de cadastro de reserva)',
    escolaridade: 'Nível Médio Completo + CNH categoria AB',
    remuneracao: 'R$ 1.800,00 de vencimento base no edital de 2019',
    formatoProva: 'Múltipla Escolha (A, B, C, D)',
    regrasPontuacao: {
      totalQuestoes: 40,
      pontuacaoMaxima: 100,
      temPenalizacaoErro: false,
      fatorPenalizacao: 0,
      notaMinimaAprovacao: 50,
      temDiscursiva: false,
    },
    resumoBanca:
      'A Fundação Sousândrade (FSADU) adota questões objetivas de múltipla escolha diretas com 4 ou 5 alternativas. A prova é caracterizada pela cobrança literal de legislação (leis municipais e federais com transcrição quase idêntica do artigo), pegadinhas de prazos administrativos, gramática normativa estrita com foco em regência/crase/concordância e questões contextualizadas com a história e geografia de Imperatriz e da Região Tocantina.',
    legislacaoPrincipal: [
      'Constituição Federal de 1988 (Art. 5º, Art. 37 e Art. 144, § 8º - Guardas Municipais)',
      'Estatuto Geral das Guardas Municipais (Lei Federal nº 13.022/2014)',
      'Estatuto do Desarmamento e porte de arma para guardas (Lei nº 10.826/2003, ADPF 995 e RE 608.588 STF)',
      'Estatuto do Servidor Público Municipal Efetivo de Imperatriz (Lei Municipal nº 1.593/2015)',
      'Lei Orgânica do Município de Imperatriz e Código de Posturas',
      'História e Geografia do Município de Imperatriz e do Estado do Maranhão',
      'Declaração Universal dos Direitos Humanos e Lei nº 13.060/2014',
    ],
    disciplinas: [
      {
        id: 'portugues-gmi',
        nome: 'Língua Portuguesa',
        peso: 2.5,
        questoesQtd: 10,
        topicos: [
          {
            id: 'interpretacao-coesao',
            nome: '1. Interpretação de Textos, Tipologia e Coesão (Padrão FSADU)',
            subitens: [
              'Compreensão literal e inferencial de textos informativos e dissertativos',
              'Valores semânticos de conjunções coordenativas e subordinativas',
              'Coesão referencial (pronomes e sinônimos) e sentido contextual de palavras',
            ],
            teoriaModuloId: 'lingua-portuguesa-completa',
            teoriaTopicoId: 'interpretacao-reescrita-coesao',
            questoesDisciplinaId: 'portugues',
          },
          {
            id: 'crase-fsadu',
            nome: '2. Emprego do Sinal Indicativo de Crase',
            subitens: [
              'Regência verbal e nominal nos textos oficiais',
              'Casos obrigatórios, proibidos e facultativos em enunciados curtos',
              'Preenchimento de lacunas com opções a, à, as, às',
            ],
            teoriaModuloId: 'lingua-portuguesa-completa',
            teoriaTopicoId: 'crase-regras-ouro',
            questoesDisciplinaId: 'portugues',
          },
          {
            id: 'gramatica-normativa',
            nome: '3. Ortografia Oficial, Acentuação, Concordância e Regência',
            subitens: [
              'Acentuação gráfica (Novo Acordo Ortográfico) e regras de oxítonas/paroxítonas/hiatos',
              'Concordância verbal (verbo haver impessoal, sujeito composto) e concordância nominal',
              'Regência verbal/nominal, pontuação e colocação pronominal',
            ],
            teoriaModuloId: 'lingua-portuguesa-completa',
            teoriaTopicoId: 'ortografia-acentuacao-colocacao-pronominal',
            questoesDisciplinaId: 'portugues',
          },
        ],
      },
      {
        id: 'especifica-gmi',
        nome: 'Legislação Específica da Guarda Municipal (Lei 13.022/14 & STF)',
        peso: 3.0,
        questoesQtd: 12,
        topicos: [
          {
            id: 'lei-13022',
            nome: '1. Estatuto Geral das Guardas Municipais (Lei Federal nº 13.022/2014)',
            subitens: [
              'Os 5 princípios mínimos de atuação (Art. 3º: Direitos Humanos, Vida, Preventivo, Evolução Social, Força)',
              'Competência geral (bens, serviços e instalações) e 18 competências específicas (Art. 5º)',
              'Requisitos de criação, investidura (idade mínima 18, escolaridade, idoneidade) e capacitação (Art. 10–12)',
              'Controle interno (Corregedoria) e controle externo (Ouvidoria independente)',
            ],
            teoriaModuloId: 'estatuto-guardas-13022',
            teoriaTopicoId: 'guardas-principios-competencias',
            questoesDisciplinaId: 'especifica-gmi',
          },
          {
            id: 'gmi-porte-susp-stf',
            nome: '2. Porte de Arma, Integração ao SUSP (ADPF 995) e Poder de Polícia (RE 608.588)',
            subitens: [
              'Porte de arma de fogo para Guardas Municipais independentemente do nº de habitantes (ADC 38 / ADI 5538)',
              'Guarda Municipal como integrante do SUSP (ADPF 995 STF)',
              'Constitucionalidade do policiamento ostensivo comunitário municipal (RE 608.588 STF — 2025)',
              'Competência de trânsito municipal compartilhada (Tema 472 STF)',
            ],
            teoriaModuloId: 'estatuto-guardas-13022',
            teoriaTopicoId: 'gmi-stf-re608588-poder-policia-2025',
            questoesDisciplinaId: 'especifica-gmi',
          },
        ],
      },
      {
        id: 'legislacao-imperatriz',
        nome: 'Legislação Municipal de Imperatriz (Lei nº 1.593/2015 & Lei Orgânica)',
        peso: 2.0,
        questoesQtd: 6,
        topicos: [
          {
            id: 'lei-municipal-844',
            nome: '1. Estatuto dos Servidores de Imperatriz (Lei Municipal nº 1.593/2015)',
            subitens: [
              'Seis formas de provimento (art. 8º) e oito de vacância (art. 32)',
              'Prazos críticos: posse em até 30 dias e exercício em até 5 dias úteis',
              'Estágio probatório (36 meses), direitos, vantagens, licenças e afastamentos',
            ],
            teoriaModuloId: 'legislacao-municipal-imperatriz',
            teoriaTopicoId: 'estatuto-imperatriz-prazos',
            questoesDisciplinaId: 'legislacao-imperatriz',
          },
          {
            id: 'itz-lei-organica-pad',
            nome: '2. Regime Disciplinar, PAD (Lei 1.593/15), Lei Orgânica e Código de Posturas',
            subitens: [
              'Deveres, proibições, acumulação de cargos e responsabilidade civil/penal/administrativa',
              'Penalidades: advertência, suspensão (até 3 dias, art. 110) e demissão',
              'Sindicância (30 dias) e PAD (60 dias), cada um prorrogável uma única vez',
              'Lei Orgânica de Imperatriz e poder de polícia sanitário, urbanístico e de posturas',
            ],
            teoriaModuloId: 'legislacao-municipal-imperatriz',
            teoriaTopicoId: 'regime-disciplinar-pad-imperatriz',
            questoesDisciplinaId: 'legislacao-imperatriz',
          },
        ],
      },
      {
        id: 'geohistoria-imperatriz',
        nome: 'História e Geografia de Imperatriz e do Maranhão',
        peso: 2.0,
        questoesQtd: 5,
        topicos: [
          {
            id: 'imperatriz-formacao',
            nome: '1. Formação Histórica, Fundação (1852), Economia e Geografia de Imperatriz',
            subitens: [
              'Fundação por Frei Manoel Procópio do Coração de Maria (16 de julho de 1852 — Santa Teresa do Tocantins)',
              'Elevação à cidade (1924) e emancipação político-administrativa',
              'Ciclos econômicos: navegação no Rio Tocantins, arroz, madeira, garimpo de Serra Pelada e Suzano/celulose',
              'Localização geográfica, rodovias (BR-010 Belém-Brasília, BR-222), Ferrovia Norte-Sul e bacia do Tocantins',
            ],
            teoriaModuloId: 'historia-geo-imperatriz-ma',
            teoriaTopicoId: 'fundacao-imperatriz',
            questoesDisciplinaId: 'geohistoria-imperatriz',
          },
          {
            id: 'ma-historia-geografia',
            nome: '2. História, Cultura e Geografia Física do Maranhão',
            subitens: [
              'França Equinocial (1612), Invasão Holandesa, Revolta de Beckman (1684) e Balaiada (1838–1841)',
              'Biomas de transição maranhenses (Amazônia, Cerrado e Caatinga/Cocais)',
              'Hidrografia: Bacias do Mearim, Itapecuru, Munim, Parnaíba e Tocantins',
            ],
            teoriaModuloId: 'historia-geo-imperatriz-ma',
            teoriaTopicoId: 'geo-logistica-maranhao-tocantina',
            questoesDisciplinaId: 'geohistoria-imperatriz',
          },
        ],
      },
      {
        id: 'dir-constitucional',
        nome: 'Noções de Direito Constitucional, Administrativo, Penal & DH',
        peso: 1.5,
        questoesQtd: 4,
        topicos: [
          {
            id: 'direitos-individuais',
            nome: '1. Art. 5º e Art. 144 da CF/88 & Direitos Humanos',
            subitens: [
              'Direitos individuais, inviolabilidade domiciliar, prisão e garantias do preso',
              'Art. 144 §8º CF (Guardas Municipais) e Declaração Universal dos Direitos Humanos',
              'Uso progressivo da força e Lei nº 13.060/2014',
            ],
            teoriaModuloId: 'direito-constitucional-seguranca',
            teoriaTopicoId: 'art-144-seguranca-publica',
            questoesDisciplinaId: 'constitucional',
          },
          {
            id: 'adm-principios-atos',
            nome: '2. Noções de Direito Administrativo, Penal e Leis Especiais',
            subitens: [
              'Princípios da Administração (LIMPE) e Poder de Polícia municipal',
              'Noções de crime, legítima defesa (Art. 25 CP) e crimes contra a Administração Pública',
              'Lei de Abuso de Autoridade (13.869/19), Estatuto do Desarmamento e Maria da Penha',
            ],
            teoriaModuloId: 'direito-administrativo-completo',
            teoriaTopicoId: 'principios-atos-administrativos',
            questoesDisciplinaId: 'dir-administrativo',
          },
        ],
      },
      {
        id: 'informatica-gmi',
        nome: 'Noções de Informática',
        peso: 1.0,
        questoesQtd: 3,
        topicos: [
          {
            id: 'windows-office',
            nome: '1. Ambiente Windows, Pacote Office/LibreOffice, Internet e Segurança',
            subitens: [
              'Atalhos de teclado no Windows e gerenciamento de pastas/arquivos',
              'Word/Writer e Excel/Calc: formatação básica e fórmulas essenciais',
              'Navegadores, correio eletrônico e prevenção contra phishing e malwares',
            ],
            teoriaModuloId: 'informatica-seguranca-cibernetica',
            teoriaTopicoId: 'sistemas-operacionais-office-backup',
            questoesDisciplinaId: 'informatica',
          },
          {
            id: 'seguranca-redes',
            nome: '2. Redes de Computadores, Navegadores e Segurança Cibernética',
            subitens: [
              'Correio eletrônico, navegadores (Chrome/Edge), cookies, histórico e navegação anônima',
              'Pragas virtuais (phishing, ransomware, worm, cavalo de troia) e backup em nuvem',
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
  // 3. SETRAN-ITZ — AGENTE DE TRÂNSITO DE IMPERATRIZ (FSADU)
  // ==========================================================
  {
    id: 'transito-imperatriz',
    nome: 'Prefeitura Municipal de Imperatriz - MA',
    sigla: 'SETRAN-ITZ',
    orgao: 'Secretaria Municipal de Trânsito e Transportes de Imperatriz (SETRAN)',
    cargo: 'Agente de Trânsito',
    banca: 'FSADU - Fundação Sousândrade',
    bancaId: 'fsadu',
    anoReferencia: 2019,
    linkEdital: 'https://www.sousandrade.org.br/concursos/imperatriz2019',
    linkPaginaOficial: 'https://www.sousandrade.org.br',
    totalVagas: '40 vagas (20 imediatas e 20 de cadastro de reserva)',
    escolaridade: 'Nível Médio Completo + CNH categoria AB definitiva',
    remuneracao: 'R$ 1.800,00 de vencimento base no edital de 2019',
    formatoProva: 'Múltipla Escolha (A, B, C, D)',
    regrasPontuacao: {
      totalQuestoes: 40,
      pontuacaoMaxima: 100,
      temPenalizacaoErro: false,
      fatorPenalizacao: 0,
      notaMinimaAprovacao: 50,
      temDiscursiva: false,
    },
    resumoBanca:
      'Para Agente de Trânsito, a FSADU concentra mais de 45% do peso da prova no Código de Trânsito Brasileiro (CTB). A banca formula itens cobrando categoricamente a distinção entre penalidades (competência da autoridade de trânsito) e medidas administrativas (aplicáveis pelo agente no ato da abordagem), valores de multas, gradação da suspensão do direito de dirigir e normas gerais de circulação.',
    legislacaoPrincipal: [
      'Código de Trânsito Brasileiro (Lei Federal nº 9.503/1997 atualizada até Lei 14.599/2023)',
      'Resoluções do CONTRAN (918/22, 973/22, 985/22 MBFT, 996/23, 1.031/26)',
      'Manual Brasileiro de Fiscalização de Trânsito (MBFT)',
      'Estatuto do Servidor Público Municipal Efetivo de Imperatriz (Lei Municipal nº 1.593/2015)',
      'História e Geografia de Imperatriz',
    ],
    disciplinas: [
      {
        id: 'ctb-especifica',
        nome: 'Legislação de Trânsito: Código de Trânsito Brasileiro (CTB Integral)',
        peso: 4.0,
        questoesQtd: 18,
        topicos: [
          {
            id: 'ctb-snv-competencias',
            nome: '1. Sistema Nacional de Trânsito (SNT) & Competências Municipais (Art. 24 CTB)',
            subitens: [
              'Órgãos normativos (CONTRAN, CETRAN, CONTRANDIFE) vs executivos e rodoviários',
              'Competências privativas e concorrentes dos órgãos municipais (SETRAN) após Lei 14.599/23',
              'JARI e competências de julgamento de recursos administrativos',
            ],
            teoriaModuloId: 'ctb-legislacao-transito',
            teoriaTopicoId: 'snt-competencias-municipais-art24',
            questoesDisciplinaId: 'ctb-especifica',
          },
          {
            id: 'normas-circulacao-conduta',
            nome: '2. Normas Gerais de Circulação e Conduta (Arts. 26 a 67 CTB)',
            subitens: [
              'Preferência em cruzamentos não sinalizados (rodovia, rotatória, direita)',
              'Veículos de emergência, socorro e fiscalização (prioridade, livre circulação, estacionamento e parada)',
              'Normas de ultrapassagem pela esquerda, uso de luzes, farol baixo diurno e velocidades das vias urbanas/rurais',
              'Circulação de pedestres, ciclistas e regras específicas de condução de motocicletas',
            ],
            teoriaModuloId: 'ctb-legislacao-transito',
            teoriaTopicoId: 'normas-circulacao-conduta-ctb',
            questoesDisciplinaId: 'ctb-especifica',
          },
          {
            id: 'ctb-sinalizacao-processo',
            nome: '3. Sinalização Viária, Habilitação (CNH/PPD) e Pontuação (20/30/40)',
            subitens: [
              'Ordem de prevalência da sinalização (Art. 89: Ordens do agente > Semáforo > Demais sinais)',
              'Categorias da CNH (A, B, C, D, E), validade (10/5/3 anos — Lei 14.071/20) e exame toxicológico',
              'Regra escalonada de pontos para suspensão (20, 30 ou 40 pontos em 12 meses)',
              'Auto de Infração de Trânsito (AIT), notificações (30 dias para expedição) e conversão em advertência (Art. 267)',
            ],
            teoriaModuloId: 'ctb-legislacao-transito',
            teoriaTopicoId: 'habilitacao-pontuacao-processo-administrativo',
            questoesDisciplinaId: 'ctb-especifica',
          },
          {
            id: 'penalidades-medidas',
            nome: '4. Penalidades (Art. 256) vs Medidas Administrativas (Art. 269)',
            subitens: [
              'Diferença dogmática: Penalidade (Autoridade de Trânsito) vs Medida Administrativa (Agente na abordagem)',
              'Retenção vs Remoção do veículo (restituição, liberação e prazo para regularização no local)',
              'Recolhimento da CNH/PPD/ACC e recolhimento do CRLV-e',
              'Suspensão (prazos mínimos/máximos) e Cassação do documento de habilitação',
            ],
            teoriaModuloId: 'ctb-legislacao-transito',
            teoriaTopicoId: 'ctb-penalidades-medidas-adm',
            questoesDisciplinaId: 'ctb-especifica',
          },
          {
            id: 'infracoes-crime-transito',
            nome: '5. Infrações em Espécie, Alcoolemia (165 / 165-A) e Crimes de Trânsito (302–312-B)',
            subitens: [
              'Gradação das infrações (Gravíssima 7pts, Grave 5pts, Média 4pts, Leve 3pts) e fatores multiplicadores',
              'Alcoolemia administrativa (Art. 165), recusa ao teste (Art. 165-A / Tema 1.079 STF) e crime (Art. 306)',
              'Homicídio culposo e lesão corporal no trânsito (qualificados pela embriaguez — vedação de fiança/substituição)',
              'Omissão de socorro (Art. 304), fuga do local (Art. 305) e racha (Art. 308)',
            ],
            teoriaModuloId: 'ctb-legislacao-transito',
            teoriaTopicoId: 'ctb-alcool-recusa-crimes',
            questoesDisciplinaId: 'ctb-especifica',
          },
        ],
      },
      {
        id: 'contran-mbft',
        nome: 'Resoluções CONTRAN, MBFT & Direção Defensiva',
        peso: 2.0,
        questoesQtd: 6,
        topicos: [
          {
            id: 'res-918-985-mbft',
            nome: '1. Resoluções 918/22 (Multas), 973/22 (Sinalização), 985/22 (MBFT) e 996/23',
            subitens: [
              'Processo administrativo na Res. 918/22, indicação de real infrator (30 dias) e SNE (40% desconto)',
              'Regras do MBFT (Res. 985/22): infrações simultâneas concorrentes vs concomitantes',
              'Diferenciação entre bicicletas elétricas, autopropelidos e ciclomotores (Res. 996/23) e alcoolemia (Res. 1.031/26)',
            ],
            teoriaModuloId: 'contran-mbft',
            teoriaTopicoId: 'contran-918-processo-adm',
            questoesDisciplinaId: 'contran-mbft',
          },
          {
            id: 'direcao-defensiva-socorros',
            nome: '2. Direção Defensiva, Mecânica Básica & Primeiros Socorros no Trânsito',
            subitens: [
              'Elementos da direção defensiva (Chave, Atenção, Previsão, Decisão, Habilidade) e condições adversas',
              'Tipos de colisão, aquaplanagem e cálculo de distância de reação/frenagem/parada',
              'Sinalização de sinistros e condutas obrigatórias vs proibidas em primeiros socorros (XABCDE)',
            ],
            teoriaModuloId: 'contran-mbft',
            teoriaTopicoId: 'direcao-defensiva-primeiros-socorros',
            questoesDisciplinaId: 'contran-mbft',
          },
        ],
      },
      {
        id: 'portugues-transito',
        nome: 'Língua Portuguesa (FSADU)',
        peso: 2.5,
        questoesQtd: 10,
        topicos: [
          {
            id: 'crase-transito',
            nome: '1. Emprego da Crase, Regência e Concordância',
            subitens: [
              'Regência e crase aplicadas a notificações e autos de infração',
              'Concordância verbal (verbo haver e partícula se) e concordância nominal',
              'Substituição de termos femininos/masculinos e preenchimento de lacunas',
            ],
            teoriaModuloId: 'lingua-portuguesa-completa',
            teoriaTopicoId: 'crase-regras-ouro',
            questoesDisciplinaId: 'portugues',
          },
          {
            id: 'interpretacao-coesao',
            nome: '2. Interpretação Textual, Pontuação e Ortografia Oficial',
            subitens: [
              'Compreensão de textos, semântica e conectivos lógicos/textuais',
              'Pontuação sintática (vírgula, ponto e vírgula, dois-pontos)',
              'Acentuação gráfica e classes de palavras',
            ],
            teoriaModuloId: 'lingua-portuguesa-completa',
            teoriaTopicoId: 'interpretacao-reescrita-coesao',
            questoesDisciplinaId: 'portugues',
          },
        ],
      },
      {
        id: 'geohistoria-transito',
        nome: 'História e Geografia de Imperatriz & Legislação Municipal',
        peso: 2.0,
        questoesQtd: 6,
        topicos: [
          {
            id: 'malha-urbana-itz',
            nome: '1. Malha Urbana, Eixos Viários e História/Geografia de Imperatriz',
            subitens: [
              'Fundação histórica (Frei Manoel Procópio - 1852) e formação econômica regional',
              'Principais eixos viários: BR-010, Av. Bernardo Sayão, Av. Getúlio Vargas, Av. Dorgival Pinheiro de Sousa',
              'Mobilidade urbana, transporte de cargas e bacia hidrográfica do Rio Tocantins',
            ],
            teoriaModuloId: 'historia-geo-imperatriz-ma',
            teoriaTopicoId: 'mobilidade-urbana-biomas-maranhao',
            questoesDisciplinaId: 'geohistoria-imperatriz',
          },
          {
            id: 'lei-municipal-844',
            nome: '2. Estatuto dos Servidores de Imperatriz (Lei Municipal nº 1.593/2015)',
            subitens: [
              'Provimento, posse (30 dias), exercício (5 dias úteis) e estágio probatório',
              'Deveres, proibições e penalidades disciplinares (advertência, suspensão e demissão)',
              'Prazos do PAD e garantias do agente público efetivo',
            ],
            teoriaModuloId: 'legislacao-municipal-imperatriz',
            teoriaTopicoId: 'estatuto-imperatriz-prazos',
            questoesDisciplinaId: 'legislacao-imperatriz',
          },
        ],
      },
    ],
  },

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

  // ==========================================================
  // 7. PF — AGENTE DE POLÍCIA FEDERAL (BLOCOS I, II e III)
  // ==========================================================
  {
    id: 'pf-agente',
    nome: 'Polícia Federal (PF)',
    sigla: 'PF',
    orgao: 'Departamento de Polícia Federal — Ministério da Justiça e Segurança Pública',
    cargo: 'Agente de Polícia Federal',
    banca: 'CEBRASPE / CESPE',
    bancaId: 'cebraspe',
    anoReferencia: 2021,
    linkEdital: 'https://www.cebraspe.org.br/concursos/pf_21',
    linkPaginaOficial: 'https://www.gov.br/pf',
    escolaridade: 'Nível Superior em qualquer área de formação + CNH categoria B',
    formatoProva: 'Certo / Errado com Penalidade',
    regrasPontuacao: {
      totalQuestoes: 120,
      pontuacaoMaxima: 120,
      temPenalizacaoErro: true,
      fatorPenalizacao: 1,
      notaMinimaAprovacao: 48,
      temDiscursiva: true,
      pesoDiscursiva: 13,
    },
    resumoBanca:
      'Prova padrão CEBRASPE de 120 itens Certo/Errado (1 erro anula 1 acerto) dividida em 3 Blocos eliminatórios: Bloco I (60 itens: Português, Direitos Adm/Const/Penal/CPP/Esp., RLM, Estatística), Bloco II (36 itens: Informática Avançada, Redes, Banco de Dados, Python/R, Big Data, Segurança) e Bloco III (24 itens: Contabilidade Geral). Informática + Contabilidade correspondem a 50% de toda a prova!',
    legislacaoPrincipal: [
      'Constituição Federal (Art. 144, § 1º — Atribuições da Polícia Federal, Art. 109 — Competência Justiça Federal)',
      'Lei das Sociedades por Ações (Lei nº 6.404/1976) e Pronunciamentos Contábeis (CPC 00, 01, 03, 04, 16, 25, 27)',
      'Lei de Lavagem de Dinheiro (Lei nº 9.613/1998) e Organizações Criminosas (Lei nº 12.850/2013)',
      'Lei de Interceptação Telefônica (Lei nº 9.296/1996) e Lei de Drogas (Lei nº 11.343/2006)',
      'Código Penal, Código de Processo Penal e Lei nº 8.112/1990 (Regime Jurídico Único)',
    ],
    disciplinas: [
      {
        id: 'ti-avancada-pf',
        nome: 'Bloco II · Informática Avançada PF (36 itens — 30% da Prova)',
        peso: 1.0,
        questoesQtd: 36,
        topicos: [
          {
            id: 'ti-bd-sql-normalizacao',
            nome: '1. Banco de Dados Relacional (MER/DER), Normalização (1FN–BCNF), SQL e NoSQL',
            subitens: [
              'Modelagem Conceitual (MER/DER), chaves primárias, estrangeiras e integridade referencial',
              'Formas Normais (1FN, 2FN, 3FN e Boyce-Codd) para eliminação de anomalias',
              'SQL Avançado: SELECT, INNER/LEFT/RIGHT JOIN, GROUP BY, HAVING, subqueries e DDL/DML',
              'Propriedades ACID das transações, Data Warehouse (OLAP/OLTP, Star/Snowflake) e NoSQL (Documentos, Grafos, Chave-Valor)',
            ],
            teoriaModuloId: 'ti-avancada-pf',
            teoriaTopicoId: 'ti-pf-bd-sql-acid',
            questoesDisciplinaId: 'ti-avancada-pf',
          },
          {
            id: 'ti-redes-python-ml',
            nome: '2. Redes de Computadores: Modelo OSI, Arquitetura TCP/IP, Portas e IPv4/CIDR',
            subitens: [
              'Comparativo camadas OSI (7) vs TCP/IP (4) e encapsulamento (Segmento, Pacote, Quadro)',
              'Protocolos e portas padrão: HTTP(80), HTTPS(443), SSH(22), DNS(53), SMTP/IMAP, DHCP e ARP',
              'Endereçamento IPv4, máscaras de sub-rede, notação CIDR (/24, /26, /28), NAT e IPv6',
              'Equipamentos (Switch Camada 2 vs Roteador Camada 3), VLANs e VPN (IPsec)',
            ],
            teoriaModuloId: 'ti-avancada-pf',
            teoriaTopicoId: 'ti-pf-redes-osi-tcpip-cidr',
            questoesDisciplinaId: 'ti-avancada-pf',
          },
          {
            id: 'ti-python-bigdata-cripto',
            nome: '3. Programação Python & R, Ciência de Dados, Big Data e Machine Learning',
            subitens: [
              'Estruturas de dados Python: listas (mutáveis), tuplas (imutáveis), dicionários, sets e slicing [inicio:fim:passo]',
              'Funções, laços, list comprehensions, vetores/dataframes em R e bibliotecas Pandas/NumPy',
              'Big Data (5 Vs: Volume, Velocidade, Variedade, Veracidade, Valor) e ecossistema Hadoop/Spark',
              'Machine Learning: aprendizado supervisionado (regressão/classificação) vs não supervisionado (clustering)',
            ],
            teoriaModuloId: 'ti-avancada-pf',
            teoriaTopicoId: 'ti-pf-python-dados',
            questoesDisciplinaId: 'ti-avancada-pf',
          },
          {
            id: 'ti-seguranca-owasp-scrum',
            nome: '4. Segurança Avançada, Criptografia, ICP-Brasil, ISO 27001/27002 & OWASP',
            subitens: [
              'Criptografia simétrica (AES) vs assimétrica (RSA/ECC), funções Hash (SHA-256) e integridade',
              'Assinatura Digital (chave privada assina, chave pública verifica), Certificação e ICP-Brasil',
              'Normas ABNT NBR ISO/IEC 27001 e 27002 e principais vulnerabilidades OWASP Top 10 (SQL Injection, XSS)',
              'Engenharia de Software Ágil: Scrum (papéis, artefatos, eventos) e DevOps',
            ],
            teoriaModuloId: 'ti-avancada-pf',
            teoriaTopicoId: 'ti-pf-criptografia-pki',
            questoesDisciplinaId: 'ti-avancada-pf',
          },
        ],
      },
      {
        id: 'contabilidade-pf',
        nome: 'Bloco III · Contabilidade Geral PF (24 itens — 20% da Prova)',
        peso: 1.0,
        questoesQtd: 24,
        topicos: [
          {
            id: 'contab-equacao-fatos',
            nome: '1. CPC 00 (R2), Equação Patrimonial, Partidas Dobradas e Fatos Contábeis',
            subitens: [
              'Estrutura Conceitual (CPC 00 R2): características qualitativas fundamentais e de melhoria',
              'Equação Patrimonial (A = PE + PL), situações líquidas e Passivo a Descoberto',
              'Natureza devedora/credora, contas retificadoras e 4 fórmulas de lançamento (Método das Partidas Dobradas)',
              'Fatos contábeis permutativos, modificativos (aumentativos/diminutivos) e mistos',
            ],
            teoriaModuloId: 'contabilidade-pf',
            teoriaTopicoId: 'contab-cpc00-equacao',
            questoesDisciplinaId: 'contabilidade-pf',
          },
          {
            id: 'contab-bp-dre-estoques',
            nome: '2. Balanço Patrimonial (Lei 6.404/76), DRE, Estoques (PEPS/MPM) & Tributos',
            subitens: [
              'Classificação e estrutura do BP (Ativo Circulante/Não Circulante: RLP, Investimentos, Imobilizado, Intangível)',
              'Estrutura da DRE: Receita Bruta, Deduções, CMV, Lucro Bruto, Despesas Operacionais, LAIR e Lucro Líquido',
              'Estoques (CPC 16): CMV = EI + CL - EF, PEPS, Média Ponderada Móvel (MPM) e proibição fiscal do UEPS',
              'Tratamento de tributos recuperáveis (ICMS/PIS/COFINS não cumulativos) vs não recuperáveis e fretes',
            ],
            teoriaModuloId: 'contabilidade-pf',
            teoriaTopicoId: 'contab-bp-dre-lei6404',
            questoesDisciplinaId: 'contabilidade-pf',
          },
          {
            id: 'contab-imobilizado-dfc-analise',
            nome: '3. Imobilizado (CPC 27), Intangível (CPC 04), Impairment (CPC 01), Provisões & DFC (CPC 03)',
            subitens: [
              'Depreciação (linear, soma dos dígitos, horas), amortização, exaustão e bens não depreciáveis',
              'Teste de Recuperabilidade / Impairment (Valor Recuperável = maior entre Valor Justo Líq. e Valor em Uso)',
              'Provisões, Passivos Contingentes e Ativos Contingentes (CPC 25)',
              'DFC (Método Direto vs Indireto; fluxos Operacional, Investimento e Financiamento) e Índices de Liquidez',
            ],
            teoriaModuloId: 'contabilidade-pf',
            teoriaTopicoId: 'cont-imobilizado-intangivel-impairment',
            questoesDisciplinaId: 'contabilidade-pf',
          },
        ],
      },
      {
        id: 'estatistica-pf',
        nome: 'Bloco I · Estatística Descritiva, Probabilidade & Inferência',
        peso: 1.0,
        questoesQtd: 7,
        topicos: [
          {
            id: 'estat-descritiva-prob',
            nome: '1. Estatística Descritiva, Separatrizes, Box-Plot & Dispersão Relativa',
            subitens: [
              'Medidas de posição: Média aritmética, mediana, moda, quartis e percentis (propriedades)',
              'Medidas de dispersão: amplitude, amplitude interquartílica (IQR), variância, desvio-padrão e Coeficiente de Variação',
              'Interpretação de Box-Plot, outliers e assimetria (Pearson: positiva, negativa, simétrica)',
            ],
            teoriaModuloId: 'estatistica-pf',
            teoriaTopicoId: 'estat-posicao-dispersao',
            questoesDisciplinaId: 'estatistica-pf',
          },
          {
            id: 'estat-bayes-distribuicoes-testes',
            nome: '2. Probabilidade, Teorema de Bayes & Distribuições (Binomial, Poisson, Normal)',
            subitens: [
              'Probabilidade condicional, independência de eventos, probabilidade total e Teorema de Bayes',
              'Distribuições discretas (Bernoulli, Binomial, Poisson) e contínuas (Uniforme, Exponencial, Normal Z)',
              'Regra empírica da Normal (68% - 95% - 99,7%) e padronização Z = (X - μ)/σ',
            ],
            teoriaModuloId: 'estatistica-pf',
            teoriaTopicoId: 'estat-probabilidade-bayes',
            questoesDisciplinaId: 'estatistica-pf',
          },
          {
            id: 'estat-inferencia-regressao',
            nome: '3. Amostragem, Intervalos de Confiança, Testes de Hipóteses & Regressão Linear',
            subitens: [
              'Amostragem probabilística (aleatória simples, estratificada, sistemática, conglomerados)',
              'Testes de hipóteses: H0 vs H1, p-valor, Erro Tipo I (α), Erro Tipo II (β) e poder do teste',
              'Correlação linear de Pearson (r), Regressão Linear Simples (MQO) e Coeficiente de Determinação (R²)',
            ],
            teoriaModuloId: 'estatistica-pf',
            teoriaTopicoId: 'est-amostragem-ic-regressao',
            questoesDisciplinaId: 'estatistica-pf',
          },
        ],
      },
      {
        id: 'portugues',
        nome: 'Bloco I · Língua Portuguesa',
        peso: 1.0,
        questoesQtd: 10,
        topicos: [
          {
            id: 'interpretacao-coesao',
            nome: '1. Interpretação, Gramática e Redação Oficial (Manual da Presidência, 3ª ed.)',
            subitens: [
              'Interpretação textual, reescrita CEBRASPE, coesão e coerência',
              'Crase, pontuação, concordância, regência e emprego do pronome "se"',
              'Comunicações Oficiais (Padrão Ofício, Exposição de Motivos, Mensagem)',
            ],
            teoriaModuloId: 'lingua-portuguesa-completa',
            teoriaTopicoId: 'interpretacao-reescrita-coesao',
            questoesDisciplinaId: 'portugues',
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
