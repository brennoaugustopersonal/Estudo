import { aula } from './construtor';

/** Literatura, História Geral e Sociologia pedidas em CFO, EsPCEx, EEAR, ESA e em editais de PM. */
export const AULA_LITERATURA = aula({
  id: 'port-literatura-escolas',
  titulo: 'Literatura Brasileira: Escolas, Autores e Obras',
  subtitulo: 'Do Quinhentismo à produção contemporânea, com as marcas que permitem reconhecer cada escola pelo texto',
  disciplina: 'portugues',
  base: ['Periodização da literatura brasileira', 'Programas de CFO, EsPCEx e ESA', 'Gêneros lírico, épico e dramático'],
  resumo:
    'A banca entrega um trecho e pede a escola, o autor ou a característica. Leia procurando três sinais: como o texto fala do mundo (ideal, real ou subjetivo), que forma usa (soneto, verso livre) e que tema repete.',
  secoes: [
    [
      'Era colonial',
      'O Quinhentismo reúne a literatura de informação, como a Carta de Caminha, e a de catequese, com José de Anchieta. O Barroco (século XVII) vive de oposições: corpo e alma, pecado e perdão. Usa antíteses, paradoxos e inversões; os nomes são Gregório de Matos, na poesia, e padre Antônio Vieira, nos sermões. O Arcadismo (século XVIII) busca equilíbrio, natureza e simplicidade, com pastores e nomes fictícios: Cláudio Manuel da Costa, Tomás Antônio Gonzaga (Marília de Dirceu), Basílio da Gama (O Uraguai) e Santa Rita Durão (Caramuru).',
      ['Barroco: conflito. Arcadismo: equilíbrio.'],
    ],
    [
      'Romantismo',
      'Marca o século XIX com emoção, idealização e nacionalismo. Na poesia, três gerações: a indianista e nacionalista, de Gonçalves Dias; a ultrarromântica, do tédio e da morte, de Álvares de Azevedo; e a condoreira, social e abolicionista, de Castro Alves. Na prosa, José de Alencar escreveu romances indianistas (Iracema, O Guarani), urbanos (Senhora) e regionalistas; Joaquim Manuel de Macedo, A Moreninha; Manuel Antônio de Almeida, Memórias de um Sargento de Milícias, que foge da idealização.',
      ['Condor: poesia social de Castro Alves.'],
    ],
    [
      'Realismo, Naturalismo, Parnasianismo e Simbolismo',
      'O Realismo começa em 1881, com Memórias Póstumas de Brás Cubas, de Machado de Assis: análise psicológica, ironia e crítica social. O Naturalismo leva a ciência ao romance e vê o ser humano determinado pelo meio, pela raça e pelo momento: Aluísio Azevedo, em O Mulato e O Cortiço. O Parnasianismo defende a forma perfeita e a arte pela arte: Olavo Bilac, Raimundo Correia e Alberto de Oliveira. O Simbolismo prefere sugestão, musicalidade e mistério: Cruz e Sousa e Alphonsus de Guimaraens.',
      ['Realismo analisa a mente; Naturalismo, o meio e o instinto.'],
    ],
    [
      'Pré-Modernismo e Modernismo',
      'O Pré-Modernismo mostra o Brasil esquecido: Euclides da Cunha (Os Sertões), Lima Barreto (Triste Fim de Policarpo Quaresma), Monteiro Lobato e Augusto dos Anjos. A Semana de Arte Moderna, em 1922, abre o Modernismo. A primeira fase rompe com o passado, com verso livre, humor e fala popular: Mário e Oswald de Andrade, Manuel Bandeira. A segunda (1930–1945) amadurece: Drummond, Cecília Meireles e Vinicius na poesia; Graciliano Ramos, Rachel de Queiroz, José Lins do Rego e Jorge Amado no romance regionalista. A terceira traz Guimarães Rosa, Clarice Lispector e João Cabral de Melo Neto.',
      ['1922: ruptura. 1930: denúncia social. 1945: linguagem.'],
    ],
    [
      'Tendências contemporâneas e gêneros',
      'O Concretismo usa o espaço da página como parte do sentido. A poesia marginal dos anos 1970 circulou em cópias baratas. A prosa recente tem Rubem Fonseca, Lygia Fagundes Telles, Ferreira Gullar na poesia e Conceição Evaristo. Quanto aos gêneros: o lírico expressa emoção do eu; o épico, ou narrativo, conta uma história; o dramático é feito para encenar. Soneto tem 14 versos, em dois quartetos e dois tercetos.',
      ['Eu lírico não é o autor.'],
    ],
  ],
  tabela: {
    titulo: 'Como reconhecer',
    colunas: ['Escola', 'Sinal no texto', 'Autor de referência'],
    linhas: [
      ['Barroco', 'Antíteses e culpa religiosa', 'Gregório de Matos'],
      ['Arcadismo', 'Vida no campo e pastores', 'Tomás Antônio Gonzaga'],
      ['Romantismo', 'Idealização e emoção', 'Gonçalves Dias'],
      ['Realismo', 'Ironia e análise psicológica', 'Machado de Assis'],
      ['Naturalismo', 'Meio e instinto explicam tudo', 'Aluísio Azevedo'],
      ['Parnasianismo', 'Forma perfeita', 'Olavo Bilac'],
      ['Simbolismo', 'Musicalidade e mistério', 'Cruz e Sousa'],
      ['Modernismo', 'Verso livre e fala popular', 'Oswald de Andrade'],
    ],
  },
  mnemonicos: [
    ['QUI-BA-A-RO-RE-PA-SI-MO', 'Quinhentismo, Barroco, Arcadismo, Romantismo, Realismo, Parnasianismo, Simbolismo, Modernismo', 'A ordem das escolas.'],
    ['ÍNDIO-MORTE-ESCRAVO', 'As três gerações românticas', 'Gonçalves Dias, Álvares de Azevedo e Castro Alves.'],
  ],
  dicas: ['Leia o trecho antes do nome do autor.', 'Data ajuda: 1881 é Realismo, 1922 é Modernismo.'],
  pegadinhas: [
    ['O Cortiço é naturalista.', 'Classificá-lo como romântico por ser do século XIX.'],
    ['Castro Alves é da terceira geração.', 'Colocá-lo na indianista.'],
    ['Os Sertões é pré-modernista.', 'Chamá-lo de regionalismo de 1930.'],
  ],
  armadilha: 'Tomar a voz do poema pela biografia do autor.',
  exemplo: {
    titulo: 'Identificando a escola',
    cenario: 'O trecho descreve moradores de uma habitação coletiva comparados a animais, movidos pelo calor e pelo instinto.',
    passos: ['Há comparação com animais.', 'O meio determina a conduta.', 'São marcas do Naturalismo.'],
    conclusao: 'O romance mais provável é O Cortiço, de Aluísio Azevedo.',
  },
  quiz: [
    ['Qual escola valoriza a vida no campo e o equilíbrio?', ['Barroco', 'Arcadismo', 'Simbolismo', 'Naturalismo'], 1, 'O Arcadismo reage aos exageros do Barroco.'],
    ['Que obra inicia o Realismo no Brasil?', ['Iracema', 'Memórias Póstumas de Brás Cubas', 'O Cortiço', 'Os Sertões'], 1, 'Publicada em 1881 por Machado de Assis.'],
  ],
});

