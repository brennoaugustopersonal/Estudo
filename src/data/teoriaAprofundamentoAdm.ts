import type { ConteudoAprofundadoTopico } from './teoriaAprofundamentoJuridico';

/**
 * APROFUNDAMENTO MANUAL — DIREITO ADMINISTRATIVO (7 TÓPICOS)
 */
export const TEORIA_APROFUNDAMENTO_ADM: Record<string, ConteudoAprofundadoTopico> = {
  'organizacao-administrativa-indireta': {
    secoesDoutrina: [
      {
        titulo: '1. Desconcentração vs Descentralização e Autarquias / Fundações',
        conteudo:
          'Desconcentração é distribuição interna de competências dentro da mesma pessoa jurídica (cria ÓRGÃOS públicos sem personalidade jurídica, com vínculo de HIERARQUIA/subordinação, ex: Delegacia-Geral dentro da Secretaria de Segurança). Descentralização é transferência de atividade a outra pessoa física ou jurídica (gera PESSOAS JURÍDICAS distintas, sem hierarquia — apenas VINCULAÇÃO / tutela / controle finalístico). Na Administração Indireta (FASE: Fundações, Autarquias, Sociedades de Economia Mista e Empresas Públicas), todas possuem personalidade jurídica própria, patrimônio e autonomia administrativa.',
        pontosChave: [
          'Criação por lei específica (Art. 37, XIX CF/88): Autarquia é CRIADA diretamente por lei específica; Fundação Pública, Empresa Pública e Sociedade de Economia Mista têm criação AUTORIZADA por lei específica (dependendo do registro dos atos constitutivos).',
          'Autarquias têm personalidade jurídica de Direito Público, bens públicos impenhoráveis, imunidade tributária recíproca (Art. 150 § 2º CF) e regime de precatórios.',
          'O controle da entidade pelo ente que a criou é de finalidade (supervisão), dentro do que a lei prevê. Não há recurso hierárquico comum contra ato de autarquia: o recurso ao ministério só cabe se a lei o previr (recurso hierárquico impróprio).',
        ],
      },
      {
        titulo: '2. Empresas Estatais (EP vs SEM) e Consórcios Públicos (Lei 11.107/05)',
        conteudo:
          'Empresa Pública (ex: Caixa, Correios) e Sociedade de Economia Mista (ex: Banco do Brasil, Petrobras) possuem personalidade jurídica de DIREITO PRIVADO e regime celetista (empregados públicos concursados). Diferenças: (a) Forma societária: EP aceita qualquer forma admitida em direito (inclusive unipessoal); SEM é obrigatoriamente S.A. (Sociedade Anônima); (b) Capital: EP tem capital 100% público; SEM tem capital misto com maioria das ações com direito a voto pertencente ao Poder Público; (c) Foro na União: EP federal vai à Justiça Federal (Art. 109, I CF); SEM federal vai à Justiça ESTADUAL (Súmula 42 STJ / Súmula 556 STF), salvo interesse direto da União.',
        pontosChave: [
          'Agências Reguladoras (Lei 13.848/19): são autarquias em regime especial, com dirigentes em mandato fixo, estabilidade reforçada e autonomia técnica/decisória.',
          'Terceiro Setor (Paraestatais — OS, OSCIP, Sistema S): NÃO integram a Administração Pública Direta nem Indireta; atuam em colaboração via contrato de gestão (OS) ou termo de parceria (OSCIP).',
        ],
      },
    ],
    exemploAplicado: {
      titulo: 'Dois Casos — Criação de Autarquia e Foro da SEM Federal',
      cenario:
        'No primeiro caso, a União cria uma autarquia federal de pesquisa por decreto presidencial autônomo. No segundo, um motorista processa apenas uma Sociedade de Economia Mista federal por causa de um acidente de trânsito.',
      analisePassoAPasso: [
        '1º — Autarquia só nasce por LEI ESPECÍFICA (Art. 37, XIX CF), jamais por decreto presidencial.',
        '2º — Sociedade de Economia Mista federal não figura no Art. 109, I da CF/88: suas causas correm na Justiça Estadual, salvo se a União intervier no processo com interesse próprio.',
      ],
      conclusaoBanca: 'Criação da autarquia por decreto é inconstitucional; foro comum da SEM federal é a Justiça Estadual.',
    },
    jurisprudenciaVinculada: [
      'STF Súmula 556 e STJ Súmula 42: Compete à Justiça Comum Estadual processar e julgar causas em que é parte sociedade de economia mista (exceto justiça trabalhista/eleitoral ou intervenção da União).',
      'STF, RE 220.906 (Correios) e ADPF 387: estatal que presta serviço público essencial, sem concorrência e sem distribuir lucros, paga por precatórios. No Tema 253 (RE 599.628), o STF negou esse regime à sociedade de economia mista que concorre no mercado ou distribui lucros.',
    ],
    mnemonicos: [
      {
        sigla: 'DesCOncentração = Órgãos · DesCEntralização = Entidades',
        significado: 'O = Órgãos internos (hierarquia); E = Entidades com CNPJ próprio (controle finalístico)',
        aplicacao: 'Use para separar a delegação interna da criação de entidade da Administração Indireta.',
      },
      {
        sigla: 'FASE (Indireta) · EP = 100% + Qualquer + Federal · SEM = Misto + S.A. + Estadual',
        significado: 'Fundações, Autarquias, SEM e EP',
        aplicacao: 'Diferencia capital, forma societária e competência judicial em segundos.',
      },
    ],
    dicasProva: [
      'Não existe subordinação hierárquica entre Ministério e Autarquia — há apenas tutela administrativa (supervisão ministerial / controle finalístico).',
      'Fundação Pública pode ter personalidade de direito público ("autarquia fundacional", criada por lei) ou direito privado (autorizada por lei).',
    ],
    pegadinhasComparadas: [
      {
        certo: 'A desconcentração distribui competências dentro da mesma pessoa jurídica, criando órgãos subordinados hierarquicamente.',
        pegadinha: 'Afirmar que a criação de delegacias ou ministérios caracteriza descentralização administrativa por serviços.',
      },
      {
        certo: 'A sociedade de economia mista reveste-se obrigatoriamente da forma de sociedade anônima e tem causas comuns julgadas na Justiça Estadual.',
        pegadinha: 'Dizer que a SEM pode adotar qualquer forma societária e possui foro na Justiça Federal igual à Empresa Pública.',
      },
    ],
    miniQuizFixacao: [
      {
        pergunta: 'No plano federal, qual entidade da Administração Indireta exige LEI ESPECÍFICA que a CRIA diretamente (e não apenas autoriza)?',
        opcoes: ['Autarquia.', 'Empresa Pública.', 'Sociedade de Economia Mista.'],
        corretaIndex: 0,
        explicacao: 'Pelo Art. 37, XIX da CF/88, somente a autarquia é criada diretamente por lei específica.',
      },
      {
        pergunta: 'Organizações Sociais (OS) e OSCIPs pertencem à:',
        opcoes: [
          'Esfera privada do Terceiro Setor (entidades paraestatais), fora da Administração Direta e Indireta.',
          'Administração Indireta na modalidade de fundações governamentais.',
          'Administração Direta mediante desconcentração por colaboração.',
        ],
        corretaIndex: 0,
        explicacao: 'OS e OSCIPs são entidades privadas sem fins lucrativos que cooperam com o Estado sem integrar a Administração Pública.',
      },
    ],
  },

  'responsabilidade-civil-estado': {
    secoesDoutrina: [
      {
        titulo: '1. Teoria do Risco Administrativo (Art. 37, § 6º CF/88) e Dupla Garantia',
        conteudo:
          'As pessoas jurídicas de direito público e as de direito privado prestadoras de serviços públicos responderão pelos danos que seus agentes, nessa qualidade, causarem a terceiros, assegurado o direito de regresso contra o responsável nos casos de dolo ou culpa. Para o Estado, a responsabilidade por conduta COMISSIVA é OBJETIVA (dispensa prova de dolo ou culpa, bastando Conduta + Dano + Nexo Causal). Para o agente público na ação regressiva, a responsabilidade é SUBJETIVA (exige dolo ou culpa).',
        pontosChave: [
          'Teoria da Dupla Garantia (STF RE 1.027.633 — Tema 940): O particular lesado deve acionar o Estado (e não diretamente o policial ou servidor), ressalvado o regresso estatal contra o agente.',
          'Concessionárias de serviço público (ex: ônibus, rodovia pedagiada): respondem OBJETIVAMENTE tanto perante usuários quanto perante NÃO usuários do serviço (STF RE 591.874).',
        ],
      },
      {
        titulo: '2. Omissão Estatal, Excludentes e Casos Policiais (STF)',
        conteudo:
          'Na responsabilidade por OMISSÃO genérica (falha geral de policiamento/manutenção), a doutrina majoritária e o STJ adotam a teoria SUBJETIVA da culpa do serviço ("faute du service"), exigindo prova de que o serviço não funcionou, funcionou mal ou tardiamente, quando era exigível agir. O STF aplica o art. 37, § 6º, também à omissão, mas só quando havia dever específico de agir e ele foi descumprido (RE 841.526). Na omissão ESPECÍFICA — quando o Estado tem o dever especial de custódia sobre pessoas ou coisas (preso que morre ou se suicida na cela, custodiado assassinado em delegacia, paiol militar que explode) — a responsabilidade do Estado é OBJETIVA pela teoria do risco administrativo!',
        pontosChave: [
          'Excludentes do nexo causal (afastam a responsabilidade estatal): Caso fortuito ou força maior, culpa EXCLUSIVA da vítima e fato exclusivo de terceiro.',
          'Culpa CONCORRENTE da vítima: NÃO exclui a responsabilidade do Estado; apenas atenua (reduz proporcionalmente) o valor da indenização.',
          'Prescrição contra a Fazenda Pública: 5 anos (Decreto 20.910/32 e Tema 553 STJ). Ação de regresso do Estado em improbidade/civil: prescritível, salvo ressarcimento decorrente de improbidade dolosa (Tema 897 STF).',
          'Risco integral, sem excludentes: dano nuclear, dano ambiental (STJ) e atentado ou ato de guerra contra aeronave brasileira.',
          'Morte de preso (RE 841.526, Tema 592 do STF): responsabilidade objetiva, salvo se o Estado provar que não podia evitar.',
        ],
      },
    ],
    exemploAplicado: {
      titulo: 'Casos Policiais de Responsabilidade Civil — Preso Custodiado e Perseguição',
      cenario:
        'Detento é morto dentro de cela superlotada de cadeia pública sem falha individual identificada de um carcereiro; em outra ocorrência, motorista em fuga atropela pedestre enquanto é perseguido à distância pela PRF sem disparo policial.',
      analisePassoAPasso: [
        '1º — Caso do preso morto na cela: dever de guarda e custódia gera responsabilidade OBJETIVA do Estado (STF Tema 592 — RE 841.526), salvo se provar que o suicídio/morte era absolutamente inevitável mesmo com vigilância adequada.',
        '2º — Caso do fugitivo sem participação direta da viatura: pode configurar fato exclusivo de terceiro se rompido o nexo causal com o ato policial regular.',
      ],
      conclusaoBanca: 'Morte de custodiado enseja responsabilidade objetiva estatal; culpa concorrente apenas mitiga o quantum indenizatório.',
    },
    jurisprudenciaVinculada: [
      'STF RE 841.526 (Tema 592): É objetiva a responsabilidade civil do Estado por morte de detento em estabelecimento prisional.',
      'STF RE 1.027.633 (Tema 940): A ação por danos causados por agente público deve ser ajuizada contra o Estado ou a pessoa jurídica prestadora de serviço público, sendo parte ilegítima o agente público.',
    ],
    mnemonicos: [
      {
        sigla: 'Estado = OBJETIVA (Risco Adm.) · Agente no Regresso = SUBJETIVA (Dolo/Culpa)',
        significado: 'Art. 37, § 6º CF/88 em dois planos distintos',
        aplicacao: 'O particular não precisa provar culpa do policial; o Estado precisa provar dolo ou culpa do policial no regresso.',
      },
    ],
    dicasProva: [
      'O Brasil adota o Risco Administrativo (admite excludentes), e NÃO o Risco Integral (que só se aplica excepcionalmente a dano nuclear, ambiental e atentados em aeronaves).',
      'Atos lícitos do Estado também podem gerar dever de indenizar se causarem dano anormal e específico ao particular.',
    ],
    pegadinhasComparadas: [
      {
        certo: 'Pela teoria do risco administrativo, a culpa exclusiva da vítima rompe o nexo causal e exclui a responsabilidade do Estado; a culpa concorrente só reduz a indenização.',
        pegadinha: 'Afirmar que a culpa concorrente da vítima exclui integralmente o dever do Estado de indenizar (na verdade, apenas reduz o valor).',
      },
      {
        certo: 'Pela tese da dupla garantia (Tema 940 STF), a vítima não pode propor a ação diretamente contra o agente público.',
        pegadinha: 'Dizer que o cidadão pode escolher processar diretamente o policial, o Estado ou ambos em litisconsórcio facultativo.',
      },
    ],
    miniQuizFixacao: [
      {
        pergunta: 'Em caso de suicídio ou homicídio de preso sob custódia em unidade prisional, o STF firmou que a responsabilidade do Estado é:',
        opcoes: [
          'Objetiva, em razão do dever específico de proteção e guarda do custodiado.',
          'Subjetiva genérica, cabendo à família provar dolo do diretor do presídio.',
          'Inexistente em qualquer hipótese de suicídio por culpa exclusiva da vítima.',
        ],
        corretaIndex: 0,
        explicacao: 'Tema 592 do STF: diante da custódia estatal, aplica-se a responsabilidade objetiva por inobservância do dever específico de proteção.',
      },
      {
        pergunta: 'Se a vítima contribuiu parcialmente para o acidente provocado por viatura oficial em velocidade incompatível (culpa concorrente), ocorre:',
        opcoes: [
          'Redução proporcional da indenização devida pelo Estado.',
          'Exclusão total da responsabilidade civil estatal.',
          'Responsabilidade subjetiva solidária direta do motorista com a vítima.',
        ],
        corretaIndex: 0,
        explicacao: 'Apenas a culpa exclusiva rompe o nexo causal; a culpa concorrente reduz o valor indenizatório.',
      },
    ],
  },

  'agentes-publicos-processo-administrativo': {
    secoesDoutrina: [
      {
        titulo: '1. Classificação dos Agentes Públicos e Provimento Originário/Derivado',
        conteudo:
          'Agentes públicos dividem-se em: (1) Agentes Políticos (cúpula governamental e membros de Poder — Presidente, Governadores, Prefeitos, Parlamentares, Magistrados e Membros do MP); (2) Servidores Estatais (estatutários em cargos públicos + empregados públicos celetistas + temporários do Art. 37, IX); (3) Particulares em colaboração com o Poder Público (mesários, jurados, concessionários, notários/registradores). Provimento originário ocorre exclusivamente via NOMEAÇÃO (única forma que preenche cargo sem vínculo anterior). Provimentos derivados: Promoção, Readaptação, Reversão, Aproveitamento, Reintegração e Recondução.',
        pontosChave: [
          'Súmula Vinculante 43 STF: É INCONSTITUCIONAL toda modalidade de provimento que propicie ao servidor investir-se, sem prévia aprovação em concurso, em cargo que não integra a carreira na qual anteriormente investido (veda ascensão/transposição).',
          'Vacância não punitiva por incapacidade permanente vs Readaptação: havendo compatibilidade de funções, o servidor com limitação física/mental é READAPTADO (Art. 37, § 13 CF — EC 103/19).',
        ],
      },
      {
        titulo: '2. Processo Administrativo Disciplinar (PAD), Sindicância e Súmulas do STJ/STF',
        conteudo:
          'Sindicância pode resultar em arquivamento, penalidade leve (advertência ou suspensão até 30 dias) ou instauração de PAD. Para suspensão superior a 30 dias, demissão, cassação de aposentadoria/disponibilidade ou destituição de cargo em comissão, o PAD é OBRIGATÓRIO. Fases do PAD: Instauração (portaria), Inquérito Administrativo (instrução, defesa e relatório) e Julgamento. O direito administrativo consagra ampla defesa e contraditório, permitindo que a sindicância meramente investigativa prescinda de contraditório prévio (procedimento inquisitorial preparatório).',
        pontosChave: [
          'Súmula Vinculante 5 STF: A falta de defesa técnica por advogado no processo administrativo disciplinar NÃO ofende a Constituição.',
          'Súmula 611 STJ: Desde que devidamente motivada e com amparo em investigação ou sindicância, é permitida a instauração de PAD com base em DENÚNCIA ANÔNIMA.',
          'Súmula 591 STJ: É permitida a prova emprestada no processo administrativo disciplinar, desde que devidamente autorizada pelo juízo competente e respeitados o contraditório e a ampla defesa.',
        ],
      },
    ],
    exemploAplicado: {
      titulo: 'Caso de PAD Policial — Denúncia Anônima, Defesa e Prova Emprestada',
      cenario:
        'Corregedoria recebe denúncia anônima apontando desvio de bens apreendidos por agente, realiza investigação preliminar e instaura PAD usando interceptação telefônica judicial emprestada com ciência ao acusado, que optou por se defender pessoalmente sem advogado.',
      analisePassoAPasso: [
        '1º — Súmula 611 STJ: denúncia anônima + averiguação prévia valida a instauração do PAD.',
        '2º — Súmula 591 STJ: interceptação judicial autorizada pelo juiz com contraditório no PAD é lícita como prova emprestada.',
        '3º — SV 5 STF: ausência de advogado no PAD não gera nulidade.',
      ],
      conclusaoBanca: 'Todo o procedimento disciplinar é plenamente válido e alinhado às súmulas dos tribunais superiores.',
    },
    jurisprudenciaVinculada: [
      'STF Súmula Vinculante 5: A falta de defesa técnica por advogado no PAD não ofende a Constituição.',
      'STJ Súmula 591 e Súmula 611: Legitimidade da prova emprestada judicialmente autorizada e da instauração de PAD pós-sindicância de denúncia anônima.',
      'STJ Súmula 650: A autoridade administrativa não dispõe de discricionariedade para aplicar ao servidor pena diversa de demissão quando caracterizadas as hipóteses do art. 132 da Lei 8.112/90.',
    ],
    mnemonicos: [
      {
        sigla: '4 Rs da Movimentação (PAD/Estatuto)',
        significado: 'Reintegração (demissão anulada) · Recondução (volta ao cargo anterior) · Readaptação (limitação física/mental) · Reversão (volta do aposentado)',
        aplicacao: 'Evita qualquer troca entre retorno do demitido injustamente (reintegração) e retorno do aposentado (reversão).',
      },
    ],
    dicasProva: [
      'Independência entre esferas (Civil, Penal e Administrativa): só a absolvição penal por INEXISTÊNCIA DO FATO ou NEGATIVA DE AUTORIA vincula e afasta a esfera administrativa (absolvição por falta de provas NÃO impede punição no PAD!).',
      'Comissão do PAD: 3 servidores estáveis; o presidente deverá ser ocupante de cargo efetivo superior ou de mesmo nível, ou ter nível de escolaridade igual ou superior ao do indiciado.',
    ],
    pegadinhasComparadas: [
      {
        certo: 'A absolvição criminal por insuficiência de provas não impede a aplicação de pena demissória no PAD pelo mesmo fato.',
        pegadinha: 'Afirmar que qualquer absolvição na esfera criminal vincula automaticamente a instância administrativa.',
      },
      {
        certo: 'É lícita a instauração de PAD sem defesa técnica constituída por advogado (Súmula Vinculante 5 STF).',
        pegadinha: 'Dizer que o PAD é nulo de pleno direito se o servidor não tiver advogado ou defensor dativo constituído nos autos.',
      },
    ],
    miniQuizFixacao: [
      {
        pergunta: 'Servidor policial absolvido no juízo criminal por "ausência de provas suficientes para a condenação" (Art. 386, VII CPP):',
        opcoes: [
          'Ainda pode ser demitido no PAD caso exista resíduo administrativo comprovado nos autos.',
          'Tem direito automático à absolvição administrativa imediata e reintegração.',
          'Só pode sofrer pena de advertência após trânsito em julgado.',
        ],
        corretaIndex: 0,
        explicacao: 'Apenas a negativa de autoria ou inexistência material do fato no juízo penal vincula a instância administrativa.',
      },
      {
        pergunta: 'Assinale o provimento derivado que ocorre quando o servidor aposentado retorna à atividade por invalidez superada ou interesse da Administração:',
        opcoes: ['Reversão.', 'Reintegração.', 'Recondução.'],
        corretaIndex: 0,
        explicacao: 'Reversão = volta do aposentado ("velhinho que reverte à ativa"); Reintegração = retorno do demitido invalidado.',
      },
    ],
  },

  'adm-organizacao-administrativa': {
    secoesDoutrina: [
      {
        titulo: '1. Órgãos Públicos: Classificação Doutrinária e Teoria do Órgão',
        conteudo:
          'Pela Teoria do Órgão (ou da Imputação Volitiva, de Otto Gierke), a vontade do agente público é imputada diretamente à pessoa jurídica estatal, sem relação de mandato ou representação civil. Órgãos públicos não possuem personalidade jurídica própria, nem patrimônio autônomo — mas os órgãos independentes e autônomos possuem capacidade processual limitada (personalidade judiciária) para defender suas prerrogativas institucionais em juízo (ex: Mesas das Casas Legislativas, Ministério Público).',
        pontosChave: [
          'Quanto à posição estatal: Independentes (Presidência, STF, Congresso), Autônomos (Ministérios, Secretarias Estaduais), Superiores (Delegacias-Gerais, Coordenadorias) e Subalternos (Seções, Almoxarifados).',
          'Súmula 525 STJ: A Câmara de Vereadores não possui personalidade jurídica, apenas personalidade judiciária, somente podendo demandar em juízo para defender os seus direitos institucionais.',
          'Órgãos superiores têm poder de direção e decisão, mas não têm autonomia financeira.',
        ],
      },
      {
        titulo: '2. Administração Direta, Autárquica e Fundacional em Rede',
        conteudo:
          'A descentralização por outorga (ou por serviços) transfere por LEI a titularidade e a execução de determinado serviço público a pessoa jurídica de direito público criada especificamente para esse fim. Já a descentralização por delegação (colaboração) transfere apenas a EXECUÇÃO do serviço (sem transferir titularidade) a particulares via contrato de concessão/permissão ou ato administrativo unilateral (autorização), sempre sob fiscalização do poder concedente (Lei 8.987/95).',
        pontosChave: [
          'Outorga = via LEI + transfere titularidade e execução (Administração Indireta).',
          'Delegação = via CONTRATO ou ATO + transfere apenas execução por prazo determinado (concessionárias/permissionárias).',
        ],
      },
    ],
    exemploAplicado: {
      titulo: 'Casos de Imputação Volitiva e Personalidade Judiciária',
      cenario:
        'A Polícia Civil de um Estado (órgão da Administração Direta) firma contrato de limpeza em nome próprio e sofre ação de cobrança trabalhista proposta exclusivamente contra o CNPJ da delegacia regional.',
      analisePassoAPasso: [
        '1º — Delegacia/Polícia Civil é órgão público desconcentrado sem personalidade jurídica autônoma.',
        '2º — Quem responde patrimonialmente em juízo pelos atos do órgão é o ente federado (o Estado-membro), pela Teoria do Órgão.',
      ],
      conclusaoBanca: 'O ente federado é o sujeito passivo legítimo; órgãos subalternos não detêm personalidade jurídica.',
    },
    jurisprudenciaVinculada: [
      'STJ Súmula 525: Personalidade judiciária restrita à defesa de prerrogativas institucionais dos órgãos independentes/autônomos.',
      'CF/88 Art. 175: Delegação de serviços públicos mediante licitação na modalidade concorrência ou diálogo competitivo (Lei 14.133/21).',
    ],
    mnemonicos: [
      {
        sigla: 'OUTORGA = LEI + TITULARIDADE · DELEGAÇÃO = CONTRATO + EXECUÇÃO',
        significado: 'Diferenciação essencial entre criar entidade estatal e conceder serviço a empresa privada',
        aplicacao: 'Aplica-se diretamente nas questões do Cebraspe sobre descentralização.',
      },
    ],
    dicasProva: [
      'Imputação volitiva é sinônimo exato de Teoria do Órgão nas questões de Direito Administrativo.',
      'Consórcio Público com personalidade de direito público constitui "Associação Pública" (espécie de autarquia interfederativa).',
    ],
    pegadinhasComparadas: [
      {
        certo: 'Na descentralização por delegação contratual (concessão), o Poder Público mantém a titularidade do serviço e transfere somente a execução.',
        pegadinha: 'Afirmar que a concessão de rodovia transfere a titularidade definitiva do serviço público para a concessionária privada.',
      },
      {
        certo: 'Órgãos públicos subalternos não possuem personalidade jurídica própria nem autonomia financeira.',
        pegadinha: 'Atribuir personalidade jurídica de direito público autônoma às secretarias de segurança ou delegacias.',
      },
    ],
    miniQuizFixacao: [
      {
        pergunta: 'A teoria segundo a qual os atos praticados pelo agente público são atribuídos diretamente à pessoa jurídica estatal denomina-se:',
        opcoes: ['Teoria do Órgão (ou da Imputação Volitiva).', 'Teoria do Mandato Civil.', 'Teoria da Representação Legal.'],
        corretaIndex: 0,
        explicacao: 'A Teoria do Órgão supera as teorias civilistas do mandato e da representação, imputando diretamente a conduta ao ente estatal.',
      },
      {
        pergunta: 'A tutela (controle finalístico) que o Ministério supervisor exerce sobre uma autarquia caracteriza:',
        opcoes: [
          'Vinculação administrativa (controle finalístico), sem subordinação hierárquica.',
          'Relação de hierarquia e poder disciplinar direto sobre o dirigente autárquico.',
          'Desconcentração funcional temporária por ato ministerial.',
        ],
        corretaIndex: 0,
        explicacao: 'Entre Administração Direta e Indireta existe vinculação (tutela), jamais hierarquia.',
      },
    ],
  },

  'adm-agentes-publicos-8112': {
    secoesDoutrina: [
      {
        titulo: '1. Lei nº 8.112/1990 (Servidores Federais — PF / PRF / DEPEN): Posse, Exercício e Estágio',
        conteudo:
          'Nos concursos federais (Polícia Federal, PRF, Polícia Penal Federal), a Lei nº 8.112/90 regula o regime estatutário federal. Prazos clássicos: Posse = até 30 dias contados da publicação do ato de provimento (pode ser por procuração específica; se o nomeado não tomar posse, o ato é tornado SEM EFEITO — não é exoneração!). Exercício = até 15 dias contados da data da posse (ato personalíssimo, não admite procuração; se não entrar em exercício, o servidor será EXONERADO de ofício).',
        pontosChave: [
          'Não tomou POSSE em 30 dias → Ato de provimento tornado SEM EFEITO (nem chegou a ser servidor).',
          'Tomou posse, mas não entrou em EXERCÍCIO em 15 dias → EXONERAÇÃO de ofício.',
          'Estágio Probatório na 8.112/90 c/c CF/88: o STJ e o STF pacificaram que o prazo é de 36 MESES (3 anos), alinhado ao Art. 41 da Constituição (critérios de avaliação: Assiduidade, Disciplina, Capacidade de iniciativa, Produtividade e Responsabilidade — ASSI-DI-CA-PRO-RE).',
        ],
      },
      {
        titulo: '2. Penalidades, Prescrição Disciplinar e Acumulação Ilícita (Lei 8.112/90)',
        conteudo:
          'Penalidades disciplinares (Art. 127): Advertência, Suspensão (até 90 dias, convertível em multa de 50% por dia se houver conveniência para o serviço), Demissão, Cassação de aposentadoria/disponibilidade, Destituição de cargo em comissão e Destituição de função comissionada. Prescrição da ação disciplinar (Art. 142): 5 ANOS (demissão/cassação/destituição); 2 ANOS (suspensão); 180 DIAS (advertência). O prazo corre da data em que o fato se tornou CONHECIDO pela Administração (Súmula 635 STJ).',
        pontosChave: [
          'Súmula 635 STJ: Os prazos prescricionais do art. 142 da Lei 8.112/90 iniciam-se na data em que a autoridade competente para a abertura do processo administrativo tomar conhecimento do fato.',
          'Quando a infração disciplinar também constituir crime, aplicam-se os prazos de prescrição previstos na lei penal (Art. 142, § 2º), mesmo que não haja processo criminal em curso (STJ).',
          'Abertura de sindicância contraditória ou instauração de PAD INTERROMPE a prescrição até a decisão final por autoridade competente (por no máximo 140 dias de prazo legal do PAD, retomando o curso inteiro depois — Súmula 635/STJ).',
          'O PAD (60 + 60 dias) é obrigatório para suspensão acima de 30 dias, demissão, cassação e destituição.',
          'Afastamento preventivo: até 60 dias, prorrogáveis por igual prazo, sem prejuízo da remuneração.',
        ],
      },
    ],
    exemploAplicado: {
      titulo: 'Casos Lei 8.112/90 na PF/PRF — Posse sem Exercício e Prescrição de PAD',
      cenario:
        'Aprovado na PRF assina termo de posse via procurador com poderes específicos no 20º dia após a nomeação, mas deixa passar 20 dias sem comparecer à delegacia para entrar em exercício.',
      analisePassoAPasso: [
        '1º — A posse por procuração específica é perfeitamente válida (Art. 13, § 3º da Lei 8.112/90).',
        '2º — O prazo de exercício é improrrogável de 15 dias a contar da posse; decorrido o prazo sem entrada em exercício, ocorre EXONERAÇÃO de ofício (não é demissão nem ato sem efeito).',
      ],
      conclusaoBanca: 'Posse válida por procuração; perda do prazo de exercício gera exoneração de ofício.',
    },
    jurisprudenciaVinculada: [
      'STJ Súmula 635: Termo inicial da prescrição do PAD é a ciência da autoridade competente para instaurá-lo.',
      'STF / STJ Jurisprudência consolidada: Prazo do estágio probatório acompanha o prazo constitucional da estabilidade (3 anos / 36 meses).',
    ],
    mnemonicos: [
      {
        sigla: 'POSSE = 30d (Sem Efeito) · EXERCÍCIO = 15d (Exoneração)',
        significado: 'Prazos e consequências da Lei nº 8.112/90',
        aplicacao: 'Posse aceita procuração; Exercício é personalíssimo.',
      },
      {
        sigla: 'PRESCRIÇÃO PAD: 180d (Adv) · 2a (Susp) · 5a (Dem)',
        significado: 'Art. 142 da Lei 8.112/90',
        aplicacao: 'Contados da ciência da autoridade competente; interrupção única por até 140 dias.',
      },
    ],
    dicasProva: [
      'Diferencie Licença para capacitação (após cada quinquênio, por até 3 meses, remunerada, no interesse da Administração) vs Licença para tratar de interesses particulares (após estágio probatório, até 3 anos consecutivos, SEM remuneração).',
      'Cancelamento do registro das penalidades nos assentamentos: 3 anos (advertência) e 5 anos (suspensão), se não praticar nova infração.',
    ],
    pegadinhasComparadas: [
      {
        certo: 'A suspensão na Lei 8.112/90 não pode exceder 90 dias, podendo ser convertida em multa de 50% por dia de vencimento.',
        pegadinha: 'Dizer que o servidor que não toma posse é "demitido" ou "exonerado" (quem não toma posse tem a nomeação tornada SEM EFEITO).',
      },
      {
        certo: 'O prazo prescricional de 5 anos para demissão conta-se da data em que o fato se tornou conhecido pela Administração.',
        pegadinha: 'Afirmar que a prescrição do PAD sempre corre desde a data da ocorrência material do fato, mesmo que oculto da Administração.',
      },
    ],
    miniQuizFixacao: [
      {
        pergunta: 'No regime da Lei 8.112/90, se o candidato nomeado assinar o termo de posse e não entrar em exercício em 15 dias:',
        opcoes: [
          'Será exonerado de ofício do cargo.',
          'Terá o ato de provimento tornado sem efeito.',
          'Sofrerá pena disciplinar de demissão a bem do serviço público.',
        ],
        corretaIndex: 0,
        explicacao: 'Após a posse, o não exercício em 15 dias acarreta exoneração de ofício (sem caráter punitivo).',
      },
      {
        pergunta: 'Qual é o prazo prescricional administrativo da pena de suspensão na Lei nº 8.112/1990?',
        opcoes: ['2 anos.', '180 dias.', '5 anos.'],
        corretaIndex: 0,
        explicacao: 'Art. 142: 5 anos para demissão/cassação/destituição; 2 anos para suspensão; 180 dias para advertência.',
      },
    ],
  },

  'adm-bens-publicos-intervencao': {
    secoesDoutrina: [
      {
        titulo: '1. Classificação e Regime Jurídico dos Bens Públicos (Arts. 98 a 103 CC)',
        conteudo:
          'São bens públicos os pertencentes às pessoas jurídicas de direito público interno (União, Estados, DF, Municípios, Autarquias e Fundações Públicas de direito público). Dividem-se em: (1) Bens de Uso Comum do Povo (praças, ruas, rodovias, mares — abertos à coletividade, podendo ter uso remunerado como pedágios); (2) Bens de Uso Especial (afetados a repartições, viaturas policiais, delegacias, quartéis); (3) Bens Dominicais (sem destinação pública / desafetados — terras devolutas, imóveis vazios).',
        pontosChave: [
          'Atributos dos bens públicos: Inalienabilidade condicionada (uso comum e especial são inalienáveis enquanto afetados; dominicais podem ser alienados cumprindo lei + avaliação + licitação), Impenhorabilidade (execução via precatórios), Imprescritibilidade (Súmula 340 STF: não sofrem usucapião!) e Não Onerabilidade (não admitem penhor/hipoteca).',
          'Afetação e Desafetação: afetação pode ser expressa ou tácita (pelo simples uso público); desafetação de bens de uso comum/especial para dominicais exige lei ou ato administrativo conforme previsto em lei.',
          'A venda de imóvel da Administração direta depende também de autorização legislativa.',
        ],
      },
      {
        titulo: '2. Intervenção do Estado na Propriedade Privada (Art. 5º, XXIV e XXV CF)',
        conteudo:
          'As 6 modalidades clássicas dividem-se em restritivas (limitação administrativa, servidão administrativa, ocupação temporária, tombamento, requisição administrativa) e supressiva (desapropriação). Na REQUISIÇÃO ADMINISTRATIVA (Art. 5º, XXV CF), diante de PERIGO PÚBLICO IMINENTE (ex: policial precisa de veículo particular urgente em perseguição/resgate), a autoridade usa propriedade particular com indenização ULTERIOR (posterior), SE houver dano! Na DESAPROPRIAÇÃO comum (utilidade/necessidade pública ou interesse social), a indenização é PRÉVIA, JUSTA e EM DINHEIRO.',
        pontosChave: [
          'Desapropriação Sancionatória Confiscatória (Art. 243 CF/88): glebas com culturas ilegais de plantas psicotrópicas ou exploração de trabalho escravo são expropriadas SEM QUALQUER INDENIZAÇÃO (para reforma agrária/habitação popular) e todo bem apreendido pelo tráfico reverte para o FUNAD.',
          'Desapropriação-sanção urbana (Art. 182 § 4º III CF): paga com títulos da dívida pública (resgatáveis em até 10 anos). Rural p/ reforma agrária (Art. 184 CF): títulos da dívida agrária (TDA) em até 20 anos (salvo benfeitorias úteis e necessárias, pagas em dinheiro!).',
        ],
      },
    ],
    exemploAplicado: {
      titulo: 'Caso Operacional — Requisição Policial de Veículo em Perseguição',
      cenario:
        'Durante ocorrência com risco iminente de vida, agente da PRF requisita caminhonete particular estacionada para socorrer vítima em rodovia interditada, causando amassamento na lataria.',
      analisePassoAPasso: [
        '1º — Art. 5º, XXV CF/88: perigo público iminente legitima a requisição administrativa imediata sem ordem judicial.',
        '2º — A indenização na requisição é ULTERIOR (posterior) e condicionada à ocorrência de dano efetivo ao particular.',
      ],
      conclusaoBanca: 'Ato lícito com indenização posterior pelos danos comprovados na lataria.',
    },
    jurisprudenciaVinculada: [
      'STF Súmula 340: Desde a vigência do Código Civil, os bens dominicais, como os demais bens públicos, não podem ser adquiridos por usucapião.',
      'STJ Súmula 619: A ocupação indevida de bem público configura mera detenção, de natureza precária, insuscetível de retenção ou indenização por acessões e benfeitorias.',
    ],
    mnemonicos: [
      {
        sigla: 'REQUISIÇÃO = Perigo Iminente + Indenização ULTERIOR (se houver dano)',
        significado: 'Diferença-chave entre Requisição Administrativa e Ocupação Temporária / Desapropriação',
        aplicacao: 'Nunca confunda indenização prévia (desapropriação comum) com ulterior (requisição).',
      },
    ],
    dicasProva: [
      'Bens de uso comum e uso especial NÃO podem ser alienados diretamente sem antes passar pela desafetação para a categoria de bem dominical.',
      'Invasor de terreno público (STJ Súmula 619) possui mera detenção precária, sem direito a indenização ou retenção por benfeitorias.',
    ],
    pegadinhasComparadas: [
      {
        certo: 'Nenhum bem público — inclusive bem dominical sem destinação — pode ser adquirido por usucapião (Arts. 183 § 3º e 191 CF).',
        pegadinha: 'Afirmar que bens públicos dominicais, por estarem desafetados, ficam sujeitos à usucapião extraordinária.',
      },
      {
        certo: 'Na desapropriação para fins de reforma agrária (Art. 184 CF), a terra nua é paga em TDA, mas as benfeitorias úteis e necessárias são indenizadas em dinheiro.',
        pegadinha: 'Dizer que toda a indenização da desapropriação rural (incluindo benfeitorias úteis/necessárias) é paga em Títulos da Dívida Agrária.',
      },
    ],
    miniQuizFixacao: [
      {
        pergunta: 'Para atender perigo público iminente em rodovia federal, a autoridade utiliza propriedade particular privada. Trata-se de:',
        opcoes: [
          'Requisição administrativa, assegurada ao proprietário indenização ulterior se houver dano.',
          'Servidão administrativa perpétua, com indenização prévia em dinheiro.',
          'Limitação administrativa genérica, que jamais gera dever de indenizar.',
        ],
        corretaIndex: 0,
        explicacao: 'Art. 5º, XXV da CF/88: perigo iminente autoriza requisição com indenização posterior apenas se houver dano.',
      },
      {
        pergunta: 'Sobre os bens públicos classificados como dominicais, é correto afirmar que:',
        opcoes: [
          'São imprescritíveis e impenhoráveis, mas podem ser alienados observadas as exigências legais.',
          'São absolutamente inalienáveis em qualquer hipótese.',
          'Podem ser objeto de usucapião especial urbano após 5 anos.',
        ],
        corretaIndex: 0,
        explicacao: 'Bens dominicais são desafetados (logo alienáveis na forma da lei), mas continuam imprescritíveis e impenhoráveis.',
      },
    ],
  },

  'adm-processo-9784-controle-improbidade': {
    secoesDoutrina: [
      {
        titulo: '1. Processo Administrativo Federal (Lei nº 9.784/1999): Prazos, Competência e Decadência',
        conteudo:
          'A Lei nº 9.784/99 aplica-se de forma subsidiária aos processos administrativos federais sem rito próprio. Prazos-chave: (1) Decadência para a Administração ANULAR atos favoráveis aos administrados: 5 ANOS contados da data em que foram praticados, SALVO comprovada MÁ-FÉ (Art. 54); (2) Prazo de recurso administrativo: 10 DIAS (salvo disposição específica) e decisão do recurso em até 30 dias; (3) Impedimento vs Suspeição: impedimento é vício objetivo grave (interesse direto/parentesco até 3º grau/atuou como perito ou testemunha) com dever de comunicação imediata; suspeição é amizade íntima ou inimizade notória.',
        pontosChave: [
          'Proibição da delegação (CE-NO-RA — Art. 13): NÃO podem ser delegados: (a) Edição de atos de caráter NORMATIVO; (b) Decisão de RECURSOS administrativos; (c) Matérias de COMPETÊNCIA EXCLUSIVA do órgão ou autoridade.',
          'Motivação obrigatória (Art. 50): Atos que neguem/limitem direitos, imponham sanções, decidam recursos ou deixem de aplicar jurisprudência firmada. Admite motivação "aliunde" (per relationem — remissão a parecer anterior integrante do ato).',
        ],
      },
      {
        titulo: '2. Controle da Administração (Tribunais de Contas) & Nova Improbidade (Lei 14.230/21)',
        conteudo:
          'Controle interno integra cada Poder (Controladoria); Controle externo cabe ao Poder Legislativo com auxílio técnico do Tribunal de Contas (TCU / TCE — Art. 70 e 71 CF). Atenção à Súmula Vinculante 3 STF: nos processos perante o TCU assegura-se contraditório e ampla defesa quando da decisão puder resultar anulação ou revogação de ato administrativo que beneficie o interessado, EXCETUADA a apreciação da legalidade do ato de concessão INICIAL de aposentadoria, reforma e pensão (que é ato complexo). Pelo Tema 445 do STF, o Tribunal de Contas tem 5 anos, contados da chegada do processo, para julgar a legalidade. Passado esse prazo, o ato se considera registrado.',
        pontosChave: [
          'Lei de Improbidade (14.230/21): Dolo específico obrigatório em TODOS os tipos; fim da improbidade culposa; prescrição geral de 8 ANOS da ocorrência do fato; legitimidade ativa compartilhada (STF ADI 7042 devolveu legitimidade à Fazenda Pública além do MP!).',
          'Sanções de Improbidade pós-2021: Art. 9º (Enriquecimento ilícito) = suspensão direitos políticos até 14 anos; Art. 10 (Lesão ao erário) = até 12 anos; Art. 11 (Princípios — rol taxativo) = SEM suspensão de direitos políticos (apenas multa civil até 24x remuneração e proibição de contratar até 4 anos!).',
          'Os Tribunais de Contas auxiliam o Poder Legislativo no controle externo e não fazem parte do Judiciário. Sobre as contas do chefe do Executivo, emitem parecer prévio; as dos demais administradores, eles julgam.',
        ],
      },
    ],
    exemploAplicado: {
      titulo: 'Casos Lei 9.784/99 e Improbidade Pós-STF (CEBRASPE)',
      cenario:
        'Superintendente delega a um subordinado a decisão de recurso administrativo em processo de multa e, após 6 anos da concessão de vantagem pecuniária por erro da própria Administração sem má-fé do servidor, pretende anulá-la de ofício.',
      analisePassoAPasso: [
        '1º — Art. 13, II da Lei 9.784/99 (CE-NO-RA): é VEDADA a delegação da decisão de recursos administrativos.',
        '2º — Art. 54 da Lei 9.784/99: sem comprovada má-fé do destinatário, decai em 5 anos o direito da Administração anular atos favoráveis.',
      ],
      conclusaoBanca: 'A delegação do recurso é ilegal e operou-se a decadência administrativa quinquenal.',
    },
    jurisprudenciaVinculada: [
      'STF Tema 445: Os Tribunais de Contas estão sujeitos ao prazo de 5 anos para o julgamento da legalidade do ato de concessão inicial de aposentadoria, reforma ou pensão, a contar da chegada do processo à Corte de Contas (registro tácito após 5 anos).',
      'STF ADI 7042 / 7043: O Ministério Público e as pessoas jurídicas interessadas (Fazenda Pública) possuem legitimidade concorrente para propor ação de improbidade administrativa e celebrar ANPC.',
    ],
    mnemonicos: [
      {
        sigla: 'CE-NO-RA (Vedada Delegação Art. 13 Lei 9.784)',
        significado: 'Competência Exclusiva · atos NOrmativos · decisão de Recursos Administrativos',
        aplicacao: 'Use em questões literais sobre delegação e avocação administrativa.',
      },
      {
        sigla: 'IMPROBIDADE 2021: 14 · 12 · 0 (Suspensão de Direitos Políticos)',
        significado: 'Art. 9º até 14a · Art. 10 até 12a · Art. 11 = ZERO (não suspende direitos políticos)',
        aplicacao: 'Memorize que a reforma de 2021 retirou a suspensão de direitos políticos do Art. 11.',
      },
    ],
    dicasProva: [
      'No processo administrativo (Lei 9.784/99), cabe "reformatio in pejus" no recurso administrativo, desde que o recorrente seja previamente cientificado para formular alegações (Art. 64, parágrafo único) — diferente da Revisão do Art. 65 (que PROÍBE agravamento da sanção!).',
      'Desistência do interessado no processo administrativo NÃO impede o prosseguimento se a Administração julgar que o interesse público assim o exige.',
    ],
    pegadinhasComparadas: [
      {
        certo: 'Na Lei 9.784/99, o recurso administrativo admite agravamento da situação do recorrente (reformatio in pejus) mediante ciência prévia; já a revisão punitiva proíbe agravamento.',
        pegadinha: 'Confundir recurso (Art. 64) com revisão sancionatória (Art. 65) e dizer que o recurso administrativo jamais pode agravar a sanção.',
      },
      {
        certo: 'Na improbidade administrativa contra princípios da Administração (Art. 11 pós-2021), não se aplica suspensão dos direitos políticos.',
        pegadinha: 'Aplicar suspensão de direitos políticos de 3 a 5 anos para violação de princípios do Art. 11 (regra antiga revogada!).',
      },
    ],
    miniQuizFixacao: [
      {
        pergunta: 'Segundo a Lei nº 9.784/1999, NÃO pode ser objeto de delegação administrativa:',
        opcoes: [
          'A edição de atos de caráter normativo e a decisão de recursos administrativos.',
          'A prática de atos ordinatórios de expediente interno.',
          'A instrução inicial de requerimento protocolado em outro setor.',
        ],
        corretaIndex: 0,
        explicacao: 'CE-NO-RA (Art. 13): Competência exclusiva, atos normativos e decisão de recursos administrativos são indelegáveis.',
      },
      {
        pergunta: 'Após a Lei nº 14.230/2021 e o julgamento das ADIs 7042/7043 pelo STF, a ação de improbidade administrativa:',
        opcoes: [
          'Exige dolo específico em todos os tipos e pode ser proposta pelo MP ou pelo ente público lesado.',
          'É exclusiva do Ministério Público e admite modalidade culposa no Art. 10.',
          'Prescreve em 5 anos contados do término do mandato eletivo.',
        ],
        corretaIndex: 0,
        explicacao: 'Todas as modalidades exigem dolo específico, prescrevem em 8 anos e têm legitimidade ativa do MP e da Fazenda Pública.',
      },
    ],
  },
};
