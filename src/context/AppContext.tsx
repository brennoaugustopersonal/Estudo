import React, { createContext, useContext, useState, useEffect, useMemo, useCallback, useRef } from 'react';
import { useAbaNoHistorico } from '../hooks/useAbaNoHistorico';
import {
  ConcursoId,
  Concurso,
  TentativaRegistro,
  ItemRevisaoEspacada,
  EstatisticasUsuario,
  Questao,
} from '../types';
import {
  CampoChecklistEdital,
  ConfiguracaoCronograma,
  EstadoCronograma,
  EstadoTAF,
  MapaEditalVerticalizado,
  MetadadosBackup,
  ProgressoLeiSeca,
  RegistroDiscursivaSalva,
  RegistroTesteTAF,
  SexoTAF,
} from '../types/autonomy';
import { Medalha, RegistroHistoricoXP, NivelUsuario } from '../types/gamification';
import { MetasEstudo } from '../types/goals';
import { CONCURSOS_DATA } from '../data/concursos';
import { calcularProximaRevisao, recalcularRevisaoAposReclassificacao } from '../utils/spacedRepetition';
import {
  MEDALHAS_PADRAO,
  calcularNivelUsuario,
  contarAvaliacoesRevisaoRealizadas,
  normalizarProgressoMemoriaAco,
  verificarMedalhas,
} from '../utils/gamification';
import { METAS_PADRAO, sanitizarMetas, metaDiariaDaSemanal, ehLicaoConcluida, extrairDataLocalDeString } from '../utils/goals';
import { obterDataChaveLocal } from '../utils/engagementEngine';
import { CONFIG_CRONOGRAMA_PADRAO } from '../config/cronograma';
import { mesclarQuestoesComRecortes } from '../utils/examClipper';
import { idAulaLida, nivelPorDesempenho, progressoDoEdital } from '../utils/progressoEdital';
import { aulaDoTopico, topicosDaAula } from '../utils/indiceTeoria';
import { calcularProntidaoPreparacao, contarTopicosCumulativosEdital } from '../utils/readiness';
import { calcularMetricasReaisProntidao } from '../utils/studyAnalytics';
import {
  alternarCampoSubitem,
  SUBITEM_PADRAO,
} from '../utils/editalLinks';
import {
  sanitizarConcursoId,
  sanitizarMapaSeguro,
  sanitizarQuestoesRecortadasImportadas,
  sanitizarEstadoCronogramaImportado,
  sanitizarHistoricoDiscursivasImportado,
  sanitizarEstadoTAFImportado,
  sanitizarEditalVerticalizadoImportado,
  sanitizarTentativasImportadas,
  sanitizarItensRevisaoImportados,
  sanitizarHistoricoXPImportado,
  sanitizarMedalhasImportadas,
  sanitizarListaIdsImportada,
} from '../utils/urlSecurity';
import { consumirEstadoNavegacaoRecarregado, registrarEstadoNavegacao } from '../utils/navegacaoRecarga';

import {
  chaveAluno, gravarAreasLocais, gravarAreasSincronizadas, lerAreasLocais, lerAreasSincronizadas, ouvirAreas,
} from '../utils/studentStorage';
import {
  FONTES_VAZIAS, aplicarExtras, carimbar, extrairExtras, lerCarimbos, montarExtras, planejarRecebimento,
  type Carimbos, type ExtrasRemotos, type FontesExtras,
} from '../utils/extrasNuvem';
import { prepararBackup } from '../utils/restoreBackup';
import { historicoSemRepetidas, vinculos } from '../utils/versoesQuestoes';
import { carregarProvasReais } from '../utils/carregarProvasReais';
import { ordenarPorRelevancia } from '../utils/ordemQuestoes';
import type { BancoProvasReais } from '../utils/provasReais';
import {
  LIMITE_LICOES_SYNC,
  LIMITE_SIMULADOS_RECENTES_SYNC,
  sanitizarSimuladosRecentes,
  temProgressoParaRecuperar,
  unirTopicos,
  type ProgressoCompacto,
  type ResumoSimuladoCompacto,
} from '../utils/cloudProgress';
import {
  juntarNotas, separarNotas, unirHistoricoXP, unirMedalhas, unirNotas, unirRevisoes, unirTentativas, type Estudo,
} from '../utils/nuvemEstudo';
import type { EventoPromocaoNivel, EventoXPToast } from '../components/GamificationEffects';

export interface SimuladoPreset {
  banca?: string;
  provaOrigem?: string;
  ano?: string;
  formato?: 'TODOS' | 'MULTIPLA_ESCOLHA' | 'CERTO_ERRADO';
  questoesCustom?: Questao[];
  tituloCustom?: string;
  iniciarAutomaticamente?: boolean;
  cadernoCompletoId?: string;
  /** Tempo, desconto por erro e questões de uma prova oficial. */
  minutos?: number;
  penalidade?: number;
}

export interface TeoriaPreset {
  moduloId: string;
  topicoId?: string;
}

export interface QuestoesPreset {
  concursoId?: string;
  disciplinaId?: string;
  banca?: string;
  questaoId?: string;
  busca?: string;
  tipo?: 'REAL' | 'ADAPTADA' | 'INEDITA';
  /** Caderno oficial: mostra só as questões daquela prova. */
  provaId?: string;
  /** Tópicos do banco que compõem o treino e o nome exibido no filtro. */
  topicosIds?: string[];
  topicoNome?: string;
}

export interface LeiSecaPreset {
  leiId?: string;
  artigo?: string;
}

type EntradaTentativaLote = {
  questao: Questao;
  respostaUsuario: string;
  tempoSegundos: number;
  confianca: 'BAIXA' | 'MEDIA' | 'ALTA';
  tipoErro?: TentativaRegistro['tipoErro'];
};

type DadosSimuladoContexto = {
  aprovado: boolean;
  titulo: string;
  pontosLiquidos: number;
};

type ResultadoSimuladoContexto = DadosSimuladoContexto & {
  entradas: EntradaTentativaLote[];
  /** Tamanho real da prova (inclui itens em branco e anulados). */
  totalQuestoes?: number;
  /** Acertos oficiais da correção (anuladas contam ponto, como na prova). */
  acertos?: number;
};

const NOTAS_VAZIAS = separarNotas({});

const PROGRESSO_LEI_SECA_PADRAO: ProgressoLeiSeca = {
  artigosLidos: [],
  artigosFavoritos: [],
  notasArtigos: {},
  acertosLacunasTotal: 0,
};

const ESTADO_CRONOGRAMA_PADRAO: EstadoCronograma = {
  config: CONFIG_CRONOGRAMA_PADRAO,
  blocosConcluidosPorData: {},
};

const ESTADO_TAF_PADRAO: EstadoTAF = {
  sexo: 'MASCULINO',
  registros: [],
};

const METADADOS_BACKUP_PADRAO: MetadadosBackup = {
  ultimoBackupIso: null,
  alteracoesDesdeBackup: 0,
};

interface AppContextType {
  uid: string;
  hidratarProgresso: (remoto: ProgressoCompacto) => void;
  /** Junta ao histórico deste aparelho o que veio da nuvem. */
  receberEstudo: (remoto: Omit<Estudo, 'flashcards'>) => void;
  /** Edital marcado, discursivas, cronograma, TAF, anotações e recortes: muda quando há o que enviar. */
  fontesExtras: FontesExtras;
  extrasParaNuvem: () => ExtrasRemotos;
  /** Tudo o que está aqui já está na nuvem. */
  confirmarExtras: () => void;
  /** Hora da última edição de cada anotação, inclusive das apagadas. */
  anotacoesEm: Record<string, string>;
  geracao: string;
  substituirResumo: boolean;
  geracaoBase: string;
  confirmarResumo: (id: string) => void;
  recuperarBackupAnterior: () => boolean;
  concursoAtivoId: ConcursoId;
  setConcursoAtivoId: (id: ConcursoId) => void;
  concursoAtivo: Concurso;
  abaAtiva:
    | 'dashboard'
    | 'teoria'
    | 'lei-seca'
    | 'cronograma'
    | 'edital'
    | 'questoes'
    | 'aulas'
    | 'simulado'
    | 'revisao'
    | 'bancas'
    | 'inventario'
    | 'discursiva'
    | 'tutor'
    | 'caderno-erros'
    | 'jurisprudencia'
    | 'flashcards';
  setAbaAtiva: (aba: AppContextType['abaAtiva']) => void;
  tentativas: TentativaRegistro[];
  registrarTentativa: (
    questao: Questao,
    respostaUsuario: string,
    tempoSegundos: number,
    confianca: 'BAIXA' | 'MEDIA' | 'ALTA',
    tipoErro?: TentativaRegistro['tipoErro']
  ) => void;
  registrarTentativasLote: (entradas: EntradaTentativaLote[]) => void;
  registrarResultadoSimulado: (resultado: ResultadoSimuladoContexto) => void;
  atualizarTipoErroTentativa: (
    questaoId: string,
    tipoErro: NonNullable<TentativaRegistro['tipoErro']>
  ) => void;
  itensRevisao: ItemRevisaoEspacada[];
  estatisticas: EstatisticasUsuario;
  topicosEstudados: Record<string, 'LIDO' | 'PRATICADO' | 'REVISADO' | 'DOMINADO'>;
  alternarAulaLida: (aulaId: string, titulo: string) => void;
  creditarUmaVez: (pontos: number, descricao: string) => void;
  questoesFavoritas: string[];
  alternarFavorito: (questaoId: string) => void;
  anotacoesQuestoes: Record<string, string>;
  salvarAnotacaoQuestao: (questaoId: string, anotacao: string) => void;
  salvarPendencias: () => void;
  exportarDadosJson: () => string;
  inspecionarBackupJson: (jsonString: string) => { valido: true; legado: boolean; tentativas: number; xpTotal: number } | { valido: false };
  importarDadosJson: (jsonString: string) => boolean;
  reiniciarProgresso: () => void;

  // Gamificação & XP
  xpTotal: number;
  nivelUsuario: NivelUsuario;
  medalhas: Medalha[];
  licoesConcluidas: string[];
  historicoXP: RegistroHistoricoXP[];
  adicionarXP: (pontos: number, descricao: string, origem: RegistroHistoricoXP['origem']) => void;
  concluirLicao: (licaoId: string, tituloLicao: string) => void;
  registrarSimuladoConcluido: (params: {
    aprovado: boolean;
    titulo: string;
    pontosLiquidos: number;
  }) => void;
  notificacaoMedalhaRecente: Medalha | null;
  totalNotificacoesMedalhaNaFila: number;
  idsMedalhasRecemDesbloqueadas: string[];
  marcarMedalhasVistas: () => void;
  fecharNotificacaoMedalha: () => void;
  eventosXPRecentes: EventoXPToast[];
  dispensarEventoXP: (id: string) => void;
  eventoPromocaoNivel: EventoPromocaoNivel | null;
  fecharPromocaoNivel: () => void;

