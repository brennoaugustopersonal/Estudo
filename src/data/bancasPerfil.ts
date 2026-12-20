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

export const PERFIS_BANCAS: Record<'cebraspe' | 'fsadu' | 'fgv' | 'idecan' | 'uema' | 'nucepe', PerfilBanca> = {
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
};
