import type { ConteudoAprofundadoTopico } from './teoriaAprofundamentoJuridico';

/**
 * APROFUNDAMENTO MANUAL — DIREITO CONSTITUCIONAL (7 TÓPICOS)
 */
export const TEORIA_APROFUNDAMENTO_CONST: Record<string, ConteudoAprofundadoTopico> = {
  'nacionalidade-direitos-politicos': {
    secoesDoutrina: [
      {
        titulo: '1. Brasileiros Natos (Art. 12, I), Naturalizados e Cargos Privativos (Art. 12, § 3º)',
        conteudo:
          'São brasileiros NATOS: (a) nascidos no Brasil, ainda que de pais estrangeiros, desde que não a serviço de seu país (jus soli mitigado); (b) nascidos no estrangeiro, de pai/mãe brasileiro a serviço do Brasil; (c) nascidos no estrangeiro de pai/mãe brasileiro, registrados em repartição brasileira competente OU que venham residir no Brasil e optem pela nacionalidade brasileira após a maioridade. Cargos PRIVATIVOS DE BRASILEIRO NATO (MP3.COM): Ministro do STF, Presidente/Vice-Presidente da República, Presidente da Câmara dos Deputados, Presidente do Senado Federal, Carreira Diplomática, Oficial das Forças Armadas e Ministro de Estado da Defesa! Cargo de Oficial da PM, Delegado da PF ou Senador comum NÃO é privativo de nato.',
        pontosChave: [
          'EC 131/2023 (NOVIDADE CONSTITUCIONAL!): A aquisição voluntária de outra nacionalidade NÃO gera mais perda automática da nacionalidade brasileira — a perda hoje só ocorre por cancelamento judicial da naturalização (fraude/atentado) ou pedido expresso perante autoridade brasileira (sem gerar apatridia).',
          'Extradição (Art. 5º, LI): Brasileiro NATO nunca é extraditado; NATURALIZADO só por crime comum praticado ANTES da naturalização ou tráfico ilícito de drogas a qualquer tempo.',
          'Ministro do STJ não é cargo privativo de brasileiro nato. Só o do STF.',
        ],
      },
      {
        titulo: '2. Direitos Políticos (Arts. 14 a 16 CF/88) e Inelegibilidade Reflexa',
        conteudo:
          'Voto obrigatório para maiores de 18 anos; facultativo para analfabetos, maiores de 70 anos e jovens de 16 e 17 anos. Inalistáveis: estrangeiros e conscritos durante o serviço militar obrigatório. Analfabetos são alistáveis, mas INELEGÍVEIS. Idades mínimas (35-30-21-18): 35 Presidente/Vice/Senador; 30 Governador/Vice; 21 Deputado/Prefeito/Vice/Juiz de Paz; 18 Vereador. Inelegibilidade reflexa (Art. 14, § 7º): cônjuge e parentes até 2º grau dos chefes do Executivo no território de jurisdição, salvo se já titular de mandato e candidato à reeleição (SV 18: dissolução conjugal no curso do mandato não afasta inelegibilidade).',
        pontosChave: [
          'Militar alistável com <10 anos de serviço que se candidata: afasta-se da atividade; com >10 anos: é agregado e, se eleito, passa para a inatividade na diplomação.',
          'Princípio da Anterioridade Eleitoral (Art. 16): lei que altera processo eleitoral aplica-se apenas a eleições após 1 ano da vigência.',
          'É vedada a cassação de direitos políticos (art. 15). A condenação criminal definitiva gera suspensão enquanto durarem seus efeitos, mesmo com pena restritiva de direitos (STF, Tema 370).',
        ],
      },
    ],
    exemploAplicado: {
      titulo: 'Casos Policiais Art. 12 e Art. 14 CF/88 (CEBRASPE / PF)',
      cenario:
        'Filha de embaixadora francesa a serviço da França nasce em São Luís/MA; além disso, brasileiro nato adquire cidadania italiana voluntariamente em 2025 por casamento.',
      analisePassoAPasso: [
        '1º — Filha de estrangeiros A SERVIÇO DE SEU PAÍS nascida no Brasil NÃO é brasileira nata (Art. 12, I, "a").',
        '2º — Pela EC 131/2023, o brasileiro nato que adquire outra nacionalidade NÃO perde a nacionalidade brasileira, salvo renúncia expressa.',
      ],
      conclusaoBanca: 'A criança não é brasileira; o cidadão brasileiro mantém sua nacionalidade nata pós-EC 131/2023.',
    },
    jurisprudenciaVinculada: [
      'EC nº 131/2023 (Art. 12, § 4º): Eliminou a perda automática por aquisição voluntária de outra nacionalidade.',
      'STF Súmula Vinculante 18: Dissolução da sociedade conjugal no curso do mandato não afasta a inelegibilidade do Art. 14 § 7º.',
    ],
    mnemonicos: [
      {
        sigla: 'MP3.COM (Nato) · 35-30-21-18 (Idades)',
        significado: 'Min. STF, Pres/Vice, Pres. Câmara, Pres. Senado, Carreira Diplomática, Oficial FA, Min. Defesa.',
        aplicacao: 'Qualquer cargo fora do MP3.COM pode ser ocupado por brasileiro naturalizado.',
      },
    ],
    dicasProva: [
      'Condenação criminal transitada em julgado e improbidade administrativa geram SUSPENSÃO dos direitos políticos (cassação é proibida pelo Art. 15).',
      'Presidente do Congresso Nacional = Presidente do Senado Federal (ambos exigem brasileiro nato).',
    ],
    pegadinhasComparadas: [
      {
        certo: 'Após a EC 131/2023, brasileiro que adquire nacionalidade estrangeira só perde a brasileira mediante pedido expresso.',
        pegadinha: 'Afirmar que brasileiro nato perde automaticamente a nacionalidade ao se naturalizar em outro país sem descendência (DESATUALIZADO!).',
      },
      {
        certo: 'O alistamento eleitoral é proibido aos estrangeiros e aos conscritos durante o serviço militar obrigatório.',
        pegadinha: 'Incluir os analfabetos entre os inalistáveis (ERRADO — analfabetos têm voto facultativo, apenas são inelegíveis).',
      },
    ],
    miniQuizFixacao: [
      {
        pergunta: 'Assinale o único cargo público abaixo que é PRIVATIVO de brasileiro nato pela CF/88:',
        opcoes: ['Ministro de Estado da Defesa.', 'Ministro do STJ.', 'Diretor-Geral da Polícia Federal.'],
        corretaIndex: 0,
        explicacao: 'Apenas Ministro da Defesa integra o rol taxativo do Art. 12, § 3º (MP3.COM).',
      },
      {
        pergunta: 'Brasileiro naturalizado envolvido em tráfico internacional de drogas pode ser extraditado pelo Brasil?',
        opcoes: [
          'Sim, por expressa exceção do Art. 5º, LI da CF/88, praticado antes ou depois da naturalização.',
          'Não, pois após naturalizado iguala-se ao brasileiro nato.',
          'Sim, apenas se o crime tiver ocorrido antes da naturalização.',
        ],
        corretaIndex: 0,
        explicacao: 'Naturalizado pode ser extraditado por crime comum antes da naturalização OU tráfico ilícito de drogas a qualquer tempo.',
      },
    ],
  },

  'administracao-publica-cf-37-41': {
    secoesDoutrina: [
      {
        titulo: '1. Princípios (Art. 37), Concurso, Acumulação Remunerada e Teto',
        conteudo:
          'O Art. 37 submete Administração Direta e Indireta ao LIMPE. Regras centrais: (1) Funções de confiança (exclusivas de servidores efetivos) vs Cargos em comissão (direção, chefia e assessoramento); (2) Acumulação remunerada de cargos públicos é PROIBIDA, salvo compatibilidade de horários nos 3 casos: 2 de professor; 1 de professor + 1 de qualquer natureza (EC 138/2025); ou 2 privativos de profissionais de saúde regulamentados; (3) Súmula Vinculante 13 (Nepotismo): vedada nomeação de parente até 3º grau para cargo em comissão/confiança, salvo cargos políticos sem fraude.',
        pontosChave: [
          'Tema 541 STF (ARE 654.432): O exercício do direito de greve é VEDADO a todos os policiais civis, federais, penais e militares.',
          'Prazo de validade do concurso: até 2 anos, prorrogável UMA vez por igual período.',
          'Tema 377 do STF: na acumulação lícita, o teto vale para cada vínculo separadamente, e não para a soma.',
          'Tema 161 do STF: quem é aprovado dentro do número de vagas tem direito subjetivo à nomeação, salvo situação excepcional.',
          'Professor com outro cargo: até a EC 138/2025, o segundo precisava ser técnico ou científico; hoje pode ser de qualquer natureza.',
        ],
      },
      {
        titulo: '2. Estabilidade (Art. 41 CF/88) e Disponibilidade',
        conteudo:
          'Adquire estabilidade após 3 ANOS de efetivo exercício o servidor nomeado por concurso para cargo efetivo, mediante avaliação especial de desempenho. O estável só perde o cargo por sentença judicial transitada em julgado, PAD com ampla defesa, avaliação periódica de desempenho (LC) ou excesso de despesa (Art. 169 §4º). Extinto o cargo, o servidor estável fica em disponibilidade com remuneração PROPORCIONAL ao tempo de serviço.',
        pontosChave: [
          'Disponibilidade do estável = remuneração PROPORCIONAL ao tempo de serviço (nunca integral!).',
          'Invalidada a demissão do estável por sentença: reintegração com indenização; eventual ocupante estável é reconduzido ao cargo de origem sem indenização.',
        ],
      },
    ],
    exemploAplicado: {
      titulo: 'Casos Art. 37 a 41 CF/88 — Greve Policial & Disponibilidade',
      cenario:
        'Policiais civis deflagram greve com paralisação total alegando omissão legislativa; em outro órgão, cargo ocupado por servidor estável é extinto e o gestor suspende seu salário na disponibilidade.',
      analisePassoAPasso: [
        '1º — Tema 541 STF: policiais civis e forças de segurança pública não possuem direito de greve.',
        '2º — Art. 41 § 3º CF: na disponibilidade por extinção do cargo, o servidor estável recebe remuneração proporcional ao tempo de serviço.',
      ],
      conclusaoBanca: 'Greve policial é inconstitucional e disponibilidade garante remuneração proporcional.',
    },
    jurisprudenciaVinculada: [
      'STF ARE 654.432 (Tema 541): É vedado o exercício do direito de greve aos policiais civis e servidores da segurança pública.',
      'STF Tema 161 (RE 598.099): aprovado dentro do número de vagas do edital tem direito subjetivo à nomeação. Tema 784 (RE 837.311): o excedente só tem esse direito se for preterido de forma arbitrária e imotivada.',
    ],
    mnemonicos: [
      {
        sigla: '2 PROF · 1 PROF + QUALQUER · 2 SAÚDE',
        significado: 'Únicas 3 hipóteses lícitas de acumulação remunerada (havendo compatibilidade de horários).',
        aplicacao: 'No STF, o teto constitucional incide isoladamente sobre cada vínculo lícito acumulado.',
      },
    ],
    dicasProva: [
      'Edital anterior à EC 138/2025 ainda pode cobrar a regra antiga: com o cargo de professor, só outro técnico ou científico.',
      'Agentes públicos respondem regressivamente apenas por DOLO ou CULPA.',
    ],
    pegadinhasComparadas: [
      {
        certo: 'É vedado o exercício do direito de greve por policiais civis, militares, federais, rodoviários federais e penais.',
        pegadinha: 'Afirmar que policiais civis podem fazer greve diante da ausência de lei específica regulamentadora (ERRADO — Tema 541 STF!).',
      },
      {
        certo: 'A remuneração do servidor estável em disponibilidade por extinção do cargo será PROPORCIONAL ao tempo de serviço.',
        pegadinha: 'Afirmar que o servidor estável em disponibilidade recebe vencimentos INTEGRAIS (ERRADO — Art. 41 § 3º!).',
      },
    ],
    miniQuizFixacao: [
      {
        pergunta: 'Segundo o STF, em relação ao direito de greve dos policiais civis, é correto afirmar que:',
        opcoes: [
          'É constitucionalmente vedado a todos os servidores que atuam na segurança pública.',
          'É permitido com aviso prévio de 72 horas.',
          'Só é proibido aos policiais militares.',
        ],
        corretaIndex: 0,
        explicacao: 'Tema 541 do STF estendeu a proibição de greve a todos os policiais da segurança pública.',
      },
      {
        pergunta: 'Em caso de extinção do cargo ocupado por servidor estável, ele ficará em disponibilidade com remuneração:',
        opcoes: ['Proporcional ao tempo de serviço.', 'Integral até nova nomeação.', 'Suspensa sem ônus.'],
        corretaIndex: 0,
        explicacao: 'Art. 41, § 3º CF/88 determina remuneração proporcional ao tempo de serviço.',
      },
    ],
  },

  'controle-constitucionalidade-funcoes-essenciais': {
    secoesDoutrina: [
      {
        titulo: '1. Controle Difuso vs Concentrado (ADI, ADC, ADO, ADPF) e SV 10',
        conteudo:
          'No Controle Difuso (caso concreto), aplica-se a Cláusula de Reserva de Plenário (Art. 97 CF e Súmula Vinculante 10): órgão fracionário não pode declarar inconstitucionalidade de lei ou afastar sua incidência sem voto da maioria absoluta do Plenário ou Órgão Especial. No Controle Concentrado no STF: ADI (lei federal/estadual pós-88), ADC (lei federal), ADO (omissão normativa) e ADPF (lei MUNICIPAL, norma pré-constitucional de 1988 ou atos sem outro meio eficaz). Legitimados (Art. 103): Governador, Mesa de Assembleia e Confederação/Entidade de classe nacional precisam demonstrar pertinência temática.',
        pontosChave: [
          'Lei MUNICIPAL contrária à CF/88 NÃO cabe ADI no STF — cabe ADPF no STF ou ADI no TJ frente à Constituição Estadual.',
          'Súmula Vinculante (Art. 103-A): aprovada por 2/3 do STF (8 ministros); descumprida, cabe Reclamação ao STF.',
        ],
      },
      {
        titulo: '2. Ministério Público, Advocacia Pública e Defensoria Pública',
        conteudo:
          'O Ministério Público (Arts. 127–130 CF) possui unidade, indivisibilidade e independência funcional, incumbindo-lhe o CONTROLE EXTERNO DA ATIVIDADE POLICIAL (Art. 129, VII), a titularidade da ação penal pública e o poder de conduzir investigações criminais próprias (PIC — Tema 184 STF), respeitando a reserva de jurisdição. A Defensoria Pública presta assistência jurídica integral e gratuita aos necessitados.',
        pontosChave: [
          'MP exerce controle EXTERNO da atividade policial (controle interno cabe à Corregedoria policial).',
          'PGR é nomeado pelo Presidente após aprovação pela maioria absoluta do Senado (sem lista tríplice obrigatória; nos estados, o PGJ sai de lista tríplice).',
        ],
      },
    ],
    exemploAplicado: {
      titulo: 'Análise CEBRASPE — Lei Municipal, Órgão Fracionário e MP',
      cenario:
        'Associação ajuíza ADI no STF contra lei municipal; paralelamente, Câmara Criminal do TJ afasta aplicação de lei federal sem ir ao Plenário.',
      analisePassoAPasso: [
        '1º erro: Lei municipal não é objeto de ADI no STF — o instrumento cabível é a ADPF.',
        '2º erro: Câmara fracionária violou a Súmula Vinculante 10 (Art. 97 CF) ao afastar lei sem submeter ao Pleno/Órgão Especial.',
      ],
      conclusaoBanca: 'Cabe ADPF (não ADI) contra lei municipal e houve violação da Súmula Vinculante 10.',
    },
    jurisprudenciaVinculada: [
      'STF Súmula Vinculante 10: Viola a reserva de plenário a decisão de órgão fracionário que afasta incidência de lei sem declarar expressamente sua inconstitucionalidade.',
      'STF Tema 184 (RE 593.727): MP dispõe de competência para promover investigações criminais por autoridade própria.',
    ],
    mnemonicos: [
      {
        sigla: 'ADI = Fed/Est Pós-88 | ADPF = Municipal + Pré-88',
        significado: 'ADPF atua subsidiariamente para leis municipais e direito anterior à Constituição de 1988.',
        aplicacao: 'Resolve imediatamente a escolha da ação no STF.',
      },
    ],
    dicasProva: [
      'Reclamação Constitucional contra ato administrativo que contraria Súmula Vinculante exige prévio esgotamento das vias administrativas (Lei 11.417/06).',
      'Entidades de classe precisam comprovar abrangência nacional (mínimo em 9 estados) e pertinência temática.',
    ],
    pegadinhasComparadas: [
      {
        certo: 'Cabe ADPF no STF contra lei municipal que viole preceito fundamental da Constituição Federal.',
        pegadinha: 'Afirmar que cabe ADI diretamente no STF para questionar lei municipal frente à CF/88 (ERRADO!).',
      },
      {
        certo: 'O Ministério Público exerce controle externo da atividade policial sem subordinação hierárquica administrativa.',
        pegadinha: 'Dizer que o MP exerce controle hierárquico interno sobre delegados e escrivães (ERRADO!).',
      },
    ],
    miniQuizFixacao: [
      {
        pergunta: 'Qual ação do controle concentrado no STF é cabível para impugnar lei MUNICIPAL contrária à CF/88?',
        opcoes: ['ADPF.', 'ADI perante o STF.', 'ADC.'],
        corretaIndex: 0,
        explicacao: 'Leis municipais e normas pré-constitucionais são impugnadas no STF via ADPF (Art. 102 § 1º CF e Lei 9.882/99).',
      },
      {
        pergunta: 'A decisão de uma Câmara Criminal de TJ que afasta a aplicação de lei federal sem submetê-la ao Plenário viola:',
        opcoes: ['A Súmula Vinculante nº 10 (Reserva de Plenário).', 'A Súmula Vinculante nº 14.', 'A Súmula Vinculante nº 5.'],
        corretaIndex: 0,
        explicacao: 'Art. 97 CF e SV 10 exigem maioria absoluta do Pleno ou Órgão Especial.',
      },
    ],
  },

  'const-teoria-aplicabilidade-normas': {
    secoesDoutrina: [
      {
        titulo: '1. Classificação da CF/88 & Aplicabilidade das Normas (José Afonso da Silva)',
        conteudo:
          'A CF/88 é Promulgada, Escrita, Analítica, Dogmática, Rígida, Formal e Dirigente. Eficácia das normas: (1) PLENA: aplicabilidade direta, imediata e integral sem restrição por lei (ex.: Art. 144, remédios constitucionais); (2) CONTIDA: aplicabilidade direta e imediata, mas PODE ser restringida por lei (ex.: Art. 5º, XIII — liberdade profissional); (3) LIMITADA: aplicabilidade mediata e reduzida, dependendo de lei regulamentadora para seu efeito principal, embora já possua eficácia mínima negativa/vedativa (ex.: greve do servidor civil — Art. 37, VII).',
        pontosChave: [
          'Norma de eficácia CONTIDA produz todos os efeitos JÁ até a lei restringir; norma LIMITADA aguarda lei para o efeito principal.',
          'Preâmbulo da CF/88 não tem força normativa vinculante nem serve como paradigma de controle.',
          'Toda norma constitucional tem ao menos eficácia negativa: revoga a lei anterior contrária e impede a lei nova contrária.',
          'Recepção: a lei anterior compatível com a nova Constituição continua valendo. Repristinação não é automática: depende de previsão expressa (LINDB, art. 2º, § 3º).',
        ],
      },
      {
        titulo: '2. Poder Constituinte & Cláusulas Pétreas (Art. 60, § 4º)',
        conteudo:
          'O Poder Constituinte Originário é inicial, autônomo, ilimitado juridicamente e incondicionado. O Derivado Reformador (Emendas) é limitado formalmente (iniciativa: 1/3 Câmara, 1/3 Senado, Presidente ou >50% das Assembleias Estaduais; quórum: 3/5 em 2 turnos nas duas Casas; sem sanção presidencial), circunstancialmente (proibida EC em intervenção federal, estado de defesa ou estado de sítio) e materialmente pelas Cláusulas Pétreas (FO-DI-VO-SE: Federação, Direitos/Garantias Individuais, Voto direto/secreto/universal/periódico e Separação dos Poderes).',
        pontosChave: [
          'PEC rejeitada não pode ser reapresentada na mesma sessão legislativa (Art. 60, § 5º).',
          'Leis pré-1988 incompatíveis com a CF/88 são NÃO RECEPCIONADAS (revogação), não declaradas inconstitucionais.',
          'Mutação constitucional: muda a interpretação, sem mudar o texto.',
        ],
      },
    ],
    exemploAplicado: {
      titulo: 'Classificação CEBRASPE — Art. 5º XIII & Cláusula Pétrea',
      cenario:
        'Assertiva diz que Art. 5º, XIII tem eficácia limitada e que o presidencialismo é cláusula pétrea expressa no Art. 60, § 4º.',
      analisePassoAPasso: [
        '1º erro: Art. 5º, XIII tem eficácia CONTIDA ("atendidas as qualificações que a lei estabelecer").',
        '2º erro: Presidencialismo e República não figuram expressamente nas cláusulas pétreas (FO-DI-VO-SE).',
      ],
      conclusaoBanca: 'Ambas as proposições são falsas.',
    },
    jurisprudenciaVinculada: [
      'STF ADI 2.024: Cláusulas pétreas protegem o núcleo essencial sem impedir reformas razoáveis que não o anulem.',
    ],
    mnemonicos: [
      {
        sigla: 'FO-DI-VO-SE (Art. 60 § 4º)',
        significado: 'Forma federativa · Direitos individuais · Voto · Separação dos Poderes.',
        aplicacao: 'Emenda Constitucional nunca passa por sanção ou veto do Presidente.',
      },
    ],
    dicasProva: [
      'Direitos individuais abrangem garantias espalhadas pela Constituição (ex.: anterioridade tributária e anualidade eleitoral).',
      'Não existe declaração de inconstitucionalidade de norma constitucional originária.',
    ],
    pegadinhasComparadas: [
      {
        certo: 'Norma constitucional de eficácia contida tem aplicabilidade direta e imediata e produz todos os efeitos até que a lei a restrinja.',
        pegadinha: 'Dizer que norma de eficácia contida não produz efeitos enquanto não houver regulamentação legal (ERRADO — isso é limitada!).',
      },
      {
        certo: 'Na intervenção federal, estado de defesa ou estado de sítio, fica vedada apenas a aprovação de Emendas Constitucionais.',
        pegadinha: 'Afirmar que medidas provisórias e leis ordinárias também ficam proibidas nesses períodos (ERRADO!).',
      },
    ],
    miniQuizFixacao: [
      {
        pergunta: 'O Art. 5º, XIII ("é livre o exercício de qualquer trabalho... atendidas as qualificações que a lei estabelecer") é norma de eficácia:',
        opcoes: ['Contida.', 'Limitada programática.', 'Exaurida.'],
        corretaIndex: 0,
        explicacao: 'Tem aplicabilidade imediata, podendo ser restringida pela legislação infraconstitucional.',
      },
      {
        pergunta: 'Qual item NÃO consta expressamente nas cláusulas pétreas do Art. 60, § 4º da CF/88?',
        opcoes: ['Sistema presidencialista de governo.', 'Forma federativa de Estado.', 'Separação dos Poderes.'],
        corretaIndex: 0,
        explicacao: 'FO-DI-VO-SE protege Federação, Voto, Separação dos Poderes e Direitos e Garantias Individuais.',
      },
    ],
  },

  'const-nacionalidade-direitos-politicos': {
    secoesDoutrina: [
      {
        titulo: '1. Regime Atualizado da Nacionalidade (EC 131/2023) & Naturalização',
        conteudo:
          'Pela EC nº 131/2023 (Art. 12, § 4º), só perde a nacionalidade brasileira quem tiver cancelada a naturalização por sentença judicial por fraude ou atentado à ordem constitucional e ao Estado Democrático, OU quem fizer pedido expresso de perda perante autoridade competente (salvo se gerar apatridia). Naturalização ordinária (países de língua portuguesa): 1 ano de residência ininterrupta + idoneidade moral; extraordinária (qualquer estrangeiro): mais de 15 anos ininterruptos sem condenação penal, desde que requeira.',
        pontosChave: [
          'EC 131/2023 eliminou a perda automática da nacionalidade por obtenção voluntária de outra cidadania.',
          'Naturalização extraordinária (>15 anos + sem condenação penal) é ato vinculado se requerida.',
        ],
      },
      {
        titulo: '2. Direitos Políticos Negativos & Condenação Criminal (Tema 370 STF)',
        conteudo:
          'O Art. 15 veda a CASSAÇÃO de direitos políticos, admitindo apenas perda ou suspensão (incapacidade civil absoluta, condenação criminal transitada em julgado enquanto durarem seus efeitos, improbidade administrativa e recusa à prestação alternativa). Pelo Tema 370 do STF, a condenação criminal definitiva suspende direitos políticos mesmo quando a pena privativa é substituída por restritiva de direitos.',
        pontosChave: [
          'Condenação criminal definitiva suspende direitos políticos inclusive em pena restritiva de direitos ou multa (Tema 370 STF).',
          'Português equiparado (Art. 12 § 1º) tem direitos de brasileiro naturalizado, não podendo ocupar cargos privativos de nato.',
        ],
      },
    ],
    exemploAplicado: {
      titulo: 'Casos EC 131/2023 & Tema 370 STF (PF / PCMA)',
      cenario:
        'Réu condenado definitivamente a prestação de serviços à comunidade alega manter o direito de votar; servidora brasileira adquire cidadania espanhola por residência.',
      analisePassoAPasso: [
        '1º — Pelo Tema 370 STF, a condenação criminal definitiva suspende os direitos políticos mesmo na pena alternativa.',
        '2º — Pela EC 131/2023, a aquisição voluntária da cidadania espanhola não retira a nacionalidade brasileira.',
      ],
      conclusaoBanca: 'Direitos políticos suspensos durante a pena; nacionalidade brasileira preservada.',
    },
    jurisprudenciaVinculada: [
      'STF Tema 370 (RE 601.182): Suspensão de direitos políticos do art. 15, III aplica-se também à pena privativa substituída por restritiva de direitos.',
      'EC nº 131/2023: Suprimiu a perda automática por múltipla nacionalidade.',
    ],
    mnemonicos: [
      {
        sigla: 'EC 131 = Múltipla Cidadania Permitida | Tema 370 = Pena Alternativa Suspende Voto',
        significado: 'Duas atualizações vitais dos Arts. 12 e 15 da CF/88.',
        aplicacao: 'Neutraliza pegadinhas sobre perda de cidadania e suspensão eleitoral.',
      },
    ],
    dicasProva: [
      'Naturalização ordinária é discricionária; extraordinária (>15 anos sem condenação penal) é vinculada se requerida.',
      'A suspensão eleitoral decorrente de condenação criminal cessa automaticamente após a extinção da punibilidade pelo cumprimento da pena (não exige reabilitação!).',
    ],
    pegadinhasComparadas: [
      {
        certo: 'A suspensão dos direitos políticos prevista no Art. 15, III incide mesmo com substituição por pena restritiva de direitos.',
        pegadinha: 'Afirmar que penas alternativas ou sursis impedem a suspensão dos direitos políticos (ERRADO — Tema 370 STF!).',
      },
      {
        certo: 'Cidadãos de países de língua portuguesa requerem apenas 1 ano de residência ininterrupta e idoneidade moral para naturalização ordinária.',
        pegadinha: 'Exigir 15 anos de residência para cidadão português ou cabo-verdiano na naturalização ordinária (ERRADO!).',
      },
    ],
    miniQuizFixacao: [
      {
        pergunta: 'Com a EC nº 131/2023, o cancelamento de nacionalidade por sentença judicial ocorre apenas ao naturalizado em caso de:',
        opcoes: [
          'Fraude no processo de naturalização ou atentado contra a ordem constitucional e o Estado Democrático.',
          'Aquisição voluntária de outra nacionalidade.',
          'Ausência do Brasil por mais de 5 anos.',
        ],
        corretaIndex: 0,
        explicacao: 'EC 131/2023 restringiu o cancelamento judicial à fraude ou atentado à ordem constitucional.',
      },
      {
        pergunta: 'Sobre o efeito da condenação criminal transitada em julgado quanto aos direitos políticos (Tema 370 STF):',
        opcoes: [
          'Suspende automaticamente os direitos políticos enquanto durarem seus efeitos, inclusive na pena restritiva de direitos.',
          'Cassa definitivamente os direitos políticos por 8 anos.',
          'Só suspende no regime fechado.',
        ],
        corretaIndex: 0,
        explicacao: 'O Art. 15, III é autoaplicável independentemente da modalidade da pena imposta.',
      },
    ],
  },

  'const-organizacao-estado-competencias': {
    secoesDoutrina: [
      {
        titulo: '1. Federação Brasileira e Repartição de Competências (Arts. 18 a 33 CF)',
        conteudo:
          'União, Estados, DF e Municípios são entes federativos autônomos (sem soberania nem secessão). Competência Administrativa EXCLUSIVA da União (Art. 21 — indelegável): manter relações internacionais, emitir moeda, manter a PF e a PRF e organizar e manter as polícias e os bombeiros do DF (SV 39). Competência Legislativa PRIVATIVA da União (Art. 22 — delegável aos Estados via Lei Complementar em questões específicas): Direito Civil, Comercial, PENAL, PROCESSUAL, Eleitoral, Trabalho, TRÂNSITO E TRANSPORTE, Desapropriação. Competência CONCORRENTE (Art. 24 — União, Estados e DF, SEM Municípios!): Tributário, Financeiro, PENITENCIÁRIO, Urbanístico, PROCEDIMENTOS em matéria processual e Organização das Polícias Civis.',
        pontosChave: [
          'Direito Penal, Processual e Trânsito = PRIVATIVA da União (Art. 22); Direito Penitenciário e Procedimentos = CONCORRENTE (Art. 24).',
          'Municípios legislam sobre interesse local e suplementam legislação federal/estadual no que couber (Art. 30, I e II).',
          'Na competência concorrente, a União edita normas gerais. Sem lei federal, o Estado legisla plenamente. A lei federal posterior suspende (não revoga) a parte contrária da lei estadual (art. 24, §§ 1º a 4º).',
          'Para o art. 22, I, memorize CAPACETE DE PM: Civil, Agrário, Penal, Aeronáutico, Comercial, Eleitoral, Trabalho, Espacial, Desapropriação, Processual e Marítimo.',
        ],
      },
      {
        titulo: '2. Intervenção Federal (Art. 34) e Estadual (Art. 35)',
        conteudo:
          'A União só intervém em Estados e DF nas hipóteses taxativas do Art. 34; o decreto interventivo do Presidente vai ao Congresso em 24 horas (dispensada apreciação congressual quando se limita a suspender ato impugnado em ADI interventiva). A União NUNCA intervém diretamente em Município localizado em Estado-membro (cabe ao respectivo Estado — Art. 35); só intervém em Município situado em Território Federal.',
        pontosChave: [
          'Intervenção Federal em Município de Estado = PROIBIDA (Art. 35: cabe ao Estado!).',
          'DF acumula competências legislativas estaduais e municipais, vedada sua divisão em municípios.',
        ],
      },
    ],
    exemploAplicado: {
      titulo: 'Casos STF — Competência Legislativa de Trânsito & Penal Estadual',
      cenario:
        'Lei estadual do Maranhão cria nova infração de trânsito autônoma com apreensão imediata de veículos fora das hipóteses do CTB.',
      analisePassoAPasso: [
        '1º — Trânsito e transporte é competência legislativa PRIVATIVA da União (Art. 22, XI CF).',
        '2º — Sem Lei Complementar federal autorizativa específica, lei estadual criando regra de trânsito/infração é formalmente INCONSTITUCIONAL.',
      ],
      conclusaoBanca: 'Lei estadual inconstitucional por invasão do Art. 22, XI da CF/88.',
    },
    jurisprudenciaVinculada: [
      'STF Súmula Vinculante 39: Compete privativamente à União legislar sobre vencimentos das polícias civil/militar e bombeiros do DF.',
      'STF ADI 3.196: Legislar sobre trânsito, multas e CNH é privativo da União.',
    ],
    mnemonicos: [
      {
        sigla: 'CAPACETE DE PM + Trânsito (Art. 22 União) | PU-TE-FO-PE (Art. 24 Concorrente)',
        significado: 'Penal/Processo/Trânsito = União (Art. 22); Penitenciário/Procedimentos = Concorrente (Art. 24).',
        aplicacao: 'Evita misturar Direito Penal/Processual com Penitenciário/Procedimentos.',
      },
    ],
    dicasProva: [
      'A competência legislativa concorrente não inclui os Municípios (apenas União, Estados e DF).',
      'Polícia Militar/Civil/CBM do DF são organizados e mantidos pela União (Art. 21, XIV), mas subordinados ao Governador do DF (Art. 144 §6º).',
    ],
    pegadinhasComparadas: [
      {
        certo: 'Legislar sobre Direito Penal, Processual Penal e Trânsito compete privativamente à União (Art. 22, I e XI CF).',
        pegadinha: 'Incluir Direito Penal e Trânsito na competência legislativa concorrente de Estados e Municípios (ERRADO!).',
      },
      {
        certo: 'A União não pode intervir diretamente em Município localizado em Estado-membro.',
        pegadinha: 'Afirmar que o Presidente pode decretar intervenção federal direta em prefeitura estadual em grave crise (ERRADO!).',
      },
    ],
    miniQuizFixacao: [
      {
        pergunta: 'Qual matéria pertence à competência legislativa CONCORRENTE entre União, Estados e DF (Art. 24 CF/88)?',
        opcoes: ['Direito Penitenciário e Procedimentos em Matéria Processual.', 'Direito Penal e Processo Penal.', 'Trânsito e Transporte.'],
        corretaIndex: 0,
        explicacao: 'Penal, Processo e Trânsito pertencem ao Art. 22 (privativa da União); Penitenciário e Procedimentos integram o Art. 24.',
      },
      {
        pergunta: 'A competência privativa da União (Art. 22) pode ser delegada aos Estados desde que:',
        opcoes: [
          'Haja Lei Complementar federal autorizando legislar sobre questões específicas.',
          'Haja decreto presidencial autorizado pelo Governador.',
          'Haja aprovação por lei ordinária estadual.',
        ],
        corretaIndex: 0,
        explicacao: 'Art. 22, parágrafo único exige Lei Complementar federal para delegar questões específicas.',
      },
    ],
  },

  'const-poderes-funcoes-essenciais-defesa': {
    secoesDoutrina: [
      {
        titulo: '1. CPIs (Art. 58 § 3º) & Defesa do Estado (Estado de Defesa vs Estado de Sítio)',
        conteudo:
          'CPIs têm poderes de investigação próprios das autoridades judiciais: podem quebrar sigilo bancário, fiscal e de dados telefônicos passados e ouvir testemunhas/investigados (sem condução coercitiva de investigado — ADPF 444). Pela Reserva de Jurisdição, CPI NÃO pode decretar prisão preventiva (só flagrante), busca domiciliar, interceptação telefônica nem indisponibilidade/sequestro de bens. Defesa do Estado: Estado de Defesa (Art. 136 — locais restritos, até 30d+30d, Presidente decreta e submete em 24h ao CN); Estado de Sítio (Art. 137 — Presidente solicita autorização PRÉVIA do CN por maioria absoluta).',
        pontosChave: [
          'CPI pode quebrar sigilo bancário, fiscal e de registros telefônicos; NÃO pode ordenar grampo, busca domiciliar nem preventiva.',
          'Estado de Defesa = decreta e depois submete em 24h ao CN; Estado de Sítio = autorização PRÉVIA do CN.',
          'Testemunha convocada pela CPI é obrigada a comparecer e pode ser conduzida.',
        ],
      },
      {
        titulo: '2. Medidas Provisórias (Art. 62) & Imunidades Parlamentares',
        conteudo:
          'MP tem prazo de 60 + 60 dias (tranca pauta após 45 dias), sendo VEDADA sua edição sobre: nacionalidade/cidadania/direitos políticos, DIREITO PENAL, PROCESSUAL PENAL, PROCESSUAL CIVIL, matéria de Lei Complementar e detenção/sequestro de bens. Imunidades (Art. 53): parlamentares federais têm imunidade material (opiniões, palavras e votos — para vereadores, apenas na circunscrição do município!) e formal (só prisão em flagrante de crime inafiançável).',
        pontosChave: [
          'Vereador tem imunidade material apenas nos limites do Município e não tem imunidade formal nem foro constitucional na CF.',
          'Medida Provisória nunca pode criar tipo penal ou aumentar pena.',
          'O prazo da MP fica suspenso no recesso do Congresso.',
          'O STF já admitiu MP em matéria penal quando favorável ao réu, como na entrega de armas.',
        ],
      },
    ],
    exemploAplicado: {
      titulo: 'Poderes de CPI vs Reserva de Jurisdição (CEBRASPE PF/PCMA)',
      cenario:
        'CPI federal determina quebra de sigilo bancário/fiscal, interceptação telefônica em tempo real e busca e apreensão na casa do investigado.',
      analisePassoAPasso: [
        '1º ato (sigilo bancário/fiscal): VÁLIDO por autoridade própria da CPI federal/estadual (CPI municipal não tem!).',
        '2º e 3º atos (grampo e busca domiciliar): NULOS — dependem de reserva de jurisdição (ordem judicial).',
      ],
      conclusaoBanca: 'Apenas a quebra de sigilo bancário/fiscal é válida sem ordem judicial.',
    },
    jurisprudenciaVinculada: [
      'STF MS 23.452: CPI não pode decretar interceptação telefônica, busca domiciliar nem prisão preventiva.',
      'STF: CPI de Câmara Municipal não detém poder de quebrar sigilo bancário/fiscal.',
    ],
    mnemonicos: [
      {
        sigla: 'CPI QUEBRA (B-F-D) · SÓ JUIZ PRENDE, GRAMPEIA, BUSCA',
        significado: 'Bancário/Fiscal/Dados = CPI pode; Prisão (salvo flagrante)/Grampo/Busca domiciliar = só Juiz.',
        aplicacao: 'Use para separar o que a CPI determina sozinha do que depende de juiz.',
      },
    ],
    dicasProva: [
      'Durante o Estado de Defesa pode haver restrição ao sigilo de correspondência e prisão por crime contra o Estado por até 10 dias comunicada ao juiz.',
      'MP rejeitada ou que perdeu a eficácia não pode ser reeditada na mesma sessão legislativa (CF, art. 62, § 10). PEC rejeitada também não volta na mesma sessão (art. 60, § 5º).',
    ],
    pegadinhasComparadas: [
      {
        certo: 'A decretação do Estado de Sítio depende de autorização prévia da maioria absoluta do Congresso Nacional.',
        pegadinha: 'Afirmar que o Presidente decreta o Estado de Sítio e comunica ao Congresso em 24h (ERRADO — isso é Estado de Defesa!).',
      },
      {
        certo: 'CPI de Câmara Municipal não pode, por ato próprio, quebrar sigilo bancário ou fiscal.',
        pegadinha: 'Estender à CPI municipal os poderes de quebra de sigilo das CPIs federais e estaduais.',
      },
    ],
    miniQuizFixacao: [
      {
        pergunta: 'Assinale a única medida que uma CPI Federal PODE determinar diretamente por autoridade própria:',
        opcoes: [
          'Quebra dos sigilos bancário, fiscal e de registros telefônicos passados.',
          'Busca e apreensão domiciliar.',
          'Interceptação telefônica em tempo real.',
        ],
        corretaIndex: 0,
        explicacao: 'Sigilos bancário/fiscal/dados cabem à CPI federal/estadual; grampo, busca domiciliar e preventiva pertencem ao juiz.',
      },
      {
        pergunta: 'É vedada a edição de Medida Provisória (Art. 62 CF/88) sobre:',
        opcoes: [
          'Direito Penal, Processual Penal e Processual Civil.',
          'Criação de tributo ordinário para o exercício seguinte.',
          'Reajuste salarial de servidores públicos.',
        ],
        corretaIndex: 0,
        explicacao: 'Art. 62, § 1º, I, "b" proíbe expressamente MP sobre direito penal, processual penal e processual civil.',
      },
    ],
  },
};
