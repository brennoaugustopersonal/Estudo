import React, { useState, useEffect, useMemo, useCallback, useRef } from 'react';
import { useApp } from '../context/AppContext';
import {
  calcularResultadoSimulado,
  calcularDesempenhoPorDisciplina,
  ResultadoSimuladoCalculado,
} from '../utils/scoring';
import {
  filtrarQuestoesParaSimulado,
  normalizarNomeBanca,
  obterGrupoProvaOrigem,
} from '../utils/examClipper';
import {
  selecionarQuestoesAdaptativas,
  type ResultadoSelecaoAdaptativa,
} from '../utils/adaptiveSelection';
import { RecortadorProvaPanel } from './RecortadorProvaPanel';
import { QuestionExplanation } from './QuestionExplanation';
import { CadernoLongoPlayer } from './CadernoLongoPlayer';
import { Questao, TipoErroClassificacao } from '../types';
import {
  Clock,
  CheckCircle2,
  AlertCircle,
  Flag,
  ArrowRight,
  ArrowLeft,
  RotateCcw,
  Check,
  Pause,
  Play,
  XCircle,
  Sparkles,
  SlidersHorizontal,
  Search,
  Scissors,
  FileText,
  Strikethrough,
  X,
  BookOpenText,
} from 'lucide-react';

const SESSION_STORAGE_KEY = 'metaconcursos_simulado_session_v3';

interface SimuladoSessionData {
  tituloSimulado: string;
  tempoRestanteSegundos: number;
  tempoTotalSegundos: number;
  questaoIds?: string[];
  questoesExtras?: Questao[];
  /** Formato legado v3, mantido apenas para migração de sessões antigas. */
  questoes?: Questao[];
  indiceAtual: number;
  respostas: Record<string, string>;
  alternativasRiscadas: Record<string, string[]>;
  marcadasRevisao: string[];
  modoCorrecao: 'AO_FINAL' | 'IMEDIATA';
  fatorPenalidade: number;
  emPausa: boolean;
  iniciado: boolean;
  timestamp: number;
}

type AbaStudio = 'CADERNOS_LONGOS' | 'ESCOLHER' | 'PESQUISAR' | 'COLAR';

