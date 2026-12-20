import type { ComplementoMestreTopico } from './teoriaMestreTypes';

/**
 * Complementos doutrinários e pegadinhas extras para os 32 tópicos de:
 * - história e geografia de Imperatriz e Maranhão (5)
 * - legislação municipal de Imperatriz — Lei 1.593/2015 e Posturas (4)
 * - estatuto das guardas municipais — Lei 13.022/2014 e STF (4)
 * - estatuto PCMA (Lei 8.508/2006), Lei 6.107/1994 e leis policiais (5)
 * - execução penal — LEP 7.210/84 e reformas 2019–2024 (7)
 * - direito militar — PMMA Lei 6.513/95, CPM e CPPM (7)
 *
 * Separação rigorosa: legislação estadual/municipal do Maranhão apenas
 * (nunca mesclar dispositivos do Tocantins como regra aplicável ao MA).
 */
export const TEORIA_MESTRE_CARREIRAS: Record<string, ComplementoMestreTopico> = {
  // === HISTÓRIA E GEOGRAFIA DE IMPERATRIZ E MARANHÃO (5) ===
  'fundacao-imperatriz': {
    secoesExtras: [
      {
        titulo: '4. Linha do Tempo Crítica: Frei Manoel Procópio, Vila Nova e Emancipação',
        conteudo:
          'A fundação de Imperatriz articula-se diretamente ao projeto imperial de interiorização do rio Tocantins e de integração entre o Pará (Grão-Pará) e o sertão maranhense. Em 16 de julho de 1852, Frei Manoel Procópio do Coração de Maria (capuchinho italiano) celebrou a primeira missa e instalou a povoação na margem direita do Tocantins, recebendo inicialmente o nome de Povoação de Santa Teresa do Tocantins em homenagem à imperatriz Teresa Cristina. Em 27 de agosto de 1856, pela Lei Provincial nº 398, elevou-se à categoria de Vila Nova da Imperatriz (desmembrada de Carolina), mas a sede só se consolidou administrativamente após conflitos de jurisdição e dificuldade de acesso fluvial. A emancipação definitiva como cidade de Imperatriz ocorreu apenas em 22 de abril de 1924, pela Lei Estadual nº 1.179, durante o governo de Godofredo Mendes Viana.',
        pontosChave: [
          '16/07/1852: fundação por Frei Manoel Procópio (Povoação de Santa Teresa do Tocantins).',
          '27/08/1856 (Lei Provincial 398): elevação à Vila Nova da Imperatriz, desmembrada de Carolina.',
          '22/04/1924 (Lei Estadual 1.179): emancipação política como cidade de Imperatriz.',
        ],
      },
      {
        titulo: '5. Ciclos Econômicos: Navegação Fluvial, Belém–Brasília (BR-010) e Polo Regional',
        conteudo:
          'Até a década de 1950, Imperatriz manteve-se relativamente isolada das decisões econômicas de São Luís, dependendo da navegação do rio Tocantins para escoar babaçu, gado e borracha em direção a Belém. A ruptura histórica deu-se com a abertura da rodovia Belém–Brasília (BR-010), idealizada por Juscelino Kubitschek e inaugurada em 1960 (trecho inicialmente sem asfalto, pavimentado nos anos 1970). A rodovia atraiu grandes levas migratórias do Nordeste (especialmente Piauí, Ceará e Pernambuco), de Goiás e de Minas Gerais, transformando o município na chamada "Princesa do Tocantins" e no maior entroncamento comercial, universitário e de serviços da região Tocantina. Nos anos 1980–2000, o ciclo da madeira, a pecuária extensiva, a construção da Ferrovia Norte-Sul e a implantação da fábrica de celulose (Suzano) consolidaram o perfil agroindustrial e logístico atual.',
        pontosChave: [
          'Antes de 1960: isolamento terrestre e forte vínculo comercial fluvial com Belém (PA).',
          'BR-010 (Belém–Brasília): principal vetor de explosão demográfica e urbanização acelerada.',
          'Hino de Imperatriz e topônimo: referência à imperatriz Teresa Cristina, consorte de D. Pedro II.',
        ],
      },
    ],
    pegadinhasExtras: [
      {
        certo: 'Imperatriz foi desmembrada territorialmente do município de Carolina pela Lei Provincial nº 398/1856.',
        pegadinha: 'Afirmar que Imperatriz foi desmembrada de Grajaú, Balsas ou Porto Franco na fundação de 1856.',
      },
      {
        certo: 'A data de 16 de julho de 1852 marca a fundação do povoado; a elevação à categoria de cidade ocorreu em 22 de abril de 1924.',
        pegadinha: 'Confundir o ano de fundação (1852) com o ano da emancipação como cidade (1924) ou atribuir a fundação diretamente ao governo republicano.',
      },
    ],
    dicasExtras: [
      'Em provas da FSADU/Consulplan/FGV para GMI e SETRAN, memorize a tríade 1852 (Frei Manoel Procópio) → 1856 (Vila / Lei 398) → 1924 (Cidade / Lei 1.179).',
    ],
  },

  'geografia-imperatriz-tocantins': {
    secoesExtras: [
      {
        titulo: '4. Limites Intermunicipais e Divisa Interestadual na Bacia do Tocantins',
        conteudo:
          'Situada no oeste maranhense (Região Imediata de Imperatriz), a cidade ocupa a margem direita do rio Tocantins, que atua como limite natural com o município de São Miguel do Tocantins (estado do Tocantins), ligado pela Ponte Dom Affonso Felippe Gregory. Dentro do território maranhense, Imperatriz limita-se com Cidelândia (norte), São Francisco do Brejão (nordeste), João Lisboa e Senador La Rocque (leste), Davinópolis (sudeste) e Governador Edison Lobão (sul). O relevo predomina em planícies aluviais próximas ao rio e chapadões/tabuleiros sedimentares afastados da calha fluvial, com altitude média em torno de 95 m. O clima é tropical úmido com estação seca bem definida (Aw de Köppen), apresentando temperaturas médias anuais elevadas (cerca de 26–27 °C) e regime chuvoso concentrado entre novembro e abril.',
        pontosChave: [
          'Margem DIREITA do rio Tocantins (sentido nascente–foz, ou seja, leste do rio).',
          'Ponte Dom Affonso Felippe Gregory interliga Imperatriz (MA) a São Miguel do Tocantins (TO).',
          'Afluentes urbanos relevantes: riacho Cacau, riacho Bacuri, riacho Santa Teresa e rio Bananal.',
        ],
      },
      {
        titulo: '5. Dinâmica Demográfica, Desmembramentos e Pressão Hídrica Urbana',
        conteudo:
          'Imperatriz é o segundo município mais populoso do Maranhão (atrás apenas da capital São Luís), superando 273 mil habitantes no Censo IBGE 2022. Essa posição demográfica ocorre mesmo após sucessivos desmembramentos na década de 1990 que originaram municípios vizinhos como Davinópolis, Governador Edison Lobão, Cidelândia, Vila Nova dos Martírios, São Francisco do Brejão e São Pedro da Água Branca (além do histórico desmembramento de João Lisboa e Açailândia). A ocupação desordenada às margens do rio Tocantins e de riachos urbanos (Cacau e Bacuri) gera cheias recorrentes na estação chuvosa, desafios de drenagem urbana, contaminação de igarapés por esgotamento sanitário incompleto e necessidade de planos de contingência pela Defesa Civil e órgãos de trânsito.',
        pontosChave: [
          'Censo IBGE 2022: 2º maior município do MA em população (atrás de São Luís).',
          'Forte caráter de conurbação funcional com João Lisboa, Davinópolis e Governador Edison Lobão.',
          'Problemas ambientais recorrentes: cheias sazonais do Tocantins, assoreamento do riacho Cacau e estiagem severa com queimadas (agosto–outubro).',
        ],
      },
    ],
    pegadinhasExtras: [
      {
        certo: 'Imperatriz localiza-se na margem direita do rio Tocantins e faz divisa fluvial com o estado do Tocantins (São Miguel do Tocantins).',
        pegadinha: 'Dizer que Imperatriz fica na margem esquerda do rio Tocantins ou que faz divisa direta com o Pará pela ponte urbana.',
      },
      {
        certo: 'A vegetação original do município combina zonas de transição entre Cerrado e Floresta Amazônica (área de tensão ecológica), com presença de mata dos cocais (babaçu).',
        pegadinha: 'Classificar Imperatriz exclusivamente como área de Caatinga ou Mata Atlântica litorânea.',
      },
    ],
    dicasExtras: [
      'Atenção à regra hidrográfica: olhando para a foz (norte), a margem direita é o lado do Maranhão (leste) e a esquerda é o lado do Tocantins/Bico do Papagaio (oeste).',
    ],
  },

  'balaiada-maranhao': {
    secoesExtras: [
      {
        titulo: '4. Estrutura Social, Causas Imediatas e Facções da Revolta (1838–1841)',
        conteudo:
          'A Balaiada foi uma revolta popular e heterogênea ocorrida no Período Regencial (1838–1841), desencadeada pela crise econômica da exportação de algodão maranhense (derrocada frente à produção norte-americana), pela extrema pobreza sertaneja e pela violência do recrutamento militar forçado e da Lei dos Prefeitos (criada por conservadores locais/cabanos em oposição aos liberais/bem-te-vis). O estopim em dezembro de 1838 ocorreu na Vila da Manga (atual Nina Rodrigues), quando o vaqueiro Raimundo Gomes (o Cara Preta) invadiu a cadeia para libertar seu irmão preso arbitrariamente. A ele somaram-se Manuel Francisco dos Anjos Ferreira (o Balaio, fabricante de cestos vingando violência contra suas filhas) e Cosme Bento das Chagas (líder quilombola que comandou cerca de 3 mil negros fugidos na região do Alto Itapecuru).',
        pontosChave: [
          'Cabanos (conservadores) x Bem-te-vis (liberais): disputa de elites que abriu espaço à insurreição popular.',
          'Três lideranças populares: Raimundo Gomes (vaqueiro), Manuel dos Anjos (Balaio) e Cosme Bento (quilombola).',
          'Reação imperial: Luís Alves de Lima e Silva (futuro Duque de Caxias) usou força militar + anistia condicional (exceto para escravizados).',
        ],
      },
      {
        titulo: '5. Repressão, Divisão Interna e Desfecho Histórico',
        conteudo:
          'O governo regencial nomeou o coronel Luís Alves de Lima e Silva presidente da Província do Maranhão e comandante das armas (1840). Sua estratégia combinou operações militares em múltiplas frentes, aproveitamento das divergências internas entre os balaios livres e os quilombolas de Cosme Bento e a oferta seletiva de anistia (Decreto de 1840), que não alcançava escravizados insurgentes. Em troca da rendição e de colaborar na captura de escravizados rebeldes, muitos revoltosos livres abandonaram a luta. O movimento foi definitivamente derrotado em 1841; Cosme Bento foi capturado, condenado à morte e enforcado em 1842. Pelo êxito na pacificação, Lima e Silva recebeu o título de Barão de Caxias (origem do nome da cidade maranhense de Caxias, epicentro da revolta).',
        pontosChave: [
          'Título nobiliárquico: Barão de Caxias (depois Duque de Caxias, patrono do Exército Brasileiro).',
          'Anistia imperial excluiu os escravizados, isolando Cosme Bento das Chagas.',
          'Impacto: a Balaiada expôs a fratura racial e agrária do Maranhão regencial e alcançou também áreas do Piauí.',
        ],
      },
    ],
    pegadinhasExtras: [
      {
        certo: 'A Balaiada ocorreu durante o Período Regencial (1838–1841), tendo sua pacificação conduzida por Luís Alves de Lima e Silva.',
        pegadinha: 'Situar a Balaiada na República Velha (junto a Canudos/Contestado) ou no Primeiro Reinado de D. Pedro I.',
      },
      {
        certo: 'A anistia concedida em 1840 não beneficiou os escravizados quilombolas liderados por Cosme Bento das Chagas.',
        pegadinha: 'Afirmar que o governo imperial decretou libertação geral dos escravizados participantes como condição de paz na Balaiada.',
      },
    ],
  },

  'mobilidade-urbana-biomas-maranhao': {
    secoesExtras: [
      {
        titulo: '4. Os Três Biomas e a Zona de Transição (Mata dos Cocais) no Maranhão',
        conteudo:
          'O Maranhão singulariza-se pela convivência de três grandes biomas brasileiros — Amazônia (oeste e noroeste, área mais chuvosa, incluindo reservas como Gurupi e Alto Turiaçu), Cerrado (centro-sul e leste, com destaque para a Chapada das Mesas e região de Balsas) e manchas de Caatinga/semiárido (extremo leste/sudeste) — além da emblemática Mata dos Cocais, formação ecotonal rica em babaçu (Attalea speciosa) e carnaúba. Na faixa costeira (maior extensão de reentrâncias do Brasil, com Golfão Maranhense e Lençóis Maranhenses), destacam-se manguezais de alta produtividade biológica e ecossistemas dunares sob regime de macromarés (chegando a mais de 6 metros em São Luís).',
        pontosChave: [
          'Parque Nacional dos Lençóis Maranhenses: reconhecido como Patrimônio Natural da Humanidade pela UNESCO (2024).',
          'Parque Nacional da Chapada das Mesas (Carolina/Riachão): Cerrado, chapadões areníticos e cachoeiras.',
          'Mata dos Cocais: ecótono entre Amazônia, Cerrado e Caatinga, base da economia extrativista das quebradeiras de coco babaçu.',
        ],
      },
      {
        titulo: '5. Mobilidade Urbana, Lei 12.587/2012 e Gargalos Viários em Imperatriz',
        conteudo:
          'Sob a ótica da Política Nacional de Mobilidade Urbana (Lei 12.587/2012), o planejamento viário municipal deve priorizar modos não motorizados sobre os motorizados e o transporte público coletivo sobre o individual motorizado. Em Imperatriz, os principais desafios de trânsito envolvem o conflito entre o tráfego pesado rodoviário da BR-010 (travessia urbana que corta bairros adensados) e o fluxo local de automóveis e motocicletas, a baixa capilaridade cicloviária, o estacionamento irregular no centro comercial (Calçadão e Getúlio Vargas/Dorgival Pinheiro de Sousa) e a necessidade de integração entre sinalização, fiscalização da SETRAN e transporte coletivo.',
        pontosChave: [
          'Prioridade legal (Lei 12.587/2012): não motorizados > motorizados; transporte coletivo > individual.',
          'Gargalo crítico local: travessia urbana da BR-010 e alto índice de sinistros envolvendo motocicletas.',
          'Anel Viário: obra estratégica planejada para desviar cargas pesadas do eixo central urbano.',
        ],
      },
    ],
    pegadinhasExtras: [
      {
        certo: 'A Política Nacional de Mobilidade Urbana (Lei 12.587/2012) determina prioridade dos modos não motorizados e do transporte público coletivo.',
        pegadinha: 'Dizer que o plano municipal de mobilidade deve priorizar o alargamento viário para automóveis particulares em detrimento de pedestres e ciclistas.',
      },
      {
        certo: 'O Maranhão abriga transição entre Amazônia, Cerrado e Caatinga (Mata dos Cocais), e não floresta exclusivamente temperada ou Pampas.',
        pegadinha: 'Trocar o bioma característico do sul maranhense (Cerrado) por Mata Atlântica ou Pantanal.',
      },
    ],
  },

  'geo-logistica-maranhao-tocantina': {
    secoesExtras: [
      {
        titulo: '4. Corredor Logístico Norte: Ferrovia Norte-Sul, EFC, Porto do Itaqui e BR-010/222',
        conteudo:
          'A posição estratégica da região Tocantina maranhense decorre da convergência de modais de alta capacidade: (i) rodovias federais BR-010 (eixo norte-sul Belém–Brasília), BR-222 (ligação Açailândia–Fortaleza/São Luís) e BR-230 (Transamazônica, iniciada em Cabedelo/PB e cortando o sul do MA); (ii) Ferrovia Norte-Sul (FNS), operando o trecho de Porto Nacional (TO) a Açailândia (MA), com pátio multimodal em Porto Franco/Imperatriz; (iii) Estrada de Ferro Carajás (EFC), que transporta minério de ferro de Parauapebas (PA) passando por Açailândia até o Complexo Portuário do Itaqui e Ponta da Madeira, em São Luís. Esse corredor escoa grãos do MATOPIBA (soja e milho), celulose (Imperatriz), minérios e ferro-gusa.',
        pontosChave: [
          'EFC (Estrada de Ferro Carajás): escoamento de minério de ferro de Carajás (PA) ao porto de Ponta da Madeira (MA).',
          'Porto do Itaqui (São Luís): calado profundo natural (~18 m+) e forte posição para exportação de grãos e combustíveis.',
          'Imperatriz e Açailândia: polos complementares (celulose/comércio/serviços em Imperatriz; siderurgia/entroncamento ferroviário em Açailândia).',
        ],
      },
      {
        titulo: '5. Reorganização Regional IBGE 2017 e Divisão Sócio-Econômica Estadual',
        conteudo:
          'Desde 2017, o IBGE substituiu as antigas mesorregiões e microrregiões por Regiões Geográficas Intermediárias (RGI) e Imediatas. No Maranhão, destacam-se cinco RGIs: São Luís, Santa Inês, Caxias, Presidente Dutra e Imperatriz (esta última agregando o sudoeste maranhense, abrangendo regiões imediatas como Imperatriz, Açailândia, Balsas e Barra do Corda). Em concursos regionais, é essencial distinguir a Região Metropolitana do Sudoeste Maranhense (criada por lei estadual complementar com polo em Imperatriz) do conceito estadual da Grande Ilha (São Luís, São José de Ribamar, Paço do Lumiar e Raposa).',
        pontosChave: [
          'Divisão IBGE vigente (2017): Regiões Geográficas Intermediárias e Imediatas (não mais meso/microrregiões).',
          'Fronteira agrícola MATOPIBA: Maranhão (sul), Tocantins, Piauí e Bahia.',
          'Contraste regional: baixo IDHM em parte dos municípios rurais contrastando com maior dinamismo de PIB per capita em polos como Balsas, Açailândia, Imperatriz e São Luís.',
        ],
      },
    ],
    pegadinhasExtras: [
      {
        certo: 'A Estrada de Ferro Carajás liga o sudeste paraense ao litoral de São Luís (Complexo Portuário Itaqui / Ponta da Madeira), passando pelo oeste maranhense (Açailândia).',
        pegadinha: 'Afirmar que a Estrada de Ferro Carajás tem destino final no Porto de Paranaguá ou de Santos.',
      },
      {
        certo: 'A divisão regional atual adotada oficialmente pelo IBGE (desde 2017) organiza o território em Regiões Geográficas Intermediárias e Imediatas.',
        pegadinha: 'Tratar as antigas mesorregiões e microrregiões de 1989 como a divisão oficial vigente pós-2017.',
      },
    ],
  },

  // === LEGISLAÇÃO MUNICIPAL DE IMPERATRIZ — LEI 1.593/2015 (4) ===
  'estatuto-imperatriz-prazos': {
    secoesExtras: [
      {
        titulo: '4. Linha do Tempo Completa: Nomeação, Posse, Exercício e Estágio Probatório',
        conteudo:
          'O Estatuto dos Servidores Públicos do Município de Imperatriz (Lei Municipal nº 1.593/2015) segue a lógica clássica do regime estatutário municipal, mas exige atenção milimétrica aos prazos cobrados pela banca local: a posse ocorre no prazo de até 30 dias contados da publicação do ato de provimento (prorrogável por mais 30 dias a requerimento do interessado ou mediante justificativa prevista na lei). Caso não haja posse no prazo, o ato de provimento é tornado sem efeito (NÃO é exoneração nem demissão!). Empossado, o servidor dispõe de até 30 dias (atenção: comparar sempre com o texto literal do art. específico da Lei 1.593/2015 vs. Lei 8.112/90, que fixa 15 dias!) para entrar em exercício; se não entrar em exercício, será exonerado de ofício.',
        pontosChave: [
          'Não tomou posse no prazo → ato de provimento tornado SEM EFEITO.',
          'Tomou posse, mas não entrou em exercício → EXONERAÇÃO de ofício.',
          'Estágio probatório: 3 anos (36 meses), alinhado ao art. 41 da CF/88 (EC 19/1998).',
        ],
      },
      {
        titulo: '5. Férias, Licenças e Acumulação de Cargos no Regime Municipal',
        conteudo:
          'O servidor municipal tem direito a 30 dias anuais de férias (após 12 meses de exercício no primeiro período aquisitivo), acrescidos do terço constitucional (art. 7º, XVII c/c art. 39, §3º da CF/88). As licenças seguem o rol estatutário (tratamento de saúde, motivo de doença em pessoa da família, gestante/adotante, paternidade, serviço militar, atividade política, capacitação e trato de interesses particulares — esta última sem remuneração e sujeita à conveniência administrativa, não sendo direito subjetivo absoluto). Quanto à acumulação, aplicam-se diretamente as exceções do art. 37, XVI da CF/88 (2 de professor; 1 de professor + 1 técnico/científico; 2 de saúde com profissões regulamentadas), sempre condicionadas à compatibilidade de horários e ao teto constitucional.',
        pontosChave: [
          'Licença para trato de interesses particulares: discricionária e SEM remuneração.',
          'Teto remuneratório municipal: subsídio do PREFEITO (art. 37, XI, CF/88).',
          'Regras da Lei 1.593/2015 nunca se confundem com a Lei Estadual 6.107/94 (MA) ou Lei 1.818/07 (TO).',
        ],
      },
    ],
    pegadinhasExtras: [
      {
        certo: 'Se o candidato nomeado não tomar posse no prazo legal, o ato de provimento é tornado sem efeito.',
        pegadinha: 'Dizer que a não tomada de posse acarreta demissão ou exoneração de ofício com proibição de novo concurso.',
      },
      {
        certo: 'No âmbito do Poder Executivo municipal de Imperatriz, o teto remuneratório corresponde ao subsídio do Prefeito.',
        pegadinha: 'Aplicar automaticamente o subsídio de Desembargador estadual ou de Governador como teto para servidores municipais.',
      },
    ],
  },

  'provimento-vacancia-estabilidade-1593': {
    secoesExtras: [
      {
        titulo: '4. Quadro Técnico das Formas de Provimento e Vacância',
        conteudo:
          'São formas típicas de provimento nos estatutos municipais estruturados segundo a Lei 1.593/2015: nomeação (única forma originária), promoção, readaptação, reversão, aproveitamento, reintegração e recondução. Já as formas de vacância são: exoneração, demissão, promoção, readaptação, aposentadoria, posse em outro cargo inacumulável e falecimento. Atenção à dupla natureza de PROMOÇÃO e READAPTAÇÃO: simultaneamente encerram o vínculo no cargo anterior (vacância) e investem o servidor em novo cargo (provimento). A transferência e a ascensão foram declaradas inconstitucionais pelo STF (Súmula Vinculante 43) por violarem a exigência de concurso público.',
        pontosChave: [
          'Nomeação: única forma de provimento originário (em caráter efetivo ou em comissão).',
          'Promoção e readaptação: figuram tanto no rol de provimento quanto no de vacância.',
          'SV 43 STF: é inconstitucional provimento derivado sem concurso em cargo de carreira diversa.',
        ],
      },
      {
        titulo: '5. Reintegração, Recondução, Reversão e Aproveitamento — Diferenças Fatais',
        conteudo:
          'As bancas exploram sistematicamente a troca de definições entre os provimentos derivados por retorno: (a) Reintegração = retorno do servidor ESTÁVEL cuja demissão foi invalidada por decisão administrativa ou judicial, com ressarcimento de todas as vantagens (e o eventual ocupante da vaga é reconduzido ao cargo de origem sem direito a indenização, aproveitado em outro cargo ou posto em disponibilidade); (b) Recondução = retorno do servidor estável ao cargo anteriormente ocupado por inabilitação em estágio probatório de novo cargo ou reintegração do anterior ocupante; (c) Reversão = retorno do servidor aposentado (por invalidez cessada ou no interesse da administração); (d) Aproveitamento = retorno do servidor em disponibilidade remunerada.',
        pontosChave: [
          'Reintegração = demissão inválida + ressarcimento integral + estável.',
          'Reversão = volta da aposentadoria (lembre do "V" de velhice/aposentadoria).',
          'Aproveitamento = volta da disponibilidade (remuneração proporcional ao tempo de serviço).',
        ],
      },
    ],
    pegadinhasExtras: [
      {
        certo: 'A posse em outro cargo inacumulável é causa de vacância e não representa penalidade disciplinar.',
        pegadinha: 'Classificar a posse em outro cargo inacumulável como demissão ou abandono de cargo.',
      },
      {
        certo: 'A estabilidade é adquirida após 3 anos de efetivo exercício e avaliação especial de desempenho, não se confundindo com a aprovação isolada no estágio.',
        pegadinha: 'Dizer que o servidor adquire estabilidade automaticamente no momento da posse ou após apenas 2 anos de exercício.',
      },
    ],
  },

  'regime-disciplinar-pad-imperatriz': {
    secoesExtras: [
      {
        titulo: '4. Sindicância vs. PAD, Penalidades e Prazos Prescricionais',
        conteudo:
          'No regime disciplinar estatutário municipal (Lei 1.593/2015), a autoridade que tiver ciência de irregularidade no serviço público é obrigada a promover sua apuração imediata mediante sindicância ou Processo Administrativo Disciplinar (PAD), assegurados contraditório e ampla defesa (art. 5º, LV, CF/88). Da sindicância podem resultar: arquivamento, penalidade leve (advertência ou suspensão de até 30 dias) ou instauração de PAD. A penalidade de advertência é aplicada por escrito; a suspensão (em regra até 90 dias) pode ser convertida em multa (50% por dia de vencimento/remuneração, com o servidor obrigado a permanecer em serviço) quando houver conveniência administrativa. Demissão, cassação de aposentadoria/disponibilidade e destituição de cargo em comissão exigem obrigatoriamente PAD.',
        pontosChave: [
          'Demissão ou suspensão superior a 30 dias exige PAD (vedada imposição apenas por sindicância).',
          'SV 5 do STF: a falta de defesa técnica por advogado no PAD não ofende a Constituição.',
          'Súmula 592 STJ: excesso de prazo para conclusão do PAD só anula o processo se demonstrado prejuízo efetivo (pas de nullité sans grief).',
        ],
      },
      {
        titulo: '5. Acumulação Ilegal, Abandono, Inassiduidade e Afastamento Preventivo',
        conteudo:
          'Configura abandono de cargo a ausência intencional do servidor ao serviço por mais de 30 dias consecutivos (exige animus abandonandi — Súmula 650 STJ admite avaliação da justificativa/elemento subjetivo). Já a inassiduidade habitual configura-se pela falta injustificada por 60 dias, interpoladamente, no período de 12 meses. Como medida cautelar para evitar influência na apuração, a autoridade instauradora pode determinar o afastamento preventivo do servidor (por até 60 dias, prorrogável por igual período), SEM prejuízo da remuneração. Sobre a revisão do PAD (fato novo ou circunstância suscetível de justificar inocência), nunca pode resultar em agravamento da penalidade (vedação à reformatio in pejus).',
        pontosChave: [
          'Abandono de cargo: >30 dias consecutivos (+ intenção). Inassiduidade: 60 dias interpolados em 12 meses.',
          'Afastamento preventivo: cautelar, SEM corte salarial (não é sanção).',
          'Revisão do PAD: vedado agravar a penalidade anteriormente aplicada.',
        ],
      },
    ],
    pegadinhasExtras: [
      {
        certo: 'A falta de advogado constituído no PAD não gera nulidade automática, conforme a Súmula Vinculante nº 5 do STF.',
        pegadinha: 'Afirmar que todo PAD é absolutamente nulo se o servidor optar por apresentar defesa técnica própria sem advogado.',
      },
      {
        certo: 'A revisão de processo disciplinar já findo jamais pode agravar a penalidade imposta ao servidor.',
        pegadinha: 'Permitir que o pedido de revisão formulado pelo servidor punido com suspensão seja convertido em demissão.',
      },
    ],
    jurisprudenciaExtra: [
      'STJ, Súmula 641: a portaria de instauração do PAD prescinde da exposição detalhada dos fatos a serem apurados.',
      'STJ, Súmula 650: a autoridade administrativa não dispõe de discricionariedade para aplicar pena diversa de demissão nos casos de improbidade/corrupção comprovada.',
    ],
  },

  'itz-codigo-posturas-poder-policia-municipal': {
    secoesExtras: [
      {
        titulo: '4. Atributos do Poder de Polícia Municipal e Aplicação em Posturas Urbanas',
        conteudo:
          'O poder de polícia administrativo do município de Imperatriz manifesta-se por meio do Código de Posturas, do Código de Obras, da legislação sanitária e da fiscalização de trânsito (SETRAN) e urbana (GMI). Seus três atributos clássicos (mnemônico DAC) são: Discricionariedade (margem de escolha legal na conveniência/oportunidade, embora alguns atos vinculados como licença de funcionamento preenchidos os requisitos não sejam discricionários), Autoexecutoriedade (possibilidade de executar diretamente a medida sem prévia ordem judicial em casos previstos em lei ou urgentes, como interdição de obra prestes a desabar ou apreensão de mercadoria perecível clandestina) e Coercibilidade (obrigatoriedade do ato, admitindo força proporcional). A cobrança judicial de multa NÃO possui autoexecutoriedade: depende de inscrição em dívida ativa e execução fiscal.',
        pontosChave: [
          'Atributos: Discricionariedade (regra), Autoexecutoriedade (não abrange execução de multas), Coercibilidade.',
          'Ciclo de polícia (STF RE 633.782 — Tema 532): ordem, consentimento, fiscalização e sanção.',
          'Delegação a estatal de capital misto prestadora de serviço público não concorrencial: possível para consentimento, fiscalização e sanção (STF Tema 532), exceto legislação/ordem.',
        ],
      },
      {
        titulo: '5. Poluição Sonora, Ocupação de Calçadas e Competência Concorrente Local',
        conteudo:
          'O Código de Posturas municipal disciplina higiene pública, sossego público (limites de decibéis por horário e zona urbana, vedação a som automotivo abusivo em vias públicas sem autorização), licenciamento de comércio ambulante, uso de passeios públicos/calçadas (garantia de faixa livre acessível conforme NBR 9050), terrenos baldios murados/limpos e publicidade visual. A fiscalização deve respeitar o devido processo legal antes da imposição de multa definitiva ou cassação de alvará — admitindo interdição cautelar apenas diante de risco iminente à saúde, segurança ou ordem pública. A Guarda Municipal pode atuar de forma integrada na preservação dos bens, serviços e instalações municipais e em ações preventivas urbanas.',
        pontosChave: [
          'Multa de posturas exige notificação prévia e oportunidade de defesa; cobrança forçada vai à execução fiscal.',
          'Alvará de funcionamento: ato administrativo vinculado (licença) quando preenchidos todos os requisitos legais.',
          'Interesse local (art. 30, I, CF/88): base constitucional para o município legislar sobre posturas e horários comerciais (SV 38 STF).',
        ],
      },
    ],
    pegadinhasExtras: [
      {
        certo: 'A cobrança coercitiva de multa administrativa decorrente do poder de polícia não é autoexecutória, dependendo de execução judicial.',
        pegadinha: 'Afirmar que a Prefeitura pode bloquear contas bancárias do infrator administrativamente por meio da autoexecutoriedade.',
      },
      {
        certo: 'Conforme a Súmula Vinculante 38 do STF, é competente o município para fixar o horário de funcionamento de estabelecimento comercial.',
        pegadinha: 'Dizer que somente a União pode fixar horário de funcionamento de comércio local e farmácias.',
      },
    ],
  },

  // === ESTATUTO DAS GUARDAS — LEI 13.022/2014 (4) ===
  'guardas-principios-competencias': {
    secoesExtras: [
      {
        titulo: '4. Art. 3º (Princípios Mínimos) vs. Art. 4º (Competência Geral) vs. Art. 5º (Específicas)',
        conteudo:
          'A Lei nº 13.022/2014 (Estatuto Geral das Guardas Municipais) é norma geral nacional editada pela União com fundamento no art. 144, §8º da CF/88. Seus 5 princípios mínimos (art. 3º — mnemônico PP-CPU) são: Proteção dos direitos humanos fundamentais, exercício da cidadania e liberdades públicas; Preservação da vida, redução do sofrimento e diminuição das perdas; Patrulhamento preventivo; Compromisso com a evolução social da comunidade; Uso progressivo da força. A competência geral (art. 4º) é a proteção de bens, serviços, logradouros públicos municipais e instalações do Município (incluindo os de uso comum, especial e dominial). Já o art. 5º traz 18 competências específicas, entre as quais exercer competências de trânsito conferidas ou em convênio, atuar no encaminhamento ao delegado de polícia diante de flagrante delito, proteger patrimônio ecológico/histórico/cultural e colaborar na pacificação de conflitos.',
        pontosChave: [
          'Art. 3º: 5 princípios mínimos (PP-CPU) — atenção ao "patrulhamento PREVENTIVO" (não repressivo/ostensivo militarizado).',
          'Art. 4º, parágrafo único: bens municipais incluem uso comum, especial e dominiais.',
          'Art. 5º, XIV: encaminhar ao delegado de polícia diante de flagrante delito, preservando o local do crime.',
        ],
      },
      {
        titulo: '5. Limites Constitucionais: Guardas vs. Polícia Civil e Polícia Militar',
        conteudo:
          'As Guardas Municipais NÃO têm atribuição de polícia judiciária nem de investigação criminal (reservadas às Polícias Civis e à Polícia Federal — art. 144, §§1º e 4º). Também não se sujeitam a regulamentos disciplinares de natureza militar (art. 14, parágrafo único, da Lei 13.022/2014), sendo instituições de caráter CIVIL, uniformizadas e armadas conforme previsto em lei. A guarda municipal NÃO pode instaurar inquérito policial, colher termo de oitiva investigativa nem requerer prisão preventiva diretamente ao juiz. Sua atuação diante de ilícito penal em flagrante resume-se à contenção proporcional, preservação da cadeia de custódia/local e imediata condução à autoridade policial competente.',
        pontosChave: [
          'Caráter estritamente CIVIL — vedada submissão a regulamentos disciplinares militares.',
          'Vedada atividade de polícia judiciária (investigação criminal/inquérito).',
          'A denominação "Guarda Civil Municipal" ou "Guarda Municipal" não altera sua natureza civil (art. 22).',
        ],
      },
    ],
    pegadinhasExtras: [
      {
        certo: 'A Lei 13.022/2014 estabelece como princípio mínimo o patrulhamento preventivo e o uso progressivo da força.',
        pegadinha: 'Incluir "hierarquia e disciplina militares" ou "investigação de crimes locais" entre os princípios mínimos do art. 3º.',
      },
      {
        certo: 'Os bens municipais protegidos pela Guarda Municipal abrangem os de uso comum, os de uso especial e os dominiais (art. 4º, parágrafo único).',
        pegadinha: 'Limitar a atuação da Guarda exclusivamente a prédios da Prefeitura (uso especial), excluindo praças e vias públicas.',
      },
    ],
  },

  'criacao-investidura-controle-13022': {
    secoesExtras: [
      {
        titulo: '4. Limites de Efetivo (Art. 7º), Investidura (Art. 10) e Corregedoria/Ouvidoria',
        conteudo:
          'A criação de Guarda Municipal depende de lei específica do município (art. 6º), subordinada diretamente ao Chefe do Poder Executivo Municipal (art. 6º, parágrafo único). O efetivo máximo varia conforme a população municipal (art. 7º): até 50.000 hab. → 0,4%; de 50.001 a 500.000 hab. (faixa em que se enquadra Imperatriz!) → 0,3% (assegurado efetivo mínimo de 200 guardas caso o cálculo seja menor); acima de 500.000 hab. → 0,2% (assegurado efetivo mínimo de 1.500 guardas). Para investidura (art. 10), exigem-se: nacionalidade brasileira, gozo dos direitos políticos, quitação com obrigações militares e eleitorais, nível médio completo de escolaridade, idade mínima de 18 anos, aptidão física, mental e psicológica e idoneidade moral comprovada por investigação social e certidões.',
        pontosChave: [
          'Faixa Imperatriz (>50 mil e <=500 mil hab.): limite de 0,3% da população (mínimo garantido = 200 guardas).',
          'Escolaridade mínima legal federal: NÍVEL MÉDIO completo (lei local pode exigir superior, se justificada).',
          'Cargos em comissão da GM: ocupados preferencialmente por membros efetivos do quadro de carreira (art. 15).',
        ],
      },
      {
        titulo: '5. Controle Interno e Externo (Art. 13) e Código de Conduta Civil',
        conteudo:
          'O funcionamento das guardas municipais sujeita-se a controle interno (por corregedoria, obrigatória em municípios com efetivo superior a 50 servidores ou que utilizem arma de fogo) e a controle externo (por ouvidoria, independente em relação à direção da guarda). Os cargos de corregedor e ouvidor têm mandato cuja perda só pode ocorrer por decisão da maioria absoluta da Câmara Municipal (art. 13, §2º). É expressamente vedado à guarda municipal ficar sujeita a regulamento disciplinar de natureza militar (art. 14, parágrafo único). Além disso, exige-se capacitação específica em matriz curricular compatível com suas atividades, preferencialmente pela Senasp/MJSP (art. 11–12), com reciclagem periódica.',
        pontosChave: [
          'Corregedoria obrigatória se: efetivo > 50 guardas OU guarda armada (em qualquer número!).',
          'Perda do mandato do corregedor/ouvidor: decisão da MAIORIA ABSOLUTA da Câmara Municipal.',
          'Ouvidoria (controle externo) ≠ Corregedoria (controle interno): bancas adoram inverter os papéis.',
        ],
      },
    ],
    pegadinhasExtras: [
      {
        certo: 'A corregedoria (controle interno) é obrigatória nos municípios com guarda armada, independentemente de o efetivo ultrapassar 50 servidores.',
        pegadinha: 'Dizer que municípios com até 50 guardas armados estão dispensados de instituir corregedoria.',
      },
      {
        certo: 'A guarda municipal subordina-se ao Chefe do Poder Executivo municipal (Prefeito), e o limite de efetivo para cidades entre 50.001 e 500.000 habitantes é de 0,3% da população.',
        pegadinha: 'Vincular hierarquicamente a Guarda Municipal à Polícia Militar ou aplicar o percentual de 0,4% para Imperatriz.',
      },
    ],
  },

  'porte-arma-susp-jurisprudencia-gmi': {
    secoesExtras: [
      {
        titulo: '4. Evolução do Porte de Arma das Guardas Municipais (ADC 38 / ADIs 5538, 5948 e 6034)',
        conteudo:
          'Historicamente, o art. 6º da Lei nº 10.826/2003 (Estatuto do Desarmamento) impunha restrições populacionais ao porte de arma de fogo de guardas municipais: cidades com mais de 500 mil habitantes teriam porte dentro e fora de serviço; entre 50 mil e 500 mil habitantes, apenas em serviço; abaixo de 50 mil habitantes, nenhum porte. Em fevereiro de 2021, o STF (ADI 5.538, ADI 5.948 e ADC 38, rel. Min. Alexandre de Moraes) declarou INCONSTITUCIONAL essa discriminação populacional, reconhecendo o direito ao porte de arma de fogo a TODOS os integrantes das guardas municipais, inclusive em municípios menores e fora de serviço, desde que atendidos os requisitos legais da Polícia Federal (capacitação técnica, aptidão psicológica, mecanismos de fiscalização e corregedoria/ouvidoria — art. 6º, §3º).',
        pontosChave: [
          'STF (2021): inconstitucional a limitação populacional (50 mil / 500 mil) para porte de arma de GM.',
          'Porte não é automático: depende de convênio/requisitos técnicos, psicotécnico e órgãos de controle (PF/estatuto).',
          'Limite territorial: válido nos limites do Estado da respectiva corporação, conforme regulamentação aplicável.',
        ],
      },
      {
        titulo: '5. Integração ao SUSP (Lei 13.675/2018) e ADPF 995 do STF',
        conteudo:
          'Com o advento do Sistema Único de Segurança Pública (Lei nº 13.675/2018, art. 9º, §2º, VII), as Guardas Municipais passaram a integrar expressamente o SUSP como órgãos operacionais. Em agosto de 2023, o STF julgou procedente a ADPF 995 (rel. Min. Alexandre de Moraes) e reconheceu, de forma vinculante, que as Guardas Municipais integram formalmente o Sistema de Segurança Pública, afastando interpretações judiciais que excluíam suas atuações sob o argumento de ausência de previsão no caput do art. 144 da CF/88. Isso reforçou a legitimidade institucional das GMs para ações preventivas e cooperativas, sempre sem usurpar competência investigativa da Polícia Civil ou policiamento ostensivo privativo típico da PM em conflito com a lei local.',
        pontosChave: [
          'ADPF 995 (STF, 2023): reconheceu as GMs como órgãos integrantes do Sistema de Segurança Pública (SUSP).',
          'Art. 144, §8º da CF/88 não foi alterado por emenda para entrar no caput — trata-se de interpretação conforme do STF.',
          'Prerrogativa de prisão especial até trânsito em julgado para guardas municipais (art. 19 da Lei 13.022/2014).',
        ],
      },
    ],
    pegadinhasExtras: [
      {
        certo: 'O STF afastou o corte populacional do Estatuto do Desarmamento, permitindo porte de arma a guardas de municípios de qualquer porte, desde que preenchidos os requisitos legais e de controle.',
        pegadinha: 'Sustentar que em municípios entre 50 mil e 500 mil habitantes o guarda municipal é constitucionalmente proibido de portar arma fora de serviço.',
      },
      {
        certo: 'O reconhecimento das Guardas Municipais como integrantes do Sistema de Segurança Pública ocorreu via ADPF 995 (STF, 2023) e Lei do SUSP (13.675/2018).',
        pegadinha: 'Dizer que a ADPF 995 transformou as Guardas Municipais em órgãos de polícia judiciária com poder para instaurar inquérito.',
      },
    ],
  },

  'gmi-stf-re608588-poder-policia-2025': {
    secoesExtras: [
      {
        titulo: '4. STF RE 608.588 (Tema 656 — Fevereiro/2025): Tese Vinculante de Policiamento Urbano',
        conteudo:
          'Em 20 de fevereiro de 2025, o Plenário do STF julgou o RE 608.588 (Tema 656 da Repercussão Geral, rel. Min. Luiz Fux, redator para o acórdão Min. Alexandre de Moraes) e fixou tese histórica delimitando o poder de polícia das Guardas Municipais: "É constitucional, no âmbito dos municípios, o exercício de ações de segurança urbana pelas guardas municipais, inclusive o policiamento ostensivo comunitário, respeitadas as atribuições dos demais órgãos de segurança pública previstas no art. 144 da Constituição Federal e excluída qualquer atividade de polícia judiciária, sendo submetidas ao controle externo da atividade policial pelo Ministério Público, nos termos do art. 129, VII, da CF." A decisão superou a antiga visão restritiva que prendia a GM somente ao portão de prédios públicos, mas preservou rigorosamente duas travas: proibição de polícia judiciária e sujeição ao controle externo do Ministério Público.',
        pontosChave: [
          'Autorizado: ações de segurança urbana e policiamento ostensivo COMUNITÁRIO nos limites do município.',
          'Proibido: qualquer atividade de POLÍCIA JUDICIÁRIA (investigação/inquérito).',
          'Controle externo expresso: Ministério Público (art. 129, VII, CF/88) — além da Ouvidoria municipal.',
        ],
      },
      {
        titulo: '5. Busca Pessoal, Flagrante e Harmonização com o STJ (HC 598.051 / RHC 158.580)',
        conteudo:
          'O Tema 656 do STF deve ser lido em conjunto com as balizas probatórias da busca pessoal (art. 244 do CPP) e da inviolabilidade domiciliar (art. 5º, XI, CF/88). Mesmo legitimada a realizar policiamento ostensivo comunitário, a guarda municipal (assim como qualquer policial) somente pode efetuar busca pessoal diante de FUNDADA SUSPEITA objetiva de posse de arma proibida ou objetos/papéis que constituam corpo de delito — nunca com base em "atitude suspeita" genérica, nervosismo abstrato ou perfilamento racial. No ingresso forçado em domicílio sem mandado, exige-se fundadas razões prévias (justa causa documentada) sobre flagrante de crime permanente, nos termos do Tema 280 do STF.',
        pontosChave: [
          'Busca pessoal (art. 244 CPP): exige fundada suspeita objetiva; nervosismo isolado gera nulidade da prova.',
          'Ingresso domiciliar sem mandado: sujeito ao Tema 280 STF (fundadas razões justificadas a posteriori).',
          'Respeito à atribuição concorrente: não há hierarquia operacional subordinando a GM à PM.',
        ],
      },
    ],
    pegadinhasExtras: [
      {
        certo: 'No Tema 656 (RE 608.588, 2025), o STF legitimou o policiamento ostensivo comunitário pelas Guardas Municipais e submeteu-as ao controle externo do Ministério Público.',
        pegadinha: 'Afirmar que o STF isentou as Guardas Municipais do controle externo do Ministério Público ou autorizou investigação criminal preliminar.',
      },
      {
        certo: 'A validação do policiamento ostensivo comunitário não dispensa o requisito da fundada suspeita objetiva para busca pessoal (art. 244 do CPP).',
        pegadinha: 'Dizer que o Tema 656 autorizou abordagens e revistas pessoais aleatórias sem qualquer fundada suspeita concreta.',
      },
    ],
    jurisprudenciaExtra: [
      'STF, RE 608.588 (Tema 656, 2025): constitucional o policiamento ostensivo comunitário pelas GMs, vedada polícia judiciária e sujeito ao controle externo do MP.',
    ],
  },

  // === ESTATUTO PCMA (LEI 8.508/2006) & LEIS POLICIAIS (5) ===
  'estatuto-pcma-8508': {
    secoesExtras: [
      {
        titulo: '4. Estrutura Orgânica, Ingresso e Prerrogativas na Lei Estadual nº 8.508/2006 (MA)',
        conteudo:
          'A Lei Estadual nº 8.508/2006 institui o Estatuto da Polícia Civil do Estado do Maranhão (atenção: NÃO confundir com a Lei 3.461/2019 ou 4.653/2025 do Tocantins!). A Polícia Civil do Maranhão é instituição permanente, essencial à segurança pública e à função jurisdicional do Estado, incumbindo-lhe as funções de polícia judiciária e a apuração das infrações penais, exceto as militares e as de competência da União. A carreira exige concurso público de provas ou de provas e títulos com curso de formação policial (Academia de Polícia Civil — ACADEPOL/MA), sendo vedado qualquer provimento derivado. Entre as prerrogativas legais estão porte de arma institucional (inclusive em todo o território estadual e conforme lei federal), carteira funcional com fé pública e prisão especial antes do trânsito em julgado.',
        pontosChave: [
          'Lei 8.508/2006 = EXCLUSIVA da Polícia Civil do MARANHÃO (aplicação subsidiária da Lei 6.107/1994-MA).',
          'Atribuições de Investigador de Polícia (MA): diligências investigativas, campanas, cumprimento de mandados, cadeia de custódia e condução de presos — sem presidir inquérito (exclusivo do Delegado).',
          'Chefia da PCMA: Delegado-Geral de Polícia Civil, nomeado pelo Governador entre Delegados de classe especial/última classe (verificar exigência estatutária atual).',
        ],
      },
      {
        titulo: '5. Deveres, Regime de Trabalho, Remoção e Subordinação Funcional',
        conteudo:
          'Os policiais civis maranhenses submetem-se aos princípios da hierarquia e da disciplina (de natureza civil-policial, distinta do regime militar da PMMA). O regime de trabalho comporta plantões e dedicação integral às atividades de segurança pública, vedada a acumulação remunerada fora das exceções constitucionais (art. 37, XVI, CF/88) e vedada a participação em gerência ou administração de empresa privada (exceto como acionista, cotista ou comanditário). A remoção pode ocorrer a pedido, por permuta ou de ofício no interesse da administração (sempre motivada — teoria dos motivos determinantes, vedada remoção como punição disfarçada!).',
        pontosChave: [
          'Remoção punitiva disfarçada: desvio de finalidade → ato nulo pelo Judiciário.',
          'Policial civil pode exercer magistério (cargo técnico/professor) se houver compatibilidade de horários.',
          'Comparação de alerta: a carreira unificada "Oficial Investigador de Polícia" da Lei 4.653/2025 é do TOCANTINS, não do Maranhão!',
        ],
      },
    ],
    pegadinhasExtras: [
      {
        certo: 'No Estado do Maranhão, a Lei 8.508/2006 rege a Polícia Civil e tem aplicação subsidiária do Estatuto dos Servidores do MA (Lei 6.107/1994).',
        pegadinha: 'Aplicar ao Investigador da PCMA dispositivos da Lei 8.112/90 (federal) ou da Lei 3.461/2019 (Tocantins) como se fossem normas do Maranhão.',
      },
      {
        certo: 'A presidência do inquérito policial e o indiciamento são atos privativos do Delegado de Polícia (Lei 12.830/2013 e art. 144, §4º, CF/88).',
        pegadinha: 'Atribuir ao Investigador de Polícia competência para presidir inquérito policial e lavrar ato formal de indiciamento.',
      },
    ],
  },

  'lei-maria-da-penha-desarmamento': {
    secoesExtras: [
      {
        titulo: '4. Atualizações Críticas da Lei Maria da Penha (14.550/23 e 14.994/24)',
        conteudo:
          'A Lei nº 11.340/2006 sofreu alterações recentíssimas de cobrança garantida em 2025/2026. A Lei nº 14.550/2023 incluiu os §§4º a 6º no art. 19 deixando expresso que as Medidas Protetivas de Urgência (MPUs): (i) são concedidas independentemente da tipificação penal da violência, do ajuizamento de ação penal ou cível, da existência de inquérito ou registro de BO; (ii) vigoram enquanto persistir risco à integridade física, psicológica, sexual, patrimonial ou moral da ofendida ou de seus dependentes. Já a Lei nº 14.994/2024 (Pacote Antifeminicídio) elevou a pena do crime de descumprimento de medida protetiva (art. 24-A) para reclusão de 2 a 5 anos e multa (deixou de ser detenção de 3 meses a 2 anos!), impossibilitando fiança pela autoridade policial!',
        pontosChave: [
          'Art. 24-A (Lei 14.994/2024): reclusão de 2 a 5 anos + multa → delegacia NÃO pode mais arbitrar fiança!',
          'Art. 19, §5º (Lei 14.550/2023): MPUs independem de BO, IP ou ação penal — natureza autônoma.',
          'Súmula 542 STJ: lesão corporal resultante de violência doméstica é ação penal pública INCONDICIONADA.',
        ],
      },
      {
        titulo: '5. Estatuto do Desarmamento (Lei 10.826/2003): Posse, Porte e Crimes Hediondos',
        conteudo:
          'Distinga com precisão cirúrgica: Posse irregular de arma de uso permitido (art. 12 — no interior da residência ou local de trabalho, se titular/responsável legal): detenção de 1 a 3 anos e multa. Porte ilegal de arma de uso permitido (art. 14 — fora da residência/trabalho): reclusão de 2 a 4 anos e multa. Posse ou porte ilegal de arma de fogo de uso RESTRITO (art. 16, caput): reclusão de 3 a 6 anos e multa (HEDIONDO conforme Pacote Anticrime, Lei 13.964/2019 — ATENÇÃO: o STF e o STJ destacam que somente arma de uso PROIBIDO foi expressamente tratada na redação original da Lei 13.964; conferir sempre a redação vigente do art. 1º, parágrafo único, II, da Lei 8.072/90: "posse ou porte ilegal de arma de fogo de uso proibido"). Na posse de arma com registro vencido, o STJ entende tratar-se de mera irregularidade administrativa (atípica penalmente — Corte Especial), diferentemente do porte fora de casa com registro vencido, que é crime!',
        pontosChave: [
          'Art. 12 (posse permitida) = detenção 1–3 anos | Art. 14 (porte permitido) = reclusão 2–4 anos.',
          'Registro vencido EM CASA (posse): atípico (infração administrativa, STJ). FORA de casa (porte): crime!',
          'Súmula 600 STJ: para violência doméstica, prescinde-se de coabitação entre autor e vítima.',
        ],
      },
    ],
    pegadinhasExtras: [
      {
        certo: 'Após a Lei 14.994/2024, o crime de descumprimento de medida protetiva (art. 24-A da LMP) tem pena de reclusão de 2 a 5 anos e multa, vedando fiança pelo delegado.',
        pegadinha: 'Dizer que o descumprimento de MPU continua punido com detenção de 3 meses a 2 anos e admite fiança na delegacia.',
      },
      {
        certo: 'Na Lei 8.072/90 (com redação da Lei 13.964/2019), apenas a posse ou porte ilegal de arma de fogo de uso PROIBIDO figura expressamente como crime hediondo.',
        pegadinha: 'Classificar a posse irregular de arma de uso permitido (art. 12) ou toda arma de uso restrito como hediondos na literalidade da Lei 8.072/90.',
      },
    ],
    jurisprudenciaExtra: [
      'STJ, Súmula 536: a suspensão condicional do processo e a transação penal não se aplicam na hipótese de delitos sujeitos ao rito da Lei Maria da Penha.',
      'STJ, Súmula 589: é inaplicável o princípio da insignificância nos crimes ou contravenções penais praticados contra a mulher no âmbito das relações domésticas.',
    ],
  },

  'cadeia-custodia-provas': {
    secoesExtras: [
      {
        titulo: '4. As 10 Etapas Obrigatórias (Art. 158-B do CPP) — Sequência Exata',
        conteudo:
          'Introduzida pelo Pacote Anticrime (Lei nº 13.964/2019), a cadeia de custódia é o conjunto de todos os procedimentos utilizados para manter e documentar a história cronológica do vestígio coletado em locais ou em vítimas de crimes (art. 158-A, CPP). Memorize as 10 etapas na ordem estrita do art. 158-B: (1) Reconhecimento, (2) Isolamento, (3) Fixação, (4) Coleta, (5) Acondicionamento, (6) Transporte, (7) Recebimento, (8) Processamento, (9) Armazenamento e (10) Descarte. O início dá-se com a preservação do local de crime ou com procedimentos policiais/periciais em que seja detectada a existência de vestígio (art. 158-A, §1º). O agente público que reconhecer um elemento como de potencial interesse para a produção da prova pericial fica responsável por sua preservação (art. 158-A, §2º).',
        pontosChave: [
          'Mnemônico das 10 etapas: R-I-F-C-A-T-R-P-A-D (Reconhecer, Isolar, Fixar, Coletar, Acondicionar, Transportar, Receber, Processar, Armazenar, Descartar).',
          'Coleta do vestígio: preferencialmente por perito oficial (art. 158-C).',
          'Descarte: depende de autorização judicial (art. 158-E/F — ao término do processo ou medida equivalente).',
        ],
      },
      {
        titulo: '5. Quebra da Cadeia de Custódia: Inadmissibilidade Automática vs. Valoração (STJ)',
        conteudo:
          'Questão de altíssima incidência em provas policiais de 2023–2025: a quebra da cadeia de custódia (ex.: ausência de lacre numerado em apreensão ou de registro na ficha de acompanhamento) torna a prova automaticamente nula/ilícita? O STJ (jurisprudência dominante da 5ª e 6ª Turmas) firmou que a quebra da cadeia de custódia NÃO gera, necessariamente e de forma automática, a inadmissibilidade ou nulidade da prova; ela impacta principalmente sua CONFIABILIDADE e o peso probatório na valoração judicial (a não ser que fique demonstrada adulteração, má-fé ou efetivo prejuízo irreparável à defesa). Mesmo na prova digital (espelhamento/hash SHA-256 — AgRg no REsp), o STJ exige integridade auditável do arquivo extraído.',
        pontosChave: [
          'STJ: quebra da cadeia de custódia → em regra afeta a confiabilidade/valoração (não nulidade automática).',
          'Central de custódia (art. 158-E): obrigatória para todos os órgãos de perícia oficial criminal.',
          'Recipiente lacrado (art. 158-D): só pode ser aberto pelo perito que vai analisar ou por pessoa autorizada e motivada.',
        ],
      },
    ],
    pegadinhasExtras: [
      {
        certo: 'A coleta de vestígios será realizada preferencialmente por perito oficial (art. 158-C do CPP).',
        pegadinha: 'Dizer que apenas o delegado de polícia pode realizar a coleta, sob pena de nulidade absoluta insanável.',
      },
      {
        certo: 'A ordem legal do início da cadeia de custódia (art. 158-B) é Reconhecimento → Isolamento → Fixação → Coleta → Acondicionamento.',
        pegadinha: 'Inverter a sequência colocando "Coleta" antes de "Isolamento" e "Fixação".',
      },
    ],
  },

  'estatuto-servidores-maranhao-6107': {
    secoesExtras: [
      {
        titulo: '4. Estrutura e Aplicação Subsidiária da Lei Estadual nº 6.107/1994 (MA)',
        conteudo:
          'A Lei Estadual nº 6.107/1994 é o Estatuto dos Servidores Públicos Civis do Estado do Maranhão, aplicável de forma geral aos servidores estaduais maranhenses e de modo subsidiário aos policiais civis (PCMA — Lei 8.508/2006) e policiais penais estaduais (no que não colidir com seus estatutos específicos). Assim como os regimes estatutários modernos, proíbe prestação de serviços gratuitos salvo previstos em lei, adota o concurso público como porta de entrada para cargos efetivos, fixa o estágio probatório de 3 anos (adequado à EC 19/1998) e regula direitos, vantagens, licenças e o regime disciplinar (advertência, suspensão, demissão, cassação de aposentadoria e destituição de cargo em comissão).',
        pontosChave: [
          'Lei 6.107/1994 = MARANHÃO (nunca confundir com a Lei 1.818/2007 do Tocantins!).',
          'Prazo clássico de posse: 30 dias da publicação do ato (prorrogável conforme lei estadual).',
          'Responsabilidade tríplice e independente: civil, penal e administrativa.',
        ],
      },
      {
        titulo: '5. Independência das Instâncias e Hipóteses de Comunicação Obrigatória',
        conteudo:
          'As sanções civis, penais e administrativas são independentes entre si e podem cumular-se (art. correlato do estatuto estadual). Contudo, a responsabilidade administrativa do servidor será afastada no caso de absolvição criminal que negue a EXISTÊNCIA DO FATO ou a sua AUTORIA (mnemônico NE-F-A). Absolvição penal por falta de provas (art. 386, VII, CPP) ou por atipicidade penal NÃO impede punição administrativa pelo mesmo fato (ex.: resíduo administrativo de falta funcional). A responsabilidade civil perante terceiros segue a teoria do risco administrativo (art. 37, §6º, CF/88): Estado responde objetivamente e exerce ação de regresso contra o servidor somente em caso de dolo ou culpa.',
        pontosChave: [
          'Absolvição criminal só trava o PAD se negar o FATO ou a AUTORIA (nunca por falta de provas!).',
          'Ação de regresso contra o servidor: responsabilidade subjetiva (exige dolo ou culpa).',
          'Demissão por improbidade ou crime contra a Administração implica indisponibilidade dos bens e ressarcimento ao erário.',
        ],
      },
    ],
    pegadinhasExtras: [
      {
        certo: 'A absolvição penal por insuficiência de provas não impede a aplicação de sanção disciplinar administrativa pelo mesmo fato.',
        pegadinha: 'Afirmar que qualquer sentença penal absolutória vincula a esfera administrativa e anula automaticamente o PAD.',
      },
      {
        certo: 'A Lei 6.107/1994 é o Estatuto dos Servidores Civis do Maranhão, aplicando-se subsidiariamente à Polícia Civil do MA (Lei 8.508/2006).',
        pegadinha: 'Tratar a Lei 8.112/1990 (servidores federais) como o estatuto aplicável diretamente aos servidores civis estaduais do Maranhão.',
      },
    ],
  },

  'pcma-regime-disciplinar-pad-8508': {
    secoesExtras: [
      {
        titulo: '4. Transgressões Disciplinares Policiais e Competências Sancionatórias',
        conteudo:
          'Na PCMA (Lei 8.508/2006), as transgressões disciplinares classificam-se em graus de gravidade (leves, médias e graves), refletindo o rigor exigido pela função policial (sigilo investigativo, proteção de prova, urbanidade com o público e vedação a abuso ou uso indevido de arma/distintivo). A apuração é conduzida no âmbito da Corregedoria de Polícia Civil mediante sindicância (infrações de menor potencial) ou PAD (obrigatório para demissão, cassação de aposentadoria/disponibilidade, destituição de cargo em comissão ou suspensão mais longa). As garantias do devido processo legal (contraditório, ampla defesa, motivação e vedação a prova ilícita) aplicam-se integralmente em ambas as fases.',
        pontosChave: [
          'Corregedoria de Polícia Civil: órgão encarregado do controle interno disciplinar da PCMA.',
          'Sigilo do inquérito policial (art. 20 CPP): vazar diligências a investigados é falta grave e pode configurar crime (violação de sigilo funcional / abuso).',
          'Termo inicial da prescrição disciplinar (Súmula 635 STJ): data em que o fato se tornou CONHECIDO pela autoridade competente.',
        ],
      },
      {
        titulo: '5. Prescrição Administrativa, Interrupção e Súmulas do STJ',
        conteudo:
          'Tema clássico de banca em estatutos policiais: diferentemente da prescrição penal (que corre da consumação do crime), a prescrição disciplinar administrativa começa a correr da data em que o fato se tornou CONHECIDO pela Administração (Súmula 635 STJ). A abertura de sindicância punitiva ou a instauração de PAD interrompe a prescrição até a decisão final proferida por autoridade competente; porém, se o prazo de conclusão do PAD somado ao prazo legal se esgotar sem julgamento, a prescrição volta a correr por inteiro (STF/STJ). Atenção: quando a falta disciplinar também configurar crime, aplicam-se os prazos prescricionais previstos na lei penal (em concreto após sentença ou em abstrato antes dela — jurisprudência STJ).',
        pontosChave: [
          'Súmula 635 STJ: prazo prescricional disciplinar conta da CIÊNCIA do fato pela autoridade.',
          'Súmula 591 STJ: é permitida prova emprestada do processo penal no PAD, desde que com autorização judicial e contraditório.',
          'Falta disciplinar que também é crime: usa o prazo prescricional da lei penal.',
        ],
      },
    ],
    pegadinhasExtras: [
      {
        certo: 'É lícita a utilização de prova emprestada no PAD, desde que autorizada pelo juízo competente e respeitados o contraditório e a ampla defesa (Súmula 591 STJ).',
        pegadinha: 'Dizer que interceptações telefônicas autorizadas judicialmente na esfera penal jamais podem ser compartilhadas em PAD.',
      },
      {
        certo: 'Segundo a Súmula 635 do STJ, o prazo prescricional da pretensão punitiva disciplinar começa a fluir na data em que o fato se tornou conhecido pela Administração.',
        pegadinha: 'Fixar o termo inicial da prescrição disciplinar na data da prática secreta do ilícito funcional.',
      },
    ],
  },

  // === EXECUÇÃO PENAL — LEP 7.210/1984 E REFORMAS (7) ===
  'lep-orgaos-classificacao-assistencias': {
    secoesExtras: [
      {
        titulo: '4. Classificação (Art. 5º–9º-A) e Exame de DNA Obrigatório',
        conteudo:
          'Os condenados serão classificados segundo os antecedentes e a personalidade, para orientar a individualização da execução penal, mediante Comissão Técnica de Classificação (CTC), que no regime fechado é presidida pelo diretor e composta, no mínimo, por dois chefes de serviço, um psiquiatra, um psicólogo e um assistente social. Quanto ao perfil genético (art. 9º-A, alterado pelo Pacote Anticrime), os condenados por crime doloso praticado com violência grave contra a pessoa, bem como por crime contra a vida, contra a liberdade sexual ou por crime sexual contra vulnerável, serão submetidos OBRIGATORIAMENTE à identificação do perfil genético (banco estadual/nacional de perfis genéticos), mediante técnica adequada e indolor. A recusa constitui falta grave (art. 9º-A, §8º).',
        pontosChave: [
          'CTC: composta por diretor (presidente), 2 chefes de serviço, 1 psiquiatra, 1 psicólogo e 1 assistente social.',
          'Recusa injustificada à coleta obrigatória de DNA (art. 9º-A, §8º) = falta grave.',
          'Exame criminológico (Lei 14.843/2024): voltou a ser exigido para progressão de regime (observar discussão/veto derrubado e Súmula Vinculante 26).',
        ],
      },
      {
        titulo: '5. As Seis Assistências (Art. 11 LEP) e Presos Provisórios',
        conteudo:
          'O art. 11 da LEP assegura seis espécies de assistência ao preso e ao internado — mnemônico M-S-J-E-S-R: Material (alimentação, vestuário e instalações higiênicas), à Saúde (médica, farmacêutica e odontológica, preventiva e curativa), Jurídica (gratuita pela Defensoria Pública), Educacional (instrução escolar obrigatória até o ensino fundamental e formação profissional), Social e Religiosa (facultativa, vedada imposição). A assistência ao egresso (art. 26) dura pelo período de 1 ano a contar da saída do estabelecimento (prorrogável por mais 1 ano se comprovado empenho em obter emprego) e para o liberado condicional durante todo o período de prova. Preso provisório tem direito a todas as assistências compatíveis e a ficar separado do preso condenado.',
        pontosChave: [
          '6 assistências (M-S-J-E-S-R): Material, Saúde, Jurídica, Educacional, Social e Religiosa.',
          'Ensino fundamental: obrigatório na prisão. Ensino médio: implantação progressiva.',
          'Egresso: liberado definitivo por 1 ano (prorrogável 1x) + liberado condicional durante o período de prova.',
        ],
      },
    ],
    pegadinhasExtras: [
      {
        certo: 'A recusa do condenado à identificação obrigatória do perfil genético nas hipóteses do art. 9º-A da LEP constitui falta grave.',
        pegadinha: 'Dizer que a coleta de DNA prevista no art. 9º-A é sempre facultativa em nome da proibição absoluta à autoincriminação.',
      },
      {
        certo: 'A assistência ao egresso abrange o liberado definitivo pelo prazo de 1 ano a contar da saída, prorrogável uma única vez por igual período.',
        pegadinha: 'Afirmar que a assistência ao egresso cessa no exato dia do alvará de soltura ou dura vitaliciamente.',
      },
    ],
  },

  'lep-faltas-sancoes-rdd': {
    secoesExtras: [
      {
        titulo: '4. Regime Disciplinar Diferenciado (RDD — Art. 52 LEP pós-Pacote Anticrime)',
        conteudo:
          'O Pacote Anticrime (Lei 13.964/2019) endureceu substancialmente o RDD (art. 52 da LEP): duração máxima elevada de 360 dias para até 2 ANOS, sem prejuízo de repetição da sanção por nova falta grave da mesma espécie; cela individual; visitas quinzenais de 2 pessoas por vez (sem contar crianças) em instalações que impeçam contato físico e passagem de objetos, por 2 horas; saída da cela por 2 horas diárias para banho de sol (em grupos de até 4 presos, desde que não haja contato com presos do mesmo grupo criminoso); fiscalização do conteúdo da correspondência; entrevistas monitoradas (salvo com advogado, exceto mediante autorização judicial); audiências judiciais preferencialmente por videoconferência.',
        pontosChave: [
          'Prazo máximo atual do RDD: até 2 ANOS (antes eram 360 dias!).',
          'Visitas no RDD: quinzenais, 2 pessoas (excluindo crianças), 2 horas, sem contato físico.',
          'Aplicável tanto ao preso condenado quanto ao PROVISÓRIO (nacional ou estrangeiro).',
        ],
      },
      {
        titulo: '5. Faltas Graves (Art. 50) e Princípio da Reserva Legal Disciplinar',
        conteudo:
          'As faltas graves são taxativamente previstas em lei federal (art. 50 da LEP — vedado ao Estado ou diretor criar falta grave por portaria!). Exemplos principais: incitar ou participar de movimento para subverter a ordem; fugir; possuir instrumento capaz de ofender a integridade física de outrem; provocar acidente de trabalho; descumprir as condições do regime aberto; inobservar deveres de obediência/execução; ter em sua posse, utilizar ou fornecer aparelho telefônico, de rádio ou similar que permita comunicação (inclusive acessórios essenciais como chip/carregador, conforme STJ!); recusar submissão à identificação de perfil genético. A tentativa pune-se com a sanção correspondente à falta consumada (art. 49, parágrafo único).',
        pontosChave: [
          'Apenas lei FEDERAL define falta grave (faltas leves e médias são fixadas por legislação local).',
          'Tentativa de falta disciplinar = mesma sanção da falta consumada.',
          'Súmula 533 STJ: reconhecimento de falta grave exige PAD com defesa técnica (advogado/defensor).',
        ],
      },
    ],
    pegadinhasExtras: [
      {
        certo: 'A tentativa de fuga ou outra falta disciplinar pune-se com a sanção correspondente à falta consumada (art. 49, parágrafo único, LEP).',
        pegadinha: 'Aplicar a redução de 1/3 a 2/3 da tentativa do Código Penal às sanções disciplinares da LEP.',
      },
      {
        certo: 'O RDD (art. 52 da LEP) tem duração máxima de até 2 anos e exige decisão judicial fundamentada, ouvido previamente o MP e a defesa.',
        pegadinha: 'Dizer que o diretor do presídio pode decretar RDD unilateralmente por até 360 dias sem apreciação judicial.',
      },
    ],
  },

  'lep-progressao-remicao-saida': {
    secoesExtras: [
      {
        titulo: '4. Percentuais de Progressão (Art. 112 LEP) e Lei 14.843/2024',
        conteudo:
          'Com o Pacote Anticrime (Lei 13.964/2019), o antigo critério de 1/6, 2/5 e 3/5 foi substituído por 8 percentuais progressivos no art. 112 da LEP: 16% (primário, sem violência/grave ameaça); 20% (reincidente, sem violência); 25% (primário, com violência/grave ameaça); 30% (reincidente, com violência); 40% (primário, hediondo/equiparado); 50% (primário hediondo com morte — VEDADO livramento condicional; ou comando de ORCRIM estruturada para hediondo; ou constituição de milícia privada); 60% (reincidente em hediondo); 70% (reincidente em hediondo com morte — VEDADO livramento condicional). Além disso, a Lei 14.843/2024 (derrubada de veto presidencial) passou a exigir EXAME CRIMINOLÓGICO para a progressão de regime, além de extinguir a saída temporária para visitar família / convívio social, mantendo-a apenas para estudo (ensino médio, profissionalizante ou superior).',
        pontosChave: [
          'Progressão após Lei 14.994/2024 (Pacote Antifeminicídio): feminicídio passou a exigir 55% para progressão (primário)!',
          'Saída temporária (Lei 14.843/2024): MANTIDA apenas para frequência a curso supletivo profissionalizante/médio/superior (vedada para visita familiar!).',
          'SV 56 STF: falta de vaga em estabelecimento adequado não autoriza manutenção do preso em regime mais gravoso.',
        ],
      },
      {
        titulo: '5. Remição da Pena (Trabalho, Estudo e Leitura — Res. CNJ 391/2021)',
        conteudo:
          'A remição abate dias de pena pelo trabalho (1 dia de pena a cada 3 dias trabalhados — regimes fechado e semiaberto) ou pelo estudo (1 dia de pena a cada 12 horas de frequência escolar divididas em, no mínimo, 3 dias — permitido nos regimes fechado, semiaberto e aberto, inclusive EAD e livramento condicional). As duas modalidades podem ser CUMULADAS se compatíveis as horas diárias! A conclusão de cada nível (fundamental, médio ou superior) confere acréscimo de 1/3 no tempo remido por estudo. Em caso de falta grave, o juiz PODE revogar até 1/3 do tempo remido (art. 127 LEP — NÃO é perda total!). A Súmula 562 do STJ garante remição pelo trabalho mesmo que a jornada seja inferior a 6 horas? Não — a regra legal é de 6 a 8 horas/dia (exceção para acidente ou impossibilidade laboral alheia ao preso).',
        pontosChave: [
          'Trabalho: 3 dias → 1 dia remido (fechado e semiaberto). Estudo: 12h em ≥3 dias → 1 dia remido (todos os regimes).',
          'Falta grave: perda de ATÉ 1/3 dos dias remidos (nunca 100% — art. 127 LEP).',
          'Acréscimo de 1/3 sobre horas de estudo ao concluir ensino fundamental, médio ou superior.',
        ],
      },
    ],
    pegadinhasExtras: [
      {
        certo: 'A prática de falta grave pode acarretar revogação de até 1/3 (um terço) do tempo remido, reiniciando a contagem a partir da infração (art. 127 LEP).',
        pegadinha: 'Afirmar que a falta grave provoca a perda automática e integral (100%) de todos os dias remidos.',
      },
      {
        certo: 'A Lei 14.843/2024 vedou a saída temporária para visita à família, preservando-a apenas para frequência a cursos (supletivo profissionalizante, médio ou superior).',
        pegadinha: 'Dizer que a Lei 14.843/2024 extinguiu 100% das hipóteses de saída temporária, inclusive para estudo, ou que permitiu saída em regime fechado.',
      },
    ],
    jurisprudenciaExtra: [
      'STJ, Súmula 535: a prática de falta grave não interrompe o prazo para fim de comutação de pena ou indulto.',
      'STJ, Súmula 441: a falta grave não interrompe o prazo para obtenção de livramento condicional.',
    ],
  },

  'policia-penal-ma-federal-mandela': {
    secoesExtras: [
      {
        titulo: '4. EC nº 104/2019 e Regime Constitucional das Polícias Penais',
        conteudo:
          'A Emenda Constitucional nº 104/2019 acrescentou o inciso VI ao caput e o §5º-A ao art. 144 da CF/88, criando as Polícias Penais federal, estaduais e distrital, vinculadas ao órgão administrador do sistema penal da respectiva unidade federativa. Cabe a elas exclusivamente a segurança dos estabelecimentos penais (além de escoltas e custódia definidas em lei). O preenchimento dos quadros dá-se exclusivamente por concurso público ou pela transformação dos cargos isolados/carreiras dos atuais agentes penitenciários equivalentes — sendo inconstitucional a absorção de cargos meramente administrativos ou terceirizados. As polícias penais são órgãos de segurança pública de natureza civil, com direito à aposentadoria especial (EC 103/2019) e porte de arma institucional.',
        pontosChave: [
          'EC 104/2019: incluiu a Polícia Penal no art. 144, VI, CF/88 (§5º-A).',
          'Vinculação: órgão administrador do sistema penal (ex.: SEAP no Maranhão, SENAPPEN na União).',
          'Ingresso: concurso público OU transformação dos cargos equivalentes de agentes penitenciários.',
        ],
      },
      {
        titulo: '5. Regras de Mandela (ONU, 2015) e Princípio da Dignidade no Cárcere',
        conteudo:
          'As Regras Mínimas das Nações Unidas para o Tratamento de Reclusos (Regras de Mandela, revisão de 2015) são diretrizes internacionais de soft law amplamente adotadas pelo STF e CNJ na leitura constitucional da execução penal. Entre seus comandos essenciais: proibição absoluta de tortura, castigos corporais, colocação em cela escura e sanções cruéis/degradantes; limitação do confinamento solitário prolongado (definido como superior a 15 dias consecutivos — proibido!); vedação a algemas ou correntes como forma de punição; separação entre presos provisórios e condenados, bem como entre homens e mulheres e adultos e jovens; garantia de acesso a advogado, água potável, luz natural e assistência médica equivalente à da comunidade externa.',
        pontosChave: [
          'Confinamento solitário prolongado (>15 dias consecutivos): expressamente proibido pelas Regras de Mandela.',
          'Proibição de uso de algemas como castigo disciplinar (STF SV 11 segue lógica convergente).',
          'Equivalência médica: saúde prisional deve seguir padrão equivalente ao oferecido fora do cárcere.',
        ],
      },
    ],
    pegadinhasExtras: [
      {
        certo: 'As Polícias Penais vinculam-se ao órgão administrador do sistema penal do ente federado e atuam na segurança dos estabelecimentos penais.',
        pegadinha: 'Subordinar a Polícia Penal estadual à Polícia Civil ou atribuir-lhe investigação criminal de delitos externos.',
      },
      {
        certo: 'As Regras de Mandela classificam o confinamento solitário superior a 15 dias consecutivos como prolongado e vedam sua aplicação.',
        pegadinha: 'Dizer que as Regras de Mandela possuem status de emenda constitucional e autorizam isolamento solitário de até 60 dias como pena.',
      },
    ],
  },

  'lep-assistencias-trabalho-remicao': {
    secoesExtras: [
      {
        titulo: '4. Trabalho do Preso (Arts. 28–37 LEP): Natureza, Remuneração e CLT',
        conteudo:
          'O trabalho do condenado é dever social e condição de dignidade humana, com finalidade educativa e produtiva. NÃO está sujeito ao regime da Consolidação das Leis do Trabalho (CLT — art. 28, §2º): não há 13º salário, FGTS nem férias celetistas. Sua remuneração (pecúlio) não pode ser inferior a 3/4 (três quartos) do salário mínimo, destinada à indenização dos danos do crime, assistência à família, pequenas despesas pessoais, ressarcimento ao Estado e depósito em caderneta de poupança (pecúlio) entregue ao término da pena. Para o preso provisório, o trabalho NÃO é obrigatório e só pode ser executado no interior do estabelecimento (art. 31, parágrafo único). Para o condenado, o trabalho é obrigatório na medida de suas aptidões e capacidade.',
        pontosChave: [
          'Remuneração mínima do preso trabalhador: 3/4 do salário mínimo (NÃO é 1 salário inteiro!).',
          'Preso provisório: trabalho facultativo e somente interno.',
          'Trabalho externo no regime fechado (art. 36): admitido em serviço ou obras públicas, com vigilância e limite máximo de 10% do total de empregados da obra.',
        ],
      },
      {
        titulo: '5. Súmula 562 STJ e Impossibilidade de Remição Ficta Sem Fundamento',
        conteudo:
          'A remição pelo trabalho ou estudo busca incentivar a ressocialização efetiva. O trabalho externo no regime fechado (art. 36–37) exige cumprimento mínimo de 1/6 da pena, aptidão, disciplina e responsabilidade. O preso do regime aberto NÃO remi pena pelo trabalho (pois o trabalho é pressuposto do próprio regime aberto!), mas PODE remir pena pelo estudo (art. 126, §6º). Já a jurisprudência do STJ reconhece que o preso impossibilitado de prosseguir trabalhando ou estudando por acidente continuará a beneficiar-se da remição (art. 126, §4º). Não há direito automático à chamada "remição ficta" pelo simples fato de o Estado não oferecer vaga de trabalho — embora se reconheça o direito à remição por leitura conforme Res. CNJ 391/2021.',
        pontosChave: [
          'Regime aberto: remição pelo ESTUDO = SIM; remição pelo TRABALHO = NÃO.',
          'Acidente durante trabalho/estudo: mantém direito à remição (art. 126, §4º).',
          'Trabalho para entidade privada no regime fechado (art. 36): exige consentimento expresso do preso.',
        ],
      },
    ],
    pegadinhasExtras: [
      {
        certo: 'A remuneração do trabalho do preso não pode ser inferior a 3/4 do salário mínimo e não se submete ao regime da CLT.',
        pegadinha: 'Afirmar que o preso trabalhador tem direito a piso de 1 salário mínimo integral, FGTS e 13º salário.',
      },
      {
        certo: 'O condenado em regime aberto pode obter remição pelo estudo, mas não pelo trabalho.',
        pegadinha: 'Dizer que o regime aberto veda qualquer forma de remição ou autoriza remição pelo trabalho externo comum.',
      },
    ],
  },

  'lep-faltas-graves-rdd-sancoes': {
    secoesExtras: [
      {
        titulo: '4. Sanções Disciplinares (Art. 53) e Poder Diretivo vs. Reserva de Jurisdição',
        conteudo:
          'As sanções disciplinares aplicáveis na execução penal (art. 53) são: (I) advertência verbal; (II) repreensão; (III) suspensão ou restrição de direitos; (IV) isolamento na própria cela ou em local adequado (máximo de 30 dias!); (V) inclusão no RDD (até 2 anos). As quatro primeiras são aplicadas por ato motivado do diretor do estabelecimento; a inclusão no RDD (inciso V) depende OBRIGATORIAMENTE de decisão judicial fundamentada (art. 54, §2º). É proibida sanção coletiva e proibida aplicação de sanção que coloque em perigo a integridade física ou moral do condenado (art. 45). O isolamento preventivo antes da decisão disciplinar é limitado a até 10 dias (computado no período final se aplicado).',
        pontosChave: [
          'Diretor aplica: advertência, repreensão, restrição de direitos e isolamento de até 30 dias.',
          'Juiz aplica: exclusivamente o RDD (inclusão depende de reserva de jurisdição).',
          'Isolamento preventivo (art. 60): até 10 dias, com desconto no tempo de sanção aplicada.',
        ],
      },
      {
        titulo: '5. Consequências Jurídicas da Falta Grave na Jurisprudência (STJ/STF)',
        conteudo:
          'Memorize o quadro de efeitos da falta grave reconhecida judicialmente: (1) Regressão de regime prisional (inclusive regressão per saltum, ex.: do aberto direto ao fechado — admitida pelo STJ!); (2) Interrupção do prazo para progressão de regime (Súmula 534 STJ — reinicia a partir da falta sobre a pena remanescente); (3) Revogação de até 1/3 dos dias remidos (art. 127); (4) Revogação de saída temporária (art. 125). E o que a falta grave NÃO interrompe? NÃO interrompe o prazo para livramento condicional (Súmula 441 STJ) e NÃO interrompe o prazo para indulto ou comutação de pena (Súmula 535 STJ)!',
        pontosChave: [
          'Interrompe: progressão de regime (Súmula 534 STJ).',
          'NÃO interrompe: livramento condicional (Súmula 441) nem indulto/comutação (Súmula 535).',
          'Regressão per saltum: ADMITIDA na execução penal (diferente da progressão per saltum, que é VEDADA — Súmula 491 STJ!).',
        ],
      },
    ],
    pegadinhasExtras: [
      {
        certo: 'A falta grave interrompe o prazo para progressão de regime (Súmula 534 STJ), mas não interrompe o prazo para livramento condicional (Súmula 441 STJ).',
        pegadinha: 'Dizer que a falta grave zera simultaneamente a contagem do livramento condicional, do indulto e da progressão.',
      },
      {
        certo: 'Na execução penal, admite-se regressão per saltum, mas é inadmissível a progressão per saltum (Súmula 491 STJ).',
        pegadinha: 'Permitir que o preso passe diretamente do regime fechado para o aberto quando houver bom comportamento.',
      },
    ],
  },

  'lep-orgaos-execucao-incidentes': {
    secoesExtras: [
      {
        titulo: '4. Os Nove Órgãos da Execução Penal (Art. 61 LEP) e Juízo Competente',
        conteudo:
          'São órgãos da execução penal (art. 61): (1) Conselho Nacional de Política Criminal e Penitenciária (CNPCP); (2) Juízo da Execução; (3) Ministério Público; (4) Conselho Penitenciário; (5) Departamentos Penitenciários (SENAPPEN/estadual); (6) Patronato; (7) Conselho da Comunidade; (8) Defensoria Pública (incluída pela Lei 12.313/2010); e (9) Polícias Penais (incluídas pela Lei 14.843/2024? Atenção: conferir literalidade do art. 61 — os 8 clássicos são CNPCP, Juízo, MP, Conselho Penitenciário, Departamentos, Patronato, Conselho da Comunidade e Defensoria Pública). A competência do juiz da execução aplica-se tanto ao preso definitivo quanto ao preso provisório no que couber (Súmula 716 STF: admite-se progressão antes do trânsito em julgado da sentença condenatória!).',
        pontosChave: [
          'Súmula 716 STF: admite-se progressão de regime na execução provisória (mesmo com recurso da defesa).',
          'Súmula 717 STF: não impede progressão o fato de o réu se encontrar em prisão especial.',
          'Recurso típico na execução penal: AGRAVO EM EXECUÇÃO (art. 197 LEP — prazo de 5 dias, Súmula 700 STF, sem efeito suspensivo como regra).',
        ],
      },
      {
        titulo: '5. Incidentes da Execução: Conversões, Excesso/Desvio, Anistia e Indulto',
        conteudo:
          'Os incidentes da execução penal abrangem: (a) Conversões — restritiva de direitos em privativa de liberdade (descumprimento injustificado) ou privativa em medida de segurança (doença mental superveniente); (b) Excesso ou desvio de execução — quando algum ato ultrapassar os limites fixados na sentença ou em lei (legitimados: MP, Conselho Penitenciário, sentenciado ou qualquer dos demais órgãos da execução); (c) Anistia (concedida por lei federal do Congresso Nacional, apaga efeitos penais principais e secundários, mantendo civis), Graça (individual, decreto presidencial) e Indulto (coletivo, decreto presidencial — não apaga a reincidência nem efeitos secundários!).',
        pontosChave: [
          'Agravo em Execução (art. 197): prazo de 5 DIAS (Súmula 700 STF) — segue rito do RESE.',
          'Anistia = lei do Congresso (extingue reincidência). Indulto/Graça = decreto do Presidente (mantém reincidência!).',
          'Conversão de PRD em pena privativa de liberdade: exige oitiva prévia do condenado (salvo se foragido).',
        ],
      },
    ],
    pegadinhasExtras: [
      {
        certo: 'O prazo para interposição do agravo em execução é de 5 dias (Súmula 700 STF), não possuindo efeito suspensivo como regra.',
        pegadinha: 'Indicar prazo de 15 dias (do CPC) ou de 10 dias para o agravo em execução penal.',
      },
      {
        certo: 'Diferentemente da anistia (que apaga a reincidência), o indulto presidencial extingue a punibilidade mas preserva os efeitos secundários penais da condenação.',
        pegadinha: 'Afirmar que o indulto coletivo presidencial torna o beneficiário novamente réu primário.',
      },
    ],
  },

  // === DIREITO MILITAR — PMMA (LEI 6.513/95), CPM E CPPM (7) ===
  'estatuto-pmma-6513': {
    secoesExtras: [
      {
        titulo: '4. Hierarquia, Disciplina, Círculos e Precedência na PMMA (Lei 6.513/1995)',
        conteudo:
          'O Estatuto dos Policiais Militares do Estado do Maranhão (Lei Estadual nº 6.513/1995 — exclusiva da PMMA!) estrutura a corporação sobre dois pilares constitucionais (art. 42 c/c art. 142, CF/88): hierarquia (ordenação da autoridade em níveis diferentes dentro da estrutura militar — postos para oficiais, graduações para praças) e disciplina (rigorosa observância e acatamento integral das leis, regulamentos e ordens legais). Os círculos hierárquicos reúnem oficiais superiores (Cel, Ten-Cel, Maj), intermediários (Cap), subalternos (1º Ten, 2º Ten), praças especiais (Aspirante-a-Oficial e Aluno-Oficial/Cadete) e demais praças (Subtenente, 1º/2º/3º Sgt, Cabo e Soldado). Situações funcionais dividem-se em ativa e inatividade (reserva remunerada e reforma).',
        pontosChave: [
          'Posto = grau hierárquico de OFICIAL (conferido por ato do Governador).',
          'Graduação = grau hierárquico de PRAÇA (conferida pelo Comandante-Geral).',
          'CF/88 art. 142, §3º, IV: militares estaduais são proibidos de sindicalização e greve (também vedada filiação partidária enquanto em serviço ativo!).',
        ],
      },
      {
        titulo: '5. Direitos, Estabilidade de Praças, Reserva vs. Reforma e Perda da Graduação',
        conteudo:
          'Na carreira militar estadual, a praça (diferente do servidor civil comum que adquire estabilidade em 3 anos!) adquire estabilidade com 10 anos ou mais de tempo de efetivo serviço (atenção: regra do estatuto militar clássico — conferir redação específica da Lei 6.513/1995). Na inatividade, a reserva remunerada permite eventual convocação em situações de emergência/mobilização, ao passo que a reforma desvincula definitivamente o militar do serviço ativo (por idade-limite, incapacidade definitiva ou decisão judicial). O policial militar estadual condenado em Justiça Comum ou Militar a pena privativa de liberdade superior a 2 anos é julgado pelo Tribunal de Justiça Militar (onde houver) ou pelo TJMA (no Maranhão, não há TJM!) quanto à perda do posto e da patente (oficiais) ou graduação (praças — art. 125, §4º, CF/88).',
        pontosChave: [
          'No Maranhão NÃO há Tribunal de Justiça Militar (exige efetivo >20 mil policiais/bombeiros militares): 2ª instância militar é o TJMA.',
          'Reserva remunerada ≠ reforma (reserva ainda é passível de reversão/convocação; reforma é definitiva).',
          'SV 36 / art. 125, §4º CF/88: perda da graduação de praça decidida pelo Tribunal competente (não automaticamente pelo juiz de 1º grau).',
        ],
      },
    ],
    pegadinhasExtras: [
      {
        certo: 'Posto é o grau hierárquico dos oficiais (ato do Governador); graduação é o grau hierárquico das praças (ato do Comandante-Geral).',
        pegadinha: 'Inverter os conceitos chamando Soldado/Cabo de "posto" e Coronel/Capitão de "graduação".',
      },
      {
        certo: 'Ao militar estadual em serviço ativo são proibidas sindicalização, greve e filiação a partidos políticos (art. 42 c/c art. 142, §3º, IV e V, CF/88).',
        pegadinha: 'Dizer que o policial militar estadual tem direito a greve pacífica mantendo efetivo mínimo de 30%.',
      },
    ],
  },

  'cpm-crime-militar-art9': {
    secoesExtras: [
      {
        titulo: '4. Reforma da Lei 13.491/2017 e Ampliação dos Crimes Militares por Extensão',
        conteudo:
          'A Lei nº 13.491/2017 promoveu uma das maiores reformas do Código Penal Militar (Decreto-Lei nº 1.001/1969): passou a considerar crimes militares (art. 9º, II) NÃO apenas os previstos no CPM, mas também os previstos na legislação penal comum e especial (ex.: abuso de autoridade, drogas, tortura, estatuto do desarmamento) quando praticados nas hipóteses do art. 9º, II (ex.: militar em serviço ou atuando em razão da função). Entretanto, para a Justiça Militar ESTADUAL (como no Maranhão), essa ampliação tem limites constitucionais essenciais: (a) a Justiça Militar estadual NÃO julga civis (art. 125, §4º, CF/88 — apenas a Justiça Militar da União julga civis!); (b) crimes dolosos contra a vida praticados por policial militar contra CIVIL são julgados pelo Tribunal do Júri (art. 125, §4º, CF/88 — regra geral nos estados!).',
        pontosChave: [
          'Justiça Militar ESTADUAL (MA): só julga militares estaduais — NUNCA julga civis (Súmula 53 STJ).',
          'Crime doloso contra a vida de civil por PM: Tribunal do Júri (não JM estadual!).',
          'Súmula 172 STJ: compete à Justiça Comum julgar militar por crime de abuso de autoridade? ATENÇÃO: superada após Lei 13.491/2017 — agora pode ser crime militar se em serviço/função (art. 9º, II)!',
        ],
      },
      {
        titulo: '5. Crime Propriamente Militar vs. Impropriamente Militar (Critério Clássico)',
        conteudo:
          'Crime PROPRIAMENTE militar (teoria clássica) é aquele previsto apenas no CPM e que só pode ser praticado por militar (ex.: deserção, recusa de obediência, dormir em serviço, violência contra superior). Crime IMPROPRIAMENTE militar é aquele previsto tanto no CPM quanto na legislação penal comum (ou só na comum após 2017) e que pode ser cometido por militar ou civil (ex.: furto, homicídio, peculato, concussão), tornando-se militar pela conexão prevista no art. 9º. Consequência prática constitucional: na prisão sem flagrante, a transgressão militar ou crime propriamente militar dispensa ordem judicial prévia (art. 5º, LXI, CF/88). Além disso, no CPM não se aplica o benefício da insignificância? Em regra o STF/STJ aplicam restritivamente nos crimes contra a hierarquia e drogas em quartel, mas admitem em casos residuais patrimoniais sem afetação da disciplina.',
        pontosChave: [
          'Exceção constitucional do art. 5º, LXI: transgressão militar e crime PROPRIAMENTE militar dispensam mandado judicial para prisão.',
          'Crime de deserção (art. 187 CPM): ausência injustificada por mais de 8 DIAS (prazo fatal em prova!).',
          'Concurso de agentes militar + civil em crime estadual: desmembração obrigatória (militar na JM estadual; civil na Justiça Comum).',
        ],
      },
    ],
    pegadinhasExtras: [
      {
        certo: 'A Justiça Militar estadual jamais tem competência para processar e julgar civis, ainda que em coautoria com policial militar.',
        pegadinha: 'Aplicar a regra da Justiça Militar da União (que julga civis) à Justiça Militar estadual do Maranhão.',
      },
      {
        certo: 'O crime de deserção (art. 187 CPM) consuma-se após mais de 8 dias de ausência sem licença.',
        pegadinha: 'Dizer que a deserção exige 30 dias consecutivos de ausência (confundindo com abandono de cargo civil!).',
      },
    ],
  },

  'cpm-crimes-especie': {
    secoesExtras: [
      {
        titulo: '4. Crimes Contra a Autoridade ou Disciplina Militar (Arts. 149–182 CPM)',
        conteudo:
          'Este é o bloco mais cobrado em provas de PMMA: (i) Motim (art. 149): reunião de militares armados ou desarmados recusando obediência, agindo contra ordem ou ocupando quartel. Se estiverem ARMADOS, denomina-se REVOLTA (art. 149, parágrafo único — qualificadora!). (ii) Conspiração (art. 152): concertarem-se militares para a prática do crime do art. 149 (pune-se o ajuste prévio como crime autônomo — exceção à impunibilidade da preparação!). (iii) Desrespeito a superior (art. 160): exige presença de outro militar (crime próprio, diante de testemunha fardada). (iv) Recusa de obediência (art. 163): recusar obedecer ordem de superior sobre assunto ou matéria de serviço.',
        pontosChave: [
          'Motim (desarmados) → com armas = REVOLTA (pena mais grave).',
          'Conspiração (art. 152): exceção legal — pune a simples concertação (ato preparatório) para motim/revolta.',
          'Desacato a superior (art. 298) x Desrespeito a superior (art. 160 — exige presença de outro militar!).',
        ],
      },
      {
        titulo: '5. Crimes Contra o Serviço Militar e Dever Militar + Peculato Militar',
        conteudo:
          'Diferencie três crimes muito próximos: (a) Abandono de posto (art. 195): abandonar sem ordem o posto/serviço que lhe cumpria — crime de perigo abstrato (basta sair do posto!); (b) Descumprimento de missão (art. 196): deixar de desempenhar a missão confiada (admite forma culposa!); (c) Dormir em serviço (art. 203): quando em serviço de sentinela, vigia, plantão, ronda, etc. (só na forma DOLOSA — não pune dormir por mal súbito!). No patrimônio/administração militar, memorize o Peculato-furto (art. 303, §2º) e o Peculato mediante erro de outrem (art. 304). Já na lesão corporal, a forma levíssima no CPM (art. 209, §6º) pode ser considerada infração disciplinar a critério do juiz/regulamento em hipóteses excepcionais.',
        pontosChave: [
          'Deserção: >8 dias sem licença. Abandono de posto: instantâneo (não exige prazo de 8 dias!).',
          'Embriaguez em serviço (art. 202): exige que o militar se encontre em serviço ou apresente-se embriagado para assumi-lo.',
          'Dormir em serviço (art. 203): somente doloso (sem previsão culposa no CPM).',
        ],
      },
    ],
    pegadinhasExtras: [
      {
        certo: 'Se os agentes do motim estiverem armados, o crime passa a classificar-se como revolta (art. 149, parágrafo único, do CPM).',
        pegadinha: 'Chamar de motim qualificado ou conspiração o levante armado de militares em quartel.',
      },
      {
        certo: 'O crime de deserção é imprescritível? NÃO — prescreve, com regra especial no art. 132 do CPM (extinta a punibilidade do deserto que atinge 45 anos — praça — ou 60 anos — oficial).',
        pegadinha: 'Classificar a deserção como crime imprescritível no ordenamento constitucional brasileiro.',
      },
    ],
  },

  'cppm-ipm-prisao-militar': {
    secoesExtras: [
      {
        titulo: '4. Inquérito Policial Militar (IPM — Arts. 9º–28 CPPM): Prazos e Autoridades',
        conteudo:
          'O Inquérito Policial Militar é a apuração sumária de fato que, nos termos legais, configure crime militar e de sua autoria. Atenção aos prazos (MUITO diferentes do CPP comum!): indiciado PRESO → 20 DIAS (improrrogáveis — art. 20 CPPM!); indiciado SOLTO → 40 DIAS (prorrogáveis por mais 20 dias pela autoridade militar superior, desde que não haja diligência de maior complexidade — art. 20, §1º). Note o contraste mortal com o CPP comum (10 dias preso / 30 dias solto!). O IPM também é sigiloso (mas o advogado tem acesso às peças já documentadas — SV 14 STF), inquisitivo e dispensável se já houver justa causa. O encarregado do IPM deve ter posto igual ou superior ao do indiciado (nunca inferior!).',
        pontosChave: [
          'Prazos do IPM (art. 20 CPPM): 20 dias PRESO | 40 + 20 dias SOLTO (não confundir com CPP comum!).',
          'Encarregado do IPM: oficial de posto superior (ou mais antigo, se mesmo posto) ao do investigado.',
          'Arquivamento do IPM: exclusivo da autoridade JUDICIÁRIA (vedado ao comandante arquivar — art. 24 CPPM).',
        ],
      },
      {
        titulo: '5. Prisão em Flagrante, Menagem e Audiência de Custódia Militar',
        conteudo:
          'A prisão em flagrante militar segue as hipóteses do art. 244 do CPPM (próprio, impróprio e presumido), mas o auto (APFD) deve ser encaminhado à autoridade judiciária militar em regra imediata, garantindo audiência de custódia em até 24 horas (STF/CNJ). A menagem (art. 263–269 CPPM) é instituto típico da Justiça Militar: trata-se de medida cautelar restritiva alternativa ao cárcere comum, cumprida em lugar não sujeito a clausura (residência, cidade ou recinto militar/quartel, conforme o crime e a condição do réu), aplicável aos crimes cuja pena máxima privativa de liberdade não exceda 4 ANOS. Durante a menagem em residência/cidade, não se computa o tempo na detração penal (art. 268 — atenção: apenas a menagem em recinto sujeito à administração militar? Rever letra literal do art. 268: "a menagem concedida em residência ou cidade não será levada em conta no cumprimento da pena"!).',
        pontosChave: [
          'Menagem (art. 263 CPPM): crimes com pena máxima ≤ 4 anos.',
          'Detração na menagem (art. 268): menagem em residência ou cidade NÃO desconta da pena final!',
          'Proibição de arquivamento direto pelo encarregado do IPM ou Comandante-Geral (exige manifestação judicial).',
        ],
      },
    ],
    pegadinhasExtras: [
      {
        certo: 'Os prazos de conclusão do IPM (art. 20 do CPPM) são de 20 dias com indiciado preso e 40 dias com indiciado solto (prorrogáveis por mais 20 dias).',
        pegadinha: 'Aplicar os prazos do CPP comum (10 dias preso / 30 dias solto) ao Inquérito Policial Militar.',
      },
      {
        certo: 'A menagem concedida em residência ou cidade não é levada em conta para fins de detração penal no cumprimento da pena (art. 268 CPPM).',
        pegadinha: 'Afirmar que todo dia cumprido em menagem domiciliar abate automaticamente um dia da condenação final.',
      },
    ],
  },

  'mil-crimes-autoridade-disciplina-servico': {
    secoesExtras: [
      {
        titulo: '4. Crimes de Violência Contra Superior (Art. 157) e Contra Inferior (Art. 175)',
        conteudo:
          'No CPM, a proteção da hierarquia é bilateral, mas com pesos distintos: praticar violência contra superior (art. 157) sujeita o militar a detenção de 3 meses a 2 anos — se o superior for o Comandante da unidade a que pertence o agente ou oficial general, a pena agrava-se (reclusão de 3 a 9 anos!). Se da violência resulta lesão corporal ou morte, somam-se as penas correspondentes. Por outro lado, praticar violência contra inferior (art. 175) também é crime militar (detenção de 3 meses a 1 ano), protegendo a dignidade do subordinado contra abuso físico. A provocação direta de superior ou a ofensa diante de tropa também se qualificam pelo risco à disciplina coletiva.',
        pontosChave: [
          'Violência contra superior Comandante/Oficial-General: reclusão de 3 a 9 anos (qualificadora severa!).',
          'Violência contra inferior (art. 175): protege subordinado (diferente de rigor excessivo, art. 174).',
          'Rigor excessivo (art. 174): exceder faculdade de punir o subordinado, fazendo-o com rigor não permitido ou ofendendo-o por palavra/ato.',
        ],
      },
      {
        titulo: '5. Insubordinação, Insubmissão e Deserção Especial',
        conteudo:
          'NUNCA confunda em prova três termos que parecem sinônimos: (a) Insubmissão (art. 183): crime praticado por CIVIL convocado/incorporado que deixa de se apresentar à incorporação no prazo legal (só existe na Justiça Militar da União — não ocorre na PM estadual!); (b) Insubordinação (art. 163–166): gênero de crimes de militar contra a autoridade (recusa de obediência, oposição à ordem de sentinela, reunião ilícita, publicação ou crítica indevida); (c) Deserção (art. 187): militar que se ausenta sem licença por mais de 8 dias. Memorize ainda que a crítica indevida (art. 166) pune o militar que publica/critica publicamente ato de superior ou assunto atinente à disciplina militar.',
        pontosChave: [
          'Insubmissão = falta de apresentação para INCORPORAÇÃO (civil convocado, só JMU).',
          'Insubordinação = gênero (recusa de obediência, oposição à sentinela, crítica indevida).',
          'Deserção = ausência > 8 dias (consuma-se no 9º dia completo, ou à zero hora do 9º dia conforme Súmula STM).',
        ],
      },
    ],
    pegadinhasExtras: [
      {
        certo: 'A insubmissão (art. 183 CPM) é crime próprio de convocado para incorporação (não se aplica aos policiais militares estaduais concursados).',
        pegadinha: 'Dizer que o soldado da PMMA que desobedece a ordem direta do sargento pratica o crime de insubmissão.',
      },
      {
        certo: 'O crime de rigor excessivo (art. 174 CPM) protege o subordinado contra abuso disciplinar praticado pelo superior.',
        pegadinha: 'Classificar a agressão verbal de subordinado contra capitão como crime de rigor excessivo.',
      },
    ],
  },

  'mil-ipm-prisao-menagem-cppm': {
    secoesExtras: [
      {
        titulo: '4. Detenção do Indiciado (Art. 18 CPPM) e Limites Constitucionais Pós-1988',
        conteudo:
          'O art. 18 do CPPM prevê a figura da detenção do indiciado durante o IPM por até 30 dias (prorrogável por mais 20 dias pelo comandante do distrito/região militar), mediante ordem da própria autoridade encarregada do inquérito. ATENÇÃO DE OURO EM PROVA: doutrina majoritária e STF/STM consideram que o art. 18 do CPPM NÃO foi recepcionado pela CF/88 no que tange a crimes impropriamente militares (art. 5º, LXI — exige flagrante ou ordem escrita e fundamentada de autoridade judiciária competente!), subsistindo controvérsia apenas quanto aos crimes propriamente militares e transgressões disciplinares militares expressamente ressalvados no art. 5º, LXI.',
        pontosChave: [
          'CF/88 art. 5º, LXI: prisão administrativa sem ordem judicial SÓ em flagrante, transgressão militar ou crime PROPRIAMENTE militar.',
          'Deserção: prisão do desertor independe de mandado judicial (crime propriamente militar).',
          'Comunicação da prisão ao juiz competente e à família/advogado: imediata (art. 5º, LXII).',
        ],
      },
      {
        titulo: '5. Requisito do Ofício de Prisão Cautelar Militar e Competência no IPM',
        conteudo:
          'O CPPM (art. 254–255) prevê prisão preventiva militar com requisitos análogos aos do CPP (prova do fato + indícios de autoria + garantia da ordem pública, conveniência da instrução, aplicação da lei penal militar OU exigência da manutenção das normas/princípios de hierarquia e disciplina militares — diferencial exclusivo da esfera militar!). Quanto à condução de flagrante e elaboração de APFD militar, caso não haja autoridade militar competente no local, qualquer autoridade policial civil poderá lavrar o auto ou encaminhar à autoridade judiciária militar competente. O Conselho de Justiça na 1ª instância militar estadual (PMMA) é composto pelo Juiz de Direito (juiz auditor/militar) e quatro oficiais sorteados — sendo o Conselho Permanente para praças e o Especial para oficiais.',
        pontosChave: [
          'Prisão preventiva militar tem fundamento extra: preservação da hierarquia e disciplina militares.',
          'Conselho Especial: julga OFICIAIS | Conselho Permanente: julga PRAÇAS.',
          'Juiz de Direito singular (art. 125, §5º, CF/88): julga sozinho crimes militares contra CIVIS (exceto dolosos contra a vida, que vão ao Júri!).',
        ],
      },
    ],
    pegadinhasExtras: [
      {
        certo: 'Nos crimes militares cometidos contra civis (exceto dolosos contra a vida), a competência em 1ª instância na Justiça Militar estadual é do juiz de direito singular (art. 125, §5º, CF/88).',
        pegadinha: 'Dizer que o Conselho de Justiça julga os crimes militares praticados contra civis, excluindo a atuação monocrática do juiz.',
      },
      {
        certo: 'O art. 18 do CPPM encontra limite rigoroso no art. 5º, LXI da CF/88, não autorizando prisão por autoridade policial militar em crime impropriamente militar sem flagrante ou ordem judicial.',
        pegadinha: 'Permitir que o encarregado do IPM prenda preventivamente qualquer investigado por 30 dias em crime comum militarizado sem intervenção judicial.',
      },
    ],
  },

  'mil-estatuto-pmma-rdpm': {
    secoesExtras: [
      {
        titulo: '4. Regulamento Disciplinar da PMMA (RDPM) e Súmula Vinculante 11/STF',
        conteudo:
          'O Regulamento Disciplinar da Polícia Militar (RDPM) classifica as transgressões disciplinares em leves, médias e graves, prevendo punições típicas como advertência, repreensão, detenção disciplinar e prisão disciplinar (além de licenciamento e exclusão a bem da disciplina para praças). Ponto de máxima atenção constitucional: a Lei Federal nº 13.967/2019 (art. 18, §1º do Decreto-Lei 667/69) extinguiu a PENA DE PRISÃO ADMINISTRATIVA DISCIPLINAR para policiais militares e bombeiros militares estaduais e do DF! Desde então, os códigos de ética estaduais vedam privação de liberdade por simples transgressão disciplinar, preservando apenas medidas não privativas (advertência, censura, suspensão, multa/perda de folga, exclusão) — sem afetar, naturalmente, a prisão por crime militar.',
        pontosChave: [
          'Lei 13.967/2019: extinguiu a pena de PRISÃO DISCIPLINAR administrativa para PMs e BMs estaduais!',
          'Direito ao contraditório e ampla defesa (art. 5º, LV): obrigatório mesmo nas sindicâncias/FATD disciplinares.',
          'NÃO impede prisão em flagrante ou preventiva por crime militar (diferença entre ilícito disciplinar e crime).',
        ],
      },
      {
        titulo: '5. Súmulas 673 STF, Súmula 53 STJ e Conselhos de Justificação e Disciplina',
        conteudo:
          'Para a exclusão definitiva da corporação por incapacidade moral ou falta grave, diferenciam-se dois ritos específicos: Conselho de Justificação (para OFICIAIS — julgamento final pelo TJMA, decretando perda do posto e patente) e Conselho de Disciplina (para PRAÇAS com estabilidade — resguardado o duplo grau e a apreciação judicial quando cabível). Lembre a Súmula 673 do STF: o art. 125, §4º da CF/88 não impede a perda da graduação de militar mediante procedimento ADMINISTRATIVO (Conselho de Disciplina) quando a falta for exclusivamente disciplinar e não criminal! Por outro lado, se a perda da graduação decorrer de condenação criminal, aí sim exige decisão específica do Tribunal (TJMA).',
        pontosChave: [
          'Conselho de Justificação → OFICIAIS | Conselho de Disciplina → PRAÇAS estáveis.',
          'Súmula 673 STF: perda de graduação por falta exclusivamente ADMINISTRATIVA pode ocorrer via procedimento administrativo.',
          'HC em punição disciplinar militar (art. 142, §2º CF/88): cabível para analisar LEGALIDADE (competência, forma, contraditório), vedada revisão do mérito discricionário.',
        ],
      },
    ],
    pegadinhasExtras: [
      {
        certo: 'A Lei Federal 13.967/2019 vedou a aplicação de medida privativa e restritiva de liberdade por simples transgressão disciplinar a policiais e bombeiros militares estaduais.',
        pegadinha: 'Sustentar que o comandante de batalhão da PMMA pode punir transgressão leve com 15 dias de prisão disciplinar em cela fechada.',
      },
      {
        certo: 'Embora o art. 142, §2º vede habeas corpus em relação ao mérito de punições disciplinares militares, o STF admite HC/MS para controle de legalidade do ato.',
        pegadinha: 'Afirmar que qualquer ato disciplinar militar é absolutamente imune a controle jurisdicional.',
      },
    ],
  },
};
