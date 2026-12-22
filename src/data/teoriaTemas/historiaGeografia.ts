import type { ModuloDisciplinaTeoria } from '../teoriaCompleta';
import { aula } from './construtor';

const disciplina = 'geohistoria-geral';

export const MODULO_HISTORIA_GEOGRAFIA: ModuloDisciplinaTeoria = {
  id: 'historia-geografia-brasil',
  nome: 'História e Geografia do Brasil e dos Estados',
  sigla: 'HIST-GEO',
  concursosAlvo: ['pf-agente', 'pcma-investigador'],
  descricao:
    'Da Colônia à Nova República, população, transportes e geopolítica, com blocos sobre a Amazônia e sobre Goiás, Distrito Federal e Sergipe.',
  topicos: [
    aula({
      id: 'hist-brasil-colonia-imperio',
      titulo: 'História do Brasil: Colônia, Independência e Império',
      subtitulo: 'Açúcar, ouro, escravidão, revoltas, 1822, Regências, Segundo Reinado e abolição',
      disciplina,
      base: [
        'Período colonial: 1500 a 1822; Capitanias Hereditárias (1534) e Governo-Geral (1549)',
        'Império: Primeiro Reinado (1822–1831), Regências (1831–1840) e Segundo Reinado (1840–1889)',
        'Leis Eusébio de Queirós (1850), do Ventre Livre (1871), dos Sexagenários (1885) e Áurea (1888)',
      ],
      resumo:
        'As questões pedem causa e consequência, mais que datas soltas. Organize por ciclo econômico (açúcar, ouro, café) e por conflito (quem lutava, onde e por quê). As revoltas regenciais e a sequência das leis abolicionistas aparecem com frequência em provas militares e estaduais.',
      secoes: [
        [
          'Colônia: economia e sociedade',
          'Pau-brasil com escambo; açúcar no Nordeste, com grande propriedade, uma só cultura, trabalho escravizado e exportação (plantation). A pecuária ocupou o interior. No século XVIII, o ouro em Minas Gerais, Goiás e Mato Grosso levou a capital de Salvador para o Rio de Janeiro (1763), aumentou o controle fiscal (quinto, Casas de Fundição, derrama) e criou uma sociedade mais urbana. O tráfico atlântico trouxe milhões de africanos escravizados, que resistiram com quilombos, fugas, revoltas e preservação cultural; Palmares foi o maior quilombo.',
          ['Bandeirantes ampliaram o território além de Tordesilhas; o Tratado de Madri (1750) reconheceu a posse pelo uso.'],
        ],
        [
          'Revoltas coloniais',
          'Nativistas, sem querer separação: Beckman (Maranhão, 1684, contra a Companhia de Comércio e a falta de mão de obra), Emboabas, Mascates e Filipe dos Santos. Separatistas: Inconfidência Mineira (1789, elite, contra a derrama), Conjuração Baiana (1798, popular, com ideias de igualdade e fim da escravidão) e Revolução Pernambucana (1817). Pombal, no século XVIII, expulsou os jesuítas e reforçou o controle da metrópole.',
          ['A Conjuração Baiana foi mais popular e radical que a Mineira.'],
        ],
        [
          'Independência e Primeiro Reinado',
          'A família real chegou em 1808, abriu os portos e elevou o Brasil a Reino Unido em 1815. A Revolução do Porto (1820) quis recolonizar o país; Dom Pedro ficou e proclamou a Independência em 7 de setembro de 1822, mantendo a monarquia, a escravidão e a grande propriedade. Houve guerra na Bahia, no Piauí (Batalha do Jenipapo, 1823) e no Maranhão, que aderiu em 28 de julho de 1823. A Constituição de 1824 foi outorgada, com voto por renda e Poder Moderador. A Confederação do Equador (1824) reagiu ao autoritarismo. Dom Pedro I abdicou em 1831.',
          ['A Constituição de 1824 é a que mais tempo durou no Brasil.'],
        ],
        [
          'Regências e revoltas',
          'Cabanagem (Grão-Pará, 1835–1840, a de maior participação popular), Farroupilha (Rio Grande do Sul, 1835–1845, elite pecuarista, contra impostos), Sabinada (Bahia, 1837–1838), Balaiada (Maranhão e Piauí, 1838–1841, vaqueiros, artesãos e escravizados fugidos) e Revolta dos Malês (Salvador, 1835, africanos muçulmanos). A Guarda Nacional foi criada em 1831, e o Ato Adicional de 1834 deu mais autonomia às províncias. O Golpe da Maioridade (1840) antecipou o reinado de Dom Pedro II.',
          ['Farroupilha foi liderada por estancieiros; Cabanagem e Balaiada tiveram base popular.'],
        ],
        [
          'Segundo Reinado e fim do Império',
          'O café fez a riqueza do Vale do Paraíba e depois do Oeste Paulista. A Lei Eusébio de Queirós (1850) proibiu o tráfico; no mesmo ano, a Lei de Terras impôs a compra e dificultou o acesso de libertos e imigrantes. A Guerra do Paraguai (1864–1870) fortaleceu o Exército. Vieram o Ventre Livre (1871), os Sexagenários (1885) e a Lei Áurea (13 de maio de 1888), sem reparação nem inclusão. As questões religiosa, militar e abolicionista tiraram apoio da monarquia, derrubada em 15 de novembro de 1889.',
          ['A Proclamação da República foi um golpe militar com apoio de cafeicultores, sem participação popular relevante.'],
        ],
      ],
      tabela: {
        titulo: 'Revoltas regenciais',
        colunas: ['Revolta', 'Local', 'Quem', 'Marca'],
        linhas: [
          ['Cabanagem', 'Grão-Pará', 'Camadas pobres', 'Tomou o poder em Belém'],
          ['Balaiada', 'Maranhão e Piauí', 'Vaqueiros, artesãos, quilombolas', 'Reprimida por Luís Alves de Lima e Silva'],
          ['Farroupilha', 'Rio Grande do Sul', 'Estancieiros', 'Durou dez anos; paz negociada'],
          ['Sabinada', 'Bahia', 'Classe média urbana', 'República até a maioridade'],
          ['Malês', 'Salvador', 'Africanos muçulmanos', 'Contra a escravidão'],
        ],
      },
      mnemonicos: [
        ['E-V-S-A', 'Eusébio, Ventre Livre, Sexagenários e Áurea', 'Ordem das leis: 1850, 1871, 1885 e 1888.'],
        ['CaBaFaSaMa', 'CAbanagem, BAlaiada, FArroupilha, SAbinada e MAlês', 'Revoltas da época regencial.'],
      ],
      dicas: [
        'Pergunta sobre grupo social? Elite: Mineira e Farroupilha. Popular: Baiana, Cabanagem e Balaiada.',
        'Lei de Terras e fim do tráfico são do mesmo ano, 1850.',
      ],
      pegadinhas: [
        ['A independência manteve a escravidão.', 'Dizer que rompeu com a ordem social colonial.'],
        ['A Constituição de 1824 foi outorgada.', 'Chamá-la de promulgada.'],
        ['A Farroupilha não foi popular em sua liderança.', 'Atribuir a ela o mesmo perfil da Cabanagem.'],
      ],
      armadilha: 'Revoltas nativistas reagiam a uma medida local; separatistas queriam romper com Portugal. Beckman é nativista, embora tenha deposto o governo.',
      exemplo: {
        titulo: 'Identifique a revolta',
        cenario: 'O enunciado fala em Maranhão, 1838, recrutamento forçado, um fabricante de cestos e quilombolas liderados por Negro Cosme.',
        passos: [
          'Maranhão e 1838: período regencial.',
          'Fabricante de cestos: Manuel Francisco dos Anjos Ferreira, o Balaio.',
          'Negro Cosme liderou os quilombolas.',
        ],
        conclusao: 'Balaiada, reprimida por Luís Alves de Lima e Silva, futuro Duque de Caxias.',
      },
      quiz: [
        ['Lei que proibiu o tráfico de africanos em 1850:', ['Áurea', 'Eusébio de Queirós', 'Ventre Livre', 'Sexagenários'], 1, 'No mesmo ano da Lei de Terras.'],
        ['A capital foi transferida de Salvador para o Rio por causa principalmente:', ['Do café', 'Do ouro', 'Da borracha', 'Do açúcar'], 1, 'Em 1763, para controlar a mineração.'],
      ],
    }),
    aula({
      id: 'hist-brasil-republica',
      titulo: 'História do Brasil República: de 1889 à Constituição de 1988',
      subtitulo: 'República Velha, Era Vargas, JK, ditadura militar, Diretas Já e redemocratização',
      disciplina,
      base: [
        'República Oligárquica (1889–1930), Era Vargas (1930–1945), período democrático (1946–1964), ditadura (1964–1985) e Nova República',
        'Constituições republicanas: 1891, 1934, 1937, 1946, 1967 (com a EC 1/1969) e 1988',
      ],
      resumo:
        'Memorize o fio: coronéis e voto de cabresto; Vargas cria leis trabalhistas e centraliza; JK industrializa e constrói Brasília; a ditadura governa por atos institucionais; a sociedade pede eleição direta e chega à Constituição de 1988.',
      secoes: [
        [
          'República Velha (1889–1930)',
          'Poder das oligarquias de São Paulo e Minas, a política do café com leite. Coronelismo: o chefe local trocava favores por votos; voto de cabresto era o voto controlado, possível porque não era secreto. A política dos governadores e a Comissão de Verificação garantiam os aliados. O Convênio de Taubaté (1906) protegeu o preço do café. Movimentos: Canudos (1896–1897, Bahia), Contestado (1912–1916, Paraná e Santa Catarina), Revolta da Vacina (1904), da Chibata (1910), greve de 1917, tenentismo e cangaço.',
          ['A crise de 1929 e o rompimento entre São Paulo e Minas abriram caminho para 1930.'],
        ],
        [
          'Era Vargas (1930–1945)',
          'Governo Provisório: intervenção nos estados e Código Eleitoral de 1932, com voto secreto e feminino. Revolução Constitucionalista de 1932, em São Paulo. Constituição de 1934, com direitos trabalhistas. Intentona Comunista (1935). O Plano Cohen, falso, serviu de pretexto para o Estado Novo (1937–1945): Constituição outorgada, Congresso fechado, censura pelo DIP. CLT em 1943, Companhia Siderúrgica Nacional e Vale do Rio Doce. O Brasil lutou contra o Eixo na Segunda Guerra, com a FEB na Itália, o que tornou incoerente manter a ditadura em casa.',
          ['Trabalhismo deu direitos e, ao mesmo tempo, controlou os sindicatos.'],
        ],
        [
          'Democracia de 1946 a 1964',
          'Dutra se alinhou aos Estados Unidos. Vargas voltou eleito, criou a Petrobras (1953) e se matou em agosto de 1954. Juscelino Kubitschek (1956–1961): Plano de Metas, "cinquenta anos em cinco", indústria automobilística, rodovias, Brasília (inaugurada em 21 de abril de 1960) e Sudene; deixou inflação e dívida. Jânio renunciou em agosto de 1961. João Goulart assumiu sob parlamentarismo, retomou os poderes por plebiscito em 1963, propôs as Reformas de Base e foi deposto em 1964.',
          ['A opção pelo automóvel nos anos JK explica a dependência atual das rodovias.'],
        ],
        [
          'Ditadura militar (1964–1985)',
          'Governo por atos institucionais: o AI-2 acabou com os partidos e criou Arena e MDB; o AI-5 (dezembro de 1968) fechou o Congresso, suspendeu o habeas corpus em crimes políticos e inaugurou o período mais duro. Milagre econômico (1968–1973), com concentração de renda e dívida. Obras como Transamazônica e Itaipu. Geisel iniciou a abertura "lenta, gradual e segura"; a Lei da Anistia é de 1979. As greves do ABC e a oposição cresceram.',
          ['Presidentes: Castelo Branco, Costa e Silva, Médici, Geisel e Figueiredo.'],
        ],
        [
          'Redemocratização e Nova República',
          'Diretas Já (1983–1984) pediu eleição direta; a Emenda Dante de Oliveira não atingiu o quórum. Tancredo Neves foi eleito pelo Colégio Eleitoral em 1985 e morreu antes da posse; assumiu José Sarney. A Constituição de 5 de outubro de 1988 ampliou direitos e deu voto facultativo aos analfabetos. Collor sofreu impeachment em 1992. O Plano Real (1994) derrubou a inflação. Dilma Rousseff foi afastada em 2016.',
          ['As Diretas Já não conseguiram a eleição direta em 1985; ela só veio em 1989.'],
        ],
      ],
      tabela: {
        titulo: 'Constituições brasileiras',
        colunas: ['Ano', 'Origem', 'Marca'],
        linhas: [
          ['1824', 'Outorgada', 'Poder Moderador'],
          ['1891', 'Promulgada', 'República, federação, Estado laico'],
          ['1934', 'Promulgada', 'Direitos sociais, voto feminino'],
          ['1937', 'Outorgada', 'Estado Novo'],
          ['1946', 'Promulgada', 'Redemocratização'],
          ['1967', 'Imposta pelo regime', 'Centralização; EC 1/1969'],
          ['1988', 'Promulgada', 'Constituição Cidadã'],
        ],
      },
      mnemonicos: [
        ['24, 37 e 67 vieram de cima', 'Outorgadas ou impostas', 'As demais foram promulgadas por assembleia.'],
        ['CaCoMeGeFi', 'CAstelo, COsta e Silva, MÉdici, GEisel e FIgueiredo', 'Presidentes militares em ordem.'],
      ],
      dicas: [
        'Voto de cabresto só funciona porque o voto era aberto.',
        'JK: Plano de Metas. Goulart: Reformas de Base. Não troque.',
      ],
      pegadinhas: [
        ['Tancredo foi eleito indiretamente.', 'Dizer que as Diretas Já o elegeram.'],
        ['O voto feminino veio em 1932.', 'Atribuí-lo à Constituição de 1891.'],
        ['A Petrobras é do governo Vargas.', 'Atribuí-la a JK.'],
      ],
      armadilha: 'Golpe de 1937 e golpe de 1964 usaram o "perigo comunista". Confira o ano e o personagem: Plano Cohen é de 1937.',
      exemplo: {
        titulo: 'Charge do coronel',
        cenario: 'Uma charge mostra um homem de chapéu puxando eleitores por uma corda até a urna, com a legenda "É o Zé Besta?".',
        passos: [
          'Corda e eleitor: voto de cabresto.',
          'Chefe local: coronel.',
          'Período: República Velha, com voto aberto e fraude.',
        ],
        conclusao: 'Crítica ao coronelismo. O voto secreto, de 1932, enfraqueceu essa prática.',
      },
      quiz: [
        ['O AI-5 foi editado em:', ['1964', '1966', '1968', '1979'], 2, '13 de dezembro de 1968.'],
        ['A Emenda Dante de Oliveira propunha:', ['Anistia', 'Eleição direta para presidente', 'Parlamentarismo', 'Nova Constituição'], 1, 'Não alcançou o quórum em 1984.'],
      ],
    }),
    aula({
      id: 'geo-brasil-populacao-territorio-transportes',
      titulo: 'Geografia do Brasil: Natureza, População, Urbanização e Transportes',
      subtitulo: 'Relevo, clima, biomas, Censo 2022, migrações, matriz de transportes e energia',
      disciplina,
      base: [
        'IBGE, Censo 2022: 203.080.756 habitantes, 51,5% de mulheres, menor crescimento da série e população mais velha',
        'Domínios morfoclimáticos de Aziz Ab’Sáber: Amazônico, Cerrado, Caatinga, Mares de Morros, Araucárias e Pradarias',
      ],
      resumo:
        'O Brasil é tropical, urbano, envelhece e depende das rodovias. As provas unem mapa e atualidade: por que a carga vai de caminhão, por que a cidade cresceu tão rápido, o que muda quando nasce menos gente.',
      secoes: [
        [
          'Natureza',
          'Relevo de planaltos, planícies e depressões (Jurandyr Ross), sem dobramentos recentes. Climas: equatorial, tropical, semiárido, tropical de altitude, litorâneo e subtropical. Seis biomas: Amazônia (o maior), Cerrado, Mata Atlântica, Caatinga (só existe no Brasil), Pampa e Pantanal (o menor). Regiões hidrográficas: a Amazônica é a de maior volume; a do Paraná, a que mais gera energia; a do São Francisco liga o Sudeste ao Nordeste. Aquíferos: Guarani e Alter do Chão.',
          ['O Cerrado é o berço das águas e o que mais sofre com a expansão agrícola do MATOPIBA.'],
        ],
        [
          'População',
          'O Censo 2022 contou 203.080.756 habitantes. A fecundidade está abaixo da reposição, e a base da pirâmide encolhe. O país vive a transição demográfica: primeiro caiu a mortalidade, depois a natalidade. Isso reduz a proporção de jovens e pressiona previdência e saúde. População absoluta é o total; densidade é habitantes por quilômetro quadrado. O país é populoso, mas pouco povoado, com concentração no litoral. O Sudeste é a região mais populosa; o Norte tem a menor densidade.',
          ['Pela primeira vez, no Censo 2022, os pardos foram o maior grupo de cor ou raça.', 'As mulheres são maioria: 51,5%.'],
        ],
        [
          'Migrações e urbanização',
          'O êxodo rural acelerou a partir de 1950, com industrialização e mecanização do campo; em 1970 a maioria já era urbana. O crescimento rápido, sem planejamento, gerou favelas, periferização e falta de saneamento. Metrópole concentra serviços; conurbação é a junção de cidades; megalópole, a união de metrópoles; gentrificação, a troca de moradores pobres por mais ricos após valorização. Hoje crescem as cidades médias e as migrações de retorno ao Nordeste.',
          ['Migração pendular: ida e volta diária para trabalho ou estudo.'],
        ],
        [
          'Transportes',
          'Mais da metade da carga nacional vai por rodovia, resultado da política rodoviarista dos anos 1950. Rodovia é flexível e boa para distância curta, mas cara e poluente em longas distâncias. Ferrovia e hidrovia carregam muito com pouco combustível; servem para grãos e minério. Destaques: Ferrovia Norte-Sul, Carajás, Hidrovia Tocantins-Araguaia e Tietê-Paraná. Rodovia federal começada por 0 é radial (sai de Brasília); por 1, longitudinal; por 2, transversal; por 3, diagonal; por 4, de ligação.',
          ['BR-010 (Belém-Brasília) é radial e corta Imperatriz.', 'BR-153, a Transbrasiliana, é longitudinal.'],
        ],
        [
          'Energia e economia',
          'A maior parte da eletricidade vem de fontes renováveis: hidráulica, eólica (com força no Nordeste), solar e biomassa. A matriz energética, que inclui combustíveis, é mais fóssil que a elétrica. Agronegócio lidera exportações de soja, carne, açúcar e café; minério e petróleo do pré-sal completam. A indústria se concentra no Sudeste, com dispersão recente. Mercosul: Argentina, Brasil, Paraguai, Uruguai e Bolívia, que se tornou membro pleno.',
          ['Matriz elétrica é só eletricidade; matriz energética inclui o combustível dos veículos.'],
        ],
      ],
      tabela: {
        titulo: 'Escolha do transporte',
        colunas: ['Modal', 'Vantagem', 'Desvantagem'],
        linhas: [
          ['Rodoviário', 'Porta a porta', 'Custo e poluição'],
          ['Ferroviário', 'Grande volume, pouco combustível', 'Investimento alto e trajeto fixo'],
          ['Hidroviário', 'Menor custo por tonelada', 'Lento e dependente do rio'],
          ['Aéreo', 'Rapidez', 'Muito caro'],
        ],
      },
      mnemonicos: [
        ['0-1-2-3-4: RALOTRADILI', 'RAdial, LOngitudinal, TRAnsversal, DIagonal e de LIgação', 'Primeiro número da BR.'],
        ['PoPuLoso, PouCo PoVoado', 'População grande, densidade baixa', 'Diferença que decide a questão.'],
      ],
      dicas: [
        'Queda da natalidade + aumento da expectativa de vida = envelhecimento.',
        'O maior bioma é a Amazônia; o exclusivamente brasileiro, a Caatinga.',
      ],
      pegadinhas: [
        ['O país é populoso, mas pouco povoado.', 'Usar as palavras como sinônimos.'],
        ['A matriz elétrica é majoritariamente renovável.', 'Dizer o mesmo, sem ressalva, de todos os combustíveis.'],
        ['Conurbação une cidades fisicamente.', 'Confundir com megalópole.'],
      ],
      armadilha: 'Crescimento populacional menor não quer dizer população menor: ela ainda cresce, só que mais devagar.',
      exemplo: {
        titulo: 'Soja do MATOPIBA ao porto',
        cenario: 'Produtores do Tocantins e do sul do Maranhão precisam levar soja até o porto do Itaqui, em São Luís.',
        passos: [
          'Produto de baixo valor por tonelada e grande volume.',
          'Longa distância: ferrovia é mais barata.',
          'Norte-Sul liga-se à Estrada de Ferro Carajás, que chega a São Luís.',
        ],
        conclusao: 'O caminhão leva até o terminal, e o trem faz o longo percurso: transporte multimodal.',
      },
      quiz: [
        ['Bioma que existe só no Brasil:', ['Pampa', 'Caatinga', 'Pantanal', 'Amazônia'], 1, 'Os demais se estendem a países vizinhos.'],
        ['Rodovia federal BR-0xx é:', ['Radial', 'Longitudinal', 'Transversal', 'De ligação'], 0, 'Parte de Brasília.'],
      ],
    }),
    aula({
      id: 'geo-mundo-geopolitica-contemporanea',
      titulo: 'História e Geopolítica do Mundo Contemporâneo',
      subtitulo: 'Guerras mundiais, Guerra Fria, globalização, blocos, conflitos e organismos internacionais',
      disciplina,
      base: [
        'Primeira Guerra (1914–1918), Revolução Russa (1917), crise de 1929, Segunda Guerra (1939–1945)',
        'Guerra Fria (1947–1991): bipolaridade entre Estados Unidos e União Soviética',
        'ONU (1945), OTAN (1949), União Europeia (1993), Mercosul (1991) e BRICS',
      ],
      resumo:
        'Entenda o encadeamento: a crise de 1929 fortaleceu regimes autoritários; a Segunda Guerra dividiu o mundo em dois blocos; o fim da União Soviética abriu a globalização; hoje há disputa entre Estados Unidos e China, com guerras regionais que afetam comida, energia e migração.',
      secoes: [
        [
          'Das guerras mundiais',
          'A Primeira Guerra veio do imperialismo, das alianças e do nacionalismo. O Tratado de Versalhes puniu a Alemanha e alimentou ressentimento. A crise de 1929, de superprodução e especulação, espalhou desemprego e abriu espaço para fascismo e nazismo. A Segunda Guerra começou com a invasão da Polônia. O Holocausto matou cerca de 6 milhões de judeus, além de ciganos, pessoas com deficiência e outros grupos. Terminou em 1945, com as bombas de Hiroshima e Nagasaki. Dela nasceram a ONU e a Declaração Universal de 1948.',
          ['A guerra levou à independência de colônias na Ásia e na África.'],
        ],
        [
          'Guerra Fria',
          'Disputa sem guerra direta entre as duas potências. Capitalismo e socialismo; OTAN e Pacto de Varsóvia; Plano Marshall; corrida armamentista e espacial. Conflitos por procuração: Coreia, Vietnã e Afeganistão. Crise dos Mísseis em Cuba (1962). O Muro de Berlim caiu em 1989, e a União Soviética se desfez em 1991. No Brasil e na América Latina, o anticomunismo serviu de justificativa para ditaduras.',
          ['O muro caiu em 1989; a União Soviética acabou dois anos depois.'],
        ],
        [
          'Globalização e blocos',
          'Globalização é o aumento dos fluxos de mercadorias, dinheiro, informação e pessoas, com multinacionais e produção espalhada. Níveis de integração: zona de livre comércio, união aduaneira (tarifa externa comum), mercado comum (livre circulação de pessoas, bens, serviços e capitais) e união econômica e monetária. O Mercosul é união aduaneira incompleta. O BRICS não é bloco econômico: é foro de cooperação que reuniu Brasil, Rússia, Índia, China e África do Sul e foi ampliado a partir de 2024.',
          ['O Reino Unido saiu da União Europeia em 2020 (Brexit).'],
        ],
        [
          'Tensões do século XXI',
          'Os atentados de 11 de setembro de 2001 levaram à guerra ao terror, no Afeganistão e no Iraque. A Primavera Árabe (2010–2012) derrubou governos e abriu a guerra na Síria. A Rússia anexou a Crimeia em 2014 e invadiu a Ucrânia em 2022. Em outubro de 2023, o ataque do Hamas e a guerra em Gaza reabriram o conflito entre israelenses e palestinos. Estados Unidos e China disputam tecnologia, comércio e influência. Refugiado foge de perseguição, guerra ou grave violação de direitos; migrante pode sair por outros motivos.',
          ['A Operação Acolhida recebe venezuelanos em Roraima.', 'Confira as atualidades até a data do edital: a situação dos conflitos muda.'],
        ],
        [
          'Meio ambiente global',
          'Protocolo de Montreal (1987) protege a camada de ozônio. Rio-92 gerou a Agenda 21 e as convenções do clima e da biodiversidade. O Protocolo de Kyoto (1997) fixou metas para países desenvolvidos. O Acordo de Paris (2015) busca limitar o aquecimento bem abaixo de 2 °C, com esforço para 1,5 °C e metas de todos. Belém recebeu a COP30, em novembro de 2025. El Niño aquece e La Niña resfria o Pacífico equatorial.',
          ['Efeito estufa é natural e necessário; o problema é sua intensificação.'],
        ],
      ],
      tabela: {
        titulo: 'Níveis de integração econômica',
        colunas: ['Nível', 'Característica', 'Exemplo'],
        linhas: [
          ['Zona de livre comércio', 'Sem tarifas internas', 'USMCA'],
          ['União aduaneira', 'Mais a tarifa externa comum', 'Mercosul, de forma incompleta'],
          ['Mercado comum', 'Mais a livre circulação de pessoas e capitais', 'União Europeia'],
          ['União monetária', 'Mais a moeda única', 'Zona do euro'],
        ],
      },
      mnemonicos: [
        ['Li-A-Mer-Mo', 'LIvre comércio, união Aduaneira, MERcado comum e união MOnetária', 'Graus de integração, do menor ao maior.'],
        ['89 cai o muro, 91 cai o império', 'Fim da Guerra Fria', 'Duas datas próximas e muito trocadas.'],
      ],
      dicas: [
        'Conselho de Segurança da ONU: cinco membros permanentes com veto: Estados Unidos, Rússia, China, França e Reino Unido.',
        'Kyoto obrigava países ricos; Paris envolve todos.',
      ],
      pegadinhas: [
        ['BRICS não é bloco econômico formal.', 'Atribuir a ele tarifa externa comum.'],
        ['Refugiado tem proteção específica.', 'Tratar todo migrante como refugiado.'],
        ['Montreal trata do ozônio.', 'Confundir com o aquecimento global.'],
      ],
      armadilha: 'A Suíça não é da União Europeia; a Turquia é da OTAN, mas não da União Europeia. As bancas exploram quem participa do quê.',
      exemplo: {
        titulo: 'Guerra distante, preço perto',
        cenario: 'O enunciado pergunta por que a guerra na Ucrânia afetou o preço dos alimentos no Brasil.',
        passos: [
          'Rússia e Belarus exportam fertilizantes; a Ucrânia, grãos.',
          'O Brasil importa a maior parte do fertilizante que usa.',
          'Custos de energia e frete também subiram.',
        ],
        conclusao: 'O mundo é interdependente: um conflito regional muda preços globais.',
      },
      quiz: [
        ['Em que ano a União Soviética deixou de existir:', ['1985', '1989', '1991', '2001'], 2, 'O muro caiu em 1989.'],
        ['Característica própria da união aduaneira:', ['Moeda única', 'Tarifa externa comum', 'Exército comum', 'Livre circulação de pessoas'], 1, 'Vai além do livre comércio.'],
      ],
    }),
    aula({
      id: 'geo-amazonia-rondonia-amazonas',
      titulo: 'Amazônia, Rondônia e Amazonas: História e Geografia',
      subtitulo: 'Ciclos da borracha, Madeira-Mamoré, Zona Franca, colonização, rios e questões atuais',
      disciplina: 'geohistoria-estados',
      base: [
        'Tratado de Petrópolis (1903): Acre brasileiro e compromisso de construir a ferrovia Madeira-Mamoré',
        'Território Federal do Guaporé (1943), Rondônia (1956) e Estado (LC 41/1981, instalado em 1982)',
        'Zona Franca de Manaus: Lei 3.173/1957, com novo formato no Decreto-Lei 288/1967; garantida até 2073 pela EC 83/2014',
      ],
      resumo:
        'Borracha explica quase tudo: a riqueza de Manaus e Belém, a migração nordestina, a questão do Acre e a ferrovia. No século XX, estradas, colonização dirigida, mineração e hidrelétricas mudaram Rondônia. Hoje, os temas são desmatamento, terras indígenas, crime ambiental e fronteira.',
      secoes: [
        [
          'Ocupação colonial e povos',
          'Portugal ocupou a região com fortes, missões religiosas e expedições. Belém foi fundada em 1616; o Forte de São José da Barra do Rio Negro (1669) deu origem a Manaus; o Real Forte Príncipe da Beira (1776–1783) guarda a margem do Guaporé, em Rondônia. As drogas do sertão, como cacau, cravo e salsaparrilha, sustentavam o comércio, com trabalho indígena. A Província do Amazonas foi separada do Grão-Pará em 1850, com instalação em 1852.',
          ['O Tratado de Madri (1750) confirmou a posse portuguesa a oeste.'],
        ],
        [
          'Ciclos da borracha',
          'Primeiro ciclo, de cerca de 1879 a 1912: a demanda da indústria e do automóvel atraiu migrantes nordestinos, sobretudo do Ceará, que fugiam da seca. O sistema de aviamento prendia o seringueiro à dívida com o seringalista. O Teatro Amazonas (1896) simboliza a riqueza. A queda veio com os seringais ingleses da Ásia, plantados com sementes levadas do Brasil. Segundo ciclo, de 1942 a 1945: os Acordos de Washington e o recrutamento dos Soldados da Borracha para abastecer os Aliados.',
          ['O aviamento era adiantamento de mercadoria com dívida impagável.'],
        ],
        [
          'Madeira-Mamoré e Rondônia',
          'A Estrada de Ferro Madeira-Mamoré (construída de 1907 a 1912), de Porto Velho a Guajará-Mirim, contornava as cachoeiras do rio Madeira para escoar borracha, inclusive da Bolívia. Milhares morreram de doenças, o que lhe deu o apelido de Ferrovia do Diabo. O Marechal Rondon instalou linhas telegráficas no início do século XX e defendeu a proteção dos indígenas. Vargas criou o Território do Guaporé em 1943, desmembrado de Amazonas e Mato Grosso; em 1956 passou a se chamar Rondônia. Tornou-se Estado em 1981, instalado em 4 de janeiro de 1982.',
          ['A ferrovia ficou pronta quando a borracha já entrava em crise.'],
        ],
        [
          'Integração e colonização',
          'Nos anos 1960 a 1980, a BR-364, os projetos de colonização do Incra e o Polonoroeste levaram migrantes do Sul e do Centro-Oeste a Rondônia. Vieram cassiterita, madeira, gado, café e soja, com desmatamento em forma de espinha de peixe ao longo das estradas. A Zona Franca atraiu indústrias de eletrônicos e motocicletas para Manaus e concentrou ali a população do Amazonas, com menor pressão sobre a floresta do interior. Hidrelétricas: Santo Antônio e Jirau, no Madeira; Balbina, no Amazonas.',
          ['Rondônia tem perfil agropecuário e de migração sulista; o Amazonas, industrial e concentrado na capital.'],
        ],
        [
          'Geografia e desafios atuais',
          'Rios: Amazonas (Solimões até Manaus, onde encontra o Negro), Madeira, Purus, Juruá, Tapajós, Xingu, Guaporé e Mamoré. Rios de água barrenta carregam sedimentos; de água escura, matéria orgânica; claros, poucos sedimentos. A floresta tem mata de igapó (sempre alagada), várzea (alagada na cheia) e terra firme. O clima é equatorial. Temas de prova: terras indígenas, garimpo e madeira ilegais, rotas de tráfico pelos rios, grilagem, incêndios e secas severas, como as de 2023 e 2024.',
          ['O solo da terra firme é, em geral, pobre: a floresta se mantém com a própria decomposição.'],
        ],
      ],
      tabela: {
        titulo: 'Linha do tempo da Amazônia',
        colunas: ['Data', 'Fato'],
        linhas: [
          ['1616', 'Fundação de Belém'],
          ['1850', 'Criação da Província do Amazonas'],
          ['1903', 'Tratado de Petrópolis'],
          ['1912', 'Conclusão da Madeira-Mamoré'],
          ['1943', 'Território do Guaporé'],
          ['1967', 'Zona Franca no formato atual'],
          ['1981', 'Criação do Estado de Rondônia'],
        ],
      },
      mnemonicos: [
        ['GUARO', 'GUAporé vira ROndônia', 'Território de 1943 rebatizado em 1956.'],
        ['Igapó = água sempre; várzea = às vezes; terra firme = nunca', 'Três tipos de mata', 'Pela altura em relação ao rio.'],
      ],
      dicas: [
        'Petrópolis (1903) resolveu a questão com a Bolívia; não confunda com o Tratado de Madri (1750).',
        'Soldados da Borracha são da Segunda Guerra, não do primeiro ciclo.',
      ],
      pegadinhas: [
        ['Rondônia foi formada de terras do Amazonas e de Mato Grosso.', 'Dizer que saiu do Acre ou do Pará.'],
        ['A ferrovia buscava vencer o trecho de cachoeiras.', 'Afirmar que ligava Porto Velho a Manaus.'],
        ['Solo amazônico de terra firme é pobre.', 'Deduzir fertilidade pela exuberância da mata.'],
      ],
      armadilha: 'O nome Rondônia homenageia o Marechal Rondon, mas ele não governou o Território nem o Estado.',
      exemplo: {
        titulo: 'Fotografia de satélite',
        cenario: 'A imagem mostra uma estrada principal com ramais paralelos de desmatamento, como uma espinha de peixe, em Rondônia.',
        passos: [
          'Estrada principal: eixo de ocupação, como a BR-364.',
          'Ramais: lotes de projetos de colonização.',
          'O padrão indica ocupação planejada seguida de desmate para pasto.',
        ],
        conclusao: 'É o desenho típico da colonização agrícola dos anos 1970 e 1980.',
      },
      quiz: [
        ['A Madeira-Mamoré liga Porto Velho a:', ['Vilhena', 'Guajará-Mirim', 'Manaus', 'Rio Branco'], 1, 'Na fronteira com a Bolívia.'],
        ['Sistema que endividava o seringueiro:', ['Plantation', 'Aviamento', 'Parceria', 'Encomienda'], 1, 'Mercadoria adiantada em troca da borracha.'],
      ],
    }),
    aula({
      id: 'geo-goias-df-sergipe',
      titulo: 'Goiás, Distrito Federal e Sergipe: História e Geografia',
      subtitulo: 'Ouro e Bartolomeu Bueno, Goiânia, Missão Cruls, Brasília, RIDE, conquista de Sergipe e economia',
      disciplina: 'geohistoria-estados',
      base: [
        'Goiás: bandeira de Bartolomeu Bueno da Silva Filho (1722–1725); Goiânia fundada em 1933; divisão de 1988 que criou o Tocantins',
        'Distrito Federal: Missão Cruls (1892–1894), Lei 2.874/1956 (Novacap) e inauguração em 21/4/1960; RIDE pela LC 94/1998',
        'Sergipe: conquista por Cristóvão de Barros (1590), independência da Bahia em 8/7/1820 e capital em Aracaju desde 1855',
      ],
      resumo:
        'Cada estado tem seu fio: em Goiás, ouro, isolamento, Marcha para o Oeste, Goiânia e agronegócio; no Distrito Federal, interiorização da capital, candangos e cidades além do plano; em Sergipe, gado e açúcar, separação da Bahia e petróleo.',
      secoes: [
        [
          'Goiás: do ouro à agropecuária',
          'O bandeirante Bartolomeu Bueno da Silva Filho achou ouro e fundou o Arraial de Sant’Ana, depois Vila Boa e cidade de Goiás. A capitania se separou de São Paulo no fim da década de 1740. Com o fim do ouro, a economia passou à pecuária e à agricultura de subsistência, com isolamento. A ferrovia, no início do século XX, ligou o sul do estado a São Paulo. Pedro Ludovico Teixeira, interventor de Vargas, transferiu a capital: Goiânia teve pedra fundamental em 24 de outubro de 1933. A Marcha para o Oeste (1938) e Brasília aceleraram o povoamento.',
          ['Coronelismo da família Caiado marcou a República Velha no estado.', 'A cidade de Goiás é patrimônio mundial desde 2001.'],
        ],
        [
          'Goiás hoje',
          'Relevo de planaltos e chapadas, clima tropical com duas estações, Cerrado. Rios das bacias do Tocantins-Araguaia, do Paraná (Paranaíba) e do São Francisco. Grande produtor de soja, milho, cana e carne, com polos em Rio Verde, Anápolis (indústria farmacêutica e montadora) e Catalão (mineração e montadora). Goiânia e o Entorno do Distrito Federal concentram a população. O quilombo Kalunga, no norte do estado, é um dos maiores do país. Em 1987 houve o acidente com césio-137 em Goiânia.',
          ['Em 1988, o norte goiano virou Tocantins.'],
        ],
        [
          'Brasília e o Distrito Federal',
          'A Constituição de 1891 já previa a capital no Planalto Central. A Missão Cruls demarcou a área; em 1922 foi lançada a pedra fundamental em Planaltina. Juscelino cumpriu a meta: Lúcio Costa fez o plano urbanístico; Oscar Niemeyer, os edifícios. Os trabalhadores, chamados candangos, vieram sobretudo do Nordeste, de Goiás e de Minas Gerais. O preço dos imóveis e a remoção de ocupações levaram ao surgimento das cidades-satélites, como Taguatinga (1958) e Ceilândia (1971), hoje regiões administrativas. É patrimônio da humanidade desde 1987.',
          ['O DF não se divide em Municípios e acumula competências de Estado e Município.', 'A RIDE reúne o DF e Municípios de Goiás e Minas Gerais.'],
        ],
        [
          'Sergipe: formação',
          'Cristóvão de Barros derrotou os indígenas em 1590 e fundou São Cristóvão, a primeira capital e uma das cidades mais antigas do país. Gado e depois açúcar moveram a economia. Holandeses ocuparam a região no século XVII. Dom João VI separou Sergipe da Bahia em 8 de julho de 1820; a Bahia resistiu, e a autonomia só se firmou depois da Independência. Inácio Barbosa transferiu a capital para Aracaju em 17 de março de 1855, pela necessidade de um porto para o açúcar; a cidade foi planejada em forma de tabuleiro de xadrez.',
          ['A Praça São Francisco, em São Cristóvão, é patrimônio mundial.', 'Lampião foi morto na Grota do Angico, em Poço Redondo, em 1938.'],
        ],
        [
          'Sergipe hoje',
          'Menor estado em área. Vai do litoral úmido, com Mata Atlântica, ao semiárido, com Caatinga, passando pelo agreste. O rio São Francisco faz divisa com Alagoas, e a usina de Xingó fica entre os dois; há também os rios Sergipe, Vaza-Barris, Piauí, Real e Japaratuba. Petróleo desde 1963, em Carmópolis, gás natural, potássio, cana, laranja no centro-sul, milho no sertão e turismo. A população se concentra na Grande Aracaju.',
          ['O petróleo e o potássio diferenciam a economia sergipana das vizinhas.'],
        ],
      ],
      tabela: {
        titulo: 'Capitais que mudaram de lugar',
        colunas: ['Unidade', 'Antiga', 'Nova', 'Ano'],
        linhas: [
          ['Goiás', 'Cidade de Goiás (Vila Boa)', 'Goiânia', '1937, por decreto'],
          ['Sergipe', 'São Cristóvão', 'Aracaju', '1855'],
          ['Brasil', 'Rio de Janeiro', 'Brasília', '1960'],
        ],
      },
      mnemonicos: [
        ['LU desenha, NI constrói, JU manda', 'LÚcio Costa, NIemeyer e JUscelino', 'Quem fez o quê em Brasília.'],
        ['8 do 7 de 20', 'Emancipação política de Sergipe', '8 de julho de 1820.'],
      ],
      dicas: [
        'Goiânia: Pedro Ludovico, Vargas e Marcha para o Oeste. Brasília: JK.',
        'Aracaju nasceu por causa do porto e do açúcar.',
      ],
      pegadinhas: [
        ['A mudança da capital já estava na Constituição de 1891.', 'Atribuir a ideia a JK.'],
        ['O DF não tem Municípios.', 'Chamar Ceilândia de Município.'],
        ['São Cristóvão foi a primeira capital de Sergipe.', 'Dizer que sempre foi Aracaju.'],
      ],
      armadilha: 'Bartolomeu Bueno pai é o Anhanguera da lenda; quem abriu a exploração de Goiás em 1722 foi o filho.',
      exemplo: {
        titulo: 'Por que Ceilândia existe',
        cenario: 'A questão cita a Campanha de Erradicação de Invasões e o ano de 1971.',
        passos: [
          'CEI: sigla da campanha.',
          'Moradores de ocupações próximas ao Plano Piloto foram removidos.',
          'O nome da cidade vem de CEI mais "lândia".',
        ],
        conclusao: 'Ceilândia mostra a segregação espacial na formação do Distrito Federal.',
      },
      quiz: [
        ['Interventor que construiu Goiânia:', ['Bartolomeu Bueno', 'Pedro Ludovico Teixeira', 'Juscelino Kubitschek', 'Luís Cruls'], 1, 'Governo Vargas, década de 1930.'],
        ['Sergipe separou-se da Bahia em:', ['1590', '1820', '1855', '1889'], 1, 'Carta régia de 8 de julho.'],
      ],
    }),
  ],
};
