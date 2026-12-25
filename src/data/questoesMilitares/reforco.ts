import { PLANALTO, type BateriaDeAula } from '../baterias';

const IBGE = (uf: string, nome: string): [string, string] => [`IBGE Cidades e Estados: ${nome}`, `https://www.ibge.gov.br/cidades-e-estados/${uf}.html`];
const BNCC: [string, string] = ['Base Nacional Comum Curricular · Ensino Médio', 'https://basenacionalcomum.mec.gov.br/'];

/** Questões que completam os tópicos com menos de dez itens de treino. */
export const BATERIAS_REFORCO: BateriaDeAula[] = [
  {
    aula: 'red-dissertacao-policial-cebraspe', disciplina: 'portugues',
    fonte: ['Manual de Redação da Presidência da República, 3ª edição', 'https://www4.planalto.gov.br/centrodeestudos/assuntos/manual-de-redacao-da-presidencia-da-republica'],
    itens: [
      ['No texto dissertativo-argumentativo, a tese é a posição que o autor defende sobre o tema.', 'C', 'Ela costuma aparecer na introdução e orienta os argumentos do desenvolvimento.'],
      ['O tópico frasal resume, no fim da redação, todos os argumentos usados.', 'E', 'Tópico frasal é a frase que apresenta a ideia central de cada parágrafo, em geral no início dele. Quem retoma o conjunto é a conclusão.'],
      ['Copiar trechos dos textos motivadores fortalece a argumentação e aumenta a nota.', 'E', 'Trecho copiado não mostra autoria e pode ser desconsiderado na contagem de linhas. O texto motivador serve de ponto de partida.'],
      ['Responder a todos os tópicos do comando é parte da nota de conteúdo.', 'C', 'O espelho distribui pontos por tópico. Deixar um deles de fora derruba a nota, mesmo com português correto.'],
      ['A expressão “no entanto”, no início de um parágrafo, anuncia uma ideia de conclusão.', 'E', 'Ela indica oposição. Para concluir, usam-se “portanto”, “assim” ou “dessa forma”.'],
      ['Fugir do tema é falha mais grave do que desenvolver mal um argumento.', 'C', 'A fuga ao tema costuma zerar a prova. O argumento fraco apenas perde pontos.'],
      ['Assinar a folha definitiva fora do campo próprio é permitido, desde que o nome fique legível.', 'E', 'Qualquer identificação fora do local indicado costuma anular a prova, conforme as regras dos editais.'],
    ],
    multiplas: [
      { comando: 'O tema é “O papel da polícia comunitária na prevenção da violência”. A tese mais adequada é:', certa: 'A aproximação entre polícia e moradores melhora a prevenção, porque amplia a confiança e a troca de informações.', erradas: [['A polícia comunitária é um tema muito discutido nos dias de hoje.', 'É uma constatação genérica, sem posição a defender.'], ['Existem vários tipos de policiamento no Brasil.', 'Informa, mas não responde ao tema.'], ['Neste texto, vou falar sobre a polícia comunitária.', 'Anuncia o assunto em primeira pessoa, sem tese.'], ['A violência existe desde os primórdios da humanidade.', 'É frase genérica, sem posição sobre o tema.']], comentario: 'A boa tese toma posição e já indica os motivos que serão desenvolvidos.' },
      { comando: 'Em qual frase há erro que costuma ser descontado na prova escrita?', certa: 'Os policiais que atuam na fronteira, enfrentam longas distâncias.', erradas: [['Os policiais, que são servidores públicos, têm deveres legais.', 'A oração explicativa fica entre vírgulas.'], ['Na fronteira, os policiais enfrentam longas distâncias.', 'O adjunto adverbial deslocado aceita vírgula.'], ['Enfrentam longas distâncias os policiais da fronteira.', 'É ordem inversa, sem vírgula entre verbo e sujeito.'], ['Os policiais da fronteira enfrentam, todos os dias, longas distâncias.', 'As vírgulas isolam corretamente o adjunto adverbial.']], comentario: 'Não se separa o sujeito do verbo com vírgula. A oração restritiva faz parte do sujeito.' },
      { comando: 'Para substituir “onde” em “uma situação onde o diálogo falhou”, a forma correta é:', certa: 'em que.', erradas: [['aonde.', 'Indica movimento para um lugar.'], ['cujo.', 'Indica posse.'], ['de que.', 'A preposição não é pedida pelo contexto.'], ['que.', 'Falta a preposição exigida pela ideia de lugar figurado.']], comentario: '“Onde” só retoma lugar físico. Para situações e ideias, usa-se “em que” ou “na qual”.' },
    ],
  },
  {
    aula: 'cbm-teoria-fogo-classes-extintores', disciplina: 'aph-incendio',
    fonte: ['Lei nº 13.425/2017 e normas técnicas dos Corpos de Bombeiros', `${PLANALTO}_ato2015-2018/2017/lei/l13425.htm`],
    itens: [
      ['O tetraedro do fogo acrescenta a reação em cadeia aos três elementos do triângulo do fogo.', 'C', 'Os quatro elementos são combustível, comburente, calor e reação em cadeia.'],
      ['Ponto de fulgor é a temperatura em que o combustível libera vapores que se inflamam com uma fonte externa, mas a chama não se mantém.', 'C', 'Quando a chama se mantém após a retirada da fonte, trata-se do ponto de combustão.'],
      ['A convecção é a transmissão de calor pelo contato direto entre corpos sólidos.', 'E', 'O contato direto é condução. Convecção é a transmissão pelo movimento de gases e líquidos aquecidos.'],
    ],
    multiplas: [
      { comando: 'Um incêndio em magnésio, metal combustível, pertence à classe:', certa: 'D.', erradas: [['A.', 'Classe A é de sólidos que deixam brasa e cinza, como madeira e papel.'], ['B.', 'Classe B é de líquidos e gases inflamáveis.'], ['K.', 'Classe K é de óleos e gorduras de cozinha.'], ['C.', 'Reúne equipamentos elétricos energizados.']], comentario: 'Metais como magnésio e titânio exigem pó químico especial. Água pode provocar reação violenta.' },
      { comando: 'O fenômeno em que todos os materiais de um ambiente entram em ignição quase ao mesmo tempo é o:', certa: 'flashover.', erradas: [['backdraft.', 'É a explosão causada pela entrada súbita de ar em ambiente com pouco oxigênio.'], ['boil over.', 'É a ejeção de líquido inflamável com água acumulada no fundo do tanque.'], ['BLEVE.', 'É a explosão de recipiente com líquido em ebulição sob pressão.'], ['slop over.', 'É o transbordo ao jogar água em líquido quente.']], comentario: 'Também chamado de ignição generalizada, resulta do calor acumulado e da liberação de gases combustíveis.' },
    ],
  },
  {
    aula: 'cbm-aph-xabcde-rcp-queimaduras', disciplina: 'aph-incendio',
    fonte: ['Ministério da Saúde: protocolos de suporte básico de vida do SAMU 192', 'https://www.gov.br/saude/pt-br/composicao/saes/samu-192'],
    itens: [
      ['No XABCDE, a letra D corresponde à avaliação neurológica.', 'C', 'X é hemorragia grave, A via aérea com proteção da coluna, B respiração, C circulação, D neurológico e E exposição.'],
      ['A Escala de Coma de Glasgow vai de 0 a 15 pontos.', 'E', 'O menor valor é 3, porque cada um dos três componentes começa em 1. A avaliação da pupila pode ser descontada à parte.'],
      ['A frequência das compressões torácicas em adulto deve ser de 100 a 120 por minuto.', 'C', 'A profundidade recomendada é de pelo menos 5 cm, sem passar de 6 cm, com retorno completo do tórax.'],
    ],
    multiplas: [
      { comando: 'Queimadura com bolhas, muito dolorosa, que atinge a epiderme e parte da derme é classificada como de:', certa: 'segundo grau.', erradas: [['primeiro grau.', 'Atinge só a epiderme, com vermelhidão e sem bolhas.'], ['terceiro grau.', 'Atinge toda a espessura da pele e costuma doer menos, pela destruição dos nervos.'], ['quarto grau.', 'Atinge músculos e ossos.'], ['quinto grau.', 'Não é classificação usada no atendimento.']], comentario: 'As bolhas são o sinal típico do segundo grau e não devem ser estouradas.' },
      { comando: 'Um adulto consciente está engasgado e não consegue tossir nem falar. Segundo a diretriz de 2025 da American Heart Association, o socorrista deve:', certa: 'alternar cinco golpes nas costas e cinco compressões abdominais.', erradas: [['oferecer água.', 'Pode piorar a obstrução.'], ['esperar que ele desmaie para agir.', 'A demora leva à parada cardiorrespiratória.'], ['procurar o objeto às cegas com o dedo.', 'O objeto pode ser empurrado para mais fundo.'], ['iniciar respiração boca a boca.', 'O ar não passa pela obstrução.']], comentario: 'Repete-se a sequência até o objeto sair. Se a pessoa ficar inconsciente, começa a RCP. Provas anteriores a 2025 pediam só a manobra de Heimlich, isto é, as compressões abdominais.' },
    ],
  },
  {
    aula: 'cbm-salvamento-defesa-civil-12608', disciplina: 'aph-incendio',
    fonte: ['Lei nº 12.608/2012', `${PLANALTO}_ato2011-2014/2012/lei/l12608.htm`],
    itens: [
      ['A Lei nº 12.608/2012 instituiu a Política Nacional de Proteção e Defesa Civil.', 'C', 'Ela também trata do sistema nacional, o SINPDEC, e do conselho nacional, o CONPDEC.'],
      ['É dever da União, dos estados, do Distrito Federal e dos municípios adotar as medidas necessárias à redução dos riscos de desastre.', 'C', 'É o art. 2º da lei. As medidas podem ter a colaboração de entidades públicas ou privadas e da sociedade.'],
    ],
    multiplas: [
      { comando: 'Compete aos municípios, segundo a Lei nº 12.608/2012:', certa: 'identificar e mapear as áreas de risco de desastres.', erradas: [['instituir o Plano Nacional de Proteção e Defesa Civil.', 'É competência da União.'], ['coordenar o SINPDEC em âmbito nacional.', 'É competência da União.'], ['legislar sobre normas gerais de defesa civil.', 'A Constituição reserva à União legislar sobre defesa civil.'], ['decretar estado de defesa em caso de enchente.', 'É ato do Presidente da República.']], comentario: 'O art. 8º lista as competências municipais, como mapear áreas de risco, fiscalizar e vedar novas ocupações nelas.' },
      { comando: 'Construir muro de contenção em encosta já ocupada, para reduzir o impacto de um deslizamento, é ação de:', certa: 'mitigação.', erradas: [['resposta.', 'Resposta é o socorro durante ou logo após o evento.'], ['recuperação.', 'Recuperação é a reconstrução depois do desastre.'], ['preparação.', 'Preparação é treinar, planejar e alertar.'], ['busca e salvamento.', 'Atua depois do desastre, e não antes.']], comentario: 'Mitigar é diminuir os efeitos de um risco que não foi eliminado.' },
    ],
  },
  {
    aula: 'bio-genetica-evolucao', disciplina: 'biologia', fonte: BNCC,
    itens: [
      ['No cruzamento de dois heterozigotos (Aa × Aa), a probabilidade de nascer um indivíduo aa é de 25%.', 'C', 'As combinações são AA, Aa, Aa e aa: uma em quatro.'],
      ['Uma pessoa de sangue tipo O negativo pode receber sangue de qualquer doador.', 'E', 'Ela é doadora universal, mas só recebe de O negativo.'],
      ['Para Darwin, o ambiente seleciona os indivíduos com características mais vantajosas entre as variações existentes.', 'C', 'É a seleção natural. A ideia de uso e desuso é de Lamarck.'],
    ],
    multiplas: [
      { comando: 'O daltonismo é mais comum em homens porque o gene envolvido:', certa: 'é recessivo e está no cromossomo X.', erradas: [['é dominante e está no cromossomo Y.', 'O gene não está no Y.'], ['está em cromossomo autossômico.', 'Se estivesse, a frequência seria igual nos dois sexos.'], ['depende da alimentação na infância.', 'A causa é genética.'], ['surge por mutação ao longo da vida adulta.', 'A forma comum é hereditária.']], comentario: 'O homem tem um só X e manifesta a característica com uma única cópia do gene.' },
      { comando: 'Asas de aves e asas de insetos têm a mesma função e origem embrionária diferente. São órgãos:', certa: 'análogos.', erradas: [['homólogos.', 'Homólogos têm a mesma origem, com função igual ou não.'], ['vestigiais.', 'São estruturas reduzidas, com pouca função.'], ['rudimentares.', 'Equivale a vestigiais.'], ['atrofiados.', 'O termo se refere à perda de função.']], comentario: 'A analogia resulta da convergência adaptativa.' },
    ],
  },
  {
    aula: 'to-colonizacao-movimentos-separatistas', disciplina: 'geohistoria-tocantins', fonte: IBGE('to', 'Tocantins'),
    itens: [
      ['O norte de Goiás, atual Tocantins, foi ocupado no século XVIII com a mineração do ouro.', 'C', 'Arraiais como Natividade e Almas surgiram nesse período.'],
      ['Joaquim Teotônio Segurado foi o primeiro governador do estado do Tocantins, em 1989.', 'E', 'Ele liderou o movimento separatista de 1821. O primeiro governador do estado foi Siqueira Campos.'],
      ['Os separatistas do norte goiano reclamavam do abandono e dos impostos cobrados pela capitania.', 'C', 'A distância da capital e a falta de investimentos alimentaram a ideia de autonomia.'],
    ],
    multiplas: [
      { comando: 'Depois da queda da mineração, a economia do norte goiano se apoiou em:', certa: 'pecuária e agricultura de subsistência.', erradas: [['indústria automobilística.', 'Não houve esse polo na região.'], ['cafeicultura de exportação.', 'O café se concentrou no Sudeste.'], ['extração de petróleo.', 'Não há produção relevante na área.'], ['mineração de carvão.', 'Não foi atividade da região.']], comentario: 'O rio Tocantins servia de rota de comércio com o Pará.' },
    ],
  },
  {
    aula: 'to-criacao-palmas-organizacao-politica', disciplina: 'geohistoria-tocantins', fonte: IBGE('to', 'Tocantins'),
    itens: [
      ['O estado do Tocantins foi criado pela Constituição de 1988, por desmembramento do norte de Goiás.', 'C', 'É o art. 13 do Ato das Disposições Constitucionais Transitórias.'],
      ['Miracema do Tocantins foi a capital provisória do estado.', 'C', 'Palmas foi planejada e recebeu a sede do governo em 1990.'],
    ],
    multiplas: [
      { comando: 'O primeiro governador do Tocantins foi:', certa: 'José Wilson Siqueira Campos.', erradas: [['Joaquim Teotônio Segurado.', 'Liderou o movimento separatista do século XIX.'], ['Moisés Avelino.', 'Foi o segundo governador.'], ['Feliciano Machado Braga.', 'Era juiz e participou do movimento autonomista dos anos 1950.'], ['Marcelo Miranda.', 'Governou o estado só a partir de 2003.']], comentario: 'Siqueira Campos defendeu a criação do estado no Congresso e foi eleito em 1988.' },
    ],
  },
  {
    aula: 'to-geografia-cerrado-hidrografia', disciplina: 'geohistoria-tocantins', fonte: IBGE('to', 'Tocantins'),
    itens: [
      ['A Ilha do Bananal, formada pelos rios Araguaia e Javaés, é considerada a maior ilha fluvial do mundo.', 'C', 'Ali ficam o Parque Nacional do Araguaia e terras indígenas.'],
      ['O clima do Tocantins tem chuva bem distribuída durante todo o ano, sem estação seca.', 'E', 'O clima é tropical, com verão chuvoso e inverno seco, de maio a setembro.'],
    ],
    multiplas: [
      { comando: 'O Jalapão, com dunas, fervedouros e chapadas, fica em qual parte do Tocantins?', certa: 'No leste.', erradas: [['No extremo norte.', 'O extremo norte é o Bico do Papagaio.'], ['No oeste.', 'No oeste ficam o Araguaia e o Cantão.'], ['No sudoeste.', 'Ali fica a Ilha do Bananal.'], ['Na região da capital.', 'O Jalapão fica longe de Palmas, mais a leste.']], comentario: 'O parque estadual tem sede em Mateiros, perto das divisas com Bahia, Piauí e Maranhão.' },
    ],
  },
  {
    aula: 'to-sociedade-cultura-povos-indigenas', disciplina: 'geohistoria-tocantins', fonte: IBGE('to', 'Tocantins'),
    itens: [
      ['Os povos Xerente, Krahô e Apinajé vivem no Tocantins.', 'C', 'Também vivem no estado Karajá, Javaé, Xambioá e Krahô-Kanela.'],
      ['O capim-dourado pode ser colhido em qualquer época do ano no Jalapão.', 'E', 'A colheita é regulada e ocorre a partir de setembro, depois da maturação das sementes, para a planta se renovar.'],
    ],
    multiplas: [],
  },
  {
    aula: 'historia-geo-ceara', disciplina: 'geohistoria-militar', fonte: IBGE('ce', 'Ceará'),
    itens: [
      ['O Ceará só se separou administrativamente de Pernambuco em 1799.', 'C', 'Até então, a capitania era subordinada à de Pernambuco.'],
      ['A Confederação do Equador não teve participação cearense.', 'E', 'Houve adesão da província, com líderes como Tristão Gonçalves, morto em 1824, e Padre Mororó, executado em 1825.'],
      ['O sertão cearense tem clima semiárido e vegetação de Caatinga.', 'C', 'As serras úmidas, como Baturité e Ibiapaba, são exceções.'],
    ],
    multiplas: [
      { comando: 'A comunidade do Caldeirão, no Cariri, destruída nos anos 1930, era liderada por:', certa: 'beato José Lourenço.', erradas: [['Antônio Conselheiro.', 'Liderou Canudos, na Bahia.'], ['Padre Cícero.', 'Cedeu a terra, mas não chefiava a comunidade.'], ['Delmiro Gouveia.', 'Foi industrial em Alagoas.'], ['Frei Damião.', 'Foi missionário capuchinho, sem ligação com o Caldeirão.']], comentario: 'O Caldeirão da Santa Cruz do Deserto vivia do trabalho coletivo e foi atacado por forças do governo.' },
    ],
  },
  {
    aula: 'codigo-disciplinar-ceara-13407', disciplina: 'direito-militar-estadual',
    fonte: ['Lei estadual nº 13.407/2003 (Ceará)', 'https://www2.al.ce.gov.br/legislativo/legislacao5/leis2003/13407.htm'],
    itens: [
      ['No Código Disciplinar do Ceará, a classificação do comportamento se aplica apenas às praças.', 'C', 'Vai de excelente a mau. O oficial não recebe essa classificação.'],
      ['Ao ingressar na corporação cearense, a praça é classificada no comportamento excelente.', 'E', 'A classificação inicial é bom. O excelente depende de anos sem punição.'],
    ],
    multiplas: [
      { comando: 'O recurso dirigido à própria autoridade que aplicou a punição, para que a reveja, é:', certa: 'a reconsideração de ato.', erradas: [['o recurso hierárquico.', 'É dirigido à autoridade superior.'], ['a revisão criminal.', 'É ação contra condenação penal transitada em julgado.'], ['o habeas corpus.', 'É ação judicial que protege a liberdade de locomoção.'], ['o mandado de segurança.', 'É ação judicial.']], comentario: 'A mesma autoridade examina o pedido. Só depois cabe o recurso à instância superior.' },
    ],
  },
  {
    aula: 'historia-geo-piaui', disciplina: 'geohistoria-militar', fonte: IBGE('pi', 'Piauí'),
    itens: [
      ['A ocupação do Piauí se deu do interior para o litoral, com fazendas de gado.', 'C', 'Domingos Afonso Mafrense instalou dezenas de fazendas no sul do atual estado.'],
      ['O litoral do Piauí é o menor entre os estados banhados pelo mar.', 'C', 'Tem cerca de 66 km e inclui parte do Delta do Parnaíba.'],
      ['O Piauí faz divisa com o Pará.', 'E', 'Os vizinhos são Maranhão, Ceará, Pernambuco, Bahia e Tocantins.'],
    ],
    multiplas: [
      { comando: 'A nova fronteira agrícola da soja no Piauí fica:', certa: 'no sudoeste, em Uruçuí e Bom Jesus.', erradas: [['no litoral, em Parnaíba.', 'Ali predominam turismo, comércio e pesca.'], ['no entorno de Teresina.', 'A capital concentra comércio e serviços.'], ['na região de Picos.', 'Destaca-se pelo mel e pelo comércio.'], ['no norte, em Piripiri.', 'A fronteira agrícola está no Cerrado do sudoeste.']], comentario: 'O sudoeste piauiense integra o Matopiba. Resposta completa: no sudoeste, em áreas de Cerrado como Uruçuí e Bom Jesus.' },
    ],
  },
  {
    aula: 'le-espanhol-instrumental-prf', disciplina: 'lingua-estrangeira',
    fonte: ['Real Academia Española: Diccionario de la lengua española', 'https://dle.rae.es/'],
    itens: [
      ['Em “La sopa estaba exquisita”, afirma-se que a sopa tinha gosto estranho.', 'E', '“Exquisito” significa delicioso, refinado. “Esquisito”, em português, corresponde a “raro” ou “extraño”.'],
      ['Em “Aunque llueva, saldremos”, a palavra “aunque” expressa concessão.', 'C', 'Equivale a “embora” ou “ainda que”: a chuva não impede a saída.'],
    ],
    multiplas: [
      { comando: 'Em “El agente llenó un vaso con agua”, a palavra “vaso” significa:', certa: 'copo.', erradas: [['jarro de flores.', 'Em espanhol, é “florero” ou “jarrón”.'], ['balde.', 'É “cubo” ou “balde”.'], ['garrafa.', 'É “botella”.'], ['bacia.', 'Em espanhol seria “palangana” ou “cuenca”, conforme o sentido.']], comentario: 'É um falso amigo: a palavra se parece com outra do português, mas tem sentido diferente.' },
      { comando: 'Em “El informe es largo”, o adjetivo “largo” significa:', certa: 'comprido, extenso.', erradas: [['de grande largura.', 'Largura, em espanhol, é expressa por “ancho”.'], ['difícil.', 'Não é o sentido da palavra.'], ['atrasado.', 'Seria “atrasado” ou “retrasado”.'], ['leve.', 'Em espanhol, “liviano” ou “ligero”.']], comentario: '“Largo” indica comprimento ou duração. O contrário é “corto”.' },
    ],
  },
];
