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

export const PERFIS_BANCAS: Record<'cebraspe' | 'fsadu', PerfilBanca> = {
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
};
