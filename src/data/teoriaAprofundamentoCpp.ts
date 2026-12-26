import type { ConteudoAprofundadoTopico } from './teoriaAprofundamentoJuridico';

/**
 * APROFUNDAMENTO MANUAL — DIREITO PROCESSUAL PENAL (5 TÓPICOS)
 */
export const TEORIA_APROFUNDAMENTO_CPP: Record<string, ConteudoAprofundadoTopico> = {
  'acao-penal-competencia-anpp': {
    secoesDoutrina: [
      {
        titulo: '1. Espécies de Ação Penal, Princípios e Decadência (Arts. 24 a 62 CPP)',
        conteudo:
          'A Ação Penal Pública (titular: Ministério Público — denúncia) divide-se em: Incondicionada (regra no silêncio da lei; regida por Obrigatoriedade, Oficialidade, Indisponibilidade, Intranscendência e Divisibilidade) e Condicionada à Representação do ofendido ou Requisição do Ministro da Justiça. A Ação Penal Privada (titular: ofendido — queixa-crime; regida por Oportunidade, Disponibilidade e INDIVISIBILIDADE) admite três espécies: Exclusiva (propriamente dita), Personalíssima (só o ofendido — ex: induzimento a erro essencial no casamento) e Subsidiária da Pública (Art. 5º, LIX CF e Art. 29 CPP — inércia do MP ao fim do prazo de 5 dias preso / 15 dias solto).',
        pontosChave: [
          'Prazo para oferecer Representação ou Queixa-Crime: 6 MESES contados do dia em que o ofendido veio a saber quem é o autor do crime (prazo decadencial de direito material — inclui o 1º dia e não se interrompe!). Exceção: na violência doméstica e familiar contra a mulher são 12 MESES (Art. 38, § 2º, CPP — Lei 15.438/2026).',
          'Prazo da queixa subsidiária da pública: 6 meses a contar do dia em que se esgotou o prazo legal do MP sem denúncia, arquivamento ou requisição de diligências.',
          'Arquivamento por falta de provas não faz coisa julgada material (Súmula 524 STF: novas provas autorizam desarquivamento pelo MP!); já arquivamento por ATIPICIDADE ou EXTINÇÃO DA PUNIBILIDADE faz coisa julgada material!',
          'Pedido de arquivamento feito pelo MP não é inércia e impede a ação subsidiária.',
          'Súmula 714 do STF: no crime contra a honra de servidor em razão da função, cabem a queixa do ofendido ou a ação do MP mediante representação.',
        ],
      },
      {
        titulo: '2. Acordo de Não Persecução Penal — ANPP (Art. 28-A CPP — Pacote Anticrime)',
        conteudo:
          'O ANPP é negócio jurídico pré-processual entre MP e investigado assistido por defensor. Requisitos cumulativos: (1) Não ser caso de arquivamento; (2) Investigado CONFESSAR formal e circunstancialmente a prática da infração penal; (3) Infração SEM violência ou grave ameaça à pessoa; (4) Pena MÍNIMA inferior a 4 ANOS (consideradas causas de aumento e diminuição!). NÃO cabe ANPP se couber transação penal (JECrim), se o investigado for reincidente ou houver elementos de conduta criminal habitual/profissional, se já tiver sido beneficiado nos últimos 5 anos por ANPP/transação/suspensão condicional, ou nos crimes praticados no âmbito de violência doméstica/familiar ou contra a mulher por razões da condição de sexo feminino!',
        pontosChave: [
          'Recusa do MP em propor ANPP: cabe recurso do investigado para a instância de revisão ministerial (Art. 28-A, § 14 CPP) — o juiz NÃO pode propor o ANPP de ofício.',
          'A execução do ANPP compete ao Juízo das Execuções Penais; cumprido integralmente o acordo, declara-se extinta a punibilidade sem constar na certidão de antecedentes criminais.',
          'O delegado não propõe o acordo: a iniciativa é do Ministério Público, e o juiz homologa.',
        ],
      },
    ],
    exemploAplicado: {
      titulo: 'Casos Policiais — ANPP com Pena Mínima + Violência Doméstica & Súmula 524 STF',
      cenario:
        'Motorista pratica furto simples (pena mínima 1 ano), confessa formalmente na delegacia e quer ANPP; no entanto, já assinou transação penal há 3 anos.',
      analisePassoAPasso: [
        '1º — Embora a pena mínima seja inferior a 4 anos e sem violência, quem recebeu transação penal ou suspensão condicional do processo nos 5 ANOS anteriores ao delito é PROIBIDO de celebrar ANPP (Art. 28-A, § 2º, III CPP).',
        '2º — Caso distinto: delegado NÃO pode celebrar ANPP — a titularidade exclusiva do ANPP é do Ministério Público.',
      ],
      conclusaoBanca: 'Vedado o ANPP por benefício nos últimos 5 anos; atenção também à proibição em violência doméstica contra mulher.',
    },
    jurisprudenciaVinculada: [
      'STF Súmula 524: Arquivado o inquérito por despacho judicial a requerimento do MP, não pode a ação penal ser iniciada sem novas provas.',
      'STF HC 185.913 (2024): O ANPP aplica-se retroativamente aos processos penais em curso sem trânsito em julgado que iniciaram antes da Lei 13.964/19.',
    ],
    mnemonicos: [
      {
        sigla: 'ANPP: < 4 anos MÍNIMA + SEM Violência + Confissão',
        significado: 'Requisitos centrais do Art. 28-A do CPP',
        aplicacao: 'Não cabe em violência doméstica contra a mulher nem se couber Transação Penal.',
      },
      {
        sigla: 'AÇÃO PRIVADA = INDIVISÍVEL · PÚBLICA = DIVISÍVEL (STF)',
        significado: 'Renúncia a um dos autores na queixa privada estende-se a todos (Art. 49 CPP)',
        aplicacao: 'Na ação pública o MP pode denunciar um autor enquanto investiga outros.',
      },
    ],
    dicasProva: [
      'Retratação da representação do ofendido na ação pública condicionada: é possível ATÉ O OFERECIMENTO da denúncia (Art. 25 CPP), salvo na Lei Maria da Penha (Art. 16), onde só pode ocorrer perante o juiz em audiência específica até o RECEBIMENTO da denúncia!',
      'Perempção (Art. 60 CPP) só existe na ação penal privada propriamente dita (nunca na ação pública nem na privada subsidiária!).',
    ],
    pegadinhasComparadas: [
      {
        certo: 'A retratação da representação no CPP comum só é cabível até o oferecimento da denúncia pelo MP.',
        pegadinha: 'Afirmar que a retratação na regra geral do CPP pode ocorrer até o recebimento da denúncia (isso é regra especial da Lei Maria da Penha!).',
      },
      {
        certo: 'O cálculo da pena para o ANPP considera a pena MÍNIMA cominada inferior a 4 anos, computadas causas de aumento e diminuição.',
        pegadinha: 'Dizer que o limite do ANPP é pena MÁXIMA não superior a 4 anos (pena máxima até 2 anos é JECrim; mínima < 1 ano é Suspensão Condicional; mínima < 4 anos é ANPP!).',
      },
    ],
    miniQuizFixacao: [
      {
        pergunta: 'Para que o Ministério Público ofereça Acordo de Não Persecução Penal (Art. 28-A CPP), a infração penal deve possuir:',
        opcoes: [
          'Pena mínima inferior a 4 anos, sem violência ou grave ameaça, além de confissão formal.',
          'Pena máxima não superior a 4 anos, dispensada confissão.',
          'Qualquer pena mínima, inclusive em crimes praticados com violência doméstica.',
        ],
        corretaIndex: 0,
        explicacao: 'Art. 28-A CPP: pena mínima inferior a 4 anos, ausência de violência/grave ameaça e confissão formal e circunstancial.',
      },
      {
        pergunta: 'Na hipótese de inércia do MP após o prazo legal sem oferecer denúncia ou requerer arquivamento, a ação penal privada subsidiária da pública:',
        opcoes: [
          'Tem prazo decadencial de 6 meses contados do dia em que se esgotou o prazo do MP.',
          'Substitui definitivamente o MP, que não pode mais retomar a ação em caso de negligência do querelante.',
          'Cabe mesmo quando o Ministério Público requer o arquivamento fundamentado.',
        ],
        corretaIndex: 0,
        explicacao: 'Não cabe queixa subsidiária se o MP pediu arquivamento (só na inércia!), e o MP retoma a ação se o querelante for negligente (Art. 29 CPP).',
      },
    ],
  },

  'cpp-acao-penal-anpp': {
    secoesDoutrina: [
      {
        titulo: '1. Juiz das Garantias, Novo Arquivamento (Art. 28 CPP / ADIs STF) e Cadeia Decisória',
        conteudo:
          'No julgamento conjunto das ADIs 6.298, 6.299, 6.300 e 6.305 (2023/2024), o STF validou a constitucionalidade do Juiz das Garantias (Arts. 3º-A a 3º-F CPP) e conferiu interpretação conforme ao novo Art. 28 do CPP sobre o arquivamento do inquérito policial: ao se manifestar pelo arquivamento, o Ministério Público SUBMETE a manifestação ao JUIZ competente e COMUNICA a vítima, o investigado e a autoridade policial. A remessa ao Procurador-Geral ou à instância de revisão ministerial, para homologação, é uma POSSIBILIDADE (“podendo encaminhar”). Além da vítima, o juiz também pode levar o caso à revisão do MP, mas só se houver patente ilegalidade ou teratologia. Atenção ao comando: o texto do art. 28 na Lei 13.964/2019 fala em encaminhar os autos à instância de revisão; a leitura do STF é a que vale.',
        pontosChave: [
          'O Juiz das Garantias atua na fase de INQUÉRITO até o OFERECIMENTO da denúncia/queixa (pelo STF, sua competência cessa com o OFERECIMENTO — e não com o recebimento! — da denúncia, remetendo os autos ao juiz da instrução).',
          'Vítima inconformada com o arquivamento tem 30 dias do recebimento da comunicação para submeter a matéria à revisão pela instância superior do MP.',
        ],
      },
      {
        titulo: '2. Medidas Despenalizadoras Comparadas: Transação Penal vs Suspensão Condicional vs ANPP',
        conteudo:
          'Dominar a escada progressiva das medidas consensuais evita qualquer confusão na prova: (1) Transação Penal (Art. 76 Lei 9.099/95 — Juizado Especial): infrações de menor potencial ofensivo (pena MÁXIMA <= 2 anos ou contravenções), SEM necessidade de confissão; (2) ANPP (Art. 28-A CPP): crimes não cobertos por JECrim, pena MÍNIMA < 4 anos, sem violência/grave ameaça, COM confissão formal; (3) Suspensão Condicional do Processo — "Sursis Processual" (Art. 89 Lei 9.099/95): proposta NA DENÚNCIA quando a pena MÍNIMA <= 1 ano, independentemente de violência ou rito comum/especial (exceto Maria da Penha!).',
        pontosChave: [
          'Súmula 536 STJ: A suspensão condicional do processo e a transação penal NÃO se aplicam na hipótese de delitos sujeitos ao rito da Lei Maria da Penha.',
          'Caso o MP recuse a proposta de ANPP, o investigado pode requerer a remessa dos autos ao órgão superior do MP (Art. 28-A, § 14) na forma do Art. 28.',
        ],
      },
    ],
    exemploAplicado: {
      titulo: 'Escada de Comparação: JECrim vs ANPP vs Sursis Processual (PF/PCMA)',
      cenario:
        'Indivíduo comete lesão corporal leve dolosa contra desconhecido em briga de rua (pena de 3 meses a 1 ano) e outro comete furto qualificado (pena de 2 a 8 anos).',
      analisePassoAPasso: [
        '1º — Lesão corporal leve fora do âmbito doméstico: pena máxima de 1 ano (<= 2 anos) → infração de menor potencial ofensivo → cabe Transação Penal (e por isso não se aplica ANPP!).',
        '2º — Furto qualificado (mínima de 2 anos, máxima de 8 anos): não cabe JECrim nem Sursis Processual (> 1 ano), mas cabe ANPP (mínima < 4 anos e sem violência à pessoa), se confessar.',
      ],
      conclusaoBanca: 'Pena máxima <= 2a = JECrim; mínima <= 1a = Sursis; mínima < 4a sem violência + confissão = ANPP.',
    },
    jurisprudenciaVinculada: [
      'STF ADIs 6.298 / 6.305: Competência do Juiz das Garantias encerra-se com o oferecimento da denúncia; no arquivamento (Art. 28), o MP submete a manifestação ao juiz e comunica vítima, investigado e autoridade policial; a remessa à revisão ministerial é possível, e o juiz pode provocá-la em caso de patente ilegalidade ou teratologia.',
      'STJ Súmula 536 e Art. 41 Lei 11.340/06: Veda institutos despenalizadores da Lei 9.099/95 na violência doméstica contra a mulher.',
    ],
    mnemonicos: [
      {
        sigla: 'TRANSAÇÃO (Máx <= 2a) · SURSIS (Mín <= 1a) · ANPP (Mín < 4a + Confissão)',
        significado: 'Critérios exatos de pena da Lei 9.099/95 e do Art. 28-A CPP',
        aplicacao: 'Cheque sempre se a pergunta fala em pena MÍNIMA ou MÁXIMA.',
      },
    ],
    dicasProva: [
      'Na queixa subsidiária, a legitimidade só surge diante de inércia absoluta do MP — se o MP requisitou diligências ao delegado ou arquivou no prazo legal, NÃO cabe ação privada subsidiária!',
      'A homologação do ANPP é feita pelo juiz em audiência na qual deve verificar voluntariedade e legalidade (se recusar homologação por inadequação, devolve ao MP para reformulação).',
    ],
    pegadinhasComparadas: [
      {
        certo: 'A competência do Juiz das Garantias, conforme interpretação do STF, cessa com o oferecimento da denúncia ou queixa.',
        pegadinha: 'Afirmar que o Juiz das Garantias permanece competente até o trânsito em julgado ou que seu afastamento continua após a instrução.',
      },
      {
        certo: 'A confissão formal e circunstanciada da prática da infração é requisito indispensável para o ANPP, mas não para a Transação Penal.',
        pegadinha: 'Exigir confissão formal para celebrar Transação Penal nos Juizados Especiais Criminais.',
      },
    ],
    miniQuizFixacao: [
      {
        pergunta: 'Assinale o instituto despenalizador que exige confissão formal e circunstanciada do investigado:',
        opcoes: [
          'Acordo de Não Persecução Penal (Art. 28-A CPP).',
          'Transação Penal (Art. 76 da Lei 9.099/95).',
          'Suspensão Condicional do Processo (Art. 89 da Lei 9.099/95).',
        ],
        corretaIndex: 0,
        explicacao: 'Apenas o ANPP impõe a confissão formal e circunstanciada como condição prévia indispensável.',
      },
      {
        pergunta: 'No modelo do Art. 28 do CPP interpretado pelo STF nas ADIs do Juiz das Garantias, ao se manifestar pelo arquivamento do IP, o membro do MP:',
        opcoes: [
          'Submete a manifestação ao juiz competente e comunica a vítima, o investigado e a autoridade policial.',
          'Remete ao Delegado de Polícia para homologação definitiva.',
          'Precisa obrigatoriamente de autorização prévia do Presidente da República.',
        ],
        corretaIndex: 0,
        explicacao: 'O STF manteve o juiz no procedimento: o MP submete a ele a manifestação e comunica os envolvidos, podendo ainda enviar os autos à revisão ministerial.',
      },
    ],
  },

  'cpp-competencia-criminal': {
    secoesDoutrina: [
      {
        titulo: '1. Critérios de Fixação de Competência (Arts. 69 a 91 CPP) e Júri',
        conteudo:
          'A competência criminal é fixada pela seguinte ordem constitucional/processual: (1) Competência de Jurisdição / Matéria (Justiça Eleitoral, Militar, Federal ou Estadual residual); (2) Competência por Prerrogativa de Função; (3) Competência Territorial (Art. 70 CPP: regra geral = LUGAR EM QUE SE CONSUMOU A INFRAÇÃO, Teoria do RESULTADO! Na tentativa = lugar do último ato de execução!).',
        pontosChave: [
          'ATENÇÃO (Art. 70 CPP vs Art. 6º CP): Para crimes à distância (Brasil x Exterior), o CP usa a UBIQUIDADE; para competência territorial INTERNA entre comarcas brasileiras (Art. 70 CPP), a regra é a TEORIA DO RESULTADO (local da consumação)! Exceção do JECrim (Art. 63 Lei 9.099/95): lugar da prática do ato (Teoria da ATIVIDADE).',
          'Estelionato (Lei 14.155/21 — novo Art. 70 § 4º CPP!): Nos crimes de estelionato mediante depósito, cheque sem fundos ou transferência bancária/PIX, a competência será definida pelo LOCAL DO DOMICÍLIO DA VÍTIMA!',
          'Crimes dolosos contra a vida: Tribunal do Júri (Art. 5º XXXVIII CF). Latrocínio é crime contra o patrimônio e vai ao juiz singular (Súmula 603 STF). Crime doloso contra a vida praticado por PM contra civil NÃO vai à Justiça Militar: vai para o Tribunal do JÚRI, na Justiça Comum!',
          'Nos crimes dolosos contra a vida, o STJ admite o foro do local da conduta quando isso facilita a prova.',
        ],
      },
      {
        titulo: '2. Conexão, Continência, Foro por Prerrogativa e Súmulas de Competência (STF/STJ)',
        conteudo:
          'Prerrogativa de função: STF julga crimes comuns de Presidente, Vice, Ministros de Estado, Parlamentares Federais, Ministros de Tribunais Superiores, PGR; STJ julga Governadores, Desembargadores, Conselheiros de TCE; TJ julga Prefeitos (Súmula 702 STF: nos crimes comuns! Nos crimes federais/eleitorais, Prefeito é julgado pelo TRF / TRE!).',
        pontosChave: [
          'Súmula Vinculante 45 STF: A competência constitucional do Tribunal do Júri PREVALECE sobre o foro por prerrogativa de função estabelecido EXCLUSIVAMENTE pela Constituição Estadual (ex: vereador ou secretário estadual com foro apenas na CE que comete homicídio vai ao JÚRI; governador ou deputado federal vai ao STJ/STF porque seu foro está na CF!).',
          'Súmula 147 STJ: Compete à Justiça Federal processar e julgar os crimes praticados CONTRA funcionário público federal, quando relacionados com o exercício da função (os cometidos POR ele em razão da função também são federais, pelo art. 109, IV, da CF).',
          'Súmula 122 STJ: Compete à Justiça Federal o processo e julgamento unificado dos crimes conexos de competência federal e estadual, não se aplicando a regra do art. 78, II, "a", do CPP.',
        ],
      },
    ],
    exemploAplicado: {
      titulo: 'Casos Policiais de Competência — PIX Fraude, Conexão Federal e Prefeito',
      cenario:
        'Vítima domiciliada em Imperatriz/MA transfere PIX enganada por estelionatário que opera em São Paulo/SP; paralelamente, policial rodoviário federal é agredido durante blitz na BR-010 em razão da função.',
      analisePassoAPasso: [
        '1º — Art. 70, § 4º CPP (Lei 14.155/21): no estelionato por transferência/PIX, o foro competente é o do domicílio da vítima (Imperatriz/MA).',
        '2º — Súmula 147 STJ: agressão/desacato contra servidor público federal (PRF) relacionado ao exercício da função atrai competência da JUSTIÇA FEDERAL!',
      ],
      conclusaoBanca: 'Foro da vítima no PIX/estelionato; Justiça Federal na ofensa contra PRF em serviço.',
    },
    jurisprudenciaVinculada: [
      'STF Súmula Vinculante 45: Júri prevalece sobre foro previsto exclusivamente em Constituição Estadual.',
      'STJ Súmula 122 e Súmula 147: Conexão federal+estadual vai à Justiça Federal; crime contra funcionário público federal em serviço vai à Justiça Federal.',
      'STF, QO na AP 937 (2018): Foro por prerrogativa de função no STF para parlamentares exige crime cometido NO EXERCÍCIO DO CARGO e EM RAZÃO DAS FUNÇÕES (mas em 2025 o STF ampliou para manter o foro após o fim do mandato apenas para atos praticados durante e em razão do cargo).',
    ],
    mnemonicos: [
      {
        sigla: 'COMPETÊNCIA INTERNA (Art. 70) = RESULTADO · JECrim = ATIVIDADE · PIX = VÍTIMA',
        significado: 'Três regras de competência territorial',
        aplicacao: 'Distingue de pronto o Código Penal (ubiquidade), CPP comum (resultado), JECrim (atividade) e Estelionato digital (domicílio da vítima).',
      },
    ],
    dicasProva: [
      'Se houver crime conexo entre Justiça Comum (Federal ou Estadual) e Justiça ELEITORAL: prevalece a Justiça ELEITORAL (STF Inq 4435), e jamais se unificam Justiça Militar ou Juizado da Infância com a Comum!',
      'Crime de uso de documento falso compete à Justiça do local onde o documento foi EFETIVAMENTE APRESENTADO/USADO, não importando onde foi falsificado (e se foi falsificado/usado perante órgão federal, Justiça Federal).',
    ],
    pegadinhasComparadas: [
      {
        certo: 'A competência do Tribunal do Júri prevalece sobre o foro privilegiado previsto exclusivamente na Constituição Estadual (SV 45 STF).',
        pegadinha: 'Dizer que o Tribunal do Júri prevalece até sobre o foro previsto na Constituição Federal (como Presidente ou Deputado Federal no STF — errado!).',
      },
      {
        certo: 'No estelionato praticado por transferência eletrônica ou depósito bancário, a competência é do juízo do local do domicílio da vítima.',
        pegadinha: 'Fixar a competência na cidade da agência bancária da conta recebedora do estelionatário (regra antiga superada pelo Art. 70 § 4º!).',
      },
    ],
    miniQuizFixacao: [
      {
        pergunta: 'Em caso de conexão probatória entre um tráfico estadual e um descaminho de competência da Justiça Federal, quem julga os dois crimes juntos (Súmula 122 STJ)?',
        opcoes: [
          'A Justiça Federal.',
          'A Justiça Estadual, por ter crime mais grave.',
          'Cada justiça julga separadamente seu respectivo delito.',
        ],
        corretaIndex: 0,
        explicacao: 'Súmula 122 do STJ: na conexão entre crime federal e estadual, prevalece a Justiça Federal unificando ambos.',
      },
      {
        pergunta: 'Vítima residente em São Luís/MA cai em golpe de falso boleto/PIX cuja conta beneficiária está em Curitiba/PR. Pela redação atual do Art. 70 § 4º do CPP, o processo corre em:',
        opcoes: [
          'São Luís/MA (domicílio da vítima).',
          'Curitiba/PR (local da agência recebedora).',
          'Brasília/DF (justiça federal preventiva).',
        ],
        corretaIndex: 0,
        explicacao: 'Lei 14.155/21 alterou o Art. 70 § 4º do CPP fixando a competência no domicílio da vítima para estelionato por transferência/depósito/cheque.',
      },
    ],
  },

  'cpp-provas-reconhecimento-226': {
    secoesDoutrina: [
      {
        titulo: '1. Provas Ilícitas (Art. 157 CPP), Frutos da Árvore Envenenada e Busca Pessoal/Domiciliar',
        conteudo:
          'São inadmissíveis as provas ilícitas (violam norma constitucional ou legal material) e suas derivadas ("Teoria dos Frutos da Árvore Envenenada" — Art. 157 § 1º), SALVO duas exceções expressas no CPP: (1) Fonte Independente (quando não houver nexo de causalidade entre a prova ilícita e a nova prova); (2) Descoberta Inevitável (quando a prova seria inevitavelmente descoberta por atos típicos de investigação de rotina). Além disso, a doutrina admite a prova ilícita “pro reo” (só em favor do réu, para provar a inocência).',
        pontosChave: [
          'Busca Pessoal / Revista sem mandado (Art. 244 CPP — Jurisprudência STJ): Exige FUNDADA SUSPEITA concreta e objetiva de ocultação de arma proibida ou objetos ilícitos — mero "nervosismo", "atitude suspeita" genérica ou denúncia anônima isolada NÃO legitima busca pessoal nem domiciliar!',
          'Ingresso em Domicílio por Flagrante (STF Tema 280 — RE 603.616): A entrada forçada em domicílio sem mandado judicial SÓ é lícita quando amparada em FUNDADAS RAZÕES prévias, devidamente justificadas a posteriori, sob pena de responsabilidade e nulidade de todas as provas apreendidas.',
          'Consentimento do morador em domicílio (STJ): Deve ser livre, consciente e preferencialmente registrado em vídeo/áudio ou por escrito; ônus da prova do consentimento é do Estado!',
        ],
      },
      {
        titulo: '2. Reconhecimento Pessoal/Fotográfico (Art. 226 CPP — Virada do STJ) e Exame Pericial',
        conteudo:
          'VIRADA JURISPRUDENCIAL OBRIGATÓRIA DO STJ (HC 598.886 / REsp 1.953.602): O procedimento do Art. 226 do CPP deixou de ser "mera recomendação" e passou a ser NORMA COGENDA (obrigatória), sob pena de NULIDADE do reconhecimento! Passos obrigatórios do Art. 226: (1) Pessoa que vai reconhecer descreve previamente o suspeito antes de vê-lo; (2) O suspeito é colocado AO LADO de outras pessoas com características físicas semelhantes (jamais sozinho ou apenas uma foto "show-up" de WhatsApp!); (3) Lavratura de auto pormenorizado assinado pela autoridade, reconhecedor e duas testemunhas.',
        pontosChave: [
          'Reconhecimento fotográfico ou por WhatsApp SEM alinhamento com semelhantes é NULO como prova única de condenação e NÃO pode ser convalidado em juízo apenas pela confirmação da vítima (efeito indutivo da memória falsa!).',
          'Livre Convencimento Motivado (Art. 155 CPP): O juiz NÃO pode fundamentar condenação EXCLUSIVAMENTE nos elementos colhidos no inquérito policial, ressalvadas as provas cautelares, não repetíveis e antecipadas (ex: exame de corpo de delito necroscópico, interceptação telefônica).',
          'Reconhecimento irregular também não basta para decretar a prisão preventiva.',
        ],
      },
    ],
    exemploAplicado: {
      titulo: 'Casos Policiais — Art. 226 CPP, Tema 280 STF e Busca em Celular',
      cenario:
        'Em abordagem de rotina sem fundada suspeita concreta, policiais pegam o celular destravado do abordado e leem mensagens do WhatsApp, além de enviar sua foto isolada no WhatsApp da vítima para reconhecimento.',
      analisePassoAPasso: [
        '1º — Acesso a dados de aparelho celular apreendido SEM autorização judicial prévia é PROVA ILÍCITA (STJ/STF, salvo urgência excepcionalíssima justificada para evitar destruição iminente no momento do crime).',
        '2º — Envio de fotografia única sem alinhamento e sem descrição prévia viola o Art. 226 do CPP e anula o reconhecimento.',
      ],
      conclusaoBanca: 'Acesso sem ordem judicial ao WhatsApp e "reconhecimento" por foto isolada são nulos como provas.',
    },
    jurisprudenciaVinculada: [
      'STF Tema 280 (RE 603.616): Entrada forçada em domicílio sem mandado judicial só é lícita diante de fundadas razões objetivas prévias de flagrante delito.',
      'STJ HC 598.886 / Art. 226 CPP: Inobservância das formalidades do Art. 226 torna inválido o reconhecimento de pessoas, inclusive fotográfico.',
      'STF Súmula Vinculante 14: É direito do defensor, no interesse do representado, ter acesso amplo aos elementos de prova já documentados em procedimento investigatório (não inclui diligências em andamento não documentadas!).',
    ],
    mnemonicos: [
      {
        sigla: 'EXCEÇÕES À PROVA DERIVADA (Art. 157): Fonte Independente · Descoberta Inevitável',
        significado: 'Quando uma prova derivada não é contaminada pela ilícita originária',
        aplicacao: 'Decore as duas únicas exceções literais do § 1º do Art. 157 do CPP.',
      },
      {
        sigla: 'ART. 226 CPP: Descrever Antes + Alinhar Semelhantes + Auto c/ 2 Testemunhas',
        significado: 'Rito obrigatório no reconhecimento pessoal ou fotográfico',
        aplicacao: 'Foto isolada de álbum/WhatsApp ("show-up") gera nulidade absoluta no STJ.',
      },
    ],
    dicasProva: [
      'Confissão do réu NÃO supre a obrigatoriedade do exame de corpo de delito nos crimes que deixam vestígios (Art. 158 CPP)! Se os vestígios desapareceram, admite-se exame indireto ou prova testemunhal (Art. 167 CPP).',
      'Interceptação Telefônica (Lei 9.296/96): SOMENTE por ordem judicial + indícios razoáveis de autoria + único meio disponível (subsidiariedade) + crime punido com RECLUSÃO (nunca detenção!); prazo de 15 dias prorrogável sucessivamente por iguais períodos enquanto indispensável.',
    ],
    pegadinhasComparadas: [
      {
        certo: 'Pela jurisprudência do STJ, o rito do Art. 226 do CPP é garantia mínima obrigatória, acarretando nulidade quando violado.',
        pegadinha: 'Afirmar que as formalidades do Art. 226 do CPP são mera recomendação legal sem consequência de nulidade.',
      },
      {
        certo: 'A Súmula Vinculante 14 assegura ao advogado acesso às provas já documentadas no IP, não às diligências sigilosas ainda em curso.',
        pegadinha: 'Dizer que a SV 14 obriga o delegado a avisar o advogado com antecedência sobre interceptação telefônica ou busca pendente.',
      },
    ],
    miniQuizFixacao: [
      {
        pergunta: 'Para o STF (Tema 280) e o STJ, o ingresso policial em residência sem mandado judicial e sem consentimento válido do morador exige:',
        opcoes: [
          'Fundadas razões concretas e prévias que indiquem situação de flagrante delito no interior do imóvel.',
          'Denúncia anônima isolada associada à atitude nervosa do morador na calçada.',
          'Suspeita subjetiva decorrente da fama pregressa de tráfico no bairro.',
        ],
        corretaIndex: 0,
        explicacao: 'Exigem-se fundadas razões concretas e objetivas prévias à invasão domiciliar; achado posterior ("fishing expedition") não convalida entrada ilegal.',
      },
      {
        pergunta: 'Nos crimes materiais que deixam vestígios, se o investigado confessar espontaneamente todo o delito na delegacia:',
        opcoes: [
          'O exame de corpo de delito continua sendo indispensável e não pode ser suprido pela confissão.',
          'Dispensa-se o exame de corpo de delito pela força probatória da confissão qualificada.',
          'O exame pericial torna-se facultativo se houver duas testemunhas presenciais mesmo com os vestígios intactos.',
        ],
        corretaIndex: 0,
        explicacao: 'Art. 158 do CPP: quando a infração deixar vestígios, será indispensável o exame de corpo de delito, direto ou indireto, não podendo supri-lo a confissão.',
      },
    ],
  },

  'cpp-recursos-habeas-corpus-nulidades': {
    secoesDoutrina: [
      {
        titulo: '1. Nulidades Processuais (Arts. 563 a 573 CPP) — Princípio do Prejuízo',
        conteudo:
          'O processo penal brasileiro é regido pelo princípio fundamental "Pas de nullité sans grief" (Art. 563 CPP): NENHUM ato será declarado nulo se da nulidade não resultar PREJUÍZO para a acusação ou para a defesa! Nulidade ABSOLUTA viola interesse público/garantia constitucional fundamental (pode ser reconhecida de ofício a qualquer tempo, mesmo após trânsito em julgado via revisão criminal/HC em favor do réu). Nulidade RELATIVA viola norma infraconstitucional de interesse preponderante das partes (exige arguição no momento oportuno sob pena de PRECLUSÃO e prova do prejuízo).',
        pontosChave: [
          'Súmula 160 STF: É NULA a decisão do Tribunal que acolhe, contra o réu, nulidade não arguida no recurso da acusação, ressalvados os casos de recurso de ofício.',
          'Súmula 523 STF: A falta de defesa gera nulidade ABSOLUTA; a sua deficiência só o anulará se houver prova de prejuízo para o réu!',
          'Nenhuma das partes poderá arguir nulidade a que haja dado causa, ou para que tenha concorrido (Art. 565 CPP — vedação ao comportamento contraditório / nemo auditur propriam turpitudinem allegans).',
        ],
      },
      {
        titulo: '2. Principais Recursos em Espécie & Habeas Corpus (Arts. 574 a 667 CPP)',
        conteudo:
          'Prazos recursais essenciais: APELAÇÃO (Art. 593) = 5 dias para interpor (+ 8 dias para razões); no JECrim = 10 dias já com razões; RECURSO EM SENTIDO ESTRITO — RESE (Art. 581) = 5 dias para interpor (+ 2 dias para razões; cabe contra decisão que rejeita denúncia/queixa, pronuncia réu no Júri, concede ou nega fiança, concede liberdade provisória!); EMBARGOS DE DECLARAÇÃO = 2 dias no CPP comum e 5 dias no JECrim; EMBARGOS INFRINGENTES E DE NULIDADE = 10 dias, PRIVATIVOS DA DEFESA quando decisão de 2º grau não for unânime desfavorável ao réu!',
        pontosChave: [
          'Habeas Corpus (Art. 647 CPP / Art. 5º LXVIII CF): protege exclusivamente a LIBERDADE DE LOCOMOÇÃO (não cabe para pena de multa isolada, suspensão da CNH ou perda de cargo público — Súmulas 693 e 694 do STF!). Admite impetração sem advogado e por qualquer pessoa.',
          'Princípio da Fungibilidade Recursal (Art. 579 CPP): salvo má-fé, a parte não será prejudicada pela interposição de um recurso por outro — desde que observado o prazo do recurso correto (jurisprudência majoritária exige ausência de erro grosseiro/tempestividade!).',
          'Vedação à "Reformatio in Pejus" (Art. 617 CPP): em recurso EXCLUSIVO da defesa, o tribunal NÃO pode agravar a situação do réu (nem mesmo para reconhecer nulidade absoluta desfavorável não recorrida pelo MP — Súmula 160 STF!).',
          'Contra impronúncia e absolvição sumária no júri cabe apelação (art. 416), e não RESE.',
          'Revisão criminal: ação exclusiva da defesa, sem prazo, cabível até depois da morte do condenado.',
          'Punição disciplinar militar: o habeas corpus só examina a legalidade, e não o mérito (CF, art. 142, § 2º). Extinta a pena privativa de liberdade, não cabe habeas corpus (Súmula 695 do STF).',
        ],
      },
    ],
    exemploAplicado: {
      titulo: 'Casos Processuais — Defesa Deficiente vs Falta de Defesa & HC contra Pena de Multa',
      cenario:
        'Advogado constituído apresenta alegações finais curtas com apenas duas laudas, mas o réu é condenado; posteriormente, outro advogado impetra Habeas Corpus exclusivamente para cancelar pena de multa já que não havia risco de prisão.',
      analisePassoAPasso: [
        '1º — Súmula 523 STF: deficiência da defesa só anula o processo se provado efetivo PREJUÍZO ao réu (ao contrário da ausência total de defesa, que é nulidade absoluta).',
        '2º — Súmula 693 STF: NÃO cabe Habeas Corpus contra decisão condenatória a pena de multa ou em processo sem risco à liberdade de locomoção.',
      ],
      conclusaoBanca: 'Súmula 523 e Súmula 693 do STF resolvem integralmente as duas armadilhas.',
    },
    jurisprudenciaVinculada: [
      'STF Súmula 523: Falta de defesa = nulidade absoluta; deficiência = nulidade relativa (exige prova de prejuízo).',
      'STF Súmula 693 e Súmula 695: Não cabe HC quando já extinta a pena privativa de liberdade ou contra imposição exclusiva de pena pecuniária.',
      'STF Súmula 160: Vedação ao reconhecimento de nulidade em desfavor do réu sem recurso do MP ("reformatio in pejus" indireta também proibida!).',
    ],
    mnemonicos: [
      {
        sigla: 'APELAÇÃO = 5d (+8) · RESE = 5d (+2) · ED = 2d · EMB. INFRINGENTES = 10d (SÓ DEFESA)',
        significado: 'Tabela de prazos e legitimidade recursal no CPP',
        aplicacao: 'Lembre-se que no JECrim a Apelação tem 10 dias já com razões e os Embargos de Declaração têm 5 dias.',
      },
      {
        sigla: 'SÚMULA 523 STF: FALTA = ABSOLUTA · DEFICIÊNCIA = PREJUÍZO',
        significado: 'Regime de nulidades na atuação defensiva',
        aplicacao: 'Use para não trocar um conceito pelo outro.',
      },
    ],
    dicasProva: [
      'Recurso em Sentido Estrito (RESE): cabe da decisão que REJEITA a denúncia (Art. 581, I) e da sentença de PRONÚNCIA (IV). Atenção: da sentença de IMPRONÚNCIA ou ABSOLVIÇÃO SUMÁRIA no Júri cabe APELAÇÃO (Art. 416 CPP — alterado pela reforma do Júri!).',
      'Revisão Criminal (Art. 621 CPP): ação autônoma exclusiva da DEFESA (não existe revisão criminal pró-sociedade em desfavor do réu!) e NÃO tem prazo limite — pode ser ajuizada até depois da morte do condenado!',
    ],
    pegadinhasComparadas: [
      {
        certo: 'Da decisão de impronúncia ou absolvição sumária no procedimento do Júri cabe Apelação (Art. 416 CPP); da pronúncia cabe RESE.',
        pegadinha: 'Afirmar que da decisão de impronúncia cabe Recurso em Sentido Estrito (texto antigo do CPP revogado em 2008!).',
      },
      {
        certo: 'Os Embargos Infringentes e de Nulidade são recurso exclusivo da defesa diante de acórdão não unânime desfavorável.',
        pegadinha: 'Dizer que o Ministério Público pode opor Embargos Infringentes contra acórdão que absolveu o réu por maioria de votos (2x1).',
      },
    ],
    miniQuizFixacao: [
      {
        pergunta: 'No procedimento do Tribunal do Júri, contra a sentença que IMPRONUNCIA o acusado ao término da 1ª fase cabe:',
        opcoes: [
          'Apelação (Art. 416 do CPP).',
          'Recurso em Sentido Estrito.',
          'Protesto por Novo Júri.',
        ],
        corretaIndex: 0,
        explicacao: 'Art. 416 do CPP: contra sentença de impronúncia ou de absolvição sumária caberá Apelação (da pronúncia cabe RESE).',
      },
      {
        pergunta: 'Segundo a Súmula 693 do STF, contra sentença que condenou o réu exclusivamente à pena de multa, sem qualquer conversão ou risco à liberdade de ir e vir:',
        opcoes: [
          'Não cabe Habeas Corpus.',
          'Cabe Habeas Corpus preventivo de ofício pelo juiz.',
          'Cabe Mandado de Injunção criminal.',
        ],
        corretaIndex: 0,
        explicacao: 'O Habeas Corpus pressupõe ameaça direta ou indireta à liberdade de locomoção física, incabível em condenação exclusivamente pecuniária.',
      },
    ],
  },
};
