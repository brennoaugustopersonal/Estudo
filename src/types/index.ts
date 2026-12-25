export type UFBrasil =
  | 'AC' | 'AL' | 'AP' | 'AM' | 'BA' | 'CE' | 'DF' | 'ES' | 'GO'
  | 'MA' | 'MT' | 'MS' | 'MG' | 'PA' | 'PB' | 'PR' | 'PE' | 'PI'
  | 'RJ' | 'RN' | 'RS' | 'RO' | 'RR' | 'SC' | 'SP' | 'SE' | 'TO';

export type UFSiglaLower = Lowercase<UFBrasil>;

export type RegiaoBrasil =
  | 'Nacional'
  | 'Norte'
  | 'Nordeste'
  | 'Centro-Oeste'
  | 'Sudeste'
  | 'Sul';

export type CategoriaCarreira =
  | 'PM'
  | 'CBM'
  | 'CFO'
  | 'FORCAS_ARMADAS'
  | 'PF_PRF'
  | 'POLICIA_PENAL'
  | 'GOVERNO_MA'
  | 'IMPERATRIZ'
  | 'OUTRAS';

export type BancaId =
  | 'cebraspe'
  | 'fsadu'
  | 'fgv'
  | 'fcc'
  | 'vunesp'
  | 'ibfc'
  | 'idecan'
  | 'aocp'
  | 'uema'
  | 'nucepe'
  | 'fundatec'
  | 'cesgranrio'
  | 'ibade'
  | 'crs-pmmg'
  | 'iades'
  | 'quadrix'
  | 'selecon'
  | 'consulplan'
  | 'fadesp'
  | 'nc-ufpr'
  | 'cps-uneb'
  | 'exercito'
  | 'fab'
  | 'marinha'
  | 'funcab'
  | 'uneb'
  | 'uece'
  | 'comperve'
  | 'ufmt'
  | 'cbmerj'
  | 'idib'
  | 'inep'
  | 'semed-itz';

export type ConcursoId =
  | 'pcma-investigador'
  | 'gmi-imperatriz'
  | 'transito-imperatriz'
  | 'transito-nacional'
  | 'pmma-soldado'
  | 'cfo-pmma'
  | 'cbmma-soldado'
  | 'pmto-soldado'
  | 'pmpi-soldado'
  | 'pmce-soldado'
  | 'policia-penal'
  | 'pf-agente'
  | 'pcto-investigador'
  | 'pc-agente'
  | 'pc-delegado'
  | 'detran-sutran'
  | 'tec-enfermagem-imperatriz'
  | 'esa-sargento'
  | 'eear-sargento'
  | 'espcex-cadete'
  | 'cfn-fuzileiro'
  | 'prf-policial'
  | `pm${UFSiglaLower}-soldado`
  | `cbm${UFSiglaLower}-soldado`
  | `cfo-pm${UFSiglaLower}`
  | `cfo-cbm${UFSiglaLower}`
  | `pp-${UFSiglaLower}`
  | `ma-${string}`
  | `itz-${string}`;

export interface Concurso {
  id: ConcursoId;
  nome: string;
  sigla: string;
  orgao: string;
  cargo: string;
  banca: string;
  bancaId: BancaId;
  /** Ano do edital em que o perfil se apoia, quando há um edital identificado. */
  anoReferencia?: number;
  linkEdital: string;
  linkPaginaOficial: string;
  /** Só o que consta do edital de referência; sem fonte conferida, fica ausente. */
  totalVagas?: string;
  escolaridade: string;
  remuneracao?: string;
  formatoProva:
    | 'Múltipla Escolha (A, B, C, D, E)'
    | 'Certo / Errado com Penalidade'
    | 'Múltipla Escolha (A, B, C, D)';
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
  uf?: UFBrasil | 'BR';
  regiao?: RegiaoBrasil;
  categoria?: CategoriaCarreira;
  subcategoria?: string;
  destaque?: boolean;
  observacaoEdital?: string;
  /** Situação do concurso que muda a decisão do candidato: suspenso, já realizado ou sem edital. */
  situacao?: {
    rotulo: string;
    texto: string;
    fonteNome?: string;
    fonteUrl?: string;
  };
  /** O concurso não tem teste físico: o app não mostra TAF. */
  semTaf?: boolean;
  /** Aviso mostrado quando a carreira não tem edital localizado e usa matérias de carreiras iguais. */
  modeloReferencia?: string;
  /** Regras do edital de referência que não cabem nos números de `regrasPontuacao`. */
  edital?: {
    documento: string;
    regraMinima?: string;
    discursiva?: string;
    duracao?: string;
    /** O edital não divide as questões por matéria; a divisão mostrada é do app. */
    divisaoEstimada?: string;
  };
}

export interface DisciplinaEdital {
  id: string;
  nome: string;
  peso: number;
  /** Pontos de uma questão quando a nota é a média das provas, e não a soma de peso por questão. */
  valorQuestao?: number;
  questoesQtd: number;
  topicos: TopicoEdital[];
}

export interface TopicoEdital {
  id: string;
  nome: string;
  subitens: string[];
  teoriaModuloId?: string;
  teoriaTopicoId?: string;
  questoesDisciplinaId?: string;
  /** Estatuto ou regulamento próprio da carreira, além das leis da aula. */
  leiDaCarreira?: string;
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
  /** Mesmo texto com `<u>` nos trechos que o caderno oficial sublinha. */
  textoMarcado?: string;
}

export interface Questao {
  id: string;
  tipo: TipoQuestao;
  concursoAlvo: ConcursoId[];
  formato: 'MULTIPLA_ESCOLHA' | 'CERTO_ERRADO';
  enunciado: string;
  enunciadoMarcado?: string;
  textoBase?: string;
  textoBaseMarcado?: string;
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
  /** Tema específico cobrado, quando mais detalhado que o tópico. */
  assunto?: string;
  /** Provas oficiais em que a questão caiu (ids de `provasReais/indice.json`). */
  provas?: string[];
  /** Carreiras do app cujo próprio concurso cobrou esta questão. */
  provaDoCargo?: ConcursoId[];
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
  /** Hora em que o aluno trocou o motivo do erro; vale a troca mais recente entre aparelhos. */
  atualizadoEm?: string;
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
    regrasEssenciais: { titulo: string; descricao: string; dispositivoLegal?: string; exemplos: { correto: string; /** Ausente nos casos facultativos, em que as duas formas valem. */ incorreto?: string; explicacao: string }[] }[];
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
  intervaloAnteriorDias?: number;
  fatorFacilidadeAnterior?: number;
  repeticoesAnteriores?: number;
  /** Hora da última mudança; entre dois aparelhos, vale a mais recente. */
  atualizadoEm?: string;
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
