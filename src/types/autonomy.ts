import { ConcursoId, Questao } from './index';

// ==========================================
// 1. VADE MECUM DE LEI SECA GRIFADA
// ==========================================

export type TipoGrifoLei = 'PRAZO' | 'EXCECAO' | 'PEGADINHA' | 'SUMULA';

export interface GrifoArtigo {
  trecho: string;
  tipo: TipoGrifoLei;
  nota: string;
}

export interface ArtigoLeiSeca {
  id: string;
  numero: string; // Ex: "Art. 5º, XI"
  epigrafe: string; // Ex: "Inviolabilidade de Domicílio"
  texto: string;
  grifos: GrifoArtigo[];
  lacunas: string[]; // Termos exatos presentes em `texto` para o Modo Lacuna
  disciplinaId: string;
  topicoRelacionado: string;
  incidencia: 'ALTISSIMA' | 'ALTA' | 'MEDIA';
  atualizacao?: string; // Ex: "Lei nº 14.994/2024"
}

export interface DiplomaLegal {
  id: string;
  sigla: string;
  titulo: string;
  numeroNorma: string;
  esfera:
    | 'FEDERAL'
    | 'MILITAR_FEDERAL'
    | 'ESTADUAL_MA'
    | 'ESTADUAL_TO'
    | 'ESTADUAL_REGIONAL'
    | 'MUNICIPAL_ITZ'
    | 'NORMATIVO';
  ultimaAtualizacao: string;
  resumoEstrategico: string;
  concursosAlvo: ConcursoId[];
  artigos: ArtigoLeiSeca[];
}

export interface ProgressoLeiSeca {
  artigosLidos: string[];
  artigosFavoritos: string[];
  notasArtigos: Record<string, string>;
  acertosLacunasTotal: number;
}

// ==========================================
// 2. CADERNOS COMPLETOS COM TEXTOS LONGOS
// ==========================================

export interface TextoBaseLongo {
  id: string;
  titulo: string;
  referencia: string;
  categoria:
    | 'PORTUGUES'
    | 'CASO_POLICIAL'
    | 'CASO_MILITAR'
    | 'CASO_CIENCIAS'
    | 'OCORRENCIA_TRANSITO'
    | 'LEGISLACAO_ESPECIAL'
    | 'CASO_TRANSITO'
    | 'CASO_SAUDE';
  paragrafos: string[];
}

export interface BlocoCaderno {
  id: string;
  nome: string;
  descricao: string;
  notaMinimaBloco?: number;
  questoesIds: string[];
}

export interface CadernoCompletoOficial {
  id: string;
  concursoId: ConcursoId;
  titulo: string;
  subtitulo: string;
  banca: string;
  formato: 'MULTIPLA_ESCOLHA' | 'CERTO_ERRADO';
  duracaoMinutos: number;
  fatorPenalidade: number;
  notaCortePercentual: number;
  textosBase: TextoBaseLongo[];
  blocos: BlocoCaderno[];
  questoes: (Questao & { textoBaseId?: string; blocoId?: string })[];
}

// ==========================================
// 3. CORRETOR ATIVO DE REDAÇÃO E DISCURSIVA
// ==========================================

export type StatusCriterioDiscursiva = 'COBERTO' | 'PARCIAL' | 'AUSENTE';

export interface DiagnosticoCriterioOffline {
  criterioIndex: number;
  criterio: string;
  pesoMaximo: number;
  notaSugerida: number;
  status: StatusCriterioDiscursiva;
  termosEncontrados: string[];
  termosFaltantes: string[];
  feedback: string;
}

export interface AvaliacaoDiscursivaOffline {
  contagemPalavras: number;
  contagemLinhasEstimada: number;
  contagemParagrafos: number;
  adequacaoExtensao: 'ABAIXO' | 'IDEAL' | 'ACIMA';
  conectivosEncontrados: string[];
  palavrasRepetidas: { palavra: string; ocorrencias: number }[];
  alertasLinguisticos: string[];
  diagnosticoCriterios: DiagnosticoCriterioOffline[];
  notaConteudoEstimada: number;
  pesoTotalMaximo: number;
  desviosEstruturaisEstimados: number;
  notaLiquidaCebraspeEstimada: number;
  aprovadoEstimado: boolean;
  resumoGeral: string;
}

export interface AvaliacaoDiscursivaIA {
  notaMacroestrutura: number;
  notaMicroestrutura: number;
  notaFinalSugerida: number;
  errosGramaticaisEstimados: number;
  pontosFortes: string[];
  lacunasConteudo: string[];
  sugestoesReescrita: string[];
  parecerExaminador: string;
  avaliadoEm: string;
}