export const AULA_HIST_ANTIGA = aula({
  id: 'hist-geral-antiga-moderna',
  titulo: 'História Geral: da Antiguidade às Revoluções do Século XVIII',
  subtitulo: 'Grécia, Roma, feudalismo, Renascimento, Reformas, absolutismo, Iluminismo e revoluções burguesas',
  disciplina: 'geohistoria-militar',
  base: ['Programas de História da EsPCEx, da ESA, da EEAR e dos CFO', 'Antiguidade clássica e Idade Média', 'Idade Moderna e revoluções burguesas'],
  resumo:
    'Pense em mudanças de poder: cidade-Estado, império, feudo, monarquia absoluta e, por fim, o poder da burguesia. Cada passagem tem uma causa econômica e uma ideia que a justifica.',
  secoes: [
    [
      'Grécia e Roma',
      'Na Grécia, as pólis eram independentes. Atenas criou a democracia direta, restrita a homens adultos livres e filhos de atenienses; Esparta tinha governo oligárquico e educação militar. As Guerras Médicas uniram gregos contra persas; a do Peloponeso opôs Atenas e Esparta e enfraqueceu ambas. Roma passou por monarquia, república e império. Na república, plebeus conquistaram direitos, como o tribuno da plebe e a Lei das Doze Tábuas. A expansão trouxe escravizados e crise social, tentada resolver pelos irmãos Graco. Augusto iniciou o império em 27 a.C.; a parte ocidental caiu em 476.',
      ['Mulheres, escravizados e estrangeiros não votavam em Atenas.'],
    ],
    [
      'Idade Média',
      'De 476 a 1453. O feudalismo europeu tinha economia agrária, poder político dividido e sociedade de ordens: clero, nobreza e servos. O servo não era escravo: estava preso à terra e devia obrigações, como a corveia (trabalho) e a talha (parte da produção). Suserano e vassalo eram nobres ligados por juramento. A partir do século XI, a produção cresceu, houve Cruzadas, renascimento do comércio e das cidades e surgimento da burguesia. No século XIV, fome, peste negra e guerras aceleraram a crise do sistema.',
      ['Vassalagem é entre nobres; servidão é do camponês.'],
    ],
    [
      'Renascimento, expansão e Reformas',
      'O Renascimento valorizou o humanismo, a razão e a Antiguidade clássica e começou nas cidades italianas. A expansão marítima foi liderada por Portugal e Espanha, com o mercantilismo: metais, balança favorável e monopólio colonial. Em 1517, Lutero criticou a venda de indulgências e defendeu a salvação pela fé. Calvino pregou a predestinação. Na Inglaterra, Henrique VIII rompeu com o papa. A Igreja reagiu com o Concílio de Trento, a Companhia de Jesus e o reforço da Inquisição.',
      ['Lutero: salvação pela fé. Calvino: predestinação.'],
    ],
    [
      'Absolutismo e Iluminismo',
      'O absolutismo concentrou o poder no rei, com apoio de teorias como a de Hobbes, do contrato por segurança, e a de Bossuet, do direito divino. Luís XIV é o símbolo. O Iluminismo opôs razão, liberdade e limites ao poder: Locke, direitos naturais; Montesquieu, separação dos poderes; Rousseau, soberania popular; Voltaire, tolerância. Alguns reis adotaram reformas sem abrir mão do poder: é o despotismo esclarecido, como o de Pombal em Portugal.',
      ['Hobbes justifica o poder forte; Locke o limita.'],
    ],
    [
      'Revoluções burguesas',
      'Na Inglaterra, a Revolução Gloriosa (1688) e a Declaração de Direitos submeteram o rei ao Parlamento. A Revolução Industrial começou ali no século XVIII, com carvão, algodão e máquina a vapor, e criou o operariado. As Treze Colônias declararam independência em 1776. Na França, a crise financeira e os privilégios levaram à Revolução de 1789: Declaração dos Direitos do Homem e do Cidadão, monarquia constitucional, fase jacobina com o Terror, Diretório e, em 1799, o golpe de Napoleão. O Congresso de Viena (1815) tentou restaurar a ordem anterior.',
      ['Queda da Bastilha: 14 de julho de 1789.'],
    ],
  ],
  tabela: {
    titulo: 'Marcos de período',
    colunas: ['Data', 'Marco', 'Abre'],
    linhas: [
      ['476', 'Queda de Roma ocidental', 'Idade Média'],
      ['1453', 'Queda de Constantinopla', 'Idade Moderna'],
      ['1517', '95 teses de Lutero', 'Reforma'],
      ['1688', 'Revolução Gloriosa', 'Parlamentarismo inglês'],
      ['1789', 'Queda da Bastilha', 'Idade Contemporânea'],
    ],
  },
  mnemonicos: [
    ['MO-RE-IM', 'MOnarquia, REpública, IMpério', 'As fases de Roma.'],
    ['LO-MO-RO', 'LOcke direitos, MOntesquieu poderes, ROusseau povo', 'As ideias centrais do Iluminismo.'],
  ],
  dicas: ['Procure quem perde e quem ganha poder em cada mudança.', 'A democracia ateniense era direta, a nossa é representativa.'],
  pegadinhas: [
    ['Servo não era propriedade do senhor.', 'Igualar servidão e escravidão.'],
    ['A Revolução Industrial começou na Inglaterra.', 'Situar o início na França.'],
    ['O Terror é da fase jacobina.', 'Colocá-lo no governo de Napoleão.'],
  ],
  armadilha: 'Atribuir a Locke a defesa do poder absoluto, tese de Hobbes.',
  exemplo: {
    titulo: 'Trecho filosófico',
    cenario: 'O texto afirma que tudo estaria perdido se a mesma pessoa fizesse as leis, as executasse e julgasse.',
    passos: ['O tema é a divisão das funções do Estado.', 'A tese é de Montesquieu, em O Espírito das Leis.'],
    conclusao: 'Separação dos poderes, base do art. 2º da Constituição brasileira.',
  },
  quiz: [
    ['Qual conquista dos plebeus tornou escritas as leis romanas?', ['Lei das Doze Tábuas', 'Magna Carta', 'Édito de Milão', 'Código de Hamurábi'], 0, 'As leis escritas reduziram o arbítrio dos patrícios.'],
    ['Quem defendeu a separação dos poderes?', ['Hobbes', 'Bossuet', 'Montesquieu', 'Maquiavel'], 2, 'Em O Espírito das Leis, de 1748.'],
  ],
});

