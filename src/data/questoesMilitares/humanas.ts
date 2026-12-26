import type { BateriaDeAula } from '../baterias';

const BNCC: [string, string] = ['Base Nacional Comum Curricular · Ensino Médio', 'https://basenacionalcomum.mec.gov.br/'];

export const BATERIAS_HUMANAS: BateriaDeAula[] = [
  {
    aula: 'port-literatura-escolas', disciplina: 'portugues',
    fonte: ['Academia Brasileira de Letras', 'https://www.academia.org.br/'],
    itens: [
      ['O Barroco brasileiro explora oposições, como corpo e alma, com antíteses e paradoxos.', 'C', 'Gregório de Matos e padre Antônio Vieira são os nomes mais importantes.'],
      ['O Arcadismo valoriza o conflito religioso e a linguagem rebuscada.', 'E', 'Essas marcas são do Barroco. O Arcadismo busca equilíbrio, simplicidade e vida no campo.'],
      ['A terceira geração romântica, ou condoreira, tem em Castro Alves a poesia de denúncia da escravidão.', 'C', 'O Navio Negreiro e Vozes d’África são exemplos.'],
      ['O Cortiço, de Aluísio Azevedo, é obra do Romantismo.', 'E', 'É romance naturalista: o meio e o instinto determinam as personagens.'],
      ['Memórias Póstumas de Brás Cubas, de Machado de Assis, é considerada o marco inicial do Realismo no Brasil.', 'C', 'A obra de Machado de Assis foi publicada em livro em 1881.'],
      ['O Parnasianismo defende o verso livre e a linguagem coloquial.', 'E', 'Essas são marcas do Modernismo de 1922. O Parnasianismo cultua a forma e a rima.'],
      ['O romance regionalista de 1930 denuncia problemas sociais, como a seca em Vidas Secas.', 'C', 'Graciliano Ramos, Rachel de Queiroz e José Lins do Rego fazem parte dessa geração.'],
    ],
    multiplas: [
      { comando: 'A valorização da musicalidade, da sugestão e do mistério, com autores como Cruz e Sousa, caracteriza o:', certa: 'Simbolismo.', erradas: [['Realismo.', 'Realismo analisa a sociedade com objetividade.'], ['Arcadismo.', 'Arcadismo busca clareza e equilíbrio.'], ['Naturalismo.', 'Naturalismo usa explicação científica.'], ['Barroco.', 'Marca-se pelo conflito e pela antítese, no século XVII.']], comentario: 'O Simbolismo reage à objetividade e trabalha com sinestesias e aliterações.' },
      { comando: 'Os Sertões, de Euclides da Cunha, pertence ao:', certa: 'Pré-Modernismo.', erradas: [['Romantismo indianista.', 'A obra não idealiza o indígena.'], ['Modernismo de 1922.', 'Foi publicada em 1902.'], ['Concretismo.', 'O movimento é dos anos 1950.'], ['Parnasianismo.', 'Foi movimento sobretudo de poesia formal.']], comentario: 'A obra narra a Guerra de Canudos e revela um Brasil desconhecido do litoral.' },
      { comando: 'O poema formado por dois quartetos e dois tercetos chama-se:', certa: 'soneto.', erradas: [['haicai.', 'O haicai tem três versos.'], ['ode.', 'A ode é definida pelo tom, não por 14 versos.'], ['epopeia.', 'É longo poema narrativo.'], ['cordel.', 'Usa em geral sextilhas, em folhetos populares.']], comentario: 'São 14 versos, forma preferida de clássicos e parnasianos.' },
    ],
  },
  {
    aula: 'hist-geral-antiga-moderna', disciplina: 'geohistoria-militar', fonte: BNCC,
    itens: [
      ['Na democracia ateniense, mulheres, escravizados e estrangeiros participavam da assembleia.', 'E', 'Só homens adultos, livres e filhos de atenienses eram cidadãos.'],
      ['A Lei das Doze Tábuas foi conquista dos plebeus na República romana.', 'C', 'As leis escritas reduziram o arbítrio dos patrícios na aplicação do costume.'],
      ['O servo medieval era propriedade do senhor e podia ser vendido como mercadoria.', 'E', 'Ele estava preso à terra e devia obrigações, mas não era propriedade, como o escravo.'],
      ['Lutero defendeu a salvação pela fé e criticou a venda de indulgências.', 'C', 'Suas teses de 1517 deram início à Reforma Protestante.'],
      ['Hobbes propôs a separação dos poderes para limitar o rei.', 'E', 'A tese é de Montesquieu. Hobbes defendeu um poder soberano forte para garantir a segurança.'],
      ['A Revolução Industrial começou na Inglaterra, no século XVIII, com destaque para a indústria têxtil.', 'C', 'Capital acumulado, carvão, mão de obra e colônias favoreceram o processo.'],
      ['A Declaração dos Direitos do Homem e do Cidadão é do governo de Napoleão.', 'E', 'É de agosto de 1789, na primeira fase da Revolução Francesa.'],
    ],
    multiplas: [
      { comando: 'O poder que a Igreja medieval, os nobres e as cidades dividiam passou, na Idade Moderna, a se concentrar no rei. Esse regime é o:', certa: 'absolutismo.', erradas: [['feudalismo.', 'No feudalismo, o poder era fragmentado.'], ['liberalismo.', 'O liberalismo limita o poder do Estado.'], ['parlamentarismo.', 'Submete o governo ao parlamento.'], ['anarquismo.', 'Rejeita o poder do Estado, em vez de concentrá-lo.']], comentario: 'O apoio da burguesia, que queria mercado unificado, e da nobreza, que queria privilégios, fortaleceu os reis.' },
      { comando: 'O contra-ataque da Igreja Católica à Reforma incluiu:', certa: 'o Concílio de Trento e a Companhia de Jesus.', erradas: [['a aceitação das 95 teses.', 'As teses foram condenadas.'], ['o fim da Inquisição.', 'Ela foi reforçada.'], ['a separação entre Igreja e Estado.', 'Isso é posterior e veio com o Iluminismo.'], ['a tradução livre da Bíblia por leigos.', 'Era bandeira dos reformadores.']], comentario: 'O Concílio reafirmou dogmas e disciplinou o clero. Os jesuítas atuaram no ensino e nas missões.' },
      { comando: 'Na Revolução Francesa, o período do Terror ocorreu durante:', certa: 'o governo jacobino.', erradas: [['a Assembleia dos Notáveis.', 'É anterior a 1789.'], ['o Diretório.', 'Veio depois da queda de Robespierre.'], ['o Consulado.', 'Já é o governo de Napoleão.'], ['o reinado de Luís XVIII.', 'É da Restauração, depois de 1814.']], comentario: 'Entre 1793 e 1794, sob Robespierre, houve execuções em massa e medidas populares, como o controle de preços.' },
    ],
  },
  {
    aula: 'hist-geral-contemporanea', disciplina: 'geohistoria-militar', fonte: BNCC,
    itens: [
      ['A Conferência de Berlim (1884–1885) definiu regras para a ocupação da África pelas potências europeias.', 'C', 'As fronteiras traçadas ignoraram povos e culturas locais.'],
      ['A Rússia lutou até o fim da Primeira Guerra Mundial ao lado da Entente.', 'E', 'Saiu depois da Revolução de 1917, com o Tratado de Brest-Litovsk, de 1918.'],
      ['O New Deal ampliou a intervenção do Estado na economia dos Estados Unidos.', 'C', 'Houve obras públicas, regulação dos bancos e proteção social.'],
      ['A Segunda Guerra Mundial começou na Europa com a invasão da Polônia pela Alemanha, em 1º de setembro de 1939.', 'C', 'Dias antes, Alemanha e União Soviética haviam assinado um pacto de não agressão.'],
      ['A Organização das Nações Unidas foi criada ao final da Primeira Guerra Mundial.', 'E', 'A ONU é de 1945. Depois da Primeira Guerra surgiu a Liga das Nações.'],
      ['Na Guerra Fria, Estados Unidos e União Soviética evitaram o confronto militar direto entre si.', 'C', 'A disputa ocorreu por áreas de influência, corrida armamentista e guerras em outros países.'],
      ['Glasnost foi a política de coletivização das terras adotada por Gorbatchov.', 'E', 'Glasnost foi a abertura política. A reforma econômica se chamou perestroika.'],
    ],
    multiplas: [
      { comando: 'O estopim da Primeira Guerra Mundial foi:', certa: 'o assassinato de Francisco Ferdinando.', erradas: [['a invasão da Polônia.', 'É o início da Segunda Guerra.'], ['o ataque a Pearl Harbor.', 'Ocorreu em 1941.'], ['a queda do czar.', 'Ocorreu em 1917, durante a guerra.'], ['a Revolução Industrial.', 'É processo do século XVIII, causa remota no máximo.']], comentario: 'O atentado de 28 de junho de 1914 acionou o sistema de alianças. Resposta completa: o assassinato do arquiduque Francisco Ferdinando, em Sarajevo.' },
      { comando: 'A Força Expedicionária Brasileira combateu, na Segunda Guerra, na:', certa: 'Itália.', erradas: [['Normandia.', 'O desembarque foi feito por outros países aliados.'], ['África do Norte.', 'A campanha já havia terminado.'], ['Birmânia.', 'Não houve tropa brasileira ali.'], ['Rússia.', 'A frente oriental não teve tropa brasileira.']], comentario: 'A FEB participou de Monte Castelo, Castelnuovo, Montese e da rendição em Fornovo.' },
      { comando: 'A Conferência de Bandung, de 1955, está ligada:', certa: 'ao movimento dos países não alinhados.', erradas: [['à criação da Otan.', 'A Otan é de 1949.'], ['ao Pacto de Varsóvia.', 'É a aliança militar do bloco soviético.'], ['à divisão da Alemanha.', 'Foi resultado do pós-guerra.'], ['à criação do Mercosul.', 'O bloco é de 1991.']], comentario: 'Países da Ásia e da África defenderam a descolonização e a independência em relação aos dois blocos.' },
    ],
  },
  {
    aula: 'soc-filosofia-sociologia', disciplina: 'geohistoria-militar', fonte: BNCC,
    itens: [
      ['Para Weber, o Estado reivindica o monopólio do uso legítimo da força em determinado território.', 'C', 'A definição está em A Política como Vocação.'],
      ['Durkheim define fato social como ação individual, livre de qualquer coerção.', 'E', 'O fato social é geral, exterior ao indivíduo e coercitivo.'],
      ['Etnocentrismo é julgar outras culturas pelos valores da própria.', 'C', 'O relativismo cultural propõe entender cada cultura em seu contexto.'],
      ['A família é a principal agente da socialização secundária.', 'E', 'A família atua na socialização primária. Escola e trabalho são da secundária.'],
      ['Todo comportamento desviante é crime.', 'E', 'Desvio é fugir de uma norma social. Só é crime quando a lei penal prevê.'],
      ['Para Hobbes, os indivíduos cedem poder ao soberano em troca de segurança.', 'C', 'Sem o Estado, haveria a guerra de todos contra todos.'],
      ['O utilitarismo avalia a ação pelas consequências, buscando o maior bem para o maior número.', 'C', 'Bentham e Mill são os principais autores. Kant, ao contrário, parte do dever.'],
    ],
    multiplas: [
      { comando: 'O enfraquecimento das normas que orientam a conduta foi chamado por Durkheim de:', certa: 'anomia.', erradas: [['alienação.', 'É conceito ligado a Marx.'], ['carisma.', 'É tipo de dominação em Weber.'], ['habitus.', 'É conceito de Bourdieu.'], ['mais-valia.', 'É conceito de Marx.']], comentario: 'A anomia aparece em crises e mudanças rápidas, quando as regras perdem força.' },
      { comando: 'A obediência do servidor a quem ocupa o cargo, por força da lei e do regulamento, corresponde à dominação:', certa: 'racional-legal.', erradas: [['carismática.', 'Depende de qualidades pessoais do líder.'], ['tradicional.', 'Depende do costume.'], ['simbólica.', 'Não é um dos três tipos de Weber.'], ['patriarcal.', 'É a forma mais pura da dominação tradicional.']], comentario: 'A burocracia é a forma típica da dominação racional-legal.' },
      { comando: 'T. H. Marshall dividiu a cidadania em direitos:', certa: 'civis, políticos e sociais.', erradas: [['naturais, divinos e positivos.', 'É classificação de outra tradição jurídica.'], ['individuais, difusos e coletivos.', 'É divisão da tutela coletiva.'], ['fundamentais, relativos e absolutos.', 'Não é a divisão do autor.'], ['políticos, econômicos e religiosos.', 'Não é a divisão do autor.']], comentario: 'Ele estudou a conquista desses direitos na Inglaterra, do século XVIII ao XX.' },
    ],
  },
];
