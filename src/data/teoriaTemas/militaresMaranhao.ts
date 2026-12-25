import { aula } from './construtor';

/** História, Geografia e legislação do Maranhão cobradas pela PMMA, pelo CBMMA e pelos CFO de 2026. */
export const AULA_MA_COLONIA = aula({
  id: 'hist-maranhao-colonia',
  titulo: 'Maranhão Colonial: Franceses, Holandeses e a Revolta de Bequimão',
  subtitulo: 'França Equinocial, Guaxenduba, capitães-mores, Estado do Maranhão, invasão holandesa e Companhia de Comércio',
  disciplina: 'geohistoria-imperatriz',
  base: ['Programa de História do Maranhão dos editais PMMA e CBMMA 2026', 'Fundação de São Luís (1612) e Batalha de Guaxenduba (1614)', 'Revolta de Bequimão (1684)'],
  resumo:
    'A prova quer a sequência: franceses fundam São Luís em 1612, perdem em Guaxenduba em 1614 e saem em 1615; a Coroa cria o Estado do Maranhão em 1621; holandeses ocupam de 1641 a 1644; colonos se revoltam contra a Companhia de Comércio em 1684.',
  secoes: [
    [
      'França Equinocial (1612–1615)',
      'A costa norte ficou pouco ocupada depois do fracasso das primeiras expedições ligadas às capitanias hereditárias. Franceses que já negociavam com os tupinambás organizaram a colônia da França Equinocial. Daniel de La Touche, senhor de La Ravardière, chegou à ilha de Upaon-Açu em 1612, e a fundação do forte e da povoação é comemorada em 8 de setembro. O nome Saint Louis homenageava o rei da França. Os capuchinhos Claude d’Abbeville e Yves d’Évreux acompanharam a missão e deixaram relatos importantes sobre os indígenas.',
      ['São Luís foi fundada por franceses, em 1612.', 'Upaon-Açu quer dizer “ilha grande”.'],
    ],
    [
      'Guaxenduba e a retomada portuguesa',
      'Portugal, então unido à Espanha pela União Ibérica, enviou Jerônimo de Albuquerque. Em 19 de novembro de 1614, na região da atual Icatu, os portugueses venceram a Batalha de Guaxenduba, em menor número. A tradição atribui a vitória a Nossa Senhora, o Milagre de Guaxenduba. Seguiu-se uma trégua. Em novembro de 1615, com a chegada da frota de Alexandre de Moura, os franceses se renderam. Jerônimo de Albuquerque ficou como capitão-mor e acrescentou Maranhão ao nome.',
      ['A batalha é de 1614; a expulsão definitiva, de 1615.'],
    ],
    [
      'Capitães-mores e Estado do Maranhão',
      'Os capitães-mores governavam em nome da Coroa e cuidavam da defesa, da justiça e da distribuição de terras. Pela distância e pelas correntes marítimas, era mais fácil navegar de São Luís a Lisboa do que a Salvador. Por isso a Coroa criou, em 1621, o Estado do Maranhão, separado do Estado do Brasil e com capital em São Luís. No século XVIII, com o Marquês de Pombal, a sede passou para Belém, e o nome mudou para Estado do Grão-Pará e Maranhão.',
      ['Houve dois Estados na América portuguesa: Brasil e Maranhão.'],
    ],
    [
      'Ocupação holandesa (1641–1644)',
      'Já instalados em Pernambuco sob Maurício de Nassau, os holandeses ocuparam São Luís em novembro de 1641, apesar da trégua recente entre Portugal e Holanda. Saques, impostos e o controle dos engenhos do Itapecuru provocaram revolta. Antônio Muniz Barreiros iniciou a resistência e, depois de sua morte, Antônio Teixeira de Melo a conduziu até a retirada holandesa, em fevereiro de 1644. A expulsão do Maranhão veio dez anos antes da de Pernambuco, de 1654.',
      ['Maranhão, 1644. Pernambuco, 1654.'],
    ],
    [
      'Companhia de Comércio e Revolta de Bequimão',
      'Em 1682 a Coroa criou a Companhia de Comércio do Maranhão, com monopólio do comércio por 20 anos e a promessa de trazer escravizados africanos. Ela atrasava navios, vendia caro e pagava pouco. Os colonos também se queixavam dos jesuítas, que se opunham à escravização dos indígenas. Em fevereiro de 1684, Manuel Beckman (o Bequimão), senhor de engenho, e seu irmão Tomás lideraram a tomada de São Luís, fecharam a Companhia e expulsaram os jesuítas. Em 1685 chegou o governador Gomes Freire de Andrade. Manuel Beckman e Jorge de Sampaio foram enforcados, e a Companhia acabou extinta. A revolta é nativista: criticava medidas da Coroa, sem propor independência.',
      ['Não pretendia separar o Maranhão de Portugal.'],
    ],
  ],
  tabela: {
    titulo: 'Linha do tempo',
    colunas: ['Ano', 'Fato', 'Nome ligado'],
    linhas: [
      ['1612', 'Fundação de São Luís', 'La Ravardière'],
      ['1614', 'Batalha de Guaxenduba', 'Jerônimo de Albuquerque'],
      ['1615', 'Rendição francesa', 'Alexandre de Moura'],
      ['1621', 'Criação do Estado do Maranhão', 'Coroa ibérica'],
      ['1641–1644', 'Ocupação holandesa', 'Muniz Barreiros e Teixeira de Melo'],
      ['1684', 'Revolta de Bequimão', 'Manuel e Tomás Beckman'],
    ],
  },
  mnemonicos: [
    ['12-14-15', 'Fundou, lutou, expulsou', '1612 fundação, 1614 Guaxenduba, 1615 saída dos franceses.'],
    ['F-H-B', 'Franceses, Holandeses, Bequimão', 'A ordem dos três grandes episódios do século XVII.'],
  ],
  dicas: ['Se a questão fala em monopólio e jesuítas, é Bequimão.', 'Nomes duplos ajudam: Barreiros começou, Teixeira de Melo terminou.'],
  pegadinhas: [
    ['A revolta foi contra a Companhia e os jesuítas.', 'Dizer que buscava a independência.'],
    ['Os holandeses saíram em 1644.', 'Usar 1654, data de Pernambuco.'],
    ['La Ravardière fundou a colônia francesa.', 'Atribuir a fundação a Jerônimo de Albuquerque.'],
  ],
  armadilha: 'Confundir a Companhia de Comércio do Maranhão, de 1682, com a Companhia Geral do Grão-Pará e Maranhão, criada por Pombal em 1755.',
  exemplo: {
    titulo: 'Duas companhias',
    cenario: 'O item diz: “A Companhia criada em 1755 foi a causa da Revolta de Bequimão”.',
    passos: ['A revolta é de 1684.', 'A causa foi a Companhia de 1682.', 'A de 1755, pombalina, estimulou algodão e tráfico de africanos no século seguinte.'],
    conclusao: 'Item errado, por anacronismo.',
  },
  quiz: [
    ['Quem comandou os portugueses em Guaxenduba?', ['Gomes Freire', 'Jerônimo de Albuquerque', 'Teixeira de Melo', 'La Ravardière'], 1, 'Jerônimo de Albuquerque venceu a batalha em 19 de novembro de 1614.'],
    ['O que motivou a Revolta de Bequimão?', ['Cobrança do quinto', 'Monopólio da Companhia de Comércio', 'Derrama', 'Recrutamento militar'], 1, 'O monopólio e o conflito com os jesuítas sobre a mão de obra indígena.'],
  ],
});

