import type { ModuloDisciplinaTeoria } from './teoriaCompleta';
import { AULAS_ESTATUTO_PCTO, AULAS_TOCANTINS_COMPLEMENTO } from './teoriaTemas/policiaJudiciaria';

/**
 * Módulos do Tocantins: História e Geografia, e Estatuto da Polícia Civil.
 * As aulas do estatuto e o complemento de símbolos, energia e ambiente vêm de teoriaTemas/policiaJudiciaria.ts.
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
          '1956: movimento estudantil e manifesto pela criação do Estado em Porto Nacional, com o juiz Feliciano Machado Braga',
          '1985–1988: mobilização na Constituinte liderada por José Wilson Siqueira Campos até o Art. 13 do ADCT da CF/88',
        ],
        resumoDoutrinario:
          'A história política do Tocantins nasce da secular assimetria entre o Sul/Centro de Goiás (mais desenvolvido e próximo da capital) e o antigo Norte Goiano (marcado pelo isolamento fluvial e rodoviário). Desde o ciclo da mineração do século XVIII e a criação da Comarca do Norte em 1809, que teve Joaquim Theotônio Segurado como ouvidor, surgiram movimentos emancipacionistas que atravessaram o Império e a República — passando pelo manifesto de Porto Nacional (1956), pela CENOG e pela CONORTE, até a articulação constituinte de 1988.',
        secoesDoutrina: [
          {
            titulo: '1. Povos Originários, Mineração Aurífera e Isolamento do Norte Goiano',
            conteudo:
              'Antes da penetração colonial, o território que hoje forma o Estado do Tocantins era amplamente habitado por povos indígenas do tronco Macro-Jê (entre eles Xerente, Krahô, Apinajé, Javaé e Karajá) e pelos Avá-Canoeiro, de língua tupi-guarani. No início do século XVIII, bandeirantes provenientes de São Paulo e sertanistas baianos/maranhenses adentraram a região em busca de ouro de aluvião, dando origem a arraiais históricos como Natividade (1734), Arraias, Dianópolis e Porto Real (depois Porto Nacional). Com o declínio da mineração aurífera na segunda metade do século XVIII, a população se dispersou para a pecuária extensiva e agricultura de subsistência ao longo dos rios Tocantins e Araguaia, aprofundando o isolamento em relação ao sul da Capitania de Goiás.',
            pontosChave: [
              'Natividade é berço da história tocantinense e patrimônio cultural preservado.',
              'Com a decadência do ouro, a pecuária extensiva e a navegação fluvial sustentaram a economia regional.',
              'A Belém–Brasília (BR-153), aberta entre 1958 e 1960, deslocou a economia do rio para a estrada e fez crescer Araguaína, Gurupi, Paraíso do Tocantins e Guaraí.',
              'O Tocantins nasceu da divisão de Goiás, e não do Maranhão.',
            ],
          },
          {
            titulo: '2. A Comarca do Norte (1809) e o Primeiro Sonho Autonomista',
            conteudo:
              'O primeiro grande marco institucional da separação ocorreu em 1809, durante o período joanino, quando a Coroa Portuguesa dividiu a Capitania de Goiás em duas comarcas e criou a Comarca do Norte (sede prevista em São João das Duas Barras; funcionou em Natividade até passar à Vila de São João da Palma, hoje Paranã), tendo como ouvidor Joaquim Theotônio Segurado. Em 1821, diante do descontentamento com a arrecadação tributária enviada ao sul sem retorno em obras, lideranças proclamaram um governo autônomo provisório em Cavalcante — posteriormente sufocado após a consolidação da Independência do Brasil (1822) e a reincorporação do Norte à Província de Goiás.',
            pontosChave: [
              'Joaquim Theotônio Segurado é considerado o precursor histórico da luta emancipacionista do Tocantins.',
              'O brasão de armas do Tocantins traz o lema "CO YVY ORE RETAMA" (Em língua tupi: "Esta terra é nossa").',
            ],
          },
          {
            titulo: '3. Século XX: Manifesto de 1956, CENOG, CONORTE e Constituinte de 1988',
            conteudo:
              'Na metade do século XX, o sentimento separatista ganhou organização moderna. Em 1956, o juiz Feliciano Machado Braga lançou em Porto Nacional o célebre manifesto pela criação do Estado do Tocantins, seguido pela Casa do Estudante do Norte Goiano (CENOG), do movimento estudantil, e, mais tarde, pela Comissão de Estudos dos Problemas do Norte Goiano (CONORTE). A abertura da Rodovia Belém-Brasília (BR-010/BR-153) a partir de 1958–1960 reduziu o isolamento físico e acelerou o crescimento populacional. Após duas aprovações no Congresso vetadas pelo Presidente José Sarney em 1985 (sob o argumento de inviabilidade orçamentária), a questão foi resolvida diretamente pelo Poder Constituinte Originário em 1988, graças à articulação de José Wilson Siqueira Campos.',
            pontosChave: [
              'Sarney vetou duas vezes projetos de lei em 1985; em 1988, a criação veio no próprio ADCT da Constituição Federal, imune a veto presidencial!',
              'O Tocantins é o estado mais jovem da Federação brasileira.',
              'Criação em 05/10/1988 (ADCT, art. 13) e instalação em 01/01/1989.',
            ],
          },
        ],
        tabelaComparativa: {
          titulo: 'Linha do Tempo da Emancipação do Tocantins',
          colunas: ['Ano', 'Evento / Marco', 'Protagonista / Efeito'],
          linhas: [
            ['1809', 'Criação da Comarca do Norte', 'Joaquim Theotônio Segurado (Norte separado administrativamente).'],
            ['1821–22', 'Governo Provisório Autônomo', 'Tentativa de separação na crise da Independência (reintegrado em 1823).'],
            ['1956', 'Manifesto de Porto Nacional', 'Juiz Feliciano Machado Braga e movimento estudantil (CENOG, logo depois).'],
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
          'Art. 13 do ADCT da CF/88: criou o Estado do Tocantins pelo desmembramento da área descrita no próprio artigo.',
        ],
        mnemonicos: [
          {
            sigla: '1809 · 1956 · 1988',
            significado: 'Comarca do Norte · Manifesto de Porto Nacional · Art. 13 ADCT',
            aplicacao: 'As três datas que organizam a história política do Tocantins.',
          },
        ],
        dicasProva: [
          'Memorize a grafia e o significado do lema do brasão: "Co Yvy Ore Retama" (Esta terra é nossa).',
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
            pergunta: 'Quem foi o ouvidor da Comarca do Norte, criada em 1809, e liderou o governo autônomo de 1821?',
            opcoes: [
              'Joaquim Theotônio Segurado.',
              'Frei Manoel Procópio do Coração de Maria.',
              'Marechal Cândido Rondon.',
            ],
            corretaIndex: 0,
            explicacao: 'Joaquim Theotônio Segurado foi o ouvidor da Comarca do Norte, chefiou o governo autônomo de 1821 e é visto como precursor histórico da autonomia tocantinense.',
          },
        ],
        questoesRelacionadasIds: ['pcto-to-01', 'pcto-to-02'],
        questoesDisciplinaId: 'geohistoria-tocantins',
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
              'Criado formalmente pelo art. 13 do Ato das Disposições Constitucionais Transitórias (ADCT) da Constituição Federal de 5 de outubro de 1988 — que desmembrou a porção norte do Estado de Goiás sem necessidade de novo plebiscito estadual —, o Tocantins realizou em 15 de novembro de 1988 suas primeiras eleições diretas, elegendo José Wilson Siqueira Campos como o primeiro governador (posse em 1º de janeiro de 1989 em Miracema do Tocantins, capital provisória situada às margens do Rio Tocantins). No início de 1989 foram instalados o Tribunal de Justiça do Tocantins e a Assembleia Legislativa Constituinte, responsável por promulgar a Constituição Estadual em 5 de outubro de 1989, exatamente um ano após a Carta Federal.',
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
              'Siglas das quadras: AR = Área Residencial; NO, NE, SO e SE = o setor da cidade (ARNO = Área Residencial Noroeste; ARSE = Área Residencial Sudeste).',
              'O lago em frente a Palmas foi formado pela Usina Hidrelétrica de Lajeado.',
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
            ['Porto Nacional', 'Patrimônio histórico colonial e berço do manifesto de 1956', 'Cedeu parte de seu território para criação de Palmas.'],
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
            aplicacao: 'Na Região Norte, só o Pará também faz divisa com 6 estados.',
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
              'Com altitude predominante entre 200 e 500 metros (com cotas mais altas nas serras do sul e do sudeste), o relevo do Tocantins combina depressões interplanálticas e planaltos residuais propícios à mecanização agrícola. O clima é tropical semiúmido (Aw na classificação de Köppen), caracterizado por elevadas temperaturas durante todo o ano e duas estações nítidas: verão chuvoso (outubro–abril) e inverno seco (maio–setembro, com queda drástica de umidade relativa do ar). Cerca de 87% do estado está coberto pelo Bioma Cerrado (com fitofisionomias de cerrado sentido restrito, cerradão, veredas e matas de galeria), enquanto o norte e extremo oeste (ex.: Bico do Papagaio) apresentam transição para a Floresta Amazônica.',
            pontosChave: [
              'Clima Aw (tropical com estação seca de inverno): favorece queimadas no período crítico entre julho e setembro.',
              'Todo o Tocantins faz parte da Amazônia Legal, mas seu bioma predominante é o CERRADO (e não a floresta densa).',
              'O extremo norte (Bico do Papagaio) fica na divisa com o Pará e o Maranhão e tem mata de cocais, com babaçu.',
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
              'No sudoeste do estado encontra-se a Ilha do Bananal, reconhecida como a maior ilha fluvial do mundo (~20 mil km²), formada pelos rios Araguaia e Javaés; ela abriga o Parque Nacional do Araguaia e terras indígenas (Karajá e Javaé). A leste, na divisa com Bahia, Piauí e Maranhão, situa-se o Parque Estadual do Jalapão (Mateiros, São Félix do Tocantins, Ponte Alta), famoso pelos fervedouros (ressurgência de águas subterrâneas do Aquífero Urucuia), dunas alaranjadas, cachoeiras e o artesanato sustentável de capim-dourado. No oeste, o Parque Estadual do Cantão destaca-se pelo encontro de três ecossistemas (Cerrado, Amazônia e várzeas semelhantes ao Pantanal).',
            pontosChave: [
              'Ilha do Bananal = rios Araguaia e Javaés (NÃO fica no Rio Tocantins!).',
              'Parque do Cantão = área de transição Amazônia–Cerrado–Pantanal (ecótono raro).',
              'A Bacia Tocantins–Araguaia é a maior situada inteiramente em território brasileiro. Tem as usinas de Lajeado, Estreito, Peixe Angical e São Salvador.',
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
            aplicacao: 'Elimina na hora a pegadinha de atribuir a Ilha do Bananal ao Rio Tocantins.',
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
              'MATOPIBA reúne Maranhão, Tocantins, Piauí e Bahia. Mato Grosso e Pará ficam de fora.',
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
          'Cultura e patrimônio: artesanato de capim-dourado (Jalapão), Cavalhadas de Taguatinga, Congos e Taieiras de Monte do Carmo e Romaria do Bonfim',
        ],
        resumoDoutrinario:
          'A formação sociocultural do Tocantins é profundamente diversa, resultado do encontro entre povos indígenas tradicionais, comunidades quilombolas sertanejas, migrantes nordestinos/goianos/sulistas chegados após a BR-153 e a criação do estado em 1988. A região do Bico do Papagaio marcou a história recente brasileira pelas lutas agrárias e pela Guerrilha do Araguaia (1972–1975).',
        secoesDoutrina: [
          {
            titulo: '1. Povos Indígenas e Comunidades Quilombolas no Tocantins',
            conteudo:
              'O Tocantins abriga importante população indígena distribuída em terras demarcadas como a Terra Indígena Xerente (Tocantínia), Kraolândia (Itacajá/Goiatins), Apinajé (Tocantinópolis) e a Ilha do Bananal/Parque do Araguaia (povos Karajá e Javaé). O povo Xambioá, ou Karajá do Norte, vive em Santa Fé do Araguaia. Os Karajá destacam-se pelas famosas bonecas de cerâmica (Ritxòkò), reconhecidas como patrimônio cultural imaterial brasileiro. No campo quilombola, o estado preserva comunidades tradicionais centenárias como Mumbuca (pioneira no artesanato sustentável de capim-dourado no Jalapão), Barra da Aroeira e Lagoa da Pedra, além da forte presença de religiosidades populares e festas coloniais herdadas de Natividade, Monte do Carmo e Taguatinga.',
            pontosChave: [
              'Mumbuca (Mateiros/Jalapão) é comunidade quilombola emblemática do artesanato em capim-dourado.',
              'Bonecas de cerâmica Ritxòkò (povo Karajá) são patrimônio imaterial do Brasil.',
              'Crime comum com indígena como autor ou vítima: Justiça Estadual (Súmula 140 do STJ). Se houver disputa sobre direitos indígenas, Justiça Federal (CF, art. 109, XI).',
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
          'Misturar tradições regionais de estados vizinhos (Bumba Meu Boi do MA) com patrimônios típicos do TO (Sússia, Congos e Taieiras de Monte do Carmo, Romaria do Bonfim, Ritxòkò e Capim-Dourado).',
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
      ...AULAS_TOCANTINS_COMPLEMENTO,
    ],
  },
  {
    id: 'estatuto-pcto-leis-estaduais',
    nome: 'Estatuto da Polícia Civil do Tocantins',
    sigla: 'PC-TO',
    concursosAlvo: ['pcto-investigador'],
    descricao:
      'Lei TO nº 3.461/2019 (ingresso, direitos, regime disciplinar e processo), Lei TO nº 4.653/2025 (oficial investigador), segurança pública na Constituição do Estado e leis especiais da polícia judiciária.',
    topicos: [
      ...AULAS_ESTATUTO_PCTO,
      {
        id: 'to-constituicao-seguranca-publica',
        titulo: 'Segurança Pública na Constituição do Tocantins & Lei Orgânica Nacional (14.735/23)',
        subtitulo: 'Art. 144 §4º CF, Autonomia da Polícia Civil, Controle Externo do MP & Diretrizes Nacionais',
        artigosOuFundamentos: [
          'Art. 144, §4º da CF/88: funções de polícia judiciária e apuração de infrações penais (exceto as militares)',
          'Constituição do Estado do Tocantins, arts. 114 a 117: Polícia Civil, Polícia Militar, Bombeiros, Polícia Penal (EC nº 40/2020) e segurança viária (EC nº 49/2023)',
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
              'O controle externo pelo MP não é subordinação hierárquica: a Polícia Civil continua ligada ao Executivo.',
              'Tema 184 do STF: o MP pode investigar infrações penais por procedimento próprio, em prazo razoável e com respeito às garantias.',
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
          'STF, ADI 5528: no texto oficial da Assembleia, a expressão “de natureza jurídica, essenciais e exclusivas do Estado” (art. 116, § 1º) e o § 5º, sobre carreira jurídica em quadro próprio, têm nota de inconstitucionalidade.',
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
      },
      {
        id: 'to-leis-especiais-policia-judiciaria',
        titulo: 'Leis Especiais na Atuação da PC-TO: Abuso (13.869/19), Drogas, Desarmamento & Maria da Penha',
        subtitulo: 'Leis que o edital cobra em Direito Penal, com o olhar do oficial investigador',
        artigosOuFundamentos: [
          'Lei nº 13.869/2019 (Abuso de Autoridade): exige dolo específico (prejudicar outrem, beneficiar a si/terceiro ou mero capricho/satisfação pessoal)',
          'Lei nº 11.343/2006 (Drogas): posse para consumo (art. 28, sem pena de prisão!) vs. tráfico privilegiado (art. 33 §4º, não hediondo)',
          'Lei nº 10.826/2003 (Desarmamento): posse irregular (intra muros) vs. porte ilegal (extra muros) e uso permitido vs. restrito',
          'Lei nº 11.340/2006 (Maria da Penha) + Lei nº 14.994/2024: ação pública incondicionada na lesão corporal leve e ameaça contra mulher no âmbito doméstico',
        ],
        resumoDoutrinario:
          'Além das normas estaduais do Tocantins, o Oficial Investigador enfrenta no cotidiano e no edital a incidência direta das quatro grandes leis penais extravagantes policiais. Dominar o elemento subjetivo especial do Abuso de Autoridade, as teses do STF/STJ sobre porte de drogas e tráfico privilegiado, as distinções da Lei de Armas e o endurecimento do Pacote Antifeminicídio (Lei nº 14.994/2024) é o que separa as alternativas parecidas nessas questões.',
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
              'O art. 28 (porte para consumo pessoal) não prevê pena privativa de liberdade — apenas advertência, prestação de serviços e medida educativa (prazo prescricional de 2 anos!). Atenção à decisão do STF (RE 635.659, 2024) sobre o porte de maconha para uso pessoal (critério presuntivo de até 40g ou 6 plantas-fêmea, mantendo natureza de ilícito extrapenal!). Já o tráfico privilegiado (art. 33, §4º — réu primário, bons antecedentes, não dedicado a atividades criminosas nem integrante de ORCRIM) reduz a pena de 1/6 a 2/3 e NÃO é equiparado a hediondo (art. 112, § 5º, da LEP, incluído pelo Pacote Anticrime; antes, o STF já decidia assim no HC 118.533).',
            pontosChave: [
              'Tráfico privilegiado (art. 33 §4º) NÃO é crime hediondo nem equiparado!',
              'Art. 28 da Lei de Drogas prescreve em 2 anos (regra especial do art. 30).',
            ],
          },
          {
            titulo: '3. Maria da Penha (incl. Lei nº 14.994/2024) & Desarmamento',
            conteudo:
              'Com a Lei nº 14.994/2024 (Pacote Antifeminicídio), o feminicídio tornou-se crime autônomo (art. 121-A CP, pena de 20 a 40 anos de reclusão!), o descumprimento de medida protetiva (art. 24-A da Lei 11.340/06) teve a pena elevada para reclusão de 2 a 5 anos (deixando de caber fiança pelo Delegado na primeira hipótese!), e a ameaça contra mulher por razões da condição do sexo feminino passou a ser de ação penal pública incondicionada (a lesão corporal na violência doméstica já era: Súmula 542 do STJ). Na Lei de Desarmamento (10.826/03), diferencie Posse Irregular (no interior da residência ou local de trabalho, se titular/responsável) de Porte Ilegal (fora desses locais, crime mais grave).',
            pontosChave: [
              'Descumprimento de medida protetiva (art. 24-A): pena agora é 2 a 5 anos de RECLUSÃO (Lei 14.994/24) — inafiançável pelo Delegado!',
              'Súmula 588 STJ: proíbe substituição por pena restritiva de direitos em violência doméstica contra mulher.',
            ],
          },
        ],
        tabelaComparativa: {
          titulo: 'Quadro Resumo — 4 Leis Penais Especiais na PC-TO',
          colunas: ['Lei Especial', 'Regra de Ouro', 'Pegadinha'],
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
          'Atualizações de 2024 (Lei 14.994) mudam a resposta de prova antiga — revise especialmente art. 121-A CP e art. 24-A LMP.',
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
      },
    ],
  },
];