  // Metas Semanais & Diárias
  metasEstudo: MetasEstudo;
  atualizarMetasEstudo: (novasMetas: Partial<MetasEstudo>) => void;

  // Onboarding e Simulados compactos sincronizados
  onboardingConcluido: boolean;
  concluirOnboarding: (opcoes?: { concursoId?: ConcursoId; metaSemanalQuestoes?: number }) => void;
  simuladosRecentes: ResumoSimuladoCompacto[];

  // Navegação contextual de questão
  questaoFocadaId: string | null;
  setQuestaoFocadaId: (id: string | null) => void;

  // Recortes de Provas Originais & Estúdio de Simulados
  questoesRecortadas: Questao[];
  todasQuestoes: Questao[];
  bancoQuestoesCarregando: boolean;
  provasReais: BancoProvasReais | null;
  erroProvasReais: boolean;
  recarregarProvasReais: () => void;
  mapaQuestoes: Map<string, Questao>;
  adicionarQuestoesRecortadas: (novas: Questao[]) => void;
  removerQuestaoRecortada: (id: string) => void;
  simuladoPreset: SimuladoPreset | null;
  setSimuladoPreset: (preset: SimuladoPreset | null) => void;
  abrirSimuladoComPreset: (preset: SimuladoPreset) => void;

  // Vade Mecum de Lei Seca Grifada
  progressoLeiSeca: ProgressoLeiSeca;
  alternarArtigoLido: (artigoId: string, epigrafe?: string) => void;
  alternarArtigoFavorito: (artigoId: string) => void;
  salvarNotaArtigo: (artigoId: string, nota: string) => void;
  registrarAcertoLacuna: (quantidade?: number) => void;

  // Corretor Ativo & Histórico de Discursivas
  historicoDiscursivas: RegistroDiscursivaSalva[];
  salvarDiscursiva: (registro: RegistroDiscursivaSalva) => void;
  removerDiscursiva: (id: string) => void;

  // Cronograma Diário Adaptativo
  estadoCronograma: EstadoCronograma;
  atualizarConfigCronograma: (parcial: Partial<ConfiguracaoCronograma>) => void;
  alternarBlocoCronogramaConcluido: (dataIso: string, blocoId: string, tituloBloco?: string) => void;

  // Módulo TAF
  estadoTAF: EstadoTAF;
  definirSexoTAF: (sexo: SexoTAF) => void;
  registrarTesteTAF: (novo: Omit<RegistroTesteTAF, 'id'>) => void;
  removerTesteTAF: (id: string) => void;

  erroPersistencia: string | null;

  // Central de Backup Offline Inteligente
  metadadosBackup: MetadadosBackup;
  registrarBackupRealizado: () => void;

  // Edital Verticalizado (Checklist granular por subitem) & Navegação Profunda
  editalVerticalizado: MapaEditalVerticalizado;
  alternarCheckEditalSubitem: (chave: string, campo: CampoChecklistEdital) => void;
  salvarNotaEditalSubitem: (chave: string, nota: string) => void;
  teoriaPreset: TeoriaPreset | null;
  setTeoriaPreset: (preset: TeoriaPreset | null) => void;
  abrirTeoriaTopico: (moduloId: string, topicoId?: string) => void;
  questoesPreset: QuestoesPreset | null;
  setQuestoesPreset: (preset: QuestoesPreset | null) => void;
  abrirQuestoesComFiltro: (preset: QuestoesPreset) => void;
  casoDiscursivoId: string | null;
  abrirDiscursiva: (casoId?: string) => void;
  leiSecaPreset: LeiSecaPreset | null;
  setLeiSecaPreset: (preset: LeiSecaPreset | null) => void;
  abrirLeiSecaComFiltro: (preset: LeiSecaPreset) => void;
}

export const AppContext = createContext<AppContextType | undefined>(undefined);

const ABAS_VALIDAS = new Set<AppContextType['abaAtiva']>([
  'dashboard', 'teoria', 'lei-seca', 'cronograma', 'edital', 'questoes', 'aulas', 'simulado',
  'revisao', 'bancas', 'inventario', 'discursiva', 'tutor', 'caderno-erros', 'jurisprudencia',
]);

function objetoRecuperado(valor: unknown): Record<string, unknown> | null {
  return valor && typeof valor === 'object' && !Array.isArray(valor) ? valor as Record<string, unknown> : null;
}

function textoOpcional(valor: unknown): string | undefined {
  return typeof valor === 'string' ? valor : undefined;
}

function recuperarSimuladoPreset(valor: unknown): SimuladoPreset | null {
  const bruto = objetoRecuperado(valor);
  if (!bruto) return null;
  const preset: SimuladoPreset = {
    banca: textoOpcional(bruto.banca),
    provaOrigem: textoOpcional(bruto.provaOrigem),
    ano: textoOpcional(bruto.ano),
    tituloCustom: textoOpcional(bruto.tituloCustom),
    cadernoCompletoId: textoOpcional(bruto.cadernoCompletoId),
  };
  if (bruto.formato === 'TODOS' || bruto.formato === 'MULTIPLA_ESCOLHA' || bruto.formato === 'CERTO_ERRADO') preset.formato = bruto.formato;
  if (typeof bruto.iniciarAutomaticamente === 'boolean') preset.iniciarAutomaticamente = bruto.iniciarAutomaticamente;
  if (typeof bruto.minutos === 'number') preset.minutos = bruto.minutos;
  if (typeof bruto.penalidade === 'number') preset.penalidade = bruto.penalidade;
  if (Array.isArray(bruto.questoesCustom)) preset.questoesCustom = bruto.questoesCustom as Questao[];
  return Object.values(preset).some((v) => v !== undefined) ? preset : null;
}

function recuperarTeoriaPreset(valor: unknown): TeoriaPreset | null {
  const bruto = objetoRecuperado(valor);
  if (!bruto || typeof bruto.moduloId !== 'string') return null;
  return { moduloId: bruto.moduloId, topicoId: textoOpcional(bruto.topicoId) };
}

function recuperarQuestoesPreset(valor: unknown): QuestoesPreset | null {
  const bruto = objetoRecuperado(valor);
  if (!bruto) return null;
  const preset: QuestoesPreset = {
    concursoId: textoOpcional(bruto.concursoId),
    disciplinaId: textoOpcional(bruto.disciplinaId),
    banca: textoOpcional(bruto.banca),
    questaoId: textoOpcional(bruto.questaoId),
    busca: textoOpcional(bruto.busca),
    topicoNome: textoOpcional(bruto.topicoNome),
    provaId: textoOpcional(bruto.provaId),
  };
  if (bruto.tipo === 'REAL' || bruto.tipo === 'ADAPTADA' || bruto.tipo === 'INEDITA') preset.tipo = bruto.tipo;
  if (Array.isArray(bruto.topicosIds)) preset.topicosIds = bruto.topicosIds.filter((id): id is string => typeof id === 'string');
  return Object.values(preset).some(Boolean) ? preset : null;
}

function recuperarLeiSecaPreset(valor: unknown): LeiSecaPreset | null {
  const bruto = objetoRecuperado(valor);
  if (!bruto) return null;
  const preset: LeiSecaPreset = {
    leiId: textoOpcional(bruto.leiId),
    artigo: textoOpcional(bruto.artigo),
  };
  return preset.leiId ? preset : null;
}

const ESPERA_PROVAS_MS = 6000;

