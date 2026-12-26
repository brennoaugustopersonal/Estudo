import type { ModuloDisciplinaTeoria } from './teoriaCompleta';

/**
 * 3 Módulos Jurídicos, Regionais e Operacionais Militares completos:
 * 4. direito-militar-estadual-14751 (Lei 14.751/23 + MA 6.513/95 vs TO 2.578/12 vs PI 3.808/81 vs CE 13.729/06 & 13.407/03)
 * 5. historia-geo-pi-ce-brasil-militar (PI, CE & Brasil Militar)
 * 6. aph-combate-incendio-cbmma (Teoria do fogo, extintores, XABCDE/RCP, Defesa Civil 12.608/12 & Lei Kiss)
 */
export const TEORIA_MILITARES_DIREITO_OPER: ModuloDisciplinaTeoria[] = [
  // =========================================================================
  // 4. DIREITO MILITAR ESTADUAL & LEI ORGÂNICA NACIONAL 14.751/2023
  // =========================================================================
  {
    id: 'direito-militar-estadual-14751',
    nome: 'Lei Orgânica Nacional (14.751/23) & Estatutos Estaduais (MA/TO/PI/CE)',
    sigla: 'DIR-MIL-EST',
    concursosAlvo: ['pmma-soldado', 'cfo-pmma', 'cbmma-soldado', 'pmto-soldado', 'pmpi-soldado', 'pmce-soldado'],
    descricao:
      'Lei Orgânica Nacional das PMs e CBMs (Lei nº 14.751/2023), controle de constitucionalidade na ADI 6.595 (Lei nº 13.967/2019) e estatutos estaduais rigorosamente separados: MA 6.513/95, TO 2.578/12, PI 3.808/81 e CE 13.729/06 & 13.407/03.',
    topicos: [
      {
        id: 'lei-organica-14751-2023',
        titulo: 'Lei Orgânica Nacional das PMs e CBMs (Lei nº 14.751/2023) e a Lei nº 13.967/2019 Invalidada pelo STF (ADI 6.595)',
        subtitulo: 'Princípios, Competências Privativas, Garantias, ADI 6.595 e Código de Ética',
        artigosOuFundamentos: [
          'Lei Federal nº 14.751/2023: institui a Lei Orgânica Nacional das Polícias Militares e dos Corpos de Bombeiros Militares',
          'Na ADI 6.595, o STF declarou a Lei nº 13.967/2019 inconstitucional por vícios formais e materiais.',
          'CF/88, Art. 42 e Art. 142, § 3º, IV: proibição de sindicalização e greve; vedação de filiação partidária na ativa',
          'CF/88, Art. 144, § 5º e § 6º: PMs (polícia ostensiva/ordem pública) e CBMs (defesa civil) subordinados aos Governadores',
        ],
        resumoDoutrinario:
          'Sancionada em dezembro de 2023, a Lei nº 14.751/2023 revogou boa parte do Decreto-Lei nº 667/1969 e passou a ser o principal diploma nacional das PMs e CBMs em concursos a partir de 2024. Ela traz normas gerais sobre quadros, ingresso, garantias e competências das duas corporações. Na ADI 6.595, o STF declarou a Lei nº 13.967/2019 inconstitucional por vícios formais e materiais.',
        secoesDoutrina: [
          {
            titulo: '1. Competências Institucionais na Lei nº 14.751/2023',
            conteudo:
              'Às PMs cabem a polícia ostensiva, a preservação da ordem pública e, de forma privativa, a polícia judiciária militar (art. 5º). Aos CBMs cabem, de forma privativa, a prevenção, o combate e a perícia administrativa de incêndios e a sua própria polícia judiciária militar. Busca, salvamento e resgate são ações prioritárias dos bombeiros, sem exclusividade (art. 6º, II). Eles também editam normas de segurança contra incêndio e pânico e fazem vistorias e licenciamento de edificações e eventos.',
            pontosChave: [
              'As PMs e CBMs continuam como forças auxiliares e reserva do Exército Brasileiro (art. 144, § 6º, CF).',
              'Art. 2º: o comando cabe a oficial da ativa do último posto, integrante do QOEM da respectiva instituição.',
            ],
          },
          {
            titulo: '2. Quadros, Ingresso e Garantias',
            conteudo:
              'O art. 15 prevê o Quadro de Oficiais de Estado-Maior (QOEM), de comando e direção; o de Oficiais Especialistas (QOE), formado por quem veio das praças; o de Oficiais de Saúde (QOS); o Quadro de Praças (QP); e os da reserva e reformados. O ingresso passa a exigir escolaridade superior para oficiais e praças (art. 13, IX). No QOEM, a regra é o bacharelado em Direito; para oficial bombeiro, a lei estadual pode aceitar outra graduação. A adaptação tem prazo de até 6 anos, contado da publicação da lei (art. 39), por isso muitos editais ainda seguem a regra estadual. Entre as garantias do art. 18 estão a identidade militar com livre porte de arma, a estabilidade após 3 anos de efetivo serviço e a assistência jurídica por atos ligados à função. A estrutura básica das corporações reúne órgãos de direção, assessoramento, apoio, execução e correição (art. 10).',
            pontosChave: [
              'Livre porte de arma na ativa, na reserva remunerada e na reforma, conforme regulamentação do comandante-geral (art. 18, IV).',
              'A perda do posto e da patente de oficial exige decisão judicial do Tribunal competente (TJ/TJM).',
            ],
          },
          {
            titulo: '3. Prisão disciplinar: o que decidiu o STF na ADI 6.595?',
            conteudo:
              'Em 2019, a Lei nº 13.967 tentou vedar medidas disciplinares privativas ou restritivas de liberdade nas PMs e nos CBMs. Em 2022, o STF julgou a ação procedente. A lei federal de iniciativa parlamentar invadiu o regime jurídico estadual e contrariou o tratamento constitucional da hierarquia e da disciplina militares (arts. 5º, LXI, e 142, § 2º).',
            pontosChave: [
              'ADI procedente → lei federal inconstitucional. A sanção concreta não é automática.',
              'Crime militar (CPM/CPPM) → CONTINUA admitindo prisão em flagrante, preventiva e pena privativa.',
            ],
          },
          {
            titulo: '4. Vedações Constitucionais dos Militares Estaduais',
            conteudo:
              'Por força do art. 42 c/c art. 142, § 3º, IV e V, da CF/88, são proibidas ao militar estadual a sindicalização e a greve. Enquanto em serviço ativo, não pode estar filiado a partido político. Para concorrer a cargo eletivo: menos de 10 anos de serviço → deve se afastar da atividade; mais de 10 anos → será agregado e, se eleito, passa automaticamente para a inatividade no ato da diplomação.',
            pontosChave: [
              'Cuidado: militar ativo é alistável (pode votar) e elegível (observada a regra dos 10 anos!).',
              'Conscrito (serviço militar obrigatório) é inalistável e inelegível.',
            ],
          },
        ],
        tabelaComparativa: {
          titulo: 'Diferença Crucial: Lei 14.751/23 vs. Lei 14.735/23 vs. Lei 13.022/14',
          colunas: ['Diploma Legal', 'Instituição Abrangida', 'Natureza Jurídica'],
          linhas: [
            ['Lei nº 14.751/2023', 'Polícias Militares e Corpos de Bombeiros Militares', 'Militares dos Estados (reserva do Exército)'],
            ['Lei nº 14.735/2023', 'Polícias Civis dos Estados e DF', 'Polícia Judiciária Civil (delegados de carreira)'],
            ['Lei nº 13.022/2014', 'Guardas Municipais', 'Servidores civis municipais (Art. 144, § 8º)'],
          ],
        },
        mnemonicos: [
          {
            sigla: '14.751 = PM/BM · 14.735 = PC',
            significado: 'Os dois marcos orgânicos nacionais de 2023 — nunca inverta o número!',
            aplicacao: 'A banca pode trocar 14.751 (militar) por 14.735 (civil).',
          },
        ],
        exemploAplicado: {
          titulo: 'Punição Disciplinar por Atraso na Escala',
          cenario:
            'Um comandante estadual determinou 5 dias de prisão administrativa disciplinar a um Soldado da PM por atraso injustificado no serviço, baseando-se em texto antigo do regulamento disciplinar estadual de 2003.',
          analisePassoAPasso: [
            '1. Atraso injustificado constitui transgressão disciplinar administrativa (não crime militar).',
            '2. Na ADI 6.595, o STF declarou a Lei nº 13.967/2019 inconstitucional por vícios formais e materiais.',
            '3. Verifique a lei estadual aplicável, a competência da autoridade e o devido processo legal. O atraso isolado não permite concluir que a detenção seja cabível.',
          ],
          conclusaoBanca: 'O STF não autorizou punições arbitrárias nem validou todos os regulamentos locais.',
        },
        pegadinhasComparadas: [
          {
            certo: 'A Lei nº 14.751/2023 é a Lei Orgânica Nacional das PMs e CBMs; a Lei nº 14.735/2023 é a Lei Orgânica das Polícias Civis.',
            pegadinha: 'Inverter os números das leis orgânicas de 2023 para confundir candidatos de PC e PM.',
          },
          {
            certo: 'Na ADI 6.595, o STF declarou a Lei nº 13.967/2019 inconstitucional por vícios formais e materiais.',
            pegadinha: 'Confundir procedência da ADI com confirmação da lei questionada.',
          },
          {
            certo: 'Militares estaduais não podem fazer greve nem sindicalizar-se, sendo proibida filiação partidária na ativa.',
            pegadinha: 'Dizer que a Lei 14.751/2023 passou a permitir associação sindical e greve policial militar pacífica.',
          },
          {
            certo: 'PM e CBM são forças auxiliares e reserva do Exército, subordinadas aos Governadores dos Estados/DF.',
            pegadinha: 'Afirmar que a Lei 14.751/2023 transferiu o comando ordinário das PMs para o Ministério da Defesa.',
          },
        ],
        miniQuizFixacao: [
          {
            pergunta: 'Que lei federal sobre sanções disciplinares nas PMs e nos CBMs foi declarada inconstitucional pelo STF na ADI 6.595?',
            opcoes: ['Lei nº 13.967/2019', 'Lei nº 13.022/2014', 'Lei nº 11.343/2006', 'Lei nº 14.735/2023'],
            corretaIndex: 0,
            explicacao: 'Na ADI 6.595, o STF declarou a Lei nº 13.967/2019 inconstitucional por vícios formais e materiais. Procedência da ação significa que a impugnação foi acolhida.',
          },
          {
            pergunta: 'Um policial militar da ativa com 12 anos de serviço deseja candidatar-se a vereador. Qual a regra constitucional (Art. 14, § 8º)?',
            opcoes: ['É inelegível por ser militar', 'Deve se afastar definitivamente antes da convenção', 'Será agregado pela autoridade superior e, se eleito, passará para a inatividade na diplomação', 'Pode acumular integralmente o cargo de vereador com o serviço ativo na PM'],
            corretaIndex: 2,
            explicacao: 'Mais de 10 anos de serviço → agregação na candidatura e passagem automática para inatividade no ato da diplomação se eleito.',
          },
        ],
        armadilhaBanca: 'Separe a Lei Orgânica das PMs e CBMs (14.751/2023) do julgamento da Lei nº 13.967/2019 na ADI 6.595.',
        questoesRelacionadasIds: [],
        questoesDisciplinaId: 'direito-militar-estadual',
      },
      {
        id: 'codigo-disciplinar-ceara-13407',
        titulo: 'Código Disciplinar da PMCE e CBMCE (Lei Estadual CE nº 13.407/2003)',
        subtitulo: 'Deontologia, Transgressões (Leve/Média/Grave), Sanções, Prescrição e Conselho de Disciplina',
        artigosOuFundamentos: [
          'Lei Estadual CE nº 13.407/2003: Código Disciplinar dos Militares Estaduais do Ceará (PMCE e CBMCE)',
          'Art. 13: Transgressões disciplinares classificadas em Leves, Médias e Graves',
          'Art. 14: oito sanções, da advertência à proibição do uso do uniforme e do porte de arma',
          'Comportamento militar: Excelente, Ótimo, Bom, Regular e Mau (praças)',
        ],
        resumoDoutrinario:
          'A Lei nº 13.407/2003 disciplina a deontologia policial militar, hierarquia, manifestação de respeito, classificação das transgressões (leve, média e grave), prazos prescricionais, recursos (pedido de reconsideração de ato e recurso hierárquico) e processos regulares (Conselho de Justificação, Conselho de Disciplina e processo administrativo-disciplinar).',
        secoesDoutrina: [
          {
            titulo: '1. Valores, Deontologia e Transgressões Disciplinares',
            conteudo:
              'A deontologia militar reúne deveres éticos e funcionais como o civismo, a probidade, a coragem, a lealdade e a preservação da vida e da dignidade humana. O art. 13 classifica as transgressões em leves, médias e graves. O art. 14 enumera as sanções: advertência, repreensão, permanência disciplinar, custódia disciplinar, reforma administrativa disciplinar, demissão, expulsão e proibição do uso do uniforme e do porte de arma.',
            pontosChave: [
              'Se a transgressão também constituir crime, confira o art. 74, § 1º, e, sobre o prazo prescricional.',
              'As causas de justificação do art. 34 afastam a sanção: força maior ou caso fortuito, preservação da ordem pública, legítima defesa, ordem superior não manifestamente ilegal e força para fazer o subordinado cumprir o dever em caso de perigo.',
            ],
          },
          {
            titulo: '2. Classificação de Comportamento e Recursos Disciplinares',
            conteudo:
              'Apenas as PRAÇAS possuem classificação de comportamento militar (Excelente, Ótimo, Bom, Regular e Mau). Ao ingressar, a praça inicia no comportamento BOM. São dois os recursos (art. 56): o pedido de reconsideração de ato, dirigido à própria autoridade que puniu em até 5 dias da ciência, e depois o recurso hierárquico, dirigido à autoridade imediatamente superior, também em 5 dias. Os dois têm efeito suspensivo e só podem ser usados uma vez (arts. 57 e 58).',
            pontosChave: [
              'Oficiais NÃO têm comportamento classificado em Excelente/Ótimo/Bom/Regular/Mau.',
              'A sanção não pode ser agravada por causa do recurso do militar (art. 65, parágrafo único).',
            ],
          },
          {
            titulo: '3. Competência para Aplicação das Sanções',
            conteudo:
              'Na Lei nº 13.407/2003, têm competência disciplinar: Governador do Estado (todos os militares estaduais), Secretário da Segurança (SSPDS), Comandante-Geral, Controlador-Geral de Disciplina (CGD — órgão civil de controle externo no CE!), e os oficiais da ativa em relação aos militares sob seu comando (art. 31).',
            pontosChave: [
              'Demissão/expulsão exige processo regular com ampla defesa e contraditório (Súmula Vinculante 5 e CF art. 5º LV).',
            ],
          },
          {
            titulo: '4. Código estadual e ADI 6.595',
            conteudo:
              'Na ADI 6.595, o STF declarou a Lei nº 13.967/2019 inconstitucional por vícios formais e materiais. A decisão não resolve, sozinha, se uma sanção do código cearense é aplicável. Verifique a lei estadual aplicável, a competência da autoridade e o devido processo legal.',
            pontosChave: [
              'Art. 74, § 1º: 2 anos para advertência ou repreensão; 3 para permanência; 4 para custódia; 5 para reforma administrativa disciplinar, demissão, expulsão e proibição do uso do uniforme e do porte de arma. Se a transgressão também for crime, valem o prazo e as condições da legislação penal.',
            ],
          },
        ],
        tabelaComparativa: {
          titulo: 'Classificação do Comportamento da Praça (Lei CE nº 13.407/2003)',
          colunas: ['Comportamento', 'Quando se aplica (art. 54)'],
          linhas: [
            ['Excelente', '10 anos sem nenhuma sanção, mesmo por falta leve'],
            ['Ótimo', '5 anos com até 2 repreensões'],
            ['Bom', '2 anos com até 2 permanências disciplinares; é também a classificação de entrada (art. 55)'],
            ['Regular', '1 ano com até 2 permanências ou 1 custódia disciplinar'],
            ['Mau', '1 ano com mais de 2 permanências ou mais de 1 custódia disciplinar'],
          ],
        },
        mnemonicos: [
          {
            sigla: 'E-O-B-R-M (Só Praça!)',
            significado: 'Excelente · Ótimo · Bom (inicial) · Regular · Mau',
            aplicacao: 'Lembra tanto a ordem quanto que Oficiais não recebem essa classificação.',
          },
        ],
        exemploAplicado: {
          titulo: 'Competência e Defesa na PMCE',
          cenario:
            'Um Cabo da PMCE, recém-ingresso no comportamento Bom, sofre punição disciplinar injusta e interpõe reconsideração de ato. A autoridade decide puni-lo mais severamente apenas por ter recorrido.',
          analisePassoAPasso: [
            '1. O direito de petição e reconsideração de ato é garantia expressa do CDM-CE.',
            '2. O art. 65, parágrafo único, proíbe agravar a sanção por causa do recurso do próprio punido.',
            '3. A decisão agravada é nula, cabendo anulação pela autoridade superior ou pelo Judiciário.',
          ],
          conclusaoBanca: 'O recurso do punido não pode agravar a sanção (CDM-CE, art. 65, parágrafo único).',
        },
        pegadinhasComparadas: [
          {
            certo: 'A classificação de comportamento militar (Excelente, Ótimo, Bom, Regular e Mau) aplica-se apenas às praças.',
            pegadinha: 'Afirmar que Oficiais Superiores são reclassificados para o comportamento Mau ao sofrerem punição.',
          },
          {
            certo: 'Ao ingressar na corporação, a praça inicia automaticamente no comportamento BOM.',
            pegadinha: 'Dizer que o Soldado recém-formado ingressa no comportamento Excelente ou Ótimo.',
          },
          {
            certo: 'A prescrição varia conforme a sanção prevista e a natureza do fato (art. 74, § 1º).',
            pegadinha: 'Afirmar que toda transgressão prescreve em cinco anos.',
          },
        ],
        miniQuizFixacao: [
          {
            pergunta: 'Qual classificação de comportamento militar é atribuída inicialmente à praça ao ingressar na PMCE?',
            opcoes: ['Excelente', 'Ótimo', 'Bom', 'Regular'],
            corretaIndex: 2,
            explicacao: 'Nos termos da Lei CE nº 13.407/2003, toda praça ingressa no comportamento BOM.',
          },
          {
            pergunta: 'Qual órgão civil de controle externo estadual atua na apuração disciplinar de militares no Ceará?',
            opcoes: ['Controladoria-Geral de Disciplina (CGD)', 'Ministério da Defesa', 'Conselho Nacional de Justiça', 'Tribunal de Contas da União'],
            corretaIndex: 0,
            explicacao: 'No Ceará, a CGD é o órgão autônomo competente para apuração disciplinar dos órgãos de segurança pública estaduais.',
          },
        ],
        armadilhaBanca: 'Dizer que Oficiais têm comportamento classificado ou que praça ingressa no "Excelente".',
        questoesRelacionadasIds: [],
        questoesDisciplinaId: 'direito-militar-estadual',
      },
    ],
  },

  // =========================================================================
  // 5. HISTÓRIA & GEOGRAFIA (PIAUÍ, CEARÁ & BRASIL MILITAR)
  // =========================================================================
  {
    id: 'historia-geo-pi-ce-brasil-militar',
    nome: 'História & Geografia (Piauí, Ceará & Brasil Militar)',
    sigla: 'GEO-MIL',
    concursosAlvo: ['cfo-pmma', 'pmpi-soldado', 'pmce-soldado'],
    descricao:
      'História e Geografia do Piauí (Jenipapo, Teresina, Parnaíba), do Ceará (Abolição 1884, Juazeiro, Castanhão, Pecém) e História Militar do Brasil.',
    topicos: [
      {
        id: 'historia-geo-piaui',
        titulo: 'História e Geografia do Estado do Piauí',
        subtitulo: 'Povoamento pelo Interior, Batalha do Jenipapo (1823), Teresina (1852), Delta e Serra da Capivara',
        artigosOuFundamentos: [
          'Colonização do interior para o litoral (frente pastoril do São Francisco / gado)',
          'Batalha do Jenipapo (13 de março de 1823, Campo Maior/PI) — Independência do Brasil',
          'Mudança da capital de Oeiras para Teresina em 16 de agosto de 1852 (Conselheiro Saraiva)',
          'Biomas e destaques: Delta do Parnaíba, Parque Nacional da Serra da Capivara e Cerrado (MATOPIBA)',
        ],
        resumoDoutrinario:
          'Diferentemente da maioria dos estados nordestinos, o Piauí foi colonizado DO INTERIOR para o litoral através da pecuária extensiva vinda da Bahia e de Pernambuco (Mafrense e Domingos Jorge Velho). Sua participação decisiva na Independência ocorreu na Batalha do Jenipapo (1823), e sua geografia une litoral curto (66 km com o único delta em mar aberto das Américas), semiárido/Caatinga, Mata dos Cocais e a fronteira agrícola do Cerrado no Sul (Uruçuí, Bom Jesus, Ribeiro Gonçalves).',
        secoesDoutrina: [
          {
            titulo: '1. Colonização Pastoril e Criação da Capitania',
            conteudo:
              'A ocupação deu-se pelos vales dos rios Gurgueia, Piauí, Canindé e Parnaíba, baseada em fazendas de gado (Mafrense / Companhia de Jesus). Em 1718 foi criada a Capitania de São José do Piauí (instalada efetivamente em 1759 em Oeiras — primeira capital).',
            pontosChave: [
              'Não foi o açúcar do litoral, mas o GADO no sertão que povoou o Piauí!',
            ],
          },
          {
            titulo: '2. Batalha do Jenipapo (1823) e Teresina (1852)',
            conteudo:
              'Em 13 de março de 1823, em Campo Maior, sertanejos piauienses, maranhenses e cearenses enfrentaram as tropas portuguesas do Major João José da Cunha Fidié. Mesmo sofrendo muitas baixas, desgastaram Fidié (rendido em Caxias/MA), garantindo a unidade do Norte/Nordeste ao Brasil independente! Em 1852, o presidente da província José Antônio Saraiva transferiu a capital de Oeiras para Teresina (planejada em tabuleiro de xadrez na confluência Poti-Parnaíba).',
            pontosChave: [
              'Primeira capital: Oeiras (colonial) · Capital atual: Teresina (1852, única capital nordestina não litorânea!).',
              'Povoamento do interior para o litoral: as fazendas de gado avançaram do vale do São Francisco para o sertão nos séculos XVII e XVIII.',
            ],
          },
          {
            titulo: 'Teresina e a Geografia do Piauí',
            conteudo: 'Em 1852 a capital foi transferida de Oeiras para Teresina, cidade planejada à margem do rio Parnaíba, por iniciativa do presidente da província, o Conselheiro José Antônio Saraiva; o nome homenageia a Imperatriz Teresa Cristina. O Piauí tem o menor litoral do Nordeste, onde fica o Delta do Parnaíba, único delta em mar aberto das Américas. No sudeste do estado, o Parque Nacional da Serra da Capivara, Patrimônio Mundial da UNESCO, reúne a maior concentração de sítios com pinturas rupestres das Américas. O sul do estado integra a fronteira agrícola do MATOPIBA, no Cerrado.',
            pontosChave: [
              'Teresina: capital desde 1852, homenagem a Teresa Cristina.',
              'Menor litoral do Nordeste e Delta do Parnaíba.',
              'Serra da Capivara: Patrimônio Mundial da UNESCO.',
              'O litoral tem apenas 66 km, em Luís Correia, Parnaíba, Cajueiro da Praia e Ilha Grande.',
              'A bacia do rio Parnaíba drena quase todo o estado e forma a divisa com o Maranhão.',
              'Teresina, a "Cidade Verde", fica entre os rios Parnaíba e Poti.',
            ],
          },
          {
            titulo: '4. Economia Contemporânea e MATOPIBA',
            conteudo:
              'O Sul do Piauí integra a fronteira agrícola do MATOPIBA (soja, milho, algodão), enquanto o semiárido destaca-se na geração de energia EÓLICA e SOLAR (complexos de Lagoa do Barro, São João do Piauí e Queimada Nova) e na apicultura/cajucultura.',
            pontosChave: [
              'O Piauí tornou-se potência nacional em energias renováveis (solar e eólica).',
            ],
          },
        ],
        tabelaComparativa: {
          titulo: 'Marcos Essenciais do Piauí',
          colunas: ['Marco', 'Data / Local', 'Relevância'],
          linhas: [
            ['Batalha do Jenipapo', '13/03/1823 — Campo Maior', 'Impediu a separação do Norte/Nordeste na Independência'],
            ['Transferência para Teresina', '16/08/1852 — Rio Parnaíba/Poti', 'Planejada por Conselheiro Saraiva (substituiu Oeiras)'],
            ['Serra da Capivara', 'São Raimundo Nonato', 'Patrimônio UNESCO — arqueologia pré-histórica'],
          ],
        },
        mnemonicos: [
          {
            sigla: 'GADO → JENIPAPO → TERESINA (1852)',
            significado: 'Interior p/ litoral (gado) · 1823 (Fidié) · Saraiva (1852)',
            aplicacao: 'Linha do tempo da formação do Piauí.',
          },
        ],
        exemploAplicado: {
          titulo: 'Questão de Geografia do Piauí',
          cenario: 'Um enunciado afirma que Teresina é a capital estadual nordestina fundada diretamente na foz oceânica do Rio Parnaíba.',
          analisePassoAPasso: [
            '1. Na foz oceânica fica o Delta do Parnaíba (Parnaíba / Ilha Grande / Luís Correia).',
            '2. Teresina situa-se no interior (confluência Parnaíba–Poti), sendo a ÚNICA capital nordestina não litorânea.',
          ],
          conclusaoBanca: 'Afirmativa falsa: Teresina fica no interior, longe da foz.',
        },
        pegadinhasComparadas: [
          {
            certo: 'A colonização do Piauí ocorreu do interior para o litoral, impulsionada pela pecuária extensiva.',
            pegadinha: 'Afirmar que o Piauí foi povoado a partir da cana-de-açúcar no litoral.',
          },
          {
            certo: 'A Batalha do Jenipapo (1823) ocorreu em Campo Maior contra tropas portuguesas comandadas pelo Major Fidié.',
            pegadinha: 'Situar a Batalha do Jenipapo durante a Confederação do Equador ou Guerra do Paraguai.',
          },
          {
            certo: 'Teresina (1852) é a única capital da Região Nordeste que não está localizada no litoral.',
            pegadinha: 'Afirmar que Teresina fica no litoral, na foz do rio Parnaíba.',
          },
        ],
        miniQuizFixacao: [
          {
            pergunta: 'Qual município piauiense sediou a Batalha do Jenipapo em 13 de março de 1823?',
            opcoes: ['Oeiras', 'Campo Maior', 'Parnaíba', 'Floriano'],
            corretaIndex: 1,
            explicacao: 'A Batalha do Jenipapo ocorreu às margens do riacho Jenipapo, em Campo Maior/PI.',
          },
          {
            pergunta: 'Qual rio separa naturalmente os estados do Piauí e do Maranhão?',
            opcoes: ['Rio São Francisco', 'Rio Tocantins', 'Rio Parnaíba', 'Rio Jaguaribe'],
            corretaIndex: 2,
            explicacao: 'O Rio Parnaíba forma a fronteira natural entre o Piauí e o Maranhão.',
          },
        ],
        armadilhaBanca: 'Inverter Oeiras/Teresina ou confundir o povoamento pastoril com o ciclo açucareiro.',
        questoesRelacionadasIds: [],
        questoesDisciplinaId: 'geohistoria-militar',
      },
      {
        id: 'historia-geo-ceara',
        titulo: 'História e Geografia do Estado do Ceará',
        subtitulo: 'Abolição em 1884 (Dragão do Mar), Sedição de Juazeiro, Caatinga, Castanhão e Porto do Pecém',
        artigosOuFundamentos: [
          'Abolição precoce da escravatura no Ceará: 25 de março de 1884 (4 anos antes da Lei Áurea!)',
          'Francisco José do Nascimento ("Dragão do Mar") e greve dos jangadeiros (1881)',
          'Sedição de Juazeiro (1914) — Padre Cícero e Floro Bartolomeu na República Velha',
          'Geografia: Bacia do Jaguaribe, Açude Castanhão, Complexo do Pecém e transição energética (hidrogênio verde)',
        ],
        resumoDoutrinario:
          'O Ceará ocupa lugar de destaque na história social brasileira por ter abolido a escravidão em 1884 ("Terra da Luz") e pela projeção política do Cariri (Padre Cícero e Sedição de Juazeiro, 1914). Na Geografia física e econômica, destacam-se o domínio da Caatinga e dos brejos de altitude (serras úmidas: Baturité, Ibiapaba, Araripe), o Açude Castanhão e o polo industrial-portuário do Pecém.',
        secoesDoutrina: [
          {
            titulo: '1. Abolição Precoce (1884) — "Terra da Luz"',
            conteudo:
              'Em 1881, liderados pelo jangadeiro Francisco José do Nascimento (o "Dragão do Mar"), os jangadeiros de Fortaleza recusaram-se a embarcar escravizados para venda no Sudeste ("No porto do Ceará não se embarcam mais escravos"). Em 25 de março de 1884 — quatro anos antes da Lei Áurea — o Ceará extinguiu oficialmente a escravidão em seu território, recebendo de José do Patrocínio o título de "Terra da Luz".',
            pontosChave: [
              'A vila de Redenção (antiga Acarape) foi o primeiro município brasileiro a libertar seus escravos (1883).',
            ],
          },
          {
            titulo: '2. Sedição de Juazeiro (1914) e Campos de Concentração',
            conteudo:
              'Durante a Política das Salvações do presidente Hermes da Fonseca, a deposição do governador Franco Rabelo resultou na Sedição de Juazeiro (1914), articulada por Floro Bartolomeu, com apoio dos seguidores do Padre Cícero e do governo federal. Nas grandes secas (1915 e 1932), o governo estadual criou os "currais do governo" (campos de concentração da seca) para impedir a chegada de retirantes a Fortaleza.',
            pontosChave: [
              'A seca de 1915 é eternizada no romance "O Quinze", de Rachel de Queiroz.',
            ],
          },
          {
            titulo: '3. Relevo, Serras Úmidas e Recursos Hídricos',
            conteudo:
              'O relevo cearense é dominado pela Depressão Sertaneja (semiárido/Caatinga), cercada por chapadas e serras úmidas de clima tropical de altitude (Maciço de Baturité, Serra da Ibiapaba e Chapada do Araripe). A maior bacia interna é a do Rio Jaguaribe, onde se encontra o Açude Castanhão (o maior açude do Ceará, usado para abastecimento, irrigação e controle de cheias).',
            pontosChave: [
              'Eixo Norte da Transposição do São Francisco reforça a segurança hídrica do Jaguaribe/Castanhão.',
              'O Castanhão é o maior reservatório público de usos múltiplos do país e abastece a região metropolitana de Fortaleza por canais de integração.',
              'As chuvas são irregulares e se concentram no primeiro semestre.',
            ],
          },
          {
            titulo: '4. Economia Moderna: Pecém, Turismo e Energias Limpas',
            conteudo:
              'O Complexo Industrial e Portuário do Pecém (São Gonçalo do Amarante) integra porto de águas profundas, siderurgia, termelétricas e a primeira ZPE do país a entrar em operação, consolidando o Ceará como hub estratégico de cabos submarinos de internet, energia eólica offshore e projetos de hidrogênio verde.',
            pontosChave: [
              'Região Metropolitana de Fortaleza concentra grande parte do PIB de serviços e comércio estadual.',
              'ZPE é a Zona de Processamento de Exportação: área industrial com regime tributário, cambial e administrativo próprio, voltada à exportação.',
            ],
          },
        ],
        tabelaComparativa: {
          titulo: 'Ceará: Marcos Históricos e Geográficos',
          colunas: ['Tema', 'Referência Exata', 'Observação de Prova'],
          linhas: [
            ['Abolição no Ceará', '25/03/1884 (Redenção: 1883)', 'Dragão do Mar e jangadeiros (1881)'],
            ['Sedição de Juazeiro', '1914 — Cariri', 'Padre Cícero e Floro Bartolomeu vs Franco Rabelo'],
            ['Maior açude cearense', 'Açude Castanhão (Jaguaribe)', 'Principal reserva hídrica da Região Metropolitana'],
          ],
        },
        mnemonicos: [
          {
            sigla: 'REDENÇÃO (1883) → CEARÁ (1884)',
            significado: 'Primeiro município e primeira província a abolir a escravidão',
            aplicacao: 'Não confunda 1884 (Ceará) com 1888 (Lei Áurea nacional).',
          },
        ],
        exemploAplicado: {
          titulo: 'Obra de Infraestrutura e Serras Úmidas',
          cenario: 'Questão afirma que o Açude Castanhão pertence à bacia do Rio Parnaíba e foi construído apenas após a transposição do São Francisco.',
          analisePassoAPasso: [
            '1. O Castanhão pertence à bacia do Rio Jaguaribe (a maior totalmente cearense), não à bacia do Parnaíba.',
            '2. Foi inaugurado em 2002/2003, muito antes da chegada das águas da transposição do São Francisco.',
          ],
          conclusaoBanca: 'Dois erros objetivos: bacia hidrográfica e cronologia.',
        },
        pegadinhasComparadas: [
          {
            certo: 'O Ceará aboliu a escravidão em 25 de março de 1884, quatro anos antes da Lei Áurea (13 de maio de 1888).',
            pegadinha: 'Dizer que o Ceará foi a última província ou situar o Dragão do Mar no século XX.',
          },
          {
            certo: 'O Açude Castanhão está localizado na bacia do Rio Jaguaribe.',
            pegadinha: 'Vincular o Castanhão à bacia do Rio Parnaíba ou do Rio Capibaribe.',
          },
          {
            certo: 'O Complexo Portuário do Pecém localiza-se em São Gonçalo do Amarante (RMF), voltado à indústria e exportação.',
            pegadinha: 'Localizar o Porto do Pecém no Cariri ou confundi-lo com o antigo Porto do Mucuripe.',
          },
        ],
        miniQuizFixacao: [
          {
            pergunta: 'Qual data marca a abolição da escravidão na Província do Ceará ("Terra da Luz")?',
            opcoes: ['13 de maio de 1888', '25 de março de 1884', '7 de setembro de 1822', '15 de novembro de 1889'],
            corretaIndex: 1,
            explicacao: 'Em 25 de março de 1884, o Ceará extinguiu a escravidão — 4 anos antes da Lei Áurea.',
          },
          {
            pergunta: 'Qual importante reservatório integra a Bacia do Rio Jaguaribe no Ceará?',
            opcoes: ['Sobradinho', 'Castanhão', 'Boa Esperança', 'Tucuruí'],
            corretaIndex: 1,
            explicacao: 'O Açude Castanhão fica no Rio Jaguaribe e abastece Fortaleza e região via Eixão das Águas.',
          },
        ],
        armadilhaBanca: 'Trocar datas da abolição cearense ou errar a bacia hidrográfica do Castanhão.',
        questoesRelacionadasIds: [],
        questoesDisciplinaId: 'geohistoria-militar',
      },
      {
        id: 'historia-brasil-militar-republica',
        titulo: 'História do Brasil Militar, República & Constitucionalismo',
        subtitulo: 'Guerra do Paraguai, República da Espada, Tenentismo, FEB (2ª Guerra) e Constituições',
        artigosOuFundamentos: [
          'Guerra do Paraguai (1864–1870): Tríplice Aliança (Brasil, Argentina, Uruguai) e Duque de Caxias',
          'Proclamação da República (15/11/1889): República da Espada (Deodoro e Floriano Peixoto)',
          'Tenentismo (anos 1920): 18 do Forte (1922), Coluna Prestes e busca pelo voto secreto',
          'FEB (1944–1945): "A cobra vai fumar" — campanha da Itália (Monte Castelo) na 2ª Guerra Mundial',
        ],
        resumoDoutrinario:
          'Vale entender a evolução institucional do Exército Brasileiro e das forças estaduais desde a Independência, passando pela profissionalização na Guerra do Paraguai, o papel político do Tenentismo, a participação da FEB na Segunda Guerra e a transição democrática da Constituição de 1988.',
        secoesDoutrina: [
          {
            titulo: '1. Da Independência à Guerra do Paraguai (1864–1870)',
            conteudo:
              'A Guerra do Paraguai (Tríplice Aliança: Brasil, Argentina e Uruguai contra o Paraguai de Solano López) fortaleceu o Exército Brasileiro como instituição profissional e abolicionista — muitos escravizados lutaram como Voluntários da Pátria. Ao final do conflito, emergiu a "Questão Militar", minando a sustentabilidade política do Segundo Reinado.',
            pontosChave: [
              'Duque de Caxias (Luís Alves de Lima e Silva): patrono do Exército Brasileiro e comandante na fase decisiva da Guerra do Paraguai.',
              'Almirante Tamandaré: patrono da Marinha (Batalha Naval do Riachuelo — Barroso) · Santos Dumont é o patrono da Aeronáutica, e Eduardo Gomes, o da Força Aérea Brasileira.',
              'Questão Militar: choques disciplinares entre oficiais e o Império sobre política e abolição que aceleraram o golpe de 15/11/1889.',
            ],
          },
          {
            titulo: '2. República da Espada (1889–1894) e Tenentismo',
            conteudo:
              'Os dois primeiros presidentes foram militares: Marechal Deodoro da Fonseca (promulgação da Constituição de 1891 — federalismo, laicidade e presidencialismo) e Marechal Floriano Peixoto ("Marechal de Ferro", consolidador da República contra a Revolta da Armada e a Revolução Federalista). Na década de 1920, jovens oficiais (movimento tenentista) rebelaram-se contra a República Oligárquica ("café com leite"), exigindo voto secreto, moralização política e justiça eleitoral (18 do Forte de Copacabana 1922, Revolta de 1924 e Coluna Prestes).',
            pontosChave: [
              'A Revolução de 1930 (Getúlio Vargas) absorveu parte das demandas tenentistas (voto secreto e Justiça Eleitoral) e encerrou a República Velha.',
              'Revolta da Chibata (1910): marinheiros liderados por João Cândido contra castigos corporais na Marinha.',
            ],
          },
          {
            titulo: '3. Segunda Guerra Mundial e a Força Expedicionária Brasileira (FEB)',
            conteudo:
              'Após o torpedeamento de navios mercantes brasileiros na costa atlântica, o Brasil declarou guerra às potências do Eixo (1942) e enviou ~25 mil soldados da FEB à Itália (1944–1945) sob comando do General (depois Marechal) Mascarenhas de Moraes, além do 1º Grupo de Aviação de Caça da FAB ("Senta a Pua!"). Destacaram-se as conquistas de Monte Castelo, Castelnuovo e Montese. O paradoxo de combater o fascismo na Europa enquanto vivia o Estado Novo acelerou a redemocratização em 1945.',
            pontosChave: [
              'A participação na Itália expôs a contradição da ditadura do Estado Novo, levando à queda de Vargas em outubro de 1945.',
              'O lema "A cobra vai fumar" nasceu da ironia popular de que era mais fácil uma cobra fumar do que o Brasil entrar na guerra.',
            ],
          },
          {
            titulo: '4. Linha do Tempo das 7 Constituições Brasileiras',
            conteudo:
              '1824 (Império — Poder Moderador, voto censitário); 1891 (1ª Republicana — federalismo/presidencialismo); 1934 (Vargas — voto feminino e direitos trabalhistas); 1937 (Estado Novo — "Polaca", autoritária); 1946 (Redemocratização); 1967/EC 1-1969 (Regime Militar — Atos Institucionais como o AI-5/1968); 1988 ("Constituição Cidadã" — Estado Democrático de Direito, direitos fundamentais e Art. 144 sobre segurança pública).',
            pontosChave: [
              'Constituições promulgadas (democráticas): 1891, 1934, 1946 e 1988.',
              'Constituições outorgadas (impostas): 1824, 1937 e 1967 (e EC 1/69). A de 1967 foi votada por um Congresso pressionado pelo regime; por isso a maioria a trata como outorgada.',
              'Na Constituição de 1988, as Polícias Militares e os Corpos de Bombeiros Militares são forças auxiliares e reserva do Exército (art. 144, § 6º).',
            ],
          },
        ],
        tabelaComparativa: {
          titulo: 'Constituições do Brasil — Origem e Marca Principal',
          colunas: ['Ano', 'Origem', 'Marca Essencial'],
          linhas: [
            ['1824', 'Outorgada', 'Poder Moderador (D. Pedro I) e voto censitário'],
            ['1891', 'Promulgada', 'República, federalismo e laicidade'],
            ['1934', 'Promulgada', 'Voto feminino, Justiça Eleitoral e direitos sociais'],
            ['1937', 'Outorgada', 'Estado Novo ("Polaca"), centralização total'],
            ['1988', 'Promulgada', 'Constituição Cidadã — garantias amplas e Art. 144'],
          ],
        },
        mnemonicos: [
          {
            sigla: 'OUT = 24 · 37 · 67',
            significado: 'Outorgadas (impostas) — todas as demais (91, 34, 46, 88) foram Promulgadas',
            aplicacao: 'Use para pôr as Constituições em ordem.',
          },
        ],
        exemploAplicado: {
          titulo: 'Impacto Interno da FEB em 1945',
          cenario: 'A questão pergunta qual foi a consequência política interna direta da participação brasileira ao lado dos Aliados na 2ª Guerra Mundial.',
          analisePassoAPasso: [
            '1. O Brasil lutava contra ditaduras nazi-fascistas na Europa enquanto vivia sob a ditadura do Estado Novo (1937–1945).',
            '2. Essa contradição fortaleceu a oposição liberal e militar pela volta das eleições e da Constituição.',
            '3. Resultado: deposição de Vargas em outubro de 1945 e promulgação da Constituição democrática de 1946.',
          ],
          conclusaoBanca: 'A guerra contra o nazifascismo fora do país enfraqueceu a ditadura dentro dele.',
        },
        pegadinhasComparadas: [
          {
            certo: 'A Guerra do Paraguai ocorreu entre 1864 e 1870, envolvendo Brasil, Argentina e Uruguai (Tríplice Aliança) contra o Paraguai.',
            pegadinha: 'Incluir o Chile ou o Peru como integrantes da Tríplice Aliança ou situá-la na República.',
          },
          {
            certo: 'As Constituições brasileiras promulgadas (democráticas) foram 1891, 1934, 1946 e 1988.',
            pegadinha: 'Classificar a Carta de 1937 ("Polaca") ou a de 1824 como promulgadas por assembleia democrática.',
          },
          {
            certo: 'A FEB combateu no teatro europeu (Itália — Monte Castelo), sob comando de Mascarenhas de Moraes.',
            pegadinha: 'Dizer que tropas brasileiras desembarcaram na Normandia (Dia D) ou combateram no Pacífico.',
          },
        ],
        miniQuizFixacao: [
          {
            pergunta: 'Qual Constituição brasileira instituiu pela primeira vez o voto feminino e a Justiça Eleitoral?',
            opcoes: ['1891', '1934', '1937', '1967'],
            corretaIndex: 1,
            explicacao: 'A Constituição promulgada de 1934 incorporou o voto feminino (Código Eleitoral de 1932) e os direitos trabalhistas.',
          },
          {
            pergunta: 'Em qual país europeu a Força Expedicionária Brasileira (FEB) combateu durante a Segunda Guerra Mundial?',
            opcoes: ['França', 'Alemanha Oriental', 'Itália', 'Grécia'],
            corretaIndex: 2,
            explicacao: 'A FEB atuou na Campanha da Itália (1944–1945), destacando-se na tomada de Monte Castelo.',
          },
        ],
        armadilhaBanca: 'Confundir Constituições outorgadas com promulgadas ou situar a FEB na Normandia.',
        questoesRelacionadasIds: [],
        questoesDisciplinaId: 'geohistoria-militar',
      },
    ],
  },

  // =========================================================================
  // 6. APH, COMBATE A INCÊNDIO & DEFESA CIVIL (CBMMA)
  // =========================================================================
  {
    id: 'aph-combate-incendio-cbmma',
    nome: 'Combate a Incêndio, APH & Defesa Civil (CBMMA)',
    sigla: 'CBM-OPER',
    concursosAlvo: ['cbmma-soldado'],
    descricao:
      'Teoria do fogo, classes A/B/C/D/K, agentes extintores, flashover/backdraft, APH (XABCDE/RCP/DEA/Queimaduras), salvamento e Defesa Civil (Lei 12.608/12 e Lei Kiss).',
    topicos: [
      {
        id: 'cbm-teoria-fogo-classes-extintores',
        titulo: 'Teoria do Fogo, Classes de Incêndio (A/B/C/D/K) & Agentes Extintores',
        subtitulo: 'Triângulo e Tetraedro, Métodos de Extinção, Flashover e Backdraft',
        artigosOuFundamentos: [
          'Tetraedro do Fogo: Combustível + Comburente (O₂) + Calor + Reação em Cadeia',
          'Métodos de extinção: Resfriamento (calor), Abafamento (O₂), Isolamento (combustível) e Extinção Química (reação em cadeia)',
          'Classes: A (sólidos comuns) · B (líquidos/gases inflamáveis) · C (elétricos energizados) · D (metais pirofóricos) · K (óleos/gorduras de cozinha)',
          'Fenômenos extremos: Flashover (inflamação generalizada) vs. Backdraft (explosão por entrada súbita de O₂)',
        ],
        resumoDoutrinario:
          'Aprenda a escolher o extintor correto para cada classe (e reconhecer onde a ÁGUA é PROIBIDA — Classes B em jato pleno, C energizado, D e K!), e a diferenciar flashover de backdraft.',
        secoesDoutrina: [
          {
            titulo: '1. Triângulo vs. Tetraedro e os 4 Métodos de Extinção',
            conteudo:
              'O Triângulo clássico reúne combustível, comburente (O₂ acima de ~16% para chama viva) e calor. O Tetraedro acrescenta o 4º lado: reação em cadeia. Cada método retira um lado: Isolamento retira o combustível (fechar registro de gás, aceiro florestal); Resfriamento retira o calor (água); Abafamento reduz o O₂ (espuma, CO₂, tampa na panela); Extinção Química quebra a reação em cadeia (PQS).',
            pontosChave: [
              'Retirar a reação em cadeia caracteriza especificamente a extinção química (não abafamento!).',
            ],
          },
          {
            titulo: '2. As 5 Classes de Incêndio e Agentes Recomendados',
            conteudo:
              'Classe A: sólidos fibrosos que queimam em superfície e profundidade e deixam cinzas (papel, madeira, tecido) → melhor agente: ÁGUA (resfriamento). Classe B: líquidos e gases inflamáveis que queimam só na superfície sem deixar resíduos (gasolina, álcool, GLP) → ESPUMA/PQS/CO₂ (NÃO use jato pleno de água!). Classe C: equipamentos elétricos energizados → CO₂ ou PQS (NÃO use água ou espuma!). Classe D: metais combustíveis pirofóricos (magnésio, sódio, titânio, potássio) → Pó Especial Classe D (NUNCA água!). Classe K: óleos e gorduras animais/vegetais em cozinhas comerciais → agente químico úmido alcalino (saponificação).',
            pontosChave: [
              'Se desligar a energia elétrica, o equipamento Classe C passa a comportar-se como Classe A/B.',
              'Em Classe K (fritadeira), jogar água causa projeção violenta de óleo fervente!',
            ],
          },
          {
            titulo: '3. Flashover vs. Backdraft (Fenômenos Fatais em Confinamento)',
            conteudo:
              'Flashover (inflamação generalizada): em ambiente ventilado com acúmulo extremo de calor irradiado, todos os materiais combustíveis atingem sua temperatura de ignição quase simultaneamente. Backdraft (explosão por retrofluxo): em ambiente FECHADO, pobre em O₂, mas repleto de fumaça superaquecida e gases inflamáveis não queimados; quando alguém abre uma porta/janela de repente, o O₂ entra e provoca explosão violenta! Sinais de backdraft: fumaça amarelo-escura pulsante saindo por frestas, janelas enegrecidas e quentes.',
            pontosChave: [
              'Flashover = ambiente ventilado/superaquecido · Backdraft = ambiente confinado/falta de O₂ + abertura súbita.',
            ],
          },
          {
            titulo: '4. Fases do Incêndio em Compartimento',
            conteudo:
              'Evolução típica: (1) Fase Inicial / Ignição → (2) Desenvolvimento / Crescimento → (3) Incêndio Totalmente Desenvolvido (pós-flashover) → (4) Decaimento / Extinção (por consumo do combustível ou falta de oxigênio).',
            pontosChave: [
              'Na fase inicial ainda há boa visibilidade e temperaturas menores junto ao piso.',
            ],
          },
        ],
        tabelaComparativa: {
          titulo: 'Classes de Incêndio × Extintores Corretos (Guia CBMMA)',
          colunas: ['Classe', 'Material', 'Agente Ideal', 'PROIBIDO!'],
          linhas: [
            ['A', 'Madeira, papel, tecido (deixa cinza)', 'Água pressurizada', '—'],
            ['B', 'Gasolina, óleo, álcool, GLP', 'Espuma, PQS ou CO₂', 'Jato pleno de água'],
            ['C', 'Quadros e equipamentos energizados', 'CO₂ ou PQS', 'Água / Espuma'],
            ['D', 'Magnésio, sódio, titânio, potássio', 'Pó químico especial D', 'Água / CO₂ / PQS comum'],
            ['K', 'Óleos/gorduras de cozinha comercial', 'Agente úmido (Classe K)', 'Água (explosão de vapor!)'],
          ],
        },
        mnemonicos: [
          {
            sigla: 'A-B-C-D-K',
            significado: 'A(Sólido/Água) · B(Líquido/Espuma) · C(Corrente/CO₂) · D(Metal/Pó D) · K(Kitchen/Óleo)',
            aplicacao: 'Use nas questões de agente extintor.',
          },
        ],
        exemploAplicado: {
          titulo: 'Identificação de Backdraft na Entrada Tática',
          cenario:
            'A guarnição chega a uma loja trancada: vidros escurecidos e muito quentes, ausência de chamas visíveis e fumaça densa amarelada "respirando" pelas frestas da porta.',
          analisePassoAPasso: [
            '1. Sinais clássicos de ambiente confinado rico em gases inflamáveis e pobre em oxigênio.',
            '2. Risco iminente de BACKDRAFT (não de flashover comum!).',
            '3. Conduta: NÃO arrombar a porta frontalmente! Realizar ventilação vertical controlada ou resfriamento prévio da camada gasosa.',
          ],
          conclusaoBanca: 'A questão pode induzir o candidato a marcar "arrombar rapidamente" ou "flashover".',
        },
        pegadinhasComparadas: [
          {
            certo: 'Backdraft ocorre em ambiente confinado pobre em oxigênio quando há entrada súbita de ar fresco.',
            pegadinha: 'Confundir backdraft com flashover (que ocorre por acúmulo extremo de calor em ambiente com O₂ disponível).',
          },
          {
            certo: 'Extintores de água ou espuma são proibidos em incêndios Classe C (energizados) pelo risco de choque elétrico.',
            pegadinha: 'Recomendar extintor de espuma mecânica para apagar fogo em transformador energizado.',
          },
          {
            certo: 'Classe K refere-se a óleos e gorduras de cozinha, combatida por agente químico úmido (saponificação).',
            pegadinha: 'Classificar incêndio em fritadeira industrial apenas como Classe B comum e recomendar jato de água.',
          },
          {
            certo: 'O extintor de Pó Químico Seco (PQS) atua principalmente por extinção química (quebra da reação em cadeia).',
            pegadinha: 'Dizer que o método principal da água é a reação em cadeia química (água atua por resfriamento!).',
          },
        ],
        miniQuizFixacao: [
          {
            pergunta: 'Qual extintor deve ser utilizado para combater incêndio em painel elétrico energizado (Classe C)?',
            opcoes: ['Água pressurizada', 'Espuma mecânica', 'CO₂ (gás carbônico) ou PQS', 'Jato de neblina contínuo sem desenergização'],
            corretaIndex: 2,
            explicacao: 'CO₂ e PQS não conduzem corrente elétrica, evitando eletrocussão e dano secundário grave.',
          },
          {
            pergunta: 'Qual método de extinção consiste em retirar o combustível do alcance do fogo (ex.: fazer aceiros em incêndio florestal)?',
            opcoes: ['Resfriamento', 'Abafamento', 'Isolamento', 'Saponificação'],
            corretaIndex: 2,
            explicacao: 'Retirar o combustível da área de propagação denomina-se isolamento.',
          },
        ],
        armadilhaBanca: 'Trocar flashover por backdraft ou indicar água/espuma para equipamentos energizados (Classe C).',
        questoesRelacionadasIds: [],
        questoesDisciplinaId: 'aph-incendio',
      },
      {
        id: 'cbm-aph-xabcde-rcp-queimaduras',
        titulo: 'Atendimento Pré-Hospitalar (APH): XABCDE, RCP/DEA & Queimaduras',
        subtitulo: 'Controle de Hemorragia, BLS (30:2 · 100–120/min), OVACE e Regra dos Nove',
        artigosOuFundamentos: [
          'Protocolo PHTLS (XABCDE): X = Hemorragia exsanguinante · A = Via aérea/cervical · B = Boa respiração · C = Circulação · D = Neurológico · E = Exposição/hipotermia',
          'RCP adulto (AHA/BLS): 100 a 120 compressões/min, profundidade 5 a 6 cm, relação 30:2 (1 ou 2 socorristas!)',
          'Queimaduras: 1º grau (epiderme/eritema), 2º grau (derme/bolhas-flictenas), 3º grau (necrose indolor)',
          'Regra dos Nove (adulto): cabeça 9%, cada braço 9%, tronco anterior 18%, tronco posterior 18%, cada perna 18%, períneo 1%',
        ],
        resumoDoutrinario:
          'O protocolo atualizado do trauma (PHTLS 9ª/10ª ed.) colocou o "X" (controle imediato de hemorragias externas graves com torniquete ou curativo compressivo) ANTES da via aérea ("A")! No suporte básico de vida (RCP), as diretrizes da American Heart Association cobram números exatos (100–120/min, 5–6 cm, retorno total do tórax e uso precoce do DEA).',
        secoesDoutrina: [
          {
            titulo: '1. Protocolo XABCDE no Trauma',
            conteudo:
              'Antes mesmo de tocar na vítima, avalie a CENA (segurança do socorrista!). Em seguida: X (hemorragia maciça/exsanguinante → torniquete proximal ou preenchimento hemostático); A (via aérea pérvia + controle cervical); B (respiração/ventilação); C (circulação, pulso, perfusão capilar); D (estado neurológico — Escala de Coma de Glasgow); E (exposição rápida + prevenção de hipotermia).',
            pontosChave: [
              'Na suspeita de trauma cervical, abra a via aérea por Jaw-Thrust (tração da mandíbula), sem hiperestender o pescoço.',
              'Torniquete tático aplicado 5–7 cm acima da ferida (nunca sobre articulação!) com registro obrigatório do horário exato da aplicação.',
            ],
          },
          {
            titulo: '2. RCP Adulto, Pediátrico e DEA',
            conteudo:
              'Em adulto sem resposta e sem respiração normal/pulso (checar por no máximo 10 segundos!): inicie compressões fortes e rápidas (100–120/min, 5–6 cm de profundidade, permitindo retorno total do tórax e minimizando interrupções abaixo de 10 segundos). Relação adulto: 30 compressões para 2 ventilações (1 ou 2 socorristas). Em crianças/lactentes com 2 socorristas, cai para 15:2! Use o DEA assim que disponível (enxugar tórax molhado, raspar pelos excessivos e afastar todos durante a análise e o choque).',
            pontosChave: [
              'Choque do DEA indicado apenas em Fibrilação Ventricular (FV) e Taquicardia Ventricular sem pulso (TVSP)!',
              'Assistolia e AESP NÃO são ritmos chocáveis — mantenha RCP de alta qualidade e acione o suporte avançado (SAV)!',
            ],
          },
          {
            titulo: '3. Queimaduras e Regra dos Nove',
            conteudo:
              '1º grau: apenas epiderme (vermelhidão/eritema e dor, sem bolha). 2º grau: atinge derme (BOLHAS/flictenas, dor intensa, aspecto úmido). 3º grau: atinge todas as camadas até tecido subcutâneo/músculo/osso (aspecto seco/carbonizado/esbranquiçado, frequentemente indolor no centro por destruição das terminações nervosas). Conduta pré-hospitalar: resfriar com água corrente limpa em temperatura ambiente por 10–15 min e cobrir com curativo estéril não aderente — NUNCA estourar bolhas nem aplicar gelo direto, café, pasta de dente ou manteiga!',
            pontosChave: [
              'Regra dos Nove no adulto soma 100%: 9 (cabeça) + 18 (2 braços) + 36 (tronco frente/costas) + 36 (2 pernas) + 1 (períneo).',
              'Queimaduras circulares no tórax ou face/pescoço exigem vigilância máxima de via aérea por risco de edema de glote.',
            ],
          },
          {
            titulo: '4. Engasgo (OVACE: obstrução das vias aéreas por corpo estranho) e Estado de Choque',
            conteudo:
              'Engasgo grave em adulto ou criança consciente: a diretriz da AHA de 2025 manda alternar ciclos de 5 golpes nas costas e 5 compressões abdominais (Heimlich) até o objeto sair. Até então, a regra era só a manobra de Heimlich, e é ela que aparece nas provas mais antigas. No fim da gestação, ou quando não dá para envolver o abdome: compressões TORÁCICAS no lugar das abdominais. Em lactentes (< 1 ano): 5 pancadas interescapulares + 5 compressões torácicas (nunca Heimlich abdominal!). Se a vítima ficar inconsciente, deite-a e inicie RCP imediatamente. Quanto ao choque (hipoperfusão tecidual), os principais tipos são: hipovolêmico (hemorragia/queimadura), cardiogênico, obstrutivo (pneumotórax hipertensivo/tamponamento) e distributivo (anafilático, séptico e neurogênico).',
            pontosChave: [
              'No engasgo leve (vítima tosse e fala), apenas incentive a tosse — não dê tapas nas costas!',
              'No choque neurogênico há hipotensão com bradicardia (pele quente/seca), diferente do hipovolêmico (taquicardia e pele fria/pegajosa).',
            ],
          },
        ],
        tabelaComparativa: {
          titulo: 'RCP por Faixa Etária (AHA / BLS)',
          colunas: ['Parâmetro', 'Adulto', 'Criança (1 ano – puberdade)', 'Lactente (< 1 ano)'],
          linhas: [
            ['Frequência', '100–120/min', '100–120/min', '100–120/min'],
            ['Profundidade', '5 a 6 cm', '~5 cm (1/3 do tórax)', '~4 cm (1/3 do tórax)'],
            ['Relação (1 socorrista)', '30:2', '30:2', '30:2'],
            ['Relação (2 socorristas)', '30:2', '15:2', '15:2'],
          ],
        },
        mnemonicos: [
          {
            sigla: 'X antes do A (PHTLS)',
            significado: 'eXsanguinação primeiro! Um sangramento arterial mata antes da falta de ar.',
            aplicacao: 'Prioridade máxima em ocorrências com ferimentos graves.',
          },
        ],
        exemploAplicado: {
          titulo: 'Cálculo da Superfície Corporal Queimada (Regra dos Nove)',
          cenario: 'Um trabalhador adulto sofre queimaduras de 2º grau em todo o membro superior direito e em toda a face anterior do tronco. Qual a SCQ estimada?',
          analisePassoAPasso: [
            '1. Membro superior direito completo = 9%.',
            '2. Face anterior (frente) do tronco = 18%.',
            '3. Soma = 9% + 18% = 27% de superfície corporal queimada (grande queimado!).',
          ],
          conclusaoBanca: 'Confira cada passo na ordem do protocolo.',
        },
        pegadinhasComparadas: [
          {
            certo: 'No protocolo PHTLS atualizado (XABCDE), a letra "X" (hemorragia exsanguinante) precede a via aérea ("A").',
            pegadinha: 'Dizer que se deve primeiro ventilar o paciente antes de conter um sangramento arterial jorrante.',
          },
          {
            certo: 'Na RCP de adulto, a relação compressão:ventilação é 30:2 tanto com 1 quanto com 2 socorristas.',
            pegadinha: 'Aplicar 15:2 para adulto com dois socorristas (15:2 vale apenas para criança/lactente com 2 socorristas!).',
          },
          {
            certo: 'Queimadura de 2º grau caracteriza-se pela presença de bolhas (flictenas) e intensa dor; nunca se devem estourar as bolhas.',
            pegadinha: 'Atribuir bolhas ao 1º grau ou recomendar perfurar bolhas e passar pomadas caseiras no APH.',
          },
          {
            certo: 'Em lactentes (< 1 ano) engasgados, realizam-se 5 tapas nas costas + 5 compressões torácicas.',
            pegadinha: 'Recomendar compressões abdominais de Heimlich em bebês menores de 1 ano.',
          },
        ],
        miniQuizFixacao: [
          {
            pergunta: 'Qual é a frequência correta de compressões torácicas por minuto na RCP de adulto segundo a AHA?',
            opcoes: ['60 a 80/min', '80 a 100/min', '100 a 120/min', '130 a 160/min'],
            corretaIndex: 2,
            explicacao: 'A faixa oficial AHA/BLS é de 100 a 120 compressões por minuto, com profundidade de 5 a 6 cm.',
          },
          {
            pergunta: 'Quais ritmos cardíacos são CHOCÁVEIS pelo Desfibrilador Externo Automático (DEA)?',
            opcoes: ['Assistolia e AESP', 'Fibrilação Ventricular (FV) e Taquicardia Ventricular sem pulso (TVSP)', 'Apenas assistolia', 'Qualquer bradicardia sinusal'],
            corretaIndex: 1,
            explicacao: 'Somente FV e TVSP recebem choque do DEA; assistolia e AESP são tratadas com RCP e drogas no suporte avançado.',
          },
        ],
        armadilhaBanca: 'Trocar 30:2 por 15:2 em adultos ou esquecer que bolha = 2º grau.',
        questoesRelacionadasIds: [],
        questoesDisciplinaId: 'aph-incendio',
      },
      {
        id: 'cbm-salvamento-defesa-civil-12608',
        titulo: 'Salvamento, Proteção e Defesa Civil (Lei nº 12.608/12) & Lei Kiss (13.425/17)',
        subtitulo: 'SINPDEC, 5 Ações de Defesa Civil, Prevenção em Edificações e Salvamento Aquático/Altura',
        artigosOuFundamentos: [
          'Lei Federal nº 12.608/2012: Política Nacional de Proteção e Defesa Civil (PNPDEC) e SINPDEC',
          '5 ações integradas: Prevenção, Mitigação, Preparação, Resposta e Recuperação',
          'Lei Federal nº 13.425/2017 ("Lei Kiss"): diretrizes de prevenção e combate a incêndio em estabelecimentos de reunião de público',
          'Salvamento aquático: graus de afogamento (Szpilman 1 a 6) e princípio da segurança da equipe',
        ],
        resumoDoutrinario:
          'A Constituição Federal (art. 144, § 5º) confere aos Corpos de Bombeiros Militares a execução de atividades de DEFESA CIVIL além das atribuições definidas em lei. Este tópico cobre a espinha dorsal legal (Lei 12.608/12 e Lei Kiss 13.425/17) somada aos princípios operacionais de salvamento aquático e em altura.',
        secoesDoutrina: [
          {
            titulo: 'Política Nacional de Proteção e Defesa Civil',
            conteudo: 'A Lei 12.608/2012 instituiu a Política Nacional de Proteção e Defesa Civil (PNPDEC) e o Sistema Nacional de Proteção e Defesa Civil (SINPDEC), que integra União, Estados, Distrito Federal e Municípios. A política abrange cinco ações integradas: prevenção, mitigação, preparação, resposta e recuperação. É dever de todos os entes adotar medidas para reduzir o risco de desastre, e a incerteza quanto ao risco não impede a adoção de medidas preventivas. Aos municípios cabe, entre outras tarefas, identificar e mapear as áreas de risco, fiscalizá-las, vedar novas ocupações nelas e manter a população informada.',
            pontosChave: [
              'Cinco ações: prevenção, mitigação, preparação, resposta e recuperação.',
              'A incerteza sobre o risco não impede a prevenção.',
              'Município mapeia e fiscaliza as áreas de risco.',
              'Prevenção evita que o risco se instale. Mitigação reduz o impacto do desastre já previsível.',
              'O Município também elabora o plano de contingência.',
            ],
          },
          {
            titulo: '2. Lei nº 13.425/2017 ("Lei Kiss")',
            conteudo:
              'Editada após a tragédia da Boate Kiss (Santa Maria/RS, 2013), estabelece diretrizes gerais de prevenção e combate a incêndio e desastres em estabelecimentos, edificações e áreas de reunião de público. Integra a fiscalização dos CBMs e das Prefeituras, e o alvará municipal deve observar as exigências do laudo dos bombeiros e vale só enquanto esse laudo valer (art. 4º, V e § 2º).',
            pontosChave: [
              'O alvará e a capacidade máxima de pessoas ficam divulgados na entrada (art. 11, parágrafo único).',
              'Município e Bombeiros fazem vistorias periódicas. Quem constatar alto risco interdita na hora, e a defesa vem depois (art. 5º, § 4º).',
              'Cabe ao Corpo de Bombeiros Militar planejar, analisar, avaliar, vistoriar, aprovar e fiscalizar as medidas de prevenção e combate a incêndio (art. 3º).',
            ],
          },
          {
            titulo: '3. Princípios de Salvamento Aquático (Szpilman)',
            conteudo:
              'Ordem de segurança do socorrista: "Alcance, Arremesse, Reme e só depois Vá (nade)". Na classificação de Szpilman para afogamento: Grau 1 (tosse, espuma ausente), Grau 2 (pouca espuma na boca/nariz), Grau 3 (muita espuma, pulso radial palpável), Grau 4 (muita espuma, SEM pulso radial), Grau 5 (parada respiratória isolada), Grau 6 (parada cardiorrespiratória — PCR!).',
            pontosChave: [
              'Vítima consciente em pânico representa risco extremo ao socorrista — aproxime-se sempre oferecendo flutuador primeiro.',
            ],
          },
          {
            titulo: '4. Salvamento em Altura (Conceitos Fundamentais)',
            conteudo:
              'Utiliza cabos (cordas semiestáticas para resgate e dinâmicas para escalada), cadeirinhas, mosquetões com trava, freio oito e sistema de redundância (ponto de ancoragem duplo/equalizado). O nó "oito duplo" é referência para encordamento por manter alta resistência residual da corda.',
            pontosChave: [
              'Regra de ouro em altura: toda operação crítica exige sistema principal + linha de segurança (backup) independente.',
            ],
          },
        ],
        tabelaComparativa: {
          titulo: 'As 5 Fases da Defesa Civil (Lei nº 12.608/2012)',
          colunas: ['Fase', 'Momento', 'Exemplo Prático'],
          linhas: [
            ['Prevenção', 'Antes (evita o desastre)', 'Proibir construções em encostas de risco'],
            ['Mitigação', 'Antes (reduz o impacto)', 'Muro de contenção e drenagem urbana'],
            ['Preparação', 'Antes (treina equipes)', 'Simulados de evacuação e alertas SMS'],
            ['Resposta', 'Durante o evento', 'Resgate, abrigo, alimentação e atendimento médico'],
            ['Recuperação', 'Depois do evento', 'Reconstrução de pontes, casas e assistência social'],
          ],
        },
        mnemonicos: [
          {
            sigla: 'P-M-P-R-R (Defesa Civil)',
            significado: 'Prevenção · Mitigação · Preparação · Resposta · Recuperação',
            aplicacao: 'Decorar a sequência exata exigida pelo art. 3º da Lei 12.608/2012.',
          },
        ],
        exemploAplicado: {
          titulo: 'Princípio da Precaução na Lei nº 12.608/2012',
          cenario: 'Um prefeito adia a evacuação de uma encosta instável alegando que ainda não há laudo científico 100% conclusivo sobre o dia exato do deslizamento.',
          analisePassoAPasso: [
            '1. O art. 2º, § 2º da Lei nº 12.608/2012 consagra expressamente que a incerteza quanto ao risco de desastre NÃO constituirá óbice para adoção das medidas preventivas.',
            '2. A omissão viola a política nacional de proteção e defesa civil e pode gerar responsabilização.',
          ],
          conclusaoBanca: 'Pegadinha de concurso de Bombeiros e Defesa Civil.',
        },
        pegadinhasComparadas: [
          {
            certo: 'A incerteza quanto ao risco de desastre NÃO impede a adoção de medidas preventivas (Lei 12.608/12, art. 2º, § 2º).',
            pegadinha: 'Afirmar que medidas preventivas só podem ser adotadas após laudo pericial definitivo com 100% de certeza.',
          },
          {
            certo: 'A Lei nº 13.425/2017 ("Lei Kiss") aplica-se à prevenção e combate a incêndio em estabelecimentos de reunião de público.',
            pegadinha: 'Restringir a Lei Kiss apenas a boates noturnas acima de 5.000 pessoas.',
          },
          {
            certo: 'No salvamento em altura para resgate e rapel tático utilizam-se cordas semiestáticas com ancoragem redundante.',
            pegadinha: 'Recomendar uso de ancoragem única sem linha de segurança (backup) em operações de salvamento.',
          },
        ],
        miniQuizFixacao: [
          {
            pergunta: 'Qual é a sequência correta das 5 ações abrangidas pela Política Nacional de Proteção e Defesa Civil (Lei nº 12.608/2012)?',
            opcoes: [
              'Prevenção, Mitigação, Preparação, Resposta e Recuperação',
              'Investigação, Punição, Prisão, Reabilitação e Retenção',
              'Planejamento, Fiscalização, Autuação, Embargo e Demolição',
              'Alerta, Resgate, Perícia, Ressarcimento e Arquivamento',
            ],
            corretaIndex: 0,
            explicacao: 'Art. 3º da Lei nº 12.608/2012: Prevenção, Mitigação, Preparação, Resposta e Recuperação.',
          },
          {
            pergunta: 'Na classificação de afogamento de Szpilman, qual grau corresponde à vítima em Parada Cardiorrespiratória (PCR)?',
            opcoes: ['Grau 2', 'Grau 4', 'Grau 5', 'Grau 6'],
            corretaIndex: 3,
            explicacao: 'Grau 5 é parada respiratória isolada; Grau 6 é parada cardiorrespiratória (PCR).',
          },
        ],
        armadilhaBanca: 'Trocar o princípio da precaução ou confundir Grau 5 (parada respiratória) com Grau 6 (PCR).',
        questoesRelacionadasIds: [],
        questoesDisciplinaId: 'aph-incendio',
      },
    ],
  },
];
