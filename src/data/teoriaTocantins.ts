import type { ModuloDisciplinaTeoria } from './teoriaCompleta';

/**
 * 2 Novos Módulos Teóricos Completos dedicados à PC-TO (Oficial Investigador de Polícia)
 * - Módulo 1: História e Geografia do Tocantins (5 tópicos profundos)
 * - Módulo 2: Estatuto da PC-TO (Lei nº 3.461/2019), Unificação (Lei nº 4.653/2025)
 *             & Estatuto dos Servidores Civis do TO (Lei nº 1.818/2007) (5 tópicos profundos)
 *
 * Todos os 10 tópicos possuem >=3 seções doutrinárias densas (>2.000 chars),
 * tabela comparativa, caso aplicado, mnemônicos, dicas táticas, pegadinhas comparadas,
 * mini-quiz com gabarito explicado e vínculo com Lei Seca TO.
 */
export const TEORIA_MODULOS_TOCANTINS: ModuloDisciplinaTeoria[] = [
  {
    id: 'historia-geo-tocantins',
    nome: 'História & Geografia do Tocantins (PC-TO)',
    sigla: 'TO',
    concursosAlvo: ['pcto-investigador'],
    descricao:
      'Formação histórica do antigo Norte Goiano, movimentos separatistas, criação constitucional em 1988, fundação de Palmas, Cerrado, bacia Tocantins-Araguaia, economia do MATOPIBA e divisão municipal.',
    topicos: [
      {
        id: 'to-colonizacao-movimentos-separatistas',
        titulo: 'Colonização do Norte Goiano & Movimentos Separatistas (Séc. XVIII–XX)',
        subtitulo: 'Mineração Aurífera, Comarca do Norte (1809), Theotônio Segurado, CONORTE & Siqueira Campos',
        artigosOuFundamentos: [
          'Século XVIII: ciclo do ouro no antigo Norte de Goiás (Natividade, Arraias, Porto Imperial/Nacional, Cavalcante e Pilar)',
          '1809: criação da Comarca do Norte (São João das Duas Barras), primeiro marco autônomo — Joaquim Theotônio Segurado',
          '1956: movimento estudantil e criação da CONORTE (Comissão de Estudos dos Problemas do Norte Goiano) com Lysâneas Rodrigues e Feliciano Machado Braga',
          '1985–1988: mobilização na Constituinte liderada por José Wilson Siqueira Campos até o Art. 13 do ADCT da CF/88',
        ],
        resumoDoutrinario:
          'A história política do Tocantins nasce da secular assimetria entre o Sul/Centro de Goiás (mais desenvolvido e próximo da capital) e o antigo Norte Goiano (marcado pelo isolamento fluvial e rodoviário). Desde o ciclo da mineração do século XVIII e a criação da Comarca do Norte em 1809 por Joaquim Theotônio Segurado, surgiram movimentos emancipacionistas que atravessaram o Império e a República — culminando na criação da CONORTE (1956) e na articulação constituinte de 1988.',
        secoesDoutrina: [
          {
            titulo: '1. Povos Originários, Mineração Aurífera e Isolamento do Norte Goiano',
            conteudo:
              'Antes da penetração colonial, o território que hoje forma o Estado do Tocantins era amplamente habitado por povos indígenas do tronco Macro-Jê e Karajá (entre eles Xerente, Krahô, Apinajé, Javaé e Karajá, além dos Avá-Canoeiro). No início do século XVIII, bandeirantes provenientes de São Paulo e sertanistas baianos/maranhenses adentraram a região em busca de ouro de aluvião, dando origem a arraiais históricos como Natividade (1734), Arraias, Dianópolis e Porto Real (depois Porto Nacional). Com o declínio da mineração aurífera na segunda metade do século XVIII, a população se dispersou para a pecuária extensiva e agricultura de subsistência ao longo dos rios Tocantins e Araguaia, aprofundando o isolamento em relação ao sul da Capitania de Goiás.',
            pontosChave: [
              'Natividade é berço da história tocantinense e patrimônio cultural preservado.',
              'Com a decadência do ouro, a pecuária extensiva e a navegação fluvial sustentaram a economia regional.',
            ],
          },
          {
            titulo: '2. A Comarca do Norte (1809) e o Primeiro Sonho Autonomista',
            conteudo:
              'O primeiro grande marco institucional da separação ocorreu em 1809, durante o período joanino, quando a Coroa Portuguesa dividiu a Capitania de Goiás em duas comarcas e criou a Comarca do Norte (com sede provisória em São João das Duas Barras, depois transferida para Natividade e Palma), tendo como ouvidor Joaquim Theotônio Segurado. Em 1821, diante do descontentamento com a arrecadação tributária enviada ao sul sem retorno em obras, lideranças proclamaram um governo autônomo provisório em Cavalcante — posteriormente sufocado após a consolidação da Independência do Brasil (1822) e a reincorporação do Norte à Província de Goiás.',
            pontosChave: [
              'Joaquim Theotônio Segurado é considerado o precursor histórico da luta emancipacionista do Tocantins.',
              'A bandeira do Tocantins traz o lema "CO YVY ORE RETAMA" (Em língua tupi: "Esta terra é nossa").',
            ],
          },
          {
            titulo: '3. Século XX: Brigadeiro Lysâneas, CONORTE (1956) e Constituinte de 1988',
            conteudo:
              'Na metade do século XX, o sentimento separatista ganhou organização moderna. Em 1956, o juiz Feliciano Machado Braga lançou em Porto Nacional o célebre manifesto pela criação do Estado do Tocantins, seguido pela fundação da Comissão de Estudos dos Problemas do Norte Goiano (CONORTE) e da Casa do Estudante do Norte Goiano (Cenog), que levaram o debate para Brasília. A abertura da Rodovia Belém-Brasília (BR-010/BR-153) a partir de 1958–1960 reduziu o isolamento físico e acelerou o crescimento populacional. Após duas aprovações no Congresso vetadas pelo Presidente José Sarney em 1985 (sob o argumento de inviabilidade orçamentária), a questão foi resolvida diretamente pelo Poder Constituinte Originário em 1988, graças à articulação de José Wilson Siqueira Campos.',
            pontosChave: [
              'Sarney vetou duas vezes projetos de lei em 1985; em 1988, a criação veio no próprio ADCT da Constituição Federal, imune a veto presidencial!',
              'O Tocantins é o estado mais jovem da Federação brasileira.',
            ],
          },
        ],
        tabelaComparativa: {
          titulo: 'Linha do Tempo da Emancipação do Tocantins',
          colunas: ['Ano', 'Evento / Marco', 'Protagonista / Efeito'],
          linhas: [
            ['1809', 'Criação da Comarca do Norte', 'Joaquim Theotônio Segurado (Norte separado administrativamente).'],
            ['1821–22', 'Governo Provisório Autônomo', 'Tentativa de separação na crise da Independência (reintegrado em 1823).'],
            ['1956', 'Manifesto de Porto Nacional & CONORTE', 'Juiz Feliciano Machado Braga e movimento estudantil (Cenog).'],
            ['1958–60', 'Rodovia Belém-Brasília (BR-153)', 'Integração terrestre com o Centro-Sul e explosão demográfica.'],
            ['1985', 'Dois vetos presidenciais', 'Projetos de criação aprovados no Congresso, mas vetados por José Sarney.'],
            ['1988', 'Art. 13 do ADCT (CF/88)', 'Criação definitiva do Estado do Tocantins em 05/10/1988 (Siqueira Campos).'],
          ],
        },
        exemploAplicado: {
          titulo: 'Análise CEBRASPE — Vetos de 1985 vs. Criação pelo ADCT em 1988',
          cenario:
            'Questão afirma que o Estado do Tocantins foi criado por lei complementar federal sancionada pelo Presidente da República em 1988 após plebiscito popular realizado no mesmo ano.',
          analisePassoAPasso: [
            '1º — Verifique o instrumento jurídico: em 1985 houve projetos de lei vetados pelo Presidente; em 1988 NÃO foi lei complementar.',
            '2º — A criação decorreu diretamente do Art. 13 do Ato das Disposições Constitucionais Transitórias (ADCT) da CF/88, promulgado em 5 de outubro de 1988 (sem sanção presidencial e sem plebiscito prévio em 1988).',
          ],
          conclusaoBanca: 'Assertiva ERRADA! O Tocantins nasceu diretamente do texto constitucional transitório (Art. 13 do ADCT).',
        },
        jurisprudenciaVinculada: [
          'Art. 13 do ADCT da CF/88: criou o Estado do Tocantins pelo desmembramento da área descrita na emenda de criação.',
        ],
        mnemonicos: [
          {
            sigla: '1809 · 1956 · 1988',
            significado: 'Comarca do Norte · CONORTE · Art. 13 ADCT',
            aplicacao: 'Três datas que cobrem 80% das questões de história política do Tocantins.',
          },
        ],
        dicasProva: [
          'Memorize a grafia e o significado do lema da bandeira: "Co Yvy Ore Retama" (Esta terra é nossa).',
          'Não confunda a criação do Estado (05/10/1988) com a instalação efetiva (01/01/1989) nem com a fundação de Palmas (20/05/1989).',
        ],
        pegadinhasComparadas: [
          {
            certo: 'O Tocantins foi criado em 5 de outubro de 1988 diretamente pelo Art. 13 do ADCT da Constituição Federal.',
            pegadinha: 'Dizer que foi criado por lei complementar sancionada em 1989 após plebiscito nacional.',
          },
        ],
        armadilhaBanca:
          'Confundir a data de criação do Estado (5 de outubro de 1988), a posse do primeiro governador em Miracema do Tocantins (1º de janeiro de 1989) e a fundação de Palmas (20 de maio de 1989).',
        miniQuizFixacao: [
          {
            pergunta: 'Qual dispositivo constitucional criou oficialmente o Estado do Tocantins?',
            opcoes: [
              'Art. 13 do ADCT da Constituição Federal de 1988.',
              'Lei Complementar nº 101/1989 sancionada pela Presidência.',
              'Art. 144 da Constituição do Estado de Goiás.',
            ],
            corretaIndex: 0,
            explicacao: 'O Estado do Tocantins foi criado diretamente pelo Poder Constituinte Originário no Art. 13 do ADCT da CF/88 (promulgada em 05/10/1988).',
          },
          {
            pergunta: 'Quem liderou o primeiro movimento separatista institucional na Comarca do Norte (1809)?',
            opcoes: [
              'Joaquim Theotônio Segurado.',
              'Frei Manoel Procópio do Coração de Maria.',
              'Marechal Cândido Rondon.',
            ],
            corretaIndex: 0,
            explicacao: 'Joaquim Theotônio Segurado foi o ouvidor da Comarca do Norte (1809) e precursor histórico da autonomia tocantinense.',
          },
        ],
        questoesRelacionadasIds: ['pcto-to-01', 'pcto-to-02'],
        questoesDisciplinaId: 'geohistoria-tocantins',
        leiSecaDiplomaId: 'legislacao-estadual-to',
      },
      {
        id: 'to-criacao-palmas-organizacao-politica',
        titulo: 'Criação de 1988, Capital Provisória (Miracema) & Fundação de Palmas',
        subtitulo: 'Art. 13 do ADCT, Instalação em 1º/01/1989, Projeto Urbanístico de Palmas & Governança',
        artigosOuFundamentos: [
          'Criação jurídica: 5 de outubro de 1988 (promulgação da CF/88)',
          'Capital provisória e instalação: 1º de janeiro de 1989 em Miracema do Tocantins',
          'Fundação de Palmas: 20 de maio de 1989 (transferência definitiva da capital em 1º/01/1990)',
          'Divisão político-administrativa: 139 municípios · Constituição Estadual do TO promulgada em 5 de outubro de 1989',
        ],
        resumoDoutrinario:
          'Após sua criação no Art. 13 do ADCT, o Tocantins precisou organizar em tempo recorde seus Três Poderes, sua Constituição Estadual e sua capital planejada. Miracema do Tocantins exerceu o papel de capital provisória em 1989 enquanto o plano diretor de Palmas — última capital estadual planejada do século XX no Brasil — era implantado na margem direita do Rio Tocantins (atual lago da UHE Luís Eduardo Magalhães/Lajeado).',
        secoesDoutrina: [
          {
            titulo: '1. Da Instalação em Miracema à Constituição Estadual (1989)',
            conteudo:
              'Criado formalmente pelo art. 13 do Ato das Disposições Constitucionais Transitórias (ADCT) da Constituição Federal de 5 de outubro de 1988 — que desmembrou a porção norte do Estado de Goiás acima do paralelo 13º sul sem necessidade de novo plebiscito estadual —, o Tocantins realizou em 15 de novembro de 1988 suas primeiras eleições diretas, elegendo José Wilson Siqueira Campos como o primeiro governador (posse em 1º de janeiro de 1989 em Miracema do Tocantins, capital provisória situada às margens do Rio Tocantins). Na mesma data foram instalados o Tribunal de Justiça do Tocantins e a Assembleia Legislativa Constituinte, responsável por promulgar a Constituição Estadual em 5 de outubro de 1989, exatamente um ano após a Carta Federal.',
            pontosChave: [
              'Miracema do Tocantins foi a capital provisória durante o ano de 1989.',
              'O Tocantins integra a Região Norte do Brasil (IBGE), apesar de sua forte ligação histórica com o Centro-Oeste (Goiás) e de compor a Amazônia Legal.',
            ],
          },
          {
            titulo: '2. Palmas: A Última Capital Planejada do Século XX',
            conteudo:
              'Fundada oficialmente em 20 de maio de 1989 em área desmembrada do município de Porto Nacional (junto à Serra do Lajeado e à margem direita do Rio Tocantins), Palmas teve seu projeto urbanístico concebido pelos arquitetos Luiz Fernando Cruvinel Teixeira e Walfredo Antunes de Oliveira Filho (Grupo Quatro). O traçado adota quadras planejadas (ARNO/ARSE — Norte e Sul, Oeste e Leste) organizadas em torno da Praça dos Girassóis, uma das maiores praças públicas do mundo, que abriga o Palácio Araguaia (sede do Executivo), a Assembleia Legislativa e o Tribunal de Justiça.',
            pontosChave: [
              'Data de fundação de Palmas: 20 de maio de 1989; instalação efetiva como capital: 1º de janeiro de 1990.',
              'Siglas das quadras: A = Avenida/Área; R = Residencial; N/S = Norte/Sul; E/O = Leste/Oeste em relação à Praça dos Girassóis e à Avenida JK/Teotônio Segurado.',
            ],
          },
          {
            titulo: '3. Divisão Municipal (139 Municípios) e Polos Urbanos',
            conteudo:
              'O Estado do Tocantins conta atualmente com 139 municípios distribuídos em uma área aproximada de 277.423 km². Além da capital Palmas (centro político-administrativo e de serviços), destacam-se como polos regionais Araguaína (capital econômica do norte, forte em pecuária, comércio e logística na BR-153 — também cidade de aplicação das provas da PC-TO), Gurupi (polo do sul tocantinense, eixo rodoviário e universitário), Porto Nacional (berço histórico e cultural), Paraíso do Tocantins e Colinas do Tocantins.',
            pontosChave: [
              'As 3 cidades-polo com provas da PC-TO: Palmas, Araguaína e Gurupi.',
              'O Tocantins faz divisa com 6 estados: Maranhão, Piauí, Bahia, Goiás, Mato Grosso e Pará.',
            ],
          },
        ],
        tabelaComparativa: {
          titulo: 'Principais Polos Urbanos e Limites do Tocantins',
          colunas: ['Polo / Região', 'Destaque Econômico e Histórico', 'Observação de Prova'],
          linhas: [
            ['Palmas (Centro)', 'Capital planejada (1989), serviços públicos, Praça dos Girassóis', 'Área desmembrada de Porto Nacional; Lago de Lajeado.'],
            ['Araguaína (Norte)', 'Pecuária bovina, frigoríficos, comércio e eixo BR-153', 'Maior polo econômico do norte tocantinense.'],
            ['Gurupi (Sul)', 'Agroindústria, educação e entroncamento BR-153 / BR-242', 'Principal polo urbano da região sul.'],
            ['Porto Nacional', 'Patrimônio histórico colonial, sede da antiga CONORTE', 'Cedeu parte de seu território para criação de Palmas.'],
            ['Bico do Papagaio (Extremo Norte)', 'Fronteira TO–PA–MA (Araguatins, Tocantinópolis, Augustinópolis)', 'Histórico de conflitos agrários (déc. 1970–80).'],
          ],
        },
        exemploAplicado: {
          titulo: 'Caso CEBRASPE — Capital Provisória e Região Geográfica do IBGE',
          cenario:
            'Item afirma que o Tocantins, por ter sido desmembrado de Goiás, pertence à Região Centro-Oeste do IBGE e teve Porto Nacional como capital provisória em 1989.',
          analisePassoAPasso: [
            '1º — Erro geográfico: o IBGE enquadra o Tocantins na REGIÃO NORTE (junto com AC, AM, AP, PA, RO e RR).',
            '2º — Erro histórico: a capital provisória em 1989 foi MIRACEMA DO TOCANTINS (e não Porto Nacional).',
          ],
          conclusaoBanca: 'ERRADO pelos dois motivos: Região Norte (IBGE) e capital provisória Miracema do Tocantins.',
        },
        jurisprudenciaVinculada: [
          'Constituição do Estado do Tocantins (05/10/1989): disciplina a estrutura da segurança pública e dos municípios tocantinenses.',
        ],
        mnemonicos: [
          {
            sigla: 'MA-PI-BA-GO-MT-PA (6 DIVISAS)',
            significado: 'Os 6 estados vizinhos do Tocantins em sentido horário',
            aplicacao: 'Lembre-se: o Tocantins é o estado com mais divisas entre os da Região Norte!',
          },
        ],
        dicasProva: [
          'Não confunda criação (05/10/1988), instalação em Miracema (01/01/1989), fundação de Palmas (20/05/1989) e instalação da capital em Palmas (01/01/1990).',
          'Número exato de municípios do TO: 139.',
        ],
        pegadinhasComparadas: [
          {
            certo: 'O Tocantins integra a Região Norte do Brasil (IBGE) e toda a sua área compõe a Amazônia Legal.',
            pegadinha: 'Incluir o Tocantins na Região Centro-Oeste apenas por ter sido desmembrado de Goiás.',
          },
        ],
        armadilhaBanca:
          'Trocar Miracema do Tocantins por Porto Nacional ou Gurupi como capital provisória, ou errar a região oficial do IBGE (Norte, nunca Centro-Oeste).',
        miniQuizFixacao: [
          {
            pergunta: 'Qual município serviu como capital provisória do Estado do Tocantins em 1989?',
            opcoes: ['Miracema do Tocantins.', 'Araguaína.', 'Porto Nacional.'],
            corretaIndex: 0,
            explicacao: 'Miracema do Tocantins foi a capital provisória de 1º/01/1989 até a transferência efetiva para Palmas em 1º/01/1990.',
          },
          {
            pergunta: 'Quantos estados brasileiros fazem fronteira/divisa com o Tocantins?',
            opcoes: ['6 estados (MA, PI, BA, GO, MT e PA).', '4 estados (GO, BA, MA e PA).', '5 estados (MA, BA, GO, MT e PA).'],
            corretaIndex: 0,
            explicacao: 'Em sentido horário: Maranhão, Piauí, Bahia, Goiás, Mato Grosso e Pará — totalizando 6 estados.',
          },
        ],
        questoesRelacionadasIds: ['pcto-to-03', 'pcto-to-04'],
        questoesDisciplinaId: 'geohistoria-tocantins',
        leiSecaDiplomaId: 'legislacao-estadual-to',
      },
      {
        id: 'to-geografia-cerrado-hidrografia',
        titulo: 'Geografia Física: Cerrado, Transição Amazônica, Bacia Tocantins-Araguaia & Unidades',
        subtitulo: 'Ilha do Bananal, Jalapão, Serra do Lajeado, Clima Tropical & Usinas Hidrelétricas',
        artigosOuFundamentos: [
          'Vegetação: domínio do Cerrado (~87%) com faixa de transição para a Floresta Amazônica no extremo norte/oeste',
          'Hidrografia: Bacia Hidrográfica do Tocantins-Araguaia (a maior bacia totalmente brasileira)',
          'Ilha do Bananal: maior ilha fluvial do mundo (entre o Rio Araguaia e o Rio Javaés, sudoeste do TO)',
          'Parque Estadual do Jalapão: dunas douradas, fervedouros e capim-dourado (leste do Estado, próximo à BA/PI/MA)',
        ],
        resumoDoutrinario:
          'O território tocantinense apresenta posição geográfica estratégica de transição entre o Brasil Central e a Amazônia. Seu relevo alterna depressões, chapadões e serras (como a Serra do Lajeado e as Serras Gerais), sob clima tropical típico com duas estações bem definidas (chuvosa de outubro a abril e seca de maio a setembro). A Bacia Tocantins-Araguaia abastece grandes usinas hidrelétricas e abriga ecossistemas únicos como a Ilha do Bananal e o Jalapão.',
        secoesDoutrina: [
          {
            titulo: '1. Relevo, Clima e Biomas (Cerrado e Transição Amazônica)',
            conteudo:
              'Com altitude predominante entre 200 e 500 metros (atingindo cotas mais altas nas Serras Gerais, como o Pico do Papagaio/Serra do Lajeado), o relevo do Tocantins combina depressões interplanálticas e planaltos residuais propícios à mecanização agrícola. O clima é tropical semiúmido (Aw na classificação de Köppen), caracterizado por elevadas temperaturas durante todo o ano e duas estações nítidas: verão chuvoso (outubro–abril) e inverno seco (maio–setembro, com queda drástica de umidade relativa do ar). Cerca de 87% do estado está coberto pelo Bioma Cerrado (com fitofisionomias de cerrado sentido restrito, cerradão, veredas e matas de galeria), enquanto o norte e extremo oeste (ex.: Bico do Papagaio) apresentam transição para a Floresta Amazônica.',
            pontosChave: [
              'Clima Aw (tropical com estação seca de inverno): favoreceu queimadas no período crítico entre julho e setembro.',
              'Todo o Tocantins faz parte da Amazônia Legal, mas seu bioma predominante é o CERRADO (e não a floresta densa).',
            ],
          },
          {
            titulo: '2. Bacia Tocantins-Araguaia & Complexo Hidrelétrico',
            conteudo:
              'A Bacia Hidrográfica Tocantins-Araguaia é a maior bacia integralmente localizada em território brasileiro (embora suas nascentes fiquem em Goiás e Mato Grosso e a foz no Pará/estuário do Amazonas). Os rios Tocantins e Araguaia correm de sul para norte e encontram-se no extremo norte do estado (Bico do Papagaio). Ao longo do Rio Tocantins instalaram-se importantes usinas hidrelétricas: Luís Eduardo Magalhães (Lajeado, que formou o lago de Palmas), Peixe Angical, São Salvador e Estreito (divisa TO–MA), tornando o Tocantins grande exportador de energia limpa.',
            pontosChave: [
              'Rio Javaés é o braço menor do Rio Araguaia que fecha o contorno da Ilha do Bananal.',
              'O Lago de Lajeado (UHE Luís Eduardo Magalhães) banha Palmas, Porto Nacional e Miracema.',
            ],
          },
          {
            titulo: '3. Patrimônios Naturais: Ilha do Bananal, Jalapão e Cantão',
            conteudo:
              'No sudoeste do estado encontra-se a Ilha do Bananal, reconhecida como a maior ilha fluvial do mundo (~20 mil km²), formada pelos rios Araguaia e Javaés; ela abriga o Parque Nacional do Araguaia e terras indígenas (Karajá e Javaé). A leste, na fronteira com Bahia, Piauí e Maranhão, situa-se o Parque Estadual do Jalapão (Mateiros, São Félix do Tocantins, Ponte Alta), famoso pelos fervedouros (ressurgência de águas subterrâneas do Aquífero Urucuia), dunas alaranjadas, cachoeiras e o artesanato sustentável de capim-dourado. No oeste, o Parque Estadual do Cantão destaca-se pelo encontro de três ecossistemas (Cerrado, Amazônia e várzeas semelhantes ao Pantanal).',
            pontosChave: [
              'Ilha do Bananal = rios Araguaia e Javaés (NÃO fica no Rio Tocantins!).',
              'Parque do Cantão = área de transição Amazônia–Cerrado–Pantanal (ecótono raro).',
            ],
          },
        ],
        tabelaComparativa: {
          titulo: 'Grandes Ecossistemas e Unidades de Conservação do Tocantins',
          colunas: ['Unidade / Área', 'Localização', 'Característica-Chave'],
          linhas: [
            ['Ilha do Bananal', 'Sudoeste (Rio Araguaia/Javaés)', 'Maior ilha fluvial do mundo; terras indígenas Karajá e Javaé.'],
            ['Parque Estadual do Jalapão', 'Leste (Mateiros/Ponte Alta)', 'Dunas douradas, fervedouros (ressurgência), capim-dourado e Cerrado.'],
            ['Parque Estadual do Cantão', 'Oeste (rio Coco/Araguaia)', 'Ecótono raro entre Amazônia, Cerrado e planícies alagadas.'],
            ['Lago de Lajeado (UHE LEM)', 'Centro (Palmas/Porto)', 'Usina Luís Eduardo Magalhães no Rio Tocantins; lazer e geração elétrica.'],
          ],
        },
        exemploAplicado: {
          titulo: 'Pegadinha CEBRASPE — Localização da Ilha do Bananal',
          cenario:
            'Questão afirma que a Ilha do Bananal é a maior ilha fluvial do mundo e está situada no leito principal do Rio Tocantins, próximo a Palmas.',
          analisePassoAPasso: [
            '1º — "Maior ilha fluvial do mundo": verdadeiro.',
            '2º — "Leito principal do Rio Tocantins, próximo a Palmas": FALSO! Ela é formada pelo Rio Araguaia e seu braço menor, o Rio Javaés, no sudoeste do Tocantins.',
          ],
          conclusaoBanca: 'ERRADO. A banca troca deliberadamente Araguaia/Javaés por Tocantins.',
        },
        jurisprudenciaVinculada: [
          'Política Estadual de Recursos Hídricos e Áreas de Preservação no Jalapão e Parque Nacional do Araguaia (ICMBio/Naturatins).',
        ],
        mnemonicos: [
          {
            sigla: 'BANANAL = ARAGUAIA + JAVAÉS',
            significado: 'Rios formadores da maior ilha fluvial do mundo',
            aplicacao: 'Elimina na hora a pegadinha clássica de atribuir a Ilha do Bananal ao Rio Tocantins.',
          },
        ],
        dicasProva: [
          'Lembre-se da diferença: "Amazônia Legal" é conceito político-administrativo (inclui 100% do TO); "Bioma Amazônia" ocupa apenas a pequena porção norte/oeste do estado.',
          'Fervedouros do Jalapão têm fenômeno físico de ressurgência: não se afunda por pressão da água subterrânea.',
        ],
        pegadinhasComparadas: [
          {
            certo: 'A Ilha do Bananal fica entre o Rio Araguaia e o braço Javaés, no sudoeste tocantinense.',
            pegadinha: 'Dizer que a Ilha do Bananal fica no Rio Tocantins ou no extremo norte (Bico do Papagaio).',
          },
        ],
        armadilhaBanca:
          'Confundir a bacia integralmente brasileira (Tocantins-Araguaia) com a bacia Amazônica, ou afirmar que mais de 80% do Tocantins é coberto por floresta amazônica densa.',
        miniQuizFixacao: [
          {
            pergunta: 'Qual bioma recobre aproximadamente 87% do território do Estado do Tocantins?',
            opcoes: ['Cerrado.', 'Floresta Amazônica densa.', 'Caatinga.'],
            corretaIndex: 0,
            explicacao: 'Apesar de integrar integralmente a Amazônia Legal, cerca de 87% do Tocantins é recoberto pelo Bioma Cerrado.',
          },
          {
            pergunta: 'Quais rios delimitam a Ilha do Bananal?',
            opcoes: ['Rio Araguaia e Rio Javaés.', 'Rio Tocantins e Rio Manuel Alves.', 'Rio Sono e Rio Balsas.'],
            corretaIndex: 0,
            explicacao: 'A maior ilha fluvial do mundo é abraçada pelo Rio Araguaia e pelo seu braço menor, o Rio Javaés.',
          },
        ],
        questoesRelacionadasIds: ['pcto-to-05', 'pcto-to-06'],
        questoesDisciplinaId: 'geohistoria-tocantins',
        leiSecaDiplomaId: 'legislacao-estadual-to',
      },
      {
        id: 'to-economia-matopiba-infraestrutura',
        titulo: 'Economia Tocantinense, Fronteira Agrícola MATOPIBA & Eixos Logísticos',
        subtitulo: 'Agronegócio, Soja, Pecuária, Ferrovia Norte-Sul, BR-153 & Energia Limpa',
        artigosOuFundamentos: [
          'MATOPIBA: fronteira agrícola moderna composta por Maranhão, Tocantins, Piauí e Bahia (Embrapa)',
          'Agropecuária: soja, milho, arroz irrigado (bacia do Formoso/Lagoa da Confusão) e rebanho bovino (~10+ milhões de cabeças)',
          'Logística: Rodovia Belém-Brasília (BR-153), BR-242, Ferrovia Norte-Sul (Porto Nacional / Palmeirante / Colinas / Aguiarnópolis)',
          'Matriz energética: superavitária e majoritariamente hidrelétrica (Lajeado, Peixe Angical, São Salvador, Estreito)',
        ],
        resumoDoutrinario:
          'A economia do Tocantins evoluiu de uma estrutura baseada na pecuária extensiva e extrativismo para tornar-se uma potência agroexportadora integrada ao corredor Centro-Norte do Brasil. Integrante do MATOPIBA, o estado combina expansão da soja e do milho com arrozeiras irrigadas no vale do Rio Formoso, forte setor de serviços concentrado em Palmas e papel estratégico no escoamento via Ferrovia Norte-Sul e BR-153.',
        secoesDoutrina: [
          {
            titulo: '1. Agronegócio, Pecuária e o Fenômeno MATOPIBA',
            conteudo:
              'A expressão MATOPIBA (acrônimo de Maranhão, Tocantins, Piauí e Bahia) designa a principal fronteira agrícola do Cerrado brasileiro no século XXI. No Tocantins, a disponibilidade de terras planas, o avanço tecnológico da Embrapa (calagem de solos ácidos) e o regime regular de chuvas impulsionaram a soja, o milho safrinha e o algodão em municípios como Campos Lindos, Pedro Afonso, Porto Nacional, Silvanópolis e Mateiros. No sudoeste (Lagoa da Confusão e Formoso do Araguaia), projetos de irrigação por subirrigação consolidaram o estado como um dos maiores produtores de arroz do Brasil. Na pecuária, o Tocantins ostenta um dos maiores rebanhos bovinos do Norte, com forte presença de frigoríficos exportadores em Araguaína e Paraíso.',
            pontosChave: [
              'MATOPIBA = 100% do território do Tocantins está inserido na delimitação oficial (além de partes de MA, PI e BA).',
              'Lagoa da Confusão e Formoso do Araguaia = destaque na produção de arroz irrigado.',
            ],
          },
          {
            titulo: '2. Infraestrutura Logística: BR-153 e Ferrovia Norte-Sul',
            conteudo:
              'A espinha dorsal rodoviária do estado é a BR-153 (Belém-Brasília), que corta o Tocantins de sul a norte ligando Gurupi, Paraíso do Tocantins, Guaraí, Colinas e Araguaína, conectando o Centro-Sul ao Porto de Itaqui (São Luís/MA) e a Belém (PA). Paralelamente, a Ferrovia Norte-Sul (FNS) — com pátios multimodais em Porto Nacional, Guaraí, Colinas e Palmeirante — reduziu drasticamente o custo de frete da soja tocantinense, permitindo conexão tanto para o norte (via Estrada de Ferro Carajás até o Porto de Itaqui/MA) quanto para o sul (Porto de Santos/SP).',
            pontosChave: [
              'Pátio multimodal da Ferrovia Norte-Sul em Porto Nacional integra o escoamento de grãos do Tocantins.',
              'Ligação ferroviária para exportação no norte desemboca no Porto do Itaqui (Maranhão).',
            ],
          },
          {
            titulo: '3. Indústria, Setor de Serviços e Geração de Energia',
            conteudo:
              'Em termos de participação no PIB estadual, o setor terciário (serviços, administração pública em Palmas, comércio e turismo ecológico no Jalapão) detém a maior fatia — característica comum a economias com forte estrutura estatal jovem. A indústria concentra-se principalmente no processamento agroindustrial (frigoríficos, laticínios, esmagamento de soja, etanol de cana em Pedro Afonso) e na geração de energia elétrica. As hidrelétricas no Rio Tocantins geram mais eletricidade do que o consumo interno do estado, exportando energia ao Sistema Interligado Nacional (SIN).',
            pontosChave: [
              'O Tocantins é exportador líquido de energia elétrica renovável (hidrelétricas).',
              'O setor de serviços lidera o PIB tocantinense; a agropecuária lidera as exportações externas.',
            ],
          },
        ],
        tabelaComparativa: {
          titulo: 'Matriz Econômica e Logística do Tocantins',
          colunas: ['Setor / Eixo', 'Principais Municípios / Infraestrutura', 'Relevância Estratégica'],
          linhas: [
            ['Grãos (MATOPIBA)', 'Campos Lindos, Pedro Afonso, Porto Nacional', 'Soja e milho lideram a pauta de exportações.'],
            ['Arroz Irrigado', 'Lagoa da Confusão e Formoso do Araguaia', 'Bacia do Rio Formoso (destaque nacional).'],
            ['Pecuária & Frigoríficos', 'Araguaína, Paraíso do Tocantins, Gurupi', 'Rebanho bovino voltado à exportação.'],
            ['Ferrovia Norte-Sul + BR-153', 'Eixo Sul–Norte + Porto do Itaqui (MA)', 'Redução do custo logístico de exportação.'],
          ],
        },
        exemploAplicado: {
          titulo: 'Análise CEBRASPE — MATOPIBA e Escoamento Ferroviário',
          cenario:
            'Questão afirma que o Tocantins não integra o MATOPIBA por pertencer à Região Norte, e que sua produção de soja é escoada exclusivamente por hidrovias até o Porto de Manaus.',
          analisePassoAPasso: [
            '1º — "Não integra o MATOPIBA": FALSO! O "TO" de MA-TO-PI-BA é justamente Tocantins.',
            '2º — "Exclusivamente por hidrovias até Manaus": FALSO! O principal escoamento dá-se pela BR-153 e Ferrovia Norte-Sul rumo ao Porto do Itaqui (MA) e ao Porto de Santos (SP).',
          ],
          conclusaoBanca: 'ERRADO. O TO é eixo central do MATOPIBA e da Ferrovia Norte-Sul.',
        },
        jurisprudenciaVinculada: [
          'Padrão CEBRASPE: cobra conexão entre geografia econômica (MATOPIBA/FNS) e infraestrutura estratégica nacional.',
        ],
        mnemonicos: [
          {
            sigla: 'MA · TO · PI · BA',
            significado: 'Maranhão, Tocantins, Piauí e Bahia',
            aplicacao: 'Principal fronteira agrícola moderna no Cerrado brasileiro.',
          },
        ],
        dicasProva: [
          'Diferencie: no PIB do Tocantins, o maior peso é o setor de SERVIÇOS (incl. Adm. Pública); nas exportações, o maior peso é o AGRONEGÓCIO (soja e carne bovina).',
        ],
        pegadinhasComparadas: [
          {
            certo: 'A Ferrovia Norte-Sul conecta o Tocantins tanto ao Porto do Itaqui (MA) quanto ao eixo Sudeste/Sul.',
            pegadinha: 'Dizer que o Tocantins escoa sua produção apenas pela Ferrovia de Carajás ou pela Hidrovia do Amazonas.',
          },
        ],
        armadilhaBanca:
          'Confundir o setor que mais exporta (agropecuária) com o setor que mais participa do PIB total (serviços/administração pública), ou dizer que a região de Araguaína é exclusivamente industrial.',
        miniQuizFixacao: [
          {
            pergunta: 'Qual é o principal corredor rodoviário que corta o Tocantins de sul a norte?',
            opcoes: ['BR-153 (Belém-Brasília).', 'BR-101.', 'BR-319.'],
            corretaIndex: 0,
            explicacao: 'A BR-153 (Belém-Brasília) é o principal eixo rodoviário federal de integração do Tocantins.',
          },
          {
            pergunta: 'Quais municípios tocantinenses destacam-se historicamente pela produção de arroz irrigado?',
            opcoes: ['Lagoa da Confusão e Formoso do Araguaia.', 'Mateiros e São Félix do Tocantins.', 'Augustinópolis e Xambioá.'],
            corretaIndex: 0,
            explicacao: 'O vale do Rio Formoso (Lagoa da Confusão e Formoso do Araguaia) abriga grandes projetos de arroz irrigado.',
          },
        ],
        questoesRelacionadasIds: ['pcto-to-07', 'pcto-to-08'],
        questoesDisciplinaId: 'geohistoria-tocantins',
      },
      {
        id: 'to-sociedade-cultura-povos-indigenas',
        titulo: 'Sociedade, Povos Indígenas, Quilombolas, Conflitos Agrários & Cultura do TO',
        subtitulo: 'Bico do Papagaio, Etnias Originárias, Capim-Dourado, Guerrilha do Araguaia & Demografia',
        artigosOuFundamentos: [
          'Etnias indígenas no TO: Karajá, Javaé, Xambioá, Xerente, Krahô, Apinajé, Krahô-Kanela e Avá-Canoeiro',
          'Comunidades quilombolas: destaque para a região de Kalunga (divisa GO/TO), Mumbuca (Jalapão) e Barra da Aroeira',
          'Conflitos agrários: tensão histórica no Bico do Papagaio (luta pela terra e Padre Josimo Tavares, 1986)',
          'Cultura e patrimônio: artesanato de capim-dourado (Jalapão), Cavalhadas de Taguatinga, Congos de Natividade e Romaria do Bonfim',
        ],
        resumoDoutrinario:
          'A formação sociocultural do Tocantins é profundamente diversa, resultado do encontro entre povos indígenas tradicionais, comunidades quilombolas sertanejas, migrantes nordestinos/goianos/sulistas chegados após a BR-153 e a criação do estado em 1988. A região do Bico do Papagaio marcou a história recente brasileira pelas lutas agrárias e pela Guerrilha do Araguaia (1972–1975).',
        secoesDoutrina: [
          {
            titulo: '1. Povos Indígenas e Comunidades Quilombolas no Tocantins',
            conteudo:
              'O Tocantins abriga importante população indígena distribuída em terras demarcadas como a Terra Indígena Xerente (Tocantínia), Kraolândia (Itacajá/Goiatins), Apinajé (Tocantinópolis) e a Ilha do Bananal/Parque do Araguaia (povos Karajá, Javaé e Xambioá). Os Karajá destacam-se pelas famosas bonecas de cerâmica (Ritxòkò), reconhecidas como patrimônio cultural imaterial brasileiro. No campo quilombola, o estado preserva comunidades tradicionais centenárias como Mumbuca (pioneira no artesanato sustentável de capim-dourado no Jalapão), Barra da Aroeira e Lagoa da Pedra, além da forte presença de religiosidades populares e festas coloniais herdadas de Natividade, Monte do Carmo e Taguatinga.',
            pontosChave: [
              'Mumbuca (Mateiros/Jalapão) é comunidade quilombola emblemática do artesanato em capim-dourado.',
              'Bonecas de cerâmica Ritxòkò (povo Karajá) são patrimônio imaterial do Brasil.',
            ],
          },
          {
            titulo: '2. Bico do Papagaio, Padre Josimo e Guerrilha do Araguaia',
            conteudo:
              'O extremo norte do Tocantins — conhecido como Bico do Papagaio (triângulo fluvial entre os rios Araguaia e Tocantins, na divisa com Pará e Maranhão) — foi palco de dois grandes episódios da história social contemporânea: (1) a Guerrilha do Araguaia (1972–1975), movimento de resistência armada contra o regime militar sediado principalmente em áreas de mata da região de Xambioá/São Geraldo; e (2) violentos conflitos fundiários na década de 1980 entre posseiros e latifundiários, que resultaram no assassinato do padre e defensor dos trabalhadores rurais Josimo Moraes Tavares (em 1986, em Imperatriz/MA, coordenador da Pastoral da Terra do Bico do Papagaio).',
            pontosChave: [
              'Xambioá (TO) é município diretamente vinculado à história da Guerrilha do Araguaia.',
              'Padre Josimo Tavares (1986) simboliza a luta contra a violência no campo na região do Bico do Papagaio.',
            ],
          },
          {
            titulo: '3. Dinâmica Demográfica e Atualidades Tocantinenses',
            conteudo:
              'Segundo os dados censitários recentes (IBGE), o Tocantins supera 1,5 milhão de habitantes, apresentando taxa de urbanização superior a 80%, impulsionada principalmente por Palmas, Araguaína e Gurupi. O fluxo migratório pós-1988 misturou populações do Maranhão, Pará, Goiás, Bahia e região Sul (produtores rurais). Esse crescimento acelerado exige atenção contínua em políticas públicas de segurança hídrica, combate às queimadas sazonais no Cerrado, ordenamento urbano e segurança pública nas rotas rodoviárias federais — temas diretamente exploráveis tanto na prova objetiva quanto na redação discursiva da PC-TO!',
            pontosChave: [
              'População do Tocantins (~1,5 milhão): estado menos populoso fora do eixo AC/RR/AP, mas com alta taxa de urbanização (>80%).',
              'Cotas no edital PC-TO refletem essa pluralidade: reserva de vagas para PCD, negros, indígenas e quilombolas.',
            ],
          },
        ],
        tabelaComparativa: {
          titulo: 'Mapa Sociocultural e Histórico do Tocantins',
          colunas: ['Referência', 'Região / Município', 'Significado Histórico-Cultural'],
          linhas: [
            ['Povo Karajá (Ritxòkò)', 'Ilha do Bananal', 'Cerâmica declarada Patrimônio Cultural Imaterial pelo IPHAN.'],
            ['Quilombo Mumbuca', 'Mateiros (Jalapão)', 'Tradição quilombola do capim-dourado (manejo sustentável).'],
            ['Guerrilha do Araguaia', 'Xambioá / Bico do Papagaio', 'Episódio histórico de 1972–1975 na divisa TO–PA.'],
            ['Romaria do Bonfim', 'Natividade', 'Uma das maiores manifestações religiosas tradicionais do Norte.'],
          ],
        },
        exemploAplicado: {
          titulo: 'Análise CEBRASPE — Patrimônio Cultural e Capim-Dourado',
          cenario:
            'Questão afirma que o artesanato de capim-dourado é oriundo da região do Bico do Papagaio e que o Tocantins não reconhece comunidades quilombolas tituladas.',
          analisePassoAPasso: [
            '1º — Capim-dourado é típico da região do JALAPÃO (comunidade quilombola de Mumbuca, em Mateiros), e não do Bico do Papagaio.',
            '2º — O Tocantins possui dezenas de comunidades quilombolas reconhecidas, inclusive cotas para indígenas e quilombolas em concursos estaduais.',
          ],
          conclusaoBanca: 'ERRADO. Localização exata: Jalapão (Mumbuca/Mateiros).',
        },
        jurisprudenciaVinculada: [
          'Art. 231 da CF/88 (direitos originários indígenas) e Art. 68 do ADCT (propriedade definitiva aos remanescentes de quilombos).',
        ],
        mnemonicos: [
          {
            sigla: 'JALAPÃO = MUMBUCA + CAPIM-DOURADO',
            significado: 'Símbolo quilombola e econômico-cultural do leste tocantinense',
            aplicacao: 'Ajuda a responder questões de cultura e sustentabilidade do TO.',
          },
        ],
        dicasProva: [
          'Para a redação de 15 linhas da PC-TO, citar a relação entre preservação do Cerrado, povos tradicionais e desenvolvimento sustentável do MATOPIBA eleva a nota de repertório.',
        ],
        pegadinhasComparadas: [
          {
            certo: 'A Guerrilha do Araguaia ocorreu no extremo norte do Tocantins (área de Xambioá) e sul do Pará entre 1972 e 1975.',
            pegadinha: 'Situar a Guerrilha do Araguaia no sul do Tocantins (Gurupi/Dianópolis) ou nos anos 1990.',
          },
        ],
        armadilhaBanca:
          'Misturar tradições regionais de estados vizinhos (Bumba Meu Boi do MA) com patrimônios típicos do TO (Sússia, Congos de Natividade, Romaria do Bonfim, Ritxòkò e Capim-Dourado).',
        miniQuizFixacao: [
          {
            pergunta: 'Qual comunidade quilombola do Jalapão é mundialmente associada ao artesanato de capim-dourado?',
            opcoes: ['Mumbuca (Mateiros).', 'Alcântara.', 'Kalunga de Araguaína.'],
            corretaIndex: 0,
            explicacao: 'A comunidade quilombola de Mumbuca, em Mateiros (Jalapão), é referência histórica no artesanato sustentável de capim-dourado.',
          },
          {
            pergunta: 'Qual município tocantinense está historicamente ligado aos episódios da Guerrilha do Araguaia (1972–1975)?',
            opcoes: ['Xambioá.', 'Dianópolis.', 'Lagoa da Confusão.'],
            corretaIndex: 0,
            explicacao: 'Xambioá, no norte do Tocantins (Bico do Papagaio), foi palco marcante dos acontecimentos ligados à Guerrilha do Araguaia.',
          },
        ],
        questoesRelacionadasIds: ['pcto-to-09'],
        questoesDisciplinaId: 'geohistoria-tocantins',
      },
    ],
  },
  {
    id: 'estatuto-pcto-leis-estaduais',
    nome: 'Estatuto PC-TO, Unificação (4.653/25) & Lei 1.818/07',
    sigla: 'PC-TO',
    concursosAlvo: ['pcto-investigador'],
    descricao:
      'Estatuto dos Servidores da Polícia Civil do Tocantins (Lei Estadual nº 3.461/2019), unificação do Oficial Investigador (Lei nº 4.653/2025), Lei Orgânica Nacional das Polícias Civis (14.735/23) e Regime Jurídico dos Servidores Civis do TO (Lei nº 1.818/2007).',
    topicos: [
      {
        id: 'pcto-estatuto-3461-carreira-unificada',
        titulo: 'Estatuto PC-TO (Lei nº 3.461/2019) & Criação do Oficial Investigador (Lei nº 4.653/2025)',
        subtitulo: 'Unificação de Agente + Escrivão, Etapas do Concurso (Art. 6º) & Alinhamento à Lei 14.735/23',
        artigosOuFundamentos: [
          'Lei Estadual nº 3.461/2019: Estatuto vigente dos Servidores da Polícia Civil do TO (revogou a antiga Lei nº 1.654/2006)',
          'Lei Estadual nº 4.653/2025: unificou os cargos de Agente e Escrivão de Polícia no cargo de Oficial Investigador de Polícia',
          'Lei Federal nº 14.735/2023 (Lei Orgânica Nacional das Polícias Civis): diretriz nacional de 3 carreiras (Delegado, Oficial Investigador, Perito)',
          'Art. 6º da Lei nº 3.461/2019: etapas obrigatórias do concurso (provas, TAF, exames médicos, psicológico, investigação social e Curso de Formação)',
        ],
        resumoDoutrinario:
          'A legislação institucional da Polícia Civil do Tocantins passou por modernização histórica em 2025 com a edição da Lei nº 4.653/2025, adequando o Estatuto (Lei nº 3.461/2019) à Lei Orgânica Nacional das Polícias Civis (Lei Federal nº 14.735/2023). Extinguindo a antiga dualidade entre Agente e Escrivão, o Estado criou a carreira única de Oficial Investigador de Polícia, exigindo nível superior em qualquer área e CNH B, com atribuições integradas de investigação, diligências operacionais e formalização procedimental.',
        secoesDoutrina: [
          {
            titulo: '1. Da Lei nº 1.654/2006 ao Estatuto Vigente (Lei nº 3.461/2019)',
            conteudo:
              'Atenção máxima em prova: muitos materiais antigos ainda citam a Lei nº 1.654/2006, mas ela foi expressamente REVOGADA pela Lei Estadual nº 3.461/2019, que instituiu o atual Estatuto dos Policiais Civis do Tocantins. A norma estabelece a estrutura da corporação, seus princípios fundamentais (legalidade, hierarquia funcional, disciplina, unidade de doutrina, respeito aos direitos humanos e preservação do sigilo legal), além dos deveres, proibições, garantias, direitos, prerrogativas e regime disciplinar dos servidores policiais civis tocantinenses.',
            pontosChave: [
              'Lei vigente = Lei Estadual TO nº 3.461/2019 (a Lei 1.654/2006 está REVOGADA!).',
              'Prerrogativa institucional: porte livre de arma de fogo em todo território nacional na forma da lei e identidade funcional com fé pública.',
            ],
          },
          {
            titulo: '2. Lei nº 4.653/2025: Unificação de Agente e Escrivão em Oficial Investigador',
            conteudo:
              'Inspirada diretamente na Lei Federal nº 14.735/2023 (Lei Orgânica Nacional das Polícias Civis), a Lei Estadual nº 4.653/2025 reorganizou o quadro da PC-TO extinguindo as nomenclaturas separadas de Agente de Polícia e Escrivão de Polícia para transformá-las no cargo único de Oficial Investigador de Polícia. Com isso, o mesmo servidor de nível superior passa a exercer tanto atividades de campo e inteligência (diligências, campanas, cumprimento de mandados, prisões em flagrante) quanto funções cartorárias e de documentação investigativa (lavratura de termos, oitivas, relatórios de investigação e instrução do inquérito policial sob a direção do Delegado de Polícia).',
            pontosChave: [
              'Carreiras policiais civis no modelo nacional (Lei 14.735/23): Delegado de Polícia, Oficial Investigador de Polícia e Perito Oficial Criminal.',
              'Requisito do Oficial Investigador na PC-TO: diploma de nível superior em qualquer área + CNH B ou superior.',
            ],
          },
          {
            titulo: '3. Etapas Obrigatórias de Ingresso (Art. 6º) e Escola Superior de Polícia',
            conteudo:
              'O ingresso na carreira de Oficial Investigador ocorre mediante concurso público de provas ou provas e títulos, exigindo aprovação sequencial em: (1) provas objetiva e discursiva; (2) Teste de Aptidão Física (TAF), de caráter eliminatório; (3) exames médicos/toxicológicos e avaliação psicológica; (4) investigação social e da vida pregressa; e (5) Curso de Formação Profissional (segunda etapa) ministrado pela Escola Superior de Polícia (ESPOL-TO). Durante o estágio probatório de 3 anos (36 meses), avalia-se aptidão, disciplina, assiduidade, produtividade e conduta ilibada.',
            pontosChave: [
              'TAF, exames médicos, psicológico e investigação social têm caráter ELIMINATÓRIO.',
              'Estágio probatório constitucional: 3 anos (36 meses) de efetivo exercício.',
            ],
          },
        ],
        tabelaComparativa: {
          titulo: 'Comparativo Institucional: PC-TO Antes vs. Depois da Lei nº 4.653/2025',
          colunas: ['Critério', 'Modelo Anterior (Lei 3.461/19 original)', 'Modelo Atual (Lei 4.653/2025 + 14.735/23)'],
          linhas: [
            ['Cargos de base', 'Agente de Polícia e Escrivão separados', 'Cargo único: Oficial Investigador de Polícia'],
            ['Escolaridade', 'Nível superior', 'Nível superior em qualquer área + CNH B'],
            ['Atribuições', 'Campo vs. Cartório divididos', 'Integradas: investigação, operação e formalização'],
            ['Estatuto Base', 'Lei nº 1.654/2006 (revogada) → 3.461/2019', 'Lei nº 3.461/2019 com redação da 4.653/2025'],
          ],
        },
        exemploAplicado: {
          titulo: 'Caso CEBRASPE — Atribuição do Oficial Investigador',
          cenario:
            'Questão afirma que, mesmo após a Lei nº 4.653/2025, é vedado ao Oficial Investigador de Polícia do Tocantins reduzir a termo depoimentos e formalizar autos no inquérito policial, atividade exclusiva de Escrivão.',
          analisePassoAPasso: [
            '1º — A Lei nº 4.653/2025 unificou os cargos de Agente e Escrivão em Oficial Investigador de Polícia.',
            '2º — Logo, o Oficial Investigador possui atribuição tanto de campo/investigação quanto de documentação/escrivania do procedimento investigativo.',
          ],
          conclusaoBanca: 'ERRADO. As funções cartorárias e investigativas foram unificadas no Oficial Investigador.',
        },
        jurisprudenciaVinculada: [
          'Lei Federal nº 14.735/2023 (arts. 17–21) — Diretrizes nacionais das polícias civis e garantia de isonomia/unificação.',
        ],
        mnemonicos: [
          {
            sigla: '3.461/19 + 4.653/25',
            significado: 'Estatuto PC-TO + Unificação do Oficial Investigador',
            aplicacao: 'Memorize: a antiga 1.654/2006 já está revogada!',
          },
        ],
        dicasProva: [
          'Se a banca citar "Agente e Escrivão permanecem como carreiras distintas na PC-TO", marque ERRADO sem hesitar.',
          'O Delegado de Polícia continua exercendo a presidência do inquérito policial e a chefia jurídica das investigações.',
        ],
        pegadinhasComparadas: [
          {
            certo: 'A Lei nº 3.461/2019 é o Estatuto vigente da PC-TO, atualizada pela Lei nº 4.653/2025 que criou o Oficial Investigador.',
            pegadinha: 'Citar a Lei nº 1.654/2006 como estatuto vigente da PC-TO ou exigir formação exclusiva em Direito para Oficial Investigador.',
          },
        ],
        armadilhaBanca:
          'Exigir bacharelado em Direito para Oficial Investigador (falso — qualquer área de nível superior; Direito + 3 anos é apenas para Delegado!).',
        miniQuizFixacao: [
          {
            pergunta: 'Qual lei estadual do Tocantins unificou os cargos de Agente e Escrivão em Oficial Investigador de Polícia?',
            opcoes: ['Lei Estadual nº 4.653/2025.', 'Lei Estadual nº 1.654/2006.', 'Lei Estadual nº 1.818/2007.'],
            corretaIndex: 0,
            explicacao: 'A Lei nº 4.653/2025 alterou o Estatuto (Lei nº 3.461/2019) para criar o cargo unificado de Oficial Investigador, alinhado à Lei nº 14.735/2023.',
          },
          {
            pergunta: 'Qual é o requisito de escolaridade para o cargo de Oficial Investigador da PC-TO?',
            opcoes: [
              'Nível superior em qualquer área de formação + CNH B.',
              'Bacharelado em Direito + 3 anos de atividade jurídica.',
              'Nível médio completo + CNH A.',
            ],
            corretaIndex: 0,
            explicacao: 'Exige-se diploma de nível superior em qualquer área de formação (reconhecido pelo MEC) e CNH B ou superior.',
          },
        ],
        questoesRelacionadasIds: ['pcto-leg-01', 'pcto-leg-02'],
        questoesDisciplinaId: 'estatuto-pcto',
        leiSecaDiplomaId: 'legislacao-estadual-to',
      },
      {
        id: 'pcto-regime-disciplinar-pad-3461',
        titulo: 'Regime Disciplinar, Transgressões, Penalidades & PAD Policial (Lei nº 3.461/2019)',
        subtitulo: 'Deveres, Proibições, Demissão, Cassação de Aposentadoria, Sindicância & Prescrição',
        artigosOuFundamentos: [
          'Deveres e ética policial: sigilo funcional, respeito à dignidade da pessoa humana e urbanidade no atendimento',
          'Sanções disciplinares: advertência/repreensão, suspensão (conforme gravidade), demissão e cassação de aposentadoria/disponibilidade',
          'Independência das instâncias: administrativa, civil e penal (absolvição penal por negativa de autoria ou inexistência do fato vincula a administrativa!)',
          'Garantias no PAD: contraditório, ampla defesa e Súmula Vinculante 5 STF (defesa técnica por advogado é facultativa)',
        ],
        resumoDoutrinario:
          'O regime disciplinar da Polícia Civil do Tocantins impõe elevado padrão ético e funcional. Qualquer violação aos deveres ou incidência em proibições estatutárias sujeita o servidor às penalidades disciplinares apuradas em Sindicância ou Processo Administrativo Disciplinar (PAD), respeitados o devido processo legal, o contraditório e a ampla defesa, sob controle interno da Corregedoria-Geral de Polícia Civil e controle externo do Ministério Público (art. 129, VII CF).',
        secoesDoutrina: [
          {
            titulo: '1. Transgressões Disciplinares, Acumulação e Vedações',
            conteudo:
              'Entre as principais transgressões disciplinares policiais previstas no estatuto estadual destacam-se: violar sigilo de investigação ou de procedimento policial; valer-se do cargo ou da carteira funcional para lograr proveito ilícito pessoal ou de terceiros; praticar usura, coação ou abuso contra preso ou cidadão; ausentar-se do serviço sem autorização ou deixar de cumprir ordem legal de superior hierárquico (ressalvadas ordens manifestamente ilegais!). O policial civil também se submete à regra constitucional da vedação de acumulação remunerada de cargos públicos (art. 37, XVI CF), salvo as exceções constitucionais com compatibilidade de horários.',
            pontosChave: [
              'Ordem manifestamente ilegal NÃO deve ser cumprida pelo policial civil.',
              'Usar a carteira funcional/porte para vantagem privada é falta disciplinar grave sujeita a demissão.',
            ],
          },
          {
            titulo: '2. Espécies de Penalidades e Independência das Instâncias',
            conteudo:
              'As sanções administrativas seguem gradação de proporcionalidade conforme a natureza, gravidade, antecedentes e dano causado ao serviço público: (1) repreensão/advertência (faltas leves, por escrito); (2) suspensão (reincidência ou falta média/grave, com perda da remuneração dos dias suspensos, não podendo exceder 90 dias no padrão estatutário); (3) demissão (faltas graves como improbidade, corrupção, crime contra a administração, abandono de cargo); e (4) cassação de aposentadoria ou disponibilidade. As responsabilidades civil, penal e administrativa são independentes e cumuláveis — mas a absolvição criminal por INEXISTÊNCIA DO FATO ou NEGATIVA DE AUTORIA afasta automaticamente a punição administrativa.',
            pontosChave: [
              'Absolvição penal por "falta de provas" NÃO impede a punição administrativa no PAD!',
              'Apenas negativa de autoria ou inexistência do fato repercutem obrigatoriamente na esfera administrativa.',
            ],
          },
          {
            titulo: '3. Sindicância, PAD, Afastamento Preventivo e Súmula Vinculante 5 STF',
            conteudo:
              'O procedimento apuratório divide-se em Sindicância (investigativa ou punitiva para faltas leves) e Processo Administrativo Disciplinar (PAD), obrigatório para aplicação de suspensão superior a 30 dias, demissão ou cassação de aposentadoria. Durante o processo, para evitar interferência na instrução, a autoridade pode determinar o afastamento preventivo do servidor por prazo certo sem prejuízo da remuneração. Por fim, atenção à Súmula Vinculante nº 5 do STF: a falta de defesa técnica por advogado no processo administrativo disciplinar NÃO ofende a Constituição Federal, desde que assegurada ao servidor a oportunidade de defender-se.',
            pontosChave: [
              'Sindicância não pode aplicar pena de demissão diretamente.',
              'Afastamento preventivo/cautelar não constitui penalidade e preserva a remuneração básica.',
            ],
          },
        ],
        tabelaComparativa: {
          titulo: 'Repercussão da Sentença Penal na Esfera Administrativa (PAD)',
          colunas: ['Resultado na Ação Penal', 'Efeito no PAD / Demissão', 'Regra de Ouro'],
          linhas: [
            ['Condenação definitiva', 'Vincula quando há perda do cargo', 'Pode gerar demissão conforme art. 92 CP.'],
            ['Absolvição por inexistência do fato', 'AFASTA a punição administrativa', 'Não há fato ilícito a punir.'],
            ['Absolvição por negativa de autoria', 'AFASTA a punição administrativa', 'Comprovado que não foi o servidor.'],
            ['Absolvição por falta de provas', 'NÃO impede punição no PAD', 'Resíduo administrativo pode subsistir (Súmula 18 STF).'],
          ],
        },
        exemploAplicado: {
          titulo: 'Análise CEBRASPE — Absolvição por Falta de Provas & Defesa no PAD',
          cenario:
            'Um Oficial Investigador foi absolvido criminalmente por insuficiência de provas (art. 386, VII CPP) e alegou nulidade do PAD porque compareceu sem advogado constituído.',
          analisePassoAPasso: [
            '1º — Absolvição por falta de provas NÃO vincula a esfera administrativa: o PAD pode punir se houver falta residual comprovada.',
            '2º — Conforme a Súmula Vinculante nº 5 do STF, a ausência de advogado no PAD não acarreta nulidade constitucional.',
          ],
          conclusaoBanca: 'O PAD é plenamente válido e a punição administrativa subsiste se comprovada a transgressão disciplinar.',
        },
        jurisprudenciaVinculada: [
          'Súmula Vinculante nº 5 STF: falta de defesa técnica por advogado no PAD não ofende a Constituição.',
          'Súmula 18 STF: pela falta residual, não compreendida na absolvição pelo juízo criminal, é admissível a punição administrativa.',
        ],
        mnemonicos: [
          {
            sigla: 'IN-NE VINCULA · FA-PRO NÃO',
            significado: 'Inexistência do fato e Negativa de autoria vinculam; Falta de provas não',
            aplicacao: 'Resolve 90% das questões de responsabilidade disciplinar em concursos policiais.',
          },
        ],
        dicasProva: [
          'Jamais confunda afastamento preventivo (medida cautelar remunerada) com suspensão (penalidade sem remuneração).',
        ],
        pegadinhasComparadas: [
          {
            certo: 'A falta de defesa técnica por advogado no PAD não ofende a Constituição (SV 5 STF).',
            pegadinha: 'Afirmar que é obrigatório advogado no PAD sob pena de nulidade absoluta (regra superada da Súmula 343 STJ).',
          },
        ],
        armadilhaBanca:
          'Dizer que toda absolvição criminal arquiva automaticamente o PAD ou que a autoridade superior pode obrigar o subordinado a cumprir ordem manifestamente ilegal.',
        miniQuizFixacao: [
          {
            pergunta: 'Qual hipótese de absolvição criminal impede a punição administrativa pelo mesmo fato?',
            opcoes: [
              'Negativa de autoria ou inexistência do fato.',
              'Insuficiência de provas.',
              'Prescrição da pretensão punitiva penal.',
            ],
            corretaIndex: 0,
            explicacao: 'Apenas a inexistência material do fato ou a negativa de autoria afastam automaticamente a responsabilidade administrativa.',
          },
          {
            pergunta: 'Segundo a Súmula Vinculante nº 5 do STF, a falta de advogado no PAD:',
            opcoes: [
              'Não ofende a Constituição Federal.',
              'Gera nulidade absoluta insanável.',
              'É permitida apenas em sindicância verbal.',
            ],
            corretaIndex: 0,
            explicacao: 'A SV 5 do STF superou a antiga Súmula 343 STJ e dispensou obrigatoriedade de defesa técnica por advogado no PAD.',
          },
        ],
        questoesRelacionadasIds: ['pcto-leg-03', 'pcto-leg-04'],
        questoesDisciplinaId: 'estatuto-pcto',
        leiSecaDiplomaId: 'legislacao-estadual-to',
      },
      {
        id: 'to-lei-1818-provimento-vacancia',
        titulo: 'Estatuto dos Servidores Civis do TO (Lei nº 1.818/2007): Provimento, Vacância & Estágio',
        subtitulo: 'Formas de Provimento, Prazos de Posse/Exercício, Reintegração, Reversão & Licenças',
        artigosOuFundamentos: [
          'Lei Estadual TO nº 1.818/2007: regime jurídico único dos servidores públicos civis do Tocantins (aplicação subsidiária à PC-TO)',
          'Formas de provimento derivado: promoção, readaptação, reversão, aproveitamento, reintegração e recondução',
          'Vacância: exoneração, demissão, promoção, readaptação, posse em outro cargo inacumulável, aposentadoria e falecimento',
          'Prazos estatutários clássicos: posse em 30 dias da publicação; exercício em 15 dias da posse; estágio probatório de 36 meses',
        ],
        resumoDoutrinario:
          'A Lei Estadual nº 1.818/2007 disciplina o regime jurídico geral dos servidores públicos civis do Estado do Tocantins e aplica-se de forma subsidiária em matérias não esgotadas pelo Estatuto da Polícia Civil (Lei nº 3.461/2019). Seus dispositivos sobre provimento, vacância, direitos, vantagens, licenças e afastamentos seguem de perto a estrutura da Lei Federal nº 8.112/90 — com atenção redobrada aos prazos específicos.',
        secoesDoutrina: [
          {
            titulo: '1. Formas de Provimento Originário e Derivado',
            conteudo:
              'A nomeação é a única forma de provimento ORIGINÁRIO (em caráter efetivo para cargos de concurso ou em comissão para livre nomeação e exoneração). As demais formas são DERIVADAS: Promoção (elevação na carreira); Readaptação (limitação física/mental superveniente compatível com outro cargo de atribuições afins e mesma remuneração); Reversão (retorno do aposentado por invalidez ou no interesse da administração); Aproveitamento (retorno do servidor posto em disponibilidade); Reintegração (reinvestidura do estável invalidada sua demissão por decisão administrativa ou judicial, com ressarcimento integral!); e Recondução (retorno do estável ao cargo anterior por inabilitação no estágio probatório de outro cargo ou reintegração do anterior ocupante).',
            pontosChave: [
              'Nomeação é a ÚNICA forma de provimento originário.',
              'Na reintegração, quem estava ocupando a vaga do reintegrado é reconduzido ao cargo de origem, aproveitado ou posto em disponibilidade (sem direito a indenização!).',
            ],
          },
          {
            titulo: '2. Prazos de Posse, Exercício e Estágio Probatório',
            conteudo:
              'A posse (investidura no cargo público mediante assinatura do termo) ocorre no prazo de até 30 dias contados da publicação do ato de provimento, podendo ser prorrogada conforme os requisitos legais; se não tomar posse no prazo, o ato de nomeação torna-se sem efeito (NÃO é exoneração!). Após a posse, o servidor tem 15 dias para entrar em efetivo exercício; caso não entre em exercício no prazo, será EXONERADO de ofício (lembre-se: já era titular pela posse!). Durante os 3 anos (36 meses) de estágio probatório são avaliados assiduidade, disciplina, capacidade de iniciativa, produtividade e responsabilidade.',
            pontosChave: [
              'Não tomou POSSE → nomeação tornada SEM EFEITO.',
              'Tomou posse, mas não entrou em EXERCÍCIO → EXONERAÇÃO (não é demissão!).',
            ],
          },
          {
            titulo: '3. Vacância, Remoção, Redistribuição e Licenças',
            conteudo:
              'A vacância do cargo público decorre de exoneração (não punitiva!), demissão (punitiva!), promoção, readaptação, posse em outro cargo inacumulável, aposentadoria e falecimento. Não confunda Remoção (deslocamento do SERVIDOR no âmbito do mesmo quadro, com ou sem mudança de sede) com Redistribuição (deslocamento do CARGO de provimento efetivo para outro órgão ou entidade do mesmo Poder). Entre as licenças previstas no regime civil destacam-se: licença para tratamento de saúde, licença por motivo de doença em pessoa da família, licença para atividade política, licença para capacitação, licença-prêmio/interesse particular (discricionária!) e licença por motivo de afastamento do cônjuge.',
            pontosChave: [
              'Remoção = desloca o SERVIDOR. Redistribuição = desloca o CARGO.',
              'Promoção e Readaptação são ao mesmo tempo formas de PROVIMENTO e de VACÂNCIA!',
            ],
          },
        ],
        tabelaComparativa: {
          titulo: 'Provimento vs. Vacância — Quadro de Memorização Rápida',
          colunas: ['Instituto', 'Conceito em 1 Linha', 'Pegadinha Típica'],
          linhas: [
            ['Reintegração', 'Demissão invalidada → retorno do estável', 'Exige pagamento integral dos atrasados.'],
            ['Reversão', 'Retorno do servidor APOSENTADO', 'Confundir com Readaptação (limitação).'],
            ['Recondução', 'Retorno ao cargo anterior (estável)', 'Só cabe para servidor JÁ ESTÁVEL.'],
            ['Aproveitamento', 'Retorno do servidor em disponibilidade', 'Não é reintegração nem reversão.'],
            ['Exoneração × Demissão', 'Exoneração ≠ sanção; Demissão = sanção', 'Reprovação em estágio gera exoneração!'],
          ],
        },
        exemploAplicado: {
          titulo: 'Caso CEBRASPE — Reprovação em Estágio Probatório e Posse Sem Exercício',
          cenario:
            'Questão afirma que o servidor nomeado que não toma posse no prazo legal sofre demissão, e que o servidor já estável inabilitado em estágio probatório em outro cargo tem direito à reintegração no cargo anterior.',
          analisePassoAPasso: [
            '1º — Sem posse = ato de nomeação tornado sem efeito (não há demissão nem exoneração).',
            '2º — Servidor estável inabilitado em outro cargo tem direito à RECONDUÇÃO (e não reintegração!).',
          ],
          conclusaoBanca: 'ERRADO pelos dois erros conceituais.',
        },
        jurisprudenciaVinculada: [
          'Súmula 21 STF: funcionário em estágio probatório não pode ser exonerado nem demitido sem inquérito ou sem as formalidades legais de apuração de sua capacidade.',
        ],
        mnemonicos: [
          {
            sigla: '4 Rs + PAN (NO-PRO-RE-RE-RE-A)',
            significado: 'Nomeação, Promoção, Readaptação, Reversão, Reintegração, Recondução, Aproveitamento',
            aplicacao: 'Lembre-se dos "4 Rs": Readaptação (doença), Reversão (aposentado), Reintegração (demissão anulada), Recondução (volta).',
          },
        ],
        dicasProva: [
          'No Tocantins (Lei 1.818/07), a posse e o exercício seguem prazos de 30d e 15d — sempre diferencie "tornar sem efeito" de "exoneração".',
        ],
        pegadinhasComparadas: [
          {
            certo: 'Promoção e readaptação são formas simultâneas de provimento derivado e de vacância.',
            pegadinha: 'Dizer que exoneração por não entrar em exercício tem natureza de penalidade disciplinar.',
          },
        ],
        armadilhaBanca:
          'Trocar Reversão (aposentado), Readaptação (limitação física/mental), Reintegração (demissão anulada) e Recondução (retorno ao cargo de origem).',
        miniQuizFixacao: [
          {
            pergunta: 'Qual forma de provimento derivado corresponde ao retorno do servidor aposentado à atividade?',
            opcoes: ['Reversão.', 'Reintegração.', 'Recondução.'],
            corretaIndex: 0,
            explicacao: 'Reversão é o retorno do aposentado (o "velho" reverte). Reintegração refere-se ao demitido reintegrado.',
          },
          {
            pergunta: 'O que acontece quando o candidato toma posse, mas não entra em exercício no prazo legal?',
            opcoes: [
              'É exonerado de ofício (sem caráter punitivo).',
              'Tem o ato de nomeação tornado sem efeito.',
              'Sofre demissão por abandono de cargo.',
            ],
            corretaIndex: 0,
            explicacao: 'Sem posse → ato sem efeito. Com posse e sem exercício → exoneração de ofício (abandono exige exercício por mais de 30 dias).',
          },
        ],
        questoesRelacionadasIds: ['pcto-leg-05', 'pcto-leg-06'],
        questoesDisciplinaId: 'estatuto-pcto',
        leiSecaDiplomaId: 'legislacao-estadual-to',
      },
      {
        id: 'to-constituicao-seguranca-publica',
        titulo: 'Segurança Pública na Constituição do Tocantins & Lei Orgânica Nacional (14.735/23)',
        subtitulo: 'Art. 144 §4º CF, Autonomia da Polícia Civil, Controle Externo do MP & Diretrizes Nacionais',
        artigosOuFundamentos: [
          'Art. 144, §4º da CF/88: funções de polícia judiciária e apuração de infrações penais (exceto as militares)',
          'Constituição do Estado do Tocantins (1989): organização da Polícia Civil, Polícia Militar, Bombeiros e Polícia Penal TO',
          'Lei Federal nº 14.735/2023 (Lei Orgânica Nacional das Polícias Civis): autonomia técnica/funcional e 3 carreiras típicas',
          'Art. 129, VII CF: controle externo da atividade policial exercido pelo Ministério Público',
        ],
        resumoDoutrinario:
          'A Constituição Estadual do Tocantins harmoniza a estrutura de segurança pública estadual com o Art. 144 da Constituição Federal e com a Lei Orgânica Nacional das Polícias Civis (Lei nº 14.735/2023). A Polícia Civil subordina-se ao Governador do Estado (SSP-TO) e detém atribuição constitucional de polícia judiciária estadual, vedada sua utilização em funções estranhas às atribuições legais de investigação e preservação de provas.',
        secoesDoutrina: [
          {
            titulo: '1. Competência Constitucional e Subordinação ao Governador',
            conteudo:
              'Conforme o art. 144, §§ 4º e 6º da Constituição Federal, a Polícia Civil do Tocantins é dirigida por Delegado de Polícia de carreira e subordina-se diretamente ao Governador do Estado (integrando o Sistema Único de Segurança Pública — Lei nº 13.675/2018 — e a estrutura da SSP-TO). Incumbe-lhe, ressalvada a competência da União (Polícia Federal), as funções de polícia judiciária e a apuração de infrações penais comuns, exceto as militares. O papel do Oficial Investigador é essencial nessa cadeia: executar diligências técnicas, oitivas, levantamentos de campo, análise de fontes abertas e instrução formal do Inquérito Policial sob a presidência do Delegado, sujeito ao controle externo da atividade policial exercido pelo Ministério Público (art. 129, VII, da CF/88).',
            pontosChave: [
              'Polícia Civil NÃO apura crimes militares (competência da Justiça/Polícia Judiciária Militar).',
              'Polícia Civil é dirigida por Delegado de Polícia de carreira (vedado oficial militar ou cargo em comissão estranho à carreira).',
            ],
          },
          {
            titulo: '2. Diretrizes da Lei Orgânica Nacional das Polícias Civis (Lei nº 14.735/2023)',
            conteudo:
              'A Lei nº 14.735/2023 representou marco histórico para todas as polícias civis estaduais e do DF, consagrando: autonomia técnica, científica e funcional na condução das investigações; proibição de interferência política indevida nos inquéritos; valorização da cadeia de custódia e da perícia oficial; fortalecimento das corregedorias e ouvidorias; e padronização das três carreiras típicas — Delegado, Oficial Investigador e Perito Oficial Criminal.',
            pontosChave: [
              'Autonomia funcional NÃO significa independência política absoluta (a PC permanece órgão do Executivo!).',
              'A Lei 14.735/2023 proíbe desvio de função dos policiais civis para atividades sem relação com segurança/investigação.',
            ],
          },
          {
            titulo: '3. Controle Externo do Ministério Público & Integração ao SUSP',
            conteudo:
              'A Polícia Civil do Tocantins integra formalmente o Sistema Único de Segurança Pública (SUSP — Lei nº 13.675/2018), atuando em cooperação e compartilhamento de inteligência com PF, PRF, PM-TO, Polícia Penal do Tocantins e Guardas Municipais. Simultaneamente, toda a atividade policial civil submete-se ao controle externo exercido pelo Ministério Público Estadual (art. 129, VII CF), que fiscaliza prisões, prazos de inquérito, respeito aos direitos fundamentais e preservação de vestígios.',
            pontosChave: [
              'Controle INTERNO: Corregedoria-Geral de Polícia Civil (e Ouvidoria).',
              'Controle EXTERNO: Ministério Público (art. 129, VII CF).',
            ],
          },
        ],
        tabelaComparativa: {
          titulo: 'Órgãos de Segurança Pública no Estado do Tocantins',
          colunas: ['Órgão', 'Função Principal (CF Art. 144)', 'Subordinação'],
          linhas: [
            ['Polícia Civil (PC-TO)', 'Polícia judiciária e apuração de crimes comuns', 'Governador do Estado (dirigida por Delegado)'],
            ['Polícia Militar (PM-TO)', 'Policiamento ostensivo e preservação da ordem', 'Governador do Estado'],
            ['Polícia Penal (TO)', 'Custódia, ordem, disciplina e segurança dos estabelecimentos penais estaduais', 'Órgão administrador do sistema penal (EC 104/19)'],
            ['Bombeiros (CBM-TO)', 'Defesa civil, salvamento e combate a incêndios', 'Governador do Estado'],
          ],
        },
        exemploAplicado: {
          titulo: 'Análise CEBRASPE — Controle Externo e Crimes Militares',
          cenario:
            'Item afirma que a Polícia Civil do Tocantins submete-se ao controle externo do Poder Judiciário e tem atribuição para presidir inquérito sobre crime propriamente militar.',
          analisePassoAPasso: [
            '1º — O controle externo constitucional da atividade policial pertence ao MINISTÉRIO PÚBLICO (art. 129, VII CF), e não ao Judiciário.',
            '2º — A PC NÃO apura infrações penais militares (art. 144, §4º CF).',
          ],
          conclusaoBanca: 'ERRADO pelos dois fundamentos constitucionais.',
        },
        jurisprudenciaVinculada: [
          'Art. 144, §4º CF c/c Lei nº 14.735/2023 e Lei nº 13.675/2018 (SUSP).',
        ],
        mnemonicos: [
          {
            sigla: 'EX-MP · IN-CORREGEDORIA',
            significado: 'Externo = Ministério Público; Interno = Corregedoria',
            aplicacao: 'Derruba a confusão clássica entre controle externo e supervisão judicial.',
          },
        ],
        dicasProva: [
          'A Polícia Penal foi constitucionalizada pela EC nº 104/2019 e não existe Polícia Penal Municipal!',
        ],
        pegadinhasComparadas: [
          {
            certo: 'O controle externo da atividade policial civil é exercido pelo Ministério Público (art. 129, VII CF).',
            pegadinha: 'Atribuir o controle externo da Polícia Civil ao Tribunal de Justiça ou ao Conselho Nacional de Justiça.',
          },
        ],
        armadilhaBanca:
          'Afirmar que a Polícia Civil é subordinada ao Poder Judiciário ou ao Ministério Público (ela integra o Poder Executivo e subordina-se ao Governador!).',
        miniQuizFixacao: [
          {
            pergunta: 'A quem se subordina constitucionalmente a Polícia Civil do Tocantins?',
            opcoes: [
              'Ao Governador do Estado.',
              'Ao Procurador-Geral de Justiça (MP-TO).',
              'Ao Presidente do Tribunal de Justiça do TO.',
            ],
            corretaIndex: 0,
            explicacao: 'Nos termos do art. 144, §6º da CF, as polícias civis subordinam-se aos Governadores dos Estados.',
          },
          {
            pergunta: 'Qual órgão exerce o controle EXTERNO constitucional da atividade policial?',
            opcoes: ['Ministério Público.', 'Corregedoria-Geral de Polícia.', 'Ordem dos Advogados do Brasil.'],
            corretaIndex: 0,
            explicacao: 'Conforme o art. 129, VII da CF/88, o controle externo da atividade policial é função institucional do Ministério Público.',
          },
        ],
        questoesRelacionadasIds: ['pcto-leg-07'],
        questoesDisciplinaId: 'estatuto-pcto',
        leiSecaDiplomaId: 'cf88-seguranca',
      },
      {
        id: 'to-leis-especiais-policia-judiciaria',
        titulo: 'Leis Especiais na Atuação da PC-TO: Abuso (13.869/19), Drogas, Desarmamento & Maria da Penha',
        subtitulo: 'Roteiro Prático Integrado de Legislação Extravagante para as 4 Questões de Legislação Especial',
        artigosOuFundamentos: [
          'Lei nº 13.869/2019 (Abuso de Autoridade): exige dolo específico (prejudicar outrem, beneficiar a si/terceiro ou mero capricho/satisfação pessoal)',
          'Lei nº 11.343/2006 (Drogas): posse para consumo (art. 28, sem pena de prisão!) vs. tráfico privilegiado (art. 33 §4º, não hediondo)',
          'Lei nº 10.826/2003 (Desarmamento): posse irregular (intra muros) vs. porte ilegal (extra muros) e uso permitido vs. restrito',
          'Lei nº 11.340/2006 (Maria da Penha) + Lei nº 14.994/2024: ação pública incondicionada na lesão corporal leve e ameaça contra mulher no âmbito doméstico',
        ],
        resumoDoutrinario:
          'Além das normas estaduais do Tocantins, o Oficial Investigador enfrenta no cotidiano e no edital a incidência direta das quatro grandes leis penais extravagantes policiais. Dominar o elemento subjetivo especial do Abuso de Autoridade, as teses do STF/STJ sobre porte de drogas e tráfico privilegiado, as distinções da Lei de Armas e o endurecimento do Pacote Antifeminicídio (Lei nº 14.994/2024) garante gabarito seguro nessas questões.',
        secoesDoutrina: [
          {
            titulo: '1. Lei de Abuso de Autoridade (Lei nº 13.869/2019) & Dolo Específico',
            conteudo:
              'Todos os crimes da Lei nº 13.869/2019 exigem DOLO ESPECÍFICO (art. 1º, §1º): prejudicar outrem, beneficiar a si ou terceiro, ou agir por mero capricho ou satisfação pessoal. A divergência na interpretação da lei ou na avaliação de fatos e provas NÃO configura abuso de autoridade (vedação ao crime de hermenêutica — art. 1º, §2º). Atenção aos horários de busca domiciliar (art. 22, §1º, III): cumprir mandado de busca e apreensão domiciliar após as 21h ou antes das 5h constitui crime de abuso de autoridade (salvo consentimento do morador ou exceções constitucionais como flagrante!). Todos os crimes da lei são de ação penal pública incondicionada.',
            pontosChave: [
              'NÃO existe crime culposo na Lei de Abuso de Autoridade!',
              'Janela noturna criminalizada no art. 22: entre 21h e 5h.',
            ],
          },
          {
            titulo: '2. Lei de Drogas (Lei nº 11.343/2006) & Entendimentos STF/STJ',
            conteudo:
              'O art. 28 (porte para consumo pessoal) não prevê pena privativa de liberdade — apenas advertência, prestação de serviços e medida educativa (prazo prescricional de 2 anos!). Atenção à decisão do STF (RE 635.659, 2024) quanto à descriminalização administrativa do porte de maconha para uso pessoal (critério presuntivo de até 40g ou 6 plantas-fêmea, mantendo natureza de ilícito extrapenal!). Já o tráfico privilegiado (art. 33, §4º — réu primário, bons antecedentes, não dedicado a atividades criminosas nem integrante de ORCRIM) reduz a pena de 1/6 a 2/3 e NÃO é equiparado a hediondo (Súmula Vinculante / Pacote Anticrime).',
            pontosChave: [
              'Tráfico privilegiado (art. 33 §4º) NÃO é crime hediondo nem equiparado!',
              'Art. 28 da Lei de Drogas prescreve em 2 anos (regra especial do art. 30).',
            ],
          },
          {
            titulo: '3. Maria da Penha (incl. Lei nº 14.994/2024) & Desarmamento',
            conteudo:
              'Com a Lei nº 14.994/2024 (Pacote Antifeminicídio), o feminicídio tornou-se crime autônomo (art. 121-A CP, pena de 20 a 40 anos de reclusão!), o descumprimento de medida protetiva (art. 24-A da Lei 11.340/06) teve a pena elevada para reclusão de 2 a 5 anos (deixando de caber fiança pelo Delegado na primeira hipótese!), e os crimes de lesão corporal leve (Súmula 542 STJ) e ameaça contra mulher em razão da condição do sexo feminino passaram a ser de ação penal pública incondicionada. Na Lei de Desarmamento (10.826/03), diferencie Posse Irregular (no interior da residência ou local de trabalho, se titular/responsável) de Porte Ilegal (fora desses locais, crime mais grave).',
            pontosChave: [
              'Descumprimento de medida protetiva (art. 24-A): pena agora é 2 a 5 anos de RECLUSÃO (Lei 14.994/24) — inafiançável pelo Delegado!',
              'Súmula 588 STJ: proíbe substituição por pena restritiva de direitos em violência doméstica contra mulher.',
            ],
          },
        ],
        tabelaComparativa: {
          titulo: 'Quadro Resumo — 4 Leis Penais Especiais na PC-TO',
          colunas: ['Lei Especial', 'Regra de Ouro', 'Pegadinha Clássica'],
          linhas: [
            ['Abuso (13.869/19)', 'Dolo específico obrigatório; busca 21h–5h', 'Admitir modalidade culposa (não existe!).'],
            ['Drogas (11.343/06)', 'Tráfico privilegiado não é hediondo', 'Dizer que art. 28 gera prisão em flagrante.'],
            ['Desarmamento (10.826/03)', 'Posse (casa/trabalho) ≠ Porte (rua)', 'Trocar posse irregular de arma restrita por permitida.'],
            ['Maria da Penha (11.340/06)', 'Lesão leve e ameaça = incondicionada', 'Dizer que art. 24-A ainda permite fiança pelo Delegado.'],
          ],
        },
        exemploAplicado: {
          titulo: 'Análise CEBRASPE — Art. 24-A da Lei Maria da Penha Após 2024',
          cenario:
            'Homem descumpre medida protetiva de urgência deferida pelo juiz em Palmas/TO e é preso em flagrante; o enunciado diz que o Delegado de Polícia pode arbitrar fiança na delegacia por se tratar de pena máxima de 2 anos.',
          analisePassoAPasso: [
            '1º — Antes da Lei nº 14.994/2024, a pena era de detenção de 3 meses a 2 anos (permitia fiança policial).',
            '2º — Com a Lei nº 14.994/2024, a pena passou a ser RECLUSÃO de 2 a 5 anos (máxima > 4 anos!). Logo, o Delegado NÃO pode mais arbitrar fiança (art. 322 CPP).',
          ],
          conclusaoBanca: 'ERRADO. A pena máxima de 5 anos impede fiança pela autoridade policial.',
        },
        jurisprudenciaVinculada: [
          'STF RE 635.659 (2024) — Porte de maconha para uso pessoal.',
          'STJ Súmula 542 e Súmula 588 — Proteção integral à mulher em violência doméstica.',
        ],
        mnemonicos: [
          {
            sigla: '24-A = 2 a 5 RECLUSÃO (2024)',
            significado: 'Nova pena de descumprimento de medida protetiva',
            aplicacao: 'Impede fiança na delegacia (limite do Delegado no art. 322 CPP = até 4 anos).',
          },
        ],
        dicasProva: [
          'Atualizações de 2024 (Lei 14.994) são as mais cobradas em 2026/2027 — revise especialmente art. 121-A CP e art. 24-A LMP.',
        ],
        pegadinhasComparadas: [
          {
            certo: 'A divergência razoável na interpretação da lei não configura crime de abuso de autoridade.',
            pegadinha: 'Punir o policial por abuso de autoridade culposo ou por divergência interpretativa sem dolo específico.',
          },
        ],
        armadilhaBanca:
          'Usar penas antigas anteriores à Lei nº 14.994/2024 ou admitir fiança policial no descumprimento de medida protetiva.',
        miniQuizFixacao: [
          {
            pergunta: 'Qual é o elemento subjetivo exigido em TODOS os crimes da Lei nº 13.869/2019?',
            opcoes: ['Dolo específico.', 'Culpa grave.', 'Dolo genérico ou culpa consciente.'],
            corretaIndex: 0,
            explicacao: 'O art. 1º, §1º da Lei de Abuso exige dolo específico: prejudicar outrem, beneficiar a si/terceiro ou mero capricho.',
          },
          {
            pergunta: 'Após a Lei nº 14.994/2024, o crime de descumprimento de medida protetiva (art. 24-A LMP) tem pena de:',
            opcoes: ['Reclusão de 2 a 5 anos e multa.', 'Detenção de 3 meses a 2 anos.', 'Detenção de 6 meses a 1 ano.'],
            corretaIndex: 0,
            explicacao: 'O Pacote Antifeminicídio elevou a pena do art. 24-A para reclusão de 2 a 5 anos, vedando fiança pelo Delegado.',
          },
        ],
        questoesRelacionadasIds: ['pcto-leg-08'],
        questoesDisciplinaId: 'legislacao-especial',
        leiSecaDiplomaId: 'abuso-autoridade-13869',
      },
    ],
  },
];