export const AppProvider: React.FC<{ children: React.ReactNode; uid: string }> = ({ children, uid }) => {
  const STORAGE_KEY = chaveAluno(uid, 'dados');
  const RECORTES_STORAGE_KEY = chaveAluno(uid, 'recortes');
  const chaveRecuperacao = chaveAluno(uid, 'recuperacao');
  const estadoNavegacaoRecuperado = useMemo(() => consumirEstadoNavegacaoRecarregado(uid), [uid]);
  const concursoRecuperado = sanitizarConcursoId(estadoNavegacaoRecuperado?.concursoAtivoId);
  const concursoInicial = concursoRecuperado || 'pcma-investigador';
  const abaInicial = estadoNavegacaoRecuperado?.abaAtiva && ABAS_VALIDAS.has(estadoNavegacaoRecuperado.abaAtiva as AppContextType['abaAtiva'])
    ? estadoNavegacaoRecuperado.abaAtiva as AppContextType['abaAtiva']
    : 'dashboard';
  const simuladoPresetInicial = recuperarSimuladoPreset(estadoNavegacaoRecuperado?.simuladoPreset);
  const teoriaPresetInicial = recuperarTeoriaPreset(estadoNavegacaoRecuperado?.teoriaPreset);
  const questoesPresetInicial = recuperarQuestoesPreset(estadoNavegacaoRecuperado?.questoesPreset);
  const leiSecaPresetInicial = recuperarLeiSecaPreset(estadoNavegacaoRecuperado?.leiSecaPreset);
  const questaoFocadaInicial = typeof estadoNavegacaoRecuperado?.questaoFocadaId === 'string' ? estadoNavegacaoRecuperado.questaoFocadaId : null;
  const [concursoAtivoId, setConcursoAtivoId] = useState<ConcursoId>(concursoInicial);
  const [abaAtiva, setAbaAtiva] = useAbaNoHistorico<AppContextType['abaAtiva']>(abaInicial, ABAS_VALIDAS);
  const [tentativas, setTentativas] = useState<TentativaRegistro[]>([]);
  const [itensRevisao, setItensRevisao] = useState<ItemRevisaoEspacada[]>([]);
  const [topicosEstudados, setTopicosEstudados] = useState<Record<string, 'LIDO' | 'PRATICADO' | 'REVISADO' | 'DOMINADO'>>({
  });
  const [questoesFavoritas, setQuestoesFavoritas] = useState<string[]>([]);
  const [notas, setNotas] = useState(NOTAS_VAZIAS);
  const { textos: anotacoesQuestoes, em: anotacoesEm } = notas;

  // Gamificação State
  const [xpTotal, setXpTotal] = useState<number>(80); // XP inicial de boas-vindas
  const [medalhas, setMedalhas] = useState<Medalha[]>(MEDALHAS_PADRAO);
  const [licoesConcluidas, setLicoesConcluidas] = useState<string[]>([]);
  const [historicoXP, setHistoricoXP] = useState<RegistroHistoricoXP[]>([
    {
      id: 'xp-init',
      descricao: 'Boas-vindas ao MetaConcursos: ambientação ao edital',
      pontosXP: 80,
      data: new Date().toISOString(),
      origem: 'LICAO',
    },
  ]);
  const [filaNotificacoesMedalha, setFilaNotificacoesMedalha] = useState<Medalha[]>([]);
  const [idsMedalhasRecemDesbloqueadas, setIdsMedalhasRecemDesbloqueadas] = useState<string[]>([]);
  const [eventosXPRecentes, setEventosXPRecentes] = useState<EventoXPToast[]>([]);
  const [eventoPromocaoNivel, setEventoPromocaoNivel] = useState<EventoPromocaoNivel | null>(null);
  const xpAtualRef = useRef<number>(80);
  const timersXPRef = useRef<Map<string, number>>(new Map());
  const [metasEstudo, setMetasEstudo] = useState<MetasEstudo>(METAS_PADRAO);
  const [onboardingConcluido, setOnboardingConcluido] = useState<boolean>(false);
  const [simuladosRecentes, setSimuladosRecentes] = useState<ResumoSimuladoCompacto[]>([]);
  const [questaoFocadaId, setQuestaoFocadaId] = useState<string | null>(questaoFocadaInicial);
  const [questoesRecortadas, setQuestoesRecortadas] = useState<Questao[]>([]);
  const [simuladoPreset, setSimuladoPreset] = useState<SimuladoPreset | null>(simuladoPresetInicial);

  // Novos estados de autonomia (Vade Mecum, Discursivas, Cronograma, TAF e Backup)
  const [progressoLeiSeca, setProgressoLeiSeca] = useState<ProgressoLeiSeca>(PROGRESSO_LEI_SECA_PADRAO);
  const [historicoDiscursivas, setHistoricoDiscursivas] = useState<RegistroDiscursivaSalva[]>([]);
  const [estadoCronograma, setEstadoCronograma] = useState<EstadoCronograma>(ESTADO_CRONOGRAMA_PADRAO);
  const [estadoTAF, setEstadoTAF] = useState<EstadoTAF>(ESTADO_TAF_PADRAO);
  const [metadadosBackup, setMetadadosBackup] = useState<MetadadosBackup>(METADADOS_BACKUP_PADRAO);
  const [editalVerticalizado, setEditalVerticalizado] = useState<MapaEditalVerticalizado>({});
  const [teoriaPreset, setTeoriaPreset] = useState<TeoriaPreset | null>(teoriaPresetInicial);
  const [questoesPreset, setQuestoesPreset] = useState<QuestoesPreset | null>(questoesPresetInicial);
  const [casoDiscursivoId, setCasoDiscursivoId] = useState<string | null>(null);
  const [leiSecaPreset, setLeiSecaPreset] = useState<LeiSecaPreset | null>(leiSecaPresetInicial);
  const [questoesBase, setQuestoesBase] = useState<Questao[]>([]);
  const [bancoQuestoesCarregando, setBancoQuestoesCarregando] = useState(true);
  const [provasReais, setProvasReais] = useState<BancoProvasReais | null>(null);
  const [questoesRepetidas, setQuestoesRepetidas] = useState<Map<string, string>>(() => new Map());
  const [erroProvasReais, setErroProvasReais] = useState(false);
  const [erroPersistencia, setErroPersistencia] = useState<string | null>(null);
  const [hidratado, setHidratado] = useState(false);
  const [versao, setVersao] = useState({ geracao: '', geracaoBase: '', substituirResumo: false });
  const confirmarResumo = React.useCallback((id: string) => {
    setVersao(v => v.geracao === id && v.substituirResumo ? { ...v, substituirResumo: false } : v);
  }, []);
  const novaVersao = () => {
    const geracao = crypto.randomUUID();
    setVersao(v => ({ geracao, geracaoBase: v.substituirResumo ? v.geracaoBase : v.geracao, substituirResumo: true }));
  };

  useEffect(() => {
    registrarEstadoNavegacao({
      uid,
      abaAtiva,
      concursoAtivoId,
      simuladoPreset,
      teoriaPreset,
      questoesPreset,
      leiSecaPreset,
      questaoFocadaId,
    });
  }, [abaAtiva, concursoAtivoId, simuladoPreset, teoriaPreset, questoesPreset, leiSecaPreset, questaoFocadaId]);

  const carregarOficiais = React.useCallback(async () => {
    setErroProvasReais(false);
    try {
      return await carregarProvasReais();
    } catch (erro) {
      console.error('Erro ao carregar as provas oficiais:', erro);
      setErroProvasReais(true);
      return null;
    }
  }, []);
  const recarregarProvasReais = React.useCallback(() => {
    void carregarOficiais().then((provas) => provas && setProvasReais(provas));
  }, [carregarOficiais]);

  useEffect(() => {
    let ativo = true;
    const oficiais = carregarOficiais();
    void (async () => {
      let treino: Questao[] = [];
      let repetidas = new Map<string, string>();
      try {
        const banco = await import('../data/questoes');
        treino = banco.QUESTOES_DATA;
        repetidas = banco.QUESTOES_REPETIDAS;
      } catch (erro) {
        console.error('Erro ao carregar banco local de questões:', erro);
      }
      // As duas fontes entram juntas para a lista não mudar durante o estudo.
      // Em conexão lenta, o treino abre antes e as provas entram quando chegarem.
      const provas = await Promise.race([
        oficiais,
        new Promise<null>((resolve) => window.setTimeout(() => resolve(null), ESPERA_PROVAS_MS)),
      ]);
      if (!ativo) return;
      setQuestoesBase(treino);
      setQuestoesRepetidas(repetidas);
      if (provas) setProvasReais(provas);
      setBancoQuestoesCarregando(false);
      if (!provas) {
        const atrasadas = await oficiais;
        if (ativo && atrasadas) setProvasReais(atrasadas);
      }
    })();
    return () => {
      ativo = false;
    };
  }, [carregarOficiais]);

  // Com espera: escrever uma discursiva não pode redesenhar o app inteiro a cada tecla.
  const [areas, setAreas] = useState(() => lerAreasSincronizadas(uid));
  useEffect(() => {
    let timer: number | undefined;
    const parar = ouvirAreas(() => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => setAreas(lerAreasSincronizadas(uid)), 1500);
    });
    return () => {
      window.clearTimeout(timer);
      parar();
    };
  }, [uid]);
  const fontesExtras = useMemo<FontesExtras>(() => ({
    progressoLeiSeca, historicoDiscursivas, estadoCronograma, estadoTAF, editalVerticalizado, questoesRecortadas, areas,
  }), [progressoLeiSeca, historicoDiscursivas, estadoCronograma, estadoTAF, editalVerticalizado, questoesRecortadas, areas]);
  const fontesAtuais = useRef(fontesExtras);
  useEffect(() => { fontesAtuais.current = fontesExtras; }, [fontesExtras]);
  /** `null`: aparelho que nunca anotou horas, com dados de antes da nuvem. */
  const carimbos = useRef<Carimbos | null>(null);
  const extrasNaNuvem = useRef(false);
  const aberturaPendente = useRef(true);

  const lerExtrasAtuais = React.useCallback(() => {
    const valores = extrairExtras({ ...fontesAtuais.current, areas: lerAreasSincronizadas(uid) });
    const momento = carimbos.current === null ? 'primeiraVez' : aberturaPendente.current ? 'abertura' : undefined;
    aberturaPendente.current = false;
    carimbos.current = carimbar(carimbos.current ?? {}, valores, new Date().toISOString(), momento);
    return { valores, carimbos: carimbos.current };
  }, [uid]);
  const extrasParaNuvem = React.useCallback(() => {
    const { valores, carimbos: horas } = lerExtrasAtuais();
    return montarExtras(horas, valores);
  }, [lerExtrasAtuais]);
  const confirmarExtras = React.useCallback(() => { extrasNaNuvem.current = true; }, []);

  const usarFontes = React.useCallback((f: FontesExtras) => {
    fontesAtuais.current = f;
    setProgressoLeiSeca((atual) => ({ ...f.progressoLeiSeca, artigosLidos: atual.artigosLidos }));
    setHistoricoDiscursivas(f.historicoDiscursivas);
    setEstadoCronograma(f.estadoCronograma);
    setEstadoTAF(f.estadoTAF);
    setEditalVerticalizado(f.editalVerticalizado);
    setQuestoesRecortadas(f.questoesRecortadas);
    gravarAreasSincronizadas(uid, f.areas);
  }, [uid]);
  const receberExtras = React.useCallback((remotos: ExtrasRemotos) => {
    const locais = lerExtrasAtuais();
    const plano = planejarRecebimento(locais.carimbos, locais.valores, remotos, new Date().toISOString());
    carimbos.current = plano.carimbos;
    if (!Object.keys(plano.mudancas).length) return;
    usarFontes(aplicarExtras({ ...fontesAtuais.current, areas: lerAreasSincronizadas(uid) }, plano.mudancas));
  }, [uid, lerExtrasAtuais, usarFontes]);
  /** Outro aparelho reiniciou ou restaurou: o que vale vem da nuvem. O que nunca subiu daqui fica. */
  const esquecerExtras = React.useCallback(() => {
    if (!extrasNaNuvem.current) return;
    extrasNaNuvem.current = false;
    carimbos.current = {};
    usarFontes(FONTES_VAZIAS);
  }, [usarFontes]);

  const leituraFalhou = React.useRef(false);
  const alunoNovo = React.useRef(false);
  const backupAtual = React.useRef<() => string | null>(() => null);
  const hidratarProgresso = React.useCallback((remoto: ProgressoCompacto) => {
    if (versao.substituirResumo) return;
    if (remoto.geracao !== versao.geracao) {
      const copia = backupAtual.current();
      if (copia) {
        try {
          localStorage.setItem(chaveRecuperacao, copia);
        } catch {
          // Ignora falha de cota no backup automático antes de sincronizar
        }
      }
      limparHistorico(true);
      // As anotações voltam da nuvem; se ficassem, o reinício feito em outro aparelho seria desfeito.
      setNotas(NOTAS_VAZIAS);
      esquecerExtras();
      setVersao({ geracao: remoto.geracao, geracaoBase: remoto.geracao, substituirResumo: false });
      xpAtualRef.current = remoto.xpTotal;
      setXpTotal(remoto.xpTotal);
      setTopicosEstudados(remoto.topicosEstudados);
      setQuestoesFavoritas(remoto.questoesFavoritas);
      setProgressoLeiSeca(atual => ({ ...atual, artigosLidos: remoto.artigosLidos }));
      if (remoto.onboardingConcluido) setOnboardingConcluido(true);
      if (remoto.metaSemanalQuestoes) {
        const metaSemanal = remoto.metaSemanalQuestoes;
        setMetasEstudo(atual => sanitizarMetas({
          ...atual, metaQuestoesDiaria: metaDiariaDaSemanal(metaSemanal), metaQuestoesSemanal: metaSemanal,
        }));
      }
      if (remoto.licoesConcluidas.length > 0) {
        setLicoesConcluidas(remoto.licoesConcluidas.slice(0, LIMITE_LICOES_SYNC));
      }
      if (remoto.simuladosRecentes.length > 0) {
        setSimuladosRecentes(remoto.simuladosRecentes);
      }
      if (remoto.concursoAtivoId) setConcursoAtivoId(remoto.concursoAtivoId);
      return;
    }
    setXpTotal((atual) => {
      const proximo = Math.max(atual, remoto.xpTotal);
      xpAtualRef.current = proximo;
      return proximo;
    });
    setTopicosEstudados(atual => unirTopicos(remoto.topicosEstudados, atual));
    setQuestoesFavoritas(atual => [...new Set([...atual, ...remoto.questoesFavoritas])]);
    setProgressoLeiSeca(atual => ({
      ...atual, artigosLidos: [...new Set([...atual.artigosLidos, ...remoto.artigosLidos])],
    }));
    if (remoto.onboardingConcluido) setOnboardingConcluido(true);
    if (remoto.licoesConcluidas.length > 0) {
      setLicoesConcluidas(atual => [...new Set([...atual, ...remoto.licoesConcluidas])].slice(0, LIMITE_LICOES_SYNC));
    }
    if (remoto.simuladosRecentes.length > 0) {
      setSimuladosRecentes(atual => {
        const mapa = new Map<string, ResumoSimuladoCompacto>();
        for (const s of [...remoto.simuladosRecentes, ...atual]) {
          if (!mapa.has(s.id)) mapa.set(s.id, s);
        }
        return Array.from(mapa.values())
          .sort((a, b) => b.dataIso.localeCompare(a.dataIso))
          .slice(0, LIMITE_SIMULADOS_RECENTES_SYNC);
      });
    }
    if (remoto.metaSemanalQuestoes && alunoNovo.current) {
      const metaSemanal = remoto.metaSemanalQuestoes;
      setMetasEstudo(atual => sanitizarMetas({
        ...atual, metaQuestoesDiaria: metaDiariaDaSemanal(metaSemanal), metaQuestoesSemanal: metaSemanal,
      }));
    }
    const carreira = remoto.concursoAtivoId;
    if (alunoNovo.current && carreira && !concursoRecuperado) {
      setConcursoAtivoId(atual => atual === concursoInicial ? carreira : atual);
    }
  }, [concursoInicial, concursoRecuperado, versao, esquecerExtras]);

  const receberEstudo = React.useCallback((remoto: Omit<Estudo, 'flashcards'>) => {
    setTentativas((atual) => unirTentativas(atual, remoto.tentativas));
    setItensRevisao((atual) => {
      const unidos = unirRevisoes(atual, remoto.itensRevisao);
      return unidos === atual ? atual : vinculos.revisoes(unidos);
    });
    setNotas((atual) => {
      const antes = juntarNotas(atual.textos, atual.em);
      const unidas = unirNotas(antes, remoto.notas);
      return unidas === antes ? atual : separarNotas(unidas);
    });
    setHistoricoXP((atual) => unirHistoricoXP(atual, remoto.historicoXP));
    setMedalhas((atual) => unirMedalhas(atual, remoto.medalhas));
    receberExtras(remoto.extras);
  }, [receberExtras]);

  // Carregar dados salvos do localStorage
  useEffect(() => {
    try {
      const salvo = localStorage.getItem(STORAGE_KEY);
      alunoNovo.current = !salvo;
      if (salvo) {
        const dados = JSON.parse(salvo);
        if (typeof dados.geracao === 'string' && dados.geracao.length <= 64) {
          setVersao({
            geracao: dados.geracao,
            geracaoBase: typeof dados.geracaoBase === 'string' ? dados.geracaoBase : '',
            substituirResumo: !!dados.geracao && dados.substituirResumo === true,
          });
        }
        const concursoSalvo = sanitizarConcursoId(dados.concursoAtivoId);
        if (concursoSalvo && !concursoRecuperado) setConcursoAtivoId(concursoSalvo);
        if (Array.isArray(dados.tentativas)) setTentativas(sanitizarTentativasImportadas(dados.tentativas));
        const itensRevisaoCarregados = Array.isArray(dados.itensRevisao)
          ? vinculos.revisoes(sanitizarItensRevisaoImportados(dados.itensRevisao))
          : [];
        if (Array.isArray(dados.itensRevisao)) setItensRevisao(itensRevisaoCarregados);
        if (dados.topicosEstudados) {
          const statusValidos = new Set(['LIDO', 'PRATICADO', 'REVISADO', 'DOMINADO']);
          setTopicosEstudados(
            sanitizarMapaSeguro(
              dados.topicosEstudados,
              (v): v is 'LIDO' | 'PRATICADO' | 'REVISADO' | 'DOMINADO' =>
                typeof v === 'string' && statusValidos.has(v)
            )
          );
        }
        if (Array.isArray(dados.questoesFavoritas)) setQuestoesFavoritas(vinculos.favoritas(sanitizarListaIdsImportada(dados.questoesFavoritas)));
        if (dados.anotacoesQuestoes && typeof dados.anotacoesQuestoes === 'object') {
          const texto = (v: unknown): v is string => typeof v === 'string';
          setNotas({
            textos: sanitizarMapaSeguro(dados.anotacoesQuestoes, texto),
            em: sanitizarMapaSeguro(dados.anotacoesEm, texto),
          });
        }
        if (typeof dados.xpTotal === 'number' && Number.isFinite(dados.xpTotal) && dados.xpTotal >= 0) {
          const xpValido = Math.round(dados.xpTotal);
          xpAtualRef.current = xpValido;
          setXpTotal(xpValido);
        }
        if (Array.isArray(dados.medalhas)) {
          const medalhasCarregadas = sanitizarMedalhasImportadas(dados.medalhas, MEDALHAS_PADRAO);
          setMedalhas(normalizarProgressoMemoriaAco(medalhasCarregadas, itensRevisaoCarregados));
        }
        if (Array.isArray(dados.licoesConcluidas)) setLicoesConcluidas(sanitizarListaIdsImportada(dados.licoesConcluidas));
        if (Array.isArray(dados.historicoXP)) setHistoricoXP(sanitizarHistoricoXPImportado(dados.historicoXP));
        if (dados.metasEstudo) setMetasEstudo(sanitizarMetas(dados.metasEstudo));
        if (dados.onboardingConcluido === true) setOnboardingConcluido(true);
        if (Array.isArray(dados.simuladosRecentes)) {
          setSimuladosRecentes(sanitizarSimuladosRecentes(dados.simuladosRecentes));
        }
        if (dados.progressoLeiSeca && typeof dados.progressoLeiSeca === 'object') {
          const acertosLacunasRaw = Number(dados.progressoLeiSeca.acertosLacunasTotal);
          setProgressoLeiSeca({
            artigosLidos: Array.isArray(dados.progressoLeiSeca.artigosLidos)
              ? sanitizarListaIdsImportada(dados.progressoLeiSeca.artigosLidos)
              : [],
            artigosFavoritos: Array.isArray(dados.progressoLeiSeca.artigosFavoritos)
              ? sanitizarListaIdsImportada(dados.progressoLeiSeca.artigosFavoritos)
              : [],
            notasArtigos: sanitizarMapaSeguro(
              dados.progressoLeiSeca.notasArtigos,
              (v): v is string => typeof v === 'string'
            ),
            acertosLacunasTotal:
              Number.isFinite(acertosLacunasRaw) && acertosLacunasRaw > 0
                ? Math.floor(acertosLacunasRaw)
                : 0,
          });
        }
        if (Array.isArray(dados.historicoDiscursivas)) {
          setHistoricoDiscursivas(sanitizarHistoricoDiscursivasImportado(dados.historicoDiscursivas));
        }
        if (dados.estadoCronograma && typeof dados.estadoCronograma === 'object') {
          setEstadoCronograma(sanitizarEstadoCronogramaImportado(dados.estadoCronograma, CONFIG_CRONOGRAMA_PADRAO));
        }
        if (dados.estadoTAF && typeof dados.estadoTAF === 'object') {
          setEstadoTAF(sanitizarEstadoTAFImportado(dados.estadoTAF));
        }
        if (dados.metadadosBackup && typeof dados.metadadosBackup === 'object') {
          setMetadadosBackup({
            ultimoBackupIso:
              typeof dados.metadadosBackup.ultimoBackupIso === 'string'
                ? dados.metadadosBackup.ultimoBackupIso
                : null,
            alteracoesDesdeBackup: Number(dados.metadadosBackup.alteracoesDesdeBackup) || 0,
          });
        }
        carimbos.current = lerCarimbos(dados.extrasEm);
        extrasNaNuvem.current = dados.extrasNaNuvem === true;
        if (dados.editalVerticalizado && typeof dados.editalVerticalizado === 'object') {
          setEditalVerticalizado(sanitizarEditalVerticalizadoImportado(dados.editalVerticalizado));
        }
      }
      const recortesSalvos = localStorage.getItem(RECORTES_STORAGE_KEY);
      if (recortesSalvos) {
        const parsedRecortes = JSON.parse(recortesSalvos);
        if (Array.isArray(parsedRecortes)) {
          setQuestoesRecortadas(sanitizarQuestoesRecortadasImportadas(parsedRecortes));
        }
      }
    } catch (e) {
      leituraFalhou.current = true;
      setErroPersistencia('Não foi possível ler os dados desta conta. Gravação pausada para preservar o histórico.');
    } finally {
      setHidratado(true);
    }
  }, []);

  useEffect(() => {
    if (!hidratado || leituraFalhou.current) return;
    try {
      localStorage.setItem(RECORTES_STORAGE_KEY, JSON.stringify(questoesRecortadas));
    } catch (e) {
      console.warn('Erro ao salvar recortes no localStorage:', e);
    }
  }, [questoesRecortadas, hidratado]);

  // Depois dos efeitos acima, que já copiaram para `fontesAtuais` o que foi lido do aparelho.
  useEffect(() => {
    if (hidratado) lerExtrasAtuais();
  }, [hidratado, lerExtrasAtuais]);

  const pendente = React.useRef<(() => void) | null>(null);
  useEffect(() => {
    const gravar = () => pendente.current?.();
    window.addEventListener('pagehide', gravar);
    return () => {
      window.removeEventListener('pagehide', gravar);
      gravar();
    };
  }, []);

  useEffect(() => {
    if (!hidratado || leituraFalhou.current) return;
    const salvar = () => {
      if (pendente.current !== salvar) return;
      pendente.current = null;
      try {
        const dados = {
          ...versao,
          concursoAtivoId,
          tentativas,
          itensRevisao,
          topicosEstudados,
          questoesFavoritas,
          anotacoesQuestoes,
          anotacoesEm,
          xpTotal,
          medalhas,
          licoesConcluidas,
          historicoXP,
          metasEstudo,
          onboardingConcluido,
          simuladosRecentes,
          progressoLeiSeca,
          historicoDiscursivas,
          estadoCronograma,
          estadoTAF,
          metadadosBackup,
          editalVerticalizado,
          extrasEm: lerExtrasAtuais().carimbos,
          extrasNaNuvem: extrasNaNuvem.current,
        };
        localStorage.setItem(STORAGE_KEY, JSON.stringify(dados));
        setErroPersistencia(null);
      } catch (e) {
        console.warn('Erro ao salvar no localStorage:', e);
        setErroPersistencia(
          'Não foi possível salvar o progresso local. Exporte um backup JSON antes de fechar o navegador.'
        );
      }
    };
    pendente.current = salvar;
    const timeout = window.setTimeout(salvar, versao.substituirResumo ? 0 : 500);
    return () => window.clearTimeout(timeout);
  }, [
    hidratado,
    versao,
    concursoAtivoId,
    tentativas,
    itensRevisao,
    topicosEstudados,
    questoesFavoritas,
    notas,
    xpTotal,
    medalhas,
    licoesConcluidas,
    historicoXP,
    metasEstudo,
    onboardingConcluido,
    simuladosRecentes,
    progressoLeiSeca,
    historicoDiscursivas,
    estadoCronograma,
    estadoTAF,
    metadadosBackup,
    editalVerticalizado,
    questoesRecortadas,
    areas,
  ]);

  const concursoAtivo = CONCURSOS_DATA.find((c) => c.id === concursoAtivoId) || CONCURSOS_DATA[0];
  const todasQuestoes = useMemo(
    () =>
      mesclarQuestoesComRecortes(
        ordenarPorRelevancia([...(provasReais?.questoes ?? []), ...questoesBase], concursoAtivo),
        questoesRecortadas
      ),
    [questoesBase, provasReais, questoesRecortadas, concursoAtivo]
  );
  // Respostas antigas podem apontar para uma cópia: a mesma questão em outra prova
  // ou uma variação de treino que saiu do banco por ser repetida.
  const { mapaQuestoes, semRepetidas } = useMemo(() => {
    const mapaQuestoes = new Map(todasQuestoes.map((q) => [q.id, q]));
    const apelidos = new Map<string, string>();
    for (const origem of [provasReais?.apelidos, questoesRepetidas]) {
      origem?.forEach((atual, antigo) => {
        const q = mapaQuestoes.get(atual);
        if (!q || mapaQuestoes.has(antigo)) return;
        mapaQuestoes.set(antigo, q);
        apelidos.set(antigo, atual);
      });
    }
    return { mapaQuestoes, semRepetidas: historicoSemRepetidas(apelidos, mapaQuestoes) };
  }, [todasQuestoes, provasReais, questoesRepetidas]);

  useEffect(() => {
    if (!hidratado) return;
    setTentativas(semRepetidas.tentativas);
    setItensRevisao(semRepetidas.revisoes);
    setQuestoesFavoritas(semRepetidas.favoritas);
    setNotas((atual) => {
      const textos = semRepetidas.anotacoes(atual.textos);
      return textos === atual.textos ? atual : { ...atual, textos };
    });
  }, [hidratado, semRepetidas, tentativas, itensRevisao, questoesFavoritas, anotacoesQuestoes]);

  const adicionarQuestoesRecortadas = (novas: Questao[]) => {
    if (!novas.length) return;
    setQuestoesRecortadas((prev) => mesclarQuestoesComRecortes(prev, novas));
  };

  const removerQuestaoRecortada = (id: string) => {
    setQuestoesRecortadas((prev) => prev.filter((q) => q.id !== id));
  };

  const abrirSimuladoComPreset = (preset: SimuladoPreset) => {
    setSimuladoPreset(preset);
    setAbaAtiva('simulado');
  };

  const abrirTeoriaTopico = (moduloId: string, topicoId?: string) => {
    setTeoriaPreset({ moduloId, topicoId });
    setAbaAtiva('teoria');
  };

  const abrirQuestoesComFiltro = (preset: QuestoesPreset) => {
    setQuestoesPreset(preset);
    setAbaAtiva('questoes');
  };

  const abrirDiscursiva = (casoId?: string) => {
    setCasoDiscursivoId(casoId ?? null);
    setAbaAtiva('discursiva');
  };

  const abrirLeiSecaComFiltro = (preset: LeiSecaPreset) => {
    setLeiSecaPreset(preset);
    setAbaAtiva('lei-seca');
  };

  useEffect(() => {
    xpAtualRef.current = xpTotal;
  }, [xpTotal]);

  useEffect(() => {
    const timers = timersXPRef.current;
    return () => {
      timers.forEach((timerId) => window.clearTimeout(timerId));
      timers.clear();
    };
  }, []);

  const dispensarEventoXP = useCallback((id: string) => {
    const timer = timersXPRef.current.get(id);
    if (timer !== undefined) {
      window.clearTimeout(timer);
      timersXPRef.current.delete(id);
    }
    setEventosXPRecentes((prev) => prev.filter((ev) => ev.id !== id));
  }, []);

  const emitirEventoXP = useCallback(
    (pontosXP: number, descricao: string, origem: RegistroHistoricoXP['origem'], xpAntes: number, xpDepois: number) => {
      if (pontosXP > 0) {
        const id = `evt-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`;
        setEventosXPRecentes((prev) => [...prev.slice(-3), { id, pontosXP, descricao, origem }]);
        const timer = window.setTimeout(() => {
          timersXPRef.current.delete(id);
          setEventosXPRecentes((prev) => prev.filter((ev) => ev.id !== id));
        }, 2900);
        timersXPRef.current.set(id, timer);
      }
      const nivelAntes = calcularNivelUsuario(xpAntes);
      const nivelDepois = calcularNivelUsuario(xpDepois);
      if (nivelDepois.nivel > nivelAntes.nivel) {
        setEventoPromocaoNivel({ nivelAnterior: nivelAntes, nivelNovo: nivelDepois });
      }
    },
    []
  );

  const enfileirarMedalhasDesbloqueadas = useCallback((novas: Medalha[]) => {
    if (!novas.length) return;
    setFilaNotificacoesMedalha((prev) => {
      const existentes = new Set(prev.map((m) => m.id));
      const inéditas = novas.filter((m) => !existentes.has(m.id));
      return inéditas.length ? [...prev, ...inéditas] : prev;
    });
    setIdsMedalhasRecemDesbloqueadas((prev) => [...new Set([...prev, ...novas.map((m) => m.id)])]);
  }, []);

  const nivelUsuario = calcularNivelUsuario(xpTotal);

  const adicionarXP = useCallback(
    (pontos: number, descricao: string, origem: RegistroHistoricoXP['origem']) => {
      if (!Number.isFinite(pontos) || pontos <= 0) return;
      const pts = Math.round(pontos);
      const xpAntes = xpAtualRef.current;
      const xpDepois = xpAntes + pts;
      xpAtualRef.current = xpDepois;
      setXpTotal((prev) => prev + pts);
      const novoRegistro: RegistroHistoricoXP = {
        id: `xp-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
        descricao,
        pontosXP: pts,
        data: new Date().toISOString(),
        origem,
      };
      setHistoricoXP((prev) => [novoRegistro, ...prev]);
      emitirEventoXP(pts, descricao, origem, xpAntes, xpDepois);
    },
    [emitirEventoXP]
  );

  const notificacaoMedalhaRecente = filaNotificacoesMedalha[0] ?? null;
  const totalNotificacoesMedalhaNaFila = filaNotificacoesMedalha.length;

  const fecharNotificacaoMedalha = useCallback(() => {
    setFilaNotificacoesMedalha((prev) => prev.slice(1));
  }, []);

  const marcarMedalhasVistas = useCallback(() => {
    setIdsMedalhasRecemDesbloqueadas([]);
  }, []);

  const fecharPromocaoNivel = useCallback(() => {
    setEventoPromocaoNivel(null);
  }, []);

  // Desmarcar e marcar de novo não rende XP outra vez.
  const creditarUmaVez = (pontos: number, descricao: string) => {
    if (!historicoXP.some((h) => h.descricao === descricao)) adicionarXP(pontos, descricao, 'LICAO');
  };

  const registrarEstudoDeHoje = (id: string) => {
    const data = obterDataChaveLocal();
    setEstadoCronograma((prev) => ({
      ...prev,
      estudadosHoje: {
        data,
        ids: [...new Set([...(prev.estudadosHoje?.data === data ? prev.estudadosHoje?.ids ?? [] : []), id])],
      },
    }));
  };

  const alternarAulaLida = (aulaId: string, titulo: string) => {
    const lidas = topicosDaAula(aulaId).map(idAulaLida).filter((id) => Object.hasOwn(topicosEstudados, id));
    if (lidas.length) {
      setTopicosEstudados((prev) => Object.fromEntries(Object.entries(prev).filter(([id]) => !lidas.includes(id))));
      return;
    }
    setTopicosEstudados((prev) => ({ ...prev, [idAulaLida(aulaId)]: 'LIDO' }));
    registrarEstudoDeHoje(idAulaLida(aulaId));
    creditarUmaVez(40, `Aula concluída: ${titulo}`);
  };

  const calcularIndiceProntidaoReal = (
    tentativasBase: TentativaRegistro[],
    historicoBase: RegistroHistoricoXP[],
    topicosBase: Record<string, 'LIDO' | 'PRATICADO' | 'REVISADO' | 'DOMINADO'>
  ) => {
    const idsTopicosEdital = concursoAtivo.disciplinas.flatMap((d) =>
      d.topicos.map((t) => t.id)
    );
    const {
      totalTopicosEdital,
      topicosLidos,
      topicosPraticados,
      topicosRevisados,
      topicosDominados,
    } = contarTopicosCumulativosEdital(
      idsTopicosEdital,
      progressoDoEdital(concursoAtivo, editalVerticalizado, topicosBase, progressoLeiSeca.artigosLidos).niveis
    );

    const metricasReais = calcularMetricasReaisProntidao({
      tentativas: tentativasBase,
      todasQuestoes,
      historicoXP: historicoBase,
    });

    const prontidao = calcularProntidaoPreparacao({
      totalTopicosEdital,
      topicosLidos,
      topicosPraticados,
      topicosRevisados,
      topicosDominados,
      questoesTotaisResolvidas: tentativasBase.length,
      questoesAcertadas: tentativasBase.filter((t) => t.acertou).length,
      questoesDificeisResolvidas: metricasReais.questoesDificeisResolvidas,
      questoesDificeisAcertadas: metricasReais.questoesDificeisAcertadas,
      simuladosCompletados: metricasReais.simuladosCompletados,
    });

    return {
      prontidaoPercentual: prontidao.indiceGeralProntidao,
      simuladosAprovados: metricasReais.simuladosAprovados,
    };
  };

  const alternarFavorito = (questaoId: string) => {
    setQuestoesFavoritas((prev) =>
      prev.includes(questaoId) ? prev.filter((id) => id !== questaoId) : [...prev, questaoId]
    );
  };

  const salvarAnotacaoQuestao = (questaoId: string, anotacao: string) => {
    const agora = new Date().toISOString();
    setNotas((prev) => {
      const textos = { ...prev.textos, [questaoId]: anotacao };
      if (anotacao === '') delete textos[questaoId];
      // A hora fica mesmo sem texto: é ela que apaga a anotação nos outros aparelhos.
      return { textos, em: { ...prev.em, [questaoId]: agora } };
    });
  };

  const concluirLicao = (licaoId: string, tituloLicao: string) => {
    if (licoesConcluidas.includes(licaoId)) return;

    const novasLicoes = [...licoesConcluidas, licaoId];
    setLicoesConcluidas(novasLicoes);
    const novosRegistrosLicao: RegistroHistoricoXP[] = [];
    const agoraIsoLicao = new Date().toISOString();
    const xpAntesLicao = xpAtualRef.current;

    const licaoReg: RegistroHistoricoXP = {
      id: `xp-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
      descricao: `Conclusão da Lição: ${tituloLicao}`,
      pontosXP: 75,
      data: agoraIsoLicao,
      origem: 'LICAO',
    };
    novosRegistrosLicao.push(licaoReg);

    // Bônus se atingiu a meta diária de lições hoje
    const hojeStr = obterDataChaveLocal();
    const licoesHojeAntes = historicoXP.filter(h => ehLicaoConcluida(h) && extrairDataLocalDeString(h.data) === hojeStr).length;
    if (licoesHojeAntes + 1 === metasEstudo.metaLicoesDiaria) {
      novosRegistrosLicao.push({
        id: `xp-${Date.now()}-meta-${Math.random().toString(36).substring(2, 6)}`,
        descricao: `Meta Diária Concluída: ${metasEstudo.metaLicoesDiaria} lições estudadas hoje!`,
        pontosXP: 50,
        data: agoraIsoLicao,
        origem: 'LICAO',
      });
    }

    const xpLicaoGanho = novosRegistrosLicao.reduce((acc, r) => acc + r.pontosXP, 0);
    const historicoComLicao = [...novosRegistrosLicao].reverse().concat(historicoXP);

    const { prontidaoPercentual, simuladosAprovados } = calcularIndiceProntidaoReal(
      tentativas,
      historicoComLicao,
      topicosEstudados
    );

    // Verifica se desbloqueia medalha
    const check = verificarMedalhas({
      tentativas,
      licoesConcluidas: novasLicoes,
      simuladosAprovados,
      revisoesRealizadas: contarAvaliacoesRevisaoRealizadas(itensRevisao),
      prontidaoPercentual,
      medalhasAtuais: medalhas,
    });

    const xpTotalGanho = xpLicaoGanho + check.xpGanhoTotal;
    const xpDepoisLicao = xpAntesLicao + xpTotalGanho;
    xpAtualRef.current = xpDepoisLicao;
    setXpTotal((prev) => prev + xpTotalGanho);
    setHistoricoXP(
      check.novasMedalhasDesbloqueadas.length
        ? [...check.historicoNovos, ...historicoComLicao]
        : historicoComLicao
    );
    emitirEventoXP(xpLicaoGanho, `Conclusão da Lição: ${tituloLicao}`, 'LICAO', xpAntesLicao, xpDepoisLicao);

    if (check.novasMedalhasDesbloqueadas.length > 0) {
      setMedalhas(check.medalhasAtualizadas);
      enfileirarMedalhasDesbloqueadas(check.novasMedalhasDesbloqueadas);
    }
  };

  const processarTentativasLote = (
    entradas: EntradaTentativaLote[],
    simulado?: DadosSimuladoContexto
  ) => {
    if (!entradas.length && !simulado) return null;

    const agoraIso = new Date().toISOString();
    const hojeStrQuestoes = extrairDataLocalDeString(agoraIso);
    const pendentes = new Set(itensRevisao.filter(i => i.proximaRevisaoData <= hojeStrQuestoes).map(i => i.questaoId));
    const criadas: TentativaRegistro[] = entradas.map((entrada, index) => {
      const acertou =
        entrada.questao.gabaritoOficial.toUpperCase() === entrada.respostaUsuario.toUpperCase();
      const tipoErroEfetivo =
        entrada.tipoErro || (entrada.confianca === 'BAIXA' ? 'CHUTE' : undefined);
      return {
        id: `tentativa-${Date.now()}-${index}-${Math.random().toString(36).substring(2, 7)}`,
        questaoId: entrada.questao.id,
        respostaUsuario: entrada.respostaUsuario,
        acertou,
        tempoSegundos: entrada.tempoSegundos,
        confianca: entrada.confianca,
        tipoErro: acertou
          ? tipoErroEfetivo === 'CHUTE'
            ? 'CHUTE'
            : undefined
          : tipoErroEfetivo || 'FALTA_CONHECIMENTO',
        dataTentativa: agoraIso,
      };
    });

    const tentativasConsolidadas = [...criadas].reverse().concat(tentativas);
    const registrosXPCriados: RegistroHistoricoXP[] = [];
    const adicionarRegistroLocal = (
      pontos: number,
      descricao: string,
      origem: RegistroHistoricoXP['origem']
    ) => {
      registrosXPCriados.push({
        id: `xp-${Date.now()}-${registrosXPCriados.length}-${Math.random().toString(36).substring(2, 6)}`,
        descricao,
        pontosXP: pontos,
        data: agoraIso,
        origem,
      });
    };

    entradas.forEach((entrada, index) => {
      const tentativa = criadas[index];
      let pontosXP = 5;
      if (tentativa.acertou) {
        pontosXP = entrada.confianca === 'ALTA' ? 30 : entrada.confianca === 'MEDIA' ? 20 : 15;
      }
      adicionarRegistroLocal(
        pontosXP,
        tentativa.acertou
          ? `Acerto em Questão ${entrada.questao.tipo} (${entrada.questao.banca})`
          : `Resolução de Questão (${entrada.questao.banca})`,
        pendentes.delete(entrada.questao.id) ? 'SM2' : 'QUESTAO'
      );
    });

    const questoesHojeAntes = tentativas.filter((t) => extrairDataLocalDeString(t.dataTentativa) === hojeStrQuestoes).length;
    const questoesHojeDepois = questoesHojeAntes + criadas.length;
    if (
      criadas.length > 0 &&
      questoesHojeAntes < metasEstudo.metaQuestoesDiaria &&
      questoesHojeDepois >= metasEstudo.metaQuestoesDiaria
    ) {
      adicionarRegistroLocal(
        50,
        `🎯 Meta Diária Concluída: ${metasEstudo.metaQuestoesDiaria} questões resolvidas hoje!`,
        'QUESTAO'
      );
    }

    if (simulado) {
      adicionarRegistroLocal(
        simulado.aprovado ? 150 : 80,
        `Simulado Concluído (${simulado.titulo}) - ${simulado.aprovado ? 'Aprovado' : 'Treino'} · Nota Líquida: ${simulado.pontosLiquidos}`,
        'SIMULADO'
      );
    }

    const historicoAntesMedalhas = [...registrosXPCriados].reverse().concat(historicoXP);

    // O nível do tema sai do conjunto de respostas dadas nas questões da mesma aula.
    const temaDe = (topicoId: string) => aulaDoTopico(topicoId)?.topicoId ?? topicoId;
    const topicoDaQuestao = new Map(todasQuestoes.map((q) => [q.id, q.topicoId]));
    entradas.forEach(({ questao }) => topicoDaQuestao.set(questao.id, questao.topicoId));
    const temas = new Set(entradas.map(({ questao }) => temaDe(questao.topicoId)));
    const respostas = new Map<string, boolean[]>();
    for (const { questaoId, acertou } of tentativasConsolidadas) {
      const topico = topicoDaQuestao.get(questaoId);
      const tema = topico && temaDe(topico);
      if (tema && temas.has(tema)) respostas.set(tema, [acertou, ...(respostas.get(tema) ?? [])]);
    }
    const topicosAtualizados = { ...topicosEstudados };
    entradas.forEach(({ questao }) => {
      const nivel = nivelPorDesempenho(respostas.get(temaDe(questao.topicoId)) ?? []);
      if (nivel && topicosAtualizados[questao.topicoId] !== 'DOMINADO') topicosAtualizados[questao.topicoId] = nivel;
    });

    const mapaRevisao = new Map(itensRevisao.map((item) => [item.questaoId, item]));
    entradas.forEach((entrada, index) => {
      const tentativa = criadas[index];
      const itemExistente = mapaRevisao.get(entrada.questao.id) || null;
      const proxima = calcularProximaRevisao({
        intervaloAtualDias: itemExistente?.intervaloDias || 1,
        fatorFacilidade: itemExistente?.fatorFacilidade || 2.5,
        repeticoesConsecutivas: itemExistente?.repeticoes || 0,
        acertou: tentativa.acertou,
        confianca: entrada.confianca,
        tipoErro: tentativa.tipoErro,
      });

      mapaRevisao.set(entrada.questao.id, {
        questaoId: entrada.questao.id,
        topicoId: entrada.questao.topicoId,
        disciplinaId: entrada.questao.disciplinaId,
        intervaloDias: proxima.novoIntervaloDias,
        fatorFacilidade: proxima.novoFatorFacilidade,
        repeticoes: proxima.novasRepeticoes,
        proximaRevisaoData: proxima.proximaDataIso,
        ultimaRevisaoData: hojeStrQuestoes,
        intervaloAnteriorDias: itemExistente?.intervaloDias || 1,
        fatorFacilidadeAnterior: itemExistente?.fatorFacilidade || 2.5,
        repeticoesAnteriores: itemExistente?.repeticoes || 0,
        historicoAcertos: itemExistente
          ? [...itemExistente.historicoAcertos, tentativa.acertou]
          : [tentativa.acertou],
        atualizadoEm: agoraIso,
      });
    });
    const itensRevisaoAtualizados = Array.from(mapaRevisao.values());

    const { prontidaoPercentual, simuladosAprovados } = calcularIndiceProntidaoReal(
      tentativasConsolidadas,
      historicoAntesMedalhas,
      topicosAtualizados
    );

    const revisoesEstimadas = contarAvaliacoesRevisaoRealizadas(itensRevisaoAtualizados);

    const check = verificarMedalhas({
      tentativas: tentativasConsolidadas,
      licoesConcluidas,
      simuladosAprovados,
      revisoesRealizadas: revisoesEstimadas,
      prontidaoPercentual,
      medalhasAtuais: medalhas,
    });

    return {
      tentativasConsolidadas,
      topicosAtualizados,
      itensRevisaoAtualizados,
      historicoXPAtualizado: check.novasMedalhasDesbloqueadas.length
        ? [...check.historicoNovos, ...historicoAntesMedalhas]
        : historicoAntesMedalhas,
      xpBaseTotal: registrosXPCriados.reduce((acc, registro) => acc + registro.pontosXP, 0),
      check,
    };
  };

  const aplicarProcessamentoTentativas = (
    entradas: EntradaTentativaLote[],
    simulado?: DadosSimuladoContexto
  ) => {
    const processado = processarTentativasLote(entradas, simulado);
    if (!processado) return;

    const xpAntes = xpAtualRef.current;
    const xpTotalDelta = processado.xpBaseTotal + processado.check.xpGanhoTotal;
    const xpDepois = xpAntes + xpTotalDelta;
    xpAtualRef.current = xpDepois;

    setTentativas(processado.tentativasConsolidadas);
    setTopicosEstudados(processado.topicosAtualizados);
    setItensRevisao(processado.itensRevisaoAtualizados);
    setXpTotal((prev) => prev + xpTotalDelta);
    setHistoricoXP(processado.historicoXPAtualizado);

    if (processado.xpBaseTotal > 0) {
      const origemPrincipal: RegistroHistoricoXP['origem'] = simulado
        ? 'SIMULADO'
        : processado.historicoXPAtualizado[0]?.origem === 'SM2'
        ? 'SM2'
        : 'QUESTAO';
      emitirEventoXP(
        processado.xpBaseTotal,
        simulado ? `Simulado: ${simulado.titulo}` : `${entradas.length} ${entradas.length === 1 ? 'questão registrada' : 'questões registradas'}`,
        origemPrincipal,
        xpAntes,
        xpDepois
      );
    } else if (processado.check.xpGanhoTotal > 0) {
      emitirEventoXP(0, '', 'MEDALHA', xpAntes, xpDepois);
    }

    setMedalhas(processado.check.medalhasAtualizadas);
    if (processado.check.novasMedalhasDesbloqueadas.length > 0) {
      enfileirarMedalhasDesbloqueadas(processado.check.novasMedalhasDesbloqueadas);
    }
  };

  const registrarSimuladoConcluido = (params: DadosSimuladoContexto) => {
    aplicarProcessamentoTentativas([], params);
  };

  const registrarResultadoSimulado = (resultado: ResultadoSimuladoContexto) => {
    // Simulado entregue em branco entra no histórico, mas não gera XP nem tentativas.
    if (resultado.entradas.length > 0) {
      aplicarProcessamentoTentativas(resultado.entradas, {
        aprovado: resultado.aprovado,
        titulo: resultado.titulo,
        pontosLiquidos: resultado.pontosLiquidos,
      });
    }
    const total = Math.max(resultado.totalQuestoes ?? 0, resultado.entradas.length);
    if (total > 0) {
      const acertos = Math.min(total, resultado.acertos ?? resultado.entradas.filter(
        (e) => e.respostaUsuario.trim().toUpperCase() === e.questao.gabaritoOficial.trim().toUpperCase()
      ).length);
      const resumo: ResumoSimuladoCompacto = {
        id: `sim-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        titulo: (resultado.titulo || 'Simulado').trim().slice(0, 120),
        acertos,
        total,
        dataIso: new Date().toISOString(),
      };
      setSimuladosRecentes((prev) =>
        [resumo, ...prev].slice(0, LIMITE_SIMULADOS_RECENTES_SYNC)
      );
    }
  };

  const registrarTentativasLote = (entradas: EntradaTentativaLote[]) => {
    aplicarProcessamentoTentativas(entradas);
  };

  const registrarTentativa = (
    questao: Questao,
    respostaUsuario: string,
    tempoSegundos: number,
    confianca: 'BAIXA' | 'MEDIA' | 'ALTA',
    tipoErro?: TentativaRegistro['tipoErro']
  ) => {
    registrarTentativasLote([{ questao, respostaUsuario, tempoSegundos, confianca, tipoErro }]);
  };

  const atualizarTipoErroTentativa = (
    questaoId: string,
    tipoErro: NonNullable<TentativaRegistro['tipoErro']>
  ) => {
    const tentativaAtual = tentativas.find((t) => t.questaoId === questaoId);
    if (!tentativaAtual) return;

    const atualizadoEm = new Date().toISOString();
    const tentativaReclassificada = { ...tentativaAtual, tipoErro };
    setTentativas((prev) => {
      const index = prev.findIndex((t) => t.questaoId === questaoId);
      if (index < 0) return prev;
      const atualizado = [...prev];
      atualizado[index] = { ...atualizado[index], tipoErro, atualizadoEm };
      return atualizado;
    });

    setItensRevisao((prev) =>
      prev.map((item) => {
        if (item.questaoId !== questaoId) return item;

        const recalculado = recalcularRevisaoAposReclassificacao(item, tentativaReclassificada);
        if (recalculado) return { ...recalculado, atualizadoEm };

        // Fallback para dados legados sem snapshot anterior: preserva apenas a invariante de chute.
        if (tipoErro === 'CHUTE' && tentativaReclassificada.acertou) {
          const amanha = new Date();
          amanha.setDate(amanha.getDate() + 1);
          return {
            ...item,
            intervaloDias: 1,
            repeticoes: 0,
            proximaRevisaoData: obterDataChaveLocal(amanha),
            atualizadoEm,
          };
        }
        return item;
      })
    );
  };

  // Estatísticas agregadas
  const totalResolvidas = tentativas.length;
  const totalAcertos = tentativas.filter((t) => t.acertou).length;
  const totalErros = totalResolvidas - totalAcertos;
  const tempoMedioSegundos = totalResolvidas > 0
    ? Math.round(tentativas.reduce((acc, t) => acc + t.tempoSegundos, 0) / totalResolvidas)
    : 0;

  const distribuicaoErros: Record<NonNullable<TentativaRegistro['tipoErro']>, number> = {
    FALTA_CONHECIMENTO: 0,
    ESQUECIMENTO: 0,
    INTERPRETACAO: 0,
    DESATENCAO: 0,
    CONFUSAO_CONCEITUAL: 0,
    ERRO_CALCULO: 0,
    APLICACAO_INADEQUADA: 0,
    FALTA_TEMPO: 0,
    CHUTE: 0,
  };

  const disciplinaDesempenho: Record<string, { total: number; acertos: number; tempoMedio: number }> = {};

  tentativas.forEach((t) => {
    if (t.tipoErro && distribuicaoErros[t.tipoErro] !== undefined) {
      distribuicaoErros[t.tipoErro]++;
    }

    const questao = mapaQuestoes.get(t.questaoId);
    if (questao) {
      if (!disciplinaDesempenho[questao.disciplinaNome]) {
        disciplinaDesempenho[questao.disciplinaNome] = { total: 0, acertos: 0, tempoMedio: 0 };
      }
      disciplinaDesempenho[questao.disciplinaNome].total++;
      if (t.acertou) disciplinaDesempenho[questao.disciplinaNome].acertos++;
    }
  });

  const estatisticas: EstatisticasUsuario = {
    totalResolvidas,
    totalAcertos,
    totalErros,
    tempoMedioSegundos,
    pontosLiquidosEstimados: Math.max(0, totalAcertos - (concursoAtivo.regrasPontuacao.temPenalizacaoErro ? totalErros : 0)),
    distribuicaoErros,
    disciplinaDesempenho,
    topicosEstudados,
    horasEstudoEstimadas: Math.round((tentativas.reduce((acc, t) => acc + t.tempoSegundos, 0) / 3600 + Object.keys(topicosEstudados).filter((id) => id.startsWith('aula:')).length * 0.5) * 10) / 10,
  };

  const marcarAlteracaoBackup = () => {
    setMetadadosBackup((prev) => ({
      ...prev,
      alteracoesDesdeBackup: prev.alteracoesDesdeBackup + 1,
    }));
  };

  const registrarBackupRealizado = () => {
    setMetadadosBackup({
      ultimoBackupIso: new Date().toISOString(),
      alteracoesDesdeBackup: 0,
    });
  };

  // Vade Mecum de Lei Seca handlers
  const alternarArtigoLido = (artigoId: string, epigrafe?: string) => {
    const jaLido = progressoLeiSeca.artigosLidos.includes(artigoId);
    if (!jaLido) {
      creditarUmaVez(5, `Artigo lido: ${epigrafe || artigoId}`);
      registrarEstudoDeHoje(artigoId);
    }
    setProgressoLeiSeca((prev) => ({
      ...prev,
      artigosLidos: jaLido
        ? prev.artigosLidos.filter((id) => id !== artigoId)
        : [...new Set([...prev.artigosLidos, artigoId])],
    }));
    marcarAlteracaoBackup();
  };

  const alternarArtigoFavorito = (artigoId: string) => {
    setProgressoLeiSeca((prev) => {
      const existe = prev.artigosFavoritos.includes(artigoId);
      return {
        ...prev,
        artigosFavoritos: existe
          ? prev.artigosFavoritos.filter((id) => id !== artigoId)
          : [...prev.artigosFavoritos, artigoId],
      };
    });
    marcarAlteracaoBackup();
  };

  const salvarNotaArtigo = (artigoId: string, nota: string) => {
    setProgressoLeiSeca((prev) => {
      const limpo = nota.trim();
      const novasNotas = { ...prev.notasArtigos };
      if (!limpo) {
        delete novasNotas[artigoId];
      } else {
        novasNotas[artigoId] = nota;
      }
      return { ...prev, notasArtigos: novasNotas };
    });
    marcarAlteracaoBackup();
  };

  const registrarAcertoLacuna = (quantidade = 1) => {
    setProgressoLeiSeca((prev) => ({
      ...prev,
      acertosLacunasTotal: prev.acertosLacunasTotal + quantidade,
    }));
    adicionarXP(5 * quantidade, 'Recordação ativa na Lei Seca (Modo Lacuna)', 'REVISAO');
    marcarAlteracaoBackup();
  };

  // Corretor & Histórico de Discursivas handlers
  const salvarDiscursiva = (registro: RegistroDiscursivaSalva) => {
    setHistoricoDiscursivas((prev) => {
      const filtrada = prev.filter((item) => item.id !== registro.id);
      return [registro, ...filtrada].slice(0, 50);
    });
    marcarAlteracaoBackup();
  };

  const removerDiscursiva = (id: string) => {
    setHistoricoDiscursivas((prev) => prev.filter((item) => item.id !== id));
    marcarAlteracaoBackup();
  };

  // Cronograma Diário Adaptativo handlers
  const atualizarConfigCronograma = (parcial: Partial<ConfiguracaoCronograma>) => {
    setEstadoCronograma((prev) => ({
      ...prev,
      config: {
        ...prev.config,
        ...parcial,
      },
    }));
    marcarAlteracaoBackup();
  };

  const alternarBlocoCronogramaConcluido = (
    dataIso: string,
    blocoId: string,
    tituloBloco?: string
  ) => {
    const credito = `Bloco do Cronograma concluído: ${dataIso} · ${blocoId} · `;
    if (!estadoCronograma.blocosConcluidosPorData[dataIso]?.includes(blocoId) &&
        !historicoXP.some(h => h.descricao.startsWith(credito))) {
      adicionarXP(25, credito + (tituloBloco || 'Estudo'), 'LICAO');
    }
    setEstadoCronograma((prev) => {
      const listaAtual = prev.blocosConcluidosPorData[dataIso] || [];
      const jaConcluido = listaAtual.includes(blocoId);
      const novaLista = jaConcluido
        ? listaAtual.filter((id) => id !== blocoId)
        : [...listaAtual, blocoId];
      return {
        ...prev,
        blocosConcluidosPorData: {
          ...prev.blocosConcluidosPorData,
          [dataIso]: novaLista,
        },
      };
    });
    marcarAlteracaoBackup();
  };

  // Módulo TAF handlers
  const definirSexoTAF = (sexo: SexoTAF) => {
    setEstadoTAF((prev) => ({ ...prev, sexo }));
    marcarAlteracaoBackup();
  };

  const registrarTesteTAF = (novo: Omit<RegistroTesteTAF, 'id'>) => {
    const registro: RegistroTesteTAF = {
      ...novo,
      id: `taf-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    };
    setEstadoTAF((prev) => ({
      ...prev,
      registros: [registro, ...prev.registros].slice(0, 150),
    }));
    adicionarXP(30, `Teste Físico TAF registrado (${novo.valor})`, 'LICAO');
    marcarAlteracaoBackup();
  };

  const removerTesteTAF = (id: string) => {
    setEstadoTAF((prev) => ({
      ...prev,
      registros: prev.registros.filter((r) => r.id !== id),
    }));
    marcarAlteracaoBackup();
  };

  const atualizarMetasEstudo = (novasMetas: Partial<MetasEstudo>) => {
    setMetasEstudo((prev) => sanitizarMetas({ ...prev, ...novasMetas }));
  };

  const alternarCheckEditalSubitem = (chave: string, campo: CampoChecklistEdital) => {
    setEditalVerticalizado((prev) => alternarCampoSubitem(prev, chave, campo));
    marcarAlteracaoBackup();
  };

  const salvarNotaEditalSubitem = (chave: string, nota: string) => {
    setEditalVerticalizado((prev) => {
      const atual = prev[chave] || { ...SUBITEM_PADRAO };
      const limpa = nota.slice(0, 1000);
      const proximo = {
        ...atual,
        ...(limpa.trim() ? { nota: limpa } : {}),
      };
      if (!limpa.trim()) {
        delete proximo.nota;
      }
      const temAlgo =
        proximo.teoria ||
        proximo.leiSeca ||
        proximo.questoes ||
        proximo.revisao1 ||
        proximo.revisao2 ||
        Boolean(proximo.nota);
      if (!temAlgo) {
        const copia = { ...prev };
        delete copia[chave];
        return copia;
      }
      return { ...prev, [chave]: proximo };
    });
    marcarAlteracaoBackup();
  };

  const gerarBackup = () => {
    const agoraIso = new Date().toISOString();
    return JSON.stringify(
      {
        versaoBackup: 3,
        uid,
        concursoAtivoId,
        tentativas,
        itensRevisao,
        topicosEstudados,
        questoesFavoritas,
        anotacoesQuestoes,
        questoesRecortadas,
        xpTotal,
        medalhas,
        licoesConcluidas,
        historicoXP,
        metasEstudo,
        progressoLeiSeca,
        historicoDiscursivas,
        estadoCronograma,
        estadoTAF,
        editalVerticalizado,
        areasLocais: lerAreasLocais(uid),
        exportadoEm: agoraIso,
      },
      null,
      2
    );
  };

  backupAtual.current = () => temProgressoParaRecuperar({
    xpTotal, tentativas, itensRevisao, topicosEstudados, questoesFavoritas,
    artigosLidos: progressoLeiSeca.artigosLidos, licoesConcluidas, historicoXP, medalhas,
  }) || Object.keys(anotacoesQuestoes).length > 0 || extrasNaNuvem.current ? gerarBackup() : null;
  const exportarDadosJson = () => {
    registrarBackupRealizado();
    return gerarBackup();
  };

  const inspecionarBackupJson = (jsonString: string) => {
    try {
      const dados = prepararBackup(jsonString, uid);
      return {
        valido: true as const,
        legado: dados.legado,
        tentativas: dados.tentativas.length,
        xpTotal: dados.xpTotal,
      };
    } catch {
      return { valido: false as const };
    }
  };

  const importarDadosJson = (jsonString: string): boolean => {
    try {
      const dados = prepararBackup(jsonString, uid);
      localStorage.setItem(chaveRecuperacao, gerarBackup());
      novaVersao();
      carimbos.current = {};
      extrasNaNuvem.current = false;
      leituraFalhou.current = false;
      setConcursoAtivoId(dados.concursoAtivoId);
      setTentativas(dados.tentativas);
      setItensRevisao(dados.itensRevisao);
      setTopicosEstudados(dados.topicosEstudados);
      setQuestoesFavoritas(dados.questoesFavoritas);
      setNotas({ textos: dados.anotacoesQuestoes, em: {} });
      setQuestoesRecortadas(dados.questoesRecortadas);
      xpAtualRef.current = dados.xpTotal;
      setXpTotal(dados.xpTotal);
      setMedalhas(dados.medalhas);
      setLicoesConcluidas(dados.licoesConcluidas);
      setHistoricoXP(dados.historicoXP);
      setIdsMedalhasRecemDesbloqueadas([]);
      setFilaNotificacoesMedalha([]);
      setEventosXPRecentes([]);
      setEventoPromocaoNivel(null);
      setMetasEstudo(dados.metasEstudo);
      setProgressoLeiSeca(dados.progressoLeiSeca);
      setHistoricoDiscursivas(dados.historicoDiscursivas);
      setEstadoCronograma(dados.estadoCronograma);
      setEstadoTAF(dados.estadoTAF);
      setEditalVerticalizado(dados.editalVerticalizado);
      gravarAreasLocais(uid, dados.areasLocais);
      setMetadadosBackup({
        ultimoBackupIso: new Date().toISOString(),
        alteracoesDesdeBackup: 0,
      });

      return true;
    } catch {
      return false;
    }
  };

  const recuperarBackupAnterior = () => {
    try {
      const copia = localStorage.getItem(chaveRecuperacao);
      return !!copia && importarDadosJson(copia);
    } catch {
      return false;
    }
  };

  const reiniciarProgresso = () => {
    novaVersao();
    carimbos.current = {};
    extrasNaNuvem.current = false;
    limparHistorico();
  };

  function limparHistorico(somenteResumo = false) {
    pendente.current = null;
    timersXPRef.current.forEach((timerId) => window.clearTimeout(timerId));
    timersXPRef.current.clear();
    xpAtualRef.current = 0;
    setTentativas([]);
    setItensRevisao([]);
    setTopicosEstudados({});
    setQuestoesFavoritas([]);
    setXpTotal(0);
    setMedalhas(MEDALHAS_PADRAO);
    setLicoesConcluidas([]);
    setHistoricoXP([]);
    setFilaNotificacoesMedalha([]);
    setIdsMedalhasRecemDesbloqueadas([]);
    setEventosXPRecentes([]);
    setEventoPromocaoNivel(null);
    if (somenteResumo) return;
    setNotas(NOTAS_VAZIAS);
    setQuestoesRecortadas([]);
    setMetasEstudo(METAS_PADRAO);
    setProgressoLeiSeca(PROGRESSO_LEI_SECA_PADRAO);
    setHistoricoDiscursivas([]);
    setEstadoCronograma(ESTADO_CRONOGRAMA_PADRAO);
    setEstadoTAF(ESTADO_TAF_PADRAO);
    setMetadadosBackup(METADADOS_BACKUP_PADRAO);
    setEditalVerticalizado({});
  }

  if (!hidratado) return null;
  return (
    <AppContext.Provider
      value={{
        uid,
        hidratarProgresso,
        receberEstudo,
        fontesExtras,
        extrasParaNuvem,
        confirmarExtras,
        anotacoesEm,
        ...versao,
        confirmarResumo,
        recuperarBackupAnterior,
        concursoAtivoId,
        setConcursoAtivoId,
        concursoAtivo,
        abaAtiva,
        setAbaAtiva,
        tentativas,
        registrarTentativa,
        registrarTentativasLote,
        registrarResultadoSimulado,
        atualizarTipoErroTentativa,
        itensRevisao,
        estatisticas,
        topicosEstudados,
        alternarAulaLida,
        creditarUmaVez,
        questoesFavoritas,
        alternarFavorito,
        anotacoesQuestoes,
        salvarAnotacaoQuestao,
        salvarPendencias: () => pendente.current?.(),
        exportarDadosJson,
        inspecionarBackupJson,
        importarDadosJson,
        reiniciarProgresso,

        xpTotal,
        nivelUsuario,
        medalhas,
        licoesConcluidas,
        historicoXP,
        adicionarXP,
        concluirLicao,
        registrarSimuladoConcluido,
        notificacaoMedalhaRecente,
        totalNotificacoesMedalhaNaFila,
        idsMedalhasRecemDesbloqueadas,
        marcarMedalhasVistas,
        fecharNotificacaoMedalha,
        eventosXPRecentes,
        dispensarEventoXP,
        eventoPromocaoNivel,
        fecharPromocaoNivel,

        metasEstudo,
        atualizarMetasEstudo,
        onboardingConcluido,
        concluirOnboarding: (opcoes) => {
          if (opcoes?.concursoId) {
            setConcursoAtivoId(opcoes.concursoId);
          }
          if (typeof opcoes?.metaSemanalQuestoes === 'number' && Number.isFinite(opcoes.metaSemanalQuestoes)) {
            const metaSemanal = Math.round(opcoes.metaSemanalQuestoes);
            setMetasEstudo((prev) => sanitizarMetas({
              ...prev, metaQuestoesDiaria: metaDiariaDaSemanal(metaSemanal), metaQuestoesSemanal: metaSemanal,
            }));
          }
          setOnboardingConcluido(true);
        },
        simuladosRecentes,

        questaoFocadaId,
        setQuestaoFocadaId,

        questoesRecortadas,
        todasQuestoes,
        bancoQuestoesCarregando,
        provasReais,
        erroProvasReais,
        recarregarProvasReais,
        mapaQuestoes,
        adicionarQuestoesRecortadas,
        removerQuestaoRecortada,
        simuladoPreset,
        setSimuladoPreset,
        abrirSimuladoComPreset,

        progressoLeiSeca,
        alternarArtigoLido,
        alternarArtigoFavorito,
        salvarNotaArtigo,
        registrarAcertoLacuna,

        historicoDiscursivas,
        salvarDiscursiva,
        removerDiscursiva,

        estadoCronograma,
        atualizarConfigCronograma,
        alternarBlocoCronogramaConcluido,

        estadoTAF,
        definirSexoTAF,
        registrarTesteTAF,
        removerTesteTAF,

        erroPersistencia,
        metadadosBackup,
        registrarBackupRealizado,

        editalVerticalizado,
        alternarCheckEditalSubitem,
        salvarNotaEditalSubitem,
        teoriaPreset,
        setTeoriaPreset,
        abrirTeoriaTopico,
        questoesPreset,
        setQuestoesPreset,
        casoDiscursivoId,
        abrirDiscursiva,
        abrirQuestoesComFiltro,
        leiSecaPreset,
        setLeiSecaPreset,
        abrirLeiSecaComFiltro,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp deve ser utilizado dentro de um AppProvider');
  }
  return context;
};
