import type { ConteudoAprofundadoTopico } from './teoriaAprofundamentoJuridico';

/**
 * LOTE 1 DE APROFUNDAMENTO MANUAL COMPLETO (20 TÓPICOS):
 * - História & Geografia de Imperatriz e Maranhão (4 tópicos)
 * - Língua Portuguesa Completa (7 tópicos)
 * - Raciocínio Lógico-Matemático (6 tópicos)
 * - Legislação Municipal de Imperatriz (3 tópicos)
 */
export const TEORIA_APROFUNDAMENTO_BASICAS_LOTE: Record<string, ConteudoAprofundadoTopico> = {
  // === 1. HISTÓRIA & GEOGRAFIA ===
  'geografia-imperatriz-tocantins': {
    secoesDoutrina: [
      {
        titulo: '1. Posição Geoestratégica, Bacia do Tocantins e Clima Regional',
        conteudo:
          'Localizada na Mesorregião do Oeste Maranhense e capital regional da Região Tocantina, Imperatriz está situada na margem direita do Rio Tocantins — rio genuinamente brasileiro que serve de limite natural entre os estados do Maranhão e do Tocantins. O clima predominante é o tropical semiúmido, com duas estações nítidas: um período chuvoso concentrado entre novembro e abril e um período seco acentuado entre maio e outubro. A vegetação original reflete uma zona de ecótono (transição) entre o Cerrado e a Pré-Amazônia maranhense.',
        pontosChave: [
          'Segundo maior polo populacional, comercial, universitário e de serviços do Maranhão (atrás apenas da Grande São Luís).',
          'A bacia do Rio Tocantins abastece a cidade e integra o corredor logístico hidro-rodo-ferroviário regional.',
        ],
      },
      {
        titulo: '2. Ciclos Econômicos: Madeira, Arroz, BR-010, Ferrovia e Celulose',
        conteudo:
          'Até a década de 1950, Imperatriz dependia quase exclusivamente da navegação fluvial pelo Rio Tocantins (ciclo da borracha e castanha). A abertura da Rodovia Belém-Brasília (BR-010) entre 1958 e 1960 desencadeou explosão demográfica e o famoso "ciclo da madeira" nos anos 1960–1970, seguido pela expansão da pecuária extensiva e da rizicultura (arroz). Nas últimas décadas, a economia consolidou-se no setor terciário (comércio atacadista, hospitais e ensino superior para mais de 40 municípios vizinhos) e na indústria de base florestal/celulose (Suzano) conectada à Ferrovia Norte-Sul e à Estrada de Ferro Carajás (em Açailândia).',
        pontosChave: [
          'BR-010 (Belém-Brasília): principal divisor histórico de crescimento urbano e imigratório da cidade.',
          'Parque Industrial de Celulose (Suzano): transformou a matriz exportadora da Região Tocantina.',
        ],
      },
    ],
    exemploAplicado: {
      titulo: 'Caso de Prova FSADU — Hidrografia, Rodovias e Ciclos de Imperatriz',
      cenario:
        'Questão de Conhecimentos Regionais afirma que Imperatriz ocupa a margem esquerda do Rio Parnaíba e teve sua explosão populacional iniciada exclusivamente pela inauguração da Ferrovia Norte-Sul em 2010.',
      analisePassoAPasso: [
        '1º — Conferir o rio e a margem: Imperatriz localiza-se na margem DIREITA do Rio TOCANTINS (o Rio Parnaíba divide Maranhão e Piauí!).',
        '2º — Conferir o marco rodoviário: o salto migratório de Imperatriz ocorreu no final da década de 1950 com a construção da BR-010 (Belém-Brasília).',
      ],
      conclusaoBanca: 'Ambas as proposições são falsas: margem direita do Rio Tocantins e impulso inicial pela BR-010.',
    },
    jurisprudenciaVinculada: [
      'Padrão FSADU: Cobra exatamente em qual margem do Rio Tocantins está o município (margem direita) e os ciclos econômicos em ordem cronológica.',
      'IBGE / IMESC-MA: Região de Planejamento do Tocantins Maranhense tem Imperatriz como cidade-polo.',
    ],
    mnemonicos: [
      {
        sigla: 'MA-DI-TO (Margem Direita Tocantins)',
        significado: 'Imperatriz está na Margem Direita do Rio Tocantins.',
        aplicacao: 'Neutraliza a pegadinha clássica de trocar por "margem esquerda" ou "Rio Parnaíba / Mearim".',
      },
    ],
    dicasProva: [
      'Não confunda a divisa oeste do Maranhão (Rio Tocantins com o estado do Tocantins) com a divisa leste (Rio Parnaíba com o Piauí).',
      'Memorize os ciclos em sequência: extrativismo fluvial -> BR-010 / madeira -> arroz/pecuária -> comércio regional/celulose.',
    ],
    pegadinhasComparadas: [
      {
        certo: 'Imperatriz situa-se na margem direita do Rio Tocantins, na porção oeste do Maranhão.',
        pegadinha: 'Afirmar que Imperatriz é banhada pelo Rio Itapecuru ou fica na margem esquerda do Rio Tocantins (ERRADO).',
      },
      {
        certo: 'A rodovia BR-010 (Belém-Brasília) rompeu o isolamento histórico do município ao final dos anos 1950.',
        pegadinha: 'Atribuir o fim do isolamento inicial de Imperatriz à Estrada de Ferro Carajás nos anos 1980 (ERRADO).',
      },
    ],
    miniQuizFixacao: [
      {
        pergunta: 'Em qual margem hidrográfica localiza-se a sede urbana do município de Imperatriz/MA?',
        opcoes: [
          'Margem direita do Rio Tocantins.',
          'Margem esquerda do Rio Parnaíba.',
          'Margem direita do Rio Mearim.',
        ],
        corretaIndex: 0,
        explicacao: 'Imperatriz fica no oeste maranhense, exatamente na margem direita do Rio Tocantins.',
      },
      {
        pergunta: 'Qual infraestrutura de transporte deflagrou o grande fluxo migratório para Imperatriz entre 1958 e 1960?',
        opcoes: [
          'Rodovia Belém-Brasília (BR-010).',
          'Porto do Itaqui.',
          'Ferrovia Transnordestina.',
        ],
        corretaIndex: 0,
        explicacao: 'A abertura da BR-010 conectou o eixo norte-centro e transformou Imperatriz no grande polo comercial do sul/oeste maranhense.',
      },
    ],
  },

  'balaiada-maranhao': {
    secoesDoutrina: [
      {
        titulo: '1. Causas, Líderes e Abrangência da Balaiada (1838–1841)',
        conteudo:
          'A Balaiada foi uma revolta popular e sertaneja eclodida no Maranhão durante o Período Regencial (1838–1841), motivada pela extrema miséria rural, recrutamento militar forçado contra oposição política (Lei dos Prefeitos aprovada pelos conservadores/cabanos contra os liberais/bem-te-vis) e abuso de autoridade nas comarcas do interior (como Caxias, Manga e Itapecuru). Seus principais líderes representavam grupos populares distintos: Manuel Francisco dos Anjos Ferreira (o "Balaio", fabricante de cestos cujo apelido deu nome ao movimento), Raimundo Gomes Vieira Jutaí (vaqueiro que liderou o levante inicial na Vila da Manga após prisão injusta de seu irmão) e Cosme Bento das Chagas (o "Negro Cosme", líder de mais de 3 mil escravizados aquilombados).',
        pontosChave: [
          'Três lideranças clássicas: Raimundo Gomes (vaqueiro), Manuel dos Anjos Ferreira (Balaio) e Cosme Bento das Chagas (líder quilombola).',
          'Não foi uma revolta separatista de elite: foi um levante popular contra opressão provincial e escravidão.',
        ],
      },
      {
        titulo: '2. Repressão por Luís Alves de Lima e Silva (Duque de Caxias)',
        conteudo:
          'Para sufocar a Balaiada, o governo regencial enviou ao Maranhão o então coronel Luís Alves de Lima e Silva (futuro Duque de Caxias), que combinou ação militar firme com política de anistia condicional e negociação seletiva. Após tomar Caxias — principal reduto rebelde — e desarticular os quilombos remanescentes, pacificou a província em 1841, recebendo como reconhecimento do Império o título nobiliárquico de Barão de Caxias (em homenagem à cidade maranhense de Caxias!). Cosme Bento das Chagas foi capturado e enforcado em 1842.',
        pontosChave: [
          'Título "Barão de Caxias" deriva da tomada da cidade maranhense de Caxias (MA), nunca do município gaúcho!',
          'Distinga das outras revoltas coloniais do MA: Revolta de Beckman (1684 — monopólio comercial/jesuítas) e Balaiada (1838–1841 — Período Regencial).',
        ],
      },
    ],
    exemploAplicado: {
      titulo: 'Análise Comparativa de Revoltas Maranhenses (FSADU / PMMA)',
      cenario:
        'Questão de História do Maranhão confunde a Revolta de Beckman (1684) com a Balaiada (1838–1841) e atribui a pacificação da Balaiada a Bento Gonçalves.',
      analisePassoAPasso: [
        '1º — Conferir época e motivo: Beckman ocorreu no século XVII (1684, Colônia, contra a Companhia de Comércio do Maranhão); Balaiada ocorreu no Período Regencial (1838–1841).',
        '2º — Conferir o pacificador: Luís Alves de Lima e Silva (futuro Duque de Caxias), e não Bento Gonçalves (líder farroupilha no RS!).',
      ],
      conclusaoBanca: 'A Balaiada foi liderada por Raimundo Gomes, Balaio e Negro Cosme, sendo pacificada por Luís Alves de Lima e Silva.',
    },
    jurisprudenciaVinculada: [
      'Padrão UEMA / CEBRASPE PMMA / FSADU: Cobra a tríade de líderes populares e o papel de Cosme Bento das Chagas na luta abolicionista dentro do movimento.',
    ],
    mnemonicos: [
      {
        sigla: 'RA-BA-CO (Líderes da Balaiada)',
        significado: 'RAimundo Gomes (vaqueiro) · Manuel BALAIO (cesteiro) · Negro COsme (quilombola).',
        aplicacao: 'Diferencie dos irmãos Manuel e Tomás Beckman (1684).',
      },
    ],
    dicasProva: [
      'A cidade de Caxias (MA) foi o epicentro estratégico da Balaiada, rendendo a Luís Alves de Lima e Silva o título de Barão de Caxias.',
      'Lembre da disputa política local que serviu de estopim: Bem-te-vis (liberais) vs Cabanos (conservadores).',
    ],
    pegadinhasComparadas: [
      {
        certo: 'A Balaiada (1838–1841) eclodiu no Período Regencial e envolveu vaqueiros, artesãos e escravizados liderados por Negro Cosme.',
        pegadinha: 'Dizer que a Balaiada foi liderada por Manuel Beckman contra o monopólio jesuíta no século XVII (ERRADO — isso é a Revolta de Beckman!).',
      },
      {
        certo: 'O título de Barão de Caxias foi outorgado a Luís Alves de Lima e Silva pela pacificação da província do Maranhão.',
        pegadinha: 'Afirmar que o título homenageia a cidade de Caxias do Sul pela vitória na Guerra dos Farrapos (ERRADO).',
      },
    ],
    miniQuizFixacao: [
      {
        pergunta: 'Quem liderou os milhares de escravizados aquilombados que aderiram à Balaiada (1838–1841) no Maranhão?',
        opcoes: [
          'Cosme Bento das Chagas (Negro Cosme).',
          'Manuel Beckman.',
          'Frei Manoel Procópio.',
        ],
        corretaIndex: 0,
        explicacao: 'Cosme Bento das Chagas comandou o grande quilombo da Lagoa Amarela e protagonizou a frente abolicionista da Balaiada.',
      },
      {
        pergunta: 'Em qual município maranhense ocorreu o episódio militar decisivo que rendeu o título de Barão a Luís Alves de Lima e Silva?',
        opcoes: ['Caxias.', 'Alcântara.', 'Carolina.'],
        corretaIndex: 0,
        explicacao: 'A retomada de Caxias (MA) marcou a virada militar contra os balaios e originou o título de Barão de Caxias.',
      },
    ],
  },

  'mobilidade-urbana-biomas-maranhao': {
    secoesDoutrina: [
      {
        titulo: '1. Malha Urbana e Principais Eixos Viários de Imperatriz',
        conteudo:
          'Para a prova da SETRAN e GMI, a banca contextualiza cenários reais de fiscalização viária e patrulhamento usando a malha urbana de Imperatriz. O eixo rodoviário federal estruturante é a BR-010 (Rodovia Belém-Brasília), que corta a cidade longitudinalmente concentrando intenso tráfego de cargas pesadas e rodoviário interestadual. No tecido urbano central e nos bairros populosos, destacam-se as avenidas Getúlio Vargas (comércio central), Dorgival Pinheiro de Sousa (eixo central leste-oeste), Bernardo Sayão (principal corredor comercial dos bairros Nova Imperatriz/Maranhão Novo em direção à BR-010 e aeroporto) e Avenida Beira-Rio (orla fluvial junto ao Rio Tocantins), além da Ponte Dom Affonso Felippe Gregory ligando o Maranhão ao Bico do Papagaio (TO).',
        pontosChave: [
          'BR-010: eixo rodoviário federal de travessia urbana e logística pesada.',
          'Avenidas Bernardo Sayão, Dorgival Pinheiro de Sousa e Getúlio Vargas: principais corredores de fiscalização da SETRAN e GMI.',
        ],
      },
      {
        titulo: '2. Biomas Maranhenses: Amazônia, Cerrado, Cocais e Litoral',
        conteudo:
          'O Maranhão ocupa uma faixa singular de transição entre o Nordeste semiárido, o Brasil Central e a Amazônia Legal (todo o território maranhense a oeste do meridiano 44° integra a Amazônia Legal!). Possui três grandes conjuntos vegetacionais: (1) Floresta Amazônica a oeste/noroeste (Região do Gurupi/Pré-Amazônia e proximidades da divisa com o Pará); (2) Cerrado no centro-sul (Chapadões das Mangabeiras e Região de Balsas — grande fronteira agrícola do MATOPIBA); e (3) Mata dos Cocais (zona intermediária rica em palmeiras de babaçu e carnaúba, entre Cerrado, Amazônia e Caatinga/Sertão). No litoral norte destacam-se os Manguezais do Golfão Maranhense e os campos de dunas dos Lençóis Maranhenses.',
        pontosChave: [
          'MATOPIBA: fronteira agrícola envolvendo Maranhão (sul), Tocantins, Piauí e Bahia com destaque para soja em Balsas.',
          'Mata dos Cocais: vegetação secundária de transição com predomínio de babaçu (economia extrativista das quebradeiras de coco).',
        ],
      },
    ],
    exemploAplicado: {
      titulo: 'Caso Prático — Eixos Viários de Imperatriz & Transição Ambiental',
      cenario:
        'Cenário aponta congestionamento de carretas entre a ponte interestadual sobre o Rio Tocantins e o trecho urbano da rodovia federal que liga Belém a Brasília, além de afirmar que todo o território maranhense pertence exclusivamente ao bioma Caatinga.',
      analisePassoAPasso: [
        '1º — Identificar a rodovia e a ponte: BR-010 (Belém-Brasília) + Ponte Dom Affonso Felippe Gregory.',
        '2º — Corrigir os biomas: o Maranhão possui Floresta Amazônica, Cerrado, Mata dos Cocais e Manguezais — a Caatinga ocorre apenas de forma restrita em enclaves a leste, nunca cobrindo todo o estado.',
      ],
      conclusaoBanca: 'A malha articula BR-010 + vias estruturais locais e o Maranhão caracteriza-se por transição Amazônia–Cerrado–Cocais.',
    },
    jurisprudenciaVinculada: [
      'Plano Diretor de Imperatriz & IBGE: Zona de transição ambiental Pré-Amazônia/Cerrado e polo rodoviário da BR-010 / BR-222.',
    ],
    mnemonicos: [
      {
        sigla: 'A-C-CO-M (Biomas do Maranhão)',
        significado: 'Amazônia (Oeste), Cerrado (Sul/MATOPIBA), Cocais/Babaçu (Centro-Transição) e Manguezais/Dunas (Litoral).',
        aplicacao: 'Mostra por que o Maranhão é chamado de "estado síntese" dos ecossistemas do Norte e Nordeste.',
      },
    ],
    dicasProva: [
      'A oeste do meridiano 44°, o Maranhão integra oficialmente a Amazônia Legal para fins de políticas ambientais (Código Florestal).',
      'Balsas e o Sul do Maranhão lideram a produção de grãos (soja/milho) no eixo MATOPIBA, enquanto Imperatriz lidera serviços, saúde, educação e celulose.',
    ],
    pegadinhasComparadas: [
      {
        certo: 'A Mata dos Cocais constitui uma zona de transição ecológica entre Amazônia, Cerrado e Caatinga, marcada pelo babaçu e pela carnaúba.',
        pegadinha: 'Dizer que a Mata dos Cocais recobre exclusivamente o litoral sul paulista ou que o babaçu é exclusivo da Caatinga seca (ERRADO).',
      },
      {
        certo: 'A Avenida Bernardo Sayão e a BR-010 formam corredores críticos de circulação de cargas e transporte coletivo em Imperatriz.',
        pegadinha: 'Afirmar que a Rodovia Presidente Dutra (BR-116) corta o perímetro urbano de Imperatriz/MA (ERRADO — Dutra é RJ-SP!).',
      },
    ],
    miniQuizFixacao: [
      {
        pergunta: 'Qual fronteira agrícola moderna engloba o sul maranhense (polo de Balsas)?',
        opcoes: ['MATOPIBA.', 'Pampa Gaúcho.', 'Polígono das Secas exclusivo.'],
        corretaIndex: 0,
        explicacao: 'MATOPIBA reúne Maranhão, Tocantins, Piauí e Bahia no Cerrado brasileiro.',
      },
      {
        pergunta: 'Qual formação vegetal atua como transição típica entre Amazônia, Cerrado e semiárido no Maranhão, destacando-se pelo babaçu?',
        opcoes: ['Mata dos Cocais.', 'Araucárias.', 'Campos Gerais.'],
        corretaIndex: 0,
        explicacao: 'A Mata dos Cocais tem no babaçu (palmeira típica maranhense) seu principal ícone econômico e ecológico.',
      },
    ],
  },

  'geo-logistica-maranhao-tocantina': {
    secoesDoutrina: [
      {
        titulo: '1. Corredores Logísticos: Porto do Itaqui, EFC e Ferrovia Norte-Sul',
        conteudo:
          'O Maranhão ocupa posição privilegiada no Arco Norte logístico brasileiro por conectar o Centro-Oeste e o sul/oeste maranhense ao Atlântico Norte (mais próximo da Europa, América do Norte e Canal do Panamá). Os três pilares integrados são: (1) o Complexo Portuário do Itaqui (em São Luís, com águas profundas na Baía de São Marcos — um dos maiores calados naturais do Brasil); (2) a Estrada de Ferro Carajás (EFC, ~892 km ligando Carajás/PA ao Itaqui passando por Açailândia/MA); e (3) a Ferrovia Norte-Sul (FNS), que se entronca à EFC em Açailândia (ao norte de Imperatriz) e cruza o pátio multimodal de Porto Franco/Imperatriz escoando soja, farelo e celulose.',
        pontosChave: [
          'Açailândia (MA): entroncamento estratégico entre a Ferrovia Norte-Sul e a Estrada de Ferro Carajás.',
          'Porto do Itaqui (São Luís): hub exportador de minério de ferro, grãos do MATOPIBA e celulose.',
        ],
      },
      {
        titulo: '2. Bacias Hidrográficas Maranhenses & Microrregiões Econômicas',
        conteudo:
          'As principais bacias hidrográficas do Maranhão são: Tocantins (limite oeste, abrangendo Imperatriz), Parnaíba (limite leste com o Piauí), Itapecuru (rio genuinamente maranhense que nasce ao sul e deságua no Golfão Maranhense abastecendo grande parte de São Luís via Sistema Italuís), Mearim (maior bacia genuinamente estadual), Pindaré, Turiaçu e Munim. Na história política colonial e imperial, destaque ainda para a França Equinocial (1612 — fundação de São Luís por Daniel de La Touche), a Revolta de Beckman (1684) e a Adesão do Maranhão à Independência do Brasil (28 de julho de 1823 — feriado estadual!).',
        pontosChave: [
          '28 de julho de 1823: Adesão do Maranhão à Independência (diferente do 7 de setembro de 1822; resistência portuguesa liderada em Caxias/São Luís).',
          'Bacia do Rio Itapecuru e Bacia do Rio Mearim: rios genuinamente maranhenses de maior extensão.',
        ],
      },
    ],
    exemploAplicado: {
      titulo: 'Caso Integrado PMMA / GMI — Logística & História do Maranhão',
      cenario:
        'Item de prova afirma que o Maranhão aderiu pacificamente à Independência em 7 de setembro de 1822 e que a Ferrovia Norte-Sul entronca-se com a Estrada de Ferro Carajás na cidade de Balsas.',
      analisePassoAPasso: [
        '1º — Checar Independência do MA: houve forte resistência das tropas portuguesas (Fidié/Caxias) até 28 de julho de 1823 (data oficial da Adesão!).',
        '2º — Checar entroncamento ferroviário: o encontro da FNS com a EFC ocorre em AÇAILÂNDIA (próximo a Imperatriz), não em Balsas.',
      ],
      conclusaoBanca: 'A Adesão do MA foi em 28/07/1823 e o entroncamento ferroviário ocorre em Açailândia rumo ao Porto do Itaqui.',
    },
    jurisprudenciaVinculada: [
      'IMESC-MA / Constituição Estadual MA: 28 de julho é data magna estadual (Adesão do Maranhão à Independência do Brasil).',
    ],
    mnemonicos: [
      {
        sigla: 'ITAQUI + EFC + FNS (Entronca em AÇAILÂNDIA)',
        significado: 'Complexo Portuário do Itaqui recebe cargas da Estrada de Ferro Carajás e da Ferrovia Norte-Sul via Açailândia.',
        aplicacao: 'Lembre-se do corredor Arco Norte ligado diretamente ao oeste maranhense.',
      },
    ],
    dicasProva: [
      'São Luís é a única capital brasileira fundada por franceses (1612 — França Equinocial, Daniel de La Touche), nomeada em homenagem ao rei Luís XIII.',
      'Distinga Rio Tocantins (fronteira oeste com TO) de Rio Parnaíba (fronteira leste com PI) e Rio Itapecuru/Mearim (genuinamente maranhenses).',
    ],
    pegadinhasComparadas: [
      {
        certo: 'A adesão formal do Maranhão à Independência do Brasil ocorreu apenas em 28 de julho de 1823, após resistência lusa.',
        pegadinha: 'Dizer que o Maranhão aderiu imediatamente no dia 7 de setembro de 1822 sem conflitos armados (ERRADO).',
      },
      {
        certo: 'O Rio Itapecuru é totalmente maranhense e abastece grande parcela da Região Metropolitana de São Luís.',
        pegadinha: 'Afirmar que o Rio Parnaíba nasce em São Luís e faz divisa entre Maranhão e Pará (ERRADO — divide MA e PI!).',
      },
    ],
    miniQuizFixacao: [
      {
        pergunta: 'Em qual data histórica comemora-se a Adesão do Maranhão à Independência do Brasil?',
        opcoes: ['28 de julho de 1823.', '7 de setembro de 1822.', '16 de julho de 1852.'],
        corretaIndex: 0,
        explicacao: '28 de julho de 1823 marca a adesão da província do Maranhão após capitulação das forças portuguesas (16/07/1852 é a fundação de Imperatriz!).',
      },
      {
        pergunta: 'Qual município maranhense funciona como entroncamento da Ferrovia Norte-Sul com a Estrada de Ferro Carajás rumo ao Porto do Itaqui?',
        opcoes: ['Açailândia.', 'Pinheiro.', 'Tutóia.'],
        corretaIndex: 0,
        explicacao: 'Em Açailândia ocorre a conexão estratégica entre os trilhos da Norte-Sul e a Estrada de Ferro Carajás.',
      },
    ],
  },

  // === 2. LÍNGUA PORTUGUESA COMPLETA ===
  'regencia-pronomes-relativos': {
    secoesDoutrina: [
      {
        titulo: '1. Verbos de Regência Clássica em Provas (Assistir, Visar, Aspirar, Preferir, Obedecer, Pagar)',
        conteudo:
          'A regência verbal verifica se o verbo exige preposição e qual preposição rege seu complemento: (1) ASSISTIR: no sentido de ver/presenciar é VTI e EXIGE preposição "a" ("O agente assistiu ao vídeo da câmera"); no sentido de prestar ajuda/socorro pode ser VTD ("O médico assistiu o ferido"); no sentido de caber/pertencer é VTI com "a" ("Esse direito assiste ao preso"). (2) VISAR: no sentido de almejar/ter como objetivo exige preposição "a" ("Visamos à aprovação"); no sentido de pôr visto/mirar é VTD ("Visou o passaporte"). (3) ASPIRAR: cheirar = VTD ("Aspirou o gás"); desejar = VTI com "a" ("Aspirou ao cargo"). (4) OBEDECER / DESOBEDECER: são SEMPRE VTI com preposição "a" ("Obedeceu ao sinal" — logo NÃO aceitam pronome "o/a", exigem "lhe": "Obedeceu-lhe"). (5) PREFERIR: prefere-se algo A outra coisa (proibido "do que", "mais", "mil vezes"). (6) PAGAR / PERDOAR: VTD para coisa ("Pagou a multa"), VTI para pessoa ("Pagou ao frentista / Perdoou-lhe").',
        pontosChave: [
          'Esquecer / Lembrar SEM pronome = VTD ("Esqueci o código"). COM pronome = VTI com DE ("Esqueci-me DO código").',
          'Chegar / Ir / Retornar exigem preposição "A" com movimento ("Chegou AO local", "Foi À delegacia" — nunca "em casa" na norma culta!).',
        ],
      },
      {
        titulo: '2. Pronomes Relativos (QUE, QUEM, ONDE, CUJO, O QUAL) & Preposição Antecipada',
        conteudo:
          'Se o verbo ou nome da oração adjetiva exigir preposição, essa preposição DESLOCA-SE OBRIGATORIAMENTE para ANTES do pronome relativo! Ex.: "A norma A QUE o juiz se referiu" (quem se refere, refere-se A algo); "A arma DE QUE o réu precisava" (quem precisa, precisa DE algo). Regras eliminatórias dos relativos: (a) CUJO(A): indica POSSE entre dois substantivos, concorda com o substantivo SEGUINTE e PROÍBE artigo depois ("o código cujo artigo..." — nunca "cujo o artigo"!). (b) ONDE / AONDE: restringem-se EXCLUSIVAMENTE a LUGAR FÍSICO! Onde = verbos estáticos/preposição EM ("A cidade onde mora"); Aonde = verbos de movimento/preposição A ("O prédio aonde foi"). Jamais use "onde" para tempo, situação ou documento ("O artigo onde diz..." -> ERRADO! Use "em que" ou "no qual"). (c) QUEM: só se refere a pessoa/personificação e sempre exige preposição antes ("O delegado A QUEM obedeci").',
        pontosChave: [
          'Proibido usar "cujo o / cuja a": artigo após "cujo" anula imediatamente a alternativa!',
          'Proibido usar "onde" para ideias abstratas, reuniões ou documentos: substitua por "em que" / "na qual".',
        ],
      },
    ],
    exemploAplicado: {
      titulo: 'Análise CEBRASPE / FSADU — Deslocamento de Preposição e Cujo',
      cenario:
        'Julgue a correção: "O relatório cujo o teor assistimos ontem refere-se ao local aonde ocorreu o acidente."',
      analisePassoAPasso: [
        '1º erro ("cujo o teor"): "cujo" já contém ideia de artigo/determinação; não se usa artigo depois de cujo.',
        '2º erro ("teor assistimos"): quem assiste (vê/presencia) assiste A algo -> falta a preposição "a" antes de cujo ("a cujo teor assistimos").',
        '3º erro ("local aonde ocorreu"): o verbo "ocorrer" é estático (ocorre EM algum lugar), portanto exige ONDE (ou em que), não "aonde".',
      ],
      conclusaoBanca: 'Forma culta correta: "O relatório a cujo teor assistimos ontem refere-se ao local onde ocorreu o acidente."',
    },
    jurisprudenciaVinculada: [
      'CEBRASPE & FGV: 100% de rigor na cobrança de "a cujo / de cujo / em que" e na distinção entre "onde" físico e "em que" abstrato.',
    ],
    mnemonicos: [
      {
        sigla: 'OPAR-V (Sempre A ou VTI)',
        significado: 'Obedecer, Pagar (pessoa), Assistir (ver), Responder, Visar (objetivar) exigem preposição A.',
        aplicacao: 'Use LHE (objeto indireto) em vez de O/A para pessoa com esses verbos (ex.: Obedeceu-lhe).',
      },
    ],
    dicasProva: [
      'Substitua o relativo pela palavra antecedente dentro da 2ª oração para testar a preposição: "o artigo [de] que gostei" -> "gostei DO artigo" (exige DE!).',
      'Lembre de "namorar": é VTD ("Ele namora a aluna" — sem "com"!).',
    ],
    pegadinhasComparadas: [
      {
        certo: 'A lei a que me refiro entrou em vigor e o agente a cujo comando estamos subordinados agiu com zelo.',
        pegadinha: 'Usar "a lei que me refiro" (omissão de preposição) ou "cujo o comando" (artigo proibido após cujo).',
      },
      {
        certo: 'A minuta em que constam os requisitos técnicos foi aprovada na sessão em que votamos o edital.',
        pegadinha: 'Escrever "a minuta onde constam" ou "a sessão onde votamos" — minuta e sessão não são espaços físicos.',
      },
    ],
    miniQuizFixacao: [
      {
        pergunta: 'Assinale a alternativa que obedece integralmente à regência culta e ao emprego do pronome relativo:',
        opcoes: [
          'A legislação a que nos submetemos exige atenção.',
          'O manual cujo o capítulo li ontem é antigo.',
          'O decreto onde prevê o prazo foi revogado.',
        ],
        corretaIndex: 0,
        explicacao: 'Quem se submete, submete-se A algo -> preposição "a" deslocada antes de "que". Em B há artigo proibido após cujo; em C "onde" refere-se a documento.',
      },
      {
        pergunta: 'Em qual frase o verbo "assistir" está empregado no sentido de "presenciar/ver" conforme a norma padrão?',
        opcoes: [
          'O escrivão assistiu ao interrogatório com atenção.',
          'O perito assistiu o laudo da madrugada.',
          'Os agentes assistiram o vídeo de monitoramento.',
        ],
        corretaIndex: 0,
        explicacao: 'No sentido de ver/presenciar, "assistir" é transitivo indireto e exige preposição "a" ("assistiu ao interrogatório").',
      },
    ],
  },

  'pontuacao-virgula-sintaxe': {
    secoesDoutrina: [
      {
        titulo: '1. Regra de Ouro da Vírgula: A Ordem Direta SVC e o Que NÃO Pode Ser Separado',
        conteudo:
          'A frase em ordem direta (Sujeito + Verbo + Complemento + Adjunto Adverbial) NÃO admite vírgula entre seus termos nucleares! É erro gravíssimo e mortal em qualquer banca separar por vírgula: (a) o SUJEITO do VERBO — mesmo quando o sujeito é longo ("Todos os candidatos aprovados nas etapas anteriores da polícia judicial, compareceram" -> PROIBIDO!) ou oracional ("Quem estuda com constância, passa" -> PROIBIDO!); (b) o VERBO do seu COMPLEMENTO (OD ou OI). As únicas hipóteses legítimas de vírgula entre sujeito e verbo ocorrem quando há DUAS vírgulas isolando um aposto ou adjunto intercalado entre eles ("O candidato, após meses de preparo, foi aprovado").',
        pontosChave: [
          'Regra S-V-C: nunca coloque uma única vírgula entre Sujeito e Verbo ou entre Verbo e Objeto!',
          'Termos intercalados exigem SEMPRE par de vírgulas (uma na abertura, outra no fechamento).',
        ],
      },
      {
        titulo: '2. Adjunto Adverbial Deslocado, Orações Adjetivas (Restritiva x Explicativa) e Ponto e Vírgula',
        conteudo:
          'Quando o Adjunto Adverbial vem deslocado para o início ou meio da oração: se for LONGO (3 ou mais palavras), a vírgula é OBRIGATÓRIA ("Durante a madrugada fria da última sexta-feira, a equipe efetuou a prisão"); se for CURTO (1 ou 2 palavras como "Ontem", "Aqui"), a vírgula é FACULTATIVA ("Ontem(,) choveu"). Nas orações subordinadas adjetivas: SEM vírgula = RESTRITIVA (delimita apenas parte do conjunto); COM vírgula = EXPLICATIVA (atribui característica a TODOS do conjunto). Trocar uma pela outra NÃO gera erro gramatical, mas ALTERA RADICALMENTE O SENTIDO (pegadinha nº 1 do CEBRASPE!). Use ponto e vírgula (;) antes de conjunções adversativas/conclusivas deslocadas ("Ele estudou muito; foi, porém, surpreendido") ou para separar itens extensos de enumeração com vírgulas internas.',
        pontosChave: [
          'Adjetiva sem vírgula = somente alguns (Restritiva); com vírgula = todos sem exceção (Explicativa).',
          'Antes de "e": usa-se vírgula apenas quando os sujeitos das orações forem DIFERENTES ou houver polissíndeto/adversidade.',
        ],
      },
    ],
    exemploAplicado: {
      titulo: 'Pegadinha Clássica CEBRASPE — Oração Adjetiva com Vírgula vs Sem Vírgula',
      cenario:
        'Texto original: "Os agentes que concluíram o curso receberam armamento." A banca propõe reescrever como: "Os agentes, que concluíram o curso, receberam armamento.", afirmando manter correção e sentido.',
      analisePassoAPasso: [
        '1º — Correção gramatical: ambas estão gramaticalmente corretas.',
        '2º — Sentido: na original (restritiva, sem vírgulas), apenas os agentes que fizeram o curso receberam armas; na reescrita (explicativa, entre vírgulas), pressupõe-se que TODOS os agentes concluíram o curso e TODOS receberam!',
      ],
      conclusaoBanca: 'Mantém a correção gramatical, mas NÃO preserva o sentido original — assertiva da banca ERRADA.',
    },
    jurisprudenciaVinculada: [
      'CEBRASPE & FGV: Alteração de sentido entre adjetiva restritiva e explicativa aparece em mais de 30% das provas policiais.',
    ],
    mnemonicos: [
      {
        sigla: 'S | V | C (Muro sem Porteira)',
        significado: 'Nunca separe Sujeito de Verbo, nem Verbo de Complemento com vírgula solta.',
        aplicacao: 'Se encontrar vírgula única separando um sujeito comprido do verbo, elimine a opção na hora!',
      },
    ],
    dicasProva: [
      'Cuidado com termos deslocados entre sujeito e verbo: se colocaram UMA vírgula e esqueceram a segunda de fechamento, a frase está ERRADA.',
      'Conjunção adversativa ou conclusiva deslocada após o verbo (ex.: "O laudo, portanto, foi conclusivo") vem obrigatoriamente ENTRE vírgulas.',
    ],
    pegadinhasComparadas: [
      {
        certo: 'Os peritos que atuaram no caso entregaram o laudo no prazo (apenas aqueles que atuaram — restritiva).',
        pegadinha: 'Dizer que isolar "que atuaram no caso" por vírgulas preserva exatamente a mesma informação restritiva (ERRADO — muda para explicativa!).',
      },
      {
        certo: 'No fim da tarde chuvosa de sexta-feira, a equipe encerrou a operação (adjunto adverbial longo anteposto com vírgula obrigatória).',
        pegadinha: 'Colocar vírgula solta após sujeito extenso: "A equipe tática designada para a operação na fronteira sul, encerrou a missão" (ERRADO!).',
      },
    ],
    miniQuizFixacao: [
      {
        pergunta: 'Em "Os policiais, que portavam colete balístico, avançaram pelo corredor", as vírgulas indicam que:',
        opcoes: [
          'Todos os policiais mencionados portavam colete balístico (sentido explicativo).',
          'Apenas uma parcela dos policiais usava colete (sentido restritivo).',
          'Há erro de pontuação por separar sujeito do verbo.',
        ],
        corretaIndex: 0,
        explicacao: 'Entre vírgulas, a oração adjetiva torna-se explicativa e generaliza a característica para todo o grupo citado.',
      },
      {
        pergunta: 'Qual frase apresenta pontuação INCORRETA segundo a norma culta?',
        opcoes: [
          'Todos os servidores lotados na unidade regional de Imperatriz, deverão assinar o ponto.',
          'Durante o plantão noturno na rodovia federal, duas viaturas prestaram socorro.',
          'O condutor, entretanto, recusou o exame de alcoolemia.',
        ],
        corretaIndex: 0,
        explicacao: 'Na opção A há uma vírgula proibida separando o núcleo do sujeito ("Todos os servidores...") de seu verbo ("deverão").',
      },
    ],
  },

  'ortografia-acentuacao-colocacao-pronominal': {
    secoesDoutrina: [
      {
        titulo: '1. Acentuação Gráfica (Novo Acordo Ortográfico) — As Regras que Mais Caem',
        conteudo:
          'Proparoxítonas: TODAS são acentuadas ("cárcere", "jurídico", "íntegro"). Paroxítonas: acentuam-se as terminadas em R, X, N, L, I(s), U(s), UM/UNS, ÃO(s), Ã(s), PS e DITONGO crescente/decrescente ("júri", "táxi", "vírus", "bônus", "órgão", "história", "polícia", "fáceis") — ATENÇÃO: NÃO se acentuam paroxítonas terminadas em ENS ("hifens", "itens", "jovens" SEM acento! Salvo "hífen" no singular!), nem ditongos abertos ÉI/ÓI em paroxítonas ("ideia", "jiboia", "assembleia", "heroico" SEM acento!), nem o "i" após ditongo em paroxítona ("feiura", "bocaiuva"). Oxítonas: acentuam-se as terminadas em A(s), E(s), O(s), EM/ENS ("refém", "armazéns", "você") + ditongos abertos ÉU/ÉI/ÓI ("papéis", "herói", "chapéu"). Monossílabos tônicos: A(s), E(s), O(s). Hiatos I e U tônicos sozinhos ou com S (sem NH depois): "saída", "saúde", "país". Acento diferencial: só permanecem "pôde" (passado) vs "pode" (presente); "pôr" (verbo) vs "por" (preposição); e "têm/vêm" (plural) vs "tem/vem" (singular), além de derivados ("detém/detêm", "mantém/mantêm").',
        pontosChave: [
          '"Itens", "hifens", "ideia", "heroico", "para" (verbo), "pelo" (subst.), "voo" e "creem/leem": TODOS perderam o acento no Novo Acordo!',
          'Regra dos hiatos "têm/vêm" vs "detém/mantêm": no singular oxítonos derivados levam acento AGUDO (detém); no plural levam CIRCUNFLEXO (detêm).',
        ],
      },
      {
        titulo: '2. Colocação Pronominal (Próclise, Ênclise e Mesóclise)',
        conteudo:
          'Ordem de prioridade na colocação dos pronomes átonos (me, te, se, o, a, lhe, nos, vos): (1º) PRÓCLISE OBRIGATÓRIA diante de palavras atrativas: negação ("Não se aplica"), advérbio sem vírgula ("Sempre me respondeu" — com vírgula após o advérbio, volta à ênclise: "Hoje, lembra-se"), pronomes relativos/indefinidos/interrogativos/demonstrativos neutros ("Quem me chamou?", "Todos se apresentaram", "A lei que o protege"), conjunções subordinativas ("Embora se esforce") e frases exclamativas/optativas ("Bons ventos o levem!"). (2º) PROIBIÇÕES ABSOLUTAS: NUNCA iniciar frase com pronome átono ("Me dê" -> errado; certo: "Dê-me") e NUNCA usar ênclise após verbo no futuro ("Fará-se" -> errado; certo com atrativa: "Não se fará" ou mesóclise sem atrativa: "Far-se-á") nem após particípio ("Tinha entregado-me" -> errado; certo: "Tinha-me entregado").',
        pontosChave: [
          'Mesóclise só existe no Futuro do Presente ou do Pretérito quando NÃO houver palavra atrativa antes ("Realizar-se-á" vs "Não se realizará").',
          'Em locuções verbais sem atrativa, pode-se usar ênclise no auxiliar ou no infinitivo/gerúndio; se houver particípio, nunca após o particípio.',
        ],
      },
    ],
    exemploAplicado: {
      titulo: 'Bateria FSADU/CEBRASPE — Acentuação Pós-Acordo e Próclise',
      cenario:
        'Verifique os desvios em: "Não realizar-se-á a assembleia heróica porque os ítens não mantêm-se válidos."',
      analisePassoAPasso: [
        '1º — "Não realizar-se-á": há palavra negativa ("Não" = atrativa), que proíbe mesóclise e exige próclise -> "Não se realizará".',
        '2º — "heróica": ditongo aberto "ói" em palavra paroxítona perdeu o acento -> "heroica".',
        '3º — "ítens": paroxítona terminada em ENS não leva acento -> "itens".',
        '4º — "não mantêm-se": novamente o "não" exige próclise -> "não se mantêm".',
      ],
      conclusaoBanca: 'Frase correta: "Não se realizará a assembleia heroica porque os itens não se mantêm válidos."',
    },
    jurisprudenciaVinculada: [
      'Acordo Ortográfico da Língua Portuguesa (Decreto nº 6.583/2008): vigência obrigatória em todas as bancas de concurso público.',
    ],
    mnemonicos: [
      {
        sigla: 'NA-PRO-CON-AD (Atração para Próclise)',
        significado: 'Negativa · Pronome (Relativo/Indefinido/Interrogativo) · Conjunção Subordinativa · Advérbio (sem vírgula).',
        aplicacao: 'Viu qualquer um deles antes do verbo? O pronome átono PULA para antes do verbo obrigatoriamente.',
      },
    ],
    dicasProva: [
      'A banca adora colocar vírgula logo depois de "Hoje": "Hoje, apresentou-se o agente" -> a vírgula isola o advérbio e bloqueia a atração, tornando a ênclise correta!',
      'Cuidado com "porque" (resposta/explicação = pois), "por que" (pergunta/pelo qual), "porquê" (substantivo com "o") e "por quê" (fim de frase antes de ponto).',
    ],
    pegadinhasComparadas: [
      {
        certo: 'Os policiais detêm o suspeito enquanto a juíza detém a competência decisória (plural = ê; singular = é).',
        pegadinha: 'Usar "os agentes têm" sem acento ou "itens / hifens" acentuados por analogia a "hífen" (ERRADO!).',
      },
      {
        certo: 'A norma segundo a qual se aplicam as sanções foi publicada, mas não se aplicará retroativamente.',
        pegadinha: 'Escrever "não aplicar-se-á" (a palavra negativa atrai o "se" e derruba a mesóclise!).',
      },
    ],
    miniQuizFixacao: [
      {
        pergunta: 'Assinale a opção em que todas as palavras estão corretamente grafadas e acentuadas:',
        opcoes: [
          'Heroico, assembleia, itens, detêm.',
          'Heróico, assembléia, ítens, detém (plural).',
          'Ideia, vôo, póde (presente), hífen.',
        ],
        corretaIndex: 0,
        explicacao: 'Ditongos abertos em paroxítonas (heroico, assembleia, ideia) e paroxítonas em -ens (itens) não levam acento; "detêm" leva circunflexo no plural.',
      },
      {
        pergunta: 'Em qual alternativa a colocação pronominal está de acordo com a norma culta?',
        opcoes: [
          'Nunca se esqueça da cadeia de custódia.',
          'Me entregaram o auto de infração agora.',
          'Entregarei-te os documentos amanhã.',
        ],
        corretaIndex: 0,
        explicacao: '"Nunca" é palavra atrativa (advérbio negativo) exigindo próclise ("Nunca se esqueça"). Proibido iniciar frase com "Me" ou usar ênclise em verbo no futuro ("Entregarei-te").',
      },
    ],
  },

  'port-morfologia-vozes-verbais': {
    secoesDoutrina: [
      {
        titulo: '1. Vozes Verbais: Ativa, Passiva Analítica, Passiva Sintética ("SE" Apassivador) e Reflexiva',
        conteudo:
          'Na Voz Ativa, o sujeito pratica a ação ("O perito examinou os vestígios"). Na Voz Passiva Analítica, há locução com verbo auxiliar (ser/estar) + particípio ("Os vestígios foram examinados pelo perito"). Na Voz Passiva Sintética (ou Pronominal), usa-se VTD ou VTDI + pronome apassivador "SE" + sujeito paciente sem preposição ("Examinaram-se os vestígios" -> equivale a "Os vestígios foram examinados", logo o verbo CONCORDA com o sujeito no plural!). Atenção absoluta ao contraste com o Índice de Indeterminação do Sujeito (IIS): quando "SE" liga-se a VTI, VI ou VL (com preposição ou sem objeto direto!), o sujeito é indeterminado e o verbo fica RIGOROSAMENTE NO SINGULAR ("Precisa-se de agentes", "Trata-se de infrações", "Vive-se bem aqui")!',
        pontosChave: [
          'VTD + SE = Partícula Apassivadora (PA) -> concorda com o sujeito ("Alugam-se casas", "Apreenderam-se armas").',
          'VTI / VI / VL + SE = Índice de Indeterminação do Sujeito (IIS) -> verbo SEMPRE na 3ª pessoa do singular ("Trata-se de crimes", "Obedece-se às leis").',
        ],
      },
      {
        titulo: '2. Emprego e Flexão de Tempos Verbais + Valores de "QUE" e "SE"',
        conteudo:
          'Observe na transição da Voz Ativa para a Passiva: mantém-se exatamente o MESMO tempo e modo verbal no auxiliar "ser"! Ex.: "O agente lavra (pres. ind.) o auto" -> "O auto é (pres. ind.) lavrado pelo agente"; "O agente lavrou (pret. perf.)" -> "O auto foi (pret. perf.) lavrado"; "O agente lavrara (m-q-p)" -> "foralavrado". Outra questão recorrente da FGV/CEBRASPE é distinguir "QUE" pronome relativo (substituível por "o qual/a qual", inicia oração adjetiva) de "QUE" conjunção integrante (substitui toda a oração por "ISSO", inicia oração substantiva).',
        pontosChave: [
          'Se puder trocar a oração por "ISSO", o "QUE" é conjunção integrante ("Afirmou que virá" = "Afirmou ISSO").',
          'Se puder trocar o "QUE" por "o qual/a qual", é pronome relativo ("O código que li" = "O código o qual li").',
        ],
      },
    ],
    exemploAplicado: {
      titulo: 'Contraste Fatal de Provas — "Vendem-se" vs "Precisa-se"',
      cenario:
        'A banca compara: (I) "Instauraram-se dois inquéritos policiais." e (II) "Tratam-se de crimes inafiançáveis."',
      analisePassoAPasso: [
        'Item I: "Instaurar" é VTD (quem instaura, instaura algo). "Dois inquéritos" é sujeito paciente plural -> verbo no plural ("Instauraram-se") = CORRETO.',
        'Item II: "Tratar de" é VTI com preposição "de". O "se" é IIS -> o verbo DEVE ficar no singular ("Trata-se de crimes inafiançáveis") = ERRADO no plural.',
      ],
      conclusaoBanca: 'Item I certo (Partícula Apassivadora); Item II errado (IIS impõe singular invariável).',
    },
    jurisprudenciaVinculada: [
      'CEBRASPE / FSADU / FGV: Concordância da partícula "se" e conversão de voz ativa em passiva analítica mantêm peso máximo em todas as provas.',
    ],
    mnemonicos: [
      {
        sigla: 'TEM PREPOSIÇÃO? SINGULAR NO BOTÃO!',
        significado: 'Se após o verbo + SE houver preposição (de, a, em, com), NÃO pode ser sujeito paciente -> verbo fica no SINGULAR (IIS)!',
        aplicacao: '"Necessita-se de peritos", "Assiste-se a boas aulas", "Obedece-se às normas".',
      },
    ],
    dicasProva: [
      'Ao passar da ativa para a passiva, o Objeto Direto vira Sujeito Paciente e o Sujeito vira Agente da Passiva ("pelo..."). Verbo intransitivo ou transitivo indireto (exceto raros como "obedecer" arcaico) não admite voz passiva!',
      'Para identificar "SE" conjunção condicional, troque por "CASO"; para "SE" integrante, troque a oração por "ISSO" ("Não sei se virá" = "Não sei ISSO").',
    ],
    pegadinhasComparadas: [
      {
        certo: 'Trata-se de provas ilícitas derivadas de violação domiciliar (verbo obrigatoriamente no singular).',
        pegadinha: 'Escrever "Tratam-se de provas ilícitas" concordando por atração com "provas" preposicionado (ERRADO!).',
      },
      {
        certo: 'Apreenderam-se vinte carregadores na diligência (= Vinte carregadores foram apreendidos).',
        pegadinha: 'Deixar no singular: "Apreendeu-se vinte carregadores na diligência" (ERRADO — sujeito paciente plural!).',
      },
    ],
    miniQuizFixacao: [
      {
        pergunta: 'Em qual frase o pronome "se" exige obrigatoriamente o verbo no SINGULAR (Índice de Indeterminação do Sujeito)?',
        opcoes: [
          'Trata-se de procedimentos sigilosos no inquérito.',
          'Lavraram-se os autos de prisão em flagrante.',
          'Analisaram-se todas as amostras coletadas.',
        ],
        corretaIndex: 0,
        explicacao: '"Tratar de" é transitivo indireto (tem preposição "de"), caracterizando sujeito indeterminado e impondo verbo no singular ("Trata-se").',
      },
      {
        pergunta: 'Transpondo "A perícia identificará as digitais" para a voz passiva analítica, mantendo tempo e modo:',
        opcoes: [
          'As digitais serão identificadas pela perícia.',
          'As digitais foram identificadas pela perícia.',
          'As digitais seriam identificadas pela perícia.',
        ],
        corretaIndex: 0,
        explicacao: '"Identificará" está no Futuro do Presente do Indicativo -> auxiliar "ser" deve ir para o mesmo tempo ("serão identificadas").',
      },
    ],
  },

  'port-sintaxe-periodo-composto': {
    secoesDoutrina: [
      {
        titulo: '1. Conjunções Coordenativas e Subordinativas: Valores Semânticos Decisivos',
        conteudo:
          'Mais de 35% das questões de Língua Portuguesa do CEBRASPE, FGV e FSADU pedem substituição de conectivos preservando sentido e correção! Domine os blocos: (a) ADVERSIDADE / OPOSIÇÃO: mas, porém, contudo, todavia, entretanto, no entanto (coordenativas; sempre após a 1ª oração — "mas" nunca vai entre vírgulas após o verbo!). (b) CONCESSÃO (subordinada que admite obstáculo vencido): embora, ainda que, mesmo que, conquanto, apesar de, malgrado, posto que (atenção: no padrão culto e CEBRASPE, "posto que" = embora [concessiva], NUNCA causa!; exigem verbo no SUBJUNTIVO!). (c) CAUSA (motivo anterior): porque, pois (antes do verbo), visto que, já que, uma vez que, porquanto, como (anteposto). (d) CONSEQUÊNCIA (resultado): tão/tanto/tamanho... que, de modo que, de sorte que. (e) CONCLUSÃO: logo, portanto, por isso, assim, pois (depois do verbo, entre vírgulas!). (f) FINALIDADE: a fim de que, para que. (g) PROPORÇÃO: à medida que, à proporção que (ambas COM crase!), quanto mais... mais.',
        pontosChave: [
          'NUNCA misture Concessão ("embora/conquanto") com Causa ("já que/visto que"): elas têm sentidos opostos!',
          '"À medida que" = proporção (COM crase); "na medida em que" = causa (= já que, SEM crase!).',
        ],
      },
      {
        titulo: '2. "POIS" Explicativo vs "POIS" Conclusivo & "CONQUANTO" vs "PORQUANTO"',
        conteudo:
          'Armadilha clássica de conectivos irmãos na grafia e opostos no sentido: (1) CONQUANTO = EMBORA (concessiva -> quebra expectativa -> verbo no subjuntivo); PORQUANTO = PORQUE (causa/explicação). (2) POIS antes do verbo = explicativo/causal ("Corram, pois a chuva começou"); POIS deslocado depois do verbo e entre vírgulas = CONCLUSIVO ("Estudou bastante; merece, pois, aprovação" = logo, portanto!). (3) CASO vs SE: embora ambos indiquem condição, "caso" pede subjuntivo ("Caso chova...") enquanto "se" no futuro usa futuro do subjuntivo ("Se chover...") — por isso ao trocar "se" por "caso" sem ajustar o verbo surge erro gramatical!',
        pontosChave: [
          'PORQUANTO = PORQUE (Causa); CONQUANTO = EMBORA (Concessão).',
          'Trocar "posto que" ou "conquanto" por "visto que" muda de concessão para causa e torna o item ERRADO.',
        ],
      },
    ],
    exemploAplicado: {
      titulo: 'Substituição de Conectivo CEBRASPE — Concessão x Adversidade x Causa',
      cenario:
        'Frase: "Embora o condutor apresentasse sinais de embriaguez, a defesa alegou nulidade." Banca propõe substituir "Embora" por "Conquanto" ou por "Visto que".',
      analisePassoAPasso: [
        '1º — "Embora" é concessiva e rege subjuntivo ("apresentasse").',
        '2º — Trocar por "Conquanto": também é concessiva e compatível com subjuntivo ("apresentasse") -> PRESERVA correção e sentido!',
        '3º — Trocar por "Visto que": é CAUSAL -> destrói a lógica de oposição/concessão -> ERRADO!',
      ],
      conclusaoBanca: '"Conquanto" substitui "Embora" perfeitamente; "Visto que" inverte a relação lógica para causa.',
    },
    jurisprudenciaVinculada: [
      'CEBRASPE / FGV: Substituição entre conjunções concessivas (embora/conquanto/ainda que/não obstante) e adversativas (contudo/todavia/entretanto) é questão certa.',
    ],
    mnemonicos: [
      {
        sigla: 'CON-QUANTO = CON-CESSÃO (Embora) | POR-QUANTO = POR-QUE (Causa)',
        significado: 'O prefixo entrega o sentido: CON -> Concessiva; POR -> Porque (Causal).',
        aplicacao: 'Mata instantaneamente o par de conjunções arcaicas mais cobrado em carreiras policiais.',
      },
    ],
    dicasProva: [
      'Ao substituir uma concessiva ("Embora chovesse, saiu") por uma adversativa ("Choveu, mas saiu"), lembre que o conectivo muda de lugar para a outra oração e o verbo sai do subjuntivo para o indicativo!',
      '"Como" no início da frase pode ser causal ("Como choveu muito, a via alagou" = Já que choveu muito).',
    ],
    pegadinhasComparadas: [
      {
        certo: 'O delegado deferiu a busca, pois havia indícios prévios (explicativo). Os indícios eram sólidos; a busca, pois, foi lícita (conclusivo).',
        pegadinha: 'Trocar "pois" posposto ao verbo (entre vírgulas) por "porque" afirmando equivalência de sentido (ERRADO — posposto ao verbo equivale a "portanto"!).',
      },
      {
        certo: 'Na medida em que o tráfico é crime permanente, exige-se fundada razão prévia para ingresso domiciliar.',
        pegadinha: 'Escrever "na medida que" (falta "em") ou "à medida em que" (contaminação errada entre "à medida que" e "na medida em que").',
      },
    ],
    miniQuizFixacao: [
      {
        pergunta: 'Em "Conquanto a norma previsse prazo de 30 dias, o recurso foi protocolado fora do termo", a conjunção "Conquanto" equivale semanticamente a:',
        opcoes: ['Embora.', 'Porquanto.', 'Portanto.'],
        corretaIndex: 0,
        explicacao: 'Conquanto é conjunção subordinativa concessiva, equivalente a "embora", "ainda que" e "mesmo que".',
      },
      {
        pergunta: 'Na frase "Os prazos foram cumpridos; a autuação, pois, mantém sua plena validade", o vocábulo "pois" expressa ideia de:',
        opcoes: ['Conclusão (= portanto).', 'Explicação (= porque).', 'Condição (= caso).'],
        corretaIndex: 0,
        explicacao: 'Deslocado após o verbo e isolado entre vírgulas, "pois" assume valor conclusivo equivalente a "portanto" ou "logo".',
      },
    ],
  },

  'port-pontuacao-avancada': {
    secoesDoutrina: [
      {
        titulo: '1. Ponto e Vírgula (;), Dois-Pontos (:) e Travessão (—) na Reescrita de Bancas',
        conteudo:
          'Além da vírgula, o CEBRASPE testa frequentemente o intercâmbio entre vírgulas duplas, parênteses e travessões para isolar termos explicativos, apostos ou orações intercaladas ("A cadeia de custódia — prevista no Art. 158-A do CPP — assegura a rastreabilidade"). Cuidado: se uma expressão intercalada no meio da frase abre com travessão, deve fechar com travessão (ou ponto final se terminar o período), nunca abrindo com travessão e fechando com vírgula sozinha (exceto quando o travessão encerra um aposto antes de pausa já exigida pela oração principal!). Os DOIS-PONTOS introduzem enumeração, explicação, citação literal ou síntese conclusiva; o PONTO E VÍRGULA separa orações coordenadas extensas que já possuem vírgulas internas ou antecede conjunções adversativas/conclusivas deslocadas.',
        pontosChave: [
          'Travessões duplos ou parênteses podem substituir as duas vírgulas de aposto/oração intercalada preservando correção e sentido.',
          'Nunca use dois-pontos diretamente após preposição ou verbo ligando termos sem pausa lógica salvo em listagens verticais oficiais.',
        ],
      },
      {
        titulo: '2. Vírgula Antes de Conjunções Coordenativas ("E", "MAS", "OU") e Elipse Verbal',
        conteudo:
          'Embora "e" seja aditiva e geralmente dispense vírgula, ela passa a ser CORRETA/RECOMENDADA em três situações: (1) sujeitos diferentes nas orações ligadas por "e" ("O escrivão lavrou o termo, e o perito recolheu a amostra"); (2) repetição enfática do conectivo — polissíndeto ("Trabalha, e estuda, e revisa"); (3) quando o "e" assume valor adversativo (= mas: "Estudou muito, e não leu o edital"). Outro ponto campeão é a vírgula por ZEUGMA (elipse de verbo subentendido): "O investigador atua no inquérito; o guarda, no patrulhamento" (vírgula indica supressão de "atua").',
        pontosChave: [
          'Vírgula vicária (zeugma): marca a omissão de verbo já dito anteriormente ("Eu prefiro penal; você, trânsito").',
          'Antes de "ou": usa-se vírgula apenas quando indica retificação ("ou seja", "ou melhor") ou alternância enfática.',
        ],
      },
    ],
    exemploAplicado: {
      titulo: 'Análise CEBRASPE — Substituição por Travessões e Zeugma',
      cenario:
        'Frase: "O Estatuto Geral, sancionado em 2014, unificou as guardas; o CTB, os agentes de trânsito."',
      analisePassoAPasso: [
        '1º — "sancionado em 2014": oração participial explicativa intercalada -> pode trocar as vírgulas por travessões ("— sancionado em 2014 —").',
        '2º — "; o CTB, os agentes": ponto e vírgula separa orações coordenadas paralelas, e a vírgula após CTB marca elipse do verbo "unificou" (zeugma) — CORRETO!',
      ],
      conclusaoBanca: 'Troca por travessões mantém correção e a vírgula após "CTB" é obrigatória pela elipse verbal.',
    },
    jurisprudenciaVinculada: [
      'CEBRASPE / FGV: Uso de travessões duplos em segmentos explicativos e vírgula por elipse verbal são clássicos em textos jurídicos/jornalísticos.',
    ],
    mnemonicos: [
      {
        sigla: '2V = 2T = 2P (Intercalação Simétrica)',
        significado: 'Duas Vírgulas, Dois Travessões ou Dois Parênteses são intercambiáveis para isolar explicações/apostos intercalados.',
        aplicacao: 'Verifique sempre se abriu e fechou com o mesmo sinal gráfico!',
      },
    ],
    dicasProva: [
      'Quando "e" liga orações com sujeitos DIFERENTES, a vírgula antes do "e" está gramaticalmente correta — não a considere erro automaticamente!',
      'Em orações intercaladas curtas ou longas, confira sempre a existência da vírgula de fechamento antes do verbo.',
    ],
    pegadinhasComparadas: [
      {
        certo: 'O laudo pericial — elaborado em três laudas — fundamentou a denúncia do Ministério Público.',
        pegadinha: 'Dizer que a substituição dos travessões por vírgulas compromete a correção sintática do período (ERRADO — mantém plena correção!).',
      },
      {
        certo: 'A Polícia Federal investiga crimes contra a União, e a Polícia Civil apura infrações estaduais comuns (sujeitos distintos admitem vírgula antes de "e").',
        pegadinha: 'Afirmar que a vírgula antes da conjunção "e" é sempre proibida na norma culta da língua portuguesa (ERRADO!).',
      },
    ],
    miniQuizFixacao: [
      {
        pergunta: 'Em "À Polícia Militar cabe o policiamento ostensivo; à Polícia Civil, a investigação criminal", a vírgula após "Civil" justifica-se por:',
        opcoes: [
          'Indicar a elipse (supressão) da forma verbal "cabe" já expressa anteriormente.',
          'Separar o sujeito do seu predicado verbal.',
          'Isolar uma oração subordinada adverbial temporal.',
        ],
        corretaIndex: 0,
        explicacao: 'Trata-se da vírgula vicária (zeugma), empregada para marcar a omissão do verbo subentendido ("cabe") na segunda oração.',
      },
      {
        pergunta: 'Qual alternativa apresenta substituição gramaticalmente adequada para as vírgulas de "O inquérito policial, procedimento administrativo inquisitorial, subsidia o MP"?',
        opcoes: [
          'O inquérito policial — procedimento administrativo inquisitorial — subsidia o MP.',
          'O inquérito policial; procedimento administrativo inquisitorial; subsidia o MP.',
          'O inquérito policial: procedimento administrativo inquisitorial, subsidia o MP.',
        ],
        corretaIndex: 0,
        explicacao: 'O aposto explicativo pode ser isolado igualmente por duas vírgulas, dois travessões ou parênteses.',
      },
    ],
  },

  'port-semantica-tipologia-redacao-oficial': {
    secoesDoutrina: [
      {
        titulo: '1. Tipologia Textual & Semântica (Coesão Referencial, Polissemia, Parônimos)',
        conteudo:
          'Diferencie os 5 tipos textuais clássicos: (1) Narrativo (enredo, personagens, progressão temporal — verbos no pretérito perfeito/imperfeito); (2) Descritivo (retrato estático, adjetivação, caracterização simultânea); (3) Dissertativo-Expositivo (apresenta/explica conceitos de modo objetivo sem defesa de tese polêmica); (4) Dissertativo-Argumentativo (defende tese com argumentos lógicos e persuasão — típico de editoriais CEBRASPE); (5) Injuntivo (instruções/comandos com verbo no imperativo/infinitivo: editais, leis, manuais). Na semântica, atenção aos parônimos policiais: FLAGANTE (evidente/ardente) vs FLAGRANTE (no ato do crime); INFRAÇÃO (violação à lei) vs INFLAÇÃO (alta de preços); MANDADO (ordem judicial) vs MANDATO (representação política/procuração); RATIFICAR (confirmar) vs RETIFICAR (corrigir).',
        pontosChave: [
          'Coesão Anafórica: retoma termo JÁ citado (pronome "esse/essa", "ele", "onde"); Catafórica: antecipa o que SERÁ dito ("estes/isto" antes de dois-pontos).',
          'Ratificar = confirmar ("ratificou a prisão"); Retificar = corrigir ("retificou o erro de digitação").',
        ],
      },
      {
        titulo: '2. Manual de Redação da Presidência da República (3ª Edição) — Padrão Ofício PF/PRF',
        conteudo:
          'A 3ª edição do Manual de Redação da Presidência da República (MRPR) unificou os antigos Ofício, Aviso e Memorando no PADRÃO OFÍCIO! Seus atributos obrigatórios são: clareza, precisão, objetividade, concisão, coesão/coerência, impessoalidade, formalidade e padronização. Pontos que despencam em provas federais (PF e PRF): (1) Pronomes de Tratamento: acabou "Vossa Senhoria" para autoridades em geral — hoje usa-se "Senhor(a)" seguido do cargo, reservando "Vossa Excelência" apenas a Chefes de Poder/Ministros/Governadores/Magistrados/Senadores/Deputados, e o vocativo passou a ser "Senhor(a) [Cargo]," (exceto Presidente/Rei/Papa: "Excelentíssimo Senhor Presidente da República,"); (2) NÃO se usa mais "Ilustríssimo" nem "Digníssimo", nem "Doutor" como pronome de tratamento sem título acadêmico de doutorado; (3) Fechos Oficiais: apenas DOIS existem -> "Respeitosamente," (para autoridades superiores, inclusive o Presidente) e "Atenciosamente," (para mesma hierarquia ou inferior); (4) Tipografia oficial: fonte Calibri ou Carlito 12pt, numeração automática de parágrafos (exceto o 1º e o fecho!).',
        pontosChave: [
          'Apenas 2 fechos oficiais existem: "Respeitosamente," (superior) e "Atenciosamente," (igual ou inferior).',
          'Pronome Vossa Excelência exige concordância na 3ª PESSOA ("Vossa Excelência autorizou", "sua assinatura" — nunca "vossa assinatura"!).',
        ],
      },
    ],
    exemploAplicado: {
      titulo: 'Padrão CEBRASPE (PF/PRF) — Auditoria de Redação Oficial',
      cenario:
        'Um agente da PRF redige ofício ao Delegado da PF iniciando com "Digníssimo Senhor Delegado," tratando-o por "Vossa Excelência decidistes" e encerrando com "Cordialmente,".',
      analisePassoAPasso: [
        '1º erro ("Digníssimo"): abolido pela 3ª edição do MRPR; usar "Senhor Delegado,".',
        '2º erro ("Vossa Excelência decidistes"): pronomes de tratamento concordam na 3ª pessoa ("decidiu", não 2ª plural "decidistes") — e Delegado não recebe V. Exa. no MRPR.',
        '3º erro ("Cordialmente,"): fecho inválido; só existem "Atenciosamente," e "Respeitosamente,".',
      ],
      conclusaoBanca: 'Documento viola integralmente a 3ª edição do Manual de Redação da Presidência da República.',
    },
    jurisprudenciaVinculada: [
      'Manual de Redação da Presidência da República (3ª edição — 2018): extinguiu Aviso/Memorando distintos e unificou o Padrão Ofício.',
    ],
    mnemonicos: [
      {
        sigla: 'R-S / A-I (Fechos do MRPR)',
        significado: 'Respeitosamente -> Superior | Atenciosamente -> Igual ou Inferior.',
        aplicacao: 'Qualquer outro fecho ("Cordialmente", "Sem mais") é considerado ERRADO em prova!',
      },
    ],
    dicasProva: [
      'Na Redação Oficial, se o texto-base usa primeira pessoa do plural informal ("nós achamos") ou juízo subjetivo emocionado, viola o princípio constitucional da IMPESSOALIDADE.',
      'Parágrafos do Ofício devem ser numerados a partir do 2º parágrafo? Na verdade, numeram-se TODOS os parágrafos do texto (1, 2, 3...), exceto quando houver apenas um parágrafo único ou na parte do fecho.',
    ],
    pegadinhasComparadas: [
      {
        certo: 'Pela 3ª edição do MRPR, o Memorando e o Aviso foram unificados sob a nomenclatura e estrutura de Padrão Ofício.',
        pegadinha: 'Afirmar que ainda vigora distinção estrutural rígida exigindo Memorando interno com fecho "Subscreve-se cordialmente" (ERRADO!).',
      },
      {
        certo: 'O vocativo para Ministros de Estado, Governadores e Senadores é "Senhor Ministro,", reservando-se "Excelentíssimo Senhor" apenas aos Chefes dos Poderes.',
        pegadinha: 'Usar "Excelentíssimo Senhor Secretário de Segurança" ou concordar "Vossa Excelência tendes" na 2ª pessoa (ERRADO!).',
      },
    ],
    miniQuizFixacao: [
      {
        pergunta: 'Segundo a 3ª edição do Manual de Redação da Presidência da República, quais são os únicos fechos aceitos em comunicações oficiais?',
        opcoes: [
          'Respeitosamente e Atenciosamente.',
          'Cordialmente e Respeitosamente.',
          'Atenciosamente e Subscrevo-me.',
        ],
        corretaIndex: 0,
        explicacao: 'Respeitosamente (para autoridade hierarquicamente superior) e Atenciosamente (para autoridade de mesma hierarquia ou inferior).',
      },
      {
        pergunta: 'No envio de comunicado oficial a autoridade que exige o tratamento "Vossa Excelência", o verbo e o possessivo devem concordar na:',
        opcoes: [
          '3ª pessoa do singular ("Vossa Excelência analisou seu relatório").',
          '2ª pessoa do plural ("Vossa Excelência analisastes vosso relatório").',
          '1ª pessoa do plural ("Vossa Excelência analisamos").',
        ],
        corretaIndex: 0,
        explicacao: 'Apesar do "Vossa", todos os pronomes de tratamento regem concordância gramatical na 3ª pessoa ("analisou", "seu/sua").',
      },
    ],
  },

  // === 3. RACIOCÍNIO LÓGICO-MATEMÁTICO ===
  'conectivos-tabelas-verdade': {
    secoesDoutrina: [
      {
        titulo: '1. Os 5 Conectivos Lógicos e os Casos Únicos de Tabela-Verdade',
        conteudo:
          'Em Lógica Proposicional, uma proposição é sentença declarativa fechada que admite exatamente um valor lógico (V ou F) — exclua perguntas, exclamações, ordens e sentenças abertas ("x + 2 = 5" sem quantificar x!). Número de linhas da tabela-verdade = 2ⁿ (onde n é o número de proposições simples distintas). Memorize a regra decisiva de cada conectivo: (1) Conjunção (p ∧ q — "e", "mas", "também"): SÓ É VERDADEIRA quando TODAS são V (V ∧ V = V); (2) Disjunção Inclusiva (p ∨ q — "ou"): SÓ É FALSA quando TODAS são F (F ∨ F = F); (3) Disjunção Exclusiva (p ⊻ q — "ou... ou"): V quando os valores são DIFERENTES (V/F ou F/V) e F quando IGUAIS; (4) Condicional (p → q — "se p, então q"): SÓ É FALSA na clássica "Vera Fischer" (V → F = F) — se o antecedente é F, a condicional inteira já é V!; (5) Bicondicional (p ↔ q — "se e somente se"): V quando IGUAIS (V↔V ou F↔F) e F quando diferentes.',
        pontosChave: [
          'Vera Fischer (V → F = F) é o ÚNICO caso em que "se... então" fica falso!',
          'Condição Suficiente vs Necessária em p → q: o antecedente p é CONDIÇÃO SUFICIENTE para q; o consequente q é CONDIÇÃO NECESSÁRIA para p!',
        ],
      },
      {
        titulo: '2. Tautologia, Contradição, Contingência & Condicionais Disfarçadas',
        conteudo:
          'Quando toda a coluna final da tabela-verdade resulta em V, tem-se TAUTOLOGIA (ex.: p ∨ ~p — Princípio do Terceiro Excluído); quando resulta sempre em F, CONTRADIÇÃO (ex.: p ∧ ~p — Princípio da Não Contradição); quando mistura V e F, CONTINGÊNCIA. Atenção às expressões que equivalem a p → q em provas CEBRASPE: "q se p", "p implica q", "p somente se q", "quando p, q", "todo p é q". Na dúvida sobre "p somente se q", o "somente se" introduz a consequência (p → q)!',
        pontosChave: [
          'Número de linhas da tabela: 3 proposições distintas = 2³ = 8 linhas; 4 proposições = 2⁴ = 16 linhas.',
          '"P é condição suficiente para Q" escreve-se P → Q; "Q é condição necessária para P" também escreve-se P → Q!',
        ],
      },
    ],
    exemploAplicado: {
      titulo: 'Análise CEBRASPE — Valor Lógico com Premissa Falsa e Condição Necessária',
      cenario:
        'Sabe-se que é VERDADEIRA a proposição "Se o laudo foi assinado (P), então a busca foi legal (Q)", mas descobriu-se que a busca NÃO foi legal (~Q = V, logo Q = F).',
      analisePassoAPasso: [
        '1º — Escreva a condicional: P → Q tem que ser V, com Q = F.',
        '2º — Pela tabela da condicional, se P fosse V teríamos V → F = F (Vera Fischer!). Logo P é obrigatoriamente FALSO (~P = V: o laudo NÃO foi assinado)!',
      ],
      conclusaoBanca: 'P é necessariamente Falsa (Modus Tollens: P → Q e ~Q concluem ~P).',
    },
    jurisprudenciaVinculada: [
      'Padrão CEBRASPE (PF/PRF/PCMA) & FSADU: Identificação de proposições lógicas, contagem 2ⁿ de linhas e tradução de condição suficiente/necessária.',
    ],
    mnemonicos: [
      {
        sigla: 'E (tudo V) · OU (tudo F) · SE...ENTÃO (V→F = F) · SE E SOMENTE SE (Iguais = V)',
        significado: 'Resumo absoluto dos 4 casos determinantes da tabela-verdade.',
        aplicacao: 'Permite resolver qualquer valoração de fórmulas em 10 segundos sem desenhar a tabela inteira.',
      },
    ],
    dicasProva: [
      'Sentença exclamativa ("Que prova difícil!"), interrogativa ("Houve flagrante?") ou imperativa ("Prenda o suspeito!") NÃO são proposições lógicas.',
      'Sentença aberta ("Ele é delegado" ou "x > 3") também NÃO é proposição lógica porque não há como atribuir V ou F sem definir o sujeito/variável.',
    ],
    pegadinhasComparadas: [
      {
        certo: 'Na proposição "Se o agente chegou cedo, então a porta estava aberta", chegar cedo é condição suficiente e a porta estar aberta é condição necessária.',
        pegadinha: 'Inverter os papéis dizendo que "chegar cedo" é condição necessária para a porta estar aberta (ERRADO!).',
      },
      {
        certo: 'Se P é Falso e Q é Falso, a condicional (P → Q) possui valor lógico VERDADEIRO.',
        pegadinha: 'Achar que F → F resulta em Falso por ambas as partes serem falsas (ERRADO — F → F = V!).',
      },
    ],
    miniQuizFixacao: [
      {
        pergunta: 'Quantas linhas possui a tabela-verdade da proposição composta [(P ∧ ~Q) → (R ∨ P)]?',
        opcoes: ['8 linhas (2³).', '16 linhas (2⁴).', '6 linhas.'],
        corretaIndex: 0,
        explicacao: 'Há apenas 3 proposições simples distintas (P, Q e R). A negação ~Q e a repetição de P não criam novas variáveis: 2³ = 8 linhas.',
      },
      {
        pergunta: 'Sabendo que P é Falsa e Q é Verdadeira, qual conectivo entre P e Q resulta em valor lógico FALSO?',
        opcoes: [
          'Conjunção (P ∧ Q) e Bicondicional (P ↔ Q).',
          'Disjunção Inclusiva (P ∨ Q).',
          'Condicional (P → Q).',
        ],
        corretaIndex: 0,
        explicacao: 'P ∧ Q precisa de tudo V (dá F) e P ↔ Q precisa de iguais (dá F). Já P ∨ Q dá V e P → Q (F → V) também dá V!',
      },
    ],
  },

  'conjuntos-diagramas-quantificadores': {
    secoesDoutrina: [
      {
        titulo: '1. Quantificadores Lógicos e Negação ("TODO", "ALGUM", "NENHUM")',
        conteudo:
          'Os quantificadores são a base dos diagramas lógicos em provas de polícia. Memorize a tabela de negação exata (nunca negue TODO com NENHUM!): (1) Negação de "TODO A é B" -> "ALGUM A não é B" (ou "Existe pelo menos um A que não é B" / "Pelo menos um A não é B"); (2) Negação de "NENHUM A é B" -> "ALGUM A é B" ("Existe pelo menos um A que é B"); (3) Negação de "ALGUM A é B" -> "NENHUM A é B" (ou "Todo A não é B"); (4) Negação de "ALGUM A não é B" -> "TODO A é B". Lembre que "ALGUM" na lógica significa "pelo menos um", podendo inclusive abranger todos!',
        pontosChave: [
          'Negação de TODO é ALGUM... NÃO (ou PELO MENOS UM... NÃO) — JAMAIS "Nenhum"!',
          'Negação de NENHUM é ALGUM (ou PELO MENOS UM / EXISTE)!',
        ],
      },
      {
        titulo: '2. Diagramas Lógicos (Euler-Venn) & Princípio da Inclusão-Exclusão',
        conteudo:
          'Nos diagramas: "Todo A é B" significa círculo A DENTRO de B (atenção: não garante que Todo B seja A — só se B = A!). "Nenhum A é B" significa círculos disjuntos (separados). "Algum A é B" significa que os círculos possuem interseção não vazia (pelo menos 1 elemento em comum — mas cuidado: não garante que exista A fora de B!). Para problemas de contagem com dois ou três conjuntos: sempre preencha o diagrama de DENTRO PARA FORA (comece pela interseção tripla A∩B∩C, depois as duplas subtraindo a tripla, depois os exclusivos e por fim os que não pertencem a nenhum). Fórmula para 2 conjuntos: n(A∪B) = n(A) + n(B) − n(A∩B).',
        pontosChave: [
          'Ordem obrigatória nos conjuntos: (1) Interseção máxima -> (2) Duplas descontando a máxima -> (3) Exclusivos -> (4) Nenhum.',
          'Em "Algum policial é atleta", NÃO se pode concluir automaticamente que "Algum policial NÃO é atleta"!',
        ],
      },
    ],
    exemploAplicado: {
      titulo: 'Diagrama & Inclusão-Exclusão CEBRASPE',
      cenario:
        'Em uma turma de 80 alunos da academia de polícia, 50 estudam Penal, 45 estudam CTB e 10 não estudam nenhuma das duas. Quantos estudam APENAS Penal?',
      analisePassoAPasso: [
        '1º — Total que estuda pelo menos uma = 80 − 10 = 70.',
        '2º — Interseção Penal ∩ CTB = (50 + 45) − 70 = 95 − 70 = 25 estudam ambas.',
        '3º — Apenas Penal = 50 − 25 = 25 alunos!',
      ],
      conclusaoBanca: '25 estudam ambas e 25 estudam exclusivamente Penal (e 20 estudam exclusivamente CTB).',
    },
    jurisprudenciaVinculada: [
      'CEBRASPE / FSADU / IBFC: Negação de "Todo" e contagem de interseção de 2 ou 3 conjuntos são as duas questões estatisticamente mais frequentes de RLM.',
    ],
    mnemonicos: [
      {
        sigla: 'PEA (Para Negar TODO/ALGUM/NENHUM)',
        significado: 'TODO A é B <-> ALGUM A NÃO é B | NENHUM A é B <-> ALGUM A é B (Pelo menos um / Existe / Algum).',
        aplicacao: 'Troca quantificador universal (Todo/Nenhum) pelo existencial (Algum/Existe) e altera o verbo.',
      },
    ],
    dicasProva: [
      '"Todo A é B" equivale logicamente à condicional "Se é A, então é B" — logo sua contrapositiva válida é "Todo NÃO-B é NÃO-A" ("Nenhum B que não é...").',
      'Se o enunciado afirma "Nenhum perito é desatento" e "Todo delegado é perito", o círculo de Delegado está dentro de Perito, separado de Desatento -> logo "Nenhum delegado é desatento" é V!',
    ],
    pegadinhasComparadas: [
      {
        certo: 'A negação lógica de "Todos os guardas possuem porte" é "Pelo menos um guarda não possui porte".',
        pegadinha: 'Negar "Todos os guardas possuem porte" afirmando que "Nenhum guarda possui porte" (ERRADO — troca dois universais extremos!).',
      },
      {
        certo: 'De "Todo agente aprovado estudou", conclui-se validamente que "Quem não estudou não foi aprovado" (contrapositiva).',
        pegadinha: 'Concluir que "Todo aquele que estudou foi aprovado" (ERRADO — pode haver quem estudou fora do círculo dos aprovados!).',
      },
    ],
    miniQuizFixacao: [
      {
        pergunta: 'Qual é a negação lógica correta da proposição "Todo candidato aprovado resolveu simulados"?',
        opcoes: [
          'Existe pelo menos um candidato aprovado que não resolveu simulados.',
          'Nenhum candidato aprovado resolveu simulados.',
          'Todo candidato reprovado não resolveu simulados.',
        ],
        corretaIndex: 0,
        explicacao: 'Para falsificar "Todo A é B", basta um contraexemplo: "Algum A não é B" / "Existe pelo menos um A que não é B".',
      },
      {
        pergunta: 'Em 100 servidores, 60 usam sistema X, 55 usam sistema Y e todos usam pelo menos um deles. Quantos usam os DOIS sistemas simultaneamente?',
        opcoes: ['15.', '45.', '40.'],
        corretaIndex: 0,
        explicacao: 'n(X∩Y) = 60 + 55 − 100 = 15 servidores.',
      },
    ],
  },

  'matematica-porcentagem-regra-tres-combinatoria': {
    secoesDoutrina: [
      {
        titulo: '1. Porcentagem (Aumentos e Descontos Sucessivos) e Regra de Três Composta',
        conteudo:
          'Nunca some ou subtraia porcentagens sucessivas aritmeticamente! Para aumentar x%, multiplique por (1 + x/100); para descontar y%, multiplique por (1 − y/100). Exemplo clássico: um valor sobe 20% (× 1,2) e depois cai 20% (× 0,8) -> resultado final = 1,2 × 0,8 = 0,96 (queda líquida de 4%, NUNCA volta ao zero!). Para que um produto que subiu 25% (1,25) volte ao preço original, o desconto necessário é 0,25 / 1,25 = 20% (não 25%!). Na Regra de Três Composta (ex.: agentes × dias × horas = autos lavrados), separe sempre "PROCESSO" (quem trabalha, tempo, máquinas) de "PRODUTO" (o que foi produzido/resolvido): Processo é diretamente proporcional ao Produto, logo multiplique cruzando exatamente no produto!',
        pontosChave: [
          'Subir +20% e cair -20% gera redução de 4% (produto 1,2 × 0,8 = 0,96).',
          'Macete da Regra de 3 Composta: (Equipe × Tempo × Eficiência) / Produção = constante!',
        ],
      },
      {
        titulo: '2. Análise Combinatória (PFC, Permutação, Arranjo e Combinação) & Probabilidade',
        conteudo:
          'Na combinatória, faça sempre uma única pergunta-chave: A ORDEM DOS ELEMENTOS IMPORTA? (1) Se a ordem NÃO importa (comissão de peritos sem cargos, equipe de 3 agentes iguais, aperto de mão) -> COMBINAÇÃO: C(n, p) = n! / [p!(n−p)!]. (2) Se a ordem IMPORTA (pódio, senha numérica, placas, presidente+secretário) -> ARRANJO ou Princípio Fundamental da Contagem (PFC — multiplique as opções de cada posição com ou sem restrição, resolvendo SEMPRE as restrições primeiro!). (3) Se usa TODOS os elementos mudando só a ordem -> PERMUTAÇÃO: P(n) = n! (com repetição: n! / (a!·b!...); ex.: ANAGRAMA). Probabilidade clássica = Casos Favoráveis / Casos Possíveis; Probabilidade de "Pelo menos um" = 1 − P(nenhum)!',
        pontosChave: [
          'Comissão sem distinção de cargo = Combinação C(n,p); Diretoria com Presidente e Vice = Arranjo / PFC!',
          'Sempre resolva primeiro as casas com restrição (ex.: vogal no início, zero proibido no 1º dígito, número par no último dígito).',
        ],
      },
    ],
    exemploAplicado: {
      titulo: 'Problema Integrado PF/PCMA — Regra de 3 Composta + Combinação de Equipe',
      cenario:
        'Uma delegacia dispõe de 6 investigadores e 4 escrivães para montar uma equipe tática com exatamente 2 investigadores e 2 escrivães.',
      analisePassoAPasso: [
        '1º — Escolha de 2 investigadores entre 6 (sem cargos diferentes -> Combinação): C(6,2) = (6×5)/(2×1) = 15.',
        '2º — Escolha de 2 escrivães entre 4: C(4,2) = (4×3)/(2×1) = 6.',
        '3º — Pelo PFC (E = multiplica): 15 × 6 = 90 equipes distintas.',
      ],
      conclusaoBanca: 'Existem exatamente 90 formas de compor a equipe mista.',
    },
    jurisprudenciaVinculada: [
      'CEBRASPE / FSADU / VUNESP: Formação de equipes mistas (Combinação × Combinação) e descontos sucessivos são os problemas quantitativos nº 1.',
    ],
    mnemonicos: [
      {
        sigla: 'Ordem IMPORTA -> Arranjo | Ordem NÃO importa -> Combinação (ACHOU)',
        significado: 'Equipe/Comissão (sem cargo) = Combinação; Senha/Pódio/Cargos = Arranjo (ou PFC).',
        aplicacao: 'Evita multiplicar sem dividir por p! quando os membros da equipe são intercambiáveis.',
      },
    ],
    dicasProva: [
      'Em probabilidade de "pelo menos um", calcule 100% menos a chance de TODOS falharem — economiza dezenas de casos!',
      'Em anagramas com letras juntas ("sempre juntas"): amarre as letras num bloco único que conta como 1 letra na permutação externa, e depois multiplique pela permutação interna do bloco.',
    ],
    pegadinhasComparadas: [
      {
        certo: 'Um aumento de 50% seguido de um desconto de 50% reduz o valor inicial em 25% (1,5 × 0,5 = 0,75).',
        pegadinha: 'Afirmar que subir 50% e reduzir 50% traz a grandeza exatamente ao valor original (ERRADO — a base de incidência do desconto é maior!).',
      },
      {
        certo: 'Para formar uma dupla de patrulha sem hierarquia entre 10 guardas, há C(10,2) = 45 duplas.',
        pegadinha: 'Responder 10 × 9 = 90 duplas esquecendo de dividir por 2! quando a dupla {A, B} é igual a {B, A} (ERRADO).',
      },
    ],
    miniQuizFixacao: [
      {
        pergunta: 'Uma mercadoria sofreu reajuste de +10% em janeiro e, em fevereiro, novo aumento de +20%. Qual foi o aumento acumulado total?',
        opcoes: ['32%.', '30%.', '28%.'],
        corretaIndex: 0,
        explicacao: '1,10 × 1,20 = 1,32 -> aumento acumulado exato de 32%!',
      },
      {
        pergunta: 'Quantas comissões distintas de 3 membros podem ser formadas com um grupo de 5 peritos?',
        opcoes: ['10.', '60.', '15.'],
        corretaIndex: 0,
        explicacao: 'Como não há hierarquia/cargos distintos, usa-se Combinação: C(5,3) = C(5,2) = (5×4)/2 = 10.',
      },
    ],
  },

  'rlm-argumentacao-diagramas-silogismos': {
    secoesDoutrina: [
      {
        titulo: '1. Lógica de Argumentação: Validade Formal vs Verdade Material',
        conteudo:
          'Um argumento é composto por Premissas (P1, P2, ..., Pn) e uma Conclusão (C). ATENÇÃO CRÍTICA: um argumento pode ser LOGICAMENTE VÁLIDO mesmo com premissas absurdas/falsas na realidade (ex.: "Todo peixe voa; o tubarão é peixe; logo o tubarão voa" -> VÁLIDO!). A validade depende EXCLUSIVAMENTE de ser IMPOSSÍVEL todas as premissas serem verdadeiras e a conclusão ser falsa ao mesmo tempo! Método infalível para provas do CEBRASPE (Método da Conclusão Falsa / Valoração): (1) Assuma TODAS as premissas como V; (2) Se conseguir forçar a conclusão como F sem contradição com as premissas, o argumento é INVÁLIDO (falácia); se a tentativa gerar contradição obrigando a conclusão a ser V, o argumento é VÁLIDO!',
        pontosChave: [
          'Modus Ponens (VÁLIDO): P → Q e P ⊢ Q.',
          'Modus Tollens (VÁLIDO): P → Q e ~Q ⊢ ~P.',
          'Falácias Clássicas (INVÁLIDOS!): Afirmação do Consequente (P → Q e Q ⊢ P) e Negação do Antecedente (P → Q e ~P ⊢ ~Q)!',
        ],
      },
      {
        titulo: '2. Silogismos Categóricos e Regras de Incompatibilidade',
        conteudo:
          'Nos silogismos com diagramas: (1) De duas premissas negativas ("Nenhum X é Y" e "Nenhum Y é Z"), NÃO se pode concluir nada válido entre X e Z; (2) De duas premissas particulares ("Algum X é Y" e "Algum Y é Z"), também NÃO se conclui relação necessária entre X e Z; (3) "Algum A é B" é simétrico (= "Algum B é A"), mas "Todo A é B" NÃO é simétrico! Ao testar diagramas no papel, desenhe SEMPRE a menor sobreposição possível compatível com as premissas: se uma afirmação puder falhar em pelo menos um desenho válido, ela NÃO é conclusão necessária!',
        pontosChave: [
          'Silogismo válido nunca tem duas premissas negativas nem duas particulares.',
          'Para testar se uma conclusão segue, tente construir um contraexemplo onde as premissas sejam V e a conclusão F.',
        ],
      },
    ],
    exemploAplicado: {
      titulo: 'Detector de Falácias CEBRASPE — Afirmação do Consequente',
      cenario:
        'P1: Se houve flagrante, então a prisão é legal. P2: A prisão foi legal. Conclusão: Portanto, houve flagrante.',
      analisePassoAPasso: [
        '1º — P1 é P → Q = V; P2 é Q = V.',
        '2º — P pode ser FALSO (ex.: houve mandado judicial de prisão preventiva, sem flagrante!) e P → Q continua F → V = V!',
      ],
      conclusaoBanca: 'Argumento INVÁLIDO (Falácia da Afirmação do Consequente)!',
    },
    jurisprudenciaVinculada: [
      'CEBRASPE (PF / PRF / PCMA): Método de verificação de argumentos dedutivos sem necessidade de tabela-verdade longa.',
    ],
    mnemonicos: [
      {
        sigla: 'MP & MT (VÁLIDOS) | AC & NA (FALÁCIAS)',
        significado: 'Modus Ponens (tem P->tem Q) e Modus Tollens (não tem Q->não tem P) são VÁLIDOS; afirmar Q ou negar P é FALÁCIA!',
        aplicacao: 'Identifica imediatamente 90% dos argumentos inválidos de condicional no CEBRASPE.',
      },
    ],
    dicasProva: [
      'Sempre comece atribuindo valores pelas proposições SIMPLES isoladas ou pelas conjunções (∧), pois só admitem 1 combinação verdadeira (V ∧ V)!',
      'Se P1 é "P ∨ Q" e outra premissa afirma "~P", então obrigatoriamente Q = V (Silogismo Disjuntivo)!',
    ],
    pegadinhasComparadas: [
      {
        certo: 'De "Se choveu, a pista molhou" e "A pista não molhou", conclui-se validamente que "Não choveu" (Modus Tollens).',
        pegadinha: 'De "Se choveu, a pista molhou" e "Não choveu", concluir que "A pista não molhou" (ERRADO — caminhão-pipa pode ter molhado!).',
      },
      {
        certo: 'Um argumento com premissas falsas no mundo real pode ser logicamente válido se a conclusão derivar necessariamente das premissas.',
        pegadinha: 'Dizer que argumento com premissa factualmente falsa é automaticamente inválido na lógica formal (ERRADO!).',
      },
    ],
    miniQuizFixacao: [
      {
        pergunta: 'Considere verdadeiras: (1) Se Pedro estudou, passou; (2) Pedro não passou. O que se conclui logicamente?',
        opcoes: [
          'Pedro não estudou.',
          'Pedro estudou pouco.',
          'Não é possível concluir nada.',
        ],
        corretaIndex: 0,
        explicacao: 'Pelo Modus Tollens (P → Q e ~Q implicam ~P), conclui-se necessariamente que Pedro não estudou.',
      },
      {
        pergunta: 'De "Algum agente é perito" e "Todo perito é servidor público", é necessariamente verdade que:',
        opcoes: [
          'Algum agente é servidor público.',
          'Todo agente é servidor público.',
          'Nenhum servidor público é agente.',
        ],
        corretaIndex: 0,
        explicacao: 'O elemento que é agente e perito está dentro do círculo maior de servidores públicos -> logo pelo menos um agente é servidor público.',
      },
    ],
  },

  'rlm-conjuntos-combinatoria': {
    secoesDoutrina: [
      {
        titulo: '1. Conjuntos: União, Interseção de 3 Conjuntos, Diferença e Complementar',
        conteudo:
          'Dados 3 conjuntos A, B e C: o Princípio da Inclusão-Exclusão estende-se pela fórmula n(A∪B∪C) = n(A) + n(B) + n(C) − n(A∩B) − n(A∩C) − n(B∩C) + n(A∩B∩C). Entretanto, em provas é muito mais seguro desenhar os 3 círculos entrelaçados e preencher do CENTRO (A∩B∩C) para fora! Atenção máxima às expressões textuais do enunciado: "Apenas A e B" significa a região exclusiva da interseção dupla SEM incluir C; já "A e B" (sem a palavra "apenas") INCLUI a interseção tripla A∩B∩C! E o conjunto das partes (subconjuntos de A) tem 2ⁿ elementos, onde n = n(A).',
        pontosChave: [
          'Diferença A − B: elementos que pertencem a A e NÃO pertencem a B (somente A).',
          'Subconjuntos próprios de um conjunto com n elementos: 2ⁿ − 1 (exclui o próprio conjunto, mantendo o conjunto vazio Ø).',
        ],
      },
      {
        titulo: '2. Contagem Avançada: Permutação Circular, Repetição e Combinação Completa',
        conteudo:
          'Além de PFC, Arranjo e Combinação simples: (1) Permutação com Repetição (ex.: anagramas de MISSÃO = 6 letras com 2 "S"): P = 6! / 2! = 360; (2) Permutação Circular (dispor n pessoas em mesa redonda sem posições marcadas): PC(n) = (n − 1)!; (3) Combinação com Repetição (distribuir r itens idênticos entre n pessoas/caixas, ou comprar 5 salgados entre 3 tipos): CR(n, r) = C(n + r − 1, r)! Esse último modelo cai frequentemente em questões da PF/CEBRASPE disfarçado de "soluções inteiras não negativas de x + y + z = k".',
        pontosChave: [
          'Mesa redonda com 5 delegados = (5 − 1)! = 4! = 24 disposições distintas.',
          'Se houver restrição ("dois agentes específicos devem sentar juntos"), amarre os dois num único bloco!',
        ],
      },
    ],
    exemploAplicado: {
      titulo: '3 Conjuntos e Permutação Circular (Padrão PF/CEBRASPE)',
      cenario:
        'Em uma sala de crise circular com 6 assentos, o Diretor e o Delegado sentam-se sempre lado a lado. De quantos modos a equipe de 6 pessoas pode se sentar à mesa?',
      analisePassoAPasso: [
        '1º — Amarre Diretor + Delegado em 1 bloco: passamos a ter 5 "blocos" ao redor da mesa circular.',
        '2º — Permutação circular de 5 elementos: (5 − 1)! = 4! = 24.',
        '3º — Permutação interna entre Diretor e Delegado (esq/dir): × 2! = 24 × 2 = 48 modos.',
      ],
      conclusaoBanca: 'Total exato = 48 disposições circulares.',
    },
    jurisprudenciaVinculada: [
      'CEBRASPE (PF / PRF): Combinatória aplicada a senhas, comissões policiais com restrição ("pelo menos 1 mulher") e diagramas de 3 conjuntos.',
    ],
    mnemonicos: [
      {
        sigla: 'BLOCO-CIRCULAR: (n-1)! × k!',
        significado: 'Para elementos juntos em círculo, reduza para blocos, faça (blocos − 1)! e multiplique pelas trocas internas k!.',
        aplicacao: 'Evita esquecer tanto o "-1" da mesa circular quanto o "2!" da troca entre os vizinhos.',
      },
    ],
    dicasProva: [
      'Quando pedir "comissão de 4 pessoas com PELO MENOS UM delegado", faça: Total de comissões C(total, 4) MENOS as comissões SEM nenhum delegado!',
      'Em senhas de n dígitos distintos começando com consoante/ímpar, comece preenchendo a restrição e vá descontando 1 opção das casas seguintes.',
    ],
    pegadinhasComparadas: [
      {
        certo: 'Em diagramas com 3 grupos, "estudam Português e RLM" engloba também os que estudam Português, RLM e Direito.',
        pegadinha: 'Subtrair direto os valores de "A e B" sem descontar antes a interseção tripla A∩B∩C (erro duplo na contagem!).',
      },
      {
        certo: 'O número total de subconjuntos de um conjunto com 4 elementos é 2⁴ = 16 (incluindo o vazio Ø e o próprio conjunto).',
        pegadinha: 'Esquecer o conjunto vazio (responder 15) ou calcular 4² = 16 por coincidência numérica em n=4 e errar para n=5 (2⁵ = 32, não 5²!).',
      },
    ],
    miniQuizFixacao: [
      {
        pergunta: 'Quantos anagramas distintos possui a palavra POLICIAL?',
        opcoes: ['10.080 (8! / (2! · 2!)).', '40.320 (8!).', '20.160 (8! / 2!).'],
        corretaIndex: 0,
        explicacao: 'POLICIAL tem 8 letras, repetindo-se L (2 vezes) e I (2 vezes): 8! / (2! × 2!) = 40.320 / 4 = 10.080.',
      },
      {
        pergunta: 'Um conjunto A possui exatamente 64 subconjuntos. Quantos elementos tem o conjunto A?',
        opcoes: ['6 elementos.', '8 elementos.', '32 elementos.'],
        corretaIndex: 0,
        explicacao: '2ⁿ = 64 = 2⁶ -> logo n = 6 elementos.',
      },
    ],
  },

  'rlm-matrizes-sistemas-juros-compostos': {
    secoesDoutrina: [
      {
        titulo: '1. Matrizes, Determinantes (Regra de Sarrus) e Sistemas Lineares',
        conteudo:
          'Na multiplicação de matrizes A(m×n) · B(p×q): só é possível se n = p (colunas da 1ª = linhas da 2ª!), e a matriz resultante tem ordem m×q (cuidado: em geral A·B ≠ B·A!). Matriz Transposta (Aᵀ) troca linhas por colunas; Matriz Inversa (A⁻¹) existe se, e somente se, det(A) ≠ 0 (matriz inversível), satisfazendo A·A⁻¹ = I e det(A⁻¹) = 1/det(A). Para determinante 2×2: diagonal principal menos secundária. Para 3×3: Regra de Sarrus (repita as 2 primeiras colunas). Propriedades que poupam conta no CEBRASPE: (a) fila de zeros -> det = 0; (b) duas filas paralelas iguais ou proporcionais -> det = 0; (c) multiplicar uma fila por k multiplica o det por k, mas multiplicar toda a matriz n×n por k multiplica o det por kⁿ (det(k·A) = kⁿ·det(A)); (d) Teorema de Binet: det(A·B) = det(A)·det(B)! Um sistema linear Ax = B é SPD (solução única) se det(A) ≠ 0!',
        pontosChave: [
          'det(k · A_3×3) = k³ · det(A) — NÃO é k · det(A)!',
          'Teorema de Binet: det(A · B) = det(A) · det(B) e det(Aᵀ) = det(A).',
        ],
      },
      {
        titulo: '2. Matemática Financeira: Juros Simples vs Juros Compostos & Taxas Equivalentes',
        conteudo:
          'Nos Juros Simples (regime linear / progressão aritmética): os juros incidem sempre sobre o capital inicial -> J = C·i·t e M = C(1 + i·t). Taxas proporcionais coincidem com equivalentes (1% ao mês = 12% ao ano). Nos Juros Compostos (capitalização exponencial / progressão geométrica): juros incidem sobre o montante acumulado -> M = C(1 + i)ᵗ e J = M − C. ATENÇÃO: nos juros compostos, a taxa equivalente anual NÃO é 12 × taxa mensal, mas sim (1 + i_anual) = (1 + i_mensal)¹² — sempre MAIOR que a simples proporcional (exceto quando t=1)! Taxa Real (r) descontando a inflação (I) pela Equação de Fisher: (1 + i_aparente) = (1 + r)·(1 + I)!',
        pontosChave: [
          'Para t = 1 período (ex.: 1 mês na taxa mensal), Juros Simples = Juros Compostos!',
          'Desconto da inflação NÃO é subtração direta (r ≈ i − I é só aproximação; exato é (1+i)/(1+I) − 1).',
        ],
      },
    ],
    exemploAplicado: {
      titulo: 'Propriedades de Determinantes & Juros Compostos (PF/CEBRASPE)',
      cenario:
        'Seja A uma matriz quadrada de ordem 3 com det(A) = 5. Calcule det(2·A) + det(A⁻¹). Além disso, aplique R$ 10.000 a juros compostos de 10% a.m. por 2 meses.',
      analisePassoAPasso: [
        '1º — det(2·A) = 2³ · det(A) = 8 × 5 = 40; e det(A⁻¹) = 1/5 = 0,2 -> soma = 40,2.',
        '2º — Juros compostos: M = 10.000 × (1,10)² = 10.000 × 1,21 = R$ 12.100 (Juros = R$ 2.100, e não R$ 2.000 como nos juros simples!).',
      ],
      conclusaoBanca: 'det(2A) = 40; montante composto = R$ 12.100,00.',
    },
    jurisprudenciaVinculada: [
      'CEBRASPE (PF / Polícia Civil) & FGV: Aplicação das propriedades det(kA) = kⁿdet(A) e Equação de Fisher / Montante composto.',
    ],
    mnemonicos: [
      {
        sigla: 'det(k·A) = kⁿ · det(A) | (1 + i_ap) = (1 + r)(1 + infl)',
        significado: 'Escalar k sai elevado à ordem n da matriz; juros reais exigem divisão de fatores, não subtração simples.',
        aplicacao: 'Duas fórmulas rápidas que salvam os itens difíceis de Exatas na PF.',
      },
    ],
    dicasProva: [
      'Sempre deixe taxa (i) e tempo (t) na MESMA unidade antes de calcular: juros mensais exigem t em meses.',
      'Se duas matrizes têm determinante diferente de zero, o produto também é inversível!',
    ],
    pegadinhasComparadas: [
      {
        certo: 'Para matriz 2×2 com det(A) = 3, det(4A) vale 4² × 3 = 48.',
        pegadinha: 'Calcular det(4A) multiplicando apenas 4 × 3 = 12 (esquecer o expoente da ordem da matriz!).',
      },
      {
        certo: 'Uma aplicação com rendimento aparente de 21% e inflação de 10% gera juro real de (1,21 / 1,10) − 1 = 10% exatos.',
        pegadinha: 'Subtrair diretamente 21% − 10% = 11% como taxa real exata (ERRADO pela Equação de Fisher!).',
      },
    ],
    miniQuizFixacao: [
      {
        pergunta: 'Se A é uma matriz 3×3 com determinante igual a 4, qual é o valor de det(3·A)?',
        opcoes: ['108 (3³ × 4).', '12 (3 × 4).', '36 (3² × 4).'],
        corretaIndex: 0,
        explicacao: 'Ao multiplicar todos os elementos de uma matriz de ordem 3 por 3, o determinante fica multiplicado por 3³ = 27 -> 27 × 4 = 108.',
      },
      {
        pergunta: 'Um capital de R$ 2.000,00 aplicado a juros compostos de 10% ao mês durante 2 meses produz quanto de JUROS?',
        opcoes: ['R$ 420,00.', 'R$ 400,00.', 'R$ 2.420,00.'],
        corretaIndex: 0,
        explicacao: 'M = 2000 × (1,1)² = 2000 × 1,21 = R$ 2.420. Logo J = M − C = R$ 420,00.',
      },
    ],
  },

  // === 4. LEGISLAÇÃO MUNICIPAL DE IMPERATRIZ ===
  'provimento-vacancia-estabilidade-1593': {
    leiSecaDiplomaId: 'legislacao-municipal-itz',
    leiSecaBusca: '1.593',
    secoesDoutrina: [
      {
        titulo: '1. Formas de Provimento, Nomeação, Posse (30d) e Exercício (15d) na Lei 1.593/2015',
        conteudo:
          'O Estatuto do Servidor Público Municipal Efetivo de Imperatriz (Lei Municipal nº 1.593/2015) estabelece que os cargos públicos são acessíveis aos brasileiros (e estrangeiros na forma da lei), com provimento originário apenas por NOMEAÇÃO (concurso público de provas ou provas e títulos — validade até 2 anos, prorrogável uma vez por igual período). Formas de provimento derivado: Promoção, Readaptação (limitação física/mental em cargo compatível), Reversão (retorno do aposentado por invalidez recuperado ou no interesse da Administração), Aproveitamento (retorno do servidor em disponibilidade), Reintegração (retorno do demitido invalidado por sentença ou decisão administrativa, com ressarcimento) e Recondução (retorno do estável ao cargo anterior por inabilitação em estágio ou reintegração do anterior ocupante). Prazos fatais da FSADU: POSSE em 30 DIAS (prorrogáveis por mais 30 dias a requerimento); EXERCÍCIO em 15 DIAS contados da posse! Se não tomar posse no prazo -> o ato de provimento é tornado SEM EFEITO; se tomar posse e não entrar em exercício em 15 dias -> será EXONERADO de ofício!',
        pontosChave: [
          'POSSE = 30 dias (+30 prorrogável). Não tomou posse = ato tornado SEM EFEITO.',
          'EXERCÍCIO = 15 dias da posse (improrrogável como regra!). Tomou posse e faltou ao exercício = EXONERAÇÃO (nunca demissão!).',
        ],
      },
      {
        titulo: '2. Vacância, Estágio Probatório (36 Meses) e Estabilidade Constitucional',
        conteudo:
          'São formas de VACÂNCIA na Lei 1.593/2015: exoneração (a pedido ou de ofício — nunca é pena!), demissão (penalidade disciplinar!), promoção, readaptação, aposentadoria, posse em outro cargo inacumulável e falecimento. Durante o estágio probatório de 36 meses (3 anos de efetivo exercício), avalia-se: assiduidade, disciplina, capacidade de iniciativa, produtividade e responsabilidade. Adquirida a estabilidade (após 3 anos e aprovação na avaliação especial de desempenho), o servidor só perde o cargo por sentença judicial transitada em julgado, PAD com ampla defesa ou avaliação periódica de desempenho (CF Art. 41 § 1º).',
        pontosChave: [
          'Readaptação e Promoção são simultaneamente formas de PROVIMENTO e de VACÂNCIA!',
          'Transferência e Ascensão funcional são INCONSTITUCIONAIS (Súmula Vinculante 43 STF) — não existem mais como provimento derivado!',
        ],
      },
    ],
    exemploAplicado: {
      titulo: 'Pegadinha FSADU — Prazos de Posse/Exercício e Reversão x Reintegração',
      cenario:
        'Candidato aprovado para Guarda Municipal de Imperatriz toma posse no dia 10, mas viaja e não entra em exercício dentro de 15 dias. A banca diz que ele sofrerá demissão após 30 dias de posse.',
      analisePassoAPasso: [
        '1º — Como JÁ houve posse (investidura no cargo), o servidor já ocupa o cargo público.',
        '2º — Como não entrou em exercício em 15 dias (prazo da Lei 1.593/15), aplica-se EXONERAÇÃO de ofício (pois não há infração disciplinar de quem sequer iniciou o serviço, não cabendo demissão!).',
      ],
      conclusaoBanca: 'Prazo de exercício é de 15 dias e a consequência é exoneração de ofício (não demissão).',
    },
    jurisprudenciaVinculada: [
      'Lei Municipal nº 1.593/2015 (Imperatriz): Prazos de 30 dias (+30) para posse e 15 dias para exercício.',
      'STF Súmula Vinculante 43: Inconstitucional toda forma de provimento em cargo diverso sem concurso público.',
    ],
    mnemonicos: [
      {
        sigla: '4 Rs do Provimento Derivado',
        significado: 'Readaptação (doença/limitação) · Reversão (velhinho/aposentado) · Reintegração (demitido injustamente) · Recondução (inabilitado no estágio).',
        aplicacao: 'Distinga rapidamente cada "R" quando a FSADU trocar Reintegração por Recondução.',
      },
    ],
    dicasProva: [
      'A "aposentadoria voluntária ou compulsória" e a "demissão" geram apenas VACÂNCIA (não geram provimento!).',
      'Não existe reintegração sem indenização: o reintegrado recebe todas as vantagens do período em que esteve injustamente afastado.',
    ],
    pegadinhasComparadas: [
      {
        certo: 'Na Lei Municipal 1.593/2015, o prazo para posse é de 30 dias (prorrogável por igual período) e para entrada em exercício é de 15 dias.',
        pegadinha: 'Trocar o prazo de exercício de 15 dias para 30 dias ou dizer que a posse é de 15 dias (ERRADO!).',
      },
      {
        certo: 'Se o nomeado não tomar posse no prazo legal, o ato de nomeação será tornado sem efeito; se tomar posse e não entrar em exercício, será exonerado.',
        pegadinha: 'Afirmar que quem não toma posse sofre pena de demissão (ERRADO — sem posse sequer existe vínculo funcional!).',
      },
    ],
    miniQuizFixacao: [
      {
        pergunta: 'Aprovado no concurso da Prefeitura de Imperatriz (Lei 1.593/15), qual o prazo para o empossado entrar em efetivo exercício?',
        opcoes: ['15 dias contados da posse.', '30 dias prorrogáveis por mais 30.', '5 dias úteis.'],
        corretaIndex: 0,
        explicacao: 'Na Lei 1.593/2015 de Imperatriz: Posse = 30 dias (+30); Exercício = 15 dias contados da posse.',
      },
      {
        pergunta: 'Qual forma de provimento consiste no retorno ao serviço ativo de servidor estável cuja demissão foi invalidada por decisão judicial?',
        opcoes: ['Reintegração.', 'Reversão.', 'Recondução.'],
        corretaIndex: 0,
        explicacao: 'Reintegração é o retorno do demitido invalidado; Reversão é retorno de aposentado; Recondução é retorno de estável ao cargo anterior.',
      },
    ],
  },

  'regime-disciplinar-pad-imperatriz': {
    leiSecaDiplomaId: 'legislacao-municipal-itz',
    leiSecaBusca: 'disciplinar',
    secoesDoutrina: [
      {
        titulo: '1. Penalidades Disciplinares, Prescrição e Acumulação de Cargos (Lei 1.593/2015)',
        conteudo:
          'O regime disciplinar de Imperatriz prevê as penalidades: Advertência (infrações leves, por escrito), Suspensão (até 90 dias; em reincidência ou violação média, podendo ser convertida em multa de 50% por dia de vencimento na conveniência do serviço — obrigado o servidor a permanecer em serviço!), Demissão, Cassação de aposentadoria ou disponibilidade e Destituição de cargo em comissão/função comissionada. Atenção aos prazos de prescrição administrativa (contados da data em que o fato se tornou conhecido): 5 anos (demissão, cassação, destituição); 2 anos (suspensão); 180 dias (advertência). Se a falta também for crime, aplicam-se os prazos prescricionais da lei penal!',
        pontosChave: [
          'Suspensão máxima: até 90 DIAS (não 30 nem 60!); conversão em multa = 50% por dia permanecendo trabalhando.',
          'Abandono de cargo: ausência intencional por mais de 30 DIAS CONSECUTIVOS; Inassiduidade habitual: falta sem justa causa por 60 DIAS INTERPOLADOS em 12 meses.',
        ],
      },
      {
        titulo: '2. Sindicância (30d + 30d) vs Processo Administrativo Disciplinar — PAD (60d + 60d)',
        conteudo:
          'Da sindicância pode resultar: (a) arquivamento; (b) aplicação de advertência ou suspensão de até 30 dias; ou (c) instauração de PAD! O prazo de conclusão da sindicância é de até 30 dias, prorrogável por igual período. Já para aplicar suspensão superior a 30 dias, demissão, cassação ou destituição, é OBRIGATÓRIO o PAD, conduzido por comissão de 3 servidores estáveis, com prazo de conclusão de 60 dias (+60 dias de prorrogação), mais 20 dias para julgamento pela autoridade competente! O afastamento preventivo do servidor pode ser decretado por até 60 dias (+60), SEM prejuízo da remuneração!',
        pontosChave: [
          'Sindicância punitiva alcança no MÁXIMO suspensão de até 30 DIAS! Acima de 30 dias ou demissão exige PAD obrigatório.',
          'Afastamento preventivo para não atrapalhar o PAD: até 60 dias (+60), MANTENDO integralmente a remuneração!',
        ],
      },
    ],
    exemploAplicado: {
      titulo: 'Caso FSADU — Sindicância vs PAD & Afastamento Preventivo',
      cenario:
        'Comissão de Sindicância em Imperatriz apura falta grave e aplica diretamente pena de suspensão de 60 dias. Além disso, afasta o servidor sem vencimentos durante os 60 dias.',
      analisePassoAPasso: [
        '1º erro: Sindicância só pode aplicar advertência ou suspensão de ATÉ 30 DIAS — 60 dias exige instauração de PAD completo!',
        '2º erro: O afastamento preventivo (cautelar de até 60 + 60 dias) é SEMPRE SEM PREJUÍZO DA REMUNERAÇÃO (não existe corte salarial preventivo!).',
      ],
      conclusaoBanca: 'Penalidade nula (exigia PAD) e desconto remuneratório preventivo ilegal.',
    },
    jurisprudenciaVinculada: [
      'STF Súmula Vinculante 5: A falta de defesa técnica por advogado no processo administrativo disciplinar não ofende a Constituição.',
      'STJ Súmula 591: É permitida a prova emprestada no PAD devidamente autorizada pelo juízo criminal, respeitado o contraditório.',
    ],
    mnemonicos: [
      {
        sigla: '5-2-180 (Prescrição) · 30+30 (Sind) · 60+60 (PAD)',
        significado: 'Prescrição: 5 anos (Demissão), 2 anos (Suspensão), 180 dias (Advertência). Prazos: Sindicância 30+30, PAD 60+60.',
        aplicacao: 'Cobre praticamente todas as questões numéricas da FSADU no Estatuto Municipal.',
      },
    ],
    dicasProva: [
      'Na ausência injustificada: 30 dias seguidos = Abandono; 60 dias alternados em 12 meses = Inassiduidade Habitual (ambos geram DEMISSÃO!).',
      'As instâncias civil, penal e administrativa são independentes; a absolvição penal só repercute no PAD se negar a existência do fato ou a autoria (nunca por falta de provas!).',
    ],
    pegadinhasComparadas: [
      {
        certo: 'A presença de advogado no PAD é facultativa para o servidor acusado (Súmula Vinculante nº 5 do STF).',
        pegadinha: 'Afirmar que o PAD instaurado em Imperatriz é nulo de pleno direito se o servidor não tiver constituído advogado (ERRADO!).',
      },
      {
        certo: 'Suspensão superior a 30 dias ou pena de demissão exigem obrigatoriamente a instauração de PAD.',
        pegadinha: 'Dizer que a sindicância disciplinar pode resultar diretamente na aplicação de demissão se houver confissão (ERRADO!).',
      },
    ],
    miniQuizFixacao: [
      {
        pergunta: 'Qual é o prazo máximo de suspensão aplicável diretamente ao término de uma SINDICÂNCIA disciplinar?',
        opcoes: ['Até 30 dias.', 'Até 90 dias.', 'Até 60 dias.'],
        corretaIndex: 0,
        explicacao: 'A sindicância limita-se a advertência ou suspensão de até 30 dias; acima disso (até 90 dias) ou demissão requer PAD.',
      },
      {
        pergunta: 'Em qual prazo prescreve a ação disciplinar quanto às infrações puníveis com demissão na Lei 1.593/2015?',
        opcoes: ['5 anos.', '2 anos.', '180 dias.'],
        corretaIndex: 0,
        explicacao: '5 anos (demissão/cassação/destituição), 2 anos (suspensão) e 180 dias (advertência), contados da ciência do fato.',
      },
    ],
  },

  'itz-codigo-posturas-poder-policia-municipal': {
    leiSecaDiplomaId: 'legislacao-municipal-itz',
    leiSecaBusca: 'Orgânica',
    secoesDoutrina: [
      {
        titulo: '1. Lei Orgânica de Imperatriz: Competências Municipais, Poderes e Controle',
        conteudo:
          'A Lei Orgânica do Município de Imperatriz (equivalente à "Constituição Municipal", aprovada em 2 turnos com interstício mínimo de 10 dias por 2/3 dos membros da Câmara Municipal, conforme Art. 29 CF/88!) organiza a separação local entre Poder Executivo (Prefeito, Vice e Secretários) e Poder Legislativo (Câmara Municipal de Vereadores — não existe Poder Judiciário municipal!). Compete ao município legislar sobre assuntos de interesse local, suplementar legislação federal e estadual no que couber, organizar serviços públicos locais (transporte coletivo, limpeza urbana, guarda municipal, iluminação) e exercer o poder de polícia administrativa sobre o uso do solo, posturas urbanas, sossego público, alvarás de funcionamento e ocupação de logradouros.',
        pontosChave: [
          'Aprovação / Emenda à Lei Orgânica: 2 turnos · interstício mínimo de 10 dias · quórum de 2/3 da Câmara Municipal (promulgada pela própria Câmara!).',
          'Município NÃO possui Poder Judiciário nem Ministério Público próprios!',
        ],
      },
      {
        titulo: '2. Código de Posturas & Poder de Polícia Urbano (GMI & SETRAN)',
        conteudo:
          'O Código de Posturas de Imperatriz disciplina a higiene pública, o sossego público (poluição sonora), a ocupação de passeios públicos/calçadas, feiras livres, ambulantes e o funcionamento de estabelecimentos comerciais. No exercício do Poder de Polícia Municipal (dotado de Discricionariedade, Autoexecutoriedade e Coercibilidade — mnemônico DAC!), a Administração pode fiscalizar alvarás, embargar obras irregulares, apreender mercadorias irregulares em logradouro público e interditar estabelecimentos que violem normas sanitárias ou de segurança, atuando a Guarda Municipal em apoio operacional às secretarias fiscalizadoras (Art. 5º Lei 13.022/14).',
        pontosChave: [
          'Autoexecutoriedade: permite remover obstrução física em via/calçada sem autorização judicial prévia, respeitando o devido processo e proporcionalidade.',
          'Taxa de Poder de Polícia (fiscalização/alvará) exige efetivo exercício do poder fiscalizador (Súmula/STF).',
        ],
      },
    ],
    exemploAplicado: {
      titulo: 'Atuação Conjunta GMI + Fiscalização de Posturas em Imperatriz',
      cenario:
        'Estabelecimento comercial fecha completamente a calçada pública com mesas e caixas de som acima do limite de decibéis sem alvará. Na prova, afirma-se que a Prefeitura precisa ajuizar ação judicial para interditar o local e que a Lei Orgânica é promulgada pelo Prefeito.',
      analisePassoAPasso: [
        '1º erro: Pelo atributo da AUTOEXECUTORIEDADE do poder de polícia, o Município pode notificar, multar, apreender e interditar diretamente sem ordem judicial prévia (salvo cobrança forçada de multa não paga, que vai à Dívida Ativa/Execução!).',
        '2º erro: Emenda à Lei Orgânica Municipal é promulgada pela MESA DA CÂMARA MUNICIPAL (nunca sancionada/vetada pelo Prefeito!).',
      ],
      conclusaoBanca: 'Poder de polícia tem autoexecutoriedade para interdição imediata; Lei Orgânica é promulgada pela Câmara.',
    },
    jurisprudenciaVinculada: [
      'Art. 29 CF/88: Lei Orgânica votada em dois turnos, interstício de 10 dias, aprovada por dois terços da Câmara Municipal, que a promulgará.',
    ],
    mnemonicos: [
      {
        sigla: 'LOM = 2-10-2/3 (Sem Sanção do Prefeito!)',
        significado: '2 Turnos · 10 Dias de intervalo · 2/3 dos Vereadores · Promulgada pela própria Câmara!',
        aplicacao: 'Diferencia imediatamente emenda à LOM de projeto de lei ordinária comum.',
      },
    ],
    dicasProva: [
      'A multa administrativa de posturas NÃO é autoexecutória na cobrança forçada: você multa administrativamente (exigibilidade), mas para penhorar bens precisa da via judicial (Execução Fiscal)!',
      'Polícia Administrativa (posturas/SETRAN) atua preventivamente sobre bens e atividades; Polícia Judiciária (PCMA/PF) atua repressivamente sobre pessoas/crimes.',
    ],
    pegadinhasComparadas: [
      {
        certo: 'A Emenda à Lei Orgânica de Imperatriz é votada em dois turnos com intervalo mínimo de 10 dias e promulgada pela Mesa da Câmara.',
        pegadinha: 'Afirmar que o Prefeito Municipal pode vetar a aprovação da Lei Orgânica municipal em razão do controle de constitucionalidade (ERRADO!).',
      },
      {
        certo: 'O poder de polícia municipal é, via de regra, discricionário, mas a emissão de alvará de licença (quando atendidos todos os requisitos legais) é ato VINCULADO.',
        pegadinha: 'Confundir Licença (ato vinculado definitivo, salvo indenização) com Autorização (ato discricionário e precário).',
      },
    ],
    miniQuizFixacao: [
      {
        pergunta: 'Qual é o quórum e o trâmite constitucional para aprovação ou alteração da Lei Orgânica do Município de Imperatriz?',
        opcoes: [
          '2/3 dos membros da Câmara, em dois turnos, com interstício mínimo de 10 dias.',
          'Maioria absoluta em turno único, com sanção do Prefeito.',
          'Maioria simples em dois turnos com intervalo de 48 horas.',
        ],
        corretaIndex: 0,
        explicacao: 'Art. 29 da CF/88 exige dois turnos, interstício mínimo de 10 dias e voto de 2/3 dos vereadores, promulgada pela própria Câmara.',
      },
      {
        pergunta: 'Sobre o poder de polícia municipal aplicado às posturas urbanas, qual atributo NÃO permite ao município executar diretamente?',
        opcoes: [
          'Cobrança judicial forçada (penhora) de multa não paga (exige execução fiscal).',
          'Interdição administrativa de estabelecimento sem alvará.',
          'Apreensão de mercadoria irregular obstruindo calçada pública.',
        ],
        corretaIndex: 0,
        explicacao: 'A aplicação e interdição são autoexecutórias, mas a execução forçada de dívida pecuniária (multa) depende do Poder Judiciário.',
      },
    ],
  },
};
