import type { ComplementoMestreTopico } from './teoriaMestreTypes';

/**
 * Aprofundamento das aulas de História, Geografia e segurança pública do Tocantins.
 * O estatuto da Polícia Civil está em teoriaTemas/policiaJudiciaria.ts, com base no texto oficial.
 */
export const TEORIA_MESTRE_TOCANTINS: Record<string, ComplementoMestreTopico> = {
  'to-constituicao-seguranca-publica': {
    secoesExtras: [
      {
        titulo: '4. Simetria Constitucional (Art. 144 CF/88) e Limites da Constituição do Tocantins',
        conteudo:
          'Pelo princípio da simetria federativa, a Constituição do Estado do Tocantins NÃO pode criar órgãos policiais estaduais fora do rol taxativo do art. 144 da CF/88 nem retirar do Delegado de Polícia de carreira a direção da Polícia Civil. A Emenda Constitucional nº 104/2019 incluiu a Polícia Penal no art. 144, VI e § 5º-A (custódia, ordem, disciplina e segurança dos estabelecimentos penais, na redação da EC nº 142/2026), reproduzida no plano estadual. Também por simetria, a Constituição estadual não pode estender foro privilegiado ou prerrogativas judiciais em desacordo com o STF nem atribuir função investigativa criminal à Polícia Militar ou às Guardas Municipais.',
        pontosChave: [
          'Polícia Civil do TO = polícia judiciária e apuração de infrações penais estaduais (ressalvadas as militares e federais).',
          'Polícia Penal = custódia, ordem, disciplina e segurança dos estabelecimentos penais (EC nº 104/2019 e EC nº 142/2026).',
        ],
      },
    ],
    pegadinhasExtras: [
      {
        certo: 'O controle externo exercido pelo Ministério Público não gera subordinação administrativa da Polícia Civil ao MP.',
        pegadinha: 'A Polícia Civil do Tocantins integra a estrutura administrativa do Ministério Público Estadual e se subordina ao Procurador-Geral de Justiça.',
      },
      {
        certo: 'A Polícia Civil é dirigida por Delegado de Polícia de carreira e vincula-se ao Poder Executivo estadual (art. 144, §§ 4º e 6º CF/88).',
        pegadinha: 'A Constituição do Tocantins pode atribuir a direção da Polícia Civil a oficial superior da Polícia Militar ou a juiz estadual.',
      },
      {
        certo: 'A Emenda Constitucional nº 104/2019 constitucionalizou as Polícias Penais estaduais, distrital e federal.',
        pegadinha: 'A segurança dos estabelecimentos penais permanece como atribuição exclusiva da Polícia Civil estadual.',
      },
    ],
    jurisprudenciaExtra: [
      'STF Tema 184 (RE 593.727): Poder de investigação criminal do Ministério Público',
      'EC nº 104/2019 (Polícias Penais) e art. 144, §§ 4º–6º da CF/88',
    ],
    dicasExtras: [
      'Lembre: vínculo da PC/PM/CBM/PP = Governador do Estado (Poder Executivo).',
    ],
  },
  'to-leis-especiais-policia-judiciaria': {
    secoesExtras: [
      {
        titulo: '4. Integração Normativa: Juiz das Garantias, Pacote Anticrime e Cadeia de Custódia na PC-TO',
        conteudo:
          'A atuação da Polícia Judiciária tocantinense opera em harmonia com as alterações do Pacote Anticrime (Lei nº 13.964/2019), validadas nas ADIs 6.298, 6.299, 6.300 e 6.305 pelo STF (2023): (a) Juiz das Garantias obrigatório na 1ª instância (ressalvados Tribunal do Júri, violência doméstica, infrações de menor potencial ofensivo e competência originária dos tribunais); (b) Acordo de Não Persecução Penal (art. 28-A CPP — atribuição do MP, nunca do Delegado); (c) arquivamento do IP (o MP submete a manifestação ao juiz e comunica vítima, investigado e polícia, podendo enviar os autos à revisão ministerial; o Delegado continua proibido de arquivar — art. 17 CPP); e (d) cadeia de custódia rigorosa (arts. 158-A a 158-F CPP), inclusive para vestígios digitais.',
        pontosChave: [
          'Delegado de Polícia NUNCA arquiva inquérito policial (art. 17 CPP) e NUNCA propõe ANPP (art. 28-A CPP).',
          'ADIs 6.298–6.305 STF: validaram o Juiz das Garantias com exceções (Júri, Maria da Penha, etc.).',
        ],
      },
      {
        titulo: '5. Lei Orgânica Nacional das Polícias Civis (Lei nº 14.735/2023) & Atuação Integrada',
        conteudo:
          'A Lei nº 14.735/2023 estabelece normas gerais aplicáveis às Polícias Civis de todos os Estados (incluindo PC-TO e PCMA!), fixando princípios de proteção de direitos humanos, modernização tecnológica, inteligência policial, atuação integrada no SUSP e prerrogativas institucionais (como o porte de arma funcional com validade em todo o território nacional e a aposentadoria especial policial nos termos da LC 51/85 e EC 103/19). Atenção às provas de 2026–2027: os artigos vetados parcialmente e os dispositivos de autonomia operacional e científica da perícia pedem leitura do texto da lei.',
        pontosChave: [
          'Normas gerais federais da Lei 14.735/23 alcançam todas as PCs estaduais e do DF.',
          'Garante estruturação de carreira única de Oficial Investigador (seguida pela Lei TO 4.653/2025).',
        ],
      },
    ],
    pegadinhasExtras: [
      {
        certo: 'A autoridade policial não pode mandar arquivar autos de inquérito policial (art. 17 CPP), nem celebrar acordo de não persecução penal.',
        pegadinha: 'Concluída a investigação sem indícios de autoria, o Delegado de Polícia deve arquivar diretamente o inquérito policial com força de coisa julgada.',
      },
      {
        certo: 'Nas ADIs 6.298–6.305, o STF afastou a aplicação do Juiz das Garantias aos processos de competência do Tribunal do Júri e de violência doméstica.',
        pegadinha: 'O Juiz das Garantias aplica-se obrigatoriamente a todos os crimes, inclusive Tribunal do Júri e ações originárias do STF.',
      },
      {
        certo: 'A Lei nº 14.735/2023 institui normas gerais nacionais para todas as Polícias Civis dos Estados e do Distrito Federal.',
        pegadinha: 'A Lei nº 14.735/2023 aplica-se exclusivamente à Polícia Federal, não abrangendo a PC-TO.',
      },
    ],
    jurisprudenciaExtra: [
      'STF ADIs 6.298, 6.299, 6.300 e 6.305 (Juiz das Garantias e Pacote Anticrime)',
      'Lei Federal nº 14.735/2023 (Lei Orgânica Nacional das Polícias Civis)',
    ],
    dicasExtras: [
      'Lembre das 2 vedações do Delegado: arquivar IP e celebrar ANPP.',
    ],
  },
  'to-colonizacao-movimentos-separatistas': {
    secoesExtras: [
    ],
    pegadinhasExtras: [
      {
        certo: 'O Estado do Tocantins foi criado pelo art. 13 do ADCT da Constituição de 1988 a partir do desmembramento do norte de Goiás, sendo instalado em 1º de janeiro de 1989.',
        pegadinha: 'O Tocantins foi criado por decreto presidencial de 1964 mediante desmembramento do sul do Maranhão e do Pará.',
      },
      {
        certo: 'A rodovia Belém–Brasília (BR-153), aberta no governo JK, deslocou o eixo econômico tocantinense dos rios para as rodovias.',
        pegadinha: 'A criação de cidades como Araguaína e Gurupi decorreu exclusivamente da expansão da mineração de ouro no século XVIII.',
      },
      {
        certo: 'Joaquim Teotônio Segurado foi o primeiro ouvidor da Comarca do Norte (1809) e ícone pioneiro da autonomia tocantinense.',
        pegadinha: 'Teotônio Segurado liderou a Balaiada no Maranhão em 1838.',
      },
    ],
    jurisprudenciaExtra: [
      'Art. 13 do ADCT da Constituição Federal de 1988 (Criação do Estado do Tocantins)',
    ],
    dicasExtras: [
      'Nunca confunda Balaiada (MA, 1838–41) com a luta emancipacionista de Teotônio Segurado (TO/Norte Goiano, 1809–1821)!',
    ],
  },
  'to-criacao-palmas-organizacao-politica': {
    secoesExtras: [
      {
        titulo: '5. Organização Política, Divisão Regional e Limites Interestaduais',
        conteudo:
          'O Tocantins possui 139 municípios e faz divisa com SEIS estados brasileiros: Goiás (ao sul), Mato Grosso (a oeste), Pará (a noroeste/norte), Maranhão (a nordeste/norte), Piauí (a leste) e Bahia (a sudeste/leste). Atenção à pegadinha geográfica: o Tocantins pertence à REGIÃO NORTE do Brasil (IBGE), embora apresente fortes características ambientais de transição entre Cerrado e Amazônia! O estado é governado segundo a Constituição Estadual de 5 de outubro de 1989, com Poder Legislativo unicameral (Assembleia Legislativa — 24 deputados estaduais).',
        pontosChave: [
          'Região IBGE do TO = NORTE (e não Centro-Oeste, como Goiás!).',
          '6 vizinhos do TO: GO, MT, PA, MA, PI, BA (139 municípios).',
        ],
      },
    ],
    pegadinhasExtras: [
      {
        certo: 'O Tocantins integra oficialmente a Região Norte do IBGE e possui 139 municípios.',
        pegadinha: 'Por ter sido desmembrado de Goiás, o Tocantins permanece classificado pelo IBGE na Região Centro-Oeste.',
      },
      {
        certo: 'A capital provisória do Tocantins em 1989 foi Miracema do Tocantins; Palmas tornou-se capital definitiva em 1º de janeiro de 1990.',
        pegadinha: 'Porto Nacional foi a capital provisória oficial durante os cinco primeiros anos do estado.',
      },
      {
        certo: 'O Tocantins faz divisa com seis estados: GO, MT, PA, MA, PI e BA.',
        pegadinha: 'O Tocantins faz fronteira internacional direta com a Bolívia e divisa apenas com GO, PA e MA.',
      },
    ],
    jurisprudenciaExtra: [
      'Constituição do Estado do Tocantins (5 de outubro de 1989) e IBGE — Divisão Regional do Brasil',
    ],
    dicasExtras: [
      'Memorize os 6 vizinhos do TO no sentido horário: PA, MA, PI, BA, GO, MT.',
    ],
  },
  'to-geografia-cerrado-hidrografia': {
    secoesExtras: [
    ],
    pegadinhasExtras: [
      {
        certo: 'A Ilha do Bananal está localizada no rio Araguaia (sudoeste tocantinense) e é a maior ilha fluvial do mundo.',
        pegadinha: 'A Ilha do Bananal situa-se na foz do rio Tocantins e possui origem oceânica.',
      },
      {
        certo: 'A maior parte do território do Tocantins (~87%) é ocupada pelo bioma Cerrado, com transição amazônica no norte (Bico do Papagaio).',
        pegadinha: 'Por integrar a Região Norte, o território tocantinense é integralmente coberto pela Floresta Amazônica equatorial.',
      },
      {
        certo: 'Os fervedouros do Jalapão resultam da ressurgência de águas subterrâneas sob pressão em meio a areia fina.',
        pegadinha: 'O Jalapão é uma depressão marítima salgada localizada na porção oeste do Tocantins.',
      },
    ],
    jurisprudenciaExtra: [
      'Atlas do Tocantins (SEPLAN) e Zoneamento Ecológico-Econômico do Estado do Tocantins',
    ],
    dicasExtras: [
      'Região Norte no mapa IBGE ≠ Bioma Amazônico predominante (TO é predominantemente Cerrado!).',
    ],
  },
  'to-economia-matopiba-infraestrutura': {
    secoesExtras: [
      {
        titulo: '5. Setor de Serviços, Polos Regionais e Desafios Socioeconômicos',
        conteudo:
          'Apesar da força do agronegócio (alta produtividade de grãos e rebanho bovino expressivo), o maior peso no PIB tocantinense ainda pertence ao SETOR TERCIÁRIO (comércio, serviços e administração pública, sobretudo em Palmas). Os principais polos econômicos regionais são: Palmas (capital administrativa, serviços e educação), Araguaína (capital do boi gordo / comércio do norte), Gurupi (agroindústria e comércio no sul), Porto Nacional (hub ferroviário e universitário) e Paraíso do Tocantins (eixo central da BR-153).',
        pontosChave: [
          'Araguaína = principal polo pecuário/comercial do norte do TO; Gurupi = principal polo do sul.',
          'Maior participação no PIB estadual: setor de serviços (terciário).',
        ],
      },
    ],
    pegadinhasExtras: [
      {
        certo: 'A sigla MATOPIBA refere-se exclusivamente à fronteira agrícola formada por Maranhão, Tocantins, Piauí e Bahia.',
        pegadinha: 'O acrônimo MATOPIBA inclui Mato Grosso, Tocantins, Pará e Bahia.',
      },
      {
        certo: 'A Ferrovia Norte-Sul permite escoar grãos do Tocantins em direção ao Porto do Itaqui (MA), via Estrada de Ferro Carajás.',
        pegadinha: 'O escoamento ferroviário do Tocantins destina-se exclusivamente ao Porto de Santos através da Ferrovia Transnordestina.',
      },
      {
        certo: 'O setor de serviços (terciário) responde pela maior fatia do PIB tocantinense, seguido pelo agronegócio/indústria.',
        pegadinha: 'A indústria pesada automobilística e siderúrgica representa mais de 70% do PIB do Estado do Tocantins.',
      },
    ],
    jurisprudenciaExtra: [
      'Embrapa — Delimitação Territorial do MATOPIBA e Dados Econômicos IBGE/SEPLAN-TO',
    ],
    dicasExtras: [
      'Lembre sempre: MA-TO-PI-BA (Maranhão, Tocantins, Piauí, Bahia).',
    ],
  },
  'to-sociedade-cultura-povos-indigenas': {
    secoesExtras: [
      {
        titulo: '5. Patrimônio Histórico, Manifestações Culturais e Demografia',
        conteudo:
          'No patrimônio cultural e religioso sobressaem a Festa do Divino Espírito Santo (especialmente em Natividade e Monte do Carmo), as Cavalhadas de Taguatinga, a Romaria do Senhor do Bonfim (Natividade), a arquitetura colonial de Natividade e Porto Nacional e a culinária regional (chambari, peixe na telha, arroz com pequi e doces de buriti/mangaba). Demograficamente, o estado passou por forte urbanização desde 1989, impulsionada pelo crescimento acelerado de Palmas e pela consolidação da rede urbana ao longo da BR-153.',
        pontosChave: [
          'Patrimônio colonial mais antigo do TO: Natividade, Arraias e Porto Nacional.',
          'Prato símbolo típico: chambari e culinária do Cerrado (pequi, buriti).',
        ],
      },
    ],
    pegadinhasExtras: [
      {
        certo: 'Pela Súmula 140 do STJ, compete à Justiça Estadual julgar crime envolvendo indígena quando não houver disputa sobre direitos indígenas.',
        pegadinha: 'Todo e qualquer crime em que um indígena seja vítima ou autor é obrigatoriamente julgado pela Justiça Federal.',
      },
      {
        certo: 'Os povos Xerente, Karajá/Iny, Apinajé e Krahô integram o patrimônio indígena do Tocantins.',
        pegadinha: 'Não existem terras indígenas demarcadas nem comunidades quilombolas reconhecidas no território do Tocantins.',
      },
      {
        certo: 'A comunidade quilombola Mumbuca, no Jalapão, é nacionalmente reconhecida pelo artesanato sustentável em capim-dourado.',
        pegadinha: 'A produção artesanal em capim-dourado é originária do litoral maranhense dos Lençóis Maranhenses.',
      },
    ],
    jurisprudenciaExtra: [
      'Art. 231 da CF/88 e Súmula 140 do STJ (Competência criminal envolvendo indígenas)',
    ],
    dicasExtras: [
      'Lembre: Súmula 140 STJ conecta História/Cultura TO com Processo Penal!',
    ],
  },
};
