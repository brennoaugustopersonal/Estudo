import type { ModuloDisciplinaTeoria, TopicoTeoriaItem } from './teoriaCompleta';

/**
 * Núcleo curado a partir do edital PCMA 2026 para disciplinas que não existiam
 * como módulos próprios no acervo. O objetivo é cobrir os grandes blocos do
 * item 7.1 sem transformar edital verticalizado em lista seca: cada tópico
 * traz explicação, exemplo aplicado, pegadinha e fixação.
 */
export const TEORIA_NOVOS_MODULOS_PCMA_2026: ModuloDisciplinaTeoria[] = [
  {
    id: 'direito-digital-civil-agrario-ambiental',
    nome: 'Direito Digital, Civil, Processual Civil, Agrário e Ambiental',
    sigla: 'DIG/CIV/AGR/AMB',
    concursosAlvo: ['pcma-investigador'],
    descricao:
      'Núcleo do Grupo I da prova PCMA Delegado 2026: direito digital, responsabilidade civil, negócios jurídicos, processo civil, reforma agrária, contratos agrários, terras indígenas/quilombolas e responsabilidade ambiental.',
    topicos: [
      {
        id: 'direito-digital-lgpd-marco-civil-iag',
        titulo: 'Direito Digital: LGPD, Marco Civil da Internet e Inteligência Artificial',
        subtitulo: 'Fiscalização da ANPD, registros de conexão/acesso e limites probatórios da IAG',
        artigosOuFundamentos: [
          'LGPD: atuação fiscalizatória da ANPD e dever de colaboração dos agentes regulados',
          'Marco Civil da Internet: registros de conexão por 1 ano e registros de acesso a aplicações por 6 meses, sob sigilo e ambiente controlado',
          'STJ: relatório produzido por inteligência artificial generativa exige racionalidade, controle e fundamentação antes de uso decisório',
        ],
        resumoDoutrinario:
          'O direito digital cobra a distinção entre provedor de conexão e provedor de aplicação. A conexão é o acesso à internet; a aplicação é o serviço utilizado sobre ela, como mensagens ou redes sociais. O Marco Civil impõe guarda de registros em ambiente controlado e sigiloso: em regra, 1 ano para registros de conexão e 6 meses para registros de acesso a aplicações. Na LGPD, a ANPD pode fiscalizar agentes de tratamento; recusar atendimento, omitir informações ou enviar dados intempestivamente pode caracterizar obstrução à fiscalização. Em prova criminal, inteligência artificial não deve ser tratada como fonte neutra e infalível: padrões estatísticos, alucinação e viés de confirmação exigem controle racional antes de qualquer uso decisório.',
        questoesDisciplinaId: 'direito-digital-civil-agrario-ambiental',
        armadilhaBanca:
          'A banca mistura os prazos do Marco Civil e trata qualquer relatório de IA como prova técnica automaticamente válida.',
        questoesRelacionadasIds: ['real-pcmadelegado2026-q03', 'real-pcmadelegado2026-q04'],
      },
      {
        id: 'responsabilidade-civil-nascituro-negocios',
        titulo: 'Responsabilidade Civil, Nascituro e Vícios dos Negócios Jurídicos',
        subtitulo: 'Fortuito interno bancário, tutela do nascituro, simulação e dolo de representante',
        artigosOuFundamentos: [
          'Súmula 479 do STJ: instituições financeiras respondem por fortuito interno relativo a fraudes praticadas por terceiros',
          'Código Civil, art. 2º: personalidade civil começa do nascimento com vida, mas a lei põe a salvo os direitos do nascituro desde a concepção',
          'Código Civil: dolo do representante convencional gera responsabilidade solidária; dolo do representante legal limita-se ao proveito do representado',
        ],
        resumoDoutrinario:
          'Na responsabilidade civil bancária, a ausência de bloqueio ou alerta diante de operação atípica pode evidenciar falha interna de segurança e atrair a Súmula 479 do STJ. A tutela do nascituro não deve ser confundida com personalidade plena desde a concepção: o Código Civil protege expectativas de direito, mas a personalidade civil começa com o nascimento com vida. Em negócios jurídicos, distinga nulidade, anulabilidade, simulação e vícios de consentimento. O dolo de representante convencional tem consequência mais intensa que o dolo de representante legal porque este último limita a responsabilidade do representado ao proveito obtido.',
        questoesDisciplinaId: 'direito-digital-civil-agrario-ambiental',
        armadilhaBanca:
          'O erro clássico é afirmar que o nascituro possui personalidade civil plena desde a fecundação ou que qualquer fraude digital exclui automaticamente a responsabilidade do banco.',
        questoesRelacionadasIds: ['real-pcmadelegado2026-q02', 'real-pcmadelegado2026-q05', 'real-pcmadelegado2026-q06'],
      },
      {
        id: 'processo-civil-competencia-tutela-hc',
        titulo: 'Processo Civil: Competência, Tutela de Urgência, Jurisdição Internacional e Habeas Corpus',
        subtitulo: 'Competência territorial relativa, tutela não ex officio, imóveis no Brasil e HC contra prisão civil ilegal',
        artigosOuFundamentos: [
          'CPC: incompetência relativa não pode ser reconhecida de ofício e está sujeita a preclusão',
          'CPC: tutela de urgência não pode ser concedida de ofício',
          'Competência internacional: ações sobre imóveis situados no Brasil pertencem à jurisdição brasileira',
        ],
        resumoDoutrinario:
          'Competência absoluta trata de matéria, função e hierarquia; competência relativa envolve principalmente território e pode se modificar por prorrogação ou preclusão. O juiz não declina de ofício de competência territorial. A tutela de urgência pode antecipar ou garantir resultado prático, mas depende de provocação da parte, não de iniciativa oficiosa. No plano internacional, imóvel situado no Brasil atrai competência exclusiva da jurisdição brasileira, impedindo execução de decisão estrangeira sobre a propriedade desse bem. Por fim, o habeas corpus pode ser usado contra coerção ilegal à liberdade no processo civil, como prisão por alimentos mantida apesar da impossibilidade comprovada de pagamento.',
        questoesDisciplinaId: 'direito-digital-civil-agrario-ambiental',
        armadilhaBanca:
          'A pegadinha mais frequente é tratar competência territorial como absoluta ou autorizar tutela de ofício porque o réu estaria oculto.',
        questoesRelacionadasIds: ['real-pcmadelegado2026-q09', 'real-pcmadelegado2026-q10', 'real-pcmadelegado2026-q11', 'real-pcmadelegado2026-q12'],
      },
      {
        id: 'direito-agrario-reforma-contratos-terras',
        titulo: 'Direito Agrário: Reforma Agrária, Contratos Agrários e Terras Indígenas/Quilombolas',
        subtitulo: 'Habilitação ao PNRA, arrendamento/parceria, proteção de terras e procedimento quilombola',
        artigosOuFundamentos: [
          'Estatuto da Terra: renda familiar não agrária para habilitação ao PNRA observa limite de três salários mínimos mensais ou um salário mínimo per capita',
          'Arrendamento rural não implica partilha de riscos; a partilha caracteriza a parceria rural',
          'Remanescentes de quilombos têm direito a assistência técnica e financiamento preferenciais, e a autoidentificação é critério relevante',
        ],
        resumoDoutrinario:
          'No direito agrário, a banca explora classificações contratuais e proteções fundiárias. Arrendamento rural é cessão de uso e gozo do imóvel mediante retribuição, sem a partilha de riscos própria da parceria. Contratos agrários podem ser verbais ou escritos, mas devem preservar cláusulas de conservação dos recursos naturais. Nas terras indígenas, danificar placas e marcos delimitadores configura infração aos direitos dos povos indígenas. Nas terras quilombolas, o procedimento administrativo reconhece a relevância da autodeclaração étnico-racial e a necessidade de políticas preferenciais de assistência técnica e financiamento.',
        questoesDisciplinaId: 'direito-digital-civil-agrario-ambiental',
        armadilhaBanca:
          'A banca troca arrendamento por parceria e tenta restringir a autodeclaração quilombola ou negar tratamento preferencial aos remanescentes.',
        questoesRelacionadasIds: ['real-pcmadelegado2026-q13', 'real-pcmadelegado2026-q14', 'real-pcmadelegado2026-q15', 'real-pcmadelegado2026-q16'],
      },
      {
        id: 'responsabilidade-ambiental-unidades-conservacao-sancoes',
        titulo: 'Responsabilidade Ambiental, Unidades de Conservação e Sanções',
        subtitulo: 'Intimação por edital, prescrição, unidades de conservação e substituição de pena',
        artigosOuFundamentos: [
          'STJ: nulidade de intimação por edital em processo administrativo ambiental exige demonstração de efetivo prejuízo à defesa',
          'STJ: pretensão de execução de multa ambiental prescreve em cinco anos do término do processo administrativo',
          'Lei de Crimes Ambientais: penetração em unidade de conservação com instrumentos próprios para caça ou exploração tem pena de detenção e multa',
        ],
        resumoDoutrinario:
          'A responsabilidade ambiental combina normas administrativas, civis e penais. No processo administrativo, o vício formal não gera nulidade automática se não houver prejuízo à defesa. A multa administrativa ambiental possui regime de prescrição próprio na execução. A reparação do dano ambiental tem proteção reforçada, mas a conversão da obrigação em perdas e danos deve ser analisada com cuidado. Nas unidades de conservação, condutas como ingressar com instrumentos destinados à caça ou à exploração de produtos configuram ilícitos específicos. Nas sanções, a substituição de pena privativa de liberdade depende dos requisitos legais e da vedação aplicável ao crime concreto.',
        questoesDisciplinaId: 'direito-digital-civil-agrario-ambiental',
        armadilhaBanca:
          'A banca mistura prescrição da multa administrativa com imprescritibilidade da reparação ambiental e trata nulidades formais como automáticas.',
        questoesRelacionadasIds: ['real-pcmadelegado2026-q17', 'real-pcmadelegado2026-q18', 'real-pcmadelegado2026-q20'],
      },
    ],
  },
  {
    id: 'administracao-geral-orcamento',
    nome: 'Administração Gerencial, Orçamento Público e Finanças',
    sigla: 'ADM/ORÇ',
    concursosAlvo: ['pcma-investigador'],
    descricao:
      'Administração gerencial, comportamento organizacional, motivação, gestão de pessoas, orçamento público, princípios orçamentários, receitas, despesas, SIDOR e SIAFI no recorte do edital PCMA 2026.',
    topicos: [
      {
        id: 'adm-geral-comportamento-organizacional',
        titulo: 'Administração Gerencial e Comportamento Organizacional',
        subtitulo: 'Objeto da administração, perspectivas gerenciais, cultura, poder, liderança e motivação',
        artigosOuFundamentos: [
          'Edital PCMA 2026, item 7.1 — Administração: objeto de estudo e perspectivas gerenciais das organizações',
          'Comportamento organizacional: cultura, poder, liderança e política organizacional',
          'Motivação, desempenho, recompensas e gestão de equipes de trabalho',
        ],
        resumoDoutrinario:
          'A administração gerencial estuda como organizações combinam pessoas, recursos, processos e objetivos. No comportamento organizacional, a prova costuma cobrar cultura, poder, liderança, política, motivação e desempenho. O núcleo de Maslow é hierárquico: necessidades fisiológicas e de segurança formam a base; depois vêm necessidades sociais, de estima e de autorrealização.',
        secoesDoutrina: [
          {
            titulo: 'Perspectiva gerencial: eficiência, eficácia e coordenação',
            conteudo:
              'Administrar não é apenas aplicar regras: é coordenar recursos escassos para alcançar resultados organizacionais. A perspectiva gerencial observa planejamento, organização, direção e controle, mas o edital amplia o foco para pessoas e comportamento. Na prática policial, isso significa entender que uma equipe não depende só de escalas e procedimentos: depende de clareza de papéis, comunicação, incentivos, confiança, liderança e compatibilidade entre objetivos individuais e institucionais. A eficiência trata do uso racional dos recursos; a eficácia trata do alcance dos objetivos; a efetividade combina resultado e impacto. A banca explora essas diferenças em enunciados curtos.',
            pontosChave: [
              'Eficiência = meios e recursos; eficácia = alcance do objetivo',
              'Gestão depende de processos, pessoas e contexto organizacional',
              'Cultura e liderança influenciam desempenho, cooperação e conflitos',
            ],
          },
          {
            titulo: 'Motivação e desempenho: o que a banca realmente cobra',
            conteudo:
              'Em prova, motivação não deve ser decorada como lista solta. A pergunta central é: qual mecanismo explica o comportamento? Na hierarquia de Maslow, a ordem clássica é fisiologia, segurança, social, estima e autorrealização. O erro mais comum é colocar autorrealização como primeira necessidade ou tratar todas as necessidades como simultâneas. Desempenho depende de motivação, capacidade, ambiente e clareza de expectativas. Recompensas podem reforçar comportamentos, mas recompensa mal desenhada gera efeito indesejado. Equipes eficazes combinam objetivo comum, papéis definidos, comunicação e confiança; equipes mal geridas sofrem conflito de papéis, ambiguidade e baixa responsabilização.',
            pontosChave: [
              'Maslow: fisiologia → segurança → social → estima → autorrealização',
              'Desempenho não depende apenas de recompensa financeira',
              'Equipe eficaz exige objetivo comum, papéis claros e confiança',
            ],
          },
        ],
        exemploAplicado: {
          titulo: 'Equipe de investigação com baixa motivação',
          cenario:
            'Uma equipe de investigação passa a registrar baixa produtividade após mudança de chefia. As metas não foram explicadas, os papéis ficaram ambíguos e os servidores perceberam que não havia reconhecimento pelo trabalho complexo.',
          analisePassoAPasso: [
            'Primeiro, identifique que não se trata apenas de falta de capacidade técnica: o cenário descreve ambiguidade de papéis e ausência de reconhecimento.',
            'Depois, relacione desempenho a três fatores: capacidade, motivação e condições organizacionais.',
            'Por fim, observe que uma recompensa ou cobrança isolada não corrige objetivo confuso e cultura de baixa confiança.',
          ],
          conclusaoBanca:
            'A alternativa correta deve combinar clareza de papéis, liderança, comunicação e incentivo; descarte soluções puramente punitivas ou puramente salariais.',
        },
        mnemonicos: [
          {
            sigla: 'FISIO-SEG-SOC-EST-AUTO',
            significado: 'Fisiológicas, Segurança, Sociais, Estima e Autorrealização, na ordem clássica da hierarquia de Maslow.',
            aplicacao: 'Use para checar rapidamente se a questão inverteu a base fisiológica com o topo de autorrealização.',
          },
        ],
        dicasProva: [
          'Quando a questão misturar motivação e desempenho, pergunte se o problema é capacidade, incentivo ou ambiente organizacional.',
          'Desconfie de alternativa que reduz motivação humana a salário ou punição.',
        ],
        pegadinhasComparadas: [
          {
            certo: 'Autorrealização é o topo da hierarquia de Maslow.',
            pegadinha: 'Dizer que autorrealização é a primeira necessidade a ser satisfeita.',
          },
        ],
        armadilhaBanca:
          'A Cebraspe costuma transformar uma teoria correta em erro por inversão de ordem, exclusividade ou causalidade absoluta. Leia cada termo sequencial com atenção.',
        questoesRelacionadasIds: ['pcma26-adm-mc-01', 'pcma26-adm-ce-02'],
        miniQuizFixacao: [
          {
            pergunta: 'Na hierarquia de Maslow, qual necessidade ocupa o topo?',
            opcoes: ['Fisiológica', 'Segurança', 'Estima', 'Autorrealização'],
            corretaIndex: 3,
            explicacao: 'A autorrealização é o topo da pirâmide, depois de fisiologia, segurança, social e estima.',
          },
          {
            pergunta: 'Quais necessidades formam a base da pirâmide de Maslow?',
            opcoes: ['Estima e autorrealização', 'Fisiológicas e segurança', 'Sociais e estima', 'Autorrealização e cultura'],
            corretaIndex: 1,
            explicacao: 'A base clássica é formada por necessidades fisiológicas e de segurança.',
          },
        ],
        questoesDisciplinaId: 'administracao-geral',
      },
      {
        id: 'adm-orcamento-publico-siafi',
        titulo: 'Orçamento Público, Receita, Despesa, SIDOR e SIAFI',
        subtitulo: 'Princípios orçamentários, estágios, restos a pagar, suprimento de fundos e sistemas federais',
        artigosOuFundamentos: [
          'CF/88, arts. 165 a 169 — normas gerais de direito financeiro e orçamento público',
          'Edital PCMA 2026: princípios orçamentários, receitas, despesas, créditos adicionais, restos a pagar, despesas de exercícios anteriores, suprimento de fundos, SIDOR e SIAFI',
        ],
        resumoDoutrinario:
          'O orçamento público organiza receitas e despesas do ente em um exercício financeiro. Os princípios clássicos orientam a forma, o alcance e o equilíbrio do orçamento. A despesa segue empenho, liquidação e pagamento; a receita segue previsão, lançamento, arrecadação e recolhimento. Restos a pagar exigem empenho anterior; despesas de exercícios anteriores não se confundem com eles.',
        secoesDoutrina: [
          {
            titulo: 'Princípios orçamentários sem decoreba cega',
            conteudo:
              'Anualidade ou periodicidade significa que o orçamento é elaborado e autorizado para um exercício financeiro. Universalidade ou totalidade exige a inclusão de todas as receitas e despesas. Unidade busca um único documento orçamentário por ente, evitando fragmentação que dificulte controle. Equilíbrio impede autorizar despesa sem receita estimada correspondente. Exclusividade restringe a LOA a matéria financeira e orçamentária, ressalvadas autorizações para créditos adicionais e operações de crédito, inclusive antecipação de receita. Especificação veda dotações genéricas demais; orçamento bruto registra receitas e despesas por valores totais; não afetação é regra com exceções constitucionais e legais. A banca aproveita a proximidade conceitual para trocar um princípio pelo outro.',
            pontosChave: [
              'Anualidade = exercício financeiro; universalidade = todas as receitas e despesas',
              'Exclusividade possui exceção clássica para créditos adicionais e operações de crédito',
              'Não afetação é regra com exceções, não vedação absoluta',
            ],
          },
          {
            titulo: 'Execução: estágios, restos a pagar e instrumentos operacionais',
            conteudo:
              'A execução da despesa começa com empenho, que reserva dotação e cria obrigação orçamentária; passa pela liquidação, que verifica objeto, direito do credor e cumprimento da contraprestação; e termina no pagamento. A receita possui ciclo próprio: previsão, lançamento, arrecadação e recolhimento. Restos a pagar são despesas empenhadas até 31 de dezembro e não pagas no exercício, podendo ser processadas ou não processadas. Despesas de exercícios anteriores vêm de obrigações de exercícios já encerrados sem empenho tempestivo. Suprimento de fundos é adiantamento a servidor para despesa que não possa aguardar processamento normal, com obrigação de prestação de contas. SIDOR e SIAFI integram a administração financeira federal: o primeiro é voltado ao orçamento público federal e o segundo registra e controla execução financeira, orçamentária e patrimonial.',
            pontosChave: [
              'Empenho ≠ liquidação ≠ pagamento',
              'RP pressupõe empenho anterior; DEA não é simples sinônimo de RP',
              'SIAFI registra e controla execução; SIDOR apoia gestão orçamentária federal',
            ],
          },
        ],
        exemploAplicado: {
          titulo: 'Empenho emitido, serviço prestado, pagamento pendente',
          cenario:
            'Em 20 de dezembro, a administração empenha despesa de manutenção. O serviço é executado e conferido ainda no exercício, mas o credor não recebe até 31 de dezembro.',
          analisePassoAPasso: [
            'Houve empenho dentro do exercício, portanto o primeiro requisito de restos a pagar existe.',
            'Houve liquidação porque o serviço foi executado e conferido, caracterizando despesa processada.',
            'Como não houve pagamento, a despesa será inscrita como restos a pagar processados, não como despesa de exercício anterior.',
          ],
          conclusaoBanca:
            'Empenhada, liquidada e não paga no exercício = restos a pagar processados. Se não houvesse liquidação, seriam restos a pagar não processados.',
        },
        mnemonicos: [
          {
            sigla: 'ELP x PLAR',
            significado: 'Despesa: Empenho, Liquidação e Pagamento. Receita: Previsão, Lançamento, Arrecadação e Recolhimento.',
            aplicacao: 'Use para não misturar o ciclo da despesa com o ciclo da receita em questões objetivas.',
          },
        ],
        dicasProva: [
          'Marque se a questão fala de despesa ou receita antes de escolher os estágios.',
          'Restos a pagar sempre devem ser conectados ao empenho emitido dentro do exercício.',
        ],
        pegadinhasComparadas: [
          {
            certo: 'Restos a pagar exigem empenho emitido até o fim do exercício.',
            pegadinha: 'Afirmar que qualquer obrigação antiga não paga é automaticamente restos a pagar.',
          },
        ],
        armadilhaBanca:
          'O erro favorito é trocar liquidação por pagamento, aplicar estágios da despesa à receita e tratar restos a pagar como sinônimo de despesas de exercícios anteriores.',
        questoesRelacionadasIds: ['pcma26-adm-mc-03', 'pcma26-adm-ce-04', 'pcma26-adm-mc-05', 'pcma26-adm-mc-07'],
        miniQuizFixacao: [
          {
            pergunta: 'Serviço empenhado, liquidado e não pago no exercício é:',
            opcoes: ['Despesa de exercício anterior', 'Restos a pagar processados', 'Suprimento de fundos', 'Crédito especial'],
            corretaIndex: 1,
            explicacao: 'Empenhada e liquidada, mas não paga no exercício: restos a pagar processados.',
          },
          {
            pergunta: 'Qual sequência representa os estágios clássicos da despesa?',
            opcoes: ['Previsão, lançamento, arrecadação', 'Empenho, liquidação e pagamento', 'Pagamento, liquidação e empenho', 'Recolhimento, empenho e lançamento'],
            corretaIndex: 1,
            explicacao: 'A despesa segue empenho, liquidação e pagamento; a outra sequência pertence à receita.',
          },
        ],
        questoesDisciplinaId: 'administracao-geral',
      },
    ],
  },
  {
    id: 'medicina-legal-pcma',
    nome: 'Medicina Legal e Perícia Médico-Legal',
    sigla: 'MED LEG',
    concursosAlvo: ['pcma-investigador'],
    descricao:
      'Medicina legal no recorte policial: corpo de delito, perícias, documentos médico-legais, identificação, morte, fenômenos cadavéricos, lesões, violência e preservação de local de crime.',
    topicos: [
      {
        id: 'med-legal-pericia-identificacao',
        titulo: 'Corpo de Delito, Perícias, Documentos e Identificação',
        subtitulo: 'Conjunto de vestígios, quesitos, laudo pericial, papiloscopia, odontologia legal e DNA',
        artigosOuFundamentos: [
          'CPP, arts. 158 a 184 — prova pericial e exame de corpo de delito',
          'Edital PCMA 2026: corpo de delito, vestígios, quesitação, documentos médico-legais e identificação humana',
          'Métodos de identificação: papiloscopia, odontologia legal, antropologia forense e genética forense',
        ],
        resumoDoutrinario:
          'Corpo de delito é o conjunto de vestígios materiais da infração penal, não apenas o corpo humano da vítima. A perícia transforma vestígios em prova técnica por meio de exame, quesitos, laudo e cadeia de custódia. A identificação humana pode usar papiloscopia, odontologia legal, antropologia e DNA conforme o material disponível.',
        secoesDoutrina: [
          {
            titulo: 'Corpo de delito e raciocínio pericial',
            conteudo:
              'O ponto inicial é ampliar o conceito: corpo de delito não é sinônimo de cadáver. É o conjunto de vestígios materiais sensíveis que indicam a infração e suas circunstâncias, como lesões, instrumentos, sangue, fragmentos, roupas, projéteis, documentos e alterações do local. A perícia observa, registra, coleta e interpreta esses elementos. A quesitação orienta o trabalho pericial, mas não limita a observação de elementos relevantes que surjam no exame. O laudo deve ser técnico, fundamentado e compreensível. Para investigação, a perícia ajuda a reconstruir dinâmica, natureza da lesão, possível instrumento causador, intervalo temporal e compatibilidade entre versões.',
            pontosChave: [
              'Corpo de delito = conjunto de vestígios materiais',
              'Perícia responde quesitos, mas deve observar o vestígio tecnicamente',
              'Laudo bem produzido conecta achado, interpretação e limitações',
            ],
          },
          {
            titulo: 'Identificação humana e documentos médico-legais',
            conteudo:
              'A identificação médico-legal procura individualizar uma pessoa viva ou morta por critérios científicos. Impressões digitais permanecem método clássico, mas não são o único. Odontologia legal pode comparar arcada dentária, restaurações e radiografias; antropologia forense avalia características ósseas; DNA permite comparação genética com amostras de referência. Documentos médico-legais — como laudo de corpo de delito, exame de lesão, atestado médico e relatórios complementares — possuem funções e valor probatório diferentes. O investigador deve entender a diferença entre documento clínico de atendimento e documento pericial, porque a finalidade, o método e a responsabilidade técnica não são idênticos.',
            pontosChave: [
              'Papiloscopia, odontologia, antropologia e DNA podem complementar a identificação',
              'Documento clínico não substitui automaticamente laudo pericial',
              'A escolha do método depende de conservação, material e referências comparativas',
            ],
          },
        ],
        exemploAplicado: {
          titulo: 'Vítima carbonizada sem documentos',
          cenario:
            'Um corpo carbonizado é encontrado sem documentos pessoais. Familiares suspeitam da identidade, mas não é possível reconhecimento visual seguro.',
          analisePassoAPasso: [
            'O reconhecimento visual isolado é frágil porque a carbonização altera características externas.',
            'A equipe pode buscar impressões digitais se houver tecido preservado, registros odontológicos e material biológico para DNA.',
            'A conclusão dependerá da comparação com referências confiáveis, não apenas da expectativa familiar.',
          ],
          conclusaoBanca:
            'A melhor resposta combina métodos de identificação conforme disponibilidade; não existe exclusividade absoluta de um único método em todos os casos.',
        },
        mnemonicos: [
          {
            sigla: 'P-O-A-D',
            significado: 'Papiloscopia, Odontologia legal, Antropologia forense e DNA como métodos relevantes de identificação humana.',
            aplicacao: 'Use para lembrar que a identificação médico-legal é multimétodo, não exclusivamente visual.',
          },
        ],
        dicasProva: [
          'Palavras como apenas, somente e exclusivamente costumam tornar errada uma proposição sobre métodos periciais.',
          'Diferencie prova técnica produzida por perito de documento clínico produzido para atendimento.',
        ],
        pegadinhasComparadas: [
          {
            certo: 'Corpo de delito é o conjunto de vestígios materiais da infração penal.',
            pegadinha: 'Afirmar que corpo de delito é apenas o cadáver da vítima fatal.',
          },
        ],
        armadilhaBanca:
          'A banca explora redução conceitual: transformar corpo de delito em cadáver, perícia em simples confirmação da investigação e identificação em reconhecimento visual.',
        questoesRelacionadasIds: ['pcma26-med-mc-09', 'pcma26-med-ce-10', 'pcma26-med-mc-11'],
        miniQuizFixacao: [
          {
            pergunta: 'Qual item melhor define corpo de delito?',
            opcoes: ['Apenas o cadáver', 'Somente a confissão', 'Conjunto de vestígios materiais da infração', 'Apenas o relatório final do juiz'],
            corretaIndex: 2,
            explicacao: 'Corpo de delito é o conjunto de vestígios materiais, não apenas o corpo humano ou o cadáver.',
          },
          {
            pergunta: 'Qual conjunto contém métodos legítimos de identificação médico-legal?',
            opcoes: ['Papiloscopia, odontologia e DNA', 'Apenas reconhecimento visual', 'Somente rumor familiar', 'Apenas documento de identidade encontrado'],
            corretaIndex: 0,
            explicacao: 'A identificação pode usar papiloscopia, odontologia legal, antropologia e análise genética.',
          },
        ],
        questoesDisciplinaId: 'medicina-legal',
      },
      {
        id: 'med-legal-morte-lesoes-locais',
        titulo: 'Morte, Lesões, Violência e Preservação do Local de Crime',
        subtitulo: 'Fenômenos cadavéricos, lesões contundentes e penetrantes, asfixia, imputabilidade e protocolo do local',
        artigosOuFundamentos: [
          'Edital PCMA 2026: morte e fenômenos cadavéricos, lesões por instrumentos, violência física e química, imputabilidade e preservação de locais',
          'CPP e princípios de cadeia de custódia: preservação, isolamento, registro e coleta preferencialmente pericial',
        ],
        resumoDoutrinario:
          'Tanatologia estuda morte, sinais e fenômenos cadavéricos. Algor mortis é esfriamento; livor mortis são lividezes por sedimentação sanguínea; rigor mortis é rigidez muscular. Traumatologia forense diferencia lesões por instrumentos contundentes, perfurocortantes e projéteis. A preservação do local protege vestígios antes da coleta e do processamento pericial.',
        secoesDoutrina: [
          {
            titulo: 'Morte, fenômenos cadavéricos e inferência temporal',
            conteudo:
              'A análise da morte exige cuidado porque sinais cadavéricos não são relógio exato. Algor mortis é o resfriamento progressivo do corpo; livor mortis é o aparecimento de manchas de hipóstase pela sedimentação do sangue nas regiões dependentes; rigor mortis é a rigidez muscular cadavérica. Esses fenômenos variam conforme temperatura, ventilação, vestimenta, massa corporal, causa da morte e manipulação do corpo. Por isso, a banca pode cobrar definição clássica, mas é errado afirmar que eles fornecem horário exato da morte sem margem. Em investigação, os fenômenos orientam hipóteses e devem ser combinados com cena, testemunhos, imagens, registros e outros vestígios.',
            pontosChave: [
              'Algor = frio; livor = manchas/hipóstases; rigor = rigidez',
              'Fenômenos cadavéricos orientam estimativa, não cronômetro exato',
              'Ambiente e manipulação do corpo alteram a evolução dos sinais',
            ],
          },
          {
            titulo: 'Lesões, violência e proteção da cena',
            conteudo:
              'Lesões contundentes são produzidas por impacto sem penetrar necessariamente a pele, como equimoses, escoriações e lacerações. Instrumentos perfurocortantes penetram ou cortam tecidos, enquanto projéteis de arma de fogo produzem orifícios e trajetos que precisam ser analisados com cautela. Violência química envolve substâncias capazes de causar lesão, intoxicação ou morte. Na cena, o primeiro agente público deve preservar vestígios, evitar circulação desnecessária e acionar perícia. Preservar não significa recolher indiscriminadamente: a coleta deve ser técnica e preferencialmente pericial, com registro e cadeia de custódia. Alterar posição de objetos, tocar superfícies ou permitir entrada de curiosos pode comprometer reconstrução e autoria.',
            pontosChave: [
              'Lesão contundente ≠ perfurocortante ≠ projétil de arma de fogo',
              'Preservação do local antecede coleta e processamento',
              'Primeiro agente protege vestígio; perito coleta e interpreta preferencialmente',
            ],
          },
        ],
        exemploAplicado: {
          titulo: 'Manchas no dorso e corpo movimentado',
          cenario:
            'Um corpo é encontrado de bruços, mas há lividezes intensas no dorso. Testemunhas afirmam que ninguém movimentou o corpo.',
          analisePassoAPasso: [
            'Livor mortis tende a se distribuir conforme a gravidade nas regiões dependentes.',
            'A incompatibilidade entre posição atual e padrão de lividez sugere movimentação ou posição anterior diferente.',
            'A conclusão final deve considerar tempo de morte, fixação das lividezes e demais vestígios da cena.',
          ],
          conclusaoBanca:
            'A melhor leitura pericial não é afirmar horário exato, mas reconhecer incompatibilidade possível entre posição final e distribuição das lividezes.',
        },
        mnemonicos: [
          {
            sigla: 'A-L-R',
            significado: 'Algor = esfriamento; Livor = lividezes/manchas; Rigor = rigidez muscular cadavérica.',
            aplicacao: 'Use para eliminar alternativas que trocam esfriamento, manchas e rigidez.',
          },
        ],
        dicasProva: [
          'Não aceite precisão artificial: fenômeno cadavérico é estimativa influenciada pelo ambiente.',
          'Em local de crime, primeiro proteja; a coleta técnica depende de método e cadeia de custódia.',
        ],
        pegadinhasComparadas: [
          {
            certo: 'Livor mortis corresponde às manchas/hipóstases por sedimentação sanguínea.',
            pegadinha: 'Dizer que livor mortis é o resfriamento progressivo do corpo.',
          },
        ],
        armadilhaBanca:
          'A principal armadilha é trocar algor, livor e rigor ou transformar fenômenos cadavéricos em método exato de datar a morte sem margem de erro.',
        questoesRelacionadasIds: ['pcma26-med-mc-13', 'pcma26-med-ce-14', 'pcma26-med-mc-15'],
        miniQuizFixacao: [
          {
            pergunta: 'Rigor mortis é:',
            opcoes: ['Esfriamento do corpo', 'Rigidez muscular cadavérica', 'Manchas de hipóstase', 'Putrefação gasosa imediata'],
            corretaIndex: 1,
            explicacao: 'Rigor mortis é a rigidez muscular cadavérica; algor é esfriamento e livor são manchas/hipóstases.',
          },
          {
            pergunta: 'Algor mortis corresponde a:',
            opcoes: ['Rigidez muscular', 'Manchas de hipóstase', 'Esfriamento progressivo do cadáver', 'Esqueletização imediata'],
            corretaIndex: 2,
            explicacao: 'Algor mortis é o esfriamento progressivo do corpo após a morte.',
          },
        ],
        questoesDisciplinaId: 'medicina-legal',
      },
    ],
  },
  {
    id: 'criminologia-pcma',
    nome: 'Criminologia',
    sigla: 'CRIM',
    concursosAlvo: ['pcma-investigador'],
    descricao:
      'Criminologia científica e aplicada: conceito, objeto, método empírico, interdisciplinaridade, teorias criminológicas e prevenção primária, secundária e terciária da infração penal.',
    topicos: [
      {
        id: 'criminologia-conceitos-objetos',
        titulo: 'Conceito, Métodos e Objetos da Criminologia',
        subtitulo: 'Empirismo, interdisciplinaridade, delito, delinquente, vítima e controle social',
        artigosOuFundamentos: [
          'Edital PCMA 2026: conceito de criminologia, métodos, empirismo, interdisciplinaridade e objetos',
          'Criminologia como ciência empírica e interdisciplinar voltada ao fenômeno criminal',
          'Objetos clássicos: delito/crime, delinquente, vítima e controle social',
        ],
        resumoDoutrinario:
          'Criminologia é ciência empírica e interdisciplinar que estuda o fenômeno criminal. Seus objetos clássicos são delito, delinquente, vítima e controle social. Não se limita à interpretação dogmática do tipo penal: observa dados, causas, reações sociais, vitimização e políticas de controle.',
        secoesDoutrina: [
          {
            titulo: 'Por que empírica e interdisciplinar?',
            conteudo:
              'Empírica significa que a criminologia observa e verifica a realidade criminal por dados, pesquisas, estatísticas, estudos de caso e comparações, em vez de se limitar à análise abstrata da norma. Interdisciplinar significa que o fenômeno criminal é complexo demais para uma única ciência: o direito define ilícitos e sanções, a sociologia examina estruturas e grupos, a psicologia estuda processos individuais, a medicina contribui com aspectos biopsíquicos, a antropologia analisa culturas e a estatística organiza evidências. A interdisciplinaridade não transforma a criminologia em soma caótica de disciplinas; ela integra métodos e perguntas para explicar crime, autoria, vitimização e reação social.',
            pontosChave: [
              'Empirismo = observação e verificação da realidade criminal',
              'Interdisciplinaridade = diálogo entre várias ciências',
              'Criminologia não é apenas dogmática penal aplicada',
            ],
          },
          {
            titulo: 'Os quatro objetos sem confusão',
            conteudo:
              'O delito é o comportamento humano definido e percebido como crime em determinado contexto social e jurídico. O delinquente é o autor ou sujeito atribuído à conduta criminal, estudado sem redução biológica automática. A vítima é a pessoa ou coletividade direta ou indiretamente afetada, objeto da vitimologia. O controle social reúne reações formais — polícia, juízo, prisão, execução penal — e informais — família, escola, comunidade, estigma, reputação. A banca costuma omitir vítima ou controle social para tornar a afirmativa errada. Também explora a diferença entre crime como construção social/jurídica e crime como evento concreto investigado.',
            pontosChave: [
              'Delito, delinquente, vítima e controle social são os quatro objetos clássicos',
              'Controle social inclui instâncias formais e informais',
              'Vitimologia estuda a vítima e processos de vitimização',
            ],
          },
        ],
        exemploAplicado: {
          titulo: 'Aumento de furtos em um bairro',
          cenario:
            'Um bairro registra aumento de furtos. A polícia apenas prende suspeitos, mas pesquisadores analisam iluminação, desemprego, rotinas de comércio, perfil das vítimas e reação comunitária.',
          analisePassoAPasso: [
            'A análise não se limita ao tipo penal de furto: há investigação de condições sociais e oportunidades.',
            'O estudo observa vítimas, autores, controle social formal e informal.',
            'Isso caracteriza abordagem criminológica empírica e interdisciplinar.',
          ],
          conclusaoBanca:
            'A criminologia amplia a investigação para causas, vítimas, contexto e controle social, sem substituir a apuração jurídica do caso concreto.',
        },
        mnemonicos: [
          {
            sigla: 'D-D-V-C',
            significado: 'Delito, Delinquente, Vítima e Controle social: os quatro objetos clássicos da criminologia.',
            aplicacao: 'Use para detectar alternativas incompletas que excluem vítima ou controle social.',
          },
        ],
        dicasProva: [
          'Se a alternativa restringir criminologia ao código penal, marque alerta de redução dogmática.',
          'Controle social não é só polícia e prisão: inclui família, escola, comunidade e estigma.',
        ],
        pegadinhasComparadas: [
          {
            certo: 'Criminologia é empírica e interdisciplinar.',
            pegadinha: 'Afirmar que criminologia é ciência puramente normativa e monodisciplinar.',
          },
        ],
        armadilhaBanca:
          'O erro típico é reduzir a criminologia ao estudo do delinquente ou à interpretação da lei penal, eliminando vítima, controle social e método empírico.',
        questoesRelacionadasIds: ['pcma26-crim-mc-17', 'pcma26-crim-ce-18', 'pcma26-crim-mc-19'],
        miniQuizFixacao: [
          {
            pergunta: 'Qual conjunto representa os objetos clássicos da criminologia?',
            opcoes: ['Crime e pena', 'Delito, delinquente, vítima e controle social', 'Polícia e juiz', 'Autor e testemunha'],
            corretaIndex: 1,
            explicacao: 'A formulação clássica reúne delito, delinquente, vítima e controle social.',
          },
          {
            pergunta: 'O controle social estudado pela criminologia inclui:',
            opcoes: ['Somente a polícia', 'Apenas o juiz criminal', 'Instâncias formais e informais de reação ao desvio', 'Somente o sistema prisional'],
            corretaIndex: 2,
            explicacao: 'O controle social inclui reações formais e informais, como polícia, juízo, família, escola e comunidade.',
          },
        ],
        questoesDisciplinaId: 'criminologia',
      },
      {
        id: 'criminologia-teorias-prevencao',
        titulo: 'Teorias Criminológicas e Prevenção da Infração Penal',
        subtitulo: 'Teorias científicas da conduta criminal e prevenção primária, secundária e terciária',
        artigosOuFundamentos: [
          'Edital PCMA 2026: teorias criminológicas e prevenção da infração penal',
          'Anomia, associação diferencial, etiquetamento, subculturas e abordagens sociológicas',
          'Prevenção primária, secundária e terciária em políticas de segurança e execução penal',
        ],
        resumoDoutrinario:
          'Teorias criminológicas procuram explicar por que ocorrem crime, desvio, vitimização e reação social. Em nível sociológico, anomia, associação diferencial e etiquetamento possuem mecanismos distintos. A prevenção da infração penal é classificada em primária, secundária e terciária conforme momento, público e finalidade.',
        secoesDoutrina: [
          {
            titulo: 'Teorias sociológicas: diferencie o mecanismo explicativo',
            conteudo:
              'A teoria da anomia, associada a Durkheim e desenvolvida por Merton, relaciona crime à tensão entre metas culturais valorizadas e meios socialmente legítimos disponíveis. A associação diferencial, de Sutherland, entende que comportamento criminal é aprendido em interação social, especialmente em grupos íntimos. O etiquetamento ou labeling approach desloca o foco para a reação social: o rótulo de criminoso pode reforçar identidade desviante e produzir desvio secundário. Teorias de subcultura estudam grupos que criam valores próprios em contraste com valores dominantes. A banca mistura esses mecanismos em uma única alternativa para induzir erro.',
            pontosChave: [
              'Anomia = tensão entre fins culturais e meios legítimos',
              'Associação diferencial = aprendizagem criminal em contatos sociais',
              'Etiquetamento = efeitos do rótulo e da reação social',
            ],
          },
          {
            titulo: 'Prevenção primária, secundária e terciária',
            conteudo:
              'Prevenção primária é ampla e anterior ao crime: busca melhorar condições sociais, reduzir fatores de risco e aumentar fatores protetivos para a população em geral. Prevenção secundária concentra-se em pessoas, grupos, locais ou situações identificados como de risco, antes ou no início da trajetória criminal. Prevenção terciária ocorre depois da infração e busca evitar reincidência, agravamento e danos adicionais; inclui medidas ligadas a sanção, tratamento, ressocialização e reinserção. A classificação não depende apenas da autoridade responsável, mas do momento e do objetivo da intervenção. Em prova, inverter primária com terciária é a pegadinha mais previsível.',
            pontosChave: [
              'Primária = antes do crime, foco geral',
              'Secundária = foco em risco antes ou no início da criminalidade',
              'Terciária = depois do crime, evitar reiteração e agravamento',
            ],
          },
        ],
        exemploAplicado: {
          titulo: 'Classifique três políticas públicas',
          cenario:
            'Um município amplia educação e lazer para toda a juventude, cria patrulhamento em pontos com alto risco de recrutamento criminal e oferece programa de reinserção a egressos.',
          analisePassoAPasso: [
            'Educação e lazer universais são intervenções amplas e anteriores: prevenção primária.',
            'Atuação em pontos e grupos de risco identificados é prevenção secundária.',
            'Reinserção de egressos ocorre após a infração/condenação para evitar reiteração: prevenção terciária.',
          ],
          conclusaoBanca:
            'A ordem correta é primária, secundária e terciária, conforme universalidade, foco em risco e intervenção posterior ao crime.',
        },
        mnemonicos: [
          {
            sigla: 'P-G-R-D',
            significado: 'Primária = Geral; Secundária = Risco; Terciária = Depois do crime.',
            aplicacao: 'Use para classificar exemplos concretos de política pública em segundos.',
          },
        ],
        dicasProva: [
          'Não classifique prevenção só pelo órgão executor; observe momento, público e finalidade.',
          'Ao estudar teorias, memorize o mecanismo causal, não apenas o nome do autor.',
        ],
        pegadinhasComparadas: [
          {
            certo: 'Prevenção terciária ocorre depois da infração para evitar reiteração e agravamento.',
            pegadinha: 'Dizer que prevenção terciária é política universal anterior ao crime.',
          },
        ],
        armadilhaBanca:
          'A Cebraspe mistura teorias sociológicas em uma mesma frase e inverte níveis de prevenção. Identifique o mecanismo e o momento da intervenção.',
        questoesRelacionadasIds: ['pcma26-crim-mc-21', 'pcma26-crim-ce-22', 'pcma26-crim-mc-23'],
        miniQuizFixacao: [
          {
            pergunta: 'Programa de reinserção social de egresso é, em regra:',
            opcoes: ['Prevenção primária', 'Prevenção secundária', 'Prevenção terciária', 'Ausência de prevenção'],
            corretaIndex: 2,
            explicacao: 'Ocorre depois da infração/condenação e busca evitar reiteração: prevenção terciária.',
          },
          {
            pergunta: 'Política universal anterior ao crime é classificada como:',
            opcoes: ['Prevenção primária', 'Prevenção secundária', 'Prevenção terciária', 'Pena acessória'],
            corretaIndex: 0,
            explicacao: 'Prevenção primária atua antes do crime e de forma ampla sobre condições sociais.',
          },
        ],
        questoesDisciplinaId: 'criminologia',
      },
    ],
  },
];