export interface RegistroDiscursivaSalva {
  id: string;
  casoId: string;
  casoTitulo: string;
  concursoId: ConcursoId;
  dataIso: string;
  texto: string;
  notaOffline: number;
  notaFinal: number;
  pesoMaximo: number;
  contagemLinhas: number;
  avaliacaoOffline: AvaliacaoDiscursivaOffline;
  avaliacaoIA?: AvaliacaoDiscursivaIA;
}

// ==========================================
// 4. CRONOGRAMA DIÁRIO ADAPTATIVO
// ==========================================

export type TipoBlocoCronograma =
  | 'REVISAO_SM2'
  | 'LEI_SECA'
  | 'TEORIA'
  | 'QUESTOES'
  | 'DISCURSIVA'
  | 'SIMULADO'
  | 'TAF';

export interface ConfiguracaoCronograma {
  horasPorDia: number; // 1 a 8
  diasSemanaAtivos: number[]; // 0 (Dom) a 6 (Sáb)
  dataProvaAlvo: string; // YYYY-MM-DD ou ''
  incluirTAF: boolean;
  incluirDiscursiva: boolean;
}

export interface BlocoEstudoDia {
  id: string;
  diaSemana: number; // 0..6
  diaLabel: string;
  tipo: TipoBlocoCronograma;
  titulo: string;
  disciplinaNome: string;
  disciplinaId?: string;
  teoriaModuloId?: string;
  teoriaTopicoId?: string;
  questoesDisciplinaId?: string;
  questoesOutrasCarreiras?: boolean;
  lei?: { id: string; artigo?: string };
  duracaoMinutos: number;
  prioridade: 'CRITICA' | 'ALTA' | 'NORMAL';
  motivoAdaptativo: string;
  abaDestino:
    | 'revisao'
    | 'lei-seca'
    | 'teoria'
    | 'questoes'
    | 'discursiva'
    | 'simulado'
    | 'cronograma';
}

export interface EstadoCronograma {
  config: ConfiguracaoCronograma;
  blocosConcluidosPorData: Record<string, string[]>; // YYYY-MM-DD -> [blocoId]
  /** Aulas e artigos concluídos no dia: seguram o plano de hoje, que senão pularia para o próximo tema. */
  estudadosHoje?: { data: string; ids: string[] };
}

// ==========================================
// 5. MÓDULO TAF (TESTE DE APTIDÃO FÍSICA)
// ==========================================

export type SexoTAF = 'MASCULINO' | 'FEMININO';

export type UnidadeTAF = 'REPETICOES' | 'SEGUNDOS' | 'METROS' | 'CENTIMETROS';

export type ModalidadeTAF = 'DINAMICA' | 'ISOMETRIA' | 'TEMPO' | 'DISTANCIA';

export interface ExercicioTAF {
  id: string;
  nome: string;
  unidade: UnidadeTAF;
  unidadeLabel: string;
  menorMelhor: boolean; // true para corrida 2400m por tempo ou natação 50m / shuttle run
  minimoMasculino: number;
  maximoMasculino: number;
  minimoFeminino: number;
  maximoFeminino: number;
  /** O máximo é a nota máxima do edital; sem isso, é uma meta de treino do app. */
  maximoDoEdital?: boolean;
  observacaoEdital: string;
  /** Teste aplicado só a um dos sexos. */
  apenas?: SexoTAF;
}

export interface TabelaTAFCarreira {
  concursoId: ConcursoId;
  tituloEdital: string;
  resumoBanca: string;
  /** Edital de onde vieram os índices. Ausente = tabela de referência do app. */
  fonte?: { nome: string; url: string };
  exercicios: ExercicioTAF[];
}

export interface RegistroTesteTAF {
  id: string;
  concursoId: ConcursoId;
  exercicioId: string;
  // Ausentes nos backups antigos. A tabela selecionada hoje não identifica a marca original.
  sexo?: SexoTAF;
  modalidade?: ModalidadeTAF;
  unidade?: UnidadeTAF;
  valor: number;
  dataIso: string;
  observacao?: string;
}

export interface EstadoTAF {
  sexo: SexoTAF;
  registros: RegistroTesteTAF[];
}

// ==========================================
// 6. METADADOS DE BACKUP OFFLINE INTELIGENTE
// ==========================================

export interface MetadadosBackup {
  ultimoBackupIso: string | null;
  alteracoesDesdeBackup: number;
}

// ==========================================
// 7. EDITAL VERTICALIZADO INTERATIVO
// ==========================================

export type CampoChecklistEdital = 'teoria' | 'leiSeca' | 'questoes' | 'revisao1' | 'revisao2';

export interface ProgressoSubitemEdital {
  teoria: boolean;
  leiSeca: boolean;
  questoes: boolean;
  revisao1: boolean;
  revisao2: boolean;
  nota?: string;
}

export type MapaEditalVerticalizado = Record<string, ProgressoSubitemEdital>;