export const AULA_HIST_CONTEMPORANEA = aula({
  id: 'hist-geral-contemporanea',
  titulo: 'História Contemporânea: do Imperialismo à Nova Ordem Mundial',
  subtitulo: 'Guerras mundiais, Revolução Russa, crise de 1929, fascismos, Guerra Fria e descolonização',
  disciplina: 'geohistoria-militar',
  base: ['Programas de História da EsPCEx, da ESA, da EEAR e dos CFO', 'Guerras mundiais e entreguerras', 'Guerra Fria e nova ordem'],
  resumo:
    'O século XX se organiza em causa e consequência: o imperialismo prepara a Primeira Guerra; o Tratado de Versalhes e a crise de 1929 alimentam o nazismo; a Segunda Guerra deixa duas potências; a queda da União Soviética encerra a Guerra Fria.',
  secoes: [
    [
      'Imperialismo e Primeira Guerra (1914–1918)',
      'No fim do século XIX, potências industriais disputaram mercados e matérias-primas. A Conferência de Berlim (1884–1885) fixou regras para a partilha da África. Nacionalismos e corrida armamentista formaram dois blocos: Tríplice Aliança, com Alemanha, Áustria-Hungria e Itália, e Tríplice Entente, com França, Inglaterra e Rússia. O estopim foi o assassinato do arquiduque Francisco Ferdinando, em Sarajevo. Predominou a guerra de trincheiras. Em 1917 os Estados Unidos entraram e a Rússia saiu. O Tratado de Versalhes culpou a Alemanha e impôs perdas territoriais e indenizações.',
      ['A Itália mudou de lado e lutou pela Entente a partir de 1915.'],
    ],
    [
      'Revolução Russa e crise de 1929',
      'Em fevereiro de 1917 caiu o czar; em outubro, os bolcheviques de Lênin tomaram o poder com a promessa de paz, terra e pão. Após a guerra civil, a Nova Política Econômica permitiu iniciativas privadas limitadas. Stalin impôs planos quinquenais, coletivização e repressão. Em 1929, a superprodução e a especulação levaram à quebra da Bolsa de Nova York. O desemprego se espalhou, e o governo Roosevelt respondeu com o New Deal, com obras públicas e regulação. No Brasil, a crise derrubou o preço do café.',
      ['New Deal: intervenção do Estado na economia.'],
    ],
    [
      'Fascismos e Segunda Guerra (1939–1945)',
      'O fascismo italiano, de Mussolini, e o nazismo alemão, de Hitler, tinham partido único, culto ao líder, nacionalismo e repressão; o nazismo somou o racismo e o antissemitismo. A guerra começou com a invasão da Polônia. Em 1941, a Alemanha atacou a União Soviética e o Japão, Pearl Harbor. A virada veio em Stalingrado (1942–1943) e no Dia D (6 de junho de 1944). O Holocausto matou cerca de seis milhões de judeus, além de outros perseguidos. O Brasil enviou a Força Expedicionária à Itália. A guerra terminou com a rendição alemã em maio e, depois das bombas de Hiroshima e Nagasaki, com a do Japão.',
      ['FEB lutou na Itália: Monte Castelo e Montese.'],
    ],
    [
      'Guerra Fria',
      'Estados Unidos e União Soviética disputaram influência sem confronto direto. A Doutrina Truman e o Plano Marshall apoiaram o bloco capitalista; a Otan (1949) e o Pacto de Varsóvia (1955) dividiram as alianças militares. Crises marcantes: bloqueio de Berlim, Guerra da Coreia, mísseis em Cuba (1962) e Guerra do Vietnã. A ONU foi criada em 1945. Entre 1945 e 1975, dezenas de colônias da Ásia e da África se tornaram independentes; muitas aderiram ao movimento dos não alinhados, lançado na Conferência de Bandung (1955).',
      ['Muro de Berlim: erguido em 1961, derrubado em 1989.'],
    ],
    [
      'Fim do bloco soviético e mundo atual',
      'Gorbatchov lançou a perestroika, de reforma econômica, e a glasnost, de abertura política. O muro caiu em 1989, a Alemanha se reunificou em 1990 e a União Soviética acabou em 1991. A nova ordem combinou hegemonia militar dos Estados Unidos, blocos econômicos, como União Europeia e Mercosul, e ascensão da China. O 11 de setembro de 2001 abriu a chamada guerra ao terror, no Afeganistão e no Iraque.',
      ['Perestroika: economia. Glasnost: transparência.'],
    ],
  ],
  tabela: {
    titulo: 'Guerras em comparação',
    colunas: ['Conflito', 'Estopim', 'Resultado'],
    linhas: [
      ['Primeira Guerra', 'Atentado de Sarajevo', 'Tratado de Versalhes'],
      ['Segunda Guerra', 'Invasão da Polônia', 'ONU e mundo bipolar'],
      ['Guerra Fria', 'Disputa ideológica', 'Fim da URSS em 1991'],
    ],
  },
  mnemonicos: [
    ['PERES-ECO, GLAS-POL', 'Perestroika na economia, glasnost na política', 'As reformas de Gorbatchov.'],
    ['14-18 / 39-45', 'Datas das duas guerras', 'Entre elas ficam 1917, 1929 e 1933.'],
  ],
  dicas: ['Ordene os fatos antes de responder.', 'Diferencie fascismo e nazismo pelo peso do racismo na ideologia.'],
  pegadinhas: [
    ['Rússia saiu da Primeira Guerra em 1917–1918.', 'Afirmar que lutou até o fim.'],
    ['Na Guerra Fria não houve combate direto entre as potências.', 'Dizer que houve.'],
    ['O New Deal ampliou a ação do Estado.', 'Chamá-lo de medida liberal.'],
  ],
  armadilha: 'Colocar a criação da ONU antes da Segunda Guerra. A organização do entreguerras era a Liga das Nações.',
  exemplo: {
    titulo: 'Encadeando causas',
    cenario: 'A questão pede o que favoreceu a ascensão de Hitler.',
    passos: ['Humilhação e dívidas do Tratado de Versalhes.', 'Desemprego após 1929.', 'Medo do comunismo e fragilidade da República de Weimar.'],
    conclusao: 'Hitler foi nomeado chanceler em 1933, dentro das regras, e depois destruiu a democracia.',
  },
  quiz: [
    ['Que política de Gorbatchov tratava da abertura política?', ['Perestroika', 'New Deal', 'Glasnost', 'Plano Marshall'], 2, 'Perestroika era a reforma econômica.'],
    ['Qual aliança militar reuniu os países do bloco soviético?', ['Otan', 'Pacto de Varsóvia', 'Tríplice Entente', 'Liga das Nações'], 1, 'Criado em 1955, em resposta à Otan.'],
  ],
});

