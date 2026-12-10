export type ConcursoId =
  | 'pcma-investigador'
  | 'gmi-imperatriz'
  | 'transito-imperatriz'
  | 'transito-nacional'
  | 'pmma-soldado'
  | 'policia-penal'
  | 'pf-agente';

export interface Concurso {
  id: ConcursoId;
  nome: string;
  sigla: string;
  orgao: string;
  cargo: string;
  banca: string;
  bancaId: 'cebraspe' | 'fsadu' | 'fgv' | 'fcc' | 'vunesp' | 'ibfc';
  anoReferencia: number;
  statusEdital: 'Vigente / Oficial' | 'Histórico Oficial' | 'Histórico Oficial (Edital nº 001/2019)' | 'Previsto / Termo de Referência';
  observacaoEdital?: string;
  linkEdital: string;
  linkPaginaOficial: string;
  totalVagas: string;
  escolaridade: string;
  remuneracao: string;
  formatoProva: 'Múltipla Escolha (A, B, C, D, E)' | 'Certo / Errado com Penalidade' | 'Múltipla Escolha (A, B, C, D)';
  regrasPontuacao: {
    totalQuestoes: number;
    pontuacaoMaxima: number;
    temPenalizacaoErro: boolean;
    fatorPenalizacao: number; // e.g. 1 (1 errado anula 1 certo) ou 0
    notaMinimaAprovacao: number;
    temDiscursiva: boolean;
    pesoDiscursiva?: number;
  };
  disciplinas: DisciplinaEdital[];
  resumoBanca: string;
  legislacaoPrincipal: string[];
}

export interface DisciplinaEdital {
  id: string;
  nome: string;
  peso: number;
  questoesQtd: number;
  topicos: TopicoEdital[];
}

export interface TopicoEdital {
  id: string;
  nome: string;
  subitens: string[];
  incidenciaHistorica: number; // Porcentagem de questões na amostra real
  prioridadeEstudo: 'Alta' | 'Média' | 'Baixa';
  projecaoCobranca: 'Muito Alta' | 'Alta' | 'Moderada';
  grauConfianca: 'Alto (amostra robusta)' | 'Alto (edital oficial 2026)' | 'Médio (amostra parcial)' | 'Baixo (poucas ocorrências)';
  justificativaPrioridade: string;
  teoriaModuloId?: string;
  teoriaTopicoId?: string;
  questoesDisciplinaId?: string;
  leiSecaDiplomaId?: string;
  leiSecaBusca?: string;
}

export interface ProvaInventario {
  id: string;
  concursoId: ConcursoId;
  instituicao: string;
  cargo: string;
  ano: number;
  dataAplicacao: string;
  banca: string;
  tipoProva: string;
  disciplinas: string[];
  quantidadeQuestoes: number;
  linkCadernoOriginal: string;
  linkGabaritoPreliminar: string;
  linkGabaritoDefinitivo: string;
  statusAnalise: 'Integralmente Analisada' | 'Parcialmente Analisada' | 'Acessada / Catalogada' | 'Pendente';
  quantidadeQuestoesAnalisadas: number;
  quantidadePendentes: number;
  dataVerificacaoFonte: string;
  anulacoesIdentificadas: string[];
  alteracoesGabarito: string[];
  observacoes: string;
}

export type TipoQuestao = 'REAL' | 'ADAPTADA' | 'INEDITA';

export type NivelDificuldade = 'Fácil' | 'Médio' | 'Difícil';

export interface QuestaoAlternativa {
  letra: string;
  texto: string;
}

