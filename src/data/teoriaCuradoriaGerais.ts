import type { CuradoriaTopicoTeoria } from './teoriaCuradoriaTypes';

// História e geografia, português, ética e geopolítica, línguas estrangeiras, redação e bombeiros.
export const CURADORIA_GERAIS: Record<string, CuradoriaTopicoTeoria> = {
  // ---------------- HISTÓRIA E GEOGRAFIA DE IMPERATRIZ E DO MARANHÃO ----------------
  'fundacao-imperatriz': {
    dicasProva: [
      'Fundação oficial em 16 de julho de 1852, por Frei Manoel Procópio do Coração de Maria, capelão da expedição que subiu o Rio Tocantins a partir de Belém.',
      'O primeiro nome foi Povoação de Santa Teresa do Tocantins, homenagem à Imperatriz Teresa Cristina, esposa de Dom Pedro II — daí o nome atual.',
      'A elevação à categoria de cidade veio com a Lei Estadual nº 1.179, de 22 de abril de 1924.',
    ],
  },
  'geografia-imperatriz-tocantins': {
    tabelaComparativa: {
      titulo: 'Geografia de Imperatriz e da Região Tocantina',
      colunas: ['Aspecto', 'Imperatriz', 'Observação'],
      linhas: [
        ['Localização', 'Oeste maranhense, à margem direita do Rio Tocantins', 'O rio forma a divisa com o Estado do Tocantins'],
        ['Hidrografia', 'Bacia do Tocantins', 'Rio de planalto, com potencial hidrelétrico'],
        ['Clima', 'Tropical semiúmido, com estação seca e chuvosa bem definidas', 'Chuvas concentradas no verão'],
        ['Vegetação', 'Transição entre Cerrado e Floresta Amazônica', 'Babaçuais no entorno'],
        ['Eixo rodoviário', 'BR-010 (Belém-Brasília)', 'Impulsionou o crescimento urbano a partir da década de 1960'],
        ['Papel regional', 'Polo da Região Tocantina e da Região Metropolitana do Sudoeste Maranhense', 'Centro de comércio, serviços, saúde e educação'],
      ],
    },
  },
  'balaiada-maranhao': {
    tabelaComparativa: {
      titulo: 'A Balaiada (1838–1841)',
      colunas: ['Aspecto', 'Descrição', 'Observação'],
      linhas: [
        ['Período', '1838 a 1841', 'Período Regencial'],
        ['Causas', 'Miséria da população livre pobre, recrutamento forçado e disputa entre bem-te-vis (liberais) e cabanos (conservadores)', 'Revolta de base popular'],
        ['Líderes', 'Manuel dos Anjos Ferreira (o Balaio), Raimundo Gomes (o Cara Preta) e o líder quilombola Cosme Bento das Chagas', 'Participação de escravizados aquilombados'],
        ['Episódio marcante', 'Tomada de Caxias (1839), então segunda cidade da província', '—'],
        ['Repressão', 'Comandada pelo coronel Luís Alves de Lima e Silva', 'Recebeu o título de Barão de Caxias'],
        ['Desfecho', 'Derrota dos balaios em 1841, com anistia a quem se rendesse; Cosme Bento foi executado em 1842', '—'],
      ],
    },
  },
  'mobilidade-urbana-biomas-maranhao': {
    tabelaComparativa: {
      titulo: 'Eixos de Imperatriz e Biomas do Maranhão',
      colunas: ['Eixo ou bioma', 'Característica', 'Importância'],
      linhas: [
        ['BR-010 (Belém-Brasília)', 'Eixo norte-sul que atravessa Imperatriz', 'Principal ligação rodoviária regional'],
        ['Avenidas Bernardo Sayão e Getúlio Vargas', 'Grandes eixos urbanos', 'Ligam os bairros ao centro'],
        ['Avenida Dorgival Pinheiro de Sousa', 'Centro comercial', 'Maior fluxo de comércio da cidade'],
        ['Ponte Dom Afonso Felipe Gregory', 'Liga Imperatriz a São Miguel do Tocantins (TO)', 'Integração interestadual'],
        ['Amazônia', 'Oeste e noroeste do Maranhão', 'Inclui parte da Região Tocantina'],
        ['Cerrado e Mata dos Cocais', 'Cerrado no centro-sul (MATOPIBA); Cocais no leste, com babaçu e carnaúba', 'Agronegócio e extrativismo'],
      ],
    },
  },
  'geo-logistica-maranhao-tocantina': {
    tabelaComparativa: {
      titulo: 'Infraestrutura Logística e Hidrografia do Maranhão',
      colunas: ['Elemento', 'Descrição', 'Relevância'],
      linhas: [
        ['Estrada de Ferro Carajás (EFC)', 'Liga as minas de Carajás (PA) ao terminal da Ponta da Madeira, em São Luís', 'Escoamento de minério e cargas gerais'],
        ['Ferrovia Norte-Sul', 'Atravessa o oeste maranhense e se conecta à EFC em Açailândia', 'Corredor de grãos do Centro-Oeste'],
        ['Porto do Itaqui (São Luís)', 'Porto público de águas profundas', 'Exporta grãos e minério; recebe combustíveis e fertilizantes'],
        ['Rio Tocantins', 'Banha Imperatriz e marca a divisa oeste com o Tocantins', 'Hidrovia e geração de energia (UHE Estreito)'],
        ['Rio Parnaíba', 'Divisa leste com o Piauí', 'Forma o Delta do Parnaíba'],
        ['Região Metropolitana do Sudoeste Maranhense', 'Criada pela LC estadual 89/2005', 'Imperatriz é o município-polo'],
      ],
    },
  },

  // ---------------- LÍNGUA PORTUGUESA ----------------
  'crase-regras-ouro': {
    dicasProva: [
      'Truque da troca: substitua a palavra feminina por uma masculina. Se aparecer "ao", há crase (Vou à escola → Vou ao colégio).',
      'Nunca há crase antes de verbo, de palavra masculina, de pronomes de tratamento (salvo senhora, senhorita e dona) e entre palavras repetidas (cara a cara).',
      'A crase é facultativa antes de pronome possessivo feminino no singular, de nome próprio feminino e depois da preposição "até".',
    ],
  },
  'concordancia-verbal-nominal': {
    tabelaComparativa: {
      titulo: 'Casos Clássicos de Concordância',
      colunas: ['Caso', 'Regra', 'Exemplo'],
      linhas: [
        ['Haver = existir ou tempo decorrido', 'Impessoal: fica no singular, e o auxiliar também', 'Houve muitas ocorrências · Deve haver provas'],
        ['Fazer = tempo decorrido ou clima', 'Impessoal, no singular', 'Faz dez anos que ingressou na corporação'],
        ['Voz passiva sintética (VTD + se)', 'O verbo concorda com o sujeito paciente', 'Apuraram-se os fatos · Vendem-se casas'],
        ['Índice de indeterminação (VTI ou VI + se)', 'O verbo fica no singular', 'Precisa-se de agentes · Trata-se de casos graves'],
        ['Expressão partitiva', 'Concorda com o núcleo (singular) ou com o especificador (plural)', 'A maioria dos candidatos faltou / faltaram'],
        ['"É proibido", "é necessário"', 'Sem determinante, invariável; com determinante, concorda', 'É proibido entrada · É proibida a entrada'],
      ],
    },
    dicasProva: [
      'Haver no sentido de existir é impessoal e contamina o auxiliar: "deve haver", nunca "devem haver".',
      'Para separar passiva sintética de índice de indeterminação, observe a transitividade: VTD + se = passiva (concorda); VTI + se = indeterminação (singular).',
      'Sujeito posposto continua sendo sujeito: em "Faltaram três agentes", o verbo concorda com "agentes".',
    ],
  },
  'interpretacao-reescrita-coesao': {
    mnemonicos: [
      {
        sigla: 'MPCTEN',
        significado: 'Mas, Porém, Contudo, Todavia, Entretanto, No entanto',
        aplicacao: 'Conectivos adversativos, intercambiáveis entre si na reescrita. Trocar por concessivo ("embora") exige ajustar o verbo para o subjuntivo.',
      },
    ],
    dicasProva: [
      'Inferência é o que o texto permite concluir; extrapolação acrescenta informação que o texto não dá — as bancas marcam a extrapolação como errada.',
      'Na reescrita, troque o conectivo apenas por outro da mesma relação lógica (adversativa, concessiva, causal ou conclusiva) e ajuste pontuação e modo verbal.',
      'Pressuposto é a informação implícita na própria estrutura da frase ("Ele parou de fumar" pressupõe que fumava); subentendido depende do contexto.',
    ],
  },
  'pontuacao-virgula-sintaxe': {
    tabelaComparativa: {
      titulo: 'Quando Usar ou Não a Vírgula',
      colunas: ['Situação', 'Vírgula', 'Exemplo'],
      linhas: [
        ['Entre sujeito e verbo', 'Proibida', 'O delegado assinou o auto (nunca "O delegado, assinou")'],
        ['Adjunto adverbial deslocado', 'Facultativa se curto; recomendada se longo', 'Ontem(,) a equipe chegou · Durante a operação noturna, a equipe chegou'],
        ['Oração adjetiva explicativa', 'Obrigatória', 'Os agentes, que estavam de plantão, atenderam (todos estavam)'],
        ['Oração adjetiva restritiva', 'Proibida', 'Os agentes que estavam de plantão atenderam (só esses)'],
        ['Aposto explicativo e vocativo', 'Obrigatória', 'Imperatriz, segunda maior cidade do Maranhão, cresceu com a BR-010'],
        ['"E" ligando orações com sujeitos diferentes', 'Recomendada', 'O suspeito fugiu, e a guarnição o perseguiu'],
      ],
    },
  },
  'ortografia-acentuacao-colocacao-pronominal': {
    tabelaComparativa: {
      titulo: 'Acentuação pelo Novo Acordo e Colocação Pronominal',
      colunas: ['Regra', 'Situação', 'Exemplo'],
      linhas: [
        ['Ditongos abertos ei e oi', 'Perderam o acento nas paroxítonas; oxítonas e monossílabos mantêm', 'ideia, assembleia, heroico · herói, papéis'],
        ['Hiatos com i ou u tônicos', 'Acentuados quando sozinhos na sílaba ou seguidos de s; sem acento após ditongo em paroxítona', 'saída, baú · feiura'],
        ['Trema', 'Abolido, salvo em nomes próprios estrangeiros e derivados', 'linguiça, frequente'],
        ['Próclise obrigatória', 'Palavras atrativas: negativas, advérbios, pronomes relativos e indefinidos, conjunções subordinativas', 'Não se esqueça · Que Deus o proteja'],
        ['Ênclise', 'Início de frase, após pausa e com imperativo afirmativo', 'Encaminhe-se o relatório'],
        ['Mesóclise', 'Futuro do presente ou do pretérito sem palavra atrativa', 'Encaminhar-se-á o ofício'],
      ],
    },
  },
  'port-pontuacao-avancada': {
    tabelaComparativa: {
      titulo: 'Ponto e Vírgula, Dois-Pontos, Travessão e Parênteses',
      colunas: ['Sinal', 'Uso principal', 'Exemplo'],
      linhas: [
        ['Ponto e vírgula', 'Separa itens longos de enumeração e orações coordenadas que já têm vírgulas', 'Uns estudaram; outros, porém, faltaram'],
        ['Dois-pontos', 'Anuncia enumeração, explicação, citação ou fala', 'Três requisitos: idade, escolaridade e aptidão'],
        ['Travessão', 'Isola inserção explicativa com mais ênfase que a vírgula e marca a fala', 'A lei — sancionada em 2019 — mudou o CPP'],
        ['Parênteses', 'Isolam informação acessória', 'O CTB (Lei 9.503/97) regula o trânsito'],
        ['Vírgula antes de "mas"', 'Obrigatória quando "mas" é adversativo', 'Estudou muito, mas não foi aprovado'],
      ],
    },
  },
  'port-semantica-tipologia-redacao-oficial': {
    tabelaComparativa: {
      titulo: 'Tipologia Textual',
      colunas: ['Tipo', 'Característica', 'Marca linguística'],
      linhas: [
        ['Narrativo', 'Fatos em sequência temporal, com personagens', 'Verbos no pretérito perfeito e marcadores de tempo'],
        ['Descritivo', 'Caracteriza seres, lugares e objetos', 'Adjetivos, verbos de estado e pretérito imperfeito'],
        ['Dissertativo-argumentativo', 'Defende uma tese com argumentos', 'Conectivos lógicos e presente atemporal'],
        ['Expositivo', 'Apresenta informação sem defender tese', 'Definições, exemplos e enumerações'],
        ['Injuntivo', 'Orienta o leitor a agir', 'Imperativo e infinitivo (manuais, editais, normas)'],
      ],
    },
  },

  // ---------------- ÉTICA E GEOPOLÍTICA (PRF) ----------------
  'etica-decreto-1171-94': {
    miniQuizFixacao: [
      {
        pergunta: 'Pelo Decreto 1.171/1994, a penalidade que a Comissão de Ética pode aplicar ao servidor é:',
        opcoes: ['advertência', 'suspensão de até 30 dias', 'censura', 'demissão'],
        corretaIndex: 2,
        explicacao: 'A única penalidade do Código de Ética é a censura (item XXII), aplicada com fundamentação e ciência do faltoso. Advertência, suspensão e demissão são penalidades disciplinares da Lei 8.112/90.',
      },
      {
        pergunta: 'Segundo o Decreto 1.171/1994, a função pública deve ser tida como:',
        opcoes: [
          'exercício profissional que se integra na vida particular de cada servidor',
          'atividade cuja ética se restringe ao horário de expediente',
          'função cujo desempenho não repercute na vida privada',
          'dever restrito aos ocupantes de cargos de chefia',
        ],
        corretaIndex: 0,
        explicacao: 'Item VI do Código: a função pública integra-se na vida particular do servidor, e os fatos da vida privada podem acrescer ou diminuir o seu bom conceito funcional.',
      },
    ],
  },
  'etica-lei-8027-conduta-policial': {
    miniQuizFixacao: [
      {
        pergunta: 'A Lei 12.813/2013 disciplina:',
        opcoes: [
          'o acesso à informação pública',
          'o processo administrativo federal',
          'a improbidade administrativa',
          'o conflito de interesses no exercício de cargo ou emprego do Poder Executivo federal',
        ],
        corretaIndex: 3,
        explicacao: 'A Lei 12.813/2013 trata do conflito de interesses e dos impedimentos posteriores ao exercício do cargo. Acesso à informação é a Lei 12.527/2011; processo administrativo, a Lei 9.784/99; improbidade, a Lei 8.429/92.',
      },
      {
        pergunta: 'Pela Lei de Acesso à Informação (Lei 12.527/2011), quando a informação não está disponível de imediato, o órgão deve responder:',
        opcoes: [
          'em até 30 dias, improrrogáveis',
          'em até 20 dias, prorrogáveis por mais 10 mediante justificativa',
          'em até 10 dias, prorrogáveis por mais 5',
          'sem prazo definido em lei',
        ],
        corretaIndex: 1,
        explicacao: 'Art. 11, §§ 1º e 2º: prazo de até 20 dias, prorrogável por mais 10, com justificativa expressa ao requerente.',
      },
    ],
  },
  'geopolitica-brasileira-fronteiras-prf': {
    miniQuizFixacao: [
      {
        pergunta: 'A faixa de fronteira, fundamental para a defesa do território nacional (art. 20, § 2º, da CF), tem largura de até:',
        opcoes: ['50 km', '100 km', '150 km', '200 km'],
        corretaIndex: 2,
        explicacao: 'A faixa de fronteira tem até 150 km de largura ao longo das fronteiras terrestres, e sua ocupação e utilização são reguladas em lei.',
      },
      {
        pergunta: 'Com quantos países o Brasil tem fronteira terrestre?',
        opcoes: ['8', '9', '10', '12'],
        corretaIndex: 2,
        explicacao: 'São 10: todos os países da América do Sul, exceto Chile e Equador, e a França, por meio da Guiana Francesa.',
      },
    ],
  },

  // ---------------- LÍNGUA ESTRANGEIRA (PRF) ----------------
  'le-ingles-instrumental-prf': {
    miniQuizFixacao: [
      {
        pergunta: 'Em relatórios técnicos em inglês, a palavra "actually" significa:',
        opcoes: ['atualmente', 'na verdade, de fato', 'ativamente', 'precisamente'],
        corretaIndex: 1,
        explicacao: '"Actually" é falso cognato: significa "na verdade". "Atualmente" em inglês é "currently" ou "nowadays".',
      },
      {
        pergunta: 'Em "Drivers must wear seatbelts", o verbo modal "must" expressa:',
        opcoes: ['possibilidade', 'habilidade', 'obrigação', 'hábito passado'],
        corretaIndex: 2,
        explicacao: '"Must" indica obrigação ou dedução forte. Possibilidade é "may" ou "might"; habilidade, "can"; hábito passado, "used to".',
      },
    ],
  },
  'le-espanhol-instrumental-prf': {
    miniQuizFixacao: [
      {
        pergunta: 'Em espanhol, "exquisito" significa:',
        opcoes: ['estranho, esquisito', 'delicioso, requintado', 'exigente', 'excessivo'],
        corretaIndex: 1,
        explicacao: 'Heterossemântico (falso amigo): "exquisito" é delicioso ou requintado. "Esquisito" em espanhol é "raro" ou "extraño".',
      },
      {
        pergunta: 'A palavra espanhola "embarazada" corresponde, em português, a:',
        opcoes: ['embaraçada, constrangida', 'embarcada', 'atrapalhada', 'grávida'],
        corretaIndex: 3,
        explicacao: '"Embarazada" significa grávida. "Constrangida" em espanhol é "avergonzada".',
      },
    ],
  },
  'le-textos-tecnicos-internacionais': {
    miniQuizFixacao: [
      {
        pergunta: 'Se o texto diz que "speeding was a factor in 30% of fatal crashes", é correto concluir que:',
        opcoes: [
          'a maioria dos acidentes fatais envolveu excesso de velocidade',
          'o excesso de velocidade contribuiu em cerca de 3 de cada 10 acidentes fatais',
          '30% dos motoristas dirigem acima do limite',
          'o excesso de velocidade causa 70% dos acidentes',
        ],
        corretaIndex: 1,
        explicacao: 'É a paráfrase fiel do dado. As demais extrapolam: mudam o universo (motoristas em vez de acidentes), a proporção ou a relação de causa.',
      },
      {
        pergunta: 'Em "The suspect was reportedly armed", o advérbio "reportedly" indica que a informação:',
        opcoes: [
          'é atribuída a relatos, sem confirmação pelo autor do texto',
          'foi confirmada pela polícia',
          'é comprovadamente falsa',
          'foi dada pelo próprio suspeito',
        ],
        corretaIndex: 0,
        explicacao: '"Reportedly" (segundo relatos) é marcador de atribuição: o autor não assume a informação como fato.',
      },
    ],
    secoesExtras: [
      {
        titulo: 'Inferência, Extrapolação e Paráfrase na Leitura Técnica',
        conteudo:
          'Em provas de língua estrangeira, a maior parte dos erros vem da extrapolação: o candidato completa o texto com o que sabe sobre o tema e marca uma afirmação que o texto não autoriza. A inferência legítima é a conclusão que decorre necessariamente das informações dadas. A paráfrase reescreve a ideia com outras palavras, mantendo sentido, alcance e grau de certeza: trocar "may" (pode) por "will" (vai) ou "some" (alguns) por "most" (a maioria) altera o sentido e torna o item errado. Antes de marcar, localize no texto a frase que sustenta a alternativa.',
        pontosChave: [
          'Inferência decorre do texto; extrapolação acrescenta.',
          'Paráfrase mantém sentido, alcance e grau de certeza.',
          'Ache no texto a frase que sustenta a resposta.',
        ],
      },
      {
        titulo: 'Marcadores de Atribuição, Cautela e Vocabulário Técnico',
        conteudo:
          'Relatórios policiais e de organismos internacionais usam marcadores que indicam a fonte e o grau de certeza: "according to" (segundo), "reportedly" e "allegedly" (segundo relatos, supostamente) e "estimates suggest" (estimativas indicam). Eles mostram que o autor não assume a informação como fato comprovado, e a banca explora essa distinção. No vocabulário de trânsito, "DUI" ou "DWI" é dirigir sob efeito de álcool, "hit-and-run" é a fuga do local após o acidente e "fatality rate" é a taxa de mortes. Na área cibernética, "breach" é violação ou vazamento de dados, "encryption" é criptografia e "evidence" é prova, substantivo incontável em inglês.',
        pontosChave: [
          'Reportedly e allegedly: informação não confirmada.',
          'DUI/DWI: dirigir alcoolizado · hit-and-run: fuga do local.',
          'Evidence é incontável: "a piece of evidence".',
        ],
      },
    ],
  },

  // ---------------- REDAÇÃO OFICIAL E DISCURSIVA ----------------
  'red-manual-presidencia-2018': {
    miniQuizFixacao: [
      {
        pergunta: 'Pelo Manual de Redação da Presidência (3ª edição, 2018), o fecho para autoridade de hierarquia superior, inclusive o Presidente da República, é:',
        opcoes: ['Atenciosamente', 'Respeitosamente', 'Cordialmente', 'Saudações cordiais'],
        corretaIndex: 1,
        explicacao: '"Respeitosamente" para autoridades de hierarquia superior; "Atenciosamente" para autoridades de mesma hierarquia ou inferior.',
      },
      {
        pergunta: 'Com a 3ª edição do Manual, aviso, memorando e ofício passaram a:',
        opcoes: [
          'seguir um padrão único de diagramação, chamado padrão ofício',
          'manter diagramações distintas para cada expediente',
          'ser substituídos integralmente pelo correio eletrônico',
          'exigir o vocativo "Excelentíssimo Senhor" para qualquer autoridade',
        ],
        corretaIndex: 0,
        explicacao: 'A 3ª edição unificou os expedientes no padrão ofício. "Excelentíssimo Senhor" é reservado aos chefes de Poder; as demais autoridades recebem "Senhor" seguido do cargo.',
      },
    ],
  },
  'red-dissertacao-policial-cebraspe': {
    miniQuizFixacao: [
      {
        pergunta: 'Na fórmula do CEBRASPE para a nota da discursiva (NPD = NC − 2 × NE ÷ TL), NE representa:',
        opcoes: ['o número de linhas escritas', 'o número de erros de língua portuguesa', 'a nota de conteúdo', 'o número de parágrafos'],
        corretaIndex: 1,
        explicacao: 'NC é a nota de conteúdo, NE o número de erros de língua e TL o total de linhas efetivamente escritas. Escrever mais linhas dilui o peso de cada erro.',
      },
      {
        pergunta: 'Num texto dissertativo, o parágrafo de desenvolvimento deve:',
        opcoes: [
          'repetir a introdução com outras palavras',
          'apresentar apenas a opinião pessoal, sem fundamento',
          'trazer um tópico frasal ligado à tese e argumentos que o sustentem',
          'encerrar o texto com uma proposta',
        ],
        corretaIndex: 2,
        explicacao: 'O desenvolvimento abre com tópico frasal que retoma a tese e o sustenta com argumentos, dados ou fundamentos legais. A conclusão é que fecha o texto.',
      },
    ],
  },
  'red-estudo-caso-policial-espelho': {
    miniQuizFixacao: [
      {
        pergunta: 'No estudo de caso policial, a resposta a cada quesito deve começar:',
        opcoes: [
          'por uma introdução histórica sobre o tema',
          'respondendo diretamente ao quesito e indicando o fundamento legal',
          'pela transcrição integral dos artigos de lei',
          'por críticas à legislação vigente',
        ],
        corretaIndex: 1,
        explicacao: 'O espelho de correção pontua a resposta objetiva e fundamentada. Introduções genéricas e transcrições longas consomem linhas sem pontuar.',
      },
      {
        pergunta: 'No método FIRAC de resolução de casos, a letra R corresponde a:',
        opcoes: ['resultado do processo', 'recurso cabível', 'relatório final', 'regra aplicável: norma, súmula ou precedente'],
        corretaIndex: 3,
        explicacao: 'FIRAC: Facts (fatos), Issue (questão jurídica), Rule (regra aplicável), Application (aplicação ao caso) e Conclusion (conclusão).',
      },
    ],
  },

  // ---------------- HISTÓRIA E GEOGRAFIA (PI, CE E BRASIL MILITAR) ----------------
  'historia-geo-piaui': {
    jurisprudenciaVinculada: [],
    dicasProva: [
      'O Piauí foi povoado do interior para o litoral, pelas frentes de criação de gado vindas do vale do São Francisco — caso singular no Nordeste.',
      'Batalha do Jenipapo: 13 de março de 1823, em Campo Maior, contra as tropas portuguesas do major Fidié, na guerra de independência.',
      'Teresina substituiu Oeiras como capital em 16 de agosto de 1852, por iniciativa do Conselheiro José Antônio Saraiva.',
    ],
    secoesExtras: [
      {
        titulo: 'Povoamento, Independência e a Batalha do Jenipapo',
        conteudo:
          'Diferentemente das demais capitanias nordestinas, o Piauí foi ocupado de dentro para fora: as fazendas de gado avançaram do vale do São Francisco para o sertão piauiense nos séculos XVII e XVIII, e Oeiras tornou-se o centro administrativo. Na guerra de independência, o Piauí foi palco da Batalha do Jenipapo, em 13 de março de 1823, às margens do riacho Jenipapo, em Campo Maior. Vaqueiros e sertanejos mal armados enfrentaram as tropas do major João José da Cunha Fidié, que defendia a permanência do Norte sob domínio português. Apesar da derrota militar, a resistência desgastou Fidié e contribuiu para consolidar a independência no Norte do país.',
        pontosChave: [
          'Povoamento do interior para o litoral, pela pecuária.',
          'Jenipapo: 13/03/1823, Campo Maior.',
          'Adversário: major Fidié, leal a Portugal.',
        ],
      },
      {
        titulo: 'Teresina e a Geografia do Piauí',
        conteudo:
          'Em 1852 a capital foi transferida de Oeiras para Teresina, cidade planejada à margem do rio Parnaíba, por iniciativa do presidente da província, o Conselheiro José Antônio Saraiva; o nome homenageia a Imperatriz Teresa Cristina. O Piauí tem o menor litoral do Nordeste, onde fica o Delta do Parnaíba, único delta em mar aberto das Américas. No sudeste do estado, o Parque Nacional da Serra da Capivara, Patrimônio Mundial da UNESCO, reúne a maior concentração de sítios com pinturas rupestres das Américas. O sul do estado integra a fronteira agrícola do MATOPIBA, no Cerrado.',
        pontosChave: [
          'Teresina: capital desde 1852, homenagem a Teresa Cristina.',
          'Menor litoral do Nordeste e Delta do Parnaíba.',
          'Serra da Capivara: Patrimônio Mundial da UNESCO.',
        ],
      },
    ],
  },
  'historia-geo-ceara': {
    jurisprudenciaVinculada: [],
    dicasProva: [
      'O Ceará aboliu a escravidão em 25 de março de 1884, quatro anos antes da Lei Áurea — por isso é chamado de Terra da Luz.',
      'Francisco José do Nascimento, o Dragão do Mar, liderou a greve dos jangadeiros (1881), que se recusaram a levar escravizados aos navios no porto de Fortaleza.',
      'A Sedição de Juazeiro (1914) uniu Padre Cícero e Floro Bartolomeu contra o governo estadual de Franco Rabelo, na República Velha.',
    ],
    secoesExtras: [
      {
        titulo: 'Abolição e Movimentos Sociais no Ceará',
        conteudo:
          'O Ceará foi a primeira província brasileira a abolir a escravidão, em 25 de março de 1884. O movimento ganhou força com a greve dos jangadeiros de 1881, liderada por Francisco José do Nascimento, o Dragão do Mar, que se recusaram a levar escravizados aos navios que os vendiam para o Sul. O município de Acarape, atual Redenção, libertou seus escravizados já no início de 1883. Na República Velha, a Sedição de Juazeiro, em 1914, reuniu romeiros e jagunços ligados ao Padre Cícero e a Floro Bartolomeu, que derrubaram o governo estadual de Franco Rabelo com apoio do governo federal.',
        pontosChave: [
          'Abolição no Ceará: 25/03/1884.',
          'Dragão do Mar e a greve dos jangadeiros (1881).',
          'Sedição de Juazeiro: 1914.',
        ],
      },
      {
        titulo: 'Geografia do Ceará: Semiárido, Água e Energia',
        conteudo:
          'A maior parte do território cearense está no semiárido, dominado pela Caatinga, com chuvas irregulares concentradas no primeiro semestre. A bacia do rio Jaguaribe é a principal do estado, e o Açude Castanhão, no Jaguaribe, é o maior reservatório público de usos múltiplos do país e abastece a região metropolitana de Fortaleza por meio de canais de integração. O Complexo Industrial e Portuário do Pecém, em São Gonçalo do Amarante, concentra indústrias e um polo de hidrogênio verde, aproveitando o forte potencial eólico e solar do litoral cearense.',
        pontosChave: [
          'Semiárido e Caatinga na maior parte do estado.',
          'Castanhão, no rio Jaguaribe.',
          'Pecém: porto, indústria e hidrogênio verde.',
        ],
      },
    ],
  },
  'historia-brasil-militar-republica': {
    jurisprudenciaVinculada: [],
    dicasProva: [
      'Guerra do Paraguai (1864–1870): Tríplice Aliança de Brasil, Argentina e Uruguai; Caxias comandou as forças aliadas na fase decisiva.',
      'República da Espada (1889–1894): governos de Deodoro da Fonseca e de Floriano Peixoto, o "Marechal de Ferro".',
      'Na 2ª Guerra Mundial, a FEB lutou na Itália (1944–1945), com a vitória em Monte Castelo em fevereiro de 1945.',
    ],
  },

  // ---------------- BOMBEIROS: FOGO, APH E DEFESA CIVIL ----------------
  'cbm-teoria-fogo-classes-extintores': {
    jurisprudenciaVinculada: [],
    dicasProva: [
      'Classe A: sólidos que queimam em superfície e profundidade, deixando resíduo (água) · B: líquidos e gases inflamáveis (espuma, pó, CO₂) · C: equipamentos energizados (CO₂ e pó, nunca água) · D: metais pirofóricos (pó especial) · K: óleos e gorduras de cozinha.',
      'Métodos de extinção: resfriamento (retira calor), abafamento (retira oxigênio), isolamento (retira combustível) e quebra da reação em cadeia (pó químico).',
      'Flashover é a inflamação generalizada do ambiente por radiação térmica; backdraft é a explosão causada pela entrada súbita de ar num ambiente pobre em oxigênio e cheio de gases quentes.',
    ],
  },
  'cbm-aph-xabcde-rcp-queimaduras': {
    jurisprudenciaVinculada: [],
    dicasProva: [
      'RCP em adulto: 100 a 120 compressões por minuto, 5 a 6 cm de profundidade, relação 30:2 com ventilação e retorno completo do tórax.',
      'Use o DEA assim que chegar: ligue, siga as instruções de voz e ninguém toca a vítima durante a análise e o choque.',
      'Regra dos nove (adulto): cabeça 9%, cada membro superior 9%, tronco anterior 18%, tronco posterior 18%, cada membro inferior 18% e genitais 1%.',
    ],
  },
  'cbm-salvamento-defesa-civil-12608': {
    jurisprudenciaVinculada: [],
    dicasProva: [
      'A PNPDEC (Lei 12.608/2012) organiza cinco ações integradas — prevenção, mitigação, preparação, resposta e recuperação — no âmbito do SINPDEC.',
      'A Lei Kiss (13.425/2017) fixou diretrizes de prevenção e combate a incêndio em estabelecimentos e áreas de reunião de público.',
      'No salvamento aquático, a segurança da equipe vem primeiro: prefira lançar um objeto flutuante a entrar na água.',
    ],
    secoesExtras: [
      {
        titulo: 'Política Nacional de Proteção e Defesa Civil',
        conteudo:
          'A Lei 12.608/2012 instituiu a Política Nacional de Proteção e Defesa Civil (PNPDEC) e o Sistema Nacional de Proteção e Defesa Civil (SINPDEC), que integra União, Estados, Distrito Federal e Municípios. A política abrange cinco ações integradas: prevenção, mitigação, preparação, resposta e recuperação. É dever de todos os entes adotar medidas para reduzir o risco de desastre, e a incerteza quanto ao risco não impede a adoção de medidas preventivas. Aos municípios cabe, entre outras tarefas, identificar e mapear as áreas de risco, fiscalizá-las, vedar novas ocupações nelas e manter a população informada.',
        pontosChave: [
          'Cinco ações: prevenção, mitigação, preparação, resposta e recuperação.',
          'A incerteza sobre o risco não impede a prevenção.',
          'Município mapeia e fiscaliza as áreas de risco.',
        ],
      },
      {
        titulo: 'Prevenção em Edificações e Salvamento',
        conteudo:
          'A Lei 13.425/2017, editada após o incêndio da Boate Kiss em Santa Maria (2013), estabelece diretrizes gerais de prevenção e combate a incêndio em estabelecimentos, edificações e áreas de reunião de público e atribui ao Corpo de Bombeiros Militar o planejamento, a análise, a vistoria e a fiscalização das medidas de segurança. No salvamento em altura e no aquático vale a mesma regra: a segurança da equipe vem antes, porque um socorrista ferido se torna nova vítima. No afogamento, a classificação de Szpilman vai do grau 1 ao 6 conforme a gravidade, e a prioridade é restaurar a oxigenação.',
        pontosChave: [
          'Lei Kiss: prevenção em locais de reunião de público.',
          'Bombeiro analisa, vistoria e fiscaliza as medidas de segurança.',
          'Afogamento: graus 1 a 6 de Szpilman.',
        ],
      },
    ],
  },
};