export const AULA_SOCIOLOGIA = aula({
  id: 'soc-filosofia-sociologia',
  titulo: 'Noções de Sociologia e Filosofia para Carreiras Militares',
  subtitulo: 'Cultura, socialização, controle social, violência, poder, contratualismo e ética',
  disciplina: 'geohistoria-militar',
  base: ['Émile Durkheim, Max Weber e Karl Marx', 'Hobbes, Locke e Rousseau', 'Programas de PM, CBM e CFO com Sociologia e Filosofia'],
  resumo:
    'A disciplina ajuda a entender por que as pessoas seguem regras e por que o Estado pode usar a força. As questões pedem o nome do conceito ou do autor a partir de uma situação curta.',
  secoes: [
    [
      'Sociedade e cultura',
      'Cultura é o conjunto de valores, costumes, técnicas e símbolos aprendidos em grupo; ninguém nasce com ela. Etnocentrismo é julgar outra cultura pela própria; relativismo é compreendê-la no seu contexto. Socialização é o processo de aprender normas: a primária ocorre na família, e a secundária, na escola, no trabalho e na corporação. Papel social é o que se espera de quem ocupa uma posição; status é a posição.',
      ['O curso de formação é socialização secundária.'],
    ],
    [
      'Os três clássicos',
      'Durkheim estuda o fato social, que é exterior ao indivíduo, geral e coercitivo. Chama de anomia a falta ou o enfraquecimento das normas. Fala em solidariedade mecânica, por semelhança, e orgânica, pela divisão do trabalho. Weber estuda a ação social e o sentido que as pessoas dão a ela. Define o Estado como quem detém o monopólio do uso legítimo da força em um território. Descreve três dominações: tradicional, carismática e racional-legal. Marx explica a sociedade pela luta de classes entre donos dos meios de produção e trabalhadores.',
      ['Monopólio da força legítima: Weber.', 'Fato social: Durkheim.'],
    ],
    [
      'Controle social, desvio e violência',
      'Controle social formal é feito por instituições, como polícia, Justiça e escola; o informal, por família, vizinhança e opinião pública. Desvio é o comportamento que foge da norma, e nem todo desvio é crime. A teoria do etiquetamento mostra que o rótulo de criminoso pode reforçar a conduta. Violência não é só física: há a psicológica, a simbólica, que faz a dominação parecer natural, e a estrutural, ligada à desigualdade.',
      ['Violência simbólica: conceito de Pierre Bourdieu.'],
    ],
    [
      'Contrato social e cidadania',
      'Hobbes: sem Estado, há guerra de todos contra todos; por segurança, entrega-se o poder ao soberano. Locke: o Estado existe para proteger vida, liberdade e propriedade, e o povo pode resistir ao abuso. Rousseau: a soberania é do povo, expressa na vontade geral. T. H. Marshall divide a cidadania em direitos civis, políticos e sociais. Movimentos sociais são ações coletivas que buscam manter ou ampliar direitos.',
      ['Hobbes busca segurança; Locke, limites; Rousseau, soberania popular.'],
    ],
    [
      'Ética, moral e conhecimento',
      'Moral é o conjunto de regras de um grupo; ética é a reflexão sobre essas regras. Aristóteles liga a ética à virtude, o meio-termo entre dois excessos. Kant propõe o dever: agir de modo que a regra da ação possa valer para todos. O utilitarismo, de Bentham e Mill, avalia o resultado: o maior bem para o maior número. Sobre o conhecimento, o senso comum vem da experiência diária; o científico exige método e possibilidade de verificação.',
      ['Kant julga pela intenção e pelo dever; o utilitarismo, pela consequência.'],
    ],
  ],
  tabela: {
    titulo: 'Autor e ideia',
    colunas: ['Autor', 'Conceito', 'Palavra-chave'],
    linhas: [
      ['Durkheim', 'Fato social e anomia', 'Coerção'],
      ['Weber', 'Ação social e dominação', 'Legitimidade'],
      ['Marx', 'Luta de classes', 'Produção'],
      ['Hobbes', 'Estado por segurança', 'Leviatã'],
      ['Locke', 'Direitos naturais', 'Propriedade'],
      ['Rousseau', 'Vontade geral', 'Povo'],
    ],
  },
  mnemonicos: [
    ['TCR', 'Tradicional, Carismática, Racional-legal', 'As dominações de Weber. O militar obedece à racional-legal.'],
    ['CI-PO-SO', 'CIvis, POlíticos, SOciais', 'A cidadania em Marshall.'],
  ],
  dicas: ['Procure a palavra-chave do autor no enunciado.', 'Obediência a cargo e a lei é dominação racional-legal, não carisma.'],
  pegadinhas: [
    ['Desvio nem sempre é crime.', 'Igualar os dois.'],
    ['Weber fala em uso legítimo da força.', 'Dizer que qualquer força do Estado é legítima.'],
    ['Ética reflete sobre a moral.', 'Tratar as palavras como sinônimas exatas.'],
  ],
  armadilha: 'Atribuir a Durkheim o monopólio da força, conceito de Weber.',
  exemplo: {
    titulo: 'Autoridade do sargento',
    cenario: 'A tropa cumpre a ordem de um sargento recém-chegado, que ninguém conhece.',
    passos: ['Não há carisma nem tradição pessoal.', 'A obediência vem do cargo e do regulamento.'],
    conclusao: 'É dominação racional-legal.',
  },
  quiz: [
    ['O que é etnocentrismo?', ['Respeito a todas as culturas', 'Julgar outra cultura pelos valores da própria', 'Estudo da linguagem', 'Mudança de classe social'], 1, 'O relativismo cultural propõe o contrário: entender cada cultura em seu contexto.'],
    ['Quem definiu o Estado pelo monopólio do uso legítimo da força?', ['Durkheim', 'Marx', 'Weber', 'Rousseau'], 2, 'Max Weber, em A Política como Vocação.'],
  ],
});