export const SimuladoView: React.FC = () => {
  const {
    concursoAtivo,
    todasQuestoes,
    bancoQuestoesCarregando,
    registrarResultadoSimulado,
    simuladoPreset,
    setSimuladoPreset,
    tentativas,
    itensRevisao,
    atualizarTipoErroTentativa,
  } = useApp();

  // Abas do Estúdio de Provas
  const [abaStudio, setAbaStudio] = useState<AbaStudio>('CADERNOS_LONGOS');
  const [cadernoLongoInicialId, setCadernoLongoInicialId] = useState<string | null>(null);

  // Filtros do Montador (Escolher Prova & Banca)
  const [bancaSelecionada, setBancaSelecionada] = useState<string>('TODAS');
  const [provaSelecionada, setProvaSelecionada] = useState<string>('TODAS');
  const [anoSelecionado, setAnoSelecionado] = useState<string>('TODOS');
  const [formatoSelecionado, setFormatoSelecionado] = useState<'TODOS' | 'MULTIPLA_ESCOLHA' | 'CERTO_ERRADO'>('TODOS');
  const [disciplinasSelecionadas, setDisciplinasSelecionadas] = useState<string[]>([]);
  const [ordemQuestoes, setOrdemQuestoes] = useState<'ADAPTATIVA' | 'ORIGINAL' | 'ALEATORIA'>('ADAPTATIVA');
  const [quantidadeMaxima, setQuantidadeMaxima] = useState<number>(15);
  const [idsExcluidosManualmente, setIdsExcluidosManualmente] = useState<string[]>([]);
  const [limitePreview, setLimitePreview] = useState<number>(40);
  const [bannerPreset, setBannerPreset] = useState<string | null>(null);

  // Configurações de execução
  const [duracaoMinutos, setDuracaoMinutos] = useState<number>(45);
  const [fatorPenalidadeCustom, setFatorPenalidadeCustom] = useState<number>(
    concursoAtivo.regrasPontuacao.temPenalizacaoErro ? 1 : 0
  );
  const [modoCorrecao, setModoCorrecao] = useState<'AO_FINAL' | 'IMEDIATA'>('AO_FINAL');
  const [modoCadernoOficial, setModoCadernoOficial] = useState<boolean>(true);

  // Estados da Sala de Prova em andamento
  const [simuladoIniciado, setSimuladoIniciado] = useState(false);
  const [questoesEmExecucao, setQuestoesEmExecucao] = useState<Questao[]>([]);
  const [tituloSimuladoAtivo, setTituloSimuladoAtivo] = useState<string>('');
  const [tempoRestanteSegundos, setTempoRestanteSegundos] = useState(2700);
  const [tempoTotalSegundos, setTempoTotalSegundos] = useState(2700);
  const [emPausa, setEmPausa] = useState(false);
  const [indiceAtual, setIndiceAtual] = useState(0);
  const [respostas, setRespostas] = useState<Record<string, string>>({});
  const [alternativasRiscadas, setAlternativasRiscadas] = useState<Record<string, string[]>>({});
  const [marcadasRevisao, setMarcadasRevisao] = useState<string[]>([]);
  const [modalConfirmacaoAberto, setModalConfirmacaoAberto] = useState(false);

  // Estados de resultado
  const [finalizado, setFinalizado] = useState(false);
  const [resultado, setResultado] = useState<ResultadoSimuladoCalculado | null>(null);
  const [tempoGastoSegundos, setTempoGastoSegundos] = useState(0);
  const [filtroGabarito, setFiltroGabarito] = useState<'TODAS' | 'ERRADAS' | 'ACERTOS' | 'BRANCO'>('TODAS');
  const finalizacaoRegistradaRef = useRef(false);
  const sessaoRestauradaRef = useRef(false);
  const ultimaGravacaoSessaoRef = useRef(0);

  // Opções dinâmicas extraídas do banco completo (oficiais + recortes salvos)
  const opcoesBancas = useMemo(
    () => Array.from(new Set(todasQuestoes.map((q) => normalizarNomeBanca(q.banca)))).sort(),
    [todasQuestoes]
  );

  const opcoesProvas = useMemo(() => {
    const base =
      bancaSelecionada === 'TODAS'
        ? todasQuestoes
        : todasQuestoes.filter((q) => normalizarNomeBanca(q.banca) === bancaSelecionada);
    return Array.from(new Set(base.map((q) => obterGrupoProvaOrigem(q)))).sort((a, b) => {
      const aCalib = a.startsWith('Caderno Calibrado');
      const bCalib = b.startsWith('Caderno Calibrado');
      if (aCalib !== bCalib) return aCalib ? 1 : -1;
      return a.localeCompare(b);
    });
  }, [todasQuestoes, bancaSelecionada]);

  const opcoesAnos = useMemo(() => {
    const base = todasQuestoes.filter((q) => {
      if (bancaSelecionada !== 'TODAS' && normalizarNomeBanca(q.banca) !== bancaSelecionada) return false;
      if (
        provaSelecionada !== 'TODAS' &&
        q.concursoOrigem !== provaSelecionada &&
        obterGrupoProvaOrigem(q) !== provaSelecionada
      ) {
        return false;
      }
      return true;
    });
    return Array.from(new Set(base.map((q) => String(q.ano)))).sort((a, b) => Number(b) - Number(a));
  }, [todasQuestoes, bancaSelecionada, provaSelecionada]);

  const opcoesDisciplinas = useMemo(() => {
    const mapa = new Map<string, string>();
    todasQuestoes.forEach((q) => {
      if (!mapa.has(q.disciplinaId)) {
        mapa.set(q.disciplinaId, q.disciplinaNome);
      }
    });
    return Array.from(mapa.entries())
      .map(([id, nome]) => ({ id, nome }))
      .sort((a, b) => a.nome.localeCompare(b.nome));
  }, [todasQuestoes]);

  // Lista base de questões que atendem aos filtros (antes do recorte manual por checkbox)
  const questoesDisponiveisNoFiltro = useMemo(() => {
    return filtrarQuestoesParaSimulado(todasQuestoes, {
      banca: bancaSelecionada,
      provaOrigem: provaSelecionada,
      ano: anoSelecionado,
      formato: formatoSelecionado,
      disciplinasIds: disciplinasSelecionadas,
      tipos: [],
      quantidadeMaxima: 0,
      ordem: 'ORIGINAL',
    });
  }, [
    todasQuestoes,
    bancaSelecionada,
    provaSelecionada,
    anoSelecionado,
    formatoSelecionado,
    disciplinasSelecionadas,
  ]);

  useEffect(() => {
    setLimitePreview(40);
  }, [bancaSelecionada, provaSelecionada, anoSelecionado, formatoSelecionado, disciplinasSelecionadas]);

  const idsExcluidosSet = useMemo(
    () => new Set(idsExcluidosManualmente),
    [idsExcluidosManualmente]
  );

  const selecaoCaderno = useMemo<{
    selecionadas: Questao[];
    estatisticas: ResultadoSelecaoAdaptativa['estatisticas'] | null;
    motivosPorQuestao: Record<string, string[]>;
  }>(() => {
    const ativas = questoesDisponiveisNoFiltro.filter((q) => !idsExcluidosSet.has(q.id));
    const limiteEfetivo = quantidadeMaxima > 0 ? quantidadeMaxima : 120;
    if (ordemQuestoes === 'ADAPTATIVA') {
      return selecionarQuestoesAdaptativas(
        ativas,
        {
          tentativas,
          itensRevisao,
          concursoAtivoId: concursoAtivo.id,
          questoesReferencia: todasQuestoes,
        },
        limiteEfetivo
      );
    }

    if (ordemQuestoes === 'ALEATORIA') {
      const embaralhadas = [...ativas].sort(() => Math.random() - 0.5);
      return {
        selecionadas: embaralhadas.slice(0, limiteEfetivo),
        estatisticas: null,
        motivosPorQuestao: {},
      };
    }

    return {
      selecionadas: ativas.slice(0, limiteEfetivo),
      estatisticas: null,
      motivosPorQuestao: {},
    };
  }, [
    questoesDisponiveisNoFiltro,
    idsExcluidosSet,
    ordemQuestoes,
    quantidadeMaxima,
    tentativas,
    itensRevisao,
    concursoAtivo.id,
  ]);

  const questoesProntasParaIniciar = selecaoCaderno.selecionadas;

  const iniciarSessaoComQuestoes = useCallback(
    (lista: Questao[], titulo: string, penalidadeOverride?: number) => {
      if (lista.length === 0) return;
      const totalSegundos = duracaoMinutos * 60;
      setQuestoesEmExecucao(lista);
      setTituloSimuladoAtivo(titulo);
      if (typeof penalidadeOverride === 'number') {
        setFatorPenalidadeCustom(penalidadeOverride);
      }
      setTempoTotalSegundos(totalSegundos);
      setTempoRestanteSegundos(totalSegundos);
      setIndiceAtual(0);
      setRespostas({});
      setAlternativasRiscadas({});
      setMarcadasRevisao([]);
      finalizacaoRegistradaRef.current = false;
      setFinalizado(false);
      setResultado(null);
      setEmPausa(false);
      setSimuladoIniciado(true);
    },
    [duracaoMinutos]
  );

  // Consome preset vindo de ExamInventoryView ou outras telas
  useEffect(() => {
    if (!simuladoPreset) return;

    setSimuladoIniciado(false);
    setFinalizado(false);
    setIdsExcluidosManualmente([]);

    if (simuladoPreset.cadernoCompletoId) {
      setAbaStudio('CADERNOS_LONGOS');
      setCadernoLongoInicialId(simuladoPreset.cadernoCompletoId);
      setSimuladoPreset(null);
      return;
    }

    setAbaStudio('ESCOLHER');

    if (simuladoPreset.questoesCustom && simuladoPreset.questoesCustom.length > 0) {
      iniciarSessaoComQuestoes(
        simuladoPreset.questoesCustom,
        simuladoPreset.tituloCustom || 'Simulado Personalizado'
      );
      setSimuladoPreset(null);
      return;
    }

    if (simuladoPreset.banca) {
      setBancaSelecionada(simuladoPreset.banca);
      setFatorPenalidadeCustom(simuladoPreset.banca.includes('CEBRASPE') ? 1 : 0);
    } else {
      setBancaSelecionada('TODAS');
    }
    setProvaSelecionada(simuladoPreset.provaOrigem || 'TODAS');
    setAnoSelecionado(simuladoPreset.ano || 'TODOS');
    setFormatoSelecionado(simuladoPreset.formato || 'TODOS');
    setDisciplinasSelecionadas([]);
    if (simuladoPreset.tituloCustom) {
      setBannerPreset(simuladoPreset.tituloCustom);
    }
    setSimuladoPreset(null);
  }, [simuladoPreset, setSimuladoPreset, iniciarSessaoComQuestoes]);

  // Recupera sessão em andamento recente depois que o banco sob demanda estiver disponível.
  useEffect(() => {
    if (
      simuladoPreset ||
      sessaoRestauradaRef.current ||
      simuladoIniciado ||
      finalizado ||
      bancoQuestoesCarregando
    ) {
      return;
    }

    sessaoRestauradaRef.current = true;
    try {
      const sessaoSalva = localStorage.getItem(SESSION_STORAGE_KEY);
      if (!sessaoSalva) return;
      const dados: SimuladoSessionData = JSON.parse(sessaoSalva);
      const ehRecente = Date.now() - dados.timestamp < 6 * 3600 * 1000;
      if (!ehRecente || !dados.iniciado) return;

      const mapaBanco = new Map(todasQuestoes.map((q) => [q.id, q]));
      const extras = Array.isArray(dados.questoesExtras) ? dados.questoesExtras : [];
      const mapaExtras = new Map(extras.map((q) => [q.id, q]));
      const ids = Array.isArray(dados.questaoIds)
        ? dados.questaoIds
        : Array.isArray(dados.questoes)
        ? dados.questoes.map((q) => q.id)
        : [];
      const legadoPorId = new Map((dados.questoes || []).map((q) => [q.id, q]));
      const questoesRestauradas = ids
        .map((id) => mapaBanco.get(id) || mapaExtras.get(id) || legadoPorId.get(id))
        .filter((q): q is Questao => Boolean(q));

      if (questoesRestauradas.length > 0) {
        finalizacaoRegistradaRef.current = false;
        setTituloSimuladoAtivo(dados.tituloSimulado || 'Simulado Oficial');
        setQuestoesEmExecucao(questoesRestauradas);
        setTempoRestanteSegundos(Math.max(0, Number(dados.tempoRestanteSegundos) || 0));
        setTempoTotalSegundos(Math.max(1, Number(dados.tempoTotalSegundos) || 1));
        setIndiceAtual(Math.min(Number(dados.indiceAtual) || 0, questoesRestauradas.length - 1));
        setRespostas(dados.respostas || {});
        setAlternativasRiscadas(dados.alternativasRiscadas || {});
        setMarcadasRevisao(Array.isArray(dados.marcadasRevisao) ? dados.marcadasRevisao : []);
        setModoCorrecao(dados.modoCorrecao || 'AO_FINAL');
        setFatorPenalidadeCustom(dados.fatorPenalidade ?? 0);
        setEmPausa(!!dados.emPausa);
        setSimuladoIniciado(true);
      }
    } catch (e) {
      console.warn('Erro ao restaurar sessão de simulado:', e);
    }
  }, [simuladoPreset, bancoQuestoesCarregando, todasQuestoes, simuladoIniciado, finalizado]);

  // Persistência contínua durante a prova
  useEffect(() => {
    if (simuladoIniciado && !finalizado && questoesEmExecucao.length > 0) {
      const agora = Date.now();
      if (agora - ultimaGravacaoSessaoRef.current < 5000) return;
      ultimaGravacaoSessaoRef.current = agora;
      const idsConhecidos = new Set(todasQuestoes.map((q) => q.id));
      const questoesExtras = questoesEmExecucao.filter((q) => !idsConhecidos.has(q.id));
      const sessao: SimuladoSessionData = {
        tituloSimulado: tituloSimuladoAtivo,
        tempoRestanteSegundos,
        tempoTotalSegundos,
        questaoIds: questoesEmExecucao.map((q) => q.id),
        questoesExtras,
        indiceAtual,
        respostas,
        alternativasRiscadas,
        marcadasRevisao,
        modoCorrecao,
        fatorPenalidade: fatorPenalidadeCustom,
        emPausa,
        iniciado: true,
        timestamp: agora,
      };
      try {
        localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(sessao));
      } catch (e) {
        console.warn('Não foi possível salvar a sessão do simulado no localStorage:', e);
      }
    }
  }, [
    simuladoIniciado,
    finalizado,
    tituloSimuladoAtivo,
    tempoRestanteSegundos,
    tempoTotalSegundos,
    questoesEmExecucao,
    todasQuestoes,
    indiceAtual,
    respostas,
    alternativasRiscadas,
    marcadasRevisao,
    emPausa,
    modoCorrecao,
    fatorPenalidadeCustom,
  ]);

  // Garante escrita final ao trocar de aba/fechar, sem voltar a serializar a cada segundo.
  useEffect(() => {
    if (!simuladoIniciado || finalizado || questoesEmExecucao.length === 0) return;
    const gravarSaida = () => {
      const idsConhecidos = new Set(todasQuestoes.map((q) => q.id));
      const questoesExtras = questoesEmExecucao.filter((q) => !idsConhecidos.has(q.id));
      const sessao: SimuladoSessionData = {
        tituloSimulado: tituloSimuladoAtivo,
        tempoRestanteSegundos,
        tempoTotalSegundos,
        questaoIds: questoesEmExecucao.map((q) => q.id),
        questoesExtras,
        indiceAtual,
        respostas,
        alternativasRiscadas,
        marcadasRevisao,
        modoCorrecao,
        fatorPenalidade: fatorPenalidadeCustom,
        emPausa,
        iniciado: true,
        timestamp: Date.now(),
      };
      try {
        localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(sessao));
      } catch {
        // O aviso persistente de quota já é tratado na persistência principal do app.
      }
    };
    const aoMudarVisibilidade = () => {
      if (document.visibilityState === 'hidden') gravarSaida();
    };
    window.addEventListener('beforeunload', gravarSaida);
    document.addEventListener('visibilitychange', aoMudarVisibilidade);
    return () => {
      window.removeEventListener('beforeunload', gravarSaida);
      document.removeEventListener('visibilitychange', aoMudarVisibilidade);
    };
  }, [
    simuladoIniciado,
    finalizado,
    tituloSimuladoAtivo,
    tempoRestanteSegundos,
    tempoTotalSegundos,
    questoesEmExecucao,
    todasQuestoes,
    indiceAtual,
    respostas,
    alternativasRiscadas,
    marcadasRevisao,
    emPausa,
    modoCorrecao,
    fatorPenalidadeCustom,
  ]);

  const handleFinalizarSimuladoDirect = useCallback(() => {
    if (finalizacaoRegistradaRef.current) return;
    finalizacaoRegistradaRef.current = true;
    setModalConfirmacaoAberto(false);
    setFinalizado(true);
    setSimuladoIniciado(false);
    localStorage.removeItem(SESSION_STORAGE_KEY);

    const gasto = Math.max(1, tempoTotalSegundos - tempoRestanteSegundos);
    setTempoGastoSegundos(gasto);

    const itensParaCalculo = questoesEmExecucao.map((q) => ({
      questaoId: q.id,
      respostaUsuario: respostas[q.id] || '',
      gabaritoOficial: q.gabaritoOficial,
      foiAnulada: q.foiAnulada,
      peso: 1,
    }));

    const temPenalidade = fatorPenalidadeCustom > 0;
    const notaCorteProporcional = Math.ceil(questoesEmExecucao.length * 0.5);

    const res = calcularResultadoSimulado(itensParaCalculo, {
      temPenalizacaoErro: temPenalidade,
      fatorPenalizacao: fatorPenalidadeCustom,
      notaMinimaAprovacao: notaCorteProporcional,
      pontuacaoMaxima: questoesEmExecucao.length,
    });

    setResultado(res);

    const tempoMedioPorQuestao = Math.max(1, Math.round(gasto / Math.max(1, questoesEmExecucao.length)));
    registrarResultadoSimulado({
      entradas: questoesEmExecucao
        .filter((q) => Boolean(respostas[q.id]))
        .map((q) => ({
          questao: q,
          respostaUsuario: respostas[q.id],
          tempoSegundos: tempoMedioPorQuestao,
          confianca: 'MEDIA' as const,
        })),
      aprovado: res.aprovado,
      titulo: tituloSimuladoAtivo || concursoAtivo.sigla,
      pontosLiquidos: res.pontosLiquidos,
    });
  }, [
    tempoTotalSegundos,
    tempoRestanteSegundos,
    questoesEmExecucao,
    respostas,
    fatorPenalidadeCustom,
    registrarResultadoSimulado,
    tituloSimuladoAtivo,
    concursoAtivo.sigla,
  ]);

  // Temporizador regressivo
  useEffect(() => {
    if (!simuladoIniciado || finalizado || emPausa) return;

    const interval = setInterval(() => {
      setTempoRestanteSegundos((prev) => Math.max(0, prev - 1));
    }, 1000);

    return () => clearInterval(interval);
  }, [simuladoIniciado, finalizado, emPausa]);

  useEffect(() => {
    if (simuladoIniciado && !finalizado && !emPausa && tempoRestanteSegundos === 0) {
      handleFinalizarSimuladoDirect();
    }
  }, [simuladoIniciado, finalizado, emPausa, tempoRestanteSegundos, handleFinalizarSimuladoDirect]);

  // Atalhos de teclado na Sala de Prova (← e →)
  useEffect(() => {
    if (!simuladoIniciado || finalizado || modalConfirmacaoAberto) return;

    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (e.key === 'ArrowRight') {
        setIndiceAtual((prev) => Math.min(questoesEmExecucao.length - 1, prev + 1));
      } else if (e.key === 'ArrowLeft') {
        setIndiceAtual((prev) => Math.max(0, prev - 1));
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [simuladoIniciado, finalizado, modalConfirmacaoAberto, questoesEmExecucao.length]);

  const handleIniciarDoMontador = () => {
    if (questoesProntasParaIniciar.length === 0) return;
    const titulo =
      bannerPreset ||
      `${ordemQuestoes === 'ADAPTATIVA' ? 'Adaptativo · ' : ''}${
        bancaSelecionada === 'TODAS' ? 'Multibancas' : bancaSelecionada
      } · ${provaSelecionada === 'TODAS' ? 'Caderno Personalizado' : provaSelecionada}`;
    iniciarSessaoComQuestoes(questoesProntasParaIniciar, titulo);
  };

  const handleSelecionarResposta = (letra: string) => {
    const questao = questoesEmExecucao[indiceAtual];
    if (!questao) return;
    setRespostas((prev) => {
      if (prev[questao.id] === letra) {
        const novo = { ...prev };
        delete novo[questao.id];
        return novo;
      }
      return { ...prev, [questao.id]: letra };
    });
  };

  const handleAlternarRiscar = (questaoId: string, letra: string) => {
    setAlternativasRiscadas((prev) => {
      const atual = prev[questaoId] || [];
      const existe = atual.includes(letra);
      return {
        ...prev,
        [questaoId]: existe ? atual.filter((l) => l !== letra) : [...atual, letra],
      };
    });
  };

  const handleLimparResposta = () => {
    const questao = questoesEmExecucao[indiceAtual];
    if (!questao) return;
    setRespostas((prev) => {
      const novo = { ...prev };
      delete novo[questao.id];
      return novo;
    });
  };

  const alternarMarcacaoRevisao = (questaoId: string) => {
    setMarcadasRevisao((prev) =>
      prev.includes(questaoId) ? prev.filter((id) => id !== questaoId) : [...prev, questaoId]
    );
  };

  const alternarDisciplina = (discId: string) => {
    setDisciplinasSelecionadas((prev) =>
      prev.includes(discId) ? prev.filter((id) => id !== discId) : [...prev, discId]
    );
  };

  const alternarInclusaoQuestao = (qId: string) => {
    setIdsExcluidosManualmente((prev) =>
      prev.includes(qId) ? prev.filter((id) => id !== qId) : [...prev, qId]
    );
  };

  const handleVoltarAoEstudio = () => {
    setFinalizado(false);
    setSimuladoIniciado(false);
    setResultado(null);
    localStorage.removeItem(SESSION_STORAGE_KEY);
  };

  const minutos = Math.floor(tempoRestanteSegundos / 60);
  const segundos = tempoRestanteSegundos % 60;
  const questaoAtiva = questoesEmExecucao[indiceAtual];
  const totalQuestoes = questoesEmExecucao.length;
  const totalRespondidas = Object.keys(respostas).length;
  const totalEmBranco = totalQuestoes - totalRespondidas;
  const totalMarcadas = marcadasRevisao.length;

  const desempenhoDisciplinas = useMemo(
    () =>
      calcularDesempenhoPorDisciplina(
        questoesEmExecucao.map((q) => ({
          disciplinaId: q.disciplinaId,
          disciplinaNome: q.disciplinaNome,
          respostaUsuario: respostas[q.id] || '',
          gabaritoOficial: q.gabaritoOficial,
          foiAnulada: q.foiAnulada,
        })),
        fatorPenalidadeCustom
      ),
    [questoesEmExecucao, respostas, fatorPenalidadeCustom]
  );

  const treinoCorretivo = useMemo(() => {
    if (!finalizado || questoesEmExecucao.length === 0) return null;

    const questoesComPendencia = questoesEmExecucao.filter((q) => {
      const resp = respostas[q.id];
      return !resp || resp.toUpperCase() !== q.gabaritoOficial.toUpperCase();
    });
    if (questoesComPendencia.length === 0) return null;

    const topicosPrioritarios = new Set(questoesComPendencia.map((q) => q.topicoId));
    const idsJaExibidos = new Set(questoesEmExecucao.map((q) => q.id));
    const poolDoTopico = todasQuestoes.filter((q) => topicosPrioritarios.has(q.topicoId));
    const poolInedito = poolDoTopico.filter((q) => !idsJaExibidos.has(q.id));
    const poolFinal = poolInedito.length >= 5 ? poolInedito : poolDoTopico;
    if (poolFinal.length === 0) return null;

    const quantidade = Math.min(20, Math.max(8, Math.ceil(questoesComPendencia.length * 1.5)));
    const selecao = selecionarQuestoesAdaptativas(
      poolFinal,
      {
        tentativas,
        itensRevisao,
        concursoAtivoId: concursoAtivo.id,
        questoesReferencia: todasQuestoes,
      },
      quantidade
    );

    const nomesTopicos = Array.from(new Set(questoesComPendencia.map((q) => q.topicoNome))).slice(0, 4);
    return {
      questoes: selecao.selecionadas,
      quantidadePendencias: questoesComPendencia.length,
      quantidadeTopicos: topicosPrioritarios.size,
      nomesTopicos,
      estatisticas: selecao.estatisticas,
    };
  }, [
    finalizado,
    questoesEmExecucao,
    respostas,
    todasQuestoes,
    tentativas,
    itensRevisao,
    concursoAtivo.id,
  ]);

  const questoesPreviewBase =
    ordemQuestoes === 'ADAPTATIVA' ? questoesProntasParaIniciar : questoesDisponiveisNoFiltro;

  if (bancoQuestoesCarregando && todasQuestoes.length === 0 && !simuladoIniciado) {
    return (
      <div className="bg-white border border-slate-200 rounded-xl p-8 text-center text-sm text-slate-600">
        Carregando banco de provas sob demanda...
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="border-b border-slate-200 pb-4 flex flex-wrap items-end justify-between gap-3">
        <div>
          <div className="flex items-center gap-2 text-xs text-slate-500 mb-1">
            <span>Estúdio de Simulados Interativos</span>
            <span aria-hidden="true">·</span>
            <span>{todasQuestoes.length.toLocaleString('pt-BR')} questões disponíveis no banco</span>
            {simuladoIniciado && tituloSimuladoAtivo && (
              <>
                <span aria-hidden="true">·</span>
                <span className="font-semibold text-slate-700">{tituloSimuladoAtivo}</span>
              </>
            )}
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            {simuladoIniciado
              ? 'Sala de Prova Interativa'
              : finalizado
              ? 'Boletim de Desempenho & Gabarito Oficial'
              : 'Escolher Prova, Banca & Recortar Caderno Original'}
          </h1>
        </div>

        {(simuladoIniciado || finalizado) && (
          <button
            type="button"
            onClick={handleVoltarAoEstudio}
            className="px-3.5 py-2 text-xs font-semibold text-slate-700 bg-white hover:bg-slate-100 border border-slate-200 rounded-lg transition-colors cursor-pointer"
          >
            Voltar ao Estúdio de Provas
          </button>
        )}
      </div>

      {!simuladoIniciado && !finalizado ? (
        /* ESTÚDIO PRÉ-SIMULADO (4 ABAS) */
        <div className="space-y-6">
          {/* Barra de Abas */}
          <div
            role="tablist"
            aria-label="Modos de criação de simulado"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 p-1.5 bg-slate-100 border border-slate-200 rounded-xl"
          >
            <button
              type="button"
              role="tab"
              aria-selected={abaStudio === 'CADERNOS_LONGOS'}
              onClick={() => {
                setCadernoLongoInicialId(null);
                setAbaStudio('CADERNOS_LONGOS');
              }}
              className={`px-3.5 py-2.5 rounded-lg text-xs font-semibold transition-all flex items-center justify-center gap-2 cursor-pointer ${
                abaStudio === 'CADERNOS_LONGOS'
                  ? 'bg-indigo-600 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-white/60'
              }`}
            >
              <BookOpenText className="w-3.5 h-3.5 shrink-0" />
              <span>1. Cadernos Longos e Recortes Oficiais</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={abaStudio === 'ESCOLHER'}
              onClick={() => setAbaStudio('ESCOLHER')}
              className={`px-3.5 py-2.5 rounded-lg text-xs font-semibold transition-all flex items-center justify-center gap-2 cursor-pointer ${
                abaStudio === 'ESCOLHER'
                  ? 'bg-indigo-600 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-white/60'
              }`}
            >
              <SlidersHorizontal className="w-3.5 h-3.5 shrink-0" />
              <span>2. Escolher Prova & Banca</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={abaStudio === 'PESQUISAR'}
              onClick={() => setAbaStudio('PESQUISAR')}
              className={`px-3.5 py-2.5 rounded-lg text-xs font-semibold transition-all flex items-center justify-center gap-2 cursor-pointer ${
                abaStudio === 'PESQUISAR'
                  ? 'bg-indigo-600 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-white/60'
              }`}
            >
              <Search className="w-3.5 h-3.5 shrink-0" />
              <span>3. Pesquisar na Web & Recortar</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={abaStudio === 'COLAR'}
              onClick={() => setAbaStudio('COLAR')}
              className={`px-3.5 py-2.5 rounded-lg text-xs font-semibold transition-all flex items-center justify-center gap-2 cursor-pointer ${
                abaStudio === 'COLAR'
                  ? 'bg-indigo-600 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-white/60'
              }`}
            >
              <Scissors className="w-3.5 h-3.5 shrink-0" />
              <span>4. Colar & Recortar Caderno</span>
            </button>
          </div>

          {abaStudio === 'CADERNOS_LONGOS' && (
            <CadernoLongoPlayer cadernoInicialId={cadernoLongoInicialId} />
          )}

          {abaStudio === 'ESCOLHER' && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Coluna Esquerda (2/3): Filtros de Prova/Banca + Recorte de Itens */}
              <div className="lg:col-span-2 space-y-6">
                {bannerPreset && (
                  <div className="bg-indigo-600 text-white rounded-xl px-4 py-3 text-xs flex items-center justify-between gap-3">
                    <div>
                      <span className="text-slate-500 block text-[10px] uppercase tracking-wider">
                        Prova carregada do Inventário Oficial
                      </span>
                      <strong className="font-semibold">{bannerPreset}</strong>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setBannerPreset(null);
                        setBancaSelecionada('TODAS');
                        setProvaSelecionada('TODAS');
                        setAnoSelecionado('TODOS');
                        setFormatoSelecionado('TODOS');
                      }}
                      aria-label="Limpar prova pré-selecionada"
                      className="p-1 text-slate-300 hover:text-white rounded cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                )}

                {/* Card de Seleção de Prova, Banca, Ano e Formato */}
                <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-5 shadow-xs">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                    <div>
                      <h2 className="text-base font-bold text-slate-900">
                        Filtros do Caderno Oficial
                      </h2>
                      <p className="text-xs text-slate-500">
                        Monte um simulado exato por banca examinadora, prova aplicada, ano, formato e disciplinas.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setBancaSelecionada('TODAS');
                        setProvaSelecionada('TODAS');
                        setAnoSelecionado('TODOS');
                        setFormatoSelecionado('TODOS');
                        setDisciplinasSelecionadas([]);
                        setIdsExcluidosManualmente([]);
                        setBannerPreset(null);
                      }}
                      className="text-xs font-medium text-slate-500 hover:text-slate-900 hover:underline cursor-pointer"
                    >
                      Limpar filtros
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label htmlFor="filtro-banca-sim" className="text-xs font-semibold text-slate-700 block">
                        Banca Examinadora
                      </label>
                      <select
                        id="filtro-banca-sim"
                        value={bancaSelecionada}
                        onChange={(e) => {
                          setBancaSelecionada(e.target.value);
                          setProvaSelecionada('TODAS');
                          setAnoSelecionado('TODOS');
                          setIdsExcluidosManualmente([]);
                          if (e.target.value.includes('CEBRASPE')) {
                            setFatorPenalidadeCustom(1);
                          } else if (e.target.value !== 'TODAS') {
                            setFatorPenalidadeCustom(0);
                          }
                        }}
                        className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 bg-white text-slate-900 focus:outline-none focus:ring-1 focus:ring-indigo-600"
                      >
                        <option value="TODAS">Todas as Bancas ({opcoesBancas.length})</option>
                        {opcoesBancas.map((b) => (
                          <option key={b} value={b}>
                            {b}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="space-y-1">
                      <label htmlFor="filtro-prova-sim" className="text-xs font-semibold text-slate-700 block">
                        Prova / Órgão de Origem
                      </label>
                      <select
                        id="filtro-prova-sim"
                        value={provaSelecionada}
                        onChange={(e) => {
                          setProvaSelecionada(e.target.value);
                          setAnoSelecionado('TODOS');
                          setIdsExcluidosManualmente([]);
                        }}
                        className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 bg-white text-slate-900 focus:outline-none focus:ring-1 focus:ring-indigo-600"
                      >
                        <option value="TODAS">Todas as Provas ({opcoesProvas.length})</option>
                        {opcoesProvas.map((p) => (
                          <option key={p} value={p}>
                            {p}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="space-y-1">
                      <label htmlFor="filtro-ano-sim" className="text-xs font-semibold text-slate-700 block">
                        Ano da Aplicação
                      </label>
                      <select
                        id="filtro-ano-sim"
                        value={anoSelecionado}
                        onChange={(e) => {
                          setAnoSelecionado(e.target.value);
                          setIdsExcluidosManualmente([]);
                        }}
                        className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 bg-white text-slate-900 focus:outline-none focus:ring-1 focus:ring-indigo-600"
                      >
                        <option value="TODOS">Todos os Anos</option>
                        {opcoesAnos.map((a) => (
                          <option key={a} value={a}>
                            {a}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="space-y-1">
                      <label htmlFor="filtro-formato-sim" className="text-xs font-semibold text-slate-700 block">
                        Formato das Questões
                      </label>
                      <select
                        id="filtro-formato-sim"
                        value={formatoSelecionado}
                        onChange={(e) =>
                          setFormatoSelecionado(
                            e.target.value as 'TODOS' | 'MULTIPLA_ESCOLHA' | 'CERTO_ERRADO'
                          )
                        }
                        className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 bg-white text-slate-900 focus:outline-none focus:ring-1 focus:ring-indigo-600"
                      >
                        <option value="TODOS">Todos os Formatos</option>
                        <option value="MULTIPLA_ESCOLHA">Múltipla Escolha (A–E / A–D)</option>
                        <option value="CERTO_ERRADO">Certo / Errado (Estilo CESPE)</option>
                      </select>
                    </div>
                  </div>

                  {/* Filtro Interativo por Disciplinas */}
                  <div className="space-y-2 pt-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-slate-700">
                        Disciplinas ({disciplinasSelecionadas.length === 0 ? 'Todas' : `${disciplinasSelecionadas.length} selecionadas`})
                      </span>
                      {disciplinasSelecionadas.length > 0 && (
                        <button
                          type="button"
                          onClick={() => setDisciplinasSelecionadas([])}
                          className="text-[11px] text-slate-500 hover:text-slate-900 underline cursor-pointer"
                        >
                          Todas as matérias
                        </button>
                      )}
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {opcoesDisciplinas.map((disc) => {
                        const ativa = disciplinasSelecionadas.includes(disc.id);
                        return (
                          <button
                            key={disc.id}
                            type="button"
                            onClick={() => alternarDisciplina(disc.id)}
                            className={`px-2.5 py-1 rounded-md text-[11px] font-medium border transition-colors cursor-pointer ${
                              ativa
                                ? 'bg-indigo-600 text-white border-indigo-600'
                                : 'bg-white text-slate-700 border-slate-200 hover:border-slate-400'
                            }`}
                          >
                            {disc.nome}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Prévia e Recorte Individual de Itens do Caderno */}
                <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4 shadow-xs">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
                    <div>
                      <h3 className="text-sm font-bold text-slate-900">
                        Recorte de Itens do Caderno ({questoesProntasParaIniciar.length.toLocaleString('pt-BR')} selecionadas de {questoesDisponiveisNoFiltro.length.toLocaleString('pt-BR')})
                      </h3>
                      <p className="text-[11px] text-slate-500">
                        {ordemQuestoes === 'ADAPTATIVA'
                          ? 'A prévia mostra exatamente as questões escolhidas pelo motor adaptativo e o motivo de cada escolha.'
                          : 'Desmarque itens específicos para montar um caderno sob medida mantendo a numeração original.'}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 text-xs">
                      <button
                        type="button"
                        onClick={() => setIdsExcluidosManualmente([])}
                        className="text-slate-600 hover:text-slate-900 underline cursor-pointer"
                      >
                        Marcar todas
                      </button>
                      <span className="text-slate-300">·</span>
                      <button
                        type="button"
                        onClick={() =>
                          setIdsExcluidosManualmente(questoesDisponiveisNoFiltro.map((q) => q.id))
                        }
                        className="text-slate-600 hover:text-slate-900 underline cursor-pointer"
                      >
                        Desmarcar todas
                      </button>
                    </div>
                  </div>

                  {questoesDisponiveisNoFiltro.length === 0 ? (
                    <div className="text-center py-8 text-xs text-slate-500 space-y-2">
                      <p>Nenhuma questão no banco local corresponde a essa combinação de filtros.</p>
                      <button
                        type="button"
                        onClick={() => setAbaStudio('PESQUISAR')}
                        className="px-3.5 py-2 text-xs font-semibold text-white bg-indigo-600 rounded-lg cursor-pointer"
                      >
                        Pesquisar essa prova na Web
                      </button>
                    </div>
                  ) : (
                    <div className="divide-y divide-slate-100 max-h-80 overflow-y-auto pr-1">
                      {questoesPreviewBase.slice(0, limitePreview).map((q) => {
                        const incluida = !idsExcluidosSet.has(q.id);
                        return (
                          <label
                            key={q.id}
                            className="py-2.5 flex items-start gap-3 text-xs cursor-pointer hover:bg-slate-50/80 px-2 rounded-lg"
                          >
                            <input
                              type="checkbox"
                              checked={incluida}
                              onChange={() => alternarInclusaoQuestao(q.id)}
                              className="mt-0.5 rounded border-slate-300 text-slate-900 focus:ring-indigo-600"
                            />
                            <div className="min-w-0 flex-1">
                              <div className="flex flex-wrap items-center gap-1.5 text-[11px] text-slate-500">
                                <span className="font-mono font-bold text-slate-900">Q#{q.numeroOriginal}</span>
                                <span>·</span>
                                <span className="font-semibold text-slate-700">{normalizarNomeBanca(q.banca)}</span>
                                <span>·</span>
                                <span>{q.concursoOrigem} ({q.ano})</span>
                                <span>·</span>
                                <span className="text-slate-600">{q.disciplinaNome}</span>
                                <span>·</span>
                                <span>{q.formato === 'CERTO_ERRADO' ? 'C/E' : 'Múltipla Escolha'}</span>
                              </div>
                              <p className="text-slate-800 line-clamp-2 mt-0.5 leading-relaxed">
                                {q.enunciado}
                              </p>
                              {ordemQuestoes === 'ADAPTATIVA' &&
                                selecaoCaderno.motivosPorQuestao?.[q.id]?.length > 0 && (
                                  <p className="text-[10px] text-indigo-700 mt-1 leading-relaxed">
                                    Prioridade:{' '}
                                    {selecaoCaderno.motivosPorQuestao[q.id].slice(0, 3).join(' · ')}
                                  </p>
                                )}
                            </div>
                          </label>
                        );
                      })}
                      {questoesPreviewBase.length > limitePreview && (
                        <div className="pt-3 pb-1 text-center">
                          <button
                            type="button"
                            onClick={() => setLimitePreview((prev) => prev + 40)}
                            className="px-3.5 py-1.5 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer"
                          >
                            Carregar mais (+40) · exibindo {limitePreview} de{' '}
                            {questoesPreviewBase.length.toLocaleString('pt-BR')}
                          </button>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>

              {/* Coluna Direita (1/3): Regras da Sessão + Botão Iniciar */}
              <div className="space-y-4">
                <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-5 shadow-xs sticky top-20">
                  <div className="border-b border-slate-100 pb-3">
                    <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider block">
                      Resumo do Caderno
                    </span>
                    <div className="mt-1 flex items-baseline justify-between">
                      <span className="text-2xl font-bold text-slate-900 font-mono tabular-nums">
                        {questoesProntasParaIniciar.length}
                      </span>
                      <span className="text-xs text-slate-500">
                        questões · corte {Math.ceil(questoesProntasParaIniciar.length * 0.5)} pts
                      </span>
                    </div>
                  </div>

                  <div className="space-y-3.5 text-xs">
                    <div className="space-y-1">
                      <label htmlFor="sim-qtd-max" className="font-semibold text-slate-700 block">
                        Limite de Questões no Caderno
                      </label>
                      <select
                        id="sim-qtd-max"
                        value={quantidadeMaxima}
                        onChange={(e) => setQuantidadeMaxima(Number(e.target.value))}
                        className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-slate-900"
                      >
                        <option value={5}>Até 5 questões (Sprint)</option>
                        <option value={10}>Até 10 questões</option>
                        <option value={15}>Até 15 questões</option>
                        <option value={25}>Até 25 questões</option>
                        <option value={50}>Até 50 questões (Caderno Padrão)</option>
                        <option value={80}>Até 80 questões (PC / PM / PP)</option>
                        <option value={120}>Até 120 questões (Maratona PF / CESPE)</option>
                      </select>
                    </div>

                    <div className="space-y-1">
                      <label htmlFor="sim-ordem" className="font-semibold text-slate-700 block">
                        Estratégia do Caderno
                      </label>
                      <select
                        id="sim-ordem"
                        value={ordemQuestoes}
                        onChange={(e) => setOrdemQuestoes(e.target.value as 'ADAPTATIVA' | 'ORIGINAL' | 'ALEATORIA')}
                        className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-slate-900"
                      >
                        <option value="ADAPTATIVA">Adaptativa Inteligente (recomendada)</option>
                        <option value="ORIGINAL">Ordem Original do Caderno (Q#)</option>
                        <option value="ALEATORIA">Ordem Embaralhada</option>
                      </select>
                      {ordemQuestoes === 'ADAPTATIVA' && selecaoCaderno.estatisticas && (
                        <div className="bg-indigo-50/70 border border-indigo-100 rounded-lg p-2.5 text-[11px] text-indigo-950 leading-relaxed">
                          <strong className="block mb-0.5">Critério adaptativo transparente:</strong>
                          {selecaoCaderno.estatisticas.revisoesVencidas} revisões vencidas ·{' '}
                          {selecaoCaderno.estatisticas.topicosFragis} de temas frágeis ·{' '}
                          {selecaoCaderno.estatisticas.naoVistas} ainda não vistas ·{' '}
                          {selecaoCaderno.estatisticas.questoesReais} questões reais. O algoritmo evita repetições recentes e diversifica disciplinas.
                        </div>
                      )}
                    </div>

                    <div className="space-y-1">
                      <label htmlFor="sim-duracao" className="font-semibold text-slate-700 block">
                        Tempo Limite de Prova
                      </label>
                      <select
                        id="sim-duracao"
                        value={duracaoMinutos}
                        onChange={(e) => setDuracaoMinutos(Number(e.target.value))}
                        className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-slate-900"
                      >
                        <option value={15}>15 minutos (Treino Relâmpago)</option>
                        <option value={30}>30 minutos (Simulado Rápido)</option>
                        <option value={45}>45 minutos (Recomendado)</option>
                        <option value={60}>60 minutos (Ritmo de Prova)</option>
                        <option value={120}>120 minutos (Maratona)</option>
                      </select>
                    </div>

                    <div className="space-y-1">
                      <label htmlFor="sim-penalidade" className="font-semibold text-slate-700 block">
                        Regra de Penalização
                      </label>
                      <select
                        id="sim-penalidade"
                        value={fatorPenalidadeCustom}
                        onChange={(e) => setFatorPenalidadeCustom(Number(e.target.value))}
                        className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-slate-900"
                      >
                        <option value={1}>CEBRASPE (1 Erro anula 1 Acerto)</option>
                        <option value={0.5}>Moderada (2 Erros anulam 1 Acerto)</option>
                        <option value={0}>Sem Penalidade (FSADU / FGV)</option>
                      </select>
                    </div>

                    <div className="space-y-1.5">
                      <span className="font-semibold text-slate-700 block">Momento do Gabarito</span>
                      <div className="grid grid-cols-2 gap-2">
                        <button
                          type="button"
                          onClick={() => setModoCorrecao('AO_FINAL')}
                          className={`p-2 rounded-lg border text-center font-medium transition-colors cursor-pointer ${
                            modoCorrecao === 'AO_FINAL'
                              ? 'border-indigo-600 bg-indigo-600 text-white'
                              : 'border-slate-200 text-slate-600 hover:border-slate-300'
                          }`}
                        >
                          Ao Final
                        </button>
                        <button
                          type="button"
                          onClick={() => setModoCorrecao('IMEDIATA')}
                          className={`p-2 rounded-lg border text-center font-medium transition-colors cursor-pointer ${
                            modoCorrecao === 'IMEDIATA'
                              ? 'border-indigo-600 bg-indigo-600 text-white'
                              : 'border-slate-200 text-slate-600 hover:border-slate-300'
                          }`}
                        >
                          Imediato
                        </button>
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    disabled={questoesProntasParaIniciar.length === 0}
                    onClick={handleIniciarDoMontador}
                    className="w-full px-5 py-3 text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 disabled:opacity-40 rounded-lg transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>Iniciar Simulado Interativo</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          )}

          {abaStudio === 'PESQUISAR' && (
            <RecortadorProvaPanel
              modo="PESQUISAR"
              onIniciarSimuladoRecortado={(lista, titulo) =>
                iniciarSessaoComQuestoes(lista, titulo)
              }
              onTrocarParaColar={() => setAbaStudio('COLAR')}
            />
          )}

          {abaStudio === 'COLAR' && (
            <RecortadorProvaPanel
              modo="COLAR"
              onIniciarSimuladoRecortado={(lista, titulo) =>
                iniciarSessaoComQuestoes(lista, titulo)
              }
            />
          )}
        </div>
      ) : !finalizado && questaoAtiva ? (
        /* SALA DE PROVA / SIMULADO INTERATIVO EM ANDAMENTO */
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Barra compacta sticky de prova — mobile: timer, progresso e entrega sempre visíveis */}
          <div className="lg:hidden sticky top-[7.9rem] z-30 -mt-2">
            <div className="flex items-center justify-between gap-2 bg-white/95 backdrop-blur border border-slate-200 rounded-xl px-3 py-2 shadow-md">
              <span
                className={`flex items-center gap-1.5 text-sm font-mono font-bold tabular-nums ${
                  tempoRestanteSegundos < 300
                    ? 'text-rose-600'
                    : tempoRestanteSegundos < 600
                    ? 'text-amber-600'
                    : 'text-slate-900'
                }`}
              >
                <Clock className="w-4 h-4" />
                {String(minutos).padStart(2, '0')}:{String(segundos).padStart(2, '0')}
              </span>
              <span className="text-[11px] font-semibold text-slate-600 font-mono tabular-nums">
                {totalRespondidas}/{totalQuestoes} resp.
              </span>
              <button
                type="button"
                onClick={() => setModalConfirmacaoAberto(true)}
                className="px-3 py-1.5 text-[11px] font-bold text-rose-700 bg-rose-50 hover:bg-rose-100 border border-rose-200 rounded-lg transition-colors cursor-pointer"
              >
                Entregar
              </button>
            </div>
          </div>

          {/* Coluna da Questão Principal (75%) */}
          <div className="lg:col-span-3 bg-white border border-slate-200 rounded-xl p-6 shadow-xs space-y-6">
            {/* Cabeçalho Modo Caderno Oficial (quando ativado) */}
            {modoCadernoOficial && (
              <div className="bg-slate-50 border border-slate-200 rounded-lg px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-700 font-mono">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-bold text-slate-900 uppercase">CADERNO OFICIAL</span>
                  <span>·</span>
                  <span>{questaoAtiva.banca}</span>
                  <span>·</span>
                  <span>{questaoAtiva.concursoOrigem} ({questaoAtiva.ano})</span>
                  <span>·</span>
                  <span>Q#{questaoAtiva.numeroOriginal}</span>
                </div>
                <span className="text-slate-500">{questaoAtiva.cargoOrigem}</span>
              </div>
            )}

            {/* Barra de Status do Item */}
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100 text-xs">
              <div className="flex items-center gap-2 text-slate-600">
                <span className="font-bold text-slate-900 text-sm font-mono tabular-nums">
                  Item {indiceAtual + 1} de {totalQuestoes}
                </span>
                <span aria-hidden="true">·</span>
                <span className="font-medium text-slate-800">{questaoAtiva.disciplinaNome}</span>
                <span aria-hidden="true">·</span>
                <span className="text-slate-500">{questaoAtiva.topicoNome}</span>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setModoCadernoOficial((prev) => !prev)}
                  className={`px-2.5 py-1 rounded text-xs font-medium inline-flex items-center gap-1.5 border transition-colors cursor-pointer ${
                    modoCadernoOficial
                      ? 'bg-indigo-600 text-white border-indigo-600'
                      : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>{modoCadernoOficial ? 'Modo Caderno' : 'Modo Limpo'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => alternarMarcacaoRevisao(questaoAtiva.id)}
                  className={`px-2.5 py-1 rounded text-xs font-medium inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                    marcadasRevisao.includes(questaoAtiva.id)
                      ? 'bg-amber-100 text-amber-900 border border-amber-300'
                      : 'bg-slate-100 hover:bg-slate-200 text-slate-600'
                  }`}
                  title="Marcar questão para revisar antes de submeter"
                >
                  <Flag className="w-3.5 h-3.5" />
                  <span>
                    {marcadasRevisao.includes(questaoAtiva.id) ? 'Marcada p/ Revisão' : 'Revisar'}
                  </span>
                </button>

                {respostas[questaoAtiva.id] && (
                  <button
                    type="button"
                    onClick={handleLimparResposta}
                    className="px-2 py-1 text-xs text-slate-500 hover:text-slate-800 hover:underline cursor-pointer"
                    title="Deixar em branco para evitar penalidade"
                  >
                    Deixar em Branco
                  </button>
                )}
              </div>
            </div>

            {/* Texto-Base Contextual (se existir) */}
            {questaoAtiva.textoBase && (
              <div className="bg-slate-50 p-4 rounded-lg border border-slate-200 text-xs text-slate-700 leading-relaxed font-serif whitespace-pre-line">
                <strong className="font-sans text-slate-900 block mb-1">Texto de Apoio:</strong>
                {questaoAtiva.textoBase}
              </div>
            )}

            {questaoAtiva.imagemBaseUrl && (
              <figure className="rounded-lg border border-slate-200 bg-white p-3">
                <img
                  src={questaoAtiva.imagemBaseUrl}
                  alt={questaoAtiva.imagemBaseAlt || 'Figura oficial associada à questão'}
                  className="mx-auto max-w-full object-contain"
                  loading="lazy"
                />
                {questaoAtiva.imagemBaseAlt && (
                  <figcaption className="mt-2 text-center text-[11px] text-slate-500">{questaoAtiva.imagemBaseAlt}</figcaption>
                )}
              </figure>
            )}

            {/* Enunciado Oficial */}
            <div
              className={`text-sm font-medium text-slate-900 leading-relaxed whitespace-pre-line ${
                modoCadernoOficial ? 'font-serif text-[15px]' : ''
              }`}
            >
              {questaoAtiva.enunciado}
            </div>

            {/* Alternativas com ferramenta de Riscar / Tachar Distratores */}
            <div className="space-y-2.5">
              {questaoAtiva.alternativas?.map((alt) => {
                const selecionada = respostas[questaoAtiva.id] === alt.letra;
                const riscada = (alternativasRiscadas[questaoAtiva.id] || []).includes(alt.letra);
                const ehCorreta = alt.letra.toUpperCase() === questaoAtiva.gabaritoOficial.toUpperCase();
                const mostrarCorrecaoImediata = modoCorrecao === 'IMEDIATA' && selecionada;

                let estilo = 'border-slate-200 hover:border-slate-300 bg-white text-slate-800';
                if (selecionada) {
                  estilo = 'border-indigo-600 bg-slate-50 ring-1 ring-indigo-600 font-medium text-slate-900';
                }
                if (mostrarCorrecaoImediata) {
                  estilo = ehCorreta
                    ? 'border-emerald-500 bg-emerald-50 text-emerald-950 font-medium'
                    : 'border-rose-500 bg-rose-50 text-rose-950';
                }

                return (
                  <div key={alt.letra} className="flex items-stretch gap-2">
                    <button
                      type="button"
                      onClick={() => handleSelecionarResposta(alt.letra)}
                      className={`flex-1 text-left p-3.5 rounded-lg border transition-all text-xs flex items-start gap-3 cursor-pointer ${estilo}`}
                    >
                      <span
                        className={`w-6 h-6 rounded-md flex items-center justify-center font-bold text-xs shrink-0 font-mono ${
                          selecionada ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-700'
                        }`}
                      >
                        {alt.letra}
                      </span>
                      <span
                        className={`pt-0.5 leading-relaxed flex-1 ${
                          riscada ? 'line-through opacity-45' : ''
                        }`}
                      >
                        {alt.texto}
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleAlternarRiscar(questaoAtiva.id, alt.letra)}
                      aria-label={
                        riscada
                          ? `Desfazer risco na alternativa ${alt.letra}`
                          : `Riscar alternativa ${alt.letra}`
                      }
                      title={riscada ? 'Remover risco' : 'Riscar / eliminar alternativa'}
                      className={`px-2.5 rounded-lg border transition-colors flex items-center justify-center shrink-0 cursor-pointer ${
                        riscada
                          ? 'bg-rose-50 border-rose-200 text-rose-700'
                          : 'bg-white border-slate-200 text-slate-500 hover:text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      <Strikethrough className="w-3.5 h-3.5" />
                    </button>
                  </div>
                );
              })}
            </div>

            {/* Feedback imediato no Modo Estudo */}
            {modoCorrecao === 'IMEDIATA' && respostas[questaoAtiva.id] && (
              <div className="space-y-2">
                <div className="text-xs font-semibold text-slate-900">
                  Gabarito: {questaoAtiva.gabaritoOficial} · Comentário pedagógico
                </div>
                <QuestionExplanation questao={questaoAtiva} compact />
              </div>
            )}

            {/* Barra de Navegação Inferior */}
            <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
              <button
                type="button"
                disabled={indiceAtual === 0}
                onClick={() => setIndiceAtual((prev) => Math.max(0, prev - 1))}
                className="px-3.5 py-1.5 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded disabled:opacity-30 inline-flex items-center gap-1 cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" /> Anterior
              </button>

              <button
                type="button"
                onClick={() => setModalConfirmacaoAberto(true)}
                className="px-4 py-2 text-xs font-bold text-rose-700 bg-rose-50 hover:bg-rose-100 border border-rose-200 rounded-lg transition-colors cursor-pointer"
              >
                Entregar Simulado
              </button>

              <button
                type="button"
                disabled={indiceAtual === totalQuestoes - 1}
                onClick={() => setIndiceAtual((prev) => Math.min(totalQuestoes - 1, prev + 1))}
                className="px-4 py-1.5 text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-700 rounded disabled:opacity-30 inline-flex items-center gap-1 cursor-pointer"
              >
                Próxima <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Coluna Lateral: Cronômetro & Cartão de Respostas Digital (25%) */}
          <div className="space-y-4">
            <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-xs text-center space-y-2">
              <div className="flex items-center justify-between text-xs text-slate-500">
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" /> Tempo Restante
                </span>
                <button
                  type="button"
                  onClick={() => setEmPausa(!emPausa)}
                  aria-label={emPausa ? 'Retomar cronômetro' : 'Pausar cronômetro'}
                  className="text-xs text-slate-500 hover:text-slate-800 p-1 cursor-pointer"
                >
                  {emPausa ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
                </button>
              </div>

              <div
                className={`text-3xl font-bold font-mono tabular-nums ${
                  tempoRestanteSegundos < 300
                    ? 'text-rose-600'
                    : tempoRestanteSegundos < 600
                    ? 'text-amber-600'
                    : 'text-slate-900'
                }`}
              >
                {String(minutos).padStart(2, '0')}:{String(segundos).padStart(2, '0')}
              </div>

              {emPausa && (
                <span className="text-[11px] font-semibold text-amber-700 bg-amber-50 px-2 py-0.5 rounded block">
                  Prova Pausada
                </span>
              )}
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-xs space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-slate-900">Cartão de Respostas</span>
                <span className="text-slate-500 font-mono tabular-nums text-[11px]">
                  {totalRespondidas}/{totalQuestoes}
                </span>
              </div>

              <div className="grid grid-cols-5 gap-1.5 text-xs max-h-72 overflow-y-auto p-1">
                {questoesEmExecucao.map((q, idx) => {
                  const respondida = !!respostas[q.id];
                  const marcada = marcadasRevisao.includes(q.id);
                  const atual = idx === indiceAtual;

                  let estiloBotao = 'bg-slate-100 text-slate-600 hover:bg-slate-200';
                  if (atual) {
                    estiloBotao = 'ring-2 ring-indigo-600 bg-indigo-600 text-white font-bold';
                  } else if (marcada) {
                    estiloBotao = 'bg-amber-100 text-amber-900 border border-amber-300 font-bold';
                  } else if (respondida) {
                    estiloBotao = 'bg-emerald-100 text-emerald-800 border border-emerald-300 font-medium';
                  }

                  return (
                    <button
                      key={q.id}
                      type="button"
                      onClick={() => setIndiceAtual(idx)}
                      className={`h-8 rounded text-xs font-mono transition-all flex items-center justify-center relative cursor-pointer ${estiloBotao}`}
                      title={`Item ${idx + 1}${respondida ? ` (${respostas[q.id]})` : ' (Em branco)'}`}
                    >
                      <span>{idx + 1}</span>
                    </button>
                  );
                })}
              </div>

              <div className="pt-2 border-t border-slate-100 text-[11px] text-slate-500 space-y-1">
                <div className="flex items-center justify-between">
                  <span>Respondidas</span>
                  <strong className="text-slate-900 font-mono tabular-nums">{totalRespondidas}</strong>
                </div>
                <div className="flex items-center justify-between">
                  <span>Para Revisar</span>
                  <strong className="text-amber-800 font-mono tabular-nums">{totalMarcadas}</strong>
                </div>
                <div className="flex items-center justify-between">
                  <span>Em Branco</span>
                  <strong className="text-slate-600 font-mono tabular-nums">{totalEmBranco}</strong>
                </div>
              </div>
            </div>

            {fatorPenalidadeCustom > 0 && (
              <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 text-[11px] text-amber-800 space-y-1">
                <strong className="block font-semibold">Penalidade Ativa ({fatorPenalidadeCustom}x):</strong>
                <p>
                  Cada resposta incorreta desconta {fatorPenalidadeCustom} ponto. Use o botão de riscar
                  alternativas ou deixe em branco em caso de dúvida total.
                </p>
              </div>
            )}
          </div>

          {/* Modal de Confirmação de Entrega */}
          {modalConfirmacaoAberto && (
            <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4">
              <div
                role="dialog"
                aria-modal="true"
                aria-labelledby="titulo-confirmar-entrega"
                className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-200 space-y-5"
              >
                <div className="space-y-1.5">
                  <h3 id="titulo-confirmar-entrega" className="text-base font-bold text-slate-900">
                    Confirmar Entrega do Caderno?
                  </h3>
                  <p className="text-xs text-slate-600">
                    Revise o resumo do seu preenchimento antes de fechar o gabarito oficial:
                  </p>
                </div>

                <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 text-xs space-y-2 font-mono">
                  <div className="flex justify-between">
                    <span className="text-slate-600 font-sans">Itens Respondidos:</span>
                    <strong className="text-emerald-700">{totalRespondidas} de {totalQuestoes}</strong>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600 font-sans">Itens em Branco:</span>
                    <strong className="text-slate-700">{totalEmBranco}</strong>
                  </div>
                  {totalMarcadas > 0 && (
                    <div className="flex justify-between">
                      <span className="text-slate-600 font-sans">Marcados para Revisão:</span>
                      <strong className="text-amber-700">{totalMarcadas} pendentes</strong>
                    </div>
                  )}
                </div>

                <div className="flex items-center justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setModalConfirmacaoAberto(false)}
                    className="px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"
                  >
                    Voltar à Prova
                  </button>
                  <button
                    type="button"
                    onClick={handleFinalizarSimuladoDirect}
                    className="px-4 py-2 text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg transition-colors cursor-pointer"
                  >
                    Confirmar e Submeter
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      ) : (
        /* BOLETIM DE DESEMPENHO OFICIAL (PÓS-PROVA) */
        <div className="max-w-4xl mx-auto space-y-6">
          <div className="bg-white border border-slate-200 rounded-xl p-8 shadow-xs space-y-6">
            <div className="text-center space-y-2">
              <div
                className={`w-14 h-14 rounded-2xl mx-auto flex items-center justify-center ${
                  resultado?.aprovado ? 'bg-emerald-50 text-emerald-600' : 'bg-amber-50 text-amber-600'
                }`}
              >
                {resultado?.aprovado ? (
                  <CheckCircle2 className="w-8 h-8" />
                ) : (
                  <AlertCircle className="w-8 h-8" />
                )}
              </div>
              <h2 className="text-2xl font-bold text-slate-900">
                {resultado?.aprovado ? 'Aprovado na Prova Objetiva!' : 'Simulado Finalizado'}
              </h2>
              <p className="text-xs text-slate-600 max-w-md mx-auto">
                {resultado?.mensagemCriterio}
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 text-center">
                <span className="text-slate-500 block mb-1">Acertos Brutos</span>
                <span className="text-2xl font-bold text-emerald-700 font-mono tabular-nums">
                  +{resultado?.totalAcertos}
                </span>
                <span className="text-slate-500 block text-[11px] mt-0.5">
                  de {resultado?.totalQuestoes} itens
                </span>
              </div>

              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 text-center">
                <span className="text-slate-500 block mb-1">Penalidade</span>
                <span className="text-2xl font-bold text-rose-700 font-mono tabular-nums">
                  -{resultado?.penalidadeTotal}
                </span>
                <span className="text-slate-500 block text-[11px] mt-0.5">
                  {resultado?.totalErros} erros computados
                </span>
              </div>

              <div className="bg-indigo-600 text-white p-4 rounded-xl text-center">
                <span className="text-slate-300 block mb-1">Nota Líquida Final</span>
                <span className="text-2xl font-bold text-amber-300 font-mono tabular-nums">
                  {resultado?.pontosLiquidos}
                </span>
                <span className="text-slate-300 block text-[11px] mt-0.5">
                  Corte: {Math.ceil((resultado?.totalQuestoes || 0) * 0.5)} pts
                </span>
              </div>

              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 text-center">
                <span className="text-slate-500 block mb-1">Aproveitamento</span>
                <span className="text-2xl font-bold text-indigo-700 font-mono tabular-nums">
                  {resultado?.percentualAproveitamento}%
                </span>
                <span className="text-slate-500 block text-[11px] mt-0.5">
                  Tempo: {Math.max(1, Math.round(tempoGastoSegundos / 60))} min
                </span>
              </div>
            </div>

            {/* Plano corretivo imediato */}
            {treinoCorretivo && treinoCorretivo.questoes.length > 0 && (
              <div className="pt-4 border-t border-slate-200">
                <div className="bg-indigo-50 border border-indigo-100 rounded-xl p-4 flex flex-wrap items-center justify-between gap-3">
                  <div className="space-y-1 max-w-xl">
                    <h3 className="text-sm font-bold text-indigo-950">
                      Plano corretivo recomendado agora
                    </h3>
                    <p className="text-xs text-indigo-900 leading-relaxed">
                      Você teve {treinoCorretivo.quantidadePendencias} pendências em{' '}
                      {treinoCorretivo.quantidadeTopicos}{' '}
                      {treinoCorretivo.quantidadeTopicos === 1 ? 'tema' : 'temas'}
                      {treinoCorretivo.nomesTopicos.length > 0
                        ? ` — incluindo ${treinoCorretivo.nomesTopicos.join(', ')}`
                        : ''}
                      . O próximo treino prioriza esses tópicos, evita repetir imediatamente as questões vistas e reforça itens ainda não medidos.
                    </p>
                    <p className="text-[11px] text-indigo-700">
                      Caderno sugerido: {treinoCorretivo.questoes.length} questões ·{' '}
                      {treinoCorretivo.estatisticas.naoVistas} inéditas ·{' '}
                      {treinoCorretivo.estatisticas.revisoesVencidas} revisões vencidas.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      iniciarSessaoComQuestoes(
                        treinoCorretivo.questoes,
                        'Treino Corretivo Adaptativo'
                      )
                    }
                    className="px-4 py-2.5 text-xs font-bold text-white bg-indigo-700 hover:bg-indigo-800 rounded-lg transition-colors cursor-pointer shrink-0"
                  >
                    Iniciar treino corretivo
                  </button>
                </div>
              </div>
            )}

            {/* Desempenho por Disciplina */}
            {desempenhoDisciplinas.length > 0 && (
              <div className="pt-4 border-t border-slate-200 space-y-2.5">
                <div className="flex items-center justify-between text-xs">
                  <h3 className="font-bold text-slate-900 uppercase tracking-wider text-[11px]">
                    Desempenho por Disciplina
                  </h3>
                  <span className="text-[11px] text-slate-500">
                    {desempenhoDisciplinas.length}{' '}
                    {desempenhoDisciplinas.length === 1 ? 'matéria avaliada' : 'matérias avaliadas'}
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                  {desempenhoDisciplinas.map((disc) => (
                    <div
                      key={disc.disciplinaId}
                      className="p-3 rounded-lg border border-slate-200 bg-slate-50/70 space-y-1.5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-semibold text-slate-900 truncate">
                          {disc.disciplinaNome}
                        </span>
                        <span
                          className={`font-mono font-bold tabular-nums shrink-0 ${
                            disc.percentual >= 70
                              ? 'text-emerald-700'
                              : disc.percentual >= 50
                              ? 'text-amber-700'
                              : 'text-rose-700'
                          }`}
                        >
                          {disc.percentual}%
                        </span>
                      </div>
                      <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full ${
                            disc.percentual >= 70
                              ? 'bg-emerald-600'
                              : disc.percentual >= 50
                              ? 'bg-amber-500'
                              : 'bg-rose-600'
                          }`}
                          style={{ width: `${Math.min(100, Math.max(0, disc.percentual))}%` }}
                        />
                      </div>
                      <div className="flex items-center justify-between text-[11px] text-slate-500 font-mono tabular-nums">
                        <span>
                          {disc.acertos}✓ · {disc.erros}✗ · {disc.emBranco} br. ({disc.totalQuestoes} q.)
                        </span>
                        <span className="font-semibold text-slate-700">
                          {disc.pontosLiquidos} pts líq.
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-xs text-slate-500">
                <Sparkles className="w-4 h-4 text-amber-500" />
                <span>Desempenho registrado no Painel, Revisão SM-2 e Caderno de Erros.</span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => iniciarSessaoComQuestoes(questoesEmExecucao, tituloSimuladoAtivo)}
                  className="px-4 py-2 text-xs font-semibold text-slate-900 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" /> Refazer Este Caderno
                </button>
                <button
                  type="button"
                  onClick={handleVoltarAoEstudio}
                  className="px-4 py-2 text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg transition-colors cursor-pointer"
                >
                  Escolher Outra Prova
                </button>
              </div>
            </div>
          </div>

          {/* Gabarito Comentado */}
          <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-xs space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
              <div>
                <h3 className="text-base font-bold text-slate-900">
                  Gabarito Oficial Comentado
                </h3>
                <p className="text-xs text-slate-500">
                  Fundamentação legal, jurisprudência e padrão de pegadinhas explorado em cada item.
                </p>
              </div>

              <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg text-xs">
                {(['TODAS', 'ERRADAS', 'ACERTOS', 'BRANCO'] as const).map((f) => (
                  <button
                    key={f}
                    type="button"
                    onClick={() => setFiltroGabarito(f)}
                    className={`px-2.5 py-1 rounded font-medium transition-colors cursor-pointer ${
                      filtroGabarito === f
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {f === 'TODAS'
                      ? `Todas (${totalQuestoes})`
                      : f === 'ERRADAS'
                      ? `Erradas (${resultado?.totalErros ?? 0})`
                      : f === 'ACERTOS'
                      ? `Acertos (${resultado?.totalAcertos ?? 0})`
                      : `Em Branco (${resultado?.totalEmBranco ?? 0})`}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              {questoesEmExecucao
                .filter((q) => {
                  const resp = respostas[q.id];
                  const acertou = resp && resp.toUpperCase() === q.gabaritoOficial.toUpperCase();
                  if (filtroGabarito === 'ACERTOS') return acertou;
                  if (filtroGabarito === 'ERRADAS') return resp && !acertou;
                  if (filtroGabarito === 'BRANCO') return !resp;
                  return true;
                })
                .map((q, idx) => {
                  const resp = respostas[q.id];
                  const acertou = resp && resp.toUpperCase() === q.gabaritoOficial.toUpperCase();
                  const emBranco = !resp;
                  const tentativaRegistrada = tentativas.find((t) => t.questaoId === q.id);
                  const tipoErroAtual = tentativaRegistrada?.tipoErro;

                  return (
                    <div
                      key={q.id}
                      className="border border-slate-200 rounded-xl p-5 space-y-4 hover:border-slate-300 transition-colors"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs pb-3 border-b border-slate-100">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-bold text-slate-900">Item #{idx + 1}</span>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono text-slate-600">Q#{q.numeroOriginal}</span>
                          <span aria-hidden="true">·</span>
                          <span className="text-slate-700 font-medium">{q.banca}</span>
                          <span aria-hidden="true">·</span>
                          <span className="text-slate-500">{q.disciplinaNome}</span>
                        </div>

                        <div>
                          {acertou ? (
                            <span className="text-emerald-700 font-semibold inline-flex items-center gap-1">
                              <Check className="w-3.5 h-3.5" /> +1 ponto líquido
                            </span>
                          ) : emBranco ? (
                            <span className="text-slate-500 font-medium">
                              0 pontos (em branco)
                            </span>
                          ) : (
                            <span className="text-rose-700 font-semibold inline-flex items-center gap-1">
                              <XCircle className="w-3.5 h-3.5" />
                              {fatorPenalidadeCustom > 0
                                ? `-${fatorPenalidadeCustom} ponto`
                                : '0 pontos'}
                            </span>
                          )}
                        </div>
                      </div>

                      {q.imagemBaseUrl && (
                        <figure className="rounded-lg border border-slate-200 bg-white p-2">
                          <img
                            src={q.imagemBaseUrl}
                            alt={q.imagemBaseAlt || 'Figura oficial associada à questão'}
                            className="mx-auto max-w-full object-contain"
                            loading="lazy"
                          />
                        </figure>
                      )}

                      <div className="text-xs text-slate-900 leading-relaxed font-medium whitespace-pre-line">
                        {q.enunciado}
                      </div>

                      <div className="bg-slate-50 p-3 rounded-lg border border-slate-200 text-xs flex flex-wrap items-center gap-4">
                        <div>
                          <span className="text-slate-500 mr-1.5">Sua Resposta:</span>
                          <strong className={resp ? (acertou ? 'text-emerald-700' : 'text-rose-700') : 'text-slate-600'}>
                            {resp ? `Opção ${resp}` : 'Em Branco'}
                          </strong>
                        </div>
                        <div>
                          <span className="text-slate-500 mr-1.5">Gabarito Oficial:</span>
                          <strong className="text-emerald-700">Opção {q.gabaritoOficial}</strong>
                        </div>
                        {resp && !acertou && (
                          <label className="flex items-center gap-1.5 text-slate-600">
                            <span>Motivo do erro:</span>
                            <select
                              value={tipoErroAtual || 'FALTA_CONHECIMENTO'}
                              onChange={(e) =>
                                atualizarTipoErroTentativa(
                                  q.id,
                                  e.target.value as TipoErroClassificacao
                                )
                              }
                              className="text-xs font-medium px-2 py-1 rounded bg-white border border-slate-300 text-slate-800 focus:outline-none"
                            >
                              <option value="FALTA_CONHECIMENTO">Falta de Conhecimento</option>
                              <option value="DESATENCAO">Desatenção / Pegadinha</option>
                              <option value="INTERPRETACAO">Erro de Interpretação</option>
                              <option value="CONFUSAO_CONCEITUAL">Confusão entre Conceitos</option>
                              <option value="ESQUECIMENTO">Esquecimento</option>
                              <option value="FALTA_TEMPO">Falta de Tempo</option>
                              <option value="CHUTE">Chute</option>
                            </select>
                          </label>
                        )}
                      </div>

                      <QuestionExplanation
                        questao={q}
                        tipoErro={tipoErroAtual}
                        compact
                        mostrarAcoes={false}
                      />
                    </div>
                  );
                })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