export const AULA_MA_REPUBLICA = aula({
  id: 'hist-maranhao-republica',
  titulo: 'Maranhão Republicano: da Proclamação ao Fim do Século XX',
  subtitulo: 'Adesão à República, oligarquias, Revolução de 1930, vitorinismo, Greve de 1951 e modernização',
  disciplina: 'geohistoria-imperatriz',
  base: ['Programa de História do Maranhão dos editais PMMA e CBMMA 2026', 'Primeira República e Revolução de 1930', 'Maranhão na segunda metade do século XX'],
  resumo:
    'A República não rompeu com o mando das elites locais. O fio da matéria é a sucessão de grupos no poder: oligarquias da Primeira República, interventores depois de 1930, Vitorino Freire entre 1945 e 1965 e o grupo de José Sarney a partir de 1966.',
  secoes: [
    [
      'Proclamação e adesão',
      'A notícia de 15 de novembro de 1889 chegou pelo telégrafo. No dia 17, uma multidão de libertos, que associava a monarquia à Abolição e temia a volta do cativeiro, protestou diante do jornal republicano O Globo, em São Luís. A tropa atirou, com mortos e feridos. No dia 18 instalou-se uma junta provisória. A mudança de regime foi conduzida por militares e políticos, sem participação popular organizada.',
      ['O protesto de 17 de novembro foi de libertos, e não de fazendeiros.'],
    ],
    [
      'Primeira República',
      'O poder ficou com grupos oligárquicos que usavam o coronelismo, o voto aberto e a troca de favores com o governo federal. Benedito Leite foi a principal liderança do início do século, seguido por Urbano Santos, que chegou a vice-presidente da República. Na economia, a crise da lavoura de algodão e açúcar depois da Abolição levou à instalação de fábricas de tecidos em São Luís e Caxias. O babaçu ganhou peso como produto de exportação na época da Primeira Guerra.',
      ['Fábricas têxteis marcaram o fim do século XIX, não a industrialização de 1950.'],
    ],
    [
      'Revolução de 1930 e interventores',
      'Com a vitória de Getúlio Vargas, o presidente do estado foi afastado e o Maranhão passou a ser governado por interventores. O padre Astolfo Serra foi um dos primeiros, e a instabilidade foi grande, com várias trocas em poucos anos. Paulo Ramos assumiu o governo em 1936, foi mantido como interventor pelo Estado Novo em 1937 e ficou até 1945. Centralizou a administração e modernizou serviços.',
      ['Paulo Ramos: figura do Estado Novo no Maranhão.'],
    ],
    [
      'Vitorinismo e Greve de 1951',
      'Depois de 1945, Vitorino Freire comandou a política estadual por cerca de vinte anos, com apoio federal e denúncias de fraude eleitoral. A posse de Eugênio Barros, em 1951, provocou a Greve de 1951: São Luís parou por semanas, e a cidade ganhou o apelido de Ilha Rebelde. O movimento não derrubou o governador, mas marcou a oposição ao vitorinismo.',
      ['Ilha Rebelde é apelido ligado a 1951.'],
    ],
    [
      'De 1966 ao fim do século',
      'José Sarney venceu a eleição de 1965 com o discurso do Maranhão Novo e assumiu em 1966. O período combinou estradas, energia e o porto do Itaqui com a Lei de Terras de 1969, que facilitou a venda de grandes áreas públicas e agravou conflitos com posseiros. Nos anos 1980, o Programa Grande Carajás trouxe a Estrada de Ferro Carajás, o terminal da Ponta da Madeira e a Alumar. A migração e a frente agrícola fizeram crescer o oeste e o sul, com destaque para Imperatriz e Balsas.',
      ['Lei de Terras do estado: 1969.', 'Grande Carajás: ferrovia, porto e alumínio.'],
    ],
  ],
  tabela: {
    titulo: 'Quem mandava',
    colunas: ['Período', 'Grupo ou figura', 'Marca'],
    linhas: [
      ['Início do século XX', 'Benedito Leite e Urbano Santos', 'Oligarquia e voto aberto'],
      ['1930–1945', 'Interventores; Paulo Ramos', 'Centralização'],
      ['1945–1965', 'Vitorino Freire', 'Greve de 1951'],
      ['A partir de 1966', 'José Sarney', 'Infraestrutura e Lei de Terras'],
    ],
  },
  mnemonicos: [
    ['O-I-V-S', 'Oligarquias, Interventores, Vitorinismo, Sarney', 'A ordem dos grupos no poder.'],
    ['51 = Ilha Rebelde', 'Greve de 1951 em São Luís', 'Associe o ano ao apelido.'],
  ],
  dicas: ['Leia a data antes do nome: ela já elimina duas alternativas.', 'Obras de Carajás são da década de 1980.'],
  pegadinhas: [
    ['A greve de 1951 contestava a posse de Eugênio Barros.', 'Ligá-la à Revolução de 1930.'],
    ['Os libertos protestaram contra os republicanos em 1889.', 'Afirmar que o povo festejou a República.'],
    ['A Lei de Terras de 1969 concentrou terras.', 'Descrevê-la como reforma agrária.'],
  ],
  armadilha: 'Misturar a Lei de Terras do Império, de 1850, com a lei estadual de 1969.',
  exemplo: {
    titulo: 'Localizando no tempo',
    cenario: 'O enunciado cita “interventor federal, centralização administrativa e Estado Novo”.',
    passos: ['Interventor só existiu depois de 1930.', 'Estado Novo vai de 1937 a 1945.', 'No Maranhão, o nome do período é Paulo Ramos.'],
    conclusao: 'Descarte Benedito Leite, da Primeira República, e Vitorino Freire, posterior a 1945.',
  },
  quiz: [
    ['Quem governou o Maranhão durante o Estado Novo?', ['Vitorino Freire', 'Paulo Ramos', 'Benedito Leite', 'José Sarney'], 1, 'Paulo Ramos assumiu em 1936 e ficou como interventor até 1945.'],
    ['Que movimento deu a São Luís o apelido de Ilha Rebelde?', ['Balaiada', 'Greve de 1951', 'Revolta de Bequimão', 'Revolução de 1930'], 1, 'A greve contra a posse de Eugênio Barros paralisou a capital em 1951.'],
  ],
});