export interface Questao {
  id: string;
  tipo: TipoQuestao;
  concursoAlvo: ConcursoId[];
  formato: 'MULTIPLA_ESCOLHA' | 'CERTO_ERRADO';
  enunciado: string;
  textoBase?: string;
  imagemBaseUrl?: string;
  imagemBaseAlt?: string;
  alternativas?: QuestaoAlternativa[];
  gabaritoOficial: string;
  gabaritoPreliminar?: string;
  gabaritoDefinitivo?: string;
  historicoAlteracao?: string;
  foiAnulada?: boolean;
  motivoAnulacao?: string;
  banca: string;
  concursoOrigem: string;
  cargoOrigem: string;
  ano: number;
  numeroOriginal: number;
  disciplinaId: string;
  disciplinaNome: string;
  topicoId: string;
  topicoNome: string;
  explicacao: string;
  justificativaAlternativas?: Record<string, string>;
  conceitoChave: string;
  padraoCobranca: string;
  padraoErroExplorado: string;
  armadilhaIdentificada: string;
  estrategiaResolucao: string;
  nivelDificuldade: NivelDificuldade;
  statusLegislacao: 'VIGENTE' | 'ADAPTADA_LEGISLACAO_VIGENTE';
  notaAdaptacao?: string;
  fonteOficialUrl: string;
  fonteNome: string;
}

export type GrauConfiancaUsuario = 'BAIXA' | 'MEDIA' | 'ALTA';

export type TipoErroClassificacao =
  | 'FALTA_CONHECIMENTO'
  | 'ESQUECIMENTO'
  | 'INTERPRETACAO'
  | 'DESATENCAO'
  | 'CONFUSAO_CONCEITUAL'
  | 'ERRO_CALCULO'
  | 'APLICACAO_INADEQUADA'
  | 'FALTA_TEMPO'
  | 'CHUTE';

export interface TentativaRegistro {
  id: string;
  questaoId: string;
  respostaUsuario: string;
  acertou: boolean;
  tempoSegundos: number;
  confianca: GrauConfiancaUsuario;
  tipoErro?: TipoErroClassificacao;
  dataTentativa: string;
}

export interface FlashcardItem {
  id: string;
  pergunta: string;
  resposta: string;
  detalhe: string;
  regraDecisao: string;
}

export interface UnidadeDidatica {
  id: string;
  disciplinaId: string;
  topicoId: string;
  titulo: string;
  subtitulo: string;
  fundamentos: {
    oQueE: string;
    paraQueServe: string;
    porQueExiste: string;
    comoFunciona: string;
    elementosChave: string[];
    limitesEExcecoes: string[];
    relacaoComOutrosConceitos: string;
    glossarioTermos: { termo: string; definicao: string }[];
  };
  desenvolvimento: {
    regrasEssenciais: { titulo: string; descricao: string; dispositivoLegal?: string; exemplos: { correto: string; incorreto: string; explicacao: string }[] }[];
    tabelasComparativas: { titulo: string; colunas: string[]; linhas: string[][] }[];
  };
  metodoPassoAPasso: {
    nomeMetodo: string;
    passos: { ordem: number; perguntaChave: string; acao: string; dicaPratica: string }[];
    limitesDoMetodo: string;
  };
  aplicacaoBanca: {
    perfilCobranca: string;
    armadilhasFrequentes: { armadilha: string; comoEvitar: string; exemploBanca: string }[];
    estrategiasEliminacao: string[];
  };
  questoesIds: string[];
  flashcards: FlashcardItem[];
  recuperacaoAtivaPerguntas: { pergunta: string; respostaEsperada: string; criterioDominio: string }[];
}

export interface ItemRevisaoEspacada {
  questaoId: string;
  topicoId: string;
  disciplinaId: string;
  intervaloDias: number;
  fatorFacilidade: number;
  repeticoes: number;
  proximaRevisaoData: string;
  ultimaRevisaoData: string;
  historicoAcertos: boolean[];
  /** Estado anterior à última tentativa; permite reclassificar tipoErro sem perder o cálculo SM-2 original. */
  intervaloAnteriorDias?: number;
  fatorFacilidadeAnterior?: number;
  repeticoesAnteriores?: number;
}

export interface EstatisticasUsuario {
  totalResolvidas: number;
  totalAcertos: number;
  totalErros: number;
  tempoMedioSegundos: number;
  pontosLiquidosEstimados: number;
  distribuicaoErros: Record<TipoErroClassificacao, number>;
  disciplinaDesempenho: Record<string, { total: number; acertos: number; tempoMedio: number }>;
  topicosEstudados: Record<string, 'LIDO' | 'PRATICADO' | 'REVISADO' | 'DOMINADO'>;
  horasEstudoEstimadas: number;
}