export const TEORIA_EXPANSAO_PCMA_2026: Record<string, TopicoTeoriaItem[]> = {
  'legislacao-penal-extravagante': [
    {
      id: 'leg-especial-pcma-vulneraveis-investigacao',
      titulo: 'ECA, Idoso, Crimes Ambientais, Investigação Criminal e Juizados',
      subtitulo: 'Núcleo ampliado da legislação especial exigido pelo edital PCMA 2026',
      artigosOuFundamentos: [
        'ECA (Lei nº 8.069/1990): proteção integral e prioridade absoluta de crianças e adolescentes',
        'Estatuto da Pessoa Idosa (Lei nº 10.741/2003): proteção de pessoa com 60 anos ou mais',
        'Lei nº 12.830/2013: investigação criminal dirigida pelo delegado como procedimento administrativo inquisitivo e indisponível',
        'Lei nº 9.605/1998: responsabilidade ambiental administrativa, civil e penal; Lei nº 9.099/1995 e limites em violência doméstica',
      ],
      resumoDoutrinario:
        'O edital PCMA 2026 amplia a legislação especial para além de drogas, abuso de autoridade, Maria da Penha e desarmamento. Este núcleo organiza proteção de vulneráveis, investigação criminal, responsabilidade ambiental e limites dos Juizados Especiais Criminais, evitando memorização solta de leis sem função prática.',
      secoesDoutrina: [
        {
          titulo: 'Proteção de vulneráveis: não misture ECA com Estatuto da Pessoa Idosa',
          conteudo:
            'O ECA adota a doutrina da proteção integral e estabelece prioridade absoluta para crianças e adolescentes. Isso não significa apenas responder penalmente adolescente infrator: envolve direitos fundamentais, políticas públicas, proteção familiar, comunitária, social e estatal. O Estatuto da Pessoa Idosa protege pessoa com 60 anos ou mais e prevê atendimento preferencial, medidas de proteção contra violência, negligência, discriminação e abuso. A pegadinha consiste em fundir destinatários e regimes: adolescente não é idoso; prioridade absoluta da infância não se converte automaticamente na mesma regra para idoso; cada diploma tem finalidade e mecanismos próprios. Em investigação, a relevância prática aparece em oitivas especializadas, preservação da vítima, comunicação obrigatória e atenção a vulnerabilidade.',
          pontosChave: [
            'ECA = proteção integral e prioridade absoluta de criança/adolescente',
            'Estatuto da Pessoa Idosa = pessoa com 60 anos ou mais',
            'Vulnerabilidade altera cuidados operacionais e de proteção, não elimina regras legais',
          ],
        },
        {
          titulo: 'Investigação, meio ambiente e Juizados: função de cada diploma',
          conteudo:
            'A Lei nº 12.830/2013 disciplina a investigação criminal conduzida pelo delegado de polícia como procedimento administrativo, inquisitivo e indisponível, destinado a produzir elementos para a persecução penal. Ela não transforma a investigação em ação penal judicial. A Lei nº 9.605/1998 articula sanções administrativas, civis e penais por infrações ambientais, alcançando pessoas físicas e jurídicas e prevendo penas restritivas de direitos. A Lei nº 9.099/1995 cria mecanismos simplificados em sua área própria, mas possui limites: em violência doméstica e familiar contra a mulher, a Lei Maria da Penha afasta a competência dos Juizados Especiais Criminais. A lógica de estudo é separar diploma, finalidade e limite de aplicação, em vez de decorar números isolados.',
          pontosChave: [
            'Investigação criminal ≠ ação penal judicial',
            'Responsabilidade ambiental pode envolver esferas administrativa, civil e penal',
            'Violência doméstica contra mulher afasta a regra geral dos Juizados Especiais Criminais',
          ],
        },
      ],
      exemploAplicado: {
        titulo: 'Ocorrência ambiental com investigação preliminar',
        cenario:
          'Uma empresa é apontada como responsável por despejo irregular. A autoridade policial instaura investigação preliminar, colhe documentos e encaminha os elementos ao Ministério Público.',
        analisePassoAPasso: [
          'A investigação preliminar é procedimento administrativo dirigido pelo delegado; não é ação penal.',
          'A pessoa jurídica pode sofrer consequências administrativas, civis e penais conforme a Lei 9.605/1998.',
          'A reparação do dano não elimina automaticamente outras sanções previstas em lei.',
        ],
        conclusaoBanca:
          'A resposta correta separa natureza da investigação, responsabilidade ambiental e possibilidade de sanções paralelas.',
      },
      mnemonicos: [
        {
          sigla: 'A-I-I',
          significado: 'Investigação criminal dirigida pelo delegado: Administrativa, Inquisitiva e Indisponível.',
          aplicacao: 'Use para eliminar alternativas que tratam a investigação preliminar como ação penal judicial ou contraditória.',
        },
      ],
      dicasProva: [
        'Antes de marcar, identifique se a questão pergunta destinatário, natureza do procedimento ou esfera de responsabilidade.',
        'Palavras absolutas como sempre, apenas e nunca são especialmente perigosas em leis especiais.',
      ],
      pegadinhasComparadas: [
        {
          certo: 'A investigação criminal dirigida pelo delegado é procedimento administrativo inquisitivo e indisponível.',
          pegadinha: 'Afirmar que a investigação criminal é ação penal judicial dirigida pelas partes.',
        },
      ],
      armadilhaBanca:
        'A banca mistura estatutos de vulneráveis, transforma investigação preliminar em processo judicial e nega responsabilidade ambiental de pessoas jurídicas.',
      questoesRelacionadasIds: ['pcma26-leg-mc-33', 'pcma26-leg-ce-34', 'pcma26-leg-mc-35', 'pcma26-leg-mc-37', 'pcma26-leg-mc-39'],
      miniQuizFixacao: [
        {
          pergunta: 'A investigação criminal dirigida pelo delegado, segundo a Lei nº 12.830/2013, é:',
          opcoes: ['Ação penal judicial', 'Procedimento administrativo inquisitivo e indisponível', 'Procedimento civil contraditório', 'Medida de execução penal'],
          corretaIndex: 1,
          explicacao: 'A investigação preliminar é administrativa, inquisitiva e indisponível; não se confunde com a ação penal.',
        },
        {
          pergunta: 'O Estatuto da Pessoa Idosa protege, em regra, pessoas com:',
          opcoes: ['55 anos ou mais', '60 anos ou mais', '65 anos ou mais', '70 anos ou mais'],
          corretaIndex: 1,
          explicacao: 'A referência etária do Estatuto da Pessoa Idosa é 60 anos ou mais.',
        },
      ],
      questoesDisciplinaId: 'legislacao-especial',
    },
  ],
  'historia-geo-imperatriz-ma': [
    {
      id: 'historia-maranhao-estado-completo',
      titulo: 'História do Maranhão: Colônia, França Equinocial, Balaiada e República',
      subtitulo: 'Formação histórica estadual, movimentos sociais, economia e política no recorte PCMA 2026',
      artigosOuFundamentos: [
        'Edital PCMA 2026: história do Maranhão, formação social, economia, cultura e política estadual',
        'França Equinocial, fundação de São Luís, Batalha de Guaxenduba e movimentos populares',
        'Balaiada como revolta popular do período imperial maranhense',
      ],
      resumoDoutrinario:
        'A história do Maranhão combina colonização portuguesa, presença francesa, resistência indígena, economia colonial, escravidão, movimentos populares e transformações republicanas. A França Equinocial, ligada a Daniel de La Touche e à fundação de São Luís em 1612, foi enfrentada por portugueses e indígenas aliados, com destaque para Guaxenduba. No Império, a Balaiada revelou tensões sociais, econômicas e políticas da província.',
      secoesDoutrina: [
        {
          titulo: 'França Equinocial e formação colonial',
          conteudo:
            'A França Equinocial foi o projeto francês de ocupação do Maranhão no início do século XVII. A expedição de Daniel de La Touche fundou São Luís em 1612, em contexto de disputa internacional pelo litoral amazônico. A resistência envolveu portugueses e grupos indígenas aliados, culminando na Batalha de Guaxenduba em 1615 e na expulsão francesa. Para prova, não basta decorar ano: é preciso distinguir a presença francesa da posterior invasão holandesa e compreender que a ocupação colonial maranhense se articulou a povoações, agricultura, comércio, missionamento, mão de obra indígena e escravizada africana. A formação social do estado é marcada por desigualdades, conflitos e integração regional desigual.',
          pontosChave: [
            'França Equinocial ≠ invasão holandesa',
            'São Luís foi fundada em 1612 por Daniel de La Touche',
            'Guaxenduba em 1615 foi marco da expulsão francesa',
          ],
        },
        {
          titulo: 'Balaiada e leitura social do período imperial',
          conteudo:
            'A Balaiada, entre 1838 e 1841, foi revolta popular no Maranhão imperial associada a crise econômica, concentração fundiária, pobreza, disputas políticas e insatisfação de grupos rurais, quilombolas e populações livres e pobres. Lideranças como Raimundo Gomes, Cosme e Manuel Balaio deram visibilidade ao movimento, que foi duramente reprimido. A prova tende a cobrar data, natureza popular e lideranças, mas o aprendizado útil é entender a revolta como expressão das contradições sociais da província, não como episódio isolado. Não confundir Balaiada com França Equinocial, Cabanagem ou Revolução de 1930: cada movimento possui tempo, território e causas próprios.',
          pontosChave: [
            'Balaiada: 1838–1841, no Maranhão imperial',
            'Revolta popular com componentes sociais, econômicos e políticos',
            'Não confundir com movimentos coloniais ou revoltas do século XX',
          ],
        },
      ],
      exemploAplicado: {
        titulo: 'Questão cronológica clássica',
        cenario:
          'A questão apresenta três eventos: fundação de São Luís, Balaiada e Revolução de 1930, pedindo a ordenação histórica correta.',
        analisePassoAPasso: [
          'A fundação de São Luís ocorre no contexto colonial, em 1612.',
          'A Balaiada é revolta imperial de 1838–1841.',
          'A Revolução de 1930 pertence ao século XX e encerra a Primeira República no plano nacional.',
        ],
        conclusaoBanca: 'Ordem correta: fundação de São Luís → Balaiada → Revolução de 1930.',
      },
      mnemonicos: [
        {
          sigla: '1612–1615–1838',
          significado: '1612 fundação de São Luís; 1615 Guaxenduba; 1838 início da Balaiada.',
          aplicacao: 'Use como espinha cronológica mínima da história colonial e imperial maranhense.',
        },
      ],
      dicasProva: [
        'Monte uma linha do tempo curta: colonização, Império, República e período contemporâneo.',
        'Não misture franceses e holandeses nem Balaiada com movimentos vizinhos.',
      ],
      pegadinhasComparadas: [
        {
          certo: 'A Balaiada foi revolta popular maranhense do período imperial.',
          pegadinha: 'Situar a Balaiada como resistência colonial à França Equinocial.',
        },
      ],
      armadilhaBanca:
        'A banca explora anacronismo: desloca movimentos para séculos errados e troca protagonistas franceses, holandeses e populares.',
      questoesRelacionadasIds: ['pcma26-geo-mc-25', 'pcma26-geo-ce-26', 'pcma26-geo-mc-27'],
      miniQuizFixacao: [
        {
          pergunta: 'A Balaiada ocorreu principalmente em qual período?',
          opcoes: ['1612–1615', '1838–1841', '1930–1937', '1964–1985'],
          corretaIndex: 1,
          explicacao: 'A Balaiada foi revolta popular maranhense de 1838 a 1841.',
        },
        {
          pergunta: 'A Batalha de Guaxenduba está associada principalmente a:',
          opcoes: ['Expulsão dos holandeses no século XVIII', 'Resistência à França Equinocial no século XVII', 'Revolução de 1930', 'Balaiada no Império'],
          corretaIndex: 1,
          explicacao: 'Guaxenduba, em 1615, foi decisiva na resistência contra a presença francesa no Maranhão.',
        },
      ],
      questoesDisciplinaId: 'geohistoria-imperatriz',
    },
    {
      id: 'geografia-maranhao-estado-completo',
      titulo: 'Geografia do Maranhão: Relevo, Hidrografia, Vegetação, População e Economia',
      subtitulo: 'Espaço geográfico estadual, bacias, biomas, dinâmica populacional e logística no edital PCMA 2026',
      artigosOuFundamentos: [
        'Edital PCMA 2026: geografia física, política, econômica e humana do Maranhão',
        'Relevo, clima, hidrografia, vegetação, urbanização, economia, transportes, portos e aeroportos',
        'Bacias limítrofes e bacias genuinamente maranhenses',
      ],
      resumoDoutrinario:
        'A geografia do Maranhão é marcada pela posição de transição entre Amazônia, Nordeste e Centro-Oeste. Há influências de Floresta Amazônica, Cerrado e Mata dos Cocais, além de manguezais litorâneos. A hidrografia inclui bacias limítrofes e bacias genuinamente maranhenses. A economia articula agricultura, pecuária, extrativismo, indústria, comércio, serviços e corredores logísticos.',
      secoesDoutrina: [
        {
          titulo: 'Natureza e diversidade territorial',
          conteudo:
            'O território maranhense não é homogêneo. No oeste e norte há maior influência amazônica; no centro, sul e leste predominam áreas de Cerrado; a Mata dos Cocais aparece como formação de transição com babacu e carnaúba, importante para economia extrativista e comunidades tradicionais. O litoral possui manguezais e dinâmica própria. Relevo, clima e hidrografia influenciam agricultura, ocupação urbana, transportes e vulnerabilidades ambientais. Em vez de memorizar listas isoladas, relacione formação vegetal, clima, rios e atividades econômicas regionais. Essa leitura integrada evita erro em questões que tratam o estado como se fosse apenas Amazônia ou apenas Cerrado.',
          pontosChave: [
            'Maranhão é área de transição, não unidade ambiental homogênea',
            'Amazônia, Cerrado, Cocais e manguezais coexistem no estado',
            'Natureza influencia economia, transporte e ocupação territorial',
          ],
        },
        {
          titulo: 'Hidrografia, população e economia regional',
          conteudo:
            'A hidrografia maranhense combina bacias limítrofes, como Parnaíba na divisa com o Piauí e Tocantins-Araguaia/Gurupi no oeste, com bacias genuinamente maranhenses, como Mearim, Itapecuru e Munim. Os rios orientam ocupação, agricultura, transporte e redes urbanas. A população se distribui de forma desigual, com metrópole em São Luís e centros regionais como Imperatriz, Caxias, Timon, Bacabal e outros municípios. A economia combina agropecuária, extrativismo vegetal, indústria de transformação, serviços, comércio, portos, aeroportos, ferrovias e rodovias. Para investigador de polícia, a dimensão geográfica também ajuda a compreender deslocamentos, integração regional e diferenças operacionais entre litoral, capital, interior e fronteiras estaduais.',
          pontosChave: [
            'Parnaíba e Tocantins-Araguaia/Gurupi são bacias limítrofes importantes',
            'Mearim, Itapecuru e Munim são bacias genuinamente maranhenses',
            'Economia e logística variam por região e rede urbana',
          ],
        },
      ],
      exemploAplicado: {
        titulo: 'Leitura regional em operação policial',
        cenario:
          'Uma operação envolve deslocamento entre Imperatriz e o sul maranhense. A equipe precisa considerar rodovias, rede urbana regional, vegetação de Cerrado e proximidade com bacias limítrofes.',
        analisePassoAPasso: [
          'Imperatriz é centro regional relevante no sul do estado e integra fluxos com Tocantins e Pará.',
          'A análise operacional deve considerar malha viária, distância, hidrografia e características regionais.',
          'A leitura geográfica não é decorativa: influencia planejamento logístico e compreensão territorial.',
        ],
        conclusaoBanca:
          'A geografia do Maranhão deve ser estudada como espaço diversificado e integrado, não como lista solta de rios e biomas.',
      },
      mnemonicos: [
        {
          sigla: 'P-T-MIM',
          significado: 'Parnaíba e Tocantins/Gurupi limítrofes; Mearim, Itapecuru e Munim genuinamente maranhenses.',
          aplicacao: 'Use para separar bacias de divisa das bacias internas maranhenses.',
        },
      ],
      dicasProva: [
        'Relacione vegetação, clima, hidrografia e economia em vez de decorar cada item separadamente.',
        'Marque alternativa que homogeneíze o Maranhão inteiro em uma única formação vegetal.',
      ],
      pegadinhasComparadas: [
        {
          certo: 'Mearim, Itapecuru e Munim são bacias genuinamente maranhenses.',
          pegadinha: 'Afirmar que todos os rios relevantes do Maranhão pertencem exclusivamente à bacia amazônica.',
        },
      ],
      armadilhaBanca:
        'A banca costuma tratar o Maranhão como território uniforme ou misturar bacias internas com bacias limítrofes.',
      questoesRelacionadasIds: ['pcma26-geo-mc-29', 'pcma26-geo-ce-30', 'pcma26-geo-mc-31'],
      miniQuizFixacao: [
        {
          pergunta: 'Qual conjunto contém bacias genuinamente maranhenses citadas no estudo?',
          opcoes: ['Mearim, Itapecuru e Munim', 'Amazonas, Solimões e Negro', 'Parnaíba, São Francisco e Tietê', 'Gurupi, Tocantins e Xingu'],
          corretaIndex: 0,
          explicacao: 'Mearim, Itapecuru e Munim são exemplos de bacias genuinamente maranhenses.',
        },
          {
            pergunta: 'Quais formações vegetais marcam a diversidade territorial maranhense?',
            opcoes: ['Apenas pampa', 'Floresta, cerrado e cocais', 'Apenas caatinga', 'Somente manguezal'],
            corretaIndex: 1,
            explicacao: 'O estado combina influências de floresta amazônica, cerrado e mata dos cocais, além de manguezais litorâneos.',
          },
      ],
      questoesDisciplinaId: 'geohistoria-imperatriz',
    },
  ],
};
