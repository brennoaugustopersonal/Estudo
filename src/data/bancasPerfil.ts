export interface PerfilBanca {
  id: string;
  nome: string;
  apelido: string;
  origem: string;
  formatosPredominantes: string[];
  extensaoMediaEnunciados: string;
  usoTextosBase: string;
  incidenciaSituacoesHipoteticas: string;
  exigenciaMemorizacaoLiteral: string;
  exigenciaInterpretacaoAplicacao: string;
  estruturaDistratores: {
    mecanismo: string;
    incidenciaAmostra: string;
    descricao: string;
    exemploReal: string;
    comoIdentificar: string;
  }[];
  perfilEspecificoSeguranca: string;
  regrasPontuacaoEspecificas: string;
  recomendaçõesTempo: string;
}

export type BancaPerfilKey =
  | 'cebraspe'
  | 'fgv'
  | 'vunesp'
  | 'fcc'
  | 'ibfc'
  | 'idecan'
  | 'aocp'
  | 'fundatec'
  | 'selecon'
  | 'fsadu'
  | 'uema'
  | 'nucepe'
  | 'decex'
  | 'depens'
  | 'marinha'
  | 'cesgranrio'
  | 'quadrix'
  | 'iades'
  | 'consulplan';

const PERFIS_CADASTRADOS: Record<BancaPerfilKey, PerfilBanca> = {
  cebraspe: {
    id: 'cebraspe',
    nome: 'Centro Brasileiro de Pesquisa em Avaliação e Seleção e de Promoção de Eventos',
    apelido: 'CEBRASPE / CESPE',
    origem: 'Brasília - DF / Nacional',
    formatosPredominantes: [
      'Certo / Errado (1 item por assertiva)',
      'Múltipla Escolha com 5 alternativas (A, B, C, D, E) — utilizado na PCMA 2017',
    ],
    extensaoMediaEnunciados: 'Longa a Média (média de 6 a 14 linhas por questão, com situações-problema complexas)',
    usoTextosBase: 'Intensivo: textos opinativos, editoriais de grandes jornais e relatórios periciais de polícia científica',
    incidenciaSituacoesHipoteticas: 'Muito Alta (~65% das questões jurídicas trazem o nome de um personagem: "Alberto, policial civil...", "Marcos, em fuga...")',
    exigenciaMemorizacaoLiteral: 'Média-Baixa (foca na aplicação prática do instituto e na jurisprudência do STF/STJ)',
    exigenciaInterpretacaoAplicacao: 'Muito Alta (exige inferências lógicas, reescrita de fragmentos sem perda de sentido e subsunção do fato à norma)',
    regrasPontuacaoEspecificas:
      'Nas provas clássicas Certo/Errado: método Cespe de penalização (1 erro anula 1 acerto). Na prova da PCMA 2017: modelo de múltipla escolha onde cada questão correta somava 1 ponto sem desconto por erro.',
    recomendaçõesTempo:
      'Administrar 2 minutos e 30 segundos por questão de múltipla escolha. Eliminar alternativas absurdas pelo núcleo do verbo e verificar se a assertiva não faz generalização indevida.',
    perfilEspecificoSeguranca:
      'Forte ênfase na cadeia de custódia da prova, limites constitucionais da inviolabilidade de domicílio, Súmulas Vinculantes do STF sobre algemas e direito ao silêncio, e crimes previstos no Pacote Anticrime.',
    estruturaDistratores: [
      {
        mecanismo: 'Reescrita com Alteração Subjacente de Sentido ou Relação Causal',
        incidenciaAmostra: '28% das questões de Língua Portuguesa',
        descricao:
          'A banca reescreve uma oração mantendo a correção gramatical aparente, mas troca a relação semântica (ex: transforma causa em consequência, ou restrição em explicação).',
        exemploReal:
          'Trocar oração subordinada adjetiva sem vírgula por oração com vírgula afirmando que "o sentido original do texto foi rigorosamente preservado".',
        comoIdentificar:
          'Verifique sempre se a pontuação adicionada não generalizou o substantivo que era restrito no texto original.',
      },
      {
        mecanismo: 'Mistura de Premissas Verdadeiras com Conclusão Juridicamente Inválida',
        incidenciaAmostra: '35% das questões de Direito Penal e Processual',
        descricao:
          'O enunciado narra uma conduta verídica, cita termos técnicos impecáveis do CPP, mas no final atribui consequência jurídica oposta à súmula vinculante.',
        exemploReal:
          'Narrar prisão em flagrante perfeita e concluir que o investigado não terá direito à audiência de custódia se a pena máxima for superior a 4 anos.',
        comoIdentificar:
          'Divida a assertiva em duas partes: o fato narrado e o desfecho normativo. A armadilha quase sempre está na última oração.',
      },
      {
        mecanismo: 'Generalização Indevida de Regra Excepcional',
        incidenciaAmostra: '22% das questões de Legislação Especial',
        descricao:
          'Usa termos como "em qualquer hipótese", "sempre", "independentemente de autorização judicial" para normas que comportam reserva de jurisdição.',
        exemploReal:
          'Afirmar que o policial pode ingressar em domicílio a qualquer momento do dia ou da noite em caso de flagrante de crime permanente, ignorando a exigência de fundadas razões prévias (Tema 280 STF).',
        comoIdentificar:
          'Desconfie de termos categóricos quando a jurisprudência recente dos tribunais superiores exige justificação prévia registrada em auto circunstanciado.',
      },
      {
        mecanismo: 'Troca de Sujeito ou Competência Funcional da Autoridade',
        incidenciaAmostra: '15% das questões de Direito Administrativo e Processo Penal',
        descricao:
          'Atribui competência privativa de Juiz de Direito à autoridade policial (Delegado de Polícia), ou de Delegado ao Investigador.',
        exemploReal:
          'Afirmar que a autoridade policial pode decretar a prisão preventiva ou determinar a interceptação telefônica de ofício durante o inquérito policial.',
        comoIdentificar:
          'Memorize a cláusula de reserva de jurisdição: interceptação, preventiva e busca domiciliar não consentida exigem ordem judicial.',
      },
    ],
  },
  fsadu: {
    id: 'fsadu',
    nome: 'Fundação Sousândrade de Apoio ao Desenvolvimento da UFMA',
    apelido: 'FSADU',
    origem: 'São Luís - MA / Concursos Municipais e Estaduais no Maranhão',
    formatosPredominantes: [
      'Múltipla Escolha com 4 alternativas (A, B, C, D) — padrão em Imperatriz 2019',
      'Múltipla Escolha com 5 alternativas (A, B, C, D, E) — em editais de nível superior',
    ],
    extensaoMediaEnunciados: 'Curta a Média (enunciados diretos de 2 a 5 linhas, com foco na literalidade legislativa)',
    usoTextosBase: 'Moderado: textos curtos de crônicas ou notícias regionais, seguidos de itens pontuais de gramática pura',
    incidenciaSituacoesHipoteticas: 'Baixa a Média (~20% das questões usam casos práticos; 80% são conceituais ou de lei seca)',
    exigenciaMemorizacaoLiteral: 'Muito Alta (cobra a letra exata da lei municipal, do Estatuto nº 1.593/2015 e dos artigos do CTB)',
    exigenciaInterpretacaoAplicacao: 'Média (foco em regras gramaticais prescritivas: regência, crase e acentuação)',
    regrasPontuacaoEspecificas:
      'Sem penalização por erro: cada questão tem peso fixo conforme a disciplina (disciplinas específicas costumam ter peso 3 ou 4, e conhecimentos gerais peso 1 ou 2).',
    recomendaçõesTempo:
      'Ritmo rápido: 1 minuto e 45 segundos por questão. Como os enunciados são curtos, o tempo economizado deve ser usado para conferir as pegadinhas de prazo e números nas questões do CTB e leis municipais.',
    perfilEspecificoSeguranca:
      'Na Guarda Municipal, foco integral na Lei Federal 13.022/14 e seus artigos de competências e controle. No trânsito, distinção seca entre multas graves vs gravíssimas, retenção x remoção do veículo e competência de imposição.',
    estruturaDistratores: [
      {
        mecanismo: 'Troca de Prazos Administrativos e Números',
        incidenciaAmostra: '40% das questões de Legislação Municipal e CTB',
        descricao:
          'Altera o prazo de recurso de 30 dias para 15 dias, ou a validade da CNH, ou os meses de suspensão do direito de dirigir.',
        exemploReal:
          'Trocar o prazo de defesa prévia de trânsito (não inferior a 30 dias após a Lei 14.071/20) pelo antigo prazo de 15 ou 20 dias.',
        comoIdentificar:
          'Destaque no rascunho todo número ou prazo presente nas alternativas antes de marcar a resposta.',
      },
      {
        mecanismo: 'Confusão entre Medida Administrativa e Penalidade',
        incidenciaAmostra: '35% das questões de Legislação de Trânsito',
        descricao:
          'Afirma que "a retenção do veículo é uma penalidade aplicada pela autoridade de trânsito", quando na verdade é medida administrativa aplicada pelo agente.',
        exemploReal:
          'Alternativa que lista: "São penalidades: advertência por escrito, multa, retenção do veículo e cassação da CNH". Retenção é medida administrativa!',
        comoIdentificar:
          'Regra mnemônica clássica: Medidas Administrativas começam com a letra "R" (Retenção, Remoção, Recolhimento) ou "T" (Transbordo). Penalidades não começam por R.',
      },
      {
        mecanismo: 'Preenchimento de Lacunas com Variação de Acento Grave',
        incidenciaAmostra: '25% das questões de Língua Portuguesa',
        descricao:
          'Apresenta período com 3 ou 4 lacunas exigindo a sequência correta de "a", "à", "as" ou "às". Uma alternativa erra apenas a última lacuna.',
        exemploReal:
          'Alternativa traz "à - a - às", induzindo o candidato que acertou as duas primeiras a errar por pressa no último termo que antecedia verbo.',
        comoIdentificar:
          'Resolva lacuna por lacuna de forma independente e elimine alternativas pelo método de descarte progressivo.',
      },
    ],
  },
  fgv: {
    id: 'fgv',
    nome: 'Fundação Getulio Vargas',
    apelido: 'FGV',
    origem: 'Rio de Janeiro - RJ / Nacional (PMTO, PCs, Tribunais)',
    formatosPredominantes: [
      'Múltipla Escolha com 5 alternativas (A, B, C, D, E)',
      'Casos práticos densos com personagens e conflito aparente de normas',
    ],
    extensaoMediaEnunciados: 'Média a Longa (5 a 12 linhas com narrativa situacional realista)',
    usoTextosBase: 'Muito Alto: textos literários, crônicas e artigos opinativos com cobrança inferencial exigente',
    incidenciaSituacoesHipoteticas: 'Muito Alta (~75% das questões jurídicas usam casos práticos com nomes próprios)',
    exigenciaMemorizacaoLiteral: 'Média (cobra literalidade combinada com aplicação interpretativa)',
    exigenciaInterpretacaoAplicacao: 'Muito Alta (exige raciocínio fino, ironia, implícitos e jurisprudência atual)',
    regrasPontuacaoEspecificas:
      'Sem desconto por erro. Em concursos militares como a PMTO, Língua Portuguesa costuma concentrar grande peso eliminatório.',
    recomendaçõesTempo:
      'Reserve 2m40s por questão de Português/Direito e use leitura estratégica de comando antes de ler todo o caso prático.',
    perfilEspecificoSeguranca:
      'Alta exigência em Direitos Humanos, uso proporcional da força, Lei Maria da Penha, crimes contra a vida/patrimônio e estatutos militares estaduais (ex.: Lei TO nº 2.578/2012).',
    estruturaDistratores: [
      {
        mecanismo: 'Extrapolação ou Redução Semântica em Interpretação',
        incidenciaAmostra: '45% das questões de Língua Portuguesa',
        descricao: 'Alternativas verossímeis que adicionam uma nuance não sustentada pelo texto-base ou invertem o foco argumentativo.',
        exemploReal: 'Trocar causa provável apresentada pelo autor por afirmação categórica universal.',
        comoIdentificar: 'Exija evidência textual literal para cada adjetivo e advérbio da alternativa.',
      },
      {
        mecanismo: 'Troca de Institutos Jurídicos Vizinhos',
        incidenciaAmostra: '35% das questões de Direito e Legislação Militar',
        descricao: 'Mistura regras de crimes comuns com crimes militares ou estatuto civil com estatuto militar do mesmo estado.',
        exemploReal: 'Aplicar o prazo de investigação da PC-TO (CPP comum) ao IPM da PMTO (CPPM: 20 preso / 40+20 solto).',
        comoIdentificar: 'Sublinhe imediatamente qual órgão e qual lei regem o personagem do enunciado.',
      },
    ],
  },
  idecan: {
    id: 'idecan',
    nome: 'Instituto de Desenvolvimento Educacional, Cultural e Assistencial Nacional',
    apelido: 'IDECAN',
    origem: 'Brasília - DF / Forte atuação em PMCE, PPCE e Guardas do Nordeste',
    formatosPredominantes: [
      'Múltipla Escolha com 5 alternativas (A, B, C, D, E)',
      'Provas extensas (80 a 100 questões) exigindo resistência de leitura',
    ],
    extensaoMediaEnunciados: 'Média (4 a 9 linhas com comando claro e forte cobrança de letra de lei)',
    usoTextosBase: 'Moderado a Alto, combinando interpretação com análise morfossintática precisa',
    incidenciaSituacoesHipoteticas: 'Alta (~50% em Direito, Penal e Código Disciplinar Militar)',
    exigenciaMemorizacaoLiteral: 'Muito Alta (artigos, parágrafos, prazos e sanções estaduais)',
    exigenciaInterpretacaoAplicacao: 'Alta (cobra Criminologia/SUSP e exceções jurisprudenciais)',
    regrasPontuacaoEspecificas:
      'Sem desconto por erro; na PMCE (100 questões), a pontuação mínima por bloco e a resistência nas últimas 25 questões definem a aprovação.',
    recomendaçõesTempo:
      'Ritmo objetivo de 2m10s por questão; faça blocos de 25 questões marcando apenas as que deixarem dúvida real.',
    perfilEspecificoSeguranca:
      'Na PMCE, cobra exaustivamente o Estatuto CE (Lei 13.729/06), Código Disciplinar CE (Lei 13.407/03 — atento à Lei 13.967/19!), Criminologia e História/Geografia do Ceará.',
    estruturaDistratores: [
      {
        mecanismo: 'Inversão de Competência e Sanção Disciplinar',
        incidenciaAmostra: '38% das questões de Legislação Militar',
        descricao: 'Atribui competência disciplinar de oficial superior a autoridade diversa ou troca classificação de transgressão leve/média/grave.',
        exemploReal: 'Afirmar que prisão administrativa disciplinar continua autorizada para PMs após a Lei Federal nº 13.967/2019.',
        comoIdentificar: 'Memorize as vedações da Lei 13.967/19 e a tabela comparativa de transgressões e autoridades.',
      },
      {
        mecanismo: 'Detalhe de Morfossintaxe Oculto',
        incidenciaAmostra: '30% das questões de Língua Portuguesa',
        descricao: 'Cobra diferença entre complemento nominal vs adjunto adnominal ou oração subordinada adverbial vs substantiva.',
        exemploReal: 'Classificar termo ligado a substantivo abstrato de sentido paciente como adjunto adnominal.',
        comoIdentificar: 'Aplique o teste ativo (adjunto adnominal) vs passivo (complemento nominal).',
      },
    ],
  },
  uema: {
    id: 'uema',
    nome: 'Universidade Estadual do Maranhão — PAES / CFO-PMMA',
    apelido: 'UEMA / PAES',
    origem: 'São Luís - MA / Ingresso Oficialato CFO-PMMA e CFO-CBMMA',
    formatosPredominantes: [
      'Múltipla Escolha com 5 alternativas (A, B, C, D, E) em 60 questões multidisciplinares',
      'Redação dissertativo-argumentativa eliminatória e classificatória',
    ],
    extensaoMediaEnunciados: 'Média a Longa com gráficos, tabelas, equações e trechos históricos/literários',
    usoTextosBase: 'Alto em Português, História, Geografia e questões contextualizadas de Física/Química',
    incidenciaSituacoesHipoteticas: 'Alta em Ciências da Natureza e Matemática aplicada ao cotidiano militar/regional',
    exigenciaMemorizacaoLiteral: 'Média (forte foco conceitual e domínio de fórmulas/leis científicas)',
    exigenciaInterpretacaoAplicacao: 'Muito Alta (cálculos limpos, leitura de gráficos e redação bem estruturada)',
    regrasPontuacaoEspecificas:
      'Sem desconto por erro; exige nota mínima em redação e desempenho equilibrado em Exatas + Humanas + Redação.',
    recomendaçõesTempo:
      'Faça primeiro Português/Humanas/Legislação para ganhar segurança, reserve 50–60 min para Redação e resolva Exatas com calma.',
    perfilEspecificoSeguranca:
      'Combina formação acadêmica de nível oficial (Matemática, Física, Química, História do Brasil/MA) com legislação militar estadual (Lei MA 6.513/95 e Lei 14.751/23).',
    estruturaDistratores: [
      {
        mecanismo: 'Erro de Unidade ou Sinal em Física/Química',
        incidenciaAmostra: '42% das questões de Exatas',
        descricao: 'Insere nas alternativas o resultado exato obtido ao esquecer de converter °C para K, cm para m, ou g/cm³ para kg/m³.',
        exemploReal: 'Calcular PV = nRT usando temperatura em Celsius em vez de Kelvin (T + 273).',
        comoIdentificar: 'Liste todas as grandezas em unidades do SI (m, kg, s, K, Pa) antes de substituir na fórmula.',
      },
      {
        mecanismo: 'Anacronismo em História do Maranhão e do Brasil',
        incidenciaAmostra: '30% das questões de Humanas',
        descricao: 'Mistura personagens e reivindicações da Revolta de Beckman (1684) com a Balaiada (1838–1841).',
        exemploReal: 'Atribuir a liderança de Manuel Beckman (1684) ao levante popular da Balaiada no Período Regencial.',
        comoIdentificar: 'Fixe a linha do tempo: Beckman (Colônia/monopólio) vs Balaiada (Regência/populares).',
      },
    ],
  },
  nucepe: {
    id: 'nucepe',
    nome: 'Núcleo de Concursos e Promoção de Eventos — UESPI',
    apelido: 'NUCEPE / UESPI',
    origem: 'Teresina - PI / PMPI, PCPI e Bombeiros PI',
    formatosPredominantes: [
      'Múltipla Escolha com 5 alternativas (A, B, C, D, E)',
      'Prova objetiva de 80 questões + Redação Dissertativa',
    ],
    extensaoMediaEnunciados: 'Curta a Média (objetiva, direta e fiel à legislação)',
    usoTextosBase: 'Moderado em Português e textos curtos de apoio em História/Geografia do Piauí',
    incidenciaSituacoesHipoteticas: 'Moderada (~35% casos práticos; ~65% literalidade conceitual e legal)',
    exigenciaMemorizacaoLiteral: 'Muito Alta (especialmente Estatuto PMPI — Lei Estadual PI nº 3.808/1981)',
    exigenciaInterpretacaoAplicacao: 'Média-Alta (exige atenção a palavras restritivas como "exceto", "apenas", "vedado")',
    regrasPontuacaoEspecificas:
      'Sem penalidade por erro; exige mínimo na objetiva e aprovação na redação dissertativa.',
    recomendaçõesTempo:
      'Como os enunciados são objetivos, mantenha ritmo de 2 minutos por questão para dedicar 50 min com tranquilidade à redação.',
    perfilEspecificoSeguranca:
      'Valoriza muito a Lei Estadual PI nº 3.808/1981 (Estatuto PMPI), conhecimentos regionais (Batalha do Jenipapo, Oeiras → Teresina, Delta do Parnaíba, Serra da Capivara) e Direito Penal/Constitucional direto.',
    estruturaDistratores: [
      {
        mecanismo: 'Troca de "Exclusivamente", "Salvo" e "Exceto"',
        incidenciaAmostra: '40% das questões jurídicas e estatutárias',
        descricao: 'Mantém quase todo o artigo literal, alterando uma única ressalva ou invertendo uma permissão em proibição.',
        exemploReal: 'Trocar "excluídas as infrações militares" por "incluídas as infrações militares" no Art. 144 §4º.',
        comoIdentificar: 'Circule toda palavra negativa ou restritiva no comando antes de ler as alternativas.',
      },
      {
        mecanismo: 'Confusão de Marcos Históricos e Rios do Piauí',
        incidenciaAmostra: '28% das questões regionais',
        descricao: 'Inverte datas e localidades entre Oeiras (primeira capital) e Teresina (capital planejada em 1852).',
        exemploReal: 'Afirmar que Teresina foi fundada no século XVII ou que a Batalha do Jenipapo ocorreu na capital atual.',
        comoIdentificar: 'Associe: Oeiras (colonial/interior), Batalha do Jenipapo (Campo Maior, 1823), Teresina (1852, Saraiva).',
      },
    ],
  },
  vunesp: {
    id: 'vunesp',
    nome: 'Fundação para o Vestibular da UNESP',
    apelido: 'VUNESP',
    origem: 'São Paulo - SP / PM-SP, CFO Barro Branco, PC-SP e EsPCEx (fase apoio)',
    formatosPredominantes: [
      'Múltipla Escolha com 5 alternativas (A, B, C, D, E)',
      'Prova de 60 questões + Redação Dissertativo-Argumentativa (PM-SP)',
    ],
    extensaoMediaEnunciados: 'Curta a Média (objetiva, limpa, fortemente apoiada em leitura literal de enunciado)',
    usoTextosBase: 'Alto em Português (tirinhas, charges, crônicas e artigos de opinião com cobrança direta)',
    incidenciaSituacoesHipoteticas: 'Média (~30% situações do cotidiano; ~70% norma-padrão e literalidade legal)',
    exigenciaMemorizacaoLiteral: 'Alta em Constituição Federal, Direitos Humanos e Administração Pública paulista',
    exigenciaInterpretacaoAplicacao: 'Alta em Matemática prática (razão, regra de três, geometria) e Interpretação',
    regrasPontuacaoEspecificas:
      'Sem penalização por erro; na PM-SP exige acerto mínimo na objetiva para correção da redação e nota mínima na redação.',
    recomendaçõesTempo:
      '2m15s por questão objetiva, reservando pelo menos 55 minutos para planejamento e redação.',
    perfilEspecificoSeguranca:
      'Tradição consolidada em PM-SP (Soldado e Oficial Barro Branco) e PC-SP: valoriza clareza textual, matemática aplicada, Constituição (Arts. 5º e 144) e Estatuto da Criança/Direitos Humanos.',
    estruturaDistratores: [
      {
        mecanismo: 'Sentido Figurado vs Sentido Literal em Português',
        incidenciaAmostra: '36% das questões de Língua Portuguesa',
        descricao: 'Insere uma alternativa que descreve o sentido denotativo quando o comando exige sentido conotativo (ou vice-versa).',
        exemploReal: 'Perguntar qual expressão está em sentido próprio e misturar metáforas comuns do cotidiano.',
        comoIdentificar: 'Substitua mentalmente a expressão pelo seu equivalente literal e cheque se o contexto preserva o sentido.',
      },
      {
        mecanismo: 'Passos Intermediários de Matemática nas Alternativas',
        incidenciaAmostra: '32% das questões de Matemática',
        descricao: 'Uma alternativa sempre corresponde ao resultado parcial antes de aplicar a última porcentagem ou subtração pedida.',
        exemploReal: 'Pedir o valor restante após retirar 25% e colocar os 25% retirados como alternativa A.',
        comoIdentificar: 'Releia sempre a última frase do problema antes de marcar o gabarito.',
      },
    ],
  },
  fcc: {
    id: 'fcc',
    nome: 'Fundação Carlos Chagas',
    apelido: 'FCC',
    origem: 'São Paulo - SP / Nacional (PM-BA, CBM-BA, PM-AP, Polícias Penais e Tribunais)',
    formatosPredominantes: [
      'Múltipla Escolha com 5 alternativas (A, B, C, D, E)',
      'Questões com assertivas romanas (I, II, III e IV) e combinações',
    ],
    extensaoMediaEnunciados: 'Média (enunciados claros, estruturados e rigorosamente fiéis ao texto legal)',
    usoTextosBase: 'Alto em Língua Portuguesa (textos densos, vozes verbais, tempos/modos verbais e pronomes)',
    incidenciaSituacoesHipoteticas: 'Alta (~55% em Direito Administrativo, Penal e Legislação Institucional)',
    exigenciaMemorizacaoLiteral: 'Alta (literalidade refinada somada a entendimento consolidado dos tribunais)',
    exigenciaInterpretacaoAplicacao: 'Alta (domínio preciso de morfologia verbal, concordância e análise sintática)',
    regrasPontuacaoEspecificas:
      'Sem penalização por erro; em alguns certames aplica pesos maiores (peso 2 ou 3) aos conhecimentos específicos.',
    recomendaçõesTempo:
      'Use leitura ágil nos itens romanos: elimine primeiro a assertiva claramente falsa para descartar 2 a 3 alternativas de uma vez.',
    perfilEspecificoSeguranca:
      'Muito forte em PM/CBM estaduais do Nordeste/Norte e Tribunais; cobra Direito Administrativo (LIMPE, atos, improbidade), Direitos Humanos e Português técnico clássico.',
    estruturaDistratores: [
      {
        mecanismo: 'Troca Sutil de Modo/Tempo Verbal na Reescrita',
        incidenciaAmostra: '40% das questões de Língua Portuguesa',
        descricao: 'Substitui pretérito imperfeito por mais-que-perfeito ou subjuntivo por indicativo alterando o grau de certeza da frase.',
        exemploReal: 'Trocar "caso fosse aprovado" por "quando foi aprovado" mantendo concordância impecável.',
        comoIdentificar: 'Compare o verbo original e o reescrito destacando tempo, modo e voz (ativa vs passiva).',
      },
      {
        mecanismo: 'Inversão de Regra e Exceção nos Itens I, II, III',
        incidenciaAmostra: '34% das questões de Direito',
        descricao: 'Coloca dois itens impecáveis e um terceiro com uma palavra invertida ("dispensável" em vez de "obrigatório").',
        exemploReal: 'Trocar "improbidade dolosa" (Lei 14.230/21) por "dolosa ou culposa".',
        comoIdentificar: 'Julgue cada item romano isoladamente antes de olhar as alternativas combinadas.',
      },
    ],
  },
  ibfc: {
    id: 'ibfc',
    nome: 'Instituto Brasileiro de Formação e Capacitação',
    apelido: 'IBFC',
    origem: 'São Paulo - SP / Nacional (PM-PB, PM-RN, PM-MG apoio, PM-SC, PP-MG e PP-GO)',
    formatosPredominantes: [
      'Múltipla Escolha com 4 ou 5 alternativas (A–D ou A–E)',
      'Itens de Verdadeiro/Falso (V/F) para escolher a sequência correta',
    ],
    extensaoMediaEnunciados: 'Curta a Média (objetiva, direta e acessível ao candidato bem treinado)',
    usoTextosBase: 'Moderado (textos de tamanho médio em Português e foco conceitual nas demais matérias)',
    incidenciaSituacoesHipoteticas: 'Baixa a Média (~25% casos práticos; ~75% cobrança direta de conceito e lei seca)',
    exigenciaMemorizacaoLiteral: 'Muito Alta (cobra definições, incisos, classificações e prazos textuais)',
    exigenciaInterpretacaoAplicacao: 'Média (excelente previsibilidade para quem revisa Lei Seca e RLM)',
    regrasPontuacaoEspecificas:
      'Sem desconto por erro; notas de corte costumam ser elevadas, tornando cada erro bobo decisivo.',
    recomendaçõesTempo:
      'Ritmo constante de 2 minutos por questão; cuidado especial para não marcar "correta" quando o enunciado pede "INCORRETA".',
    perfilEspecificoSeguranca:
      'Tradicional em PMs estaduais e Polícias Penais (ex.: PM-PB, PM-RN, PM-BA, PP-MG). Valoriza Lei Seca (CP, CPP, LEP, CF/88 art. 5º e 144) e RLM proposicional.',
    estruturaDistratores: [
      {
        mecanismo: 'Sequência V/F com Último Item Trocado',
        incidenciaAmostra: '35% das questões de Legislação',
        descricao: 'Oferece duas alternativas quase idênticas divergindo apenas na última letra da sequência (V-F-V-F vs V-F-V-V).',
        exemploReal: 'Alternar a definição de flagrante impróprio e presumido no último parêntese.',
        comoIdentificar: 'Resolva do último item para o primeiro para acelerar o descarte e evitar viés de pressa.',
      },
      {
        mecanismo: 'Comando Negativo ("Assinale a Incorreta")',
        incidenciaAmostra: '25% da prova inteira',
        descricao: 'Enfatiza "exceto" ou "incorreta" ao final do enunciado, induzindo o aluno apressado a marcar a primeira opção verdadeira.',
        exemploReal: 'Pedir qual direito NÃO está previsto no Art. 5º da CF/88.',
        comoIdentificar: 'Sublinhe imediatamente "INCORRETA", "EXCETO" ou "FALSA" e escreva um grande "X" ao lado.',
      },
    ],
  },
  aocp: {
    id: 'aocp',
    nome: 'Instituto AOCP',
    apelido: 'Instituto AOCP',
    origem: 'Maringá - PR / Nacional (PM-PR apoio, PM-DF, PM-PE, PC-ES, PP-ES e PP-PE)',
    formatosPredominantes: [
      'Múltipla Escolha com 5 alternativas (A, B, C, D, E)',
      'Questões de lacunas, V/F e análise direta de artigos de lei',
    ],
    extensaoMediaEnunciados: 'Média (enunciados didáticos, organizados e sem rebuscamento excessivo)',
    usoTextosBase: 'Moderado a Alto em Português, com forte cobrança de coesão, conectivos e pontuação',
    incidenciaSituacoesHipoteticas: 'Média (~40% em Penal/CPP/DH; ~60% conceitual e normativo)',
    exigenciaMemorizacaoLiteral: 'Alta (prazos, competências, garantias constitucionais e estatutos locais)',
    exigenciaInterpretacaoAplicacao: 'Média-Alta (exige atenção a sinônimos e valores semânticos de conjunções)',
    regrasPontuacaoEspecificas:
      'Sem desconto por erro; concursos como PM-DF e PM-PE exigem mínimo por disciplina/bloco e discursiva.',
    recomendaçõesTempo:
      '2m10s por questão. Reserve tempo extra para conferir o valor lógico de conectivos ("posto que", "conquanto", "porquanto").',
    perfilEspecificoSeguranca:
      'Forte presença em PM-DF, PM-PE, PM-PA e Polícias Penais: cobra rigorosamente Direitos Humanos, Lei Maria da Penha, Drogas (11.343/06), LEP e Estatuto estadual.',
    estruturaDistratores: [
      {
        mecanismo: 'Troca de Conjunções com Valor Semântico Próximo',
        incidenciaAmostra: '38% das questões de Língua Portuguesa',
        descricao: 'Substitui uma conjunção concessiva ("embora") por causal ("porque") ou explicativa ("porquanto").',
        exemploReal: 'Afirmar que "conquanto" pode ser trocado por "portanto" sem alteração de sentido.',
        comoIdentificar: 'Monte tabela fixa: concessão (embora/conquanto), causa (visto que/porquanto), conclusão (logo/portanto).',
      },
      {
        mecanismo: 'Alteração de Prazo ou Quorum em Lei Especial',
        incidenciaAmostra: '30% das questões de Legislação',
        descricao: 'Troca prazos processuais ou percentuais de progressão de regime (Pacote Anticrime / Lei 14.843/24).',
        exemploReal: 'Trocar o prazo de prisão temporária comum (5+5 dias) por hedionda (30+30 dias).',
        comoIdentificar: 'Revise semanalmente os cartões de prazos e percentuais de Direito Penal e LEP.',
      },
    ],
  },
  fundatec: {
    id: 'fundatec',
    nome: 'Fundação Universidade Empresa de Tecnologia e Ciências',
    apelido: 'FUNDATEC',
    origem: 'Porto Alegre - RS / Região Sul (Brigada Militar RS, CBM-RS e Susepe/PP-RS)',
    formatosPredominantes: [
      'Múltipla Escolha com 5 alternativas (A, B, C, D, E)',
      'Questões com assertivas numéricas e somatórias de itens corretos',
    ],
    extensaoMediaEnunciados: 'Média (direta, técnica e fortemente focada na legislação gaúcha e federal)',
    usoTextosBase: 'Alto em Português (textos atuais, crase, regência, ortografia e pontuação)',
    incidenciaSituacoesHipoteticas: 'Média (~35% casos práticos em Direito Militar/Penal)',
    exigenciaMemorizacaoLiteral: 'Muito Alta (especialmente LC-RS nº 10.990/1997 — Estatuto da Brigada Militar)',
    exigenciaInterpretacaoAplicacao: 'Média-Alta (exige atenção minuciosa em RLM, Informática e Direito)',
    regrasPontuacaoEspecificas:
      'Sem penalidade por erro; cobra pontuação mínima eliminatória por disciplina (zero em qualquer disciplina elimina).',
    recomendaçõesTempo:
      '2m por questão. Não deixe matérias secundárias (Informática/Legislação) sem atenção devido ao corte por disciplina.',
    perfilEspecificoSeguranca:
      'Banca de referência no Rio Grande do Sul (Brigada Militar, CBM-RS e Polícia Penal RS): cobra literalidade da LC 10.990/97, Constituição Estadual RS, CPM/CPPM e LEP.',
    estruturaDistratores: [
      {
        mecanismo: 'Pegadinha de Somatória ("Quais estão corretas? Apenas I e III")',
        incidenciaAmostra: '40% das questões de Legislação e Informática',
        descricao: 'Insere uma assertiva parcialmente correta (início verdadeiro, exceção omitida no final).',
        exemploReal: 'Citar corretamente um artigo do Estatuto da BM e omitir a ressalva legal obrigatória.',
        comoIdentificar: 'Leia cada assertiva até o ponto final procurando termos absolutistas ("sempre", "somente").',
      },
    ],
  },
  selecon: {
    id: 'selecon',
    nome: 'Instituto Nacional de Seleções e Concursos',
    apelido: 'SELECON',
    origem: 'Rio de Janeiro - RJ / Forte atuação em PM-MT, CBM-MT, PP-MG, PP-MT e Guardas',
    formatosPredominantes: [
      'Múltipla Escolha com 4 alternativas (A, B, C, D)',
      'Provas diretas com situações curtas e forte apelo à Lei Seca',
    ],
    extensaoMediaEnunciados: 'Curta (2 a 6 linhas, linguagem objetiva e leitura rápida)',
    usoTextosBase: 'Moderado em Português; enxuto nas demais disciplinas',
    incidenciaSituacoesHipoteticas: 'Média (~40% em Direito, Segurança Pública e Ética)',
    exigenciaMemorizacaoLiteral: 'Alta (literalidade direta dos artigos mais cobrados de CF, CP, CPP e LEP)',
    exigenciaInterpretacaoAplicacao: 'Média (alta conversão de acertos para quem domina grifos de Lei Seca)',
    regrasPontuacaoEspecificas:
      'Sem desconto por erro; em 4 alternativas, o descarte de 2 opções eleva a probabilidade de acerto para 50%.',
    recomendaçõesTempo:
      'Ritmo veloz: 1m50s por questão, sobrando tempo para revisão completa do cartão-resposta.',
    perfilEspecificoSeguranca:
      'Atua em PM-MT, CBM-MT, Polícias Penais e Guardas Municipais: foca em Direitos Fundamentais, crimes hediondos, abuso de autoridade, violência doméstica e estatutos locais.',
    estruturaDistratores: [
      {
        mecanismo: 'Troca de Órgão, Cargo ou Prazo em Enunciado Curto',
        incidenciaAmostra: '42% das questões jurídicas',
        descricao: 'Por ter enunciados curtos, a armadilha quase sempre é uma única palavra trocada (ex.: "União" por "Estado").',
        exemploReal: 'Trocar competência da Polícia Penal pela Polícia Civil no art. 144 da CF/88.',
        comoIdentificar: 'Verifique sujeito, verbo modal ("deve"/"pode") e prazo em toda assertiva.',
      },
    ],
  },
  decex: {
    id: 'decex',
    nome: 'Departamento de Educação e Cultura do Exército (ESA / EsPCEx)',
    apelido: 'DECEx / Exército',
    origem: 'Rio de Janeiro / Campinas-SP · Nacional (ESA e EsPCEx)',
    formatosPredominantes: [
      'Múltipla Escolha com 5 alternativas (A, B, C, D, E)',
      'Provas técnicas rigorosas (Exatas + Humanas + Redação Eliminatória)',
    ],
    extensaoMediaEnunciados: 'Curta a Média (foco em domínio sólido de conteúdo, contas limpas e rigor histórico)',
    usoTextosBase: 'Moderado em Português/Inglês; direto em Matemática, Física e Química',
    incidenciaSituacoesHipoteticas: 'Baixa em Direito; Alta em problemas clássicos de Matemática, Física e História Militar',
    exigenciaMemorizacaoLiteral: 'Alta (fórmulas, propriedades, eventos históricos e relevo/clima do Brasil)',
    exigenciaInterpretacaoAplicacao: 'Muito Alta (exige álgebra ágil sem calculadora e redação dissertativa formal)',
    regrasPontuacaoEspecificas:
      'Sem penalização por erro, mas exige nota mínima em CADA matéria (e na redação) — um desempenho ruim em uma única disciplina elimina.',
    recomendaçõesTempo:
      'Resolva primeiro as questões diretas de Humanas/Português para garantir margem, depois ataque Matemática/Física/Química por ordem de facilidade.',
    perfilEspecificoSeguranca:
      'Prepara futuros Sargentos (ESA) e Oficiais da AMAN (EsPCEx): exige disciplina de estudo diária, domínio de funções/log/geometria, História do Brasil, Geopolítica e Inglês instrumental.',
    estruturaDistratores: [
      {
        mecanismo: 'Resultado Obtido por Erro de Sinal ou Fatoração em Exatas',
        incidenciaAmostra: '48% das questões de Matemática e Física',
        descricao: 'As alternativas incorretas correspondem exatamente aos valores gerados ao esquecer um sinal negativo ou raiz negativa.',
        exemploReal: 'Incluir a raiz negativa de um logaritmo ou esquecer a condição de existência (x > 0).',
        comoIdentificar: 'Sempre valide o domínio/condição de existência e confira a unidade da resposta final.',
      },
      {
        mecanismo: 'Detalhes Cronológicos de História do Brasil',
        incidenciaAmostra: '35% das questões de Humanas',
        descricao: 'Confunde datas, tratados (Tordesilhas, Madri, Petrópolis) e fases da Era Vargas ou Império.',
        exemploReal: 'Trocar o Tratado de Madri (1750 — uti possidetis) pelo de Tordesilhas (1494).',
        comoIdentificar: 'Monte linhas do tempo por período com causa, liderança e consequência territorial.',
      },
    ],
  },
  depens: {
    id: 'depens',
    nome: 'Diretoria de Ensino da Aeronáutica (EEAR — CFS)',
    apelido: 'DEPENS / FAB',
    origem: 'Guaratinguetá - SP · Nacional (Força Aérea Brasileira)',
    formatosPredominantes: [
      'Múltipla Escolha com 4 alternativas (A, B, C, D) — 96 questões (24 por matéria)',
      'Sem prova de redação no concurso regular CFS',
    ],
    extensaoMediaEnunciados: 'Curta e Objetiva (alto volume: 96 questões em 4h20min)',
    usoTextosBase: 'Baixo a Moderado (textos enxutos em Inglês e Português, foco gramatical forte)',
    incidenciaSituacoesHipoteticas: 'Baixa (predomínio de resolução direta de exercícios e regras gramaticais)',
    exigenciaMemorizacaoLiteral: 'Alta (regras gramaticais, fórmulas de Física e vocabulário/tempos verbais em Inglês)',
    exigenciaInterpretacaoAplicacao: 'Alta (velocidade de cálculo e domínio de análise sintática)',
    regrasPontuacaoEspecificas:
      'Sem desconto por erro; média ponderada rigorosa e mínimo eliminatório em cada uma das 4 matérias (Português, Inglês, Matemática e Física).',
    recomendaçõesTempo:
      'Apenas ~2m30s por questão para 96 itens — pule contas longas na primeira passada e retorne no final.',
    perfilEspecificoSeguranca:
      'Forma Sargentos Especialistas da Força Aérea (Controle de Tráfego Aéreo, Eletrônica, Mecânica etc.): valoriza velocidade, precisão algébrica, Física clássica e Inglês técnico.',
    estruturaDistratores: [
      {
        mecanismo: 'Classificação Sintática Fina (Português e Inglês)',
        incidenciaAmostra: '44% das questões de Línguas',
        descricao: 'Cobra nomenclatura gramatical clássica (agente da passiva, aposto, voz reflexiva, tag questions e conditionals).',
        exemploReal: 'Alternativas com nomes parecidos de orações subordinadas reduzidas.',
        comoIdentificar: 'Desenvolva sempre a oração reduzida em oração com conjunção para identificar seu valor exato.',
      },
    ],
  },
  marinha: {
    id: 'marinha',
    nome: 'Comando do Pessoal de Fuzileiros Navais (CFN — Marinha do Brasil)',
    apelido: 'CPESPM / Marinha',
    origem: 'Rio de Janeiro - RJ · Nacional (Corpo de Fuzileiros Navais)',
    formatosPredominantes: [
      'Múltipla Escolha com 5 alternativas (A, B, C, D, E) — 50 questões (25 Português + 25 Matemática)',
      'Sem redação; classificação somada a rigoroso TAF com natação 50m e corrida 3.200m',
    ],
    extensaoMediaEnunciados: 'Curta e Direta (2 a 5 linhas, sem textos longos)',
    usoTextosBase: 'Baixo a Moderado (textos objetivos em Português)',
    incidenciaSituacoesHipoteticas: 'Baixa (foco em domínio fundamental de Língua Portuguesa e Matemática)',
    exigenciaMemorizacaoLiteral: 'Média-Alta (regras básicas de ortografia, pontuação, frações e geometria plana)',
    exigenciaInterpretacaoAplicacao: 'Média-Alta (alta concorrência torna cada questão acertada extremamente valiosa)',
    regrasPontuacaoEspecificas:
      'Sem desconto por erro; exige nota mínima tanto em Português quanto em Matemática (50% no mínimo de referência).',
    recomendaçõesTempo:
      'Ritmo confortável de ~3m por questão para conferir com atenção todas as operações aritméticas e de conversão de medidas.',
    perfilEspecificoSeguranca:
      'Foco total em base sólida (Português + Matemática) e preparo físico elevado (barra fixa, flexão, abdominal, corrida 3.200m e natação 50m).',
    estruturaDistratores: [
      {
        mecanismo: 'Conversão de Unidades e Frações em Matemática',
        incidenciaAmostra: '40% das questões de Matemática',
        descricao: 'Mistura metros, centímetros, litros e decímetros cúbicos no mesmo problema.',
        exemploReal: 'Dar o volume de um reservatório em m³ e pedir a capacidade em litros.',
        comoIdentificar: 'Fixe a conversão base: 1 m³ = 1.000 L e 1 dm³ = 1 L.',
      },
    ],
  },
  cesgranrio: {
    id: 'cesgranrio',
    nome: 'Fundação Cesgranrio',
    apelido: 'CESGRANRIO',
    origem: 'Rio de Janeiro - RJ · Nacional (CNU, BB, Petrobras, BNDES)',
    formatosPredominantes: [
      'Múltipla Escolha com 5 alternativas (A, B, C, D, E)',
      'Prova objetiva contextualizada + Discursiva/Estudo de Caso no CNU',
    ],
    extensaoMediaEnunciados: 'Média (enunciados claros, bem redigidos e com dados objetivos)',
    usoTextosBase: 'Alto em Língua Portuguesa, Inglês e Políticas Públicas',
    incidenciaSituacoesHipoteticas: 'Média-Alta (casos cotidianos de gestão, atendimento e políticas públicas)',
    exigenciaMemorizacaoLiteral: 'Média (cobra norma culta, matemática financeira e legislação aplicada sem excesso de decoreba obscura)',
    exigenciaInterpretacaoAplicacao: 'Alta (exige leitura atenta de tabelas, gráficos, reescrita e aplicação prática)',
    regrasPontuacaoEspecificas:
      'Sem penalização por erro; provas costumam ter nota de corte alta (acima de 80%), tornando cada detalhe de Português e Conhecimentos Específicos decisivo.',
    recomendaçõesTempo:
      'Média de 2m45s a 3m por questão — priorize garantir 100% nas questões médias e evite travar em cálculos extensos.',
    perfilEspecificoSeguranca:
      'Referência em concursos federais massivos (CNU, Banco do Brasil, Caixa, Petrobras): cobra interpretação precisa, gestão pública, ética no serviço público e matemática aplicada.',
    estruturaDistratores: [
      {
        mecanismo: 'Paráfrase com Alteração Sutil de Sentido',
        incidenciaAmostra: '45% das questões de Português e Políticas Públicas',
        descricao: 'Reescreve o texto-base trocando uma relação lógica (causa por consequência, concessão por condição).',
        exemploReal: 'Substituir "embora" (concessão) por "portanto" (conclusão) mantendo quase as mesmas palavras do texto.',
        comoIdentificar: 'Sublinhe o conectivo original e teste se a classe semântica permanece idêntica na alternativa.',
      },
      {
        mecanismo: 'Extrapolação Estatística ou Gráfica',
        incidenciaAmostra: '30% das questões de Atualidades, Realidade Brasileira e Exatas',
        descricao: 'Apresenta afirmações verdadeiras no senso comum, mas que não decorrem dos dados fornecidos no enunciado.',
        exemploReal: 'Concluir relação de causalidade a partir de uma tabela que mostra apenas correlação temporal.',
        comoIdentificar: 'Trate os dados do enunciado como universo fechado; descarte afirmações que adicionam premissas externas.',
      },
    ],
  },
  quadrix: {
    id: 'quadrix',
    nome: 'Instituto Quadrix',
    apelido: 'QUADRIX',
    origem: 'São Paulo - SP / Brasília - DF · Nacional (SEDF, Conselhos Profissionais)',
    formatosPredominantes: [
      'Certo / Errado com penalização (estilo Cebraspe — muito usado em Conselhos e SEDF)',
      'Múltipla Escolha com 5 alternativas (A, B, C, D, E) em editais específicos',
    ],
    extensaoMediaEnunciados: 'Curta a Média (assertivas diretas sobre letra da lei, ética e informática)',
    usoTextosBase: 'Moderado (texto único no início de Português sustentando 8 a 15 itens)',
    incidenciaSituacoesHipoteticas: 'Baixa a Média (predomina cobrança literal e conceitual)',
    exigenciaMemorizacaoLiteral: 'Alta (letra da lei, regimentos internos, prazos e competências de conselhos/órgãos)',
    exigenciaInterpretacaoAplicacao: 'Média (cobra semântica, reescrita e raciocínio lógico proposicional)',
    regrasPontuacaoEspecificas:
      'Nas provas Certo/Errado, costuma aplicar fator de penalidade (0,5 ou 1,0 ponto negativo por erro — verifique sempre o edital). Deixar em branco zera o item.',
    recomendaçõesTempo:
      'Ritmo rápido (~1m40s por item em provas de 120 itens) — marque com certeza primeiro e deixe dúvidas limítrofes em branco quando houver fator 1:1.',
    perfilEspecificoSeguranca:
      'Forte em Brasília/DF e órgãos de fiscalização: cobra Direito Administrativo (Lei 8.112, atos, poderes), Ética no Serviço Público, Informática e RLM.',
    estruturaDistratores: [
      {
        mecanismo: 'Troca de Termo Restritivo / Absoluto na Lei Seca',
        incidenciaAmostra: '52% dos itens de Legislação e Ética',
        descricao: 'Insere palavras como "exclusivamente", "sempre", "em nenhuma hipótese" ou suprime exceções previstas em lei.',
        exemploReal: 'Afirmar que o servidor em estágio probatório nunca pode exercer cargo em comissão.',
        comoIdentificar: 'Desconfie imediatamente de advérbios absolutistas; lembre das exceções legais expressas.',
      },
      {
        mecanismo: 'Inversão de Competência ou Prazo Legal',
        incidenciaAmostra: '31% dos itens de Direito Administrativo',
        descricao: 'Atribui competência de um órgão/autoridade a outro ou altera prazos de 15 para 30 dias.',
        exemploReal: 'Trocar o prazo de posse (30 dias) pelo prazo para entrar em exercício (15 dias) na Lei 8.112/90.',
        comoIdentificar: 'Monte tabela mental de prazos e competências clássicas da Lei 8.112 e da CF/88.',
      },
    ],
  },
  iades: {
    id: 'iades',
    nome: 'Instituto Americano de Desenvolvimento',
    apelido: 'IADES',
    origem: 'Brasília - DF · Forte no Centro-Oeste e Segurança Pública (PMDF, CBMDF, PCGO)',
    formatosPredominantes: [
      'Múltipla Escolha com 5 alternativas (A, B, C, D, E)',
      'Prova objetiva + Redação dissertativa (com foco em segurança pública ou tema social)',
    ],
    extensaoMediaEnunciados: 'Média a Longa (enunciados contextualizados com situações operacionais ou textos técnicos)',
    usoTextosBase: 'Moderado a Alto (especialmente em Português, RIDE-DF e Atualidades)',
    incidenciaSituacoesHipoteticas: 'Média-Alta (casos de abordagem, direitos humanos, legislação policial e saúde)',
    exigenciaMemorizacaoLiteral: 'Alta (legislação local do DF/GO, RIDE, estatutos militares e normas do SUS)',
    exigenciaInterpretacaoAplicacao: 'Média-Alta (mistura literalidade com aplicação a casos de serviço)',
    regrasPontuacaoEspecificas:
      'Sem penalização por erro; costuma exigir mínimo global e mínimo em Conhecimentos Específicos para ter a redação corrigida.',
    recomendaçõesTempo:
      'Planeje ~2m45s por questão e reserve no mínimo 55 minutos para a redação oficial.',
    perfilEspecificoSeguranca:
      'Banca clássica da PMDF, CBMDF e concursos de saúde do DF/GO: cobra legislação específica com rigor (LODF, RIDE, Estatuto PM/CBM, Direitos Humanos e Direito Penal Militar).',
    estruturaDistratores: [
      {
        mecanismo: 'Mistura de Requisitos de Institutos Próximos',
        incidenciaAmostra: '46% das questões de Legislação e Direito',
        descricao: 'Combina metade de um artigo correto com metade de outro instituto jurídico parecido.',
        exemploReal: 'Misturar requisitos da prisão temporária com os da prisão preventiva na mesma alternativa.',
        comoIdentificar: 'Leia a alternativa até o ponto final; muitas pegadinhas do IADES estão apenas na cláusula final.',
      },
    ],
  },
  consulplan: {
    id: 'consulplan',
    nome: 'Instituto Consulplan',
    apelido: 'CONSULPLAN',
    origem: 'Muriaé - MG · Nacional (Tribunais, Polícias Civis, Prefeituras e Saúde)',
    formatosPredominantes: [
      'Múltipla Escolha com 4 ou 5 alternativas (A–D ou A–E)',
      'Prova objetiva + Discursiva/Estudo de Caso em cargos de nível superior',
    ],
    extensaoMediaEnunciados: 'Média (com forte presença de itens "I, II, III — estão corretas apenas...")',
    usoTextosBase: 'Alto em Português (textos jornalísticos e literários com foco em gramática aplicada)',
    incidenciaSituacoesHipoteticas: 'Média (casos curtos em Direito Penal, Administrativo e Constitucional)',
    exigenciaMemorizacaoLiteral: 'Alta (literalidade da CF/88, leis penais especiais e gramática tradicional)',
    exigenciaInterpretacaoAplicacao: 'Média-Alta (exige eliminação rigorosa em questões de assertivas múltiplas)',
    regrasPontuacaoEspecificas:
      'Sem desconto por erro; questões de Conhecimentos Específicos geralmente têm peso 2 em relação às básicas.',
    recomendaçõesTempo:
      'Nas questões de assertivas I, II, III e IV, resolva primeiro a assertiva que você tem 100% de certeza para eliminar 2 ou 3 alternativas imediatamente.',
    perfilEspecificoSeguranca:
      'Muito presente em Tribunais, Polícias Civis e Guardas Municipais: cobra gramática minuciosa (pontuação, regência, crase, vozes verbais) e letra seca da legislação.',
    estruturaDistratores: [
      {
        mecanismo: 'Assertivas Combinadas (I, II, III, IV) com 1 Detalhe Invertido',
        incidenciaAmostra: '49% das questões de Direito e Conhecimentos Específicos',
        descricao: 'Coloca três assertivas literais e altera uma única palavra ("vedado" por "permitido" ou "facultativo" por "obrigatório") em uma delas.',
        exemploReal: 'Trocar "excepcionalmente" por "obrigatoriamente" na assertiva III para invalidar a combinação.',
        comoIdentificar: 'Marque V/F item por item à esquerda antes de olhar as opções A–E.',
      },
    ],
  },
};

// Mantém as estimativas legadas separadas do que pode ser apresentado como frequência medida.
export const PERFIS_BANCAS = Object.fromEntries(
  Object.entries(PERFIS_CADASTRADOS).map(([id, perfil]) => [id, {
    ...perfil,
    incidenciaSituacoesHipoteticas: `Referência qualitativa · ${perfil.incidenciaSituacoesHipoteticas.split(' (~')[0]}`,
    estruturaDistratores: perfil.estruturaDistratores.map((item) => ({
      ...item,
      incidenciaAmostra: 'Sem amostra validada',
    })),
  }])
) as Record<BancaPerfilKey, PerfilBanca>;

export function resolverPerfilBanca(id: string): BancaPerfilKey | undefined {
  const chave = id.toLowerCase().trim();
  if (chave === 'exercito') return 'decex';
  if (chave === 'fab') return 'depens';
  return Object.hasOwn(PERFIS_BANCAS, chave) ? chave as BancaPerfilKey : undefined;
}