export const AULA_MA_GEO_FISICA = aula({
  id: 'geo-maranhao-fisica',
  titulo: 'Geografia Física do Maranhão: Limites, Relevo, Clima, Rios e Áreas Protegidas',
  subtitulo: 'Localização, pontos extremos, vegetação de transição, bacias, parques nacionais e APAs',
  disciplina: 'geohistoria-imperatriz',
  base: ['Programa de Geografia do Maranhão dos editais PMMA e CBMMA 2026', 'Lei nº 9.985/2000 (SNUC)', 'IBGE: território e divisão regional'],
  resumo:
    'O Maranhão é área de transição entre Amazônia, Cerrado e Nordeste semiárido. Quase toda questão explora isso: mais chuva a noroeste, mais seca a leste, planície ao norte e chapadas ao sul.',
  secoes: [
    [
      'Localização e limites',
      'O estado fica no oeste da Região Nordeste e tem cerca de 330 mil km², segundo maior da região, atrás da Bahia. São 217 municípios. Limita-se com o oceano Atlântico ao norte, o Piauí a leste, o Tocantins ao sul e sudoeste e o Pará a oeste. O litoral tem cerca de 640 km, o segundo mais extenso do país, atrás do baiano. Os rios ajudam nas divisas: Parnaíba com o Piauí, Gurupi com o Pará, Tocantins e Manuel Alves Grande com o Tocantins.',
      ['Parnaíba: Piauí. Gurupi: Pará.'],
    ],
    [
      'Pontos extremos e relevo',
      'O extremo sul está na Chapada das Mangabeiras, em Alto Parnaíba, onde também ficam as maiores altitudes, pouco acima de 800 m. O norte fica no litoral ocidental, junto à foz do Gurupi; o leste, no delta do Parnaíba; o oeste, na região de São Pedro da Água Branca. O relevo desce do sul para o norte: planaltos e chapadas ao sul, planície ao norte. Na costa ocidental há reentrâncias, com baías e manguezais; na oriental, dunas e lençóis; no centro, o Golfão Maranhense, onde deságuam os maiores rios.',
      ['Quanto mais ao sul, mais alto.'],
    ],
    [
      'Clima e vegetação',
      'A noroeste, clima úmido de influência equatorial, com Floresta Amazônica. No centro e no sul, tropical com estação seca, com Cerrado. A leste, transição para o semiárido. Entre a floresta e a caatinga fica a Mata dos Cocais, dominada pelo babaçu, com a carnaúba mais a leste. A Baixada Maranhense tem campos que inundam no período de chuvas. No litoral predominam os manguezais, dos mais extensos do país. A chuva se concentra no primeiro semestre, com atuação da Zona de Convergência Intertropical.',
      ['Mata dos Cocais: formação de transição.'],
    ],
    [
      'Bacias hidrográficas',
      'O Itapecuru, o Mearim e o Munim nascem e deságuam no estado. O Mearim recebe o Pindaré e o Grajaú e é famoso pela pororoca. O Itapecuru abastece São Luís. O Turiaçu e o Maracaçumé correm no litoral ocidental. O Parnaíba, o Tocantins e o Gurupi são de divisa e, por isso, bens da União. Os rios maranhenses são quase todos perenes, vantagem em relação ao restante do Nordeste.',
      ['Itapecuru: maior rio inteiramente maranhense e principal manancial da capital.'],
    ],
    [
      'Áreas protegidas',
      'Parques nacionais: Lençóis Maranhenses (1981), reconhecido como Patrimônio Mundial Natural pela Unesco em 2024; Chapada das Mesas (2005), em Carolina, Riachão e Estreito; e Nascentes do Rio Parnaíba (2002), dividido com Piauí, Bahia e Tocantins. A Reserva Biológica do Gurupi protege a floresta amazônica do oeste. Entre as APAs estaduais estão a Baixada Maranhense, as Reentrâncias Maranhenses e Upaon-Açu/Miritiba/Alto Preguiças. Parque é de proteção integral; APA é de uso sustentável e admite ocupação e propriedade privada.',
      ['Reserva Biológica não admite turismo comum; Parque admite.'],
    ],
  ],
  tabela: {
    titulo: 'Regiões naturais em resumo',
    colunas: ['Área', 'Clima', 'Vegetação', 'Destaque'],
    linhas: [
      ['Oeste e noroeste', 'Úmido', 'Amazônica', 'Reserva do Gurupi'],
      ['Sul', 'Tropical com seca', 'Cerrado', 'Chapada das Mesas'],
      ['Centro e leste', 'Transição', 'Mata dos Cocais', 'Babaçu'],
      ['Litoral oriental', 'Tropical', 'Restinga e dunas', 'Lençóis Maranhenses'],
      ['Litoral ocidental', 'Úmido', 'Mangue', 'Reentrâncias'],
    ],
  },
  mnemonicos: [
    ['PA-GU, PI-PAR', 'Pará-Gurupi, Piauí-Parnaíba', 'Rios das divisas oeste e leste.'],
    ['LE-ME-NA', 'LEnçóis, MEsas e NAscentes do Parnaíba', 'Os três parques nacionais do estado.'],
  ],
  dicas: ['Imagine a chuva diminuindo de noroeste para sudeste.', 'Parque Nacional e APA têm regras diferentes: lembre do SNUC.'],
  pegadinhas: [
    ['O litoral maranhense é o segundo do país.', 'Colocá-lo em primeiro, no lugar do baiano.'],
    ['O Itapecuru é rio estadual.', 'Dizer que faz divisa com o Piauí.'],
    ['A Chapada das Mesas fica no sul.', 'Situá-la na Baixada.'],
  ],
  armadilha: 'Lençóis Maranhenses não é deserto: chove bastante, e a água das lagoas vem da chuva.',
  exemplo: {
    titulo: 'Lendo um mapa',
    cenario: 'Um município fica em área de campos que alagam de janeiro a junho, com pesca e criação de búfalos.',
    passos: ['Campos inundáveis indicam a Baixada Maranhense.', 'Ela é APA estadual e sítio Ramsar.', 'O uso é sustentável, com população residente.'],
    conclusao: 'É Baixada Maranhense, e não Reentrâncias, que são costeiras e de mangue.',
  },
  quiz: [
    ['Qual rio separa o Maranhão do Pará?', ['Parnaíba', 'Mearim', 'Gurupi', 'Munim'], 2, 'O Gurupi faz a divisa oeste.'],
    ['Qual vegetação marca a transição entre a Amazônia e o sertão?', ['Pampa', 'Mata dos Cocais', 'Pantanal', 'Mata de Araucária'], 1, 'A Mata dos Cocais, com babaçu.'],
  ],
});

