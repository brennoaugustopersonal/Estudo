import type {
  SecaoDoutrinaria,
  ExemploAplicadoBanca,
  MiniQuestaoFixacao,
} from './teoriaCompleta';

export interface ConteudoAprofundadoTopico {
  secoesDoutrina: SecaoDoutrinaria[];
  exemploAplicado: ExemploAplicadoBanca;
  jurisprudenciaVinculada: string[];
  miniQuizFixacao: MiniQuestaoFixacao[];
  mnemonicos?: {
    sigla: string;
    significado: string;
    aplicacao: string;
  }[];
  dicasProva?: string[];
  pegadinhasComparadas?: {
    certo: string;
    pegadinha: string;
  }[];
  leiSecaDiplomaId?: string;
  leiSecaBusca?: string;
}

export const TEORIA_APROFUNDAMENTO_JURIDICO: Record<string, ConteudoAprofundadoTopico> = {
  'art-5-garantias-fundamentais': {
    leiSecaDiplomaId: 'cf88-seguranca',
    leiSecaBusca: 'Art. 5º',
    secoesDoutrina: [
      {
        titulo: '1. Inviolabilidade Domiciliar (Art. 5º, XI CF/88) e o Conceito Constitucional de "Casa"',
        conteudo:
          'A Constituição protege a casa como asilo inviolável do indivíduo. O Supremo Tribunal Federal adota conceito amplo de "casa": abrange não apenas a residência familiar permanente, mas também quarto de hotel ocupado, escritório profissional, consultório médico, trailer habitado e compartimento privado não aberto ao público. Por outro lado, NÃO se enquadram no conceito de domicílio a boleia de caminhão (salvo se usada como moradia), estabelecimentos comerciais abertos ao público em horário de funcionamento ou terrenos baldios sem edificação.',
        pontosChave: [
          'Com consentimento do morador: ingresso lícito a qualquer hora (STJ exige prova idônea de que o consentimento foi livre, documentado por escrito ou áudio/vídeo).',
          'Sem consentimento e a QUALQUER HORA (dia ou noite): apenas em caso de flagrante delito, desastre ou para prestar socorro.',
          'Sem consentimento por DETERMINAÇÃO JUDICIAL: estritamente DURANTE O DIA (Lei 13.869/19, Art. 22 §1º III pune cumprimento entre 21h e 5h).',
        ],
      },
      {
        titulo: '2. Crimes Permanentes, Fundadas Razões (Tema 280 STF) e Denúncia Anônima',
        conteudo:
          'Em crimes permanentes (como tráfico ilícito de drogas na modalidade "ter em depósito" ou posse ilegal de arma de fogo), o estado de flagrância se prolonga no tempo. Contudo, o STF no Tema 280 (RE 603.616) fixou tese vinculante decisiva: a entrada forçada em domicílio sem mandado judicial só é lícita quando amparada em FUNDADAS RAZÕES prévias, devidamente justificadas a posteriori, que indiquem que dentro da casa ocorre situação de flagrante delito. Denúncia anônima isolada ou mero tirocínio policial subjetivo ("atitude suspeita", fuga ao ver a viatura) NÃO autorizam o ingresso forçado sem mandado — sob pena de nulidade de todas as provas colhidas (ilícitas por derivação).',
        pontosChave: [
          'Denúncia anônima + campana/diligências prévias que confirmem movimentação atípica = legítima a entrada.',
          'Consentimento obtido após arrombamento ou sob coação armada = inválido (ônus da prova é do Estado, segundo o STJ).',
        ],
      },
      {
        titulo: '3. Sigilo das Comunicações, Dados Telefônicos e Remédios Constitucionais',
        conteudo:
          'O Art. 5º, XII protege o sigilo da correspondência, das comunicações telegráficas, de dados e das comunicações telefônicas. Atenção à diferença cobrada pelo CEBRASPE: a interceptação telefônica (captação da conversa em tempo real) exige reserva absoluta de jurisdição, devendo ser autorizada por juiz competente exclusivamente para investigação criminal ou instrução processual penal (jamais para fins cíveis ou administrativos, embora a prova validamente colhida no crime possa ser compartilhada como prova emprestada em PAD — Súmula 591 STJ). Já o acesso aos registros de ligações passadas (quebra de sigilo de dados) pode ser determinado por CPI federal/estadual, mas o acesso ao conteúdo de WhatsApp/mensagens armazenadas no celular apreendido exige autorização judicial (ou senha fornecida voluntariamente).',
        pontosChave: [
          'Habeas Corpus (Art. 5º, LXVIII): tutela liberdade de locomoção; gratuito e dispensa advogado.',
          'Mandado de Segurança (LXIX): tutela direito líquido e certo não amparado por HC ou HD; prazo decadencial de 120 dias.',
          'Habeas Data (LXXII): assegura conhecimento/retificação de informações pessoais em bancos de dados públicos (exige prévia recusa administrativa — Súmula 2 STJ).',
        ],
      },
    ],
    exemploAplicado: {
      titulo: 'Estudo de Caso Policial — Ingresso Domiciliar e Busca em Celular',
      cenario:
        'Durante patrulhamento noturno às 23h, policiais recebem denúncia anônima via 190 informando que em determinada residência funciona ponto de tráfico. Sem realizar vigilância prévia, entram imediatamente na residência arrombando o portão, encontram 200g de cocaína e examinam o WhatsApp do morador sem ordem judicial.',
      analisePassoAPasso: [
        '1º Passo — Verificar existência de mandado: não havia mandado judicial (e às 23h sequer poderia ser cumprido por força da CF e da Lei 13.869/19).',
        '2º Passo — Verificar fundadas razões (Tema 280 STF): denúncia anônima isolada, sem diligências prévias que indicassem venda ou flagrância visível, não configura fundada razão.',
        '3º Passo — Verificar dados do celular: o acesso ao conteúdo de conversas do celular sem ordem judicial também viola o sigilo telemático e a privacidade.',
      ],
      conclusaoBanca:
        'A busca domiciliar e as provas dela derivadas (incluindo a droga apreendida no interior da casa e as mensagens) são ILÍCITAS e devem ser desentranhadas do processo penal.',
    },
    jurisprudenciaVinculada: [
      'STF Tema 280 (RE 603.616): Entrada em domicílio sem mandado em crime permanente exige fundadas razões prévias justificadas posteriormente.',
      'STJ (AgRg no HC): Ônus de comprovar o livre consentimento do morador recai sobre os agentes estatais (exige registro escrito ou audiovisual).',
      'STF Súmula Vinculante 11: Uso de algemas só é lícito em casos de resistência, fundado receio de fuga ou perigo à integridade física, justificado por escrito.',
      'STJ Súmula 591: É permitida a prova emprestada no processo administrativo disciplinar, devidamente autorizada pelo juízo criminal, respeitado o contraditório.',
    ],
    miniQuizFixacao: [
      {
        pergunta:
          'De posse de mandado judicial de busca e apreensão domiciliar, o investigador pode cumprir a diligência às 22h se o morador recusar a entrada?',
        opcoes: [
          'Sim, pois o mandado judicial supera a limitação de horário.',
          'Não, porque o cumprimento de mandado judicial sem consentimento só é autorizado durante o dia.',
          'Sim, desde que acompanhado por duas testemunhas.',
        ],
        corretaIndex: 1,
        explicacao:
          'Pelo Art. 5º, XI da CF/88, por determinação judicial o ingresso só pode ocorrer DURANTE O DIA. A Lei 13.869/19 tipifica como crime cumprir mandado entre 21h e 5h.',
      },
      {
        pergunta:
          'Segundo o STF (Tema 280), uma denúncia anônima isolada autoriza a polícia a ingressar à força em uma residência durante a madrugada sob justificativa de crime permanente?',
        opcoes: [
          'Sim, pois o tráfico de drogas é crime permanente.',
          'Não, sendo indispensáveis fundadas razões prévias corroboradas por diligências.',
          'Sim, se houver apreensão posterior de entorpecentes.',
        ],
        corretaIndex: 1,
        explicacao:
          'Denúncia anônima desacompanhada de elementos concretos prévios não legitima ingresso forçado, e o achado fortuito posterior não convalida a ilegalidade inicial.',
      },
    ],
  },

  'art-144-seguranca-publica': {
    leiSecaDiplomaId: 'cf88-seguranca',
    leiSecaBusca: 'Art. 144',
    secoesDoutrina: [
      {
        titulo: '1. Arquitetura Constitucional da Segurança Pública (Art. 144, caput e incisos)',
        conteudo:
          'A segurança pública é dever do Estado, direito e responsabilidade de todos, exercida em regime de cooperação federativa para a preservação da ordem pública e da incolumidade das pessoas e do patrimônio. O rol constitucional dos órgãos policiais do Art. 144 foi considerado TAXATIVO pelo STF no julgamento de medidas que tentavam criar polícias estaduais paralelas. Depois das Emendas nº 104/2019 e nº 142/2026, integram o rol: I – Polícia Federal; II – Polícia Rodoviária Federal; III – revogado (era a Polícia Ferroviária Federal); IV – Polícias Civis; V – Polícias Militares e Corpos de Bombeiros Militares; VI – Polícias Penais federal, estaduais e distrital; VII – Polícias Municipais. Provas regidas por editais publicados antes de dezembro de 2026 cobram o rol anterior, com a Ferroviária Federal e sem as polícias municipais.',
        pontosChave: [
          'União mantém e organiza: PF, PRF, Polícia Penal Federal e, ainda, a PM/PC/CBM do Distrito Federal (Súmula Vinculante 39 / Art. 21 XIV CF).',
          'Estados e DF organizam: Polícias Civis, Polícias Militares, Corpos de Bombeiros Militares e Polícias Penais estaduais.',
          'Municípios podem constituir guarda municipal (§ 8º) ou polícia municipal (§ 8º-A): é faculdade, e não podem conviver dois órgãos municipais com atribuições sobrepostas.',
        ],
      },
      {
        titulo: '2. Repartição de Competências: Polícia Judiciária vs Polícia Ostensiva vs Polícia Penal',
        conteudo:
          'É fundamental distinguir as funções de polícia administrativa/ostensiva (preventiva, atua antes ou durante o delito para evitar ou conter a quebra da ordem) das funções de polícia judiciária (repressiva/investigativa, atua após o crime apurando materialidade e autoria para subsidiar o Ministério Público). À Polícia Federal cabe apurar infrações penais contra a ordem política e social ou em detrimento de bens, serviços e interesses da União, além de exercer com EXCLUSIVIDADE as funções de polícia judiciária da União (e polícia marítima, aeroportuária e de fronteiras). A EC nº 142/2026 deixou expresso que essa apuração alcança o meio ambiente e as infrações de repercussão interestadual ou internacional, como as de organizações criminosas e milícias privadas, sem prejuízo das polícias estaduais e do Ministério Público. Às Polícias Civis, dirigidas por delegados de carreira, incumbem as funções de polícia judiciária e a apuração de infrações penais, exceto as militares (Art. 144, §4º). Às Polícias Militares cabem a polícia ostensiva e a preservação da ordem pública (§5º). Às Polícias Penais, órgãos de natureza civil, cabem a custódia, a ordem e disciplina e a segurança dos estabelecimentos penais (§5º-A).',
        pontosChave: [
          'PRF (§2º, redação da EC 142/2026): policiamento ostensivo das rodovias, ferrovias e hidrovias federais — NÃO exerce função de polícia judiciária!',
          'PM, CBM, polícias civis, polícias penais e órgãos do socioeducativo subordinam-se aos Governadores (§6º).',
          'Crimes militares estaduais são investigados pela própria polícia judiciária militar (IPM), nunca pela Polícia Civil.',
        ],
      },
      {
        titulo: '3. Guardas e Polícias Municipais: § 8º, § 8º-A e a Evolução no STF (ADPF 995 e RE 608.588)',
        conteudo:
          'Embora não constem nos incisos do Art. 144, as Guardas Municipais estão previstas no § 8º como órgãos que os municípios podem constituir para a proteção de seus bens, serviços e instalações. Em evoluções recentes de enorme cobrança em provas: (1) No Tema 472 (RE 658.570), o STF declarou constitucional a atribuição às Guardas Municipais de fiscalizar o trânsito e aplicar multas; (2) Na ADPF 995 (2023), o STF reconheceu que as Guardas Municipais são órgãos de segurança pública integrantes do SUSP (Lei nº 13.675/2018); (3) No RE 608.588 (2025 — Tema 656), o STF assentou a constitucionalidade de leis municipais que atribuem às Guardas Municipais ações de policiamento ostensivo e comunitário, cooperando com os demais órgãos de segurança pública, sem invadir atribuições investigativas de polícia judiciária. A EC nº 142/2026 foi além e criou a figura da polícia municipal (inciso VII e § 8º-A): órgão de natureza civil, organizado em carreira, para policiamento ostensivo e comunitário. Para criá-la, o Município precisa de receita própria compatível, formação nos parâmetros nacionais, cumprimento integral da lei das guardas (se já tiver guarda) e acreditação periódica pelo conselho estadual de segurança pública e defesa social. Guardas e polícias municipais respondem ao controle externo do Ministério Público (§ 8º-B).',
        pontosChave: [
          'Guarda Municipal pode efetuar prisão em flagrante (qualquer do povo — Art. 301 CPP) e realizar abordagem preventiva em espaços públicos municipais com fundada suspeita.',
          'Guarda Municipal e polícia municipal NÃO possuem função de polícia judiciária (não instauram inquérito policial nem presidem investigação criminal).',
          'A EC 142/2026 não transformou as guardas existentes em polícias: a mudança depende de o Município cumprir os requisitos do § 8º-A.',
        ],
      },
    ],
    exemploAplicado: {
      titulo: 'Caso Prático de Competência — Polícia Civil vs Polícia Federal vs PRF',
      cenario:
        'Durante fiscalização em rodovia federal (BR-010 em Imperatriz/MA), agentes da PRF interceptam veículo transportando 50 kg de maconha vinda do Paraguai e moeda nacional falsa.',
      analisePassoAPasso: [
        '1º — A PRF possui atribuição constitucional para o policiamento ostensivo das rodovias federais (§2º), realizando a abordagem e prisão em flagrante.',
        '2º — Tráfico transnacional de drogas e crime de moeda falsa atraem a competência da Justiça Federal (Art. 109 CF) e atribuição investigativa exclusiva da Polícia Federal (§1º, IV).',
        '3º — A ocorrência e o preso devem ser apresentados à Delegacia da Polícia Federal (e não à Polícia Civil estadual, salvo ausência de unidade federal próxima em casos excepcionais previstos em lei).',
      ],
      conclusaoBanca:
        'A PRF exerce polícia ostensiva viária federal; a apuração investigativa (polícia judiciária da União) compete com exclusividade à Polícia Federal.',
    },
    jurisprudenciaVinculada: [
      'STF ADPF 995 (2023): Guardas Municipais integram o Sistema Único de Segurança Pública (SUSP) como órgãos de segurança pública.',
      'STF Tema 656 / RE 608.588 (2025): É constitucional a atuação das Guardas Municipais em ações de segurança urbana e policiamento comunitário, vedada atividade de polícia judiciária.',
      'STF Tema 472 (RE 658.570): É constitucional a atribuição às guardas municipais do exercício de poder de polícia de trânsito, inclusive imposição de sanções administrativas.',
      'STF ADI 2.827: O rol dos órgãos policiais do Art. 144 da CF é taxativo para os Estados: não podem criar nova polícia por conta própria. Na ADI 6621, o STF admitiu que o órgão de perícia oficial tenha estrutura própria, fora da Polícia Civil, sem com isso virar uma nova polícia do art. 144.',
    ],
    miniQuizFixacao: [
      {
        pergunta:
          'Qual órgão constitucional tem competência para exercer, com exclusividade, as funções de polícia judiciária da União?',
        opcoes: [
          'Polícia Rodoviária Federal.',
          'Polícia Federal.',
          'Polícia Civil do Distrito Federal.',
        ],
        corretaIndex: 1,
        explicacao:
          'Nos termos do Art. 144, § 1º, IV da CF/88, cabe à Polícia Federal exercer, com exclusividade, as funções de polícia judiciária da União.',
      },
      {
        pergunta:
          'Segundo a Emenda Constitucional nº 104/2019 e a jurisprudência atual do STF, qual afirmação está CORRETA?',
        opcoes: [
          'As Polícias Penais passaram a integrar expressamente o Art. 144 da Constituição Federal.',
          'As Guardas Municipais possuem competência para instaurar Inquérito Policial de crimes ocorridos em praças públicas.',
          'A Polícia Civil apura infrações penais comuns e crimes propriamente militares.',
        ],
        corretaIndex: 0,
        explicacao:
          'A EC 104/2019 inseriu o inciso VI no Art. 144 criando as Polícias Penais. Guardas Municipais não exercem polícia judiciária, e crimes militares são excluídos da atribuição da Polícia Civil.',
      },
      {
        pergunta:
          'Sobre as polícias municipais, previstas no art. 144 depois da Emenda Constitucional nº 142/2026, assinale a correta.',
        opcoes: [
          'Todo Município com guarda municipal passou automaticamente a ter polícia municipal.',
          'São de criação facultativa, têm natureza civil e dependem de acreditação periódica pelo conselho estadual de segurança pública e defesa social.',
          'Podem instaurar inquérito policial nos crimes contra bens do Município.',
          'Podem coexistir com a guarda municipal nas mesmas atribuições, desde que haja lei local.',
        ],
        corretaIndex: 1,
        explicacao:
          'O § 8º-A diz que os Municípios "poderão constituir" polícias municipais, de natureza civil, para policiamento ostensivo e comunitário, com acreditação periódica pelo conselho estadual. O inciso III do parágrafo veda a coexistência de órgãos municipais com atribuições sobrepostas, e a polícia judiciária continua com a PF e as polícias civis.',
      },
    ],
  },

  'principios-atos-administrativos': {
    leiSecaDiplomaId: 'cf88-seguranca',
    leiSecaBusca: 'Art. 37',
    secoesDoutrina: [
      {
        titulo: '1. Regime Jurídico Administrativo e Princípios do Art. 37 (LIMPE) + Implícitos',
        conteudo:
          'O regime jurídico administrativo repousa em duas pedras de toque: a supremacia do interesse público sobre o privado (que fundamenta as prerrogativas estatais, como poder de polícia e autoexecutoriedade) e a indisponibilidade do interesse público (que impõe limitações e deveres ao administrador, como concurso público e licitação). O Art. 37, caput da CF/88 lista os cinco princípios expressos (LIMPE): Legalidade (o administrador só faz o que a lei autoriza/determina, diferentemente do particular que faz tudo o que a lei não proíbe), Impessoalidade (vedação a favorecimentos, promoção pessoal Art. 37 §1º e teoria da imputação volitiva/órgão), Moralidade (probidade, boa-fé objetiva; Súmula Vinculante 13 contra o nepotismo), Publicidade (regra geral é a transparência; sigilo apenas quando imprescindível à segurança da sociedade/Estado ou intimidade) e Eficiência (incluída pela EC 19/98).',
        pontosChave: [
          'Autotutela (Súmula 473 STF): poder-dever de anular atos ilegais e revogar atos inconvenientes sem necessidade de provocação judicial.',
          'Razoabilidade e Proporcionalidade: adequação, necessidade e proporcionalidade em sentido estrito — proíbem excessos na sanção disciplinar ou no poder de polícia.',
          'Segurança Jurídica / Proteção à Confiança: prazo decadencial de 5 anos para a Administração anular atos favoráveis ao administrado de boa-fé (Art. 54 Lei 9.784/99).',
        ],
      },
      {
        titulo: '2. Elementos (CO-FI-FO-MO-OB), Atributos (PATI) e Poder de Polícia (DAC)',
        conteudo:
          'Todo ato administrativo é composto por 5 requisitos de validade: Competência (sempre vinculada; admite delegação e avocação com restrições do Art. 13 Lei 9.784/99), Finalidade (sempre o interesse público; desvio gera ilegalidade), Forma (em regra escrita), Motivo (pressupostos de fato e de direito — Teoria dos Motivos Determinantes vincula a validade do ato aos motivos declarados, ainda que discricionário!) e Objeto (conteúdo jurídico imediato). Seus atributos são PATI: Presunção de legitimidade/veracidade (relativa / juris tantum — inverte o ônus da prova), Autoexecutoriedade (presente quando prevista em lei ou em situação de urgência, dispensa ordem judicial prévia), Tipicidade (ato deve corresponder a figuras previamente definidas em lei) e Imperatividade (poder de impor obrigações unilateralmente — ausente em atos enunciativos como certidões/atestados e negociais como licenças).',
        pontosChave: [
          'Não podem ser delegados (CE-NO-RA): atos de competência exclusiva, edição de atos normativos e decisão de recursos administrativos.',
          'Poder de Polícia (Art. 78 CTN): atributos DAC (Discricionariedade, Autoexecutoriedade e Coercibilidade). Atos normativos e punitivos; multa de trânsito tem exigibilidade, mas NÃO tem autoexecutoriedade para cobrança direta sem execução fiscal (Súmula 127 STJ veda condicionar licenciamento ao pagamento sem notificação).',
        ],
      },
      {
        titulo: '3. Extinção dos Atos Administrativos: Anulação, Revogação, Cassação, Caducidade e Convalidação',
        conteudo:
          'A extinção do ato administrativo varia conforme a causa: (1) ANULAÇÃO (Invalidação): recai sobre ato ILEGAL, pode ser feita pela própria Administração (autotutela) ou pelo Poder Judiciário (provocado), e produz efeitos retroativos EX TUNC; (2) REVOGAÇÃO: recai sobre ato VÁLIDO e DISCRICIONÁRIO que se tornou inconveniente ou inoportuno (mérito administrativo), é exclusiva da própria Administração Pública (Judiciário JAMAIS revoga ato administrativo alheio, apenas seus próprios atos administrativos internos), e produz efeitos prospectivos EX NUNC, respeitando direitos adquiridos; (3) CASSAÇÃO: extinção porque o beneficiário descumpriu condições para manutenção do ato (ex.: cassação de porte/alvará por desvio); (4) CADUCIDADE: superveniência de nova lei incompatível; (5) CONVALIDAÇÃO: saneamento de vícios sanáveis de Competência (desde que não exclusiva) ou Forma (desde que não essencial à validade) — mnemônico FO-CO!',
        pontosChave: [
          'Atos que NÃO podem ser revogados: atos vinculados, atos consumados/exauridos, atos que geraram direito adquirido, meros atos administrativos (certidão) e atos complexos após aperfeiçoamento por um só órgão.',
          'Súmula 473 STF: "A administração pode anular seus próprios atos, quando eivados de vícios que os tornam ilegais, porque deles não se originam direitos; ou revogá-los, por motivo de conveniência ou oportunidade, respeitados os direitos adquiridos, e ressalvada, em todos os casos, a apreciação judicial."',
        ],
      },
    ],
    exemploAplicado: {
      titulo: 'Caso Prático — Teoria dos Motivos Determinantes e Revogação vs Anulação',
      cenario:
        'Um Diretor de órgão de trânsito exonera um servidor comissionado declarando por escrito que a exoneração decorre da "extinção da unidade setorial de fiscalização". Dias depois, nomeia novo ocupante para a mesma unidade, que continuou existindo normalmente.',
      analisePassoAPasso: [
        '1º — Regra geral: a exoneração ad nutum de cargo em comissão dispensa motivação.',
        '2º — Teoria dos Motivos Determinantes: uma vez que a autoridade optou por declarar um motivo fático expresso ("extinção da unidade"), a validade do ato fica vinculada à veracidade desse motivo.',
        '3º — Como o motivo declarado era falso, o ato é ILEGAL por vício no motivo, devendo ser ANULADO com efeitos EX TUNC (inclusive pelo Judiciário), e não meramente revogado.',
      ],
      conclusaoBanca:
        'Ato viciado pela falsidade do motivo determinante deve ser ANULADO (ex tunc), com controle possível tanto pela Administração quanto pelo Judiciário.',
    },
    jurisprudenciaVinculada: [
      'STF Súmula 473: Autotutela administrativa para anular atos ilegais (ex tunc) e revogar atos inconvenientes (ex nunc).',
      'STF Súmula Vinculante 13: Proibição de nepotismo na Administração Direta e Indireta até o 3º grau (não se aplica, em regra, a cargos políticos como Ministro/Secretário, salvo fraude).',
      'STF Tema 532 (RE 633.782): É constitucional a delegação do poder de polícia, por meio de lei, a pessoas jurídicas de direito privado integrantes da Administração Indireta de capital social majoritariamente público que prestem exclusivamente serviço público em regime não concorrencial (exceto fase de legislação/ordem, admitindo consentimento, fiscalização e sanção).',
    ],
    miniQuizFixacao: [
      {
        pergunta:
          'Se a Administração constatar vício de legalidade na competência NÃO exclusiva de um ato administrativo sem prejuízo ao interesse público ou terceiros, qual instituto deve ser aplicado?',
        opcoes: [
          'Revogação, com efeitos ex nunc.',
          'Convalidação (saneamento), visto tratar-se de vício sanável (FO-CO).',
          'Caducidade compulsória.',
        ],
        corretaIndex: 1,
        explicacao:
          'Vícios relativos à competência (não exclusiva) e à forma (não essencial) admitem convalidação pela Administração (Art. 55 da Lei 9.784/99).',
      },
      {
        pergunta:
          'Sobre o controle dos atos administrativos pelo Poder Judiciário no exercício de sua função jurisdicional típica, assinale a correta:',
        opcoes: [
          'O Judiciário pode revogar ato discricionário inconveniente da Prefeitura.',
          'O Judiciário pode anular ato administrativo ilegal, mas não pode revogá-lo por juízo de mérito.',
          'Atos vinculados são imunes ao controle judicial.',
        ],
        corretaIndex: 1,
        explicacao:
          'A revogação por mérito (conveniência e oportunidade) é privativa da Administração Pública que editou o ato.',
      },
    ],
  },

  'teoria-do-crime-tripartite': {
    leiSecaDiplomaId: 'codigo-penal',
    leiSecaBusca: 'Art. 23',
    secoesDoutrina: [
      {
        titulo: '1. Conceito Analítico Tripartite e Substratos do Crime',
        conteudo:
          'Pela teoria tripartite dominante no Brasil, crime é fato TÍPICO, ILÍCITO (antijurídico) e CULPÁVEL. Essa ordem é lógica e eliminatória: só se analisa a ilicitude se houver fato típico, e só se analisa a culpabilidade se o fato for típico e ilícito. Ausente qualquer elemento do fato típico (como o dolo/culpa, o nexo causal ou a tipicidade material pelo Princípio da Insignificância), o fato já é atípico. Presente uma excludente de ilicitude do Art. 23 do CP, o fato continua sendo típico, mas deixa de ser crime por ausência de ilicitude. Presente uma dirimente da culpabilidade (ex.: inimputabilidade por doença mental — Art. 26 CP), há injusto penal (fato típico e ilícito), mas o agente é absolvido impropriamente com medida de segurança.',
        pontosChave: [
          'Fato Típico = Conduta (humana, voluntária, dolosa ou culposa) + Resultado + Nexo Causal (Teoria da Equivalência dos Antecedentes - conditio sine qua non) + Tipicidade (formal + material).',
          'Princípio da Insignificância (STF): exige 4 vetores cumulativos (MARI: Mínima ofensividade, Ausência de periculosidade social, Reduzido grau de reprovabilidade, Inexpressividade da lesão).',
        ],
      },
      {
        titulo: '2. Nexo Causal, Concausas (Art. 13, § 1º CP) e Crimes Omissivos',
        conteudo:
          'O Código Penal adota a teoria da equivalência dos antecedentes causais (Art. 13, caput): considera-se causa a ação ou omissão sem a qual o resultado não teria ocorrido (método de eliminação hipotética de Thyrén). Contudo, para evitar regresso ao infinito, exige-se o dolo ou a culpa no agente. Nas concausas, atenção absoluta à regra de ouro: a causa superveniente RELATIVAMENTE independente que, por si só, produziu o resultado (não estando na linha normal de desdobramento físico da conduta anterior, ex.: ambulância que capota levando a vítima ferida à morte por traumatismo craniano) EXCLUI a imputação do resultado morte ao autor inicial, respondendo ele apenas pelos atos já praticados (lesão corporal ou tentativa)! Já nos crimes omissivos impróprios (comissivos por omissão — Art. 13, §2º), o agente garante (por lei, assunção voluntária ou ingerência anterior) responde pelo resultado se podia e devia agir para evitá-lo.',
        pontosChave: [
          'Concausa preexistente ou concomitante relativamente independente (ex.: vítima hemofílica morre de pequeno corte): NÃO rompe o nexo; autor responde pelo resultado.',
          'Policial que presencia agressão e tinha dever legal de agir responde pelo resultado em omissão imprópria se dolosamente se omitir.',
        ],
      },
      {
        titulo: '3. Excludentes de Ilicitude (Art. 23–25 CP) e Elementos da Culpabilidade',
        conteudo:
          'São causas legais de exclusão da ilicitude: (1) Estado de Necessidade (Art. 24): perigo atual (não iminente!), não provocado voluntariamente pelo agente, inevitável de outro modo, sacrifício de bem razoável; (2) Legítima Defesa (Art. 25): agressão injusta, atual ou iminente, a direito próprio ou alheio, com uso moderado dos meios necessários — inclusive o parágrafo único adicionado pelo Pacote Anticrime protege o agente de segurança pública que repele agressão ou risco de agressão a vítima mantida refém; (3) Estrito Cumprimento de Dever Legal: obrigação imposta por lei; (4) Exercício Regular de Direito. Já a Culpabilidade compõe-se de: Imputabilidade (18 anos + sanidade mental), Potencial Consciência da Ilicitude (afastada pelo erro de proibição inevitável) e Exigibilidade de Conduta Diversa (afastada por coação moral irresistível ou obediência hierárquica a ordem NÃO manifestamente ilegal).',
        pontosChave: [
          'Excesso punível (Art. 23, parágrafo único): agente responde dolosa ou culposamente pelos excessos cometidos após cessar a necessidade da repulsa.',
          'Descriminante putativa (Art. 20 §1º): se recair sobre situação de fato (ex.: pensa que vítima saca arma mas era celular), segue regime do erro de tipo permissivo (se inevitável isenta de pena; se evitável pune por culpa se houver previsão legal).',
        ],
      },
    ],
    exemploAplicado: {
      titulo: 'Estudo de Caso CEBRASPE — Concausa Superveniente e Excesso na Legítima Defesa',
      cenario:
        'A atira contra B com animus necandi, acertando-lhe o ombro. B é socorrido por ambulância que, no trajeto ao hospital, sofre abalroamento frontal causado por caminhão desgovernado, falecendo B instantaneamente por traumatismo craniano decorrente exclusivamente do acidente viário.',
      analisePassoAPasso: [
        '1º — Identificar o tipo de concausa: a colisão do caminhão é causa superveniente (ocorre após o disparo) relativamente independente (só estava na ambulância por causa do tiro).',
        '2º — Aplicar o Art. 13, §1º do CP: o capotamento/abalroamento por terceiro desgovernado NÃO está na linha normal de desdobramento da lesão no ombro, tendo produzido "por si só" o resultado morte.',
        '3º — Imputação correta: exclui-se a responsabilidade pelo homicídio consumado, respondendo A apenas pelos atos anteriormente praticados com seu dolo inicial = tentativa de homicídio.',
      ],
      conclusaoBanca:
        'A NÃO responde por homicídio consumado, mas sim por tentativa de homicídio (Art. 13, § 1º do CP).',
    },
    jurisprudenciaVinculada: [
      'STF / STJ Insignificância: Inaplicável como regra a crimes praticados com violência/grave ameaça, tráfico de drogas, contra a Administração Pública (Súmula 599 STJ) e violência contra a mulher (Súmula 589 STJ).',
      'STJ Súmula 599: O princípio da insignificância é inaplicável aos crimes contra a administração pública (ressalvado o descaminho até R$ 20.000,00 pela jurisprudência tributária).',
      'STF: É inconstitucional a tese da "legítima defesa da honra" em crimes de feminicídio/violência doméstica (ADPF 779).',
    ],
    miniQuizFixacao: [
      {
        pergunta:
          'Durante uma discussão, João desfere golpe de faca no braço de Pedro (hemofílico, condição desconhecida por João), levando Pedro à morte por hemorragia. João responderá por:',
        opcoes: [
          'Lesão corporal seguida de morte necessariamente, rompido o nexo.',
          'Homicídio (se havia dolo de matar) ou lesão seguida de morte (se dolo de lesionar), pois a concausa preexistente NÃO rompe o nexo causal.',
          'Fato atípico por imprevisibilidade absoluta.',
        ],
        corretaIndex: 1,
        explicacao:
          'A hemofilia é concausa preexistente relativamente independente: ela não exclui o nexo de causalidade (só a superveniente que por si só produz o resultado rompe o nexo pelo Art. 13 §1º CP).',
      },
      {
        pergunta:
          'Policial que recebe ordem manifestamente ilegal de seu superior para torturar um custodiado e a executa:',
        opcoes: [
          'Fica isento de pena por obediência hierárquica.',
          'Responde pelo crime junto com o superior, pois a obediência hierárquica só exime de culpabilidade quando a ordem NÃO é manifestamente ilegal.',
          'Atua em estrito cumprimento de dever legal.',
        ],
        corretaIndex: 1,
        explicacao:
          'Pelo Art. 22 do CP, se a ordem é manifestamente ilegal, respondem pelo crime tanto o autor da ordem quanto o subordinado executor.',
      },
    ],
  },

  'inquerito-policial-caracteristicas': {
    leiSecaDiplomaId: 'codigo-processo-penal',
    leiSecaBusca: 'Art. 10',
    secoesDoutrina: [
      {
        titulo: '1. Natureza Jurídica, Características (SEIDO) e Valor Probatório do Inquérito Policial',
        conteudo:
          'O Inquérito Policial (IP) é procedimento administrativo pré-processual, presidido exclusivamente pelo Delegado de Polícia de carreira (Lei 12.830/13), com objetivo de colher elementos de informação quanto à autoria e materialidade da infração penal. Suas características essenciais são resumidas no mnemônico SEIDO: Sigiloso (para o público em geral, visando elucidação; mas não oponível ao juiz, MP ou advogado quanto aos elementos já documentados — SV 14 STF), Escrito (peças reduzidas a termo — Art. 9º CPP), Inquisitivo (não há contraditório e ampla defesa plenos, nem nulidades processuais que contaminem a ação penal futura), Dispensável (se o MP já dispuser de elementos suficientes por CPI ou peças de informação, oferece denúncia sem IP — Art. 39 §5º), Oficial (órgão estatal), Oficioso (instaura-se de ofício em crimes de ação penal pública incondicionada) e Indisponível (Art. 17 CPP: instaurado, o Delegado jamais pode arquivá-lo).',
        pontosChave: [
          'Art. 155 CPP: O juiz não pode fundamentar sua condenação EXCLUSIVAMENTE nos elementos informativos colhidos na investigação, ressalvadas as provas cautelares, não repetíveis e antecipadas.',
          'Súmula Vinculante 14 STF: O defensor tem direito amplo de acesso aos elementos de prova já documentados no IP que digam respeito ao direito de defesa — salvo diligências ainda em andamento/sigilosas (ex.: escuta em curso).',
        ],
      },
      {
        titulo: '2. Formas de Instauração, Notitia Criminis e Prazos Legais Comparados',
        conteudo:
          'Nos crimes de ação penal pública incondicionada, o IP inicia-se de ofício (cognição imediata), por requisição do juiz ou do Ministério Público (cognição mediata) ou por requerimento do ofendido (ou qualquer do povo — delatio criminis). Na ação penal pública condicionada exige representação do ofendido; na ação privada exige requerimento do titular. Atenção extrema às tabelas de prazos de conclusão do IP: na regra geral do CPP (Art. 10), é de 10 dias (indiciado preso — prorrogável uma única vez por até 15 dias pelo juiz de garantias nos termos da Lei 13.964/19) e de 30 dias (indiciado solto — prorrogável). Na Justiça Federal (Lei 5.010/66): 15 dias (+15) se preso, e 30 dias se solto. Na Lei de Drogas (11.343/06, Art. 51): 30 dias preso e 90 dias solto (ambos duplicáveis até 60d/180d). No Inquérito Policial Militar (CPPM): 20 dias preso e 40 dias (+20) solto.',
        pontosChave: [
          'Denúncia anônima (delatio criminis inqualificada): NÃO permite a instauração imediata e direta de IP sem antes realizar diligências preliminares de verificação da procedência das informações (VPI — Art. 5º §3º CPP e STF).',
          'Do despacho que indefere requerimento de instauração do IP pela vítima cabe recurso administrativo ao Chefe de Polícia (Art. 5º, §2º CPP).',
        ],
      },
      {
        titulo: '3. Novo Procedimento de Arquivamento (Art. 28 CPP — Pacote Anticrime e ADI 6298)',
        conteudo:
          'O Art. 28 do CPP foi profundamente alterado pela Lei 13.964/19 e interpretado pelo STF nas ADIs 6298/6299/6300/6305 (2023). Pela redação atual e interpretação conforme do STF: ordenado o arquivamento do IP pelo Ministério Público, o órgão ministerial comunica a vítima, o investigado e a autoridade policial, e submete os autos à revisão pela instância competente do próprio Ministério Público (em 30 dias para a vítima requerer revisão, além da submissão ao juiz competente que verifica legalidade/ausência de flagrante ilegalidade conforme fixado pelo STF nas ADIs). Importante: o Delegado continua terminantemente PROIBIDO de arquivar IP (Art. 17 CPP), e o desarquivamento pelo MP só ocorre mediante notícia de NOVAS PROVAS (Art. 18 CPP e Súmula 524 STF), salvo se o arquivamento anterior se deu por atipicidade ou extinção da punibilidade (faz coisa julgada material!).',
        pontosChave: [
          'Arquivamento por falta de base probatória (insuficiência de provas): faz coisa julgada formal — permite desarquivamento se surgirem novas provas (Súmula 524 STF).',
          'Arquivamento por atipicidade do fato ou extinção da punibilidade: faz coisa julgada material — IMPOSSÍVEL desarquivar!',
        ],
      },
    ],
    exemploAplicado: {
      titulo: 'Caso Prático — Denúncia Anônima, SV 14 e Arquivamento',
      cenario:
        'A Delegacia recebe carta anônima acusando servidor de peculato. O Delegado instaura imediatamente o Inquérito Policial sem diligência preliminar, nega vista dos autos já juntados ao advogado constituído e, ao final, por considerar o fato atípico, determina o arquivamento de ofício na própria delegacia.',
      analisePassoAPasso: [
        '1º Erro — Instauração imediata apenas com denúncia anônima: viola jurisprudência do STF/STJ que exige Verificação de Procedência das Informações (VPI) antes da portaria inaugural.',
        '2º Erro — Negar acesso do advogado às peças já documentadas nos autos: viola frontalmente a Súmula Vinculante 14 do STF.',
        '3º Erro — Arquivamento pelo Delegado: viola o Art. 17 do CPP (indisponibilidade do IP).',
      ],
      conclusaoBanca:
        'Todas as três condutas narradas são ilegais segundo o CPP e a jurisprudência consolidada do STF.',
    },
    jurisprudenciaVinculada: [
      'STF Súmula Vinculante 14: É direito do defensor ter acesso amplo aos elementos de prova já documentados em procedimento investigatório.',
      'STF Súmula 524: Arquivado o inquérito policial, por despacho do juiz (ou promoção ministerial conforme nova sistemática), a requerimento do promotor, não pode a ação penal ser iniciada, sem novas provas.',
      'STF ADIs 6298/6299/6300/6305: Juiz das Garantias obrigatório no prazo fixado e controle de arquivamento do Art. 28 submetido à instância revisional ministerial e comunicação judicial.',
    ],
    miniQuizFixacao: [
      {
        pergunta:
          'Qual é o prazo regra para conclusão do Inquérito Policial na Lei de Drogas (Lei 11.343/06) quando o indiciado está preso vs solto?',
        opcoes: [
          '10 dias preso e 30 dias solto.',
          '30 dias preso e 90 dias solto (ambos duplicáveis justificadamente).',
          '20 dias preso e 40 dias solto.',
        ],
        corretaIndex: 1,
        explicacao:
          '10d/30d é a regra do CPP comum; 20d/40d é do IPM militar; na Lei de Drogas (Art. 51) os prazos são de 30 dias preso e 90 dias solto, duplicáveis pelo juiz.',
      },
      {
        pergunta:
          'Se um inquérito policial for arquivado por manifesta ATIPICIDADE da conduta e depois surgirem novos documentos sobre o mesmo episódio, é possível reabrir a persecução penal?',
        opcoes: [
          'Sim, por aplicação automática da Súmula 524 do STF.',
          'Não, pois o arquivamento por atipicidade faz coisa julgada material.',
          'Sim, mediante simples decisão do Delegado de Polícia.',
        ],
        corretaIndex: 1,
        explicacao:
          'Somente o arquivamento por falta de lastro probatório (insuficiência de provas) permite desarquivamento com novas provas. Atipicidade e extinção da punibilidade produzem coisa julgada material.',
      },
    ],
  },

  'crimes-contra-administracao-publica': {
    leiSecaDiplomaId: 'codigo-penal',
    leiSecaBusca: 'Art. 312',
    secoesDoutrina: [
      {
        titulo: '1. Conceito Penal de Funcionário Público (Art. 327 CP) e Espécies de Peculato (Art. 312)',
        conteudo:
          'Para fins penais (Art. 327), considera-se funcionário público quem, embora transitoriamente ou sem remuneração, exerce cargo, emprego ou função pública (incluindo jurados, mesários, estagiários de órgãos públicos e empregados de empresas públicas/sociedades de economia mista). O §2º prevê aumento de pena da TERÇA PARTE quando os crimes funcionais forem praticados por ocupantes de cargos em comissão ou de função de direção/assessoramento. No Peculato (Art. 312), temos 5 modalidades cobradas: (1) Peculato-apropriação (tem a posse lícita prévia e se assenhora do bem); (2) Peculato-desvio (dá destino diverso em proveito próprio ou alheio); (3) Peculato-furto / impróprio (Art. 312 §1º: NÃO tem a posse, mas subtrai ou concorre para subtração valendo-se das facilidades do cargo); (4) Peculato culposo (Art. 312 §2º: por negligência/imprudência facilita que outrem cometa crime doloso — se reparar o dano ANTES da sentença irrecorrível, EXTINGUE a punibilidade; se DEPOIS, reduz a pena pela metade!); (5) Peculato mediante erro de outrem / estelionato funcional (Art. 313).',
        pontosChave: [
          'Peculato de uso de bem fungível (ex.: dinheiro público): é crime consumado; de bem infungível com devolução imediata íntegra sem dano significativo pode ensejar atipicidade segundo o STJ (salvo uso reiterado de viatura/combustível público).',
          'Reparação do dano no peculato DOLOSO não extingue a punibilidade — atua apenas como arrependimento posterior (Art. 16 CP) se feita até o recebimento da denúncia!',
        ],
      },
      {
        titulo: '2. Concussão (Art. 316) vs Corrupção Passiva (Art. 317) vs Corrupção Ativa (Art. 333)',
        conteudo:
          'O divisor clássico das carreiras policiais está nos verbos nucleares: na CONCUSSÃO (Art. 316), o agente EXIGE vantagem indevida (há imposição, constrangimento, medo da represália estatal — crime FORMAL, consuma-se com a mera exigência, ainda que a vantagem não seja paga!). Na CORRUPÇÃO PASSIVA (Art. 317), o agente SOLICITA, RECEBE ou ACEITA PROMESSA de vantagem indevida em razão da função — também crime FORMAL nos verbos "solicitar" e "aceitar promessa". Atenção à Corrupção Passiva Privilegiada (Art. 317 §2º): agente cede a pedido ou influência de outrem (não há vantagem financeira, apenas favorecimento por pedido — pena de detenção de 3m a 1a!). Já na Prevaricação (Art. 319), o funcionário retarda, deixa de praticar ou pratica ato contra lei para satisfazer INTERESSE OU SENTIMENTO PESSOAL (não há pedido externo de ninguém, ao contrário da privilegiada!).',
        pontosChave: [
          'Particular que paga diante de EXIGÊNCIA do servidor (Concussão): NÃO comete Corrupção Ativa (é vítima da extorsão funcional)!',
          'Corrupção Ativa (Art. 333) tem verbos OFERECER ou PROMETER (não existe o verbo "dar" na corrupção ativa se não houver oferta prévia — embora quem entrega atendendo solicitação cometa fato atípico se não ofereceu antes!).',
        ],
      },
      {
        titulo: '3. Peculato Digital (313-A/B), Advocacia Administrativa, Resistência e Desacato',
        conteudo:
          'Nos crimes funcionais eletrônicos, o Art. 313-A (inserção de dados falsos em sistema de informações) visa vantagem indevida para si/outrem ou causar dano (reclusão 2 a 12 anos), enquanto o Art. 313-B pune modificação/alteração não autorizada de sistemas sem autorização da autoridade competente. Entre os crimes praticados por particular contra a Administração: Resistência (Art. 329 — opor-se à execução de ato LEGAL mediante VIOLÊNCIA ou AMEAÇA; se o ato for ilegal, o fato é atípico!); Desobediência (Art. 330 — descumprir ordem legal SEM violência/ameaça — atenção: se houver sanção civil/administrativa específica sem ressalva de cumulação penal, como recusar bafômetro ou sair sem multa, em regra não há desobediência); Desacato (Art. 331 — ofender servidor no exercício da função ou em razão dela; STJ manteve a constitucionalidade e compatibilidade convencional do desacato).',
        pontosChave: [
          'Preso que foge sem usar violência ou ameaça contra agentes NÃO comete crime de resistência nem de evasão punível (Art. 352 só pune se houver violência contra pessoa).',
        ],
      },
    ],
    exemploAplicado: {
      titulo: 'Estudo de Caso — O Policial Negligente, o Guarda Corrupto e o Amigo Beneficiado',
      cenario:
        'Durante uma blitz, (1) o agente esquece a chave na ignição da viatura, permitindo que um terceiro a furte, reparando integralmente o prejuízo antes da sentença de 1º grau; (2) outro agente aborda infrator e EXIGE R$ 500 para não apreender o veículo.',
      analisePassoAPasso: [
        'Conduta 1: Peculato culposo (Art. 312 §2º). Como houve reparação integral do dano antes da sentença irrecorrível, incide o §3º primeira parte: EXTINÇÃO DA PUNIBILIDADE.',
        'Conduta 2: O verbo é EXIGIR vantagem indevida em razão da função pública = CONCUSSÃO (Art. 316 CP), e o motorista que paga coagido não comete corrupção ativa.',
      ],
      conclusaoBanca:
        'No primeiro caso há extinção da punibilidade; no segundo, crime formal de concussão (Art. 316 CP).',
    },
    jurisprudenciaVinculada: [
      'STJ Súmula 599: Inaplicável o princípio da insignificância aos crimes contra a Administração Pública.',
      'STJ (HC 379.269, 3ª Seção, 2017) e STF (ADPF 496): O crime de desacato (Art. 331 CP) continua plenamente típico e compatível com o Pacto de San José da Costa Rica.',
      'STF / STJ: Se a lei administrativa prevê sanção específica sem ressalvar cumulação penal (ex.: infração do CTB), não se configura crime de desobediência (Art. 330 CP).',
    ],
    miniQuizFixacao: [
      {
        pergunta:
          'Um policial deixa de lavrar auto de prisão em flagrante porque reconhece que o autor do furto é seu cunhado e não quer prejudicá-lo. Qual crime foi praticado?',
        opcoes: [
          'Corrupção passiva privilegiada.',
          'Prevaricação (Art. 319 CP — satisfação de interesse ou sentimento pessoal).',
          'Concussão.',
        ],
        corretaIndex: 1,
        explicacao:
          'Quando o agente deixa de praticar ato de ofício por interesse ou sentimento pessoal (sem pedido prévio externo), comete Prevaricação (Art. 319).',
      },
      {
        pergunta:
          'No peculato culposo (Art. 312, §2º CP), se o servidor ressarcir o dano APÓS a sentença condenatória irrecorrível:',
        opcoes: [
          'Extingue-se a punibilidade automaticamente.',
          'Reduz-se de metade a pena imposta.',
          'Não gera qualquer benefício legal.',
        ],
        corretaIndex: 1,
        explicacao:
          'Pelo Art. 312, § 3º do CP: reparação ANTES da sentença irrecorrível extingue a punibilidade; se POSTERIOR, reduz de metade a pena imposta.',
      },
    ],
  },

  'lep-faltas-sancoes-rdd': {
    leiSecaDiplomaId: 'lep-lei-7210',
    leiSecaBusca: 'Art. 52',
    secoesDoutrina: [
      {
        titulo: '1. Classificação das Faltas Disciplinares (Arts. 49 a 52 LEP) e Efeitos Jurídicos',
        conteudo:
          'A LEP adota o Princípio da Reserva Legal disciplinar: não há falta nem sanção sem prévia cominação legal ou regulamentar, proibidas sanções coletivas e celas escuras (Art. 45). Enquanto as faltas leves e médias são definidas pela legislação local estadual/distrital, o rol das FALTAS GRAVES do condenado à pena privativa de liberdade (Art. 50) e do preso provisório é previsto exclusivamente em lei federal (LEP). São faltas graves clássicas: incitar ou participar de movimento para subverter a ordem/disciplina; fugir; possuir instrumento capaz de ofender integridade física; provocar acidente de trabalho; descumprir condições do regime aberto; inobservar deveres de obediência/execução do trabalho; ter em posse, utilizar ou fornecer aparelho telefônico, de rádio ou similar que permita comunicação (inclusive chip/bateria isolados, conforme STJ!); recusar submissão ao procedimento de identificação de perfil genético (DNA — Art. 50, VIII).',
        pontosChave: [
          'Súmula 533 STJ: Para o reconhecimento da falta grave no âmbito da execução penal, é IMPRESCINDÍVEL a instauração de procedimento administrativo disciplinar (PAD), assegurado o direito de defesa, realizado por advogado constituído ou defensor público nomeado.',
          'Súmula 526 STJ: O reconhecimento de falta grave decorrente de fato definido como crime doloso prescinde do trânsito em julgado da sentença penal condenatória no processo de conhecimento.',
        ],
      },
      {
        titulo: '2. Competência Sancionatória: Diretor do Presídio vs Juiz da Execução Penal',
        conteudo:
          'Regra de competência que derruba metade dos candidatos no CEBRASPE: o Diretor do estabelecimento penal aplica as 4 sanções disciplinares ordinárias — advertência verbal, repreensão, suspensão ou restrição de direitos (até 30 dias) e isolamento na própria cela ou local adequado (até 30 dias) — e pode decretar, em caráter cautelar administrativo, o ISOLAMENTO PREVENTIVO do faltoso por até 10 DIAS no interesse da disciplina (Art. 60), computando-se esse tempo no prazo final de isolamento ou RDD. Por outro lado, o Regime Disciplinar Diferenciado (RDD — Art. 52) SÓ PODE SER APLICADO POR DECISÃO FUNDAMENTADA DO JUIZ DA EXECUÇÃO PENAL (jamais pelo diretor!), mediante requerimento circunstanciado do diretor ou autoridade administrativa, ouvidos o Ministério Público e a defesa (decisão em 15 dias).',
        pontosChave: [
          'Súmula 534 STJ: A prática de falta grave INTERROMPE a contagem do prazo para a progressão de regime, recomeçando a contagem com base no remanescente da pena.',
          'Súmula 535 STJ: A prática de falta grave NÃO interrompe o prazo para fim de comutação de pena ou indulto (e também NÃO interrompe o prazo para Livramento Condicional — Súmula 441 STJ!).',
        ],
      },
      {
        titulo: '3. Regime Disciplinar Diferenciado (RDD) Pós-Pacote Anticrime (Lei nº 13.964/2019)',
        conteudo:
          'O RDD passou por endurecimento severo com o Pacote Anticrime. Cabe inclusão no RDD quando preso provisório ou condenado pratica fato previsto como crime doloso que ocasione subversão da ordem/disciplina interna, ou quando apresentar alto risco para a ordem e segurança do estabelecimento/sociedade, ou sob fundadas suspeitas de envolvimento em organização criminosa, associação criminosa ou milícia privada (mesmo sem falta disciplinar interna!). Características atuais obrigatórias: (1) Duração máxima de até 2 ANOS, sem prejuízo de repetição da sanção por nova falta grave de mesma espécie, ou prorrogação sucessiva por períodos de 1 ANO enquanto persistirem indícios de liderança/atuação em ORCRIM; (2) Recolhimento em cela individual; (3) Visitas QUINZENAIS de até 2 pessoas (sem contar crianças), com duração de 2 HORAS, em instalações sem contato físico (vidro/interfone — vedadas visitas se houver risco de continuidade criminosa, salvo após 6 meses autorização judicial); (4) Banho de sol de 2 horas diárias em grupos de até 4 presos (desde que sem vínculo com mesma organização); (5) Entrevistas sempre monitoradas (exceto com advogado!) e fiscalização de correspondência.',
        pontosChave: [
          'Cuidado: em regra o RDD dura até 2 anos (NÃO mais 360 dias como na redação original de 2003!).',
          'Se o preso permanecer no RDD por risco/liderança em ORCRIM (Art. 52 §1º), a prorrogação ocorre por períodos sucessivos de 1 ano (não há limite absoluto de vezes enquanto persistir o risco).',
        ],
      },
    ],
    exemploAplicado: {
      titulo: 'Caso Prático — Celular na Cela e Competência do RDD',
      cenario:
        'Durante revista de rotina no Presídio Regional, agentes penais encontram um chip de operadora móvel e um carregador escondidos no colchão de um apenado condenado por tráfico. O Diretor do estabelecimento aplica imediatamente isolamento preventivo por 10 dias e decide incluir o interno no RDD por 360 dias sem ouvir a defesa.',
      analisePassoAPasso: [
        '1º — Falta grave caracterizada: segundo o STJ, posse de componentes essenciais (bateria, chip ou placa) ao funcionamento de celular configura a falta grave do Art. 50, VII.',
        '2º — Isolamento preventivo de até 10 dias: lícito pelo Diretor (Art. 60 LEP).',
        '3º — Inclusão no RDD pelo Diretor sem defesa prévia e por 360 dias: TRIPLAMENTE ERRADO (RDD é exclusivo do Juiz, exige PAD/oitiva de MP e defesa conforme SV/Súmula 533 STJ, e o prazo máximo atual é de até 2 anos).',
      ],
      conclusaoBanca:
        'A posse de chip/componente é falta grave, o isolamento preventivo de 10 dias pelo diretor é válido, mas a decretação do RDD cabe exclusivamente ao Juiz após oitiva do MP e da defesa.',
    },
    jurisprudenciaVinculada: [
      'STJ Súmula 533: Reconhecimento de falta grave exige PAD com defesa técnica obrigatória.',
      'STJ Súmula 534: Falta grave interrompe prazo de progressão de regime.',
      'STJ Súmula 441: Falta grave NÃO interrompe prazo para Livramento Condicional.',
      'STJ Súmula 535: Falta grave NÃO interrompe prazo para indulto ou comutação.',
    ],
    miniQuizFixacao: [
      {
        pergunta:
          'Qual é a duração máxima inicial do Regime Disciplinar Diferenciado (RDD) prevista atualmente no Art. 52 da LEP e quem tem competência para decretá-lo?',
        opcoes: [
          '360 dias, decretado pelo Diretor do estabelecimento prisional.',
          'Até 2 anos (prorrogável por períodos de 1 ano em casos de ORCRIM), decretado exclusivamente pelo Juiz.',
          '180 dias, decretado pelo Secretário de Administração Penitenciária.',
        ],
        corretaIndex: 1,
        explicacao:
          'O Pacote Anticrime ampliou a duração máxima do RDD para até 2 anos, mantendo a reserva jurisdicional absoluta (somente o Juiz da Execução decide).',
      },
      {
        pergunta:
          'Segundo as Súmulas do STJ, o reconhecimento de falta grave durante o cumprimento da pena:',
        opcoes: [
          'Interrompe os prazos de progressão de regime e de livramento condicional.',
          'Interrompe o prazo de progressão de regime, mas NÃO interrompe o prazo para livramento condicional ou indulto.',
          'Dispensa procedimento administrativo disciplinar se houver flagrante pelo policial penal.',
        ],
        corretaIndex: 1,
        explicacao:
          'Súmulas 534, 441 e 535 do STJ: interrompe progressão de regime (Súm. 534), mas NÃO interrompe livramento condicional (Súm. 441) nem indulto/comutação (Súm. 535).',
      },
    ],
  },

  'estatuto-imperatriz-prazos': {
    leiSecaDiplomaId: 'legislacao-municipal-itz',
    leiSecaBusca: '1.593',
    secoesDoutrina: [
      {
        titulo: '1. Estrutura da Lei Municipal nº 1.593/2015 vs Lei Estadual MA nº 6.107/1994',
        conteudo:
          'A Lei Municipal nº 1.593/2015 instituiu o Estatuto do Servidor Público Municipal Efetivo de Imperatriz (aplicável diretamente aos Guardas Municipais da GMI e Agentes de Trânsito da SETRAN-ITZ). O grande segredo para gabaritar a FSADU é dominar as diferenças de prazos entre o estatuto municipal e o estatuto estadual do Maranhão (Lei 6.107/94). Enquanto a posse ocorre em ambos em 30 dias contados da publicação do ato de provimento (prorrogável por mais 30 dias a requerimento do interessado), o prazo para ENTRAR EM EXERCÍCIO em Imperatriz é de apenas 15 DIAS contados da data da posse (contra 30 dias no Estado do Maranhão!). Se o nomeado não tomar posse, o ato de provimento torna-se sem efeito; se tomar posse mas não entrar em exercício no prazo legal, será EXONERADO de ofício!',
        pontosChave: [
          'Não tomou posse em 30d -> torna-se SEM EFEITO o ato de nomeação.',
          'Tomou posse, mas não entrou em exercício em 15d -> EXONERAÇÃO de ofício (não é demissão, pois não houve infração disciplinar).',
        ],
      },
      {
        titulo: '2. Formas de Provimento, Vacância e Estágio Probatório',
        conteudo:
          'As formas de provimento derivadas e originárias incluem: nomeação (única forma de provimento originário), promoção, readaptação (investidura em cargo compatível com limitação física/mental superveniente), reversão (retorno de aposentado por invalidez após junta médica ou no interesse da Administração), aproveitamento (retorno de servidor em disponibilidade), reintegração (retorno do servidor estável demitido ilegalmente, com ressarcimento integral das vantagens, invalidada sua demissão por decisão administrativa ou judicial) e recondução (retorno do servidor estável ao cargo anteriormente ocupado por inabilitação em estágio probatório de outro cargo ou reintegração do anterior ocupante). O estágio probatório constitucional dura 3 ANOS (36 meses) para aquisição de estabilidade.',
        pontosChave: [
          'Lembre-se dos "4 Rs": Readaptação (saúde/limitação), Reversão (aposentado volta à ativa), Reintegração (demitido volta por ilegalidade) e Recondução (estável volta ao cargo anterior).',
          'Aposentadoria, falecimento, exoneração, demissão, posse em outro cargo inacumulável e readaptação são formas clássicas de VACÂNCIA.',
        ],
      },
      {
        titulo: '3. Regime Disciplinar, Penalidades e Prazos do PAD Municipal',
        conteudo:
          'A responsabilização do servidor se dá nas esferas civil (dolo ou culpa com prejuízo ao erário), penal e administrativa — que são independentes entre si, salvo absolvição criminal que negue a EXISTÊNCIA DO FATO ou a AUTORIA (caso em que repercute obrigatoriamente na esfera administrativa, afastando a punição pelo mesmo fato!). As penalidades disciplinares são: advertência (por escrito, inobservância de dever funcional que não justifique suspensão), suspensão (até 90 dias, sem remuneração — pode ser convertida em multa de 50% por dia se houver conveniência para o serviço), demissão, cassação de aposentadoria ou disponibilidade e destituição de cargo em comissão. A Sindicância administrativa tem prazo de conclusão de 30 dias (prorrogável por igual período), e o Processo Administrativo Disciplinar (PAD) tem prazo de 60 dias (prorrogável por mais 60 dias).',
        pontosChave: [
          'Absolvição criminal por falta de provas ("in dubio pro reo") NÃO afasta a punição administrativa disciplinar (STF/STJ: resíduo administrativo!).',
          'Prescrição disciplinar clássica estatutária: 5 anos (demissão/cassação), 2 anos (suspensão) e 180 dias (advertência), contados da data em que o fato se tornou conhecido.',
        ],
      },
    ],
    exemploAplicado: {
      titulo: 'Caso Prático FSADU — Posse, Exercício e Absolvição Criminal',
      cenario:
        'Aprovado para Agente de Trânsito de Imperatriz, Carlos foi nomeado no Diário Oficial em 02/03, tomou posse em 20/03 e apresentou-se para entrar em exercício apenas em 10/04 (21 dias após a posse), alegando viagem.',
      analisePassoAPasso: [
        '1º — Posse (02/03 a 20/03 = 18 dias): tempestiva dentro do prazo de 30 dias.',
        '2º — Exercício em Imperatriz (Lei 1.593/15): o prazo legal máximo é de 15 DIAS contados da posse (teria até 04/04).',
        '3º — Consequência jurídica correta: como Carlos já tomou posse mas perdeu o prazo de 15 dias para o exercício, não se torna sem efeito a nomeação — ele deve ser EXONERADO de ofício.',
      ],
      conclusaoBanca:
        'Carlos será EXONERADO de ofício pelo descumprimento do prazo legal de 15 dias para entrar em exercício.',
    },
    jurisprudenciaVinculada: [
      'STF Súmula Vinculante 5: A falta de defesa técnica por advogado no processo administrativo disciplinar não ofende a Constituição.',
      'STJ Súmula 592: O excesso de prazo para a conclusão do PAD só causa nulidade se houver demonstração de efetivo prejuízo à defesa.',
      'STJ Súmula 650: A autoridade administrativa não dispõe de discricionariedade para aplicar ao servidor pena diversa de demissão quando caracterizadas as hipóteses legais vinculadas.',
    ],
    miniQuizFixacao: [
      {
        pergunta:
          'Conforme o Estatuto dos Servidores de Imperatriz (Lei Municipal nº 1.593/2015), após tomar posse, qual o prazo máximo para o Guarda Municipal ou Agente de Trânsito entrar em exercício?',
        opcoes: ['30 dias.', '15 dias.', '45 dias.'],
        corretaIndex: 1,
        explicacao:
          'Diferente do Estatuto Estadual do Maranhão (30 dias), no Município de Imperatriz o prazo para entrar em exercício é de 15 dias a contar da posse.',
      },
      {
        pergunta:
          'Um servidor absolvido na Justiça Criminal por INSUFICIÊNCIA DE PROVAS poderá ser demitido pelo mesmo fato no Processo Administrativo Disciplinar?',
        opcoes: [
          'Não, pois a absolvição penal vincula em qualquer hipótese.',
          'Sim, porque apenas a negativa da existência do fato ou da autoria vincula a esfera administrativa.',
          'Somente se houver condenação cível prévia.',
        ],
        corretaIndex: 1,
        explicacao:
          'As instâncias são independentes; a absolvição por falta de provas não impede sanção por ilícito administrativo residual.',
      },
    ],
    mnemonicos: [
      {
        sigla: '30P-15E',
        significado: 'Posse: 30 dias | Exercício (Imperatriz): 15 dias',
        aplicacao:
          'Sem posse em 30d = nomeação SEM EFEITO. Com posse, mas sem exercício em 15d = EXONERAÇÃO de ofício.',
      },
      {
        sigla: '4 Rs',
        significado: 'Readaptação · Reversão · Reintegração · Recondução',
        aplicacao:
          'Readaptação (saúde), Reversão (aposentado volta), Reintegração (demissão ilegal invalidada), Recondução (retorno ao cargo anterior).',
      },
    ],
  },

  'guardas-principios-competencias': {
    leiSecaDiplomaId: 'estatuto-guardas-13022',
    leiSecaBusca: 'Art. 3º',
    secoesDoutrina: [
      {
        titulo: '1. Natureza Civil, Subordinação e os 5 Princípios Mínimos (Arts. 2º e 3º da Lei 13.022/14)',
        conteudo:
          'Instituída em todo o território nacional pela Lei Federal nº 13.022/2014 (Estatuto Geral das Guardas Municipais), a Guarda Municipal é instituição de caráter estritamente CIVIL, uniformizada e armada conforme previsto em lei, com função precípua de proteção municipal preventiva, ressalvadas as competências da União, dos Estados e do Distrito Federal. Subordina-se ao chefe do Poder Executivo municipal (Prefeito Municipal — Art. 6º), sendo vedada a criação de estrutura militarizada ou subordinação às Forças Armadas/PM. O Art. 3º fixa os 5 princípios mínimos obrigatórios de atuação (D-V-P-E-F): I – proteção dos direitos humanos fundamentais, do exercício da cidadania e das liberdades públicas; II – preservação da vida, redução do sofrimento e diminuição das perdas; III – patrulhamento preventivo; IV – compromisso com a evolução social da comunidade; V – uso progressivo da força.',
        pontosChave: [
          'A nomenclatura oficial pode ser "Guarda Civil", "Guarda Civil Municipal", "Guarda Metropolitana" ou "Guarda Civil Metropolitana" — mas NUNCA pode usar graus hierárquicos militares idênticos (coronel, major, cabo, soldado — proibição do Art. 19)!',
          'O efetivo da Guarda Municipal NÃO pode ser superior a percentuais populacionais previstos em lei (0,4% em municípios até 50 mil hab.; 0,3% entre 50 mil e 500 mil; 0,2% acima de 500 mil — salvo reduções populacionais posteriores).',
        ],
      },
      {
        titulo: '2. Competência Geral, 18 Competências Específicas (Arts. 4º e 5º) e Trânsito',
        conteudo:
          'A competência GERAL (Art. 4º) é a proteção de bens, serviços, logradouros públicos municipais e instalações do Município (abrangendo bens de uso comum como praças/ruas, bens de uso especial como escolas/hospitais/UBS e bens dominicais). Entre as 18 competências ESPECÍFICAS do Art. 5º destacam-se: zelar pelos bens municipais; atuar preventiva e permanentemente no território para proteção sistêmica da população; colaborar com pacificação de conflitos (respeitando direitos fundamentais); exercer as competências de trânsito em vias/logradouros municipais ou por convênio; proteger patrimônio ecológico, histórico, cultural, arquitetônico e ambiental; colaborar com a Defesa Civil; atuar na proteção escolar (Ronda Escolar); encaminhar ao delegado de polícia o autor de infração penal preso em flagrante, preservando o local do crime.',
        pontosChave: [
          'Encaminhamento ao Delegado (Art. 5º, XIV): ao prender em flagrante delito, o guarda municipal conduz o preso à delegacia e preserva o local até a chegada da perícia/polícia judiciária.',
          'Atuação em trânsito (Art. 5º, VI): expressamente validada pelo STF (Tema 472).',
        ],
      },
      {
        titulo: '3. Investidura (Art. 10), Capacitação, Corregedoria e Ouvidoria (Arts. 13–14) e STF 2025',
        conteudo:
          'São requisitos básicos de investidura em cargo público na Guarda Municipal (Art. 10): I – nacionalidade brasileira; II – gozo dos direitos políticos; III – quitação com as obrigações militares e eleitorais; IV – nível médio completo de escolaridade; V – idade mínima de 18 (dezoito) anos (ATENÇÃO: a lei federal NÃO estabelece idade máxima de 30 ou 35 anos, embora leis municipais específicas precisem de razoabilidade constitucional segundo o STF!); VI – aptidão física, mental e psicológica; VII – idoneidade moral comprovada por investigação social e certidões. Quanto ao controle da atividade (Art. 13): o funcionamento das guardas será acompanhado por órgãos próprios de controle INTERNO (Corregedoria — obrigatória onde houver efetivo superior a 50 guardas OU em TODAS as guardas que utilizam arma de fogo, independentemente do efetivo!) e controle EXTERNO (Ouvidoria independente — obrigatória com autonomia e mandato para os seus dirigentes).',
        pontosChave: [
          'Guardas com MENOS de 50 guardas que NÃO usam arma de fogo não são obrigadas a ter Corregedoria própria (mas TODAS precisam de Ouvidoria!). Guardas ARMADAS exigem Corregedoria seja qual for o efetivo!',
          'STF RE 608.588 (2025 — Tema 656): Confirmou que guardas municipais podem fazer policiamento ostensivo e comunitário preventivo para segurança urbana, vedada atividade investigativa/polícia judiciária.',
        ],
      },
    ],
    exemploAplicado: {
      titulo: 'Caso Prático FSADU — Corregedoria, Porte de Arma e Flagro em Via Municipal',
      cenario:
        'Um município de 45 mil habitantes possui Guarda Municipal armada composta por 32 servidores. Em patrulhamento preventivo numa praça pública municipal, a guarnição flagra indivíduo vendendo drogas e realiza abordagem pessoal e condução à Delegacia da Polícia Civil.',
      analisePassoAPasso: [
        '1º — Exigência de Corregedoria: embora o efetivo seja de apenas 32 guardas (< 50), a guarda utiliza ARMA DE FOGO — logo, a Corregedoria é OBRIGATÓRIA (Art. 13, parágrafo único).',
        '2º — Porte de arma pelo município de 45 mil hab.: plenamente constitucional (STF na ADC 38 / ADI 5538 derrubou o corte populacional de 50 mil habitantes do Estatuto do Desarmamento).',
        '3º — Abordagem e condução em flagrante na praça: legítima nos termos do Art. 5º, II e XIV da Lei 13.022/14, ADPF 995 e RE 608.588 (2025), desde que encaminhado imediatamente ao Delegado sem conduzir investigação autônoma.',
      ],
      conclusaoBanca:
        'Corregedoria é obrigatória (por ser armada), porte de arma é válido independente da população, e a condução em flagrante à delegacia é plenamente legal.',
    },
    jurisprudenciaVinculada: [
      'STF RE 608.588 (Tema 656 — 2025): É constitucional o exercício de ações de segurança urbana e policiamento ostensivo comunitário pelas Guardas Municipais, sem invadir atribuições de polícia judiciária.',
      'STF ADC 38 / ADI 5538 / ADI 5948: Todos os Guardas Municipais do país têm direito ao porte de arma de fogo institucional/funcional independentemente do número de habitantes do município.',
      'STF ADPF 995 (2023): Guardas Municipais integram expressamente o Sistema Único de Segurança Pública (SUSP).',
    ],
    miniQuizFixacao: [
      {
        pergunta:
          'Um município possui uma Guarda Municipal armada composta por 30 guardas. De acordo com a Lei nº 13.022/2014, a criação de Corregedoria própria é:',
        opcoes: [
          'Facultativa, pois o efetivo é inferior a 50 guardas.',
          'Obrigatória, pois toda guarda armada deve possuir corregedoria própria, independentemente do número de guardas.',
          'Proibida em municípios com menos de 50 mil habitantes.',
        ],
        corretaIndex: 1,
        explicacao:
          'Art. 13, parágrafo único da Lei 13.022/14: Corregedoria é obrigatória nas guardas com efetivo superior a 50 servidores OU em todas aquelas que utilizarem arma de fogo.',
      },
      {
        pergunta:
          'Qual destes NÃO constitui princípio mínimo de atuação das Guardas Municipais previsto no Art. 3º da Lei nº 13.022/2014?',
        opcoes: [
          'Uso progressivo da força e patrulhamento preventivo.',
          'Proteção dos direitos humanos fundamentais e preservação da vida.',
          'Subordinação operacional à Polícia Militar estadual para preservação da hierarquia militar.',
        ],
        corretaIndex: 2,
        explicacao:
          'A Guarda Municipal é instituição civil subordinada ao Chefe do Poder Executivo Municipal (Prefeito), nunca militar nem subordinada à PM.',
      },
    ],
  },
};
