import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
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
import { METAS_PADRAO, sanitizarMetas } from '../utils/goals';
import { CONFIG_CRONOGRAMA_PADRAO } from '../utils/cronogramaEngine';
import { mesclarQuestoesComRecortes } from '../utils/examClipper';
import { calcularProntidaoPreparacao } from '../utils/readiness';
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

export interface SimuladoPreset {
  banca?: string;
  provaOrigem?: string;
  ano?: string;
  formato?: 'TODOS' | 'MULTIPLA_ESCOLHA' | 'CERTO_ERRADO';
  questoesCustom?: Questao[];
  tituloCustom?: string;
  iniciarAutomaticamente?: boolean;
  cadernoCompletoId?: string;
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
}

export interface LeiSecaPreset {
  diplomaId?: string;
  busca?: string;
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
};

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
  marcarStatusTopico: (
    topicoId: string,
    status: 'LIDO' | 'PRATICADO' | 'REVISADO' | 'DOMINADO' | 'NAO_AVALIADO'
  ) => void;
  questoesFavoritas: string[];
  alternarFavorito: (questaoId: string) => void;
  anotacoesQuestoes: Record<string, string>;
  salvarAnotacaoQuestao: (questaoId: string, anotacao: string) => void;
  exportarDadosJson: () => string;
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
  fecharNotificacaoMedalha: () => void;

  // Metas Semanais & Diárias
  metasEstudo: MetasEstudo;
  atualizarMetasEstudo: (novasMetas: Partial<MetasEstudo>) => void;

  // Navegação contextual de questão
  questaoFocadaId: string | null;
  setQuestaoFocadaId: (id: string | null) => void;

  // Recortes de Provas Originais & Estúdio de Simulados
  questoesRecortadas: Questao[];
  todasQuestoes: Questao[];
  bancoQuestoesCarregando: boolean;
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
  leiSecaPreset: LeiSecaPreset | null;
  setLeiSecaPreset: (preset: LeiSecaPreset | null) => void;
  abrirLeiSecaComFiltro: (preset: LeiSecaPreset) => void;
}

const STORAGE_KEY = 'concursos_plataforma_dados_v2';
const RECORTES_STORAGE_KEY = 'concursos_recortes_v1';

const AppContext = createContext<AppContextType | undefined>(undefined);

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
  };
  return Object.values(preset).some(Boolean) ? preset : null;
}