export const AULA_MA_GEO_ECONOMIA = aula({
  id: 'geo-maranhao-economia',
  titulo: 'Maranhão: População, Economia, Transportes e Cultura',
  subtitulo: 'Censo, agropecuária, extrativismo, indústria, malha viária, portos, aeroportos e patrimônio cultural',
  disciplina: 'geohistoria-imperatriz',
  base: ['Programa de Geografia do Maranhão dos editais PMMA e CBMMA 2026', 'Censo Demográfico 2022 (IBGE)', 'Iphan e Unesco: bens culturais registrados'],
  resumo:
    'A economia maranhense une produção para exportação, no sul e no complexo portuário de São Luís, com atividades tradicionais, como o babaçu e a pesca. Aprenda a associar cada produto à região e cada ferrovia ao porto.',
  secoes: [
    [
      'População',
      'O Censo 2022 contou cerca de 6,8 milhões de habitantes. A maior cidade é São Luís, com pouco mais de 1 milhão; Imperatriz é a segunda, com cerca de 273 mil. O estado tem uma das maiores proporções de população rural do país e maioria de pretos e pardos. Há centenas de comunidades quilombolas, com destaque para Alcântara, e povos indígenas como guajajara, canela, ka’apor, krikati e awá.',
      ['Imperatriz: segundo município mais populoso e polo da região tocantina.'],
    ],
    [
      'Agropecuária e extrativismo',
      'A soja domina o cerrado do sul, com centro em Balsas, dentro do Matopiba (Maranhão, Tocantins, Piauí e Bahia). Milho e algodão acompanham essa expansão. Arroz, mandioca e feijão são lavouras de agricultura familiar. A pecuária bovina é forte no oeste, em torno de Açailândia e Imperatriz. O babaçu sustenta o trabalho das quebradeiras de coco, que conquistaram em vários municípios leis de acesso livre aos babaçuais. Há ainda pesca, camarão e caranguejo no litoral.',
      ['Soja: Balsas. Babaçu: Mata dos Cocais.'],
    ],
    [
      'Indústria, energia e serviços',
      'São Luís reúne a Alumar, de alumina e alumínio, e a pelotização de minério. Açailândia tem siderurgia de ferro-gusa. Imperatriz tem fábrica de celulose e papel e comércio regional forte. Em Santo Antônio dos Lopes, o gás natural da Bacia do Parnaíba gera energia. Em Estreito, a usina hidrelétrica fica no rio Tocantins. O setor de serviços e a administração pública respondem pela maior parte da riqueza produzida. Em Alcântara está o centro de lançamento de foguetes, favorecido pela proximidade da linha do Equador.',
      ['Alcântara: posição equatorial economiza combustível no lançamento.'],
    ],
    [
      'Transportes',
      'O complexo portuário de São Luís inclui o porto público do Itaqui, o terminal da Ponta da Madeira, da Vale, e o da Alumar. A Estrada de Ferro Carajás leva minério do Pará à Ponta da Madeira. A Ferrovia Norte-Sul parte de Açailândia, onde se liga à de Carajás. Outra linha une São Luís a Teresina. Rodovias: BR-135, saída da capital; BR-010, a Belém-Brasília, em Imperatriz; BR-222, BR-226, BR-230 (Transamazônica) e BR-316. Os principais aeroportos são os de São Luís e Imperatriz.',
      ['Norte-Sul e Carajás se encontram em Açailândia.'],
    ],
    [
      'Cultura',
      'O centro histórico de São Luís é Patrimônio Mundial desde 1997, pelo casario dos séculos XVIII e XIX com azulejos. O Complexo Cultural do Bumba Meu Boi do Maranhão é Patrimônio Cultural Imaterial da Humanidade desde 2019; seus sotaques mais citados são matraca, zabumba, orquestra, baixada e costa de mão. O Tambor de Crioula é patrimônio cultural do Brasil desde 2007. Somam-se a Festa do Divino, em Alcântara, o Tambor de Mina, o cacuriá e o reggae.',
      ['Centro histórico: 1997. Bumba meu boi: 2019. Lençóis: 2024.'],
    ],
  ],
  tabela: {
    titulo: 'Lugar e atividade',
    colunas: ['Município ou área', 'Atividade principal', 'Ligação'],
    linhas: [
      ['Balsas', 'Soja', 'Matopiba'],
      ['Açailândia', 'Ferro-gusa e pecuária', 'Encontro das ferrovias'],
      ['São Luís', 'Porto e alumínio', 'Itaqui e Ponta da Madeira'],
      ['Imperatriz', 'Comércio e celulose', 'BR-010 e rio Tocantins'],
      ['Alcântara', 'Lançamento de foguetes', 'Comunidades quilombolas'],
    ],
  },
  mnemonicos: [
    ['97-07-19-24', 'Centro histórico, Tambor de Crioula, Bumba meu boi e Lençóis', 'A ordem dos reconhecimentos culturais e naturais.'],
    ['CARAJÁS → MADEIRA', 'A ferrovia de Carajás termina na Ponta da Madeira', 'Não termina no Itaqui, que é o porto público.'],
  ],
  dicas: ['Associe produto e município; a banca troca Balsas por Açailândia.', 'Itaqui é público; Ponta da Madeira é terminal privado.'],
  pegadinhas: [
    ['A BR-010 passa por Imperatriz.', 'Colocar ali a BR-135.'],
    ['Bumba meu boi é título de 2019.', 'Atribuir-lhe o título de 1997.'],
    ['O gás natural sai da Bacia do Parnaíba.', 'Dizer que vem do pré-sal.'],
  ],
  armadilha: 'Dizer que a economia estadual é majoritariamente industrial: serviços e setor público pesam mais.',
  exemplo: {
    titulo: 'Rota da soja',
    cenario: 'Um caminhão sai de Balsas com soja para exportação pelo porto do Itaqui.',
    passos: ['A produção vem do cerrado do sul, no Matopiba.', 'Parte segue por rodovia até terminal da Norte-Sul.', 'A carga chega ao Itaqui, porto público de São Luís.'],
    conclusao: 'O minério faz caminho diferente: usa a ferrovia de Carajás até a Ponta da Madeira.',
  },
  quiz: [
    ['Qual cidade é polo da soja no Maranhão?', ['Caxias', 'Balsas', 'Bacabal', 'Barreirinhas'], 1, 'Balsas, no cerrado do sul, dentro do Matopiba.'],
    ['Onde a Ferrovia Norte-Sul se liga à de Carajás?', ['Imperatriz', 'Açailândia', 'Santa Inês', 'Estreito'], 1, 'Em Açailândia.'],
  ],
});

