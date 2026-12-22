import { Concurso } from '../types';

/**
 * Edital Verticalizado Oficial — Polícia Civil do Estado do Tocantins (PC-TO)
 * Cargo: Oficial Investigador de Polícia (unificação de Agente + Escrivão — Lei nº 4.653/2025)
 * Banca: CEBRASPE · 323 vagas imediatas · R$ 7.917,97 (40h)
 * Prova Objetiva: 80 questões de múltipla escolha (A–E), SEM penalização por erro, mínimo 40 pontos
 * Discursiva: Redação dissertativa de até 15 linhas (20 pontos) · Aplicação: 25/04/2027 (Palmas, Araguaína e Gurupi)
 */
export const EDITAL_PCTO_CONCURSO: Concurso = {
  id: 'pcto-investigador',
  nome: 'Polícia Civil do Estado do Tocantins (PC-TO)',
  sigla: 'PC-TO',
  orgao: 'Polícia Civil do Estado do Tocantins — Secretaria da Segurança Pública (SSP-TO)',
  cargo: 'Oficial Investigador de Polícia (Unificado — Agente + Escrivão)',
  banca: 'CEBRASPE / CESPE',
  bancaId: 'cebraspe',
  anoReferencia: 2026,
  linkEdital: 'https://www.cebraspe.org.br/concursos/pc_to_26',
  linkPaginaOficial: 'https://www.to.gov.br/ssp',
  totalVagas: '323 vagas imediatas',
  escolaridade: 'Nível Superior em qualquer área + CNH categoria B ou superior',
  remuneracao: 'R$ 7.917,97 iniciais, 40 horas semanais',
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
    'ATENÇÃO À REGRA OFICIAL DA PC-TO: Embora a banca seja o CEBRASPE, a prova objetiva de Oficial Investigador adotou 80 questões de MÚLTIPLA ESCOLHA (A, B, C, D e E), SEM penalização por erro (mínimo de 40 pontos). O maior peso isolado é Noções de Informática (17 questões = 21,25% da prova!), seguido de Língua Portuguesa (10) e Matemática/RLM (10), além de Contabilidade (5), Estatística (5), Direitos (25), História/Geografia do Tocantins (4) e Legislação Especial/Estadual TO (4). Prova discursiva: redação de até 15 linhas (20 pontos). Inscrições: 11/01/2027 a 01/02/2027 · Prova: 25/04/2027.',
  legislacaoPrincipal: [
    'Lei Estadual TO nº 3.461/2019 (Estatuto dos Servidores da Polícia Civil do Tocantins)',
    'Lei Estadual TO nº 4.653/2025 (Unificação Agente + Escrivão -> Oficial Investigador de Polícia)',
    'Lei Estadual TO nº 1.818/2007 (Estatuto dos Servidores Públicos Civis do Tocantins)',
    'Lei Federal nº 14.735/2023 (Lei Orgânica Nacional das Polícias Civis)',
    'Constituição Federal (Arts. 5º, 37, 41, 109 e 144 §4º) e Constituição do Tocantins',
    'CP (incl. Lei nº 14.994/2024 — Feminicídio Art. 121-A) e CPP (Cadeia de Custódia 158-A a 158-F)',
    'Leis Penais Especiais: Drogas (11.343/06), Abuso (13.869/19), Desarmamento (10.826/03) e Maria da Penha (11.340/06)',
  ],
  disciplinas: [
    {
      id: 'informatica',
      nome: 'Noções de Informática (17 questões · Maior Peso: 21,25%)',
      peso: 3.5,
      questoesQtd: 17,
      topicos: [
        {
          id: 'pcto-info-so-redes',
          nome: '1. Sistemas Operacionais (Windows/Linux), Redes e Internet',
          subitens: [
            'Windows 10/11 e Linux: gerenciamento de arquivos, permissões POSIX, atalhos e linha de comando',
            'Arquitetura TCP/IP, modelo OSI, protocolos (HTTP/HTTPS, DNS, FTP, SMTP/IMAP/POP3) e VPN',
            'Computação em nuvem (IaaS, PaaS, SaaS), navegadores, cookies e navegação segura',
          ],
          teoriaModuloId: 'informatica-seguranca-cibernetica',
          teoriaTopicoId: 'sistemas-operacionais-office-backup',
          questoesDisciplinaId: 'informatica',
        },
        {
          id: 'pcto-info-seguranca-lgpd',
          nome: '2. Segurança da Informação, Criptografia, Malwares, Backup & LGPD',
          subitens: [
            'Princípios CID (Confidencialidade, Integridade, Disponibilidade), autenticidade e não repúdio',
            'Malwares (ransomware, trojan, worm, spyware, keylogger, rootkit), phishing, firewall e IDS/IPS',
            'Backup completo/incremental/diferencial, criptografia simétrica/assimétrica, hash, assinatura ICP-Brasil e LGPD (Lei 13.709/18)',
          ],
          teoriaModuloId: 'informatica-seguranca-cibernetica',
          teoriaTopicoId: 'seguranca-informacao-malware',
          questoesDisciplinaId: 'informatica',
        },
        {
          id: 'pcto-info-office-dados',
          nome: '3. Pacote Office / LibreOffice, Planilhas, Bancos de Dados & Big Data',
          subitens: [
            'Word/Writer e Excel/Calc: referências absolutas/relativas, PROCV/PROCH, SE, CONT.SE, SOMASE',
            'Noções de Banco de Dados Relacional, SQL (SELECT/WHERE/JOIN/GROUP BY/HAVING) e Big Data',
            'Boas práticas de preservação de evidências digitais e metadados em documentos',
          ],
          teoriaModuloId: 'ti-avancada-pf',
          teoriaTopicoId: 'ti-pf-bd-sql-acid',
          questoesDisciplinaId: 'ti-avancada-pf',
        },
      ],
    },
    {
      id: 'portugues',
      nome: 'Língua Portuguesa (10 questões · 12,5%)',
      peso: 2.5,
      questoesQtd: 10,
      topicos: [
        {
          id: 'pcto-port-interpretacao-reescrita',
          nome: '1. Compreensão, Tipologia Textual, Coesão & Reescrita CEBRASPE',
          subitens: [
            'Inferência textual, ideias principais e coerência argumentativa',
            'Reescrita de frases mantendo sentido original e correção gramatical',
            'Conectivos (concessão, causa, condição, consequência) e referenciação anafórica/catafórica',
          ],
          teoriaModuloId: 'lingua-portuguesa-completa',
          teoriaTopicoId: 'interpretacao-reescrita-coesao',
          questoesDisciplinaId: 'portugues',
        },
        {
          id: 'pcto-port-gramatica-crase',
          nome: '2. Crase, Pontuação, Regência, Concordância & Colocação Pronominal',
          subitens: [
            'Emprego do sinal indicativo de crase (obrigatória, proibida e facultativa)',
            'Concordância verbal/nominal, regência verbal e emprego da vírgula no período composto',
            'Vozes verbais, funções do "que" e do "se" e redação oficial (Manual da Presidência)',
          ],
          teoriaModuloId: 'lingua-portuguesa-completa',
          teoriaTopicoId: 'crase-regras-ouro',
          questoesDisciplinaId: 'portugues',
        },
      ],
    },
    {
      id: 'rlm',
      nome: 'Matemática e Raciocínio Lógico (10 questões · 12,5%)',
      peso: 2.0,
      questoesQtd: 10,
      topicos: [
        {
          id: 'pcto-rlm-logica',
          nome: '1. Lógica Proposicional, Equivalências, Negações & Argumentação',
          subitens: [
            'Proposições simples/compostas, conectivos e tabela-verdade (2ⁿ linhas)',
            'Leis de De Morgan, negação da condicional (MANÉ) e equivalências (contrapositiva / NEYMAR)',
            'Diagramas lógicos, quantificadores (TODO/ALGUM/NENHUM) e validade de argumentos',
          ],
          teoriaModuloId: 'raciocinio-logico-matematico',
          teoriaTopicoId: 'negacao-equivalencia-de-morgan',
          questoesDisciplinaId: 'raciocinio-logico',
        },
        {
          id: 'pcto-rlm-matematica',
          nome: '2. Conjuntos, Porcentagem, Regra de Três, Combinatória & Probabilidade',
          subitens: [
            'Operações com conjuntos (inclusão-exclusão em 2 e 3 conjuntos)',
            'Razão, proporção, regra de três simples/composta e porcentagens sucessivas',
            'Análise combinatória (PFC, arranjo, permutação, combinação) e probabilidade básica',
          ],
          teoriaModuloId: 'raciocinio-logico-matematico',
          teoriaTopicoId: 'matematica-porcentagem-regra-tres-combinatoria',
          questoesDisciplinaId: 'raciocinio-logico',
        },
      ],
    },
    {
      id: 'dir-administrativo',
      nome: 'Noções de Direito Administrativo (5 questões · 6,25%)',
      peso: 1.5,
      questoesQtd: 5,
      topicos: [
        {
          id: 'pcto-adm-principios-atos-poderes',
          nome: '1. Princípios (LIMPE), Organização, Atos, Poderes & Responsabilidade Civil',
          subitens: [
            'Administração direta/indireta, princípios expressos e implícitos, atos administrativos (COFIFOMOB)',
            'Poderes administrativos (vinculado, discricionário, hierárquico, disciplinar, regulamentar e polícia)',
            'Responsabilidade civil objetiva do Estado (art. 37 §6º CF) e excludentes do risco administrativo',
          ],
          teoriaModuloId: 'direito-administrativo-completo',
          teoriaTopicoId: 'principios-atos-administrativos',
          questoesDisciplinaId: 'dir-administrativo',
        },
        {
          id: 'pcto-adm-lia-licitacoes-estatuto',
          nome: '2. Nova Improbidade (14.230/21), Licitações (14.133/21) & Lei TO nº 1.818/07',
          subitens: [
            'Improbidade administrativa após Lei 14.230/21 (exigência de dolo específico, Tema 1.199 STF)',
            'Noções gerais da Nova Lei de Licitações (Lei nº 14.133/2021): modalidades e contratação direta',
            'Estatuto dos Servidores Públicos Civis do Tocantins (Lei nº 1.818/2007): provimento, vacância e PAD',
          ],
          teoriaModuloId: 'direito-administrativo-completo',
          teoriaTopicoId: 'improbidade-administrativa-14230',
          questoesDisciplinaId: 'dir-administrativo',
        },
      ],
    },
    {
      id: 'dir-constitucional',
      nome: 'Noções de Direito Constitucional (5 questões · 6,25%)',
      peso: 1.5,
      questoesQtd: 5,
      topicos: [
        {
          id: 'pcto-const-art5-garantias',
          nome: '1. Direitos e Garantias Fundamentais (Art. 5º), Remédios & Nacionalidade',
          subitens: [
            'Inviolabilidade de domicílio (Tema 280 STF), sigilo de comunicações e garantias do preso',
            'Remédios constitucionais (HC, MS, HD, MI, Ação Popular) e nacionalidade (art. 12 CF)',
          ],
          teoriaModuloId: 'direito-constitucional-seguranca',
          teoriaTopicoId: 'art-5-garantias-fundamentais',
          questoesDisciplinaId: 'constitucional',
        },
        {
          id: 'pcto-const-144-estado',
          nome: '2. Organização do Estado, Poderes & Segurança Pública (Art. 144 CF)',
          subitens: [
            'Atribuições da Polícia Civil (§4º), PF, PRF, PM, Polícias Penais (EC 104/19) e GMs (Tema 656 STF)',
            'Repartição de competências legislativas/materiais, Administração Pública (arts. 37–41) e controle externo do MP',
          ],
          teoriaModuloId: 'direito-constitucional-seguranca',
          teoriaTopicoId: 'art-144-seguranca-publica',
          questoesDisciplinaId: 'constitucional',
        },
      ],
    },
    {
      id: 'dir-penal',
      nome: 'Noções de Direito Penal (5 questões · 6,25%)',
      peso: 1.5,
      questoesQtd: 5,
      topicos: [
        {
          id: 'pcto-penal-teoria',
          nome: '1. Aplicação da Lei Penal & Teoria do Crime (Tipicidade, Ilicitude, Culpabilidade)',
          subitens: [
            'Princípios penais, tempo/lugar do crime (LUTAS), retroatividade benéfica e territorialidade',
            'Excludentes de ilicitude (legítima defesa, estado de necessidade, estrito cumprimento) e culpabilidade',
          ],
          teoriaModuloId: 'direito-penal-completo',
          teoriaTopicoId: 'teoria-do-crime-tripartite',
          questoesDisciplinaId: 'dir-penal',
        },
        {
          id: 'pcto-penal-especial',
          nome: '2. Crimes contra a Pessoa (incl. Feminicídio 14.994/24), Patrimônio & Adm. Pública',
          subitens: [
            'Homicídio, feminicídio autônomo (art. 121-A CP, reclusão 20–40 anos), lesão corporal e ameaça',
            'Furto, roubo, extorsão, estelionato (ação incondicionada desde a Lei 15.397/2026), peculato, concussão e corrupção (Súmula 599 STJ)',
          ],
          teoriaModuloId: 'direito-penal-completo',
          teoriaTopicoId: 'crimes-contra-vida-feminicidio-2024',
          questoesDisciplinaId: 'dir-penal',
        },
      ],
    },
    {
      id: 'dir-processual-penal',
      nome: 'Noções de Direito Processual Penal (5 questões · 6,25%)',
      peso: 1.5,
      questoesQtd: 5,
      topicos: [
        {
          id: 'pcto-cpp-ip-provas',
          nome: '1. Inquérito Policial, Ação Penal, Provas & Cadeia de Custódia (158-A a 158-F)',
          subitens: [
            'Características do IP (SIDIOO), prazos (10d preso / 30d solto), arquivamento (Pacote Anticrime) e SV 14 STF',
            'Exame de corpo de delito, cadeia de custódia (10 etapas), busca/apreensão e provas ilícitas (art. 157 CPP)',
          ],
          teoriaModuloId: 'direito-processual-penal-completo',
          teoriaTopicoId: 'inquerito-policial-caracteristicas',
          questoesDisciplinaId: 'dir-processual-penal',
        },
        {
          id: 'pcto-cpp-prisoes',
          nome: '2. Prisão em Flagrante, Preventiva, Temporária & Audiência de Custódia',
          subitens: [
            'Modalidades de flagrante (próprio, impróprio, presumido, esperado, diferido) e nota de culpa em 24h',
            'Prisão preventiva (art. 312–316 CPP), temporária (Lei 7.960/89) e cautelares diversas (art. 319 CPP)',
          ],
          teoriaModuloId: 'direito-processual-penal-completo',
          teoriaTopicoId: 'prisoes-flagrante-cautelares',
          questoesDisciplinaId: 'dir-processual-penal',
        },
      ],
    },
    {
      id: 'contabilidade-pf',
      nome: 'Contabilidade Geral (5 questões · 6,25%)',
      peso: 1.5,
      questoesQtd: 5,
      topicos: [
        {
          id: 'pcto-contab-equacao',
          nome: '1. Estrutura Conceitual (CPC 00), Equação Patrimonial & Fatos Contábeis',
          subitens: [
            'Objeto, finalidade, usuários e equação fundamental (Ativo = Passivo Exigível + Patrimônio Líquido)',
            'Escrituração (método das partidas dobradas), fatos permutativos, modificativos e mistos',
          ],
          teoriaModuloId: 'contabilidade-pf',
          teoriaTopicoId: 'contab-cpc00-equacao',
          questoesDisciplinaId: 'contabilidade-pf',
        },
        {
          id: 'pcto-contab-demonstracoes',
          nome: '2. Balanço Patrimonial (BP), DRE (Lei nº 6.404/76) & Operações com Mercadorias',
          subitens: [
            'Classificação em Circulante/Não Circulante, DRE e apuração de CMV = EI + C − EF',
            'Depreciação (CPC 27), provisões/passivos contingentes (CPC 25) e índices de liquidez',
          ],
          teoriaModuloId: 'contabilidade-pf',
          teoriaTopicoId: 'contab-bp-dre-lei6404',
          questoesDisciplinaId: 'contabilidade-pf',
        },
      ],
    },
    {
      id: 'direitos-humanos',
      nome: 'Direitos Humanos (5 questões · 6,25%)',
      peso: 1.5,
      questoesQtd: 5,
      topicos: [
        {
          id: 'pcto-dh-tratados',
          nome: '1. DUDH (1948), Pacto de San José da Costa Rica & Status dos Tratados',
          subitens: [
            'Teoria geral, gerações/dimensões, características (inalienabilidade, imprescritibilidade) e EC 45/04',
            'Status supralegal vs. equivalente a emenda constitucional (SV 25 STF) e controle de convencionalidade',
          ],
          teoriaModuloId: 'direitos-humanos-completo',
          teoriaTopicoId: 'tratados-dudh-pacto-san-jose',
          questoesDisciplinaId: 'direitos-humanos',
        },
        {
          id: 'pcto-dh-seguranca',
          nome: '2. Uso Progressivo da Força (Lei nº 13.060/14) & Proteção de Grupos Vulneráveis',
          subitens: [
            'Instrumentos de menor potencial ofensivo, uso diferenciado da força e vedação de arma de fogo contra fuga',
            'Regras de Mandela, Regras de Bangkok e Estatuto da Igualdade Racial / Proteção à Mulher',
          ],
          teoriaModuloId: 'direitos-humanos-completo',
          teoriaTopicoId: 'uso-forca-regras-mandela-vulneraveis',
          questoesDisciplinaId: 'direitos-humanos',
        },
      ],
    },
    {
      id: 'estatistica-pf',
      nome: 'Estatística (5 questões · 6,25%)',
      peso: 1.5,
      questoesQtd: 5,
      topicos: [
        {
          id: 'pcto-est-descritiva',
          nome: '1. Estatística Descritiva, Medidas de Posição/Dispersão & Box-Plot',
          subitens: [
            'Média, mediana, moda, quartis, variância, desvio-padrão e Coeficiente de Variação',
            'Assimetria, curtose e identificação de outliers pelo intervalo interquartílico (IQR)',
          ],
          teoriaModuloId: 'estatistica-pf',
          teoriaTopicoId: 'estat-posicao-dispersao',
          questoesDisciplinaId: 'estatistica-pf',
        },
        {
          id: 'pcto-est-prob-inferencia',
          nome: '2. Probabilidade, Bayes, Normal & Noções de Inferência / Amostragem',
          subitens: [
            'Probabilidade condicional, Teorema de Bayes e regra empírica da Normal (68-95-99,7%)',
            'Amostragem probabilística, p-valor, Erro Tipo I/II e correlação linear de Pearson',
          ],
          teoriaModuloId: 'estatistica-pf',
          teoriaTopicoId: 'estat-probabilidade-bayes',
          questoesDisciplinaId: 'estatistica-pf',
        },
      ],
    },
    {
      id: 'geohistoria-tocantins',
      nome: 'História e Geografia do Tocantins (4 questões · 5,0%)',
      peso: 2.0,
      questoesQtd: 4,
      topicos: [
        {
          id: 'pcto-to-historia-emancipacao',
          nome: '1. Colonização do Norte Goiano, Movimentos Separatistas & Criação do Tocantins (1988)',
          subitens: [
            'Povos indígenas originários (Xerente, Karajá, Apinajé, Krahô), mineração aurífera e bandeiras no século XVIII',
            'Comarca do Norte (1809), Revolta/Governo de São João das Duas Barras e criação da CONORTE (1956)',
            'Emancipação constitucional: Art. 13 do ADCT da CF/88 (05/10/1988), instalação em 1º/01/1989 e fundação de Palmas (20/05/1989)',
          ],
          teoriaModuloId: 'historia-geo-tocantins',
          teoriaTopicoId: 'to-colonizacao-movimentos-separatistas',
          questoesDisciplinaId: 'geohistoria-tocantins',
        },
        {
          id: 'pcto-to-geo-economia',
          nome: '2. Geografia Física, Bacias Hidrográficas, Cerrado, Economia (MATOPIBA) & Logística',
          subitens: [
            'Relevo, clima tropical, bioma Cerrado (transição amazônica), Ilha do Bananal e Jalapão',
            'Bacia Hidrográfica Tocantins-Araguaia, UHEs (Luís Eduardo Magalhães/Lajeado, Estreito, Peixe Angical)',
            'Economia agroexportadora (MATOPIBA: soja, pecuária), BR-153, Ferrovia Norte-Sul e 139 municípios',
          ],
          teoriaModuloId: 'historia-geo-tocantins',
          teoriaTopicoId: 'to-geografia-cerrado-hidrografia',
          questoesDisciplinaId: 'geohistoria-tocantins',
        },
      ],
    },
    {
      id: 'legislacao-pcto',
      nome: 'Legislação Especial & Estatuto da PC-TO (4 questões · 5,0%)',
      peso: 2.5,
      questoesQtd: 4,
      topicos: [
        {
          id: 'pcto-estatuto-3461-4653',
          nome: '1. Estatuto da PC-TO (Lei nº 3.461/2019) & Unificação (Lei nº 4.653/2025)',
          subitens: [
            'Extinção de Agente/Escrivão e criação do Oficial Investigador de Polícia (Lei nº 4.653/2025 e Lei Orgânica 14.735/23)',
            'Etapas do concurso (art. 6º: provas, TAF, exames médicos/psicológico e Curso de Formação), provimento e remoção',
            'Princípios institucionais, direitos, deveres, transgressões disciplinares, penalidades e PAD policial no TO',
          ],
          teoriaModuloId: 'estatuto-pcto-leis-estaduais',
          teoriaTopicoId: 'pcto-estatuto-3461-carreira-unificada',
          questoesDisciplinaId: 'estatuto-pcto',
        },
        {
          id: 'pcto-leis-extravagantes',
          nome: '2. Leis Penais Especiais (Drogas, Abuso, Desarmamento, Maria da Penha & Tortura)',
          subitens: [
            'Lei de Drogas (11.343/06), Abuso de Autoridade (13.869/19 — dolo específico) e Tortura (9.455/97)',
            'Estatuto do Desarmamento (10.826/03), Lei Maria da Penha (11.340/06) e ORCRIM (12.850/13)',
          ],
          teoriaModuloId: 'legislacao-penal-extravagante',
          teoriaTopicoId: 'lei-drogas-porte-trafico',
          questoesDisciplinaId: 'legislacao-especial',
        },
      ],
    },
  ],
};