function recuperarLeiSecaPreset(valor: unknown): LeiSecaPreset | null {
  const bruto = objetoRecuperado(valor);
  if (!bruto) return null;
  const preset: LeiSecaPreset = {
    diplomaId: textoOpcional(bruto.diplomaId),
    busca: textoOpcional(bruto.busca),
  };
  return Object.values(preset).some(Boolean) ? preset : null;
}

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const estadoNavegacaoRecuperado = useMemo(() => consumirEstadoNavegacaoRecarregado(), []);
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
  const [abaAtiva, setAbaAtiva] = useState<AppContextType['abaAtiva']>(abaInicial);
  const [tentativas, setTentativas] = useState<TentativaRegistro[]>([]);
  const [itensRevisao, setItensRevisao] = useState<ItemRevisaoEspacada[]>([]);
  const [topicosEstudados, setTopicosEstudados] = useState<Record<string, 'LIDO' | 'PRATICADO' | 'REVISADO' | 'DOMINADO'>>({
    'crase': 'LIDO',
    'inquerito-policial': 'LIDO',
  });
  const [questoesFavoritas, setQuestoesFavoritas] = useState<string[]>([]);
  const [anotacoesQuestoes, setAnotacoesQuestoes] = useState<Record<string, string>>({});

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
  const [notificacaoMedalhaRecente, setNotificacaoMedalhaRecente] = useState<Medalha | null>(null);
  const [metasEstudo, setMetasEstudo] = useState<MetasEstudo>(METAS_PADRAO);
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
  const [leiSecaPreset, setLeiSecaPreset] = useState<LeiSecaPreset | null>(leiSecaPresetInicial);
  const [questoesBase, setQuestoesBase] = useState<Questao[]>([]);
  const [bancoQuestoesCarregando, setBancoQuestoesCarregando] = useState(true);
  const [erroPersistencia, setErroPersistencia] = useState<string | null>(null);
  const [hidratado, setHidratado] = useState(false);

  useEffect(() => {
    registrarEstadoNavegacao({
      abaAtiva,
      concursoAtivoId,
      simuladoPreset,
      teoriaPreset,
      questoesPreset,
      leiSecaPreset,
      questaoFocadaId,
    });
  }, [abaAtiva, concursoAtivoId, simuladoPreset, teoriaPreset, questoesPreset, leiSecaPreset, questaoFocadaId]);

  useEffect(() => {
    let ativo = true;
    import('../data/questoes')
      .then((modulo) => {
        if (ativo) setQuestoesBase(modulo.QUESTOES_DATA);
      })
      .catch((erro) => {
        console.error('Erro ao carregar banco local de questões:', erro);
      })
      .finally(() => {
        if (ativo) setBancoQuestoesCarregando(false);
      });
    return () => {
      ativo = false;
    };
  }, []);

  // Carregar dados salvos do localStorage
  useEffect(() => {
    try {
      const salvo = localStorage.getItem(STORAGE_KEY);
      if (salvo) {
        const dados = JSON.parse(salvo);
        const concursoSalvo = sanitizarConcursoId(dados.concursoAtivoId);
        if (concursoSalvo && !concursoRecuperado) setConcursoAtivoId(concursoSalvo);
        if (Array.isArray(dados.tentativas)) setTentativas(sanitizarTentativasImportadas(dados.tentativas));
        const itensRevisaoCarregados = Array.isArray(dados.itensRevisao)
          ? sanitizarItensRevisaoImportados(dados.itensRevisao)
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
        if (Array.isArray(dados.questoesFavoritas)) setQuestoesFavoritas(sanitizarListaIdsImportada(dados.questoesFavoritas));
        if (dados.anotacoesQuestoes && typeof dados.anotacoesQuestoes === 'object') {
          setAnotacoesQuestoes(sanitizarMapaSeguro(dados.anotacoesQuestoes, (v): v is string => typeof v === 'string'));
        }
        if (typeof dados.xpTotal === 'number') setXpTotal(dados.xpTotal);
        if (Array.isArray(dados.medalhas)) {
          const medalhasCarregadas = sanitizarMedalhasImportadas(dados.medalhas, MEDALHAS_PADRAO);
          setMedalhas(normalizarProgressoMemoriaAco(medalhasCarregadas, itensRevisaoCarregados));
        }
        if (Array.isArray(dados.licoesConcluidas)) setLicoesConcluidas(sanitizarListaIdsImportada(dados.licoesConcluidas));
        if (Array.isArray(dados.historicoXP)) setHistoricoXP(sanitizarHistoricoXPImportado(dados.historicoXP));
        if (dados.metasEstudo) setMetasEstudo(sanitizarMetas(dados.metasEstudo));
        if (dados.progressoLeiSeca && typeof dados.progressoLeiSeca === 'object') {
          setProgressoLeiSeca({
            artigosLidos: Array.isArray(dados.progressoLeiSeca.artigosLidos)
              ? dados.progressoLeiSeca.artigosLidos
              : [],
            artigosFavoritos: Array.isArray(dados.progressoLeiSeca.artigosFavoritos)
              ? dados.progressoLeiSeca.artigosFavoritos
              : [],
            notasArtigos:
              dados.progressoLeiSeca.notasArtigos && typeof dados.progressoLeiSeca.notasArtigos === 'object'
                ? dados.progressoLeiSeca.notasArtigos
                : {},
            acertosLacunasTotal: Number(dados.progressoLeiSeca.acertosLacunasTotal) || 0,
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
      console.warn('Erro ao restaurar dados do localStorage:', e);
    } finally {
      setHidratado(true);
    }
  }, []);

  useEffect(() => {
    if (!hidratado) return;
    try {
      localStorage.setItem(RECORTES_STORAGE_KEY, JSON.stringify(questoesRecortadas));
    } catch (e) {
      console.warn('Erro ao salvar recortes no localStorage:', e);
    }
  }, [questoesRecortadas, hidratado]);

  // Salvar alterações com pequeno debounce para não serializar o estado inteiro a cada tecla/timer.
  useEffect(() => {
    if (!hidratado) return;
    const timeout = window.setTimeout(() => {
      try {
        const dados = {
          concursoAtivoId,
          tentativas,
          itensRevisao,
          topicosEstudados,
          questoesFavoritas,
          anotacoesQuestoes,
          xpTotal,
          medalhas,
          licoesConcluidas,
          historicoXP,
          metasEstudo,
          progressoLeiSeca,
          historicoDiscursivas,
          estadoCronograma,
          estadoTAF,
          metadadosBackup,
          editalVerticalizado,
        };
        localStorage.setItem(STORAGE_KEY, JSON.stringify(dados));
        setErroPersistencia(null);
      } catch (e) {
        console.warn('Erro ao salvar no localStorage:', e);
        setErroPersistencia(
          'Não foi possível salvar o progresso local. Exporte um backup JSON antes de fechar o navegador.'
        );
      }
    }, 500);
    return () => window.clearTimeout(timeout);
  }, [
    hidratado,
    concursoAtivoId,
    tentativas,
    itensRevisao,
    topicosEstudados,
    questoesFavoritas,
    anotacoesQuestoes,
    xpTotal,
    medalhas,
    licoesConcluidas,
    historicoXP,
    metasEstudo,
    progressoLeiSeca,
    historicoDiscursivas,
    estadoCronograma,
    estadoTAF,
    metadadosBackup,
    editalVerticalizado,
  ]);

  const concursoAtivo = CONCURSOS_DATA.find((c) => c.id === concursoAtivoId) || CONCURSOS_DATA[0];
  const todasQuestoes = useMemo(
    () => mesclarQuestoesComRecortes(questoesBase, questoesRecortadas),
    [questoesBase, questoesRecortadas]
  );
  const mapaQuestoes = useMemo(
    () => new Map(todasQuestoes.map((q) => [q.id, q])),
    [todasQuestoes]
  );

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

  const abrirLeiSecaComFiltro = (preset: LeiSecaPreset) => {
    setLeiSecaPreset(preset);
    setAbaAtiva('lei-seca');
  };

  const nivelUsuario = calcularNivelUsuario(xpTotal);

  const adicionarXP = (pontos: number, descricao: string, origem: RegistroHistoricoXP['origem']) => {
    setXpTotal((prev) => prev + pontos);
    const novoRegistro: RegistroHistoricoXP = {
      id: `xp-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
      descricao,
      pontosXP: pontos,
      data: new Date().toISOString(),
      origem,
    };
    setHistoricoXP((prev) => [novoRegistro, ...prev]);
  };

  const fecharNotificacaoMedalha = () => {
    setNotificacaoMedalhaRecente(null);
  };

  const marcarStatusTopico = (
    topicoId: string,
    status: 'LIDO' | 'PRATICADO' | 'REVISADO' | 'DOMINADO' | 'NAO_AVALIADO'
  ) => {
    setTopicosEstudados((prev) => {
      if (status === 'NAO_AVALIADO') {
        const copia = { ...prev };
        delete copia[topicoId];
        return copia;
      }
      return {
        ...prev,
        [topicoId]: status,
      };
    });
  };

  const calcularIndiceProntidaoReal = (
    tentativasBase: TentativaRegistro[],
    historicoBase: RegistroHistoricoXP[],
    topicosBase: Record<string, 'LIDO' | 'PRATICADO' | 'REVISADO' | 'DOMINADO'>
  ) => {
    const totalTopicosEdital = concursoAtivo.disciplinas.reduce(
      (acc, d) => acc + d.topicos.length,
      0
    );
    let topicosLidos = 0;
    let topicosPraticados = 0;
    let topicosRevisados = 0;
    let topicosDominados = 0;

    Object.values(topicosBase).forEach((s) => {
      if (s === 'LIDO') topicosLidos++;
      if (s === 'PRATICADO') topicosPraticados++;
      if (s === 'REVISADO') topicosRevisados++;
      if (s === 'DOMINADO') topicosDominados++;
    });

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
    setAnotacoesQuestoes((prev) => {
      const limpo = anotacao.trim();
      if (!limpo) {
        const copia = { ...prev };
        delete copia[questaoId];
        return copia;
      }
      return {
        ...prev,
        [questaoId]: anotacao,
      };
    });
  };

  const concluirLicao = (licaoId: string, tituloLicao: string) => {
    if (licoesConcluidas.includes(licaoId)) return;

    const novasLicoes = [...licoesConcluidas, licaoId];
    setLicoesConcluidas(novasLicoes);
    adicionarXP(75, `Conclusão da Lição: ${tituloLicao}`, 'LICAO');

    // Bônus se atingiu a meta diária de lições hoje
    const hojeStr = new Date().toISOString().split('T')[0];
    const licoesHojeAntes = historicoXP.filter(h => h.origem === 'LICAO' && h.data.startsWith(hojeStr)).length;
    if (licoesHojeAntes + 1 === metasEstudo.metaLicoesDiaria) {
      adicionarXP(50, `Meta Diária Concluída: ${metasEstudo.metaLicoesDiaria} lições estudadas hoje!`, 'LICAO');
    }

    const { prontidaoPercentual, simuladosAprovados } = calcularIndiceProntidaoReal(
      tentativas,
      historicoXP,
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

    if (check.novasMedalhasDesbloqueadas.length > 0) {
      setMedalhas(check.medalhasAtualizadas);
      setXpTotal((prev) => prev + check.xpGanhoTotal);
      setHistoricoXP((prev) => [...check.historicoNovos, ...prev]);
      setNotificacaoMedalhaRecente(check.novasMedalhasDesbloqueadas[0]);
    }
  };

  const processarTentativasLote = (
    entradas: EntradaTentativaLote[],
    simulado?: DadosSimuladoContexto
  ) => {
    if (!entradas.length && !simulado) return null;

    const agoraIso = new Date().toISOString();
    const hojeStrQuestoes = agoraIso.split('T')[0];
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
        'QUESTAO'
      );
    });

    const questoesHojeAntes = tentativas.filter((t) => t.dataTentativa.startsWith(hojeStrQuestoes)).length;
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

    const topicosAtualizados = { ...topicosEstudados };
    entradas.forEach((entrada, index) => {
      const tentativa = criadas[index];
      const statusAtual = topicosAtualizados[entrada.questao.topicoId];
      if (tentativa.acertou && entrada.confianca === 'ALTA') {
        topicosAtualizados[entrada.questao.topicoId] = 'DOMINADO';
      } else if (statusAtual !== 'DOMINADO') {
        topicosAtualizados[entrada.questao.topicoId] = 'PRATICADO';
      }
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
        ultimaRevisaoData: agoraIso.split('T')[0],
        intervaloAnteriorDias: itemExistente?.intervaloDias || 1,
        fatorFacilidadeAnterior: itemExistente?.fatorFacilidade || 2.5,
        repeticoesAnteriores: itemExistente?.repeticoes || 0,
        historicoAcertos: itemExistente
          ? [...itemExistente.historicoAcertos, tentativa.acertou]
          : [tentativa.acertou],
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

    setTentativas(processado.tentativasConsolidadas);
    setTopicosEstudados(processado.topicosAtualizados);
    setItensRevisao(processado.itensRevisaoAtualizados);
    setXpTotal((prev) => prev + processado.xpBaseTotal + processado.check.xpGanhoTotal);
    setHistoricoXP(processado.historicoXPAtualizado);

    if (processado.check.novasMedalhasDesbloqueadas.length > 0) {
      setMedalhas(processado.check.medalhasAtualizadas);
      setNotificacaoMedalhaRecente(processado.check.novasMedalhasDesbloqueadas[0]);
    } else {
      setMedalhas(processado.check.medalhasAtualizadas);
    }
  };

  const registrarSimuladoConcluido = (params: DadosSimuladoContexto) => {
    aplicarProcessamentoTentativas([], params);
  };

  const registrarResultadoSimulado = (resultado: ResultadoSimuladoContexto) => {
    aplicarProcessamentoTentativas(resultado.entradas, {
      aprovado: resultado.aprovado,
      titulo: resultado.titulo,
      pontosLiquidos: resultado.pontosLiquidos,
    });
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

    const tentativaReclassificada = { ...tentativaAtual, tipoErro };
    setTentativas((prev) => {
      const index = prev.findIndex((t) => t.questaoId === questaoId);
      if (index < 0) return prev;
      const atualizado = [...prev];
      atualizado[index] = { ...atualizado[index], tipoErro };
      return atualizado;
    });

    setItensRevisao((prev) =>
      prev.map((item) => {
        if (item.questaoId !== questaoId) return item;

        const recalculado = recalcularRevisaoAposReclassificacao(item, tentativaReclassificada);
        if (recalculado) return recalculado;

        // Fallback para dados legados sem snapshot anterior: preserva apenas a invariante de chute.
        if (tipoErro === 'CHUTE' && tentativaReclassificada.acertou) {
          const amanha = new Date();
          amanha.setDate(amanha.getDate() + 1);
          return {
            ...item,
            intervaloDias: 1,
            repeticoes: 0,
            proximaRevisaoData: amanha.toISOString().split('T')[0],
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
    horasEstudoEstimadas: Math.round((tentativas.reduce((acc, t) => acc + t.tempoSegundos, 0) / 3600 + Object.keys(topicosEstudados).length * 0.5) * 10) / 10,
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
    setProgressoLeiSeca((prev) => {
      const jaLido = prev.artigosLidos.includes(artigoId);
      if (!jaLido) {
        adicionarXP(20, `Lei Seca concluída: ${epigrafe || artigoId}`, 'LICAO');
        marcarAlteracaoBackup();
      }
      return {
        ...prev,
        artigosLidos: jaLido
          ? prev.artigosLidos.filter((id) => id !== artigoId)
          : [...prev.artigosLidos, artigoId],
      };
    });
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
    setEstadoCronograma((prev) => {
      const listaAtual = prev.blocosConcluidosPorData[dataIso] || [];
      const jaConcluido = listaAtual.includes(blocoId);
      if (!jaConcluido) {
        adicionarXP(25, `Bloco do Cronograma concluído: ${tituloBloco || blocoId}`, 'LICAO');
      }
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

  const exportarDadosJson = () => {
    const agoraIso = new Date().toISOString();
    registrarBackupRealizado();
    return JSON.stringify(
      {
        versaoBackup: 3,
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
        exportadoEm: agoraIso,
      },
      null,
      2
    );
  };

  const importarDadosJson = (jsonString: string): boolean => {
    try {
      const parsed = JSON.parse(jsonString);
      if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
        return false;
      }

      const chavesValidas = [
        'concursoAtivoId',
        'tentativas',
        'itensRevisao',
        'topicosEstudados',
        'questoesFavoritas',
        'anotacoesQuestoes',
        'questoesRecortadas',
        'xpTotal',
        'medalhas',
        'licoesConcluidas',
        'historicoXP',
        'metasEstudo',
        'progressoLeiSeca',
        'historicoDiscursivas',
        'estadoCronograma',
        'estadoTAF',
        'editalVerticalizado',
      ];
      const possuiChaveEsperada = chavesValidas.some((k) => k in parsed);
      if (!possuiChaveEsperada) {
        return false;
      }

      const concursoValido = sanitizarConcursoId(parsed.concursoAtivoId);
      if (concursoValido) setConcursoAtivoId(concursoValido);
      if (Array.isArray(parsed.tentativas)) setTentativas(sanitizarTentativasImportadas(parsed.tentativas));
      if (Array.isArray(parsed.itensRevisao)) setItensRevisao(sanitizarItensRevisaoImportados(parsed.itensRevisao));
      if (parsed.topicosEstudados && typeof parsed.topicosEstudados === 'object') {
        const statusValidos = new Set(['LIDO', 'PRATICADO', 'REVISADO', 'DOMINADO']);
        setTopicosEstudados(
          sanitizarMapaSeguro(
            parsed.topicosEstudados,
            (v): v is 'LIDO' | 'PRATICADO' | 'REVISADO' | 'DOMINADO' =>
              typeof v === 'string' && statusValidos.has(v)
          )
        );
      }
      if (Array.isArray(parsed.questoesFavoritas)) {
        setQuestoesFavoritas(sanitizarListaIdsImportada(parsed.questoesFavoritas));
      }
      if (parsed.anotacoesQuestoes && typeof parsed.anotacoesQuestoes === 'object') {
        setAnotacoesQuestoes(
          sanitizarMapaSeguro(
            parsed.anotacoesQuestoes,
            (v): v is string => typeof v === 'string'
          )
        );
      }
      if (Array.isArray(parsed.questoesRecortadas)) {
        setQuestoesRecortadas(sanitizarQuestoesRecortadasImportadas(parsed.questoesRecortadas));
      }
      if (typeof parsed.xpTotal === 'number' && Number.isFinite(parsed.xpTotal) && parsed.xpTotal >= 0) {
        setXpTotal(Math.trunc(parsed.xpTotal));
      }
      if (Array.isArray(parsed.medalhas)) setMedalhas(sanitizarMedalhasImportadas(parsed.medalhas, MEDALHAS_PADRAO));
      if (Array.isArray(parsed.licoesConcluidas)) {
        setLicoesConcluidas(sanitizarListaIdsImportada(parsed.licoesConcluidas));
      }
      if (Array.isArray(parsed.historicoXP)) setHistoricoXP(sanitizarHistoricoXPImportado(parsed.historicoXP));
      if (parsed.metasEstudo) setMetasEstudo(sanitizarMetas(parsed.metasEstudo));

      if (parsed.progressoLeiSeca && typeof parsed.progressoLeiSeca === 'object') {
        setProgressoLeiSeca({
          artigosLidos: Array.isArray(parsed.progressoLeiSeca.artigosLidos)
            ? sanitizarListaIdsImportada(parsed.progressoLeiSeca.artigosLidos, 20000)
            : [],
          artigosFavoritos: Array.isArray(parsed.progressoLeiSeca.artigosFavoritos)
            ? sanitizarListaIdsImportada(parsed.progressoLeiSeca.artigosFavoritos, 20000)
            : [],
          notasArtigos:
            parsed.progressoLeiSeca.notasArtigos && typeof parsed.progressoLeiSeca.notasArtigos === 'object'
              ? sanitizarMapaSeguro(parsed.progressoLeiSeca.notasArtigos, (v): v is string => typeof v === 'string')
              : {},
          acertosLacunasTotal: Math.max(0, Number(parsed.progressoLeiSeca.acertosLacunasTotal) || 0),
        });
      }

      if (Array.isArray(parsed.historicoDiscursivas)) {
        setHistoricoDiscursivas(
          sanitizarHistoricoDiscursivasImportado(parsed.historicoDiscursivas)
        );
      }

      if (parsed.estadoCronograma && typeof parsed.estadoCronograma === 'object') {
        setEstadoCronograma(
          sanitizarEstadoCronogramaImportado(parsed.estadoCronograma, CONFIG_CRONOGRAMA_PADRAO)
        );
      }

      if (parsed.estadoTAF && typeof parsed.estadoTAF === 'object') {
        setEstadoTAF(sanitizarEstadoTAFImportado(parsed.estadoTAF));
      }

      if (parsed.editalVerticalizado && typeof parsed.editalVerticalizado === 'object') {
        setEditalVerticalizado(sanitizarEditalVerticalizadoImportado(parsed.editalVerticalizado));
      }

      setMetadadosBackup({
        ultimoBackupIso: new Date().toISOString(),
        alteracoesDesdeBackup: 0,
      });

      return true;
    } catch {
      return false;
    }
  };

  const reiniciarProgresso = () => {
    setTentativas([]);
    setItensRevisao([]);
    setTopicosEstudados({});
    setQuestoesFavoritas([]);
    setAnotacoesQuestoes({});
    setQuestoesRecortadas([]);
    setXpTotal(0);
    setMedalhas(MEDALHAS_PADRAO);
    setLicoesConcluidas([]);
    setHistoricoXP([]);
    setMetasEstudo(METAS_PADRAO);
    setProgressoLeiSeca(PROGRESSO_LEI_SECA_PADRAO);
    setHistoricoDiscursivas([]);
    setEstadoCronograma(ESTADO_CRONOGRAMA_PADRAO);
    setEstadoTAF(ESTADO_TAF_PADRAO);
    setMetadadosBackup(METADADOS_BACKUP_PADRAO);
    setEditalVerticalizado({});
    localStorage.removeItem(STORAGE_KEY);
    localStorage.removeItem(RECORTES_STORAGE_KEY);
  };

  return (
    <AppContext.Provider
      value={{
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
        marcarStatusTopico,
        questoesFavoritas,
        alternarFavorito,
        anotacoesQuestoes,
        salvarAnotacaoQuestao,
        exportarDadosJson,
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
        fecharNotificacaoMedalha,

        metasEstudo,
        atualizarMetasEstudo,

        questaoFocadaId,
        setQuestaoFocadaId,

        questoesRecortadas,
        todasQuestoes,
        bancoQuestoesCarregando,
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