export const AULA_MA_ORGANIZACAO = aula({
  id: 'ma-lei-organizacao-pmma-cbmma',
  titulo: 'Organização Básica da PMMA (Lei 12.896/2026) e do CBMMA (Lei 10.230/2015)',
  subtitulo: 'Natureza, subordinação, competências, órgãos de direção, apoio e execução e mudanças de 2026',
  disciplina: 'direito-militar-estadual',
  base: [
    'Lei estadual nº 12.896/2026, com o texto da Medida Provisória nº 542/2026, que lhe deu origem',
    'Lei estadual nº 10.230/2015, alterada pela Lei nº 12.898/2026',
    'CF, art. 144, §§ 5º e 6º, e Lei nº 14.751/2023',
  ],
  resumo:
    'As duas leis respondem às mesmas perguntas: o que a corporação é, a quem se subordina, o que faz e como se organiza. As respostas são parecidas, e as diferenças viram questão: a PMMA tem órgãos de assessoramento; o CBMMA é o órgão central da Defesa Civil estadual.',
  secoes: [
    [
      'O que é a PMMA e a quem responde',
      'A PMMA é instituição militar permanente, exclusiva e típica de Estado, força auxiliar e reserva do Exército, essencial à Justiça Militar do estado e organizada com base na hierarquia e na disciplina. É órgão da administração direta, de regime especial. Subordina-se ao Governador e vincula-se à Secretaria de Estado da Segurança Pública. Segue os princípios e as diretrizes da Lei nº 14.751/2023.',
      ['Subordinação: Governador. Vinculação: Secretaria da Segurança Pública.'],
    ],
    [
      'O que a PMMA faz',
      'Executa com exclusividade, ressalvadas as missões das Forças Armadas, o policiamento ostensivo fardado. Atua de modo preventivo, como força de dissuasão, e repressivo, antes do eventual emprego das Forças Armadas. Exerce a polícia judiciária militar do estado, a polícia ostensiva rodoviária e de trânsito e a proteção ambiental ostensiva. Produz inteligência, realiza correições, mantém ensino próprio e atende a requisições do Poder Judiciário. Pode cooperar com a formação de outras instituições, mas é vedado dar treinamento militar a instituições civis.',
      ['Treinamento militar para instituição civil é proibido.'],
    ],
    [
      'Estrutura da PMMA',
      'São quatro grupos: órgãos de direção, de assessoramento, de apoio e de execução. A direção geral reúne Comando-Geral, Subcomando-Geral e Estado-Maior Geral; a setorial, Diretorias e Grandes Comandos. O assessoramento inclui Alto Comando, Fórum Consultivo, Ajudância-Geral, Controladoria e Ouvidoria. O Comandante-Geral é nomeado pelo Governador entre coronéis da ativa do Quadro de Oficiais de Estado-Maior com Curso de Comando e Estado-Maior. Tem até 60 dias após a nomeação para apresentar o Plano de Comando e deve divulgar relatório anual com dados sobre letalidade e vitimização, de policiais e de civis. As unidades operacionais são batalhões, regimentos, companhias independentes e esquadrões.',
      ['Plano de Comando: até 60 dias.', 'O substituto imediato do Comandante-Geral é o Subcomandante-Geral.'],
    ],
    [
      'CBMMA: natureza e competências',
      'O CBMMA é força auxiliar e reserva do Exército, instituição permanente e regular e órgão central do Sistema Estadual de Proteção e Defesa Civil. Socorre em inundações, deslizamentos e desabamentos; faz busca e salvamento, prevenção em meio aquático, atendimento pré-hospitalar e perícia de incêndio. Exerce polícia administrativa na segurança contra incêndio e pânico, podendo embargar e interditar. Fiscaliza a formação de guarda-vidas. Em 2026, a Lei nº 12.898 acrescentou a terapia assistida com cães.',
      ['Órgão central da Defesa Civil estadual: CBMMA.'],
    ],
    [
      'CBMMA: estrutura',
      'São três grupos: direção, apoio e execução. A direção planeja, aciona e fiscaliza; o apoio cuida das atividades-meio; a execução realiza a atividade-fim. O Comandante-Geral subordina-se ao Governador, comandante superior da corporação. A execução inclui o Comando Operacional, batalhões e companhias independentes. O Posto de Bombeiros é a menor unidade operacional. Na redação de 2015, o Comandante Adjunto acumulava a chefia do Estado-Maior Geral; em 2026 a lei separou as duas funções. A academia Josué Montello vincula-se academicamente à UEMA.',
      ['Desde 2026, Comandante Adjunto e Chefe do Estado-Maior Geral são funções distintas.'],
    ],
  ],
  tabela: {
    titulo: 'PMMA x CBMMA',
    colunas: ['Ponto', 'PMMA', 'CBMMA'],
    linhas: [
      ['Lei', '12.896/2026', '10.230/2015, alterada pela 12.898/2026'],
      ['Grupos de órgãos', 'Direção, assessoramento, apoio e execução', 'Direção, apoio e execução'],
      ['Missão própria', 'Polícia ostensiva', 'Incêndio, salvamento e Defesa Civil'],
      ['Menor unidade citada', 'Grupo PM, em destacamento', 'Posto de Bombeiros'],
      ['Subordinação', 'Governador', 'Governador'],
    ],
  },
  mnemonicos: [
    ['DAAE', 'Direção, Assessoramento, Apoio, Execução', 'Os quatro grupos da PMMA. No CBMMA, tire o assessoramento: DAE.'],
    ['CSE', 'Comando, Subcomando, Estado-Maior', 'Direção geral da PMMA, na ordem de substituição.'],
  ],
  dicas: ['Subordinar e vincular são verbos diferentes: a banca troca o Governador pelo Secretário.', 'Confira a redação de 2026 antes de usar apostila antiga do CBMMA.'],
  pegadinhas: [
    ['A PMMA vincula-se à Secretaria.', 'Dizer que se subordina hierarquicamente ao Secretário.'],
    ['O Subcomandante é indicado pelo Comandante-Geral e nomeado pelo Governador.', 'Afirmar que o Comandante-Geral nomeia o Subcomandante.'],
    ['Diretorias são direção setorial.', 'Colocá-las como órgão de execução.'],
  ],
  armadilha: 'Estudar o CBMMA só pela lei de 2015: a separação entre Comandante Adjunto e Chefe do Estado-Maior é de 2026.',
  exemplo: {
    titulo: 'Quem assume',
    cenario: 'O Comandante-Geral da PMMA entra em licença. A questão pergunta quem o substitui.',
    passos: ['O substituto imediato é o Subcomandante-Geral.', 'O Chefe do Estado-Maior Geral substitui o Subcomandante.', 'O Corregedor-Geral vem depois na sequência.'],
    conclusao: 'Comandante → Subcomandante → Chefe do Estado-Maior → Corregedor-Geral.',
  },
  quiz: [
    ['Qual é o órgão central do Sistema Estadual de Proteção e Defesa Civil no Maranhão?', ['PMMA', 'CBMMA', 'Casa Civil', 'SEMA'], 1, 'Art. 1º da Lei nº 10.230/2015.'],
    ['Em quanto tempo o Comandante-Geral da PMMA apresenta o Plano de Comando?', ['30 dias', '60 dias', '90 dias', '120 dias'], 1, 'Até 60 dias após a nomeação (art. 9º).'],
  ],
});

