import type { CuradoriaTopicoTeoria } from './teoriaCuradoriaTypes';

// Constitucional, Penal, Processo Penal, Legislação Penal Especial e Administrativo.
export const CURADORIA_DIREITO_A: Record<string, CuradoriaTopicoTeoria> = {
  // ---------------- DIREITO CONSTITUCIONAL ----------------
  'art-144-seguranca-publica': {
    tabelaComparativa: {
      titulo: 'Órgãos do Art. 144 da CF/88 — Vinculação e Atribuição (redação da EC nº 142/2026)',
      colunas: ['Órgão', 'Vinculação', 'Atribuição central'],
      linhas: [
        ['Polícia Federal (§ 1º)', 'União — órgão permanente', 'Polícia judiciária da União; infrações contra bens, serviços e interesses da União, inclusive o meio ambiente; crimes de repercussão interestadual ou internacional, como os de organizações criminosas e milícias privadas; tráfico de drogas, contrabando e descaminho; polícia marítima, aeroportuária e de fronteiras'],
        ['Polícia Rodoviária Federal (§§ 2º e 2º-A)', 'União — órgão permanente', 'Policiamento ostensivo das rodovias, ferrovias e hidrovias federais; por ordem da União, proteção de bens federais e auxílio aos Estados a pedido do Governador'],
        ['Polícias Civis (§ 4º)', 'Estados e DF — dirigidas por delegado de carreira', 'Polícia judiciária e apuração de infrações penais, exceto as militares e as de competência da União'],
        ['Polícias Militares e Corpos de Bombeiros (§§ 5º e 6º)', 'Estados e DF — forças auxiliares e reserva do Exército, subordinadas aos Governadores', 'PM: polícia ostensiva e preservação da ordem pública · CBM: atividades de defesa civil'],
        ['Polícias Penais (§ 5º-A — EC 104/2019)', 'União, Estados e DF — vinculadas ao órgão administrador do sistema penal', 'Custódia, ordem e disciplina e segurança dos estabelecimentos penais; órgãos de natureza civil'],
        ['Polícias Municipais (inciso VII e § 8º-A — EC 142/2026)', 'Municípios — natureza civil, criação facultativa', 'Policiamento ostensivo e comunitário, com acreditação periódica pelo conselho estadual de segurança pública'],
        ['Guardas Municipais (§ 8º)', 'Municípios', 'Proteção de bens, serviços e instalações municipais; integram o SUSP (STF, ADPF 995)'],
        ['Órgãos do socioeducativo (§ 5º-B — EC 142/2026)', 'Estados e DF', 'Segurança e gestão das unidades socioeducativas'],
      ],
    },
    dicasProva: [
      'A EC nº 142/2026 mudou o rol: saiu a Polícia Ferroviária Federal (inciso III revogado) e entraram as polícias municipais (inciso VII). Se o seu edital foi publicado antes de dezembro de 2026, responda pelo rol anterior.',
      'O STF trata o rol de órgãos do art. 144 como taxativo: o Estado não pode criar nova "polícia" fora dele por lei ou constituição estadual.',
      'Polícia Civil não apura crime militar nem infração de competência da União — a ressalva do § 4º é cobrada literalmente.',
      'PMs e CBMs são forças auxiliares e reserva do Exército (§ 6º), mas se subordinam aos Governadores, junto com as polícias civis, as polícias penais e os órgãos do socioeducativo; a Polícia Penal só entrou no texto com a EC 104/2019.',
      'Guarda não vira polícia por decreto: a polícia municipal depende de lei, receita própria, formação no padrão nacional e acreditação; onde ela existir, não pode haver outro órgão municipal com a mesma atribuição.',
    ],
  },
  'art-5-garantias-fundamentais': {
    tabelaComparativa: {
      titulo: 'Remédios Constitucionais do Art. 5º',
      colunas: ['Remédio', 'Bem protegido', 'Legitimidade e custo'],
      linhas: [
        ['Habeas corpus (LXVIII)', 'Liberdade de locomoção ameaçada ou violada por ilegalidade ou abuso de poder', 'Qualquer pessoa, sem advogado; gratuito (LXXVII)'],
        ['Mandado de segurança (LXIX e LXX)', 'Direito líquido e certo não amparado por HC ou HD', 'Exige advogado; prazo decadencial de 120 dias (Lei 12.016/09)'],
        ['Habeas data (LXXII)', 'Conhecer ou retificar informações pessoais em bancos de dados públicos', 'Gratuito; exige prévia recusa administrativa (Súmula 2 STJ)'],
        ['Mandado de injunção (LXXI)', 'Falta de norma regulamentadora que torne inviável direito constitucional', 'Rito da Lei 13.300/16 (posição concretista)'],
        ['Ação popular (LXXIII)', 'Patrimônio público, moralidade administrativa, meio ambiente e patrimônio histórico-cultural', 'Somente o cidadão (eleitor); isento de custas, salvo má-fé'],
      ],
    },
    mnemonicos: [
      {
        sigla: 'FDS',
        significado: 'Flagrante delito, Desastre, Socorro',
        aplicacao: 'As três hipóteses que autorizam entrar na casa sem consentimento a qualquer hora. Por determinação judicial, só durante o dia (art. 5º, XI).',
      },
    ],
    dicasProva: [
      'Inviolabilidade do domicílio: flagrante, desastre e socorro a qualquer hora; ordem judicial apenas durante o dia. Para o STF (Tema 280), o ingresso sem mandado exige fundadas razões justificadas a posteriori.',
      'Interceptação telefônica (XII) só por ordem judicial e para investigação criminal ou instrução processual penal; a prova pode depois ser emprestada a processo administrativo.',
      'Ninguém será preso senão em flagrante ou por ordem escrita e fundamentada de autoridade judiciária (LXI), salvo transgressão militar ou crime propriamente militar.',
    ],
  },
  'nacionalidade-direitos-politicos': {
    tabelaComparativa: {
      titulo: 'Brasileiro Nato x Naturalizado',
      colunas: ['Critério', 'Nato', 'Naturalizado'],
      linhas: [
        ['Aquisição', 'Originária (art. 12, I): nascido no Brasil, ou no exterior com pai ou mãe brasileiros nas hipóteses constitucionais', 'Derivada, por manifestação de vontade (art. 12, II)'],
        ['Cargos privativos (art. 12, § 3º)', 'Pode ocupar todos', 'Não pode ser Presidente/Vice, Presidente da Câmara ou do Senado, Ministro do STF, da carreira diplomática, oficial das Forças Armadas nem Ministro de Estado da Defesa'],
        ['Extradição (art. 5º, LI)', 'Nunca é extraditado', 'Pode ser: crime comum praticado antes da naturalização ou envolvimento comprovado em tráfico de drogas'],
        ['Perda (art. 12, § 4º — EC 131/2023)', 'Só por pedido expresso, desde que não gere apatridia', 'Cancelamento judicial por fraude na naturalização ou atentado contra a ordem constitucional e o Estado Democrático; ou pedido expresso'],
      ],
    },
  },
  'administracao-publica-cf-37-41': {
    tabelaComparativa: {
      titulo: 'Regras Constitucionais dos Servidores (Arts. 37 a 41)',
      colunas: ['Tema', 'Regra', 'Atenção na prova'],
      linhas: [
        ['Concurso público (art. 37, II e III)', 'Provas ou provas e títulos para cargo efetivo; validade de até 2 anos, prorrogável uma vez por igual período', 'Cargo em comissão é de livre nomeação e só para direção, chefia e assessoramento (V)'],
        ['Acumulação (art. 37, XVI)', 'Vedada, salvo com compatibilidade de horários: dois de professor; um de professor com outro de qualquer natureza (EC 138/2025); dois de saúde com profissão regulamentada', 'Na acumulação lícita, o teto incide sobre cada cargo isoladamente (STF, Temas 377 e 384)'],
        ['Estabilidade (art. 41)', '3 anos de efetivo exercício e avaliação especial de desempenho por comissão', 'Perda: sentença transitada em julgado, PAD com ampla defesa, avaliação periódica (lei complementar) e excesso de despesa com pessoal (art. 169, § 4º)'],
        ['Greve (art. 37, VII)', 'Nos termos de lei específica; até ela, aplica-se a Lei 7.783/89 por analogia (MI 670, 708 e 712)', 'Policiais civis e demais servidores da segurança pública não podem fazer greve (STF, Tema 541); militares têm vedação expressa (art. 142, § 3º, IV)'],
      ],
    },
  },
  'controle-constitucionalidade-funcoes-essenciais': {
    tabelaComparativa: {
      titulo: 'Controle Difuso x Controle Concentrado',
      colunas: ['Aspecto', 'Difuso (incidental)', 'Concentrado (abstrato)'],
      linhas: [
        ['Quem exerce', 'Qualquer juiz ou tribunal, no caso concreto', 'STF (ADI, ADC, ADO e ADPF) quanto à CF; TJ quanto à Constituição Estadual'],
        ['Efeitos', 'Em regra entre as partes e retroativos; o Senado pode suspender a lei (art. 52, X)', 'Contra todos, vinculantes e retroativos, com modulação por 2/3 do STF (art. 27 da Lei 9.868/99)'],
        ['Reserva de plenário (art. 97 e SV 10)', 'Tribunal só declara a inconstitucionalidade pela maioria absoluta do pleno ou do órgão especial; o órgão fracionário não pode afastar a lei', 'Dispensada se já houver pronunciamento do STF ou do plenário do tribunal; não alcança o juiz singular'],
        ['Legitimados', 'As partes do processo', 'Rol do art. 103: Presidente, Mesas do Senado, da Câmara e das Assembleias, Governador, PGR, Conselho Federal da OAB, partido com representação no Congresso, confederação sindical e entidade de classe nacional'],
      ],
    },
  },
  'const-teoria-aplicabilidade-normas': {
    tabelaComparativa: {
      titulo: 'Eficácia das Normas Constitucionais (José Afonso da Silva)',
      colunas: ['Espécie', 'Aplicabilidade', 'Exemplo'],
      linhas: [
        ['Eficácia plena', 'Direta, imediata e integral; não depende de lei', 'Art. 5º, III (ninguém será submetido a tortura); art. 2º (separação dos Poderes)'],
        ['Eficácia contida (restringível)', 'Direta e imediata, mas a lei pode restringir o alcance', 'Art. 5º, XIII (liberdade profissional, atendidas as qualificações que a lei estabelecer)'],
        ['Eficácia limitada de princípio institutivo', 'Indireta e mediata; depende de lei para criar ou estruturar órgãos', 'Art. 18, § 2º (territórios federais, regulados por lei complementar)'],
        ['Eficácia limitada programática', 'Indireta; fixa metas e programas para o Estado', 'Art. 196 (saúde), art. 205 (educação) e art. 215 (cultura)'],
      ],
    },
  },
  'const-nacionalidade-direitos-politicos': {
    tabelaComparativa: {
      titulo: 'Alistamento, Voto e Elegibilidade (Art. 14)',
      colunas: ['Situação', 'Regra', 'Fundamento'],
      linhas: [
        ['Alistamento e voto obrigatórios', 'Maiores de 18 anos', 'Art. 14, § 1º, I'],
        ['Alistamento e voto facultativos', 'Analfabetos, maiores de 70 anos e maiores de 16 e menores de 18', 'Art. 14, § 1º, II'],
        ['Inalistáveis', 'Estrangeiros e conscritos durante o serviço militar obrigatório', 'Art. 14, § 2º'],
        ['Inelegibilidade absoluta', 'Inalistáveis e analfabetos', 'Art. 14, § 4º'],
        ['Inelegibilidade reflexa', 'Cônjuge e parentes até o 2º grau do chefe do Executivo, no território de sua jurisdição, salvo se já titular de mandato e candidato à reeleição', 'Art. 14, § 7º'],
        ['Idades mínimas', '35 anos: Presidente, Vice e Senador · 30: Governador e Vice · 21: Deputado, Prefeito, Vice e juiz de paz · 18: Vereador', 'Art. 14, § 3º, VI'],
      ],
    },
  },
  'const-organizacao-estado-competencias': {
    tabelaComparativa: {
      titulo: 'Repartição de Competências (Arts. 21 a 24)',
      colunas: ['Competência', 'Natureza', 'Exemplos'],
      linhas: [
        ['Exclusiva da União (art. 21)', 'Material (administrativa) e indelegável', 'Emitir moeda; manter o serviço postal; organizar e manter a polícia civil, a polícia penal, a PM e os bombeiros do DF'],
        ['Privativa da União (art. 22)', 'Legislativa; delegável aos Estados por lei complementar sobre questões específicas (parágrafo único)', 'Direito penal, processual, civil e do trabalho; trânsito e transporte; normas gerais de licitação'],
        ['Comum (art. 23)', 'Material, de todos os entes', 'Saúde e assistência pública; proteção do meio ambiente; combate à pobreza; patrimônio histórico'],
        ['Concorrente (art. 24)', 'Legislativa: a União edita normas gerais e Estados/DF suplementam; o Município não consta, mas suplementa pelo art. 30, II', 'Direito tributário, financeiro, penitenciário, econômico e urbanístico; organização das polícias civis (XVI) e, desde a EC 142/2026, normas sobre polícias e guardas municipais (XIX)'],
      ],
    },
  },
  'const-poderes-funcoes-essenciais-defesa': {
    tabelaComparativa: {
      titulo: 'Estado de Defesa x Estado de Sítio',
      colunas: ['Aspecto', 'Estado de defesa (art. 136)', 'Estado de sítio (arts. 137 a 139)'],
      linhas: [
        ['Hipóteses', 'Ordem pública ou paz social ameaçadas por grave e iminente instabilidade institucional ou calamidade natural de grandes proporções, em locais restritos e determinados', 'Comoção grave de repercussão nacional, ineficácia do estado de defesa, declaração de guerra ou resposta a agressão armada estrangeira'],
        ['Decretação', 'Presidente decreta, ouvidos os Conselhos da República e de Defesa Nacional; o Congresso recebe em 24 h e decide em 10 dias (controle posterior)', 'Presidente solicita autorização prévia ao Congresso, que decide por maioria absoluta'],
        ['Prazo', 'Até 30 dias, prorrogável uma vez por igual período', 'Comoção: até 30 dias por vez · Guerra: enquanto durar'],
        ['Prisão', 'Por crime contra o Estado: comunicada ao juiz; não excede 10 dias salvo autorização judicial; incomunicabilidade vedada', 'Na comoção (art. 139): permanência em localidade determinada e detenção em edifício não destinado a acusados ou condenados por crimes comuns'],
      ],
    },
  },

  // ---------------- DIREITO PENAL ----------------
  'teoria-do-crime-tripartite': {
    mnemonicos: [
      {
        sigla: 'CRNT',
        significado: 'Conduta, Resultado, Nexo causal, Tipicidade',
        aplicacao: 'Elementos do fato típico nos crimes materiais. Crimes formais e de mera conduta dispensam resultado naturalístico e nexo causal.',
      },
      {
        sigla: 'IPE',
        significado: 'Imputabilidade, Potencial consciência da ilicitude, Exigibilidade de conduta diversa',
        aplicacao: 'Elementos da culpabilidade na teoria finalista. Faltando qualquer um, o agente é isento de pena.',
      },
    ],
    dicasProva: [
      'Excludentes de ilicitude (art. 23): estado de necessidade, legítima defesa, estrito cumprimento do dever legal e exercício regular de direito. Coação moral irresistível e obediência hierárquica (art. 22) excluem a culpabilidade, não a ilicitude.',
      'Crime formal consuma-se com a conduta, mesmo sem o resultado (extorsão — Súmula 96 STJ); crime material exige o resultado naturalístico (homicídio).',
      'Erro de tipo essencial inevitável exclui dolo e culpa; evitável exclui só o dolo. Erro de proibição inevitável isenta de pena; evitável reduz de 1/6 a 1/3 (art. 21).',
    ],
  },
  'crimes-contra-administracao-publica': {
    tabelaComparativa: {
      titulo: 'Crimes Funcionais — Núcleo do Tipo e Pena',
      colunas: ['Crime', 'Núcleo', 'Pena'],
      linhas: [
        ['Peculato (art. 312)', 'Apropriar-se ou desviar bem de que tem a posse em razão do cargo; ou subtraí-lo valendo-se da facilidade do cargo (peculato-furto)', 'Reclusão de 2 a 12 anos e multa · Culposo (§ 2º): detenção de 3 meses a 1 ano'],
        ['Concussão (art. 316)', 'EXIGIR vantagem indevida em razão da função', 'Reclusão de 2 a 12 anos e multa (máximo elevado pela Lei 13.964/2019)'],
        ['Corrupção passiva (art. 317)', 'SOLICITAR, RECEBER ou ACEITAR PROMESSA de vantagem indevida', 'Reclusão de 2 a 12 anos e multa'],
        ['Prevaricação (art. 319)', 'Retardar, deixar de praticar ou praticar ato de ofício contra a lei para satisfazer interesse ou sentimento pessoal', 'Detenção de 3 meses a 1 ano e multa'],
      ],
    },
    dicasProva: [
      'Concussão é EXIGIR; corrupção passiva é SOLICITAR, RECEBER ou ACEITAR PROMESSA. O verbo resolve a questão.',
      'No peculato culposo, reparar o dano antes da sentença irrecorrível extingue a punibilidade; depois dela, reduz a pena pela metade (art. 312, § 3º).',
      'Prevaricação exige o especial fim de satisfazer interesse ou sentimento pessoal; sem ele, o fato pode ser só infração disciplinar.',
    ],
  },
  'crimes-contra-patrimonio': {
    tabelaComparativa: {
      titulo: 'Furto, Roubo, Extorsão e Estelionato',
      colunas: ['Crime', 'Elemento diferenciador', 'Ponto de prova'],
      linhas: [
        ['Furto (art. 155)', 'Subtração sem violência ou grave ameaça', 'Simples: 1 a 6 anos; à noite, +1/2; qualificado: 2 a 8; celular, veículo levado a outro Estado, arma e fraude eletrônica: 4 a 10 (Lei 15.397/2026) · Consuma-se com a inversão da posse, ainda que breve (STJ, Tema 934)'],
        ['Roubo (art. 157)', 'Violência ou grave ameaça à pessoa; impróprio quando empregada logo depois da subtração para garantir a posse ou a impunidade (§ 1º)', 'Pena de 6 a 10 anos (Lei 15.397/2026) · Súmula 582 STJ · Arma branca ou celular: +1/3 a 1/2 (§ 2º) · Arma de fogo: +2/3 (§ 2º-A) · Uso restrito ou proibido: pena em dobro (§ 2º-B) · Latrocínio: 24 a 30 anos'],
        ['Extorsão (art. 158)', 'Constrange a vítima a FAZER, TOLERAR ou DEIXAR DE FAZER algo; a colaboração da vítima é indispensável', 'Crime formal: consuma-se sem a obtenção da vantagem (Súmula 96 STJ)'],
        ['Estelionato (art. 171)', 'Fraude que induz ou mantém a vítima em erro para obter vantagem ilícita', 'Ação pública incondicionada desde a Lei 15.397/2026, que revogou o § 5º · Ceder conta bancária para o crime também é estelionato (§ 2º, VII) · Fraude eletrônica: 4 a 8 anos (§ 2º-A)'],
      ],
    },
  },
  'excludentes-ilicitude-concurso-pessoas': {
    tabelaComparativa: {
      titulo: 'Excludentes de Ilicitude (Arts. 23 a 25 CP)',
      colunas: ['Excludente', 'Requisitos', 'Observação'],
      linhas: [
        ['Estado de necessidade (art. 24)', 'Perigo atual, não provocado por vontade do agente, a direito próprio ou alheio, cujo sacrifício não era razoável exigir', 'Não pode alegar quem tem o dever legal de enfrentar o perigo (§ 1º)'],
        ['Legítima defesa (art. 25)', 'Agressão injusta, atual ou iminente, a direito próprio ou alheio, repelida com os meios necessários e com moderação', 'Também age em legítima defesa o agente de segurança pública que repele agressão a vítima mantida refém (parágrafo único — Lei 13.964/2019)'],
        ['Estrito cumprimento do dever legal (art. 23, III)', 'Dever imposto por lei, cumprido dentro dos seus limites', 'O excesso, doloso ou culposo, é punível (art. 23, parágrafo único)'],
        ['Exercício regular de direito (art. 23, III)', 'Conduta autorizada pelo ordenamento jurídico', 'Ex.: intervenção médica consentida; correção nos limites legais'],
      ],
    },
  },
  'penal-aplicacao-lei-tempo-espaco': {
    tabelaComparativa: {
      titulo: 'Lei Penal no Tempo e no Espaço',
      colunas: ['Tema', 'Regra', 'Base legal'],
      linhas: [
        ['Tempo do crime', 'Teoria da atividade: momento da ação ou omissão, ainda que outro seja o do resultado', 'Art. 4º CP'],
        ['Lugar do crime', 'Teoria da ubiquidade: onde ocorreu a ação ou omissão, ou onde se produziu ou deveria produzir-se o resultado', 'Art. 6º CP'],
        ['Lei posterior mais benéfica', 'Retroage, inclusive após o trânsito em julgado (abolitio criminis e novatio legis in mellius)', 'Art. 2º CP e art. 5º, XL, CF'],
        ['Lei excepcional ou temporária', 'Ultra-atividade: alcança os fatos praticados durante a sua vigência, mesmo depois de cessada', 'Art. 3º CP'],
        ['Extraterritorialidade incondicionada', 'Crimes contra a vida ou a liberdade do Presidente; contra o patrimônio ou a fé pública da União; contra a administração pública por quem está a seu serviço; genocídio por brasileiro ou domiciliado no Brasil', 'Art. 7º, I, e § 1º CP'],
      ],
    },
  },
  'penal-teoria-crime-erro': {
    tabelaComparativa: {
      titulo: 'Iter Criminis, Erro e Crime Impossível',
      colunas: ['Instituto', 'Requisito', 'Consequência'],
      linhas: [
        ['Desistência voluntária (art. 15)', 'O agente interrompe voluntariamente a execução', 'Responde só pelos atos já praticados'],
        ['Arrependimento eficaz (art. 15)', 'Execução esgotada; o agente impede o resultado', 'Responde só pelos atos já praticados'],
        ['Arrependimento posterior (art. 16)', 'Crime sem violência ou grave ameaça; reparação ou restituição voluntária até o recebimento da denúncia', 'Pena reduzida de 1/3 a 2/3'],
        ['Erro de tipo essencial (art. 20)', 'Falsa percepção sobre elementar do tipo', 'Inevitável: exclui dolo e culpa · Evitável: exclui o dolo e permite punir a culpa, se prevista'],
        ['Erro de proibição (art. 21)', 'Desconhecimento da ilicitude do fato', 'Inevitável: isenta de pena · Evitável: reduz de 1/6 a 1/3'],
        ['Crime impossível (art. 17)', 'Ineficácia absoluta do meio ou impropriedade absoluta do objeto', 'Não se pune a tentativa'],
      ],
    },
  },
  'penal-concurso-pessoas-crimes': {
    tabelaComparativa: {
      titulo: 'Concurso de Crimes e Comunicabilidade',
      colunas: ['Espécie', 'Configuração', 'Aplicação da pena'],
      linhas: [
        ['Concurso material (art. 69)', 'Mais de uma ação ou omissão, dois ou mais crimes', 'Somam-se as penas'],
        ['Concurso formal próprio (art. 70, 1ª parte)', 'Uma só ação ou omissão, dois ou mais crimes, sem desígnios autônomos', 'Aplica-se a mais grave, aumentada de 1/6 até 1/2'],
        ['Concurso formal impróprio (art. 70, 2ª parte)', 'Uma só ação, mas com desígnios autônomos', 'Somam-se as penas'],
        ['Crime continuado (art. 71)', 'Crimes da mesma espécie em condições semelhantes de tempo, lugar e modo de execução', 'Pena de um só, aumentada de 1/6 a 2/3 · Dolosos com violência contra vítimas diferentes: até o triplo (parágrafo único)'],
        ['Comunicabilidade (art. 30)', 'Circunstâncias e condições de caráter pessoal não se comunicam, salvo quando elementares do crime', 'A condição de funcionário público comunica-se ao particular que, ciente dela, participa do peculato'],
      ],
    },
  },
  'penal-extincao-punibilidade-crimes-especie': {
    tabelaComparativa: {
      titulo: 'Prescrição pela Pena Máxima em Abstrato (Art. 109 CP)',
      colunas: ['Pena máxima', 'Prescreve em', 'Observação'],
      linhas: [
        ['Superior a 12 anos', '20 anos', 'Maior prazo do Código Penal'],
        ['Superior a 8 e até 12 anos', '16 anos', '—'],
        ['Superior a 4 e até 8 anos', '12 anos', '—'],
        ['Superior a 2 e até 4 anos', '8 anos', '—'],
        ['De 1 a 2 anos', '4 anos', '—'],
        ['Inferior a 1 ano', '3 anos', 'Prazo da Lei 12.234/2010 (antes eram 2 anos)'],
        ['Redução (art. 115)', 'Metade dos prazos', 'Menor de 21 anos na data do fato ou maior de 70 na data da sentença'],
      ],
    },
  },

  // ---------------- PROCESSO PENAL ----------------
  'inquerito-policial-caracteristicas': {
    tabelaComparativa: {
      titulo: 'Características do Inquérito Policial',
      colunas: ['Característica', 'Significado', 'Ressalva'],
      linhas: [
        ['Inquisitivo', 'Não há contraditório nem ampla defesa plenos', 'O defensor acessa os elementos já documentados (SV 14)'],
        ['Escrito', 'Peças reduzidas a escrito (art. 9º)', 'Admite registro audiovisual de depoimentos'],
        ['Sigiloso', 'Sigilo necessário à elucidação do fato (art. 20)', 'Não é oponível ao advogado quanto ao que já foi documentado (SV 14 e art. 7º, XIV, do Estatuto da OAB)'],
        ['Dispensável', 'A denúncia pode basear-se em outras peças de informação', 'Se servir de base à denúncia, acompanha a ação (art. 12)'],
        ['Indisponível', 'O delegado não pode mandar arquivar os autos (art. 17)', 'O arquivamento é ato do Ministério Público (art. 28, com a redação da Lei 13.964/2019, nos termos fixados pelo STF)'],
        ['Prazos (art. 10)', 'Preso: 10 dias · Solto: 30 dias, prorrogáveis', 'Justiça Federal: 15 + 15 (preso) · Lei de Drogas: 30 (preso) e 90 (solto), duplicáveis'],
      ],
    },
    dicasProva: [
      'Delegado nunca arquiva inquérito (art. 17 do CPP): ele relata e remete.',
      'SV 14: o advogado tem acesso aos elementos de prova já documentados; diligências em andamento podem continuar em sigilo.',
      'Prazo do inquérito com indiciado preso: 10 dias no CPP, 15 + 15 na Justiça Federal e 30 (duplicáveis) na Lei de Drogas.',
    ],
  },
  'prisoes-flagrante-cautelares': {
    tabelaComparativa: {
      titulo: 'Espécies de Prisão Cautelar',
      colunas: ['Espécie', 'Cabimento', 'Prazo e regra'],
      linhas: [
        ['Flagrante (arts. 301 a 310)', 'Próprio, impróprio ou presumido (art. 302)', 'Nota de culpa em 24 h; audiência de custódia em até 24 h, por videoconferência como regra (art. 310, Lei 15.358/2026)'],
        ['Preventiva (arts. 311 a 316)', 'Garantia da ordem pública ou econômica, conveniência da instrução ou aplicação da lei penal, com prova do crime, indício de autoria e perigo da liberdade; gravidade abstrata do delito não basta (art. 312, § 4º, Lei 15.272/2025)', 'Não pode ser decretada de ofício (Lei 13.964/2019); necessidade revista a cada 90 dias (art. 316, parágrafo único)'],
        ['Temporária (Lei 7.960/89)', 'Imprescindível às investigações do inquérito; só na fase investigativa', '5 + 5 dias · Hediondos e equiparados: 30 + 30 dias'],
        ['Domiciliar (arts. 317 e 318)', 'Substitui a preventiva nas hipóteses legais (maior de 80 anos, gestante, mãe de criança de até 12 anos, entre outras)', 'Regras especiais nos arts. 318-A e 318-B'],
      ],
    },
    mnemonicos: [
      {
        sigla: 'PIP',
        significado: 'Próprio, Impróprio, Presumido',
        aplicacao: 'Próprio: está cometendo ou acaba de cometer · Impróprio: perseguido logo após · Presumido (ficto): encontrado logo depois com instrumentos, armas ou objetos que façam presumir a autoria (art. 302).',
      },
    ],
    dicasProva: [
      'O juiz não decreta preventiva de ofício desde a Lei 13.964/2019: exige requerimento do MP, do querelante ou do assistente, ou representação do delegado.',
      'Prisão temporária só existe no inquérito (nunca no processo) e só para os crimes do art. 1º, III, da Lei 7.960/89.',
      'Flagrante preparado pela polícia gera crime impossível (Súmula 145 STF); flagrante esperado é válido.',
    ],
  },
  'provas-busca-domiciliar-interceptacao': {
    tabelaComparativa: {
      titulo: 'Provas, Buscas e Interceptações',
      colunas: ['Tema', 'Regra', 'Fonte'],
      linhas: [
        ['Prova ilícita', 'Inadmissível e desentranhada; as derivadas também, salvo fonte independente ou descoberta inevitável', 'Art. 157 do CPP e art. 5º, LVI, da CF'],
        ['Busca domiciliar sem mandado', 'Só com fundadas razões, justificadas a posteriori, de que há flagrante dentro da casa', 'STF, Tema 280 (RE 603.616)'],
        ['Interceptação telefônica', 'Ordem judicial, crime punido com reclusão, indícios razoáveis de autoria e prova impossível por outro meio; 15 dias renováveis', 'Lei 9.296/96, arts. 2º e 5º'],
        ['Captação ambiental', 'Autorização judicial, crime com pena máxima superior a 4 anos ou conexo; 15 dias renováveis', 'Lei 9.296/96, art. 8º-A (Lei 13.964/2019)'],
        ['Busca pessoal', 'Exige fundada suspeita objetiva; denúncia anônima ou "atitude suspeita" isoladas não bastam', 'Art. 244 do CPP; STJ, RHC 158.580'],
      ],
    },
    mnemonicos: [
      {
        sigla: 'IRI',
        significado: 'Indícios razoáveis de autoria, Reclusão como pena do crime, Imprescindibilidade da medida',
        aplicacao: 'Os três requisitos materiais da interceptação telefônica (art. 2º da Lei 9.296/96), além da ordem judicial.',
      },
    ],
    dicasProva: [
      'O encontro fortuito de provas (serendipidade) numa interceptação lícita é válido, mesmo para outro crime ou outro investigado.',
      'A teoria dos frutos da árvore envenenada (art. 157, § 1º) admite duas exceções expressas: fonte independente e descoberta inevitável.',
      'No ingresso domiciliar baseado em consentimento do morador, o STJ exige prova da voluntariedade, preferencialmente registrada em áudio e vídeo.',
    ],
  },
  'acao-penal-competencia-anpp': {
    tabelaComparativa: {
      titulo: 'Espécies de Ação Penal',
      colunas: ['Espécie', 'Titular e condição', 'Exemplo'],
      linhas: [
        ['Pública incondicionada', 'Ministério Público, sem condição', 'Regra geral: homicídio, roubo, tráfico'],
        ['Pública condicionada à representação', 'MP, mediante representação da vítima em até 6 meses', 'Ameaça (art. 147, salvo contra a mulher por razões do sexo feminino), lesão corporal leve ou culposa e, para fatos anteriores à Lei 15.397/2026, estelionato (regra)'],
        ['Pública condicionada à requisição', 'MP, mediante requisição do Ministro da Justiça (sem prazo decadencial)', 'Crime contra a honra do Presidente da República'],
        ['Privada exclusiva', 'Ofendido, por queixa em até 6 meses', 'Calúnia, difamação e injúria (regra)'],
        ['Privada subsidiária da pública', 'Ofendido, se o MP ficar inerte no prazo legal', 'Art. 29 do CPP e art. 5º, LIX, da CF'],
      ],
    },
  },
  'cpp-acao-penal-anpp': {
    tabelaComparativa: {
      titulo: 'Acordo de Não Persecução Penal (Art. 28-A do CPP)',
      colunas: ['Ponto', 'Regra', 'Observação'],
      linhas: [
        ['Cabimento', 'Infração sem violência ou grave ameaça, pena mínima inferior a 4 anos e confissão formal e circunstanciada', 'Na pena mínima, computam-se as causas de aumento e diminuição (§ 1º)'],
        ['Vedações (§ 2º)', 'Cabimento de transação penal; reincidência ou conduta habitual; benefício recebido nos 5 anos anteriores; violência doméstica ou contra a mulher por razões do sexo feminino', 'Basta uma vedação para afastar o acordo'],
        ['Condições', 'Reparar o dano, renunciar a bens, prestar serviço à comunidade, pagar prestação pecuniária e outra condição indicada pelo MP', 'Cumulativas ou alternativas'],
        ['Homologação', 'Audiência em que o juiz verifica voluntariedade e legalidade', 'Se o MP recusar o acordo, o investigado pode requerer remessa ao órgão superior (§ 14)'],
        ['Efeitos', 'Cumprido o acordo, extingue-se a punibilidade', 'Não gera reincidência nem consta de certidão, salvo para impedir novo acordo em 5 anos (§§ 12 e 13)'],
      ],
    },
  },
  'cpp-competencia-criminal': {
    tabelaComparativa: {
      titulo: 'Critérios de Competência Criminal',
      colunas: ['Critério', 'Regra', 'Exceção ou súmula'],
      linhas: [
        ['Lugar da infração (art. 70)', 'Onde se consumou o crime; na tentativa, onde se praticou o último ato de execução', 'Juizados Especiais: lugar em que foi praticada a infração (art. 63 da Lei 9.099/95)'],
        ['Estelionato por depósito, transferência ou cheque (art. 70, § 4º)', 'Domicílio da vítima', 'Várias vítimas: prevenção'],
        ['Justiça Federal (art. 109, IV, CF)', 'Crimes contra bens, serviços ou interesses da União, autarquias e empresas públicas federais', 'Sociedade de economia mista (ex.: Banco do Brasil): Justiça Estadual (Súmula 42 STJ)'],
        ['Conexão e continência (arts. 76 a 78)', 'Reúnem os processos: prevalece o júri, depois a jurisdição de maior graduação e depois a infração mais grave', 'Crime federal conexo a crime estadual: Justiça Federal (Súmula 122 STJ)'],
      ],
    },
  },
  'cpp-provas-reconhecimento-226': {
    tabelaComparativa: {
      titulo: 'Provas e Reconhecimento de Pessoas',
      colunas: ['Tema', 'Regra', 'Consequência'],
      linhas: [
        ['Reconhecimento pessoal (art. 226)', 'Descrição prévia, colocação ao lado de pessoas semelhantes e termo circunstanciado', 'Para o STJ (HC 598.886), a inobservância invalida o ato, que não pode fundamentar condenação'],
        ['Reconhecimento fotográfico', 'Deve observar o art. 226 e serve só como etapa antecedente', 'Não sustenta condenação isolada'],
        ['Exame de corpo de delito (art. 158)', 'Indispensável nas infrações que deixam vestígios; a confissão não o supre', 'Prioridade quando a vítima é mulher em violência doméstica, criança, adolescente, idoso ou pessoa com deficiência'],
        ['Prova derivada (art. 157, § 1º)', 'Inadmissível, salvo fonte independente ou descoberta inevitável', 'Desentranhamento e inutilização'],
        ['Livre convencimento motivado (art. 155)', 'Condenação não pode basear-se exclusivamente em elementos do inquérito', 'Ressalvadas as provas cautelares, não repetíveis e antecipadas'],
      ],
    },
  },
  'cpp-recursos-habeas-corpus-nulidades': {
    tabelaComparativa: {
      titulo: 'Recursos Criminais e Habeas Corpus',
      colunas: ['Recurso ou ação', 'Cabimento', 'Prazo'],
      linhas: [
        ['Apelação (art. 593)', 'Sentenças definitivas de condenação ou absolvição; decisões do júri nas hipóteses do inciso III; impronúncia e absolvição sumária (art. 416)', '5 dias para interpor e 8 para as razões'],
        ['Recurso em sentido estrito (art. 581)', 'Rol taxativo: rejeição da denúncia, pronúncia, concessão ou negação de fiança, relaxamento de prisão, entre outros', '5 dias para interpor e 2 para as razões'],
        ['Embargos de declaração (arts. 382 e 619)', 'Ambiguidade, obscuridade, contradição ou omissão', '2 dias'],
        ['Embargos infringentes (art. 609, parágrafo único)', 'Acórdão de 2ª instância não unânime e desfavorável ao réu', '10 dias'],
        ['Habeas corpus (art. 647)', 'Violência ou coação ilegal à liberdade de locomoção, atual ou iminente', 'Sem prazo · Nulidades: não se declara sem prejuízo (art. 563)'],
      ],
    },
  },

  // ---------------- LEGISLAÇÃO PENAL ESPECIAL ----------------
  'lei-drogas-porte-trafico': {
    tabelaComparativa: {
      titulo: 'Usuário (Art. 28) x Traficante (Art. 33)',
      colunas: ['Ponto', 'Art. 28 — porte para consumo', 'Art. 33 — tráfico'],
      linhas: [
        ['Penas', 'Advertência, prestação de serviços à comunidade e medida educativa (até 5 meses; reincidente: 10)', 'Reclusão de 5 a 15 anos e 500 a 1.500 dias-multa'],
        ['Prisão', 'Nunca há pena de prisão; lavra-se termo circunstanciado', 'Equiparado a hediondo (art. 5º, XLIII, CF) e inafiançável'],
        ['Maconha (STF, Tema 506, 2024)', 'Porte de cannabis para consumo deixou de ser crime e virou ilícito administrativo; presume-se usuário quem porta até 40 g ou 6 plantas-fêmeas (presunção relativa)', 'Quantidade pequena não afasta o tráfico se houver outros indícios (balança, embalagens, registros de venda)'],
        ['Tráfico privilegiado (§ 4º)', '—', 'Primário, bons antecedentes, sem dedicação a atividades criminosas nem integração a organização: redução de 1/6 a 2/3; não é hediondo'],
      ],
    },
    mnemonicos: [
      {
        sigla: 'APM',
        significado: 'Advertência sobre os efeitos das drogas, Prestação de serviços à comunidade, Medida educativa de comparecimento a programa ou curso',
        aplicacao: 'As três penas do art. 28 da Lei 11.343/06 — nenhuma delas é privativa de liberdade.',
      },
    ],
    dicasProva: [
      'A decisão do STF no Tema 506 vale só para a maconha: quem porta outra droga para consumo continua respondendo pelo art. 28 (crime despenalizado, sem prisão).',
      'Tráfico privilegiado não é hediondo: a progressão segue os percentuais comuns (art. 112, § 5º, da LEP).',
      'Para distinguir usuário de traficante, o juiz observa natureza e quantidade da droga, local e condições da ação, circunstâncias sociais e pessoais, conduta e antecedentes (art. 28, § 2º).',
    ],
  },
  'abuso-autoridade-13869': {
    tabelaComparativa: {
      titulo: 'Lei de Abuso de Autoridade (Lei 13.869/2019)',
      colunas: ['Ponto', 'Regra', 'Consequência'],
      linhas: [
        ['Dolo específico (art. 1º, § 1º)', 'Finalidade de prejudicar outrem, beneficiar a si ou a terceiro, ou agir por mero capricho ou satisfação pessoal', 'Sem esse fim especial, não há crime'],
        ['Crime de hermenêutica (art. 1º, § 2º)', 'Divergência na interpretação da lei ou na avaliação de fatos e provas', 'Não configura abuso'],
        ['Ação penal (art. 3º)', 'Pública incondicionada', 'Cabe ação privada subsidiária se o MP não agir no prazo'],
        ['Efeitos da condenação (art. 4º)', 'Indenizar o dano; inabilitação de 1 a 5 anos e perda do cargo', 'Inabilitação e perda do cargo exigem reincidência em crime de abuso e declaração motivada na sentença'],
        ['Sujeito ativo (art. 2º)', 'Qualquer agente público, servidor ou não, de qualquer Poder e esfera', 'Inclui magistrados, membros do MP e dos tribunais de contas'],
      ],
    },
    dicasProva: [
      'Sem a finalidade específica do art. 1º, § 1º (prejudicar, beneficiar ou capricho), não há crime de abuso de autoridade.',
      'Perda do cargo e inabilitação não são automáticas: exigem reincidência específica e declaração motivada na sentença.',
      'Divergência interpretativa não é crime: a lei veda expressamente o chamado crime de hermenêutica.',
    ],
  },
  'crimes-hediondos-8072': {
    tabelaComparativa: {
      titulo: 'Regime dos Crimes Hediondos e Equiparados',
      colunas: ['Ponto', 'Regra', 'Observação'],
      linhas: [
        ['Critério', 'Legal: só é hediondo o crime enumerado no art. 1º da Lei 8.072/90', 'Sistema taxativo'],
        ['Equiparados (art. 5º, XLIII, CF)', 'Tortura, tráfico de drogas e terrorismo', 'Não são hediondos, mas recebem o mesmo tratamento rigoroso'],
        ['Vedações (art. 2º)', 'Insuscetíveis de anistia, graça, indulto e fiança', 'Liberdade provisória sem fiança é possível'],
        ['Regime inicial', 'A obrigatoriedade do regime fechado foi declarada inconstitucional (STF, HC 111.840)', 'O regime segue o art. 33 do CP'],
        ['Prisão temporária', '30 dias, prorrogáveis por mais 30 em caso de extrema e comprovada necessidade', 'Art. 2º, § 4º'],
        ['Progressão (art. 112 LEP)', '70% (primário) · 75% (primário com resultado morte ou feminicídio) · 80% (reincidente) · 85% (reincidente com resultado morte)', 'Lei 15.358/2026; para fatos até 24/3/2026: 40, 50, 55, 60 e 70%'],
      ],
    },
  },
  'tortura-racismo-injuria-racial': {
    tabelaComparativa: {
      titulo: 'Tortura x Racismo e Injúria Racial',
      colunas: ['Ponto', 'Tortura (Lei 9.455/97)', 'Racismo e injúria racial (Lei 7.716/89)'],
      linhas: [
        ['Sujeito ativo', 'Em regra crime comum; responde também quem se omite tendo o dever de evitar ou apurar (§ 2º)', 'Qualquer pessoa'],
        ['Fiança e prescrição', 'Inafiançável e insuscetível de graça ou anistia; prescritível', 'Inafiançável e imprescritível (art. 5º, XLII, CF); a injúria racial também (STF, HC 154.248)'],
        ['Efeito da condenação', 'Perda do cargo, função ou emprego público e interdição pelo dobro da pena — efeito automático (§ 5º)', '—'],
        ['Injúria racial', '—', 'Desde a Lei 14.532/2023 está no art. 2º-A da Lei 7.716 (reclusão de 2 a 5 anos); o art. 140, § 3º, do CP ficou para religião, idade e deficiência'],
      ],
    },
  },
  'organizacoes-criminosas-12850': {
    tabelaComparativa: {
      titulo: 'Lei 12.850/2013 — Conceito e Meios de Obtenção de Prova',
      colunas: ['Instituto', 'Regra', 'Ponto de prova'],
      linhas: [
        ['Organização criminosa (art. 1º, § 1º)', '4 ou mais pessoas, estruturalmente ordenadas e com divisão de tarefas, para obter vantagem por infrações com pena máxima superior a 4 anos ou transnacionais', 'Associação criminosa (art. 288 CP) exige 3 ou mais pessoas'],
        ['Colaboração premiada (arts. 3º-A a 7º)', 'Negócio jurídico processual; benefícios: perdão judicial, redução de até 2/3 ou substituição da pena', 'O juiz não participa das negociações; a palavra do colaborador, sozinha, não fundamenta condenação nem medida cautelar (art. 4º, § 16)'],
        ['Ação controlada (art. 8º)', 'Retardar a intervenção policial para agir no momento mais eficaz à produção de provas', 'Exige comunicação prévia ao juiz, não autorização'],
        ['Infiltração de agentes (arts. 10 a 14)', 'Depende de autorização judicial; até 6 meses, renováveis', 'A infiltração virtual (art. 10-A) também exige autorização'],
      ],
    },
  },
  'leg-drogas-11343-tema506': {
    tabelaComparativa: {
      titulo: 'Lei de Drogas — Associação, Aumentos e Benefícios',
      colunas: ['Dispositivo', 'Regra', 'Observação'],
      linhas: [
        ['Associação para o tráfico (art. 35)', 'Duas ou mais pessoas, de forma estável e permanente', 'Não é equiparada a hediondo; concurso eventual não basta'],
        ['Financiamento (art. 36)', 'Financiar ou custear o tráfico', 'Reclusão de 8 a 20 anos'],
        ['Causas de aumento (art. 40)', '1/6 a 2/3: transnacionalidade, interestadualidade, proximidade de escolas, hospitais ou presídios, envolvimento de criança ou adolescente, violência e função pública', 'Interestadualidade dispensa a efetiva transposição da divisa (Súmula 587 STJ)'],
        ['Colaboração voluntária (art. 41)', 'Indiciado ou acusado que ajuda a identificar coautores e recuperar o produto do crime', 'Redução de 1/3 a 2/3'],
        ['Tema 506 do STF (2024)', 'Porte de maconha para uso pessoal é ilícito administrativo; até 40 g ou 6 plantas-fêmeas presume-se uso', 'Presunção relativa, afastável por outros indícios de tráfico'],
      ],
    },
  },
  'leg-hediondos-8072-atualizada': {
    tabelaComparativa: {
      titulo: 'Rol de Crimes Hediondos — Principais Itens Atualizados',
      colunas: ['Crime', 'Situação', 'Fonte'],
      linhas: [
        ['Homicídio qualificado e homicídio em atividade típica de grupo de extermínio', 'Hediondo', 'Art. 1º, I'],
        ['Feminicídio (art. 121-A do CP)', 'Hediondo; crime autônomo desde a Lei 14.994/2024, com pena de 20 a 40 anos', 'Art. 1º da Lei 8.072 (redação da Lei 14.994/2024)'],
        ['Roubo com restrição de liberdade, com arma de fogo ou qualificado por lesão grave ou morte (latrocínio)', 'Hediondo', 'Art. 1º, II (Lei 13.964/2019)'],
        ['Extorsão qualificada pela restrição da liberdade da vítima, ocorrência de lesão corporal ou morte; extorsão mediante sequestro', 'Hediondo', 'Art. 1º, III e IV'],
        ['Estupro, estupro de vulnerável e favorecimento da prostituição de vulnerável', 'Hediondo', 'Art. 1º, V, VI e VIII'],
        ['Crimes contra crianças e adolescentes incluídos em 2024 (ex.: sequestro de menor de 18 anos e tráfico de pessoas contra criança ou adolescente)', 'Hediondos', 'Lei 14.811/2024'],
        ['Vicaricídio (art. 121-B do CP): matar filho, familiar ou pessoa próxima da mulher para fazê-la sofrer', 'Hediondo; pena de 20 a 40 anos', 'Lei 15.384/2026'],
        ['Domínio social estruturado por facção, milícia ou grupo paramilitar, e o favorecimento desse domínio', 'Hediondos; penas de 20 a 40 anos e de 12 a 20 anos', 'Lei 15.358/2026'],
      ],
    },
  },
  'leg-orcrim-12850-lavagem-9613': {
    tabelaComparativa: {
      titulo: 'Lavagem de Dinheiro (Lei 9.613/98) — Fases e Autonomia',
      colunas: ['Item', 'O que significa', 'Exemplo ou regra'],
      linhas: [
        ['Colocação (placement)', 'Inserção do dinheiro ilícito no sistema econômico', 'Depósitos fracionados, compra de bens em espécie'],
        ['Ocultação ou dissimulação (layering)', 'Movimentações para apagar o rastro da origem', 'Transferências sucessivas, contas de terceiros, empresas de fachada'],
        ['Integração (integration)', 'Retorno do capital com aparência lícita', 'Investimentos em empresas, imóveis e ativos formais'],
        ['Autonomia (art. 2º, II)', 'O processo independe do julgamento da infração antecedente', 'Basta indício suficiente da infração antecedente (art. 2º, § 1º)'],
        ['Infração antecedente', 'Qualquer infração penal desde a Lei 12.683/2012', 'O rol taxativo foi extinto; inclui contravenções'],
      ],
    },
  },
  'leg-interceptacao-9296-tortura-9455': {
    tabelaComparativa: {
      titulo: 'Interceptação, Captação Ambiental e Tortura',
      colunas: ['Medida ou crime', 'Requisitos', 'Prazo ou pena'],
      linhas: [
        ['Interceptação telefônica (arts. 2º e 5º)', 'Ordem judicial; indícios razoáveis de autoria; prova impossível por outros meios; crime punido com reclusão', '15 dias, renováveis por igual período enquanto necessário'],
        ['Captação ambiental (art. 8º-A)', 'Autorização judicial a requerimento do delegado ou do MP; crime com pena máxima superior a 4 anos ou conexo', '15 dias, renováveis'],
        ['Interceptação ilegal (art. 10)', 'Realizar interceptação ou quebrar segredo de Justiça sem autorização ou com objetivo não autorizado', 'Reclusão de 2 a 4 anos e multa'],
        ['Tortura (Lei 9.455/97)', 'Crime comum; quem se omite tendo o dever de evitar ou apurar responde pelo § 2º', 'Omissão: detenção de 1 a 4 anos · Condenação gera perda automática do cargo (§ 5º)'],
      ],
    },
  },

  // ---------------- DIREITO ADMINISTRATIVO ----------------
  'principios-atos-administrativos': {
    dicasProva: [
      'Atributos do ato (PATI): Presunção de legitimidade, Autoexecutoriedade, Tipicidade e Imperatividade. Nem todo ato tem todos — os enunciativos, por exemplo, não têm imperatividade.',
      'Anulação: ato ilegal, efeitos retroativos (ex tunc), pela Administração ou pelo Judiciário, em até 5 anos para atos favoráveis ao destinatário de boa-fé (art. 54 da Lei 9.784). Revogação: ato válido e inconveniente, efeitos para frente (ex nunc), só pela própria Administração.',
      'Súmula 473 do STF: a Administração anula seus atos ilegais e revoga os inconvenientes, respeitados os direitos adquiridos e ressalvada a apreciação judicial.',
    ],
  },
  'improbidade-administrativa-14230': {
    tabelaComparativa: {
      titulo: 'Espécies de Improbidade e Sanções (Lei 8.429/92 com a Lei 14.230/2021)',
      colunas: ['Espécie', 'Conduta', 'Sanções (art. 12)'],
      linhas: [
        ['Enriquecimento ilícito (art. 9º)', 'Auferir vantagem patrimonial indevida em razão do cargo', 'Perda dos bens acrescidos e da função, suspensão dos direitos políticos até 14 anos, multa igual ao acréscimo e proibição de contratar até 14 anos'],
        ['Prejuízo ao erário (art. 10)', 'Ação ou omissão dolosa que cause perda patrimonial', 'Perda da função, suspensão dos direitos políticos até 12 anos, multa igual ao dano e proibição de contratar até 12 anos'],
        ['Atentado aos princípios (art. 11)', 'Condutas do rol taxativo do art. 11', 'Multa de até 24 vezes a remuneração e proibição de contratar até 4 anos (sem perda da função nem suspensão dos direitos políticos)'],
        ['Elemento subjetivo', 'Dolo em todas as espécies; a modalidade culposa foi extinta', 'STF (Tema 1.199): a lei nova não alcança condenações transitadas em julgado'],
      ],
    },
    mnemonicos: [
      {
        sigla: 'EPP',
        significado: 'Enriquecimento ilícito, Prejuízo ao erário, Princípios da administração atentados',
        aplicacao: 'As três espécies dos arts. 9º, 10 e 11 da Lei 8.429/92, em ordem decrescente de gravidade das sanções.',
      },
    ],
    dicasProva: [
      'Depois da Lei 14.230/2021 não existe improbidade culposa: todos os tipos exigem dolo.',
      'O rol do art. 11 passou a ser taxativo: violação genérica de princípios não basta para condenar.',
      'A prescrição é de 8 anos contados do fato (art. 23). O prazo intercorrente de 4 anos caiu no STF em 2026 (ADIs 7.156 e 7.236): a contagem recomeça por 8 anos, com teto de 20.',
      'Perda da função: segundo o STF (2026), alcança todos os cargos ocupados pelo condenado, salvo decisão excepcional e fundamentada do juiz.',
    ],
  },
  'responsabilidade-civil-estado': {
    tabelaComparativa: {
      titulo: 'Responsabilidade Civil do Estado',
      colunas: ['Situação', 'Regime', 'Observação'],
      linhas: [
        ['Ação de agente público (art. 37, § 6º)', 'Objetiva — teoria do risco administrativo: bastam conduta, dano e nexo causal', 'Excludentes: culpa exclusiva da vítima, caso fortuito ou força maior e fato de terceiro'],
        ['Omissão', 'Em regra subjetiva (falta do serviço); omissão específica gera responsabilidade objetiva', 'Morte de detento sob custódia: objetiva quando violado o dever específico de proteção (STF, Tema 592)'],
        ['Regresso contra o agente', 'Exige dolo ou culpa do agente', 'A vítima não pode processar diretamente o agente; deve acionar o Estado (STF, Tema 940 — dupla garantia)'],
        ['Concessionárias de serviço público', 'Objetiva, inclusive perante terceiros não usuários', 'STF, Tema 130 (RE 591.874)'],
      ],
    },
  },
  'agentes-publicos-processo-administrativo': {
    tabelaComparativa: {
      titulo: 'Modalidades de Licitação (Lei 14.133/2021)',
      colunas: ['Modalidade', 'Objeto', 'Critério de julgamento'],
      linhas: [
        ['Pregão', 'Bens e serviços comuns, inclusive de engenharia', 'Menor preço ou maior desconto'],
        ['Concorrência', 'Bens e serviços especiais, obras e serviços de engenharia', 'Menor preço, melhor técnica, técnica e preço, maior retorno econômico ou maior desconto'],
        ['Concurso', 'Trabalho técnico, científico ou artístico', 'Melhor técnica ou conteúdo artístico, com prêmio ou remuneração'],
        ['Leilão', 'Alienação de imóveis e de móveis inservíveis ou apreendidos', 'Maior lance'],
        ['Diálogo competitivo', 'Contratações inovadoras, com diálogo prévio com licitantes selecionados', 'Definido no edital'],
        ['Extintas', 'Tomada de preços e convite (Lei 8.666/93, revogada) e RDC', 'Não existem mais na lei atual'],
      ],
    },
  },
  'adm-organizacao-administrativa': {
    tabelaComparativa: {
      titulo: 'Administração Indireta e Formas de Distribuição de Competência',
      colunas: ['Figura', 'Natureza', 'Criação ou característica'],
      linhas: [
        ['Desconcentração x descentralização', 'Desconcentração cria órgãos dentro da mesma pessoa; descentralização transfere a outra pessoa', 'Descentralização por outorga (lei) ou por delegação (contrato ou ato)'],
        ['Autarquia', 'Pessoa jurídica de direito público', 'Criada por lei específica (art. 37, XIX)'],
        ['Fundação pública', 'De direito público (fundação autárquica) ou de direito privado', 'De direito público: criada por lei · De direito privado: lei autoriza'],
        ['Empresa pública', 'Direito privado; capital 100% público; qualquer forma societária', 'Lei autoriza a criação'],
        ['Sociedade de economia mista', 'Direito privado; maioria do capital votante do ente público; sempre sociedade anônima', 'Lei autoriza a criação'],
        ['Consórcio público (Lei 11.107/05)', 'Associação pública (direito público) ou pessoa de direito privado', 'Protocolo de intenções ratificado por lei de cada ente'],
      ],
    },
  },
  'adm-agentes-publicos-8112': {
    tabelaComparativa: {
      titulo: 'Provimento Derivado na Lei 8.112/90',
      colunas: ['Forma', 'Hipótese', 'Detalhe'],
      linhas: [
        ['Readaptação', 'Limitação física ou mental verificada em inspeção médica', 'Cargo de atribuições compatíveis'],
        ['Reversão', 'Retorno do aposentado: por invalidez, cessados os motivos; ou no interesse da Administração', 'No interesse da Administração: a pedido, aposentadoria voluntária nos 5 anos anteriores, estável na atividade e cargo vago'],
        ['Reintegração', 'Servidor estável cuja demissão foi invalidada', 'Retorna com ressarcimento de todas as vantagens'],
        ['Recondução', 'Inabilitação em estágio probatório de outro cargo ou reintegração do anterior ocupante', 'Exige estabilidade'],
        ['Aproveitamento', 'Retorno do servidor posto em disponibilidade', 'Cargo de atribuições e vencimentos compatíveis'],
      ],
    },
  },
  'adm-bens-publicos-intervencao': {
    tabelaComparativa: {
      titulo: 'Intervenção do Estado na Propriedade',
      colunas: ['Modalidade', 'Natureza', 'Indenização'],
      linhas: [
        ['Desapropriação', 'Supressiva: transfere a propriedade', 'Prévia, justa e em dinheiro (regra); em títulos na sancionatória urbana e rural; sem indenização na expropriação de glebas com cultivo ilegal de psicotrópicos ou trabalho escravo (art. 243)'],
        ['Requisição', 'Restritiva: uso temporário em caso de iminente perigo público', 'Posterior, se houver dano'],
        ['Servidão administrativa', 'Restritiva: direito real público sobre imóvel', 'Só se houver prejuízo'],
        ['Ocupação temporária', 'Restritiva: uso transitório de imóvel (ex.: apoio a obra pública)', 'Em regra posterior, se houver dano'],
        ['Tombamento', 'Restritiva: proteção do patrimônio histórico e cultural', 'Em regra não indeniza, salvo esvaziamento econômico'],
        ['Limitação administrativa', 'Restrição geral e abstrata', 'Em regra não indeniza'],
      ],
    },
  },
  'adm-processo-9784-controle-improbidade': {
    tabelaComparativa: {
      titulo: 'Processo Administrativo Federal (Lei 9.784/99)',
      colunas: ['Instituto', 'Regra', 'Prazo'],
      linhas: [
        ['Anulação de ato favorável', 'A Administração decai do direito de anular atos com efeitos favoráveis ao destinatário', '5 anos, salvo má-fé (art. 54)'],
        ['Recurso administrativo', 'Dirigido à autoridade que decidiu, que pode reconsiderar em 5 dias; tramita por no máximo 3 instâncias', '10 dias para recorrer (art. 59)'],
        ['Delegação (art. 13)', 'Permitida, salvo atos normativos, decisão de recursos e matérias de competência exclusiva', 'Revogável a qualquer tempo'],
        ['Avocação (art. 15)', 'Excepcional e temporária, por motivos relevantes e justificados', 'Só de órgão hierarquicamente inferior'],
        ['Dever de decidir (art. 49)', 'Concluída a instrução, a Administração decide', '30 dias, prorrogáveis por mais 30'],
      ],
    },
  },
};