export const AULA_MA_INCENDIO = aula({
  id: 'ma-lei-11390-incendio',
  titulo: 'Segurança contra Incêndio no Maranhão (Lei nº 11.390/2020)',
  subtitulo: 'Objetivos, aplicação, medidas, certificação, fiscalização e sanções do regulamento estadual',
  disciplina: 'aph-incendio',
  base: ['Lei estadual nº 11.390/2020, arts. 2º a 38', 'Lei nº 13.425/2017', 'Portaria CBMMA nº 122/2022'],
  resumo:
    'É o regulamento que o CBMMA aplica nas vistorias. Domine quem responde por quê (corporação, responsável técnico e proprietário), quais imóveis ficam de fora e quais são as quatro sanções.',
  secoes: [
    [
      'Objetivos e alcance',
      'O primeiro objetivo é proteger, com prioridade, a vida dos ocupantes. Vêm depois restringir o surgimento e a propagação do fogo, dar meios de controle e extinção, viabilizar o atendimento de emergências, permitir a continuidade dos serviços e fomentar cultura de prevenção. A lei vale em todo o estado, na construção, na reforma que altere o leiaute, na mudança de uso, na ampliação de área, no aumento de altura e na regularização. Ficam fora as edificações exclusivamente unifamiliares e a residência unifamiliar no pavimento superior.',
      ['Casa de uma só família está excluída.'],
    ],
    [
      'Quem responde por quê',
      'O CBMMA estuda, analisa, elabora normas, fiscaliza e promove educação pública. Verifica o funcionamento dos sistemas de forma visual e por amostragem e não responde por instalação, manutenção ou uso indevido. O responsável técnico dimensiona e instala as medidas. O proprietário ou usuário usa o imóvel conforme a certificação, faz manutenção e testes, treina ocupantes e mantém brigada e plano de emergência quando exigidos.',
      ['Manutenção é dever do proprietário ou usuário.'],
    ],
    [
      'Medidas e parâmetros',
      'Definem as exigências: ocupação ou uso, altura, carga de incêndio, área construída, lotação e riscos específicos. A lista de medidas inclui acesso de viatura, isolamento de risco, compartimentação, controle de acabamento, saídas de emergência, brigada, iluminação, detecção, alarme, sinalização, extintores, hidrantes e mangotinhos, chuveiros automáticos e proteção contra descargas atmosféricas. Subsolo só de estacionamento não entra na altura; mezanino de até um terço do pavimento, limitado a 250 m², também não.',
      ['Seis parâmetros: uso, altura, carga, área, lotação e risco.'],
    ],
    [
      'Certificação',
      'A certificação sai quando as medidas estão executadas conforme o processo aprovado, com validade fixada em norma técnica. Imóveis de baixo e médio risco têm procedimento simplificado. Irregularidade descoberta depois abre, de ofício, processo de cassação. O Termo de Autorização para Adequação é excepcional: dá prazo para ajuste, com avaliação de risco, medidas compensatórias e cronograma, por Comissão Técnica. Evento temporário precisa ser regularizado antes de começar. Micro e pequenas empresas e MEI têm tratamento simplificado e fiscalização prioritariamente orientadora.',
      ['Fiscalização orientadora não significa isenção.'],
    ],
    [
      'Fiscalização e sanções',
      'A vistoria ocorre a pedido ou de ofício, e o agente pode entrar no local, sem interromper a atividade. Constatada a irregularidade, há notificação com prazo. Se não for cumprida, abre-se processo, com contraditório. As sanções são advertência, multa, interdição e embargo. A multa pode se somar às demais e não dispensa a correção. Interdição e embargo são exigíveis de imediato quando houver risco de dano grave ou irreparável. Cabe recurso administrativo dentro da corporação.',
      ['Risco grave: interdição imediata.'],
    ],
  ],
  tabela: {
    titulo: 'Responsabilidades',
    colunas: ['Quem', 'Responde por', 'Não responde por'],
    linhas: [
      ['CBMMA', 'Normas, análise, vistoria e sanção', 'Instalação e manutenção'],
      ['Responsável técnico', 'Dimensionar e instalar', 'Uso do imóvel'],
      ['Proprietário ou usuário', 'Uso correto, manutenção e treino', 'Elaborar norma técnica'],
    ],
  },
  mnemonicos: [
    ['AMIE', 'Advertência, Multa, Interdição, Embargo', 'As quatro sanções do art. 34.'],
    ['O-A-C-A-L-E', 'Ocupação, Altura, Carga, Área, Lotação, Específicos', 'Parâmetros do art. 19.'],
  ],
  dicas: ['Embargo combina com obra; interdição, com uso do local.', 'Leia se a questão fala da lei federal (100 pessoas) ou da estadual.'],
  pegadinhas: [
    ['Pagar a multa não dispensa a correção.', 'Dizer que o pagamento encerra a obrigação.'],
    ['A verificação do CBMMA é por amostragem.', 'Afirmar que garante todos os equipamentos.'],
    ['A cassação começa de ofício.', 'Exigir denúncia.'],
  ],
  armadilha: 'Dizer que a interdição sempre exige processo prévio: com risco grave, ela é imediata.',
  exemplo: {
    titulo: 'Vistoria em loja',
    cenario: 'Uma microempresa tem extintor vencido, sem risco grave. O agente encontra a falha na primeira visita.',
    passos: ['O tratamento é prioritariamente orientador.', 'O agente notifica e fixa prazo.', 'Sem correção, abre processo para sancionar.'],
    conclusao: 'A sanção vem depois da notificação descumprida, com contraditório.',
  },
  quiz: [
    ['Quem responde pela manutenção dos equipamentos de combate a incêndio?', ['Corpo de Bombeiros', 'Prefeitura', 'Proprietário ou usuário', 'Fabricante'], 2, 'O CBMMA verifica por amostragem, mas não responde por manutenção nem uso indevido.'],
    ['Qual imóvel está fora do regulamento?', ['Escola', 'Loja térrea', 'Casa unifamiliar', 'Prédio residencial'], 2, 'O art. 4º, § 1º, exclui a edificação exclusivamente unifamiliar.'],
  ],
});
