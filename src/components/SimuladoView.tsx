import React, { useState, useEffect, useEffectEvent, useMemo, useCallback, useRef } from 'react';
import { DialogoUI } from './DialogoUI';
import { useApp } from '../context/AppContext';
import {
  avaliarSimulado,
  calcularCorteProporcional,
  calcularDesempenhoPorDisciplina,
  ResultadoSimuladoCalculado,
} from '../utils/scoring';
import {
  filtrarQuestoesParaSimulado,
  normalizarNomeBanca,
  obterGrupoProvaOrigem,
} from '../utils/examClipper';
import { ordenarPorRelevancia } from '../utils/ordemQuestoes';
import { montarSimuladoAdaptativo } from '../utils/adaptiveSimulado';
import { calcularRaioXPosSimulado } from '../utils/simuladoQuestoesIntelligence';
import { resumirCartaoResposta } from '../utils/simuladoCartao';
import { AlternativasCorrigidas, EnunciadoQuestao, ProcedenciaQuestao, TextoProva } from './QuestaoConteudo';
import { QuestionExplanation } from './QuestionExplanation';
import { RecortadorProvaPanel } from './RecortadorProvaPanel';
import { CadernoLongoPlayer } from './CadernoLongoPlayer';
import { BarraProvaMovel } from './BarraProvaMovel';
import { useTopoDaQuestao } from '../hooks/useTopoDaQuestao';
import type { Concurso, Questao } from '../types';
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
  ExternalLink,
  Target,
} from 'lucide-react';

import { chaveAluno } from '../utils/studentStorage';

const formatoDoEdital = (concurso: Concurso) =>
  concurso.formatoProva.startsWith('Certo') ? 'CERTO_ERRADO' as const : 'MULTIPLA_ESCOLHA' as const;
const rotuloDuracao = (min: number) =>
  min < 60 ? `${min} min` : `${Math.floor(min / 60)}h${min % 60 ? String(min % 60).padStart(2, '0') : ''}`;

/** Com pesos, um erro anula um acerto da mesma matéria, e não um ponto fixo. */
const textoDoDesconto = (fator: number, pesos?: Record<string, number>) =>
  !pesos ? `cada erro desconta ${fator.toLocaleString('pt-BR')} ponto`
    : fator === 1 ? 'cada erro desconta o valor da própria questão'
    : `cada erro desconta ${fator.toLocaleString('pt-BR')} do valor da questão`;

const penalidadeDoEdital = ({ regrasPontuacao }: Concurso) =>
  regrasPontuacao.temPenalizacaoErro ? regrasPontuacao.fatorPenalizacao : 0;

interface SimuladoSessionData {
  notaCorte?: number;
  pesos?: Record<string, number>;
  tituloSimulado: string;
  tempoRestanteSegundos: number;
  tempoTotalSegundos: number;
  questoes: Questao[];
  indiceAtual: number;
  respostas: Record<string, string>;
  temposPorQuestao?: Record<string, number>;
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
  const SESSION_STORAGE_KEY = chaveAluno(useApp().uid, 'simulado');
  const {
    concursoAtivo,
    todasQuestoes,
    bancoQuestoesCarregando,
    tentativas,
    registrarResultadoSimulado,
    simuladoPreset,
    setSimuladoPreset,
    abrirQuestoesComFiltro,
  } = useApp();

  // Abas do Estúdio de Provas
  const [abaStudio, setAbaStudio] = useState<AbaStudio>('ESCOLHER');
  const [cadernoLongoInicialId, setCadernoLongoInicialId] = useState<string | null>(null);
  const totalDoEdital = concursoAtivo.regrasPontuacao.totalQuestoes;
  const opcoesTotal = [...[20, 30, 45, 60].filter((n) => n < totalDoEdital), totalDoEdital];
  const [totalEscolhido, setTotalAdaptativo] = useState<number>(30);
  const totalAdaptativo = opcoesTotal.includes(totalEscolhido) ? totalEscolhido : totalDoEdital;
  const [concursoSoDaBanca, setConcursoSoDaBanca] = useState<string | null>(null);
  const soDaBanca = concursoSoDaBanca === concursoAtivo.id;

  // Filtros do Montador (Escolher Prova & Banca)
  const [bancaSelecionada, setBancaSelecionada] = useState<string>('TODAS');
  const [provaSelecionada, setProvaSelecionada] = useState<string>('TODAS');
  const [anoSelecionado, setAnoSelecionado] = useState<string>('TODOS');
  const [formatoSelecionado, setFormatoSelecionado] =
    useState<'TODOS' | 'MULTIPLA_ESCOLHA' | 'CERTO_ERRADO'>(() => formatoDoEdital(concursoAtivo));
  const [soDoEdital, setSoDoEdital] = useState(true);
  const [disciplinasSelecionadas, setDisciplinasSelecionadas] = useState<string[]>([]);
  const [ordemQuestoes, setOrdemQuestoes] = useState<'ORIGINAL' | 'ALEATORIA'>('ORIGINAL');
  const [quantidadeMaxima, setQuantidadeMaxima] = useState<number>(15);
  const [idsExcluidosManualmente, setIdsExcluidosManualmente] = useState<string[]>([]);
  const [limitePreview, setLimitePreview] = useState<number>(40);
  const [bannerPreset, setBannerPreset] = useState<string | null>(null);

  const [penalidadeMontador, setPenalidadeMontador] = useState<number>(() => penalidadeDoEdital(concursoAtivo));

  // Trocar de concurso no meio da tela refaz os filtros para o novo edital.
  const [concursoDosFiltros, setConcursoDosFiltros] = useState(concursoAtivo.id);
  if (concursoDosFiltros !== concursoAtivo.id) {
    setConcursoDosFiltros(concursoAtivo.id);
    setBancaSelecionada('TODAS');
    setProvaSelecionada('TODAS');
    setAnoSelecionado('TODOS');
    setFormatoSelecionado(formatoDoEdital(concursoAtivo));
    setPenalidadeMontador(penalidadeDoEdital(concursoAtivo));
    setDisciplinasSelecionadas([]);
    setIdsExcluidosManualmente([]);
  }

  // Configurações de execução
  const [duracaoMinutos, setDuracaoMinutos] = useState<number>(45);
  const [fatorPenalidadeCustom, setFatorPenalidadeCustom] = useState(penalidadeMontador);
  const [modoCorrecao, setModoCorrecao] = useState<'AO_FINAL' | 'IMEDIATA'>('AO_FINAL');

  // Estados da Sala de Prova em andamento
  const [simuladoIniciado, setSimuladoIniciado] = useState(false);
  const [notaCorte, setNotaCorte] = useState(0);
  const [pesos, setPesos] = useState<Record<string, number> | undefined>();
  const entregue = useRef(false);
  const [questoesEmExecucao, setQuestoesEmExecucao] = useState<Questao[]>([]);
  const [tituloSimuladoAtivo, setTituloSimuladoAtivo] = useState<string>('');
  const [tempoRestanteSegundos, setTempoRestanteSegundos] = useState(2700);
  const [tempoTotalSegundos, setTempoTotalSegundos] = useState(2700);
  const [emPausa, setEmPausa] = useState(false);
  const [indiceAtual, setIndiceAtual] = useState(0);
  const [respostas, setRespostas] = useState<Record<string, string>>({});
  const [temposPorQuestao, setTemposPorQuestao] = useState<Record<string, number>>({});
  const [alternativasRiscadas, setAlternativasRiscadas] = useState<Record<string, string[]>>({});
  const [marcadasRevisao, setMarcadasRevisao] = useState<string[]>([]);
  const [modalConfirmacaoAberto, setModalConfirmacaoAberto] = useState(false);
  const [filtroCartao, setFiltroCartao] = useState<'TODAS' | 'BRANCO' | 'REVISAR'>('TODAS');
  const [confirmoPendencias, setConfirmoPendencias] = useState(false);

  // Estados de resultado
  const [finalizado, setFinalizado] = useState(false);
  const [resultado, setResultado] = useState<ResultadoSimuladoCalculado | null>(null);
  const [tempoGastoSegundos, setTempoGastoSegundos] = useState(0);
  const [filtroGabarito, setFiltroGabarito] = useState<'TODAS' | 'ERRADAS' | 'ACERTOS' | 'BRANCO'>('TODAS');

  const bancoMontador = useMemo(
    () => (soDoEdital ? todasQuestoes.filter((q) => q.concursoAlvo.includes(concursoAtivo.id)) : todasQuestoes),
    [todasQuestoes, soDoEdital, concursoAtivo.id]
  );

  const opcoesBancas = useMemo(
    () => Array.from(new Set(bancoMontador.map((q) => normalizarNomeBanca(q.banca)))).sort(),
    [bancoMontador]
  );

  const opcoesProvas = useMemo(() => {
    const base =
      bancaSelecionada === 'TODAS'
        ? bancoMontador
        : bancoMontador.filter((q) => normalizarNomeBanca(q.banca) === bancaSelecionada);
    return Array.from(new Set(base.map((q) => obterGrupoProvaOrigem(q)))).sort((a, b) => {
      const aTreino = a.startsWith('Treino ·');
      return aTreino === b.startsWith('Treino ·') ? a.localeCompare(b) : aTreino ? 1 : -1;
    });
  }, [bancoMontador, bancaSelecionada]);

  const opcoesAnos = useMemo(() => {
    const base = bancoMontador.filter((q) => {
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
  }, [bancoMontador, bancaSelecionada, provaSelecionada]);

  const opcoesDisciplinas = useMemo(() => {
    const mapa = new Map<string, string>();
    bancoMontador.forEach((q) => {
      if (!mapa.has(q.disciplinaId)) {
        mapa.set(q.disciplinaId, q.disciplinaNome);
      }
    });
    return Array.from(mapa.entries())
      .map(([id, nome]) => ({ id, nome }))
      .sort((a, b) => a.nome.localeCompare(b.nome));
  }, [bancoMontador]);

  // Lista base de questões que atendem aos filtros (antes do recorte manual por checkbox)
  const questoesDisponiveisNoFiltro = useMemo(() => {
    const lista = filtrarQuestoesParaSimulado(bancoMontador, {
      banca: bancaSelecionada,
      provaOrigem: provaSelecionada,
      ano: anoSelecionado,
      formato: formatoSelecionado,
      disciplinasIds: disciplinasSelecionadas,
      tipos: [],
      quantidadeMaxima: 0,
      ordem: 'ORIGINAL',
    });
    return ordenarPorRelevancia(lista, concursoAtivo);
  }, [
    bancoMontador,
    concursoAtivo,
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

  const questoesProntasParaIniciar = useMemo(() => {
    const ativas = questoesDisponiveisNoFiltro.filter((q) => !idsExcluidosSet.has(q.id));
    const limiteEfetivo = quantidadeMaxima > 0 ? quantidadeMaxima : 120;
    if (ordemQuestoes === 'ALEATORIA') {
      const embaralhadas = [...ativas].sort(() => Math.random() - 0.5);
      return embaralhadas.slice(0, limiteEfetivo);
    }
    return ativas.slice(0, limiteEfetivo);
  }, [questoesDisponiveisNoFiltro, idsExcluidosSet, ordemQuestoes, quantidadeMaxima]);

  const iniciarSessaoComQuestoes = useCallback(
    (lista: Questao[], titulo: string, opcoes: { penalidade?: number; minutos?: number; corte?: number; pesos?: Record<string, number> } = {}) => {
      if (lista.length === 0) return;
      entregue.current = false;
      const totalSegundos = (opcoes.minutos ?? duracaoMinutos) * 60;
      setNotaCorte(opcoes.corte ?? calcularCorteProporcional(lista.length, concursoAtivo.regrasPontuacao));
      setPesos(opcoes.pesos);
      setFiltroGabarito('TODAS');
      setQuestoesEmExecucao(lista);
      setTituloSimuladoAtivo(titulo);
      setFatorPenalidadeCustom(opcoes.penalidade ?? penalidadeMontador);
      setTempoTotalSegundos(totalSegundos);
      setTempoRestanteSegundos(totalSegundos);
      setIndiceAtual(0);
      setRespostas({});
      setTemposPorQuestao({});
      setAlternativasRiscadas({});
      setMarcadasRevisao([]);
      setFinalizado(false);
      setResultado(null);
      setEmPausa(false);
      setSimuladoIniciado(true);
    },
    [duracaoMinutos, concursoAtivo.regrasPontuacao, penalidadeMontador]
  );

  const previaAdaptativa = useMemo(() => {
    const simulado = montarSimuladoAdaptativo({
      concurso: concursoAtivo,
      tentativas,
      questoes: todasQuestoes,
      totalDesejado: totalAdaptativo,
      multibancas: !soDaBanca,
    });
    const { distribuicao } = simulado;
    const totalComErro = distribuicao.filter((d) => d.errosQtd > 0).length;
    return {
      ...simulado,
      top3: distribuicao.filter((d) => d.cotaQuestoes > 0).slice(0, 3),
      totalComErro,
    };
  }, [concursoAtivo, tentativas, todasQuestoes, totalAdaptativo, soDaBanca]);
  const corteAdaptativo = calcularCorteProporcional(previaAdaptativa.pontosMaximos, concursoAtivo.regrasPontuacao);
  const oficiaisNoSimulado = previaAdaptativa.questoes.filter(
    (q) => q.tipo === 'REAL' && !q.id.startsWith('recorte-')
  ).length;

  const handleIniciarSimuladoAdaptativo = () => {
    if (!previaAdaptativa.questoes.length || bancoQuestoesCarregando) return;
    iniciarSessaoComQuestoes(previaAdaptativa.questoes, previaAdaptativa.titulo, {
      minutos: previaAdaptativa.duracaoMinutosSugerida,
      penalidade: previaAdaptativa.fatorPenalidadeSugerido,
      corte: corteAdaptativo,
      pesos: previaAdaptativa.pesos,
    });
  };

  // Consome preset vindo das provas oficiais ou de outras telas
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
        simuladoPreset.tituloCustom || 'Simulado personalizado',
        { minutos: simuladoPreset.minutos, penalidade: simuladoPreset.penalidade }
      );
      setSimuladoPreset(null);
      return;
    }

    if (simuladoPreset.banca) {
      setBancaSelecionada(simuladoPreset.banca);
      const cebraspe = normalizarNomeBanca(simuladoPreset.banca) === 'CEBRASPE / CESPE';
      setPenalidadeMontador(cebraspe && simuladoPreset.formato !== 'MULTIPLA_ESCOLHA' ? 1 : 0);
    } else {
      setBancaSelecionada('TODAS');
    }
    setSoDoEdital(false);
    setProvaSelecionada(simuladoPreset.provaOrigem || 'TODAS');
    setAnoSelecionado(simuladoPreset.ano || 'TODOS');
    setFormatoSelecionado(simuladoPreset.formato || 'TODOS');
    setDisciplinasSelecionadas([]);
    if (simuladoPreset.tituloCustom) {
      setBannerPreset(simuladoPreset.tituloCustom);
    }
    setSimuladoPreset(null);
  }, [simuladoPreset, setSimuladoPreset, iniciarSessaoComQuestoes]);

  // Recupera sessão em andamento recente (somente se não houver preset pendente)
  useEffect(() => {
    if (simuladoPreset) return;
    try {
      const sessaoSalva = localStorage.getItem(SESSION_STORAGE_KEY);
      if (sessaoSalva) {
        const dados: SimuladoSessionData = JSON.parse(sessaoSalva);
        const ehRecente = Date.now() - dados.timestamp < 6 * 3600 * 1000;
        if (ehRecente && dados.iniciado && Array.isArray(dados.questoes) && dados.questoes.length > 0) {
          setTituloSimuladoAtivo(dados.tituloSimulado || 'Simulado');
          setQuestoesEmExecucao(dados.questoes);
          setPesos(dados.pesos);
          setNotaCorte(dados.notaCorte ?? calcularCorteProporcional(dados.questoes.length, concursoAtivo.regrasPontuacao));
          setTempoRestanteSegundos(dados.tempoRestanteSegundos);
          setTempoTotalSegundos(dados.tempoTotalSegundos);
          setIndiceAtual(Math.min(dados.indiceAtual, dados.questoes.length - 1));
          setRespostas(dados.respostas || {});
          setTemposPorQuestao(dados.temposPorQuestao || {});
          setAlternativasRiscadas(dados.alternativasRiscadas || {});
          setMarcadasRevisao(dados.marcadasRevisao || []);
          setModoCorrecao(dados.modoCorrecao || 'AO_FINAL');
          setFatorPenalidadeCustom(dados.fatorPenalidade ?? 0);
          setEmPausa(!!dados.emPausa);
          setSimuladoIniciado(true);
        }
      }
    } catch (e) {
      console.warn('Erro ao restaurar sessão de simulado:', e);
    }
  }, []);

  // Lê o relógio atual sem regravar o caderno a cada segundo.
  const salvarSessao = useEffectEvent(() => {
    if (simuladoIniciado && !finalizado && !entregue.current && questoesEmExecucao.length > 0) {
      const sessao: SimuladoSessionData = {
        notaCorte,
        pesos,
        tituloSimulado: tituloSimuladoAtivo,
        tempoRestanteSegundos,
        tempoTotalSegundos,
        questoes: questoesEmExecucao,
        indiceAtual,
        respostas,
        temposPorQuestao,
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
      } catch (e) {
        console.warn('Não foi possível salvar a sessão do simulado no localStorage:', e);
      }
    }
  });

  // Salva cada interação e, durante a leitura, a cada 30 segundos.
  const intervaloSalvamento = Math.floor((tempoTotalSegundos - tempoRestanteSegundos) / 30);
  useEffect(() => {
    salvarSessao();
  }, [
    simuladoIniciado,
    finalizado,
    tituloSimuladoAtivo,
    notaCorte,
    intervaloSalvamento,
    tempoTotalSegundos,
    questoesEmExecucao,
    indiceAtual,
    respostas,
    alternativasRiscadas,
    marcadasRevisao,
    emPausa,
    modoCorrecao,
    fatorPenalidadeCustom,
  ]);

  useEffect(() => {
    if (!simuladoIniciado) return;
    const salvarAoOcultar = () => {
      if (document.hidden) salvarSessao();
    };
    document.addEventListener('visibilitychange', salvarAoOcultar);
    window.addEventListener('pagehide', salvarSessao);
    return () => {
      document.removeEventListener('visibilitychange', salvarAoOcultar);
      window.removeEventListener('pagehide', salvarSessao);
      salvarSessao();
    };
  }, [simuladoIniciado]);

  const removerSessao = () => {
    try {
      localStorage.removeItem(SESSION_STORAGE_KEY);
    } catch (e) {
      console.warn('Não foi possível remover a sessão do simulado:', e);
    }
  };

  const handleFinalizarSimuladoDirect = () => {
    if (!simuladoIniciado || entregue.current) return;
    const { resultado, entradas } = avaliarSimulado(questoesEmExecucao, respostas, temposPorQuestao, {
      temPenalizacaoErro: fatorPenalidadeCustom > 0,
      fatorPenalizacao: fatorPenalidadeCustom,
      notaMinimaAprovacao: notaCorte,
      pontuacaoMaxima: questoesEmExecucao.reduce((s, q) => s + (pesos?.[q.id] ?? 1), 0),
    }, pesos);
    registrarResultadoSimulado({
      entradas,
      aprovado: resultado.aprovado,
      titulo: tituloSimuladoAtivo || concursoAtivo.sigla,
      pontosLiquidos: resultado.pontosLiquidos,
      totalQuestoes: questoesEmExecucao.length,
      acertos: resultado.totalAcertos,
    });
    entregue.current = true;
    setResultado(resultado);
    setTempoGastoSegundos(Math.max(1, tempoTotalSegundos - tempoRestanteSegundos));
    setModalConfirmacaoAberto(false);
    setFinalizado(true);
    setSimuladoIniciado(false);
    removerSessao();
  };

  useEffect(() => {
    if (simuladoIniciado && tempoRestanteSegundos === 0) handleFinalizarSimuladoDirect();
  }, [simuladoIniciado, tempoRestanteSegundos]);

  const questaoAtivaIdRef = useRef<string | undefined>(undefined);
  questaoAtivaIdRef.current = questoesEmExecucao[indiceAtual]?.id;

  // Temporizador regressivo estável + cronômetro real por questão para o Raio-X
  useEffect(() => {
    if (!simuladoIniciado || finalizado || emPausa) return;

    const interval = setInterval(() => {
      const qId = questaoAtivaIdRef.current;
      if (qId) {
        setTemposPorQuestao((prev) => ({ ...prev, [qId]: (prev[qId] || 0) + 1 }));
      }
      setTempoRestanteSegundos((prev) => Math.max(0, prev - 1));
    }, 1000);

    return () => clearInterval(interval);
  }, [simuladoIniciado, finalizado, emPausa]);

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
      `${bancaSelecionada === 'TODAS' ? 'Todas as bancas' : bancaSelecionada} · ${
        provaSelecionada === 'TODAS' ? 'Simulado personalizado' : provaSelecionada
      }`;
    iniciarSessaoComQuestoes(questoesProntasParaIniciar, titulo, {
      corte: calcularCorteProporcional(questoesProntasParaIniciar.length, concursoAtivo.regrasPontuacao),
    });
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
    removerSessao();
  };

  const minutos = Math.floor(tempoRestanteSegundos / 60);
  const segundos = tempoRestanteSegundos % 60;
  const questaoAtiva = questoesEmExecucao[indiceAtual];
  const totalQuestoes = questoesEmExecucao.length;
  const pontos = (q: Questao) => (pesos?.[q.id] ?? 1).toLocaleString('pt-BR');
  const cartaoQuestaoRef = useTopoDaQuestao<HTMLDivElement>(questaoAtiva?.id);
  const cartaoRespostasRef = useRef<HTMLDivElement>(null);

  // Entrar na prova, entregar ou sair troca a tela inteira: recomeça do topo.
  const etapa = finalizado ? 'RESULTADO' : simuladoIniciado ? 'PROVA' : 'INICIO';
  const etapaAnterior = useRef(etapa);
  useEffect(() => {
    if (etapaAnterior.current !== etapa) window.scrollTo({ top: 0 });
    etapaAnterior.current = etapa;
  }, [etapa]);
  const totalRespondidas = Object.keys(respostas).length;
  const totalEmBranco = totalQuestoes - totalRespondidas;
  const totalMarcadas = marcadasRevisao.length;

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="border-b border-slate-200 pb-4 flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="mb-1 text-xs text-slate-600">
            {simuladoIniciado && tituloSimuladoAtivo
              ? tituloSimuladoAtivo
              : `${todasQuestoes.length.toLocaleString('pt-BR')} questões no banco`}
          </p>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            {simuladoIniciado
              ? 'Sala de prova'
              : finalizado
              ? 'Boletim e gabarito do simulado'
              : 'Simulados'}
          </h1>
        </div>

        {(simuladoIniciado || finalizado) && (
          <button
            type="button"
            onClick={handleVoltarAoEstudio}
            className="px-3.5 py-2 text-xs font-semibold text-slate-700 bg-white hover:bg-slate-100 border border-slate-200 rounded-lg transition-colors cursor-pointer"
          >
            Voltar aos simulados
          </button>
        )}
      </div>

      {!simuladoIniciado && !finalizado ? (
        /* Antes da prova */
        <div className="space-y-6">
          <div className="bg-white border border-slate-200 rounded-xl p-4 sm:p-5 shadow-xs flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="space-y-1.5 min-w-0">
              <div className="flex items-center gap-2">
                <span className="w-7 h-7 rounded-lg bg-orange-50 text-orange-700 border border-orange-200 flex items-center justify-center shrink-0">
                  <Target className="w-4 h-4" />
                </span>
                <h2 className="text-sm font-bold text-slate-900">
                  Simulado {concursoAtivo.sigla}: {concursoAtivo.cargo}
                </h2>
              </div>
              <p className="text-xs text-slate-600">
                {totalAdaptativo === totalDoEdital ? 'Com o número de questões de cada matéria' : 'Na proporção das disciplinas'} do edital, alternando os assuntos. A prova oficial vem primeiro em cada assunto.
                {totalAdaptativo === totalDoEdital ? '' : previaAdaptativa.totalComErro > 0
                  ? ` ${previaAdaptativa.totalComErro === 1 ? 'Uma matéria ganhou' : `${previaAdaptativa.totalComErro} matérias ganharam`} mais itens por causa dos seus erros.`
                  : ' Conforme você responde, as matérias em que mais erra ganham espaço.'}
              </p>
              <label className="flex min-h-11 items-center gap-2 text-sm font-medium cursor-pointer">
                <input
                  type="checkbox"
                  className="size-5 shrink-0 accent-orange-700 focus-visible:ring-2 focus-visible:ring-orange-500"
                  checked={soDaBanca}
                  onChange={e => setConcursoSoDaBanca(e.target.checked ? concursoAtivo.id : null)}
                />
                Usar só questões da banca {concursoAtivo.banca}
              </label>
              <p aria-live="polite" className="text-xs text-slate-700">
                {previaAdaptativa.questoes.length > 0 && !bancoQuestoesCarregando && (
                  <>
                    <strong className="font-semibold">
                      {oficiaisNoSimulado} de {previaAdaptativa.questoes.length} questões são de provas oficiais
                    </strong>
                    {' '}· {rotuloDuracao(previaAdaptativa.duracaoMinutosSugerida)}{previaAdaptativa.tempoDoEdital && ', como no edital'} ·{' '}
                    {previaAdaptativa.fatorPenalidadeSugerido > 0
                      ? textoDoDesconto(previaAdaptativa.fatorPenalidadeSugerido, previaAdaptativa.pesos)
                      : 'erro não desconta ponto'}
                    {' '}· corte de {corteAdaptativo}{previaAdaptativa.pesos && ` de ${previaAdaptativa.pontosMaximos.toLocaleString('pt-BR')}`} pontos
                  </>
                )}
              </p>
              {previaAdaptativa.pesos && !bancoQuestoesCarregando && (
                <p className="text-xs text-slate-600">
                  Cada questão vale o peso da matéria no edital.
                </p>
              )}
              {concursoAtivo.edital?.regraMinima && (
                <p className="text-xs text-slate-600">
                  Regra do edital: {concursoAtivo.edital.regraMinima.replace(/^./, (l) => l.toLowerCase()).replace(/\.$/, '')}.
                </p>
              )}
              {previaAdaptativa.tempoDoEdital && concursoAtivo.edital?.discursiva && !/prova separada/i.test(concursoAtivo.edital.discursiva) && (
                <p className="text-xs text-slate-600">
                  O tempo do edital inclui a prova escrita. Reserve uma parte para ela.
                </p>
              )}
              {concursoAtivo.modeloReferencia && (
                <p className="text-xs text-slate-600">
                  Sem edital localizado: o número de questões por matéria é um modelo do app.
                </p>
              )}
              {previaAdaptativa.aviso && !bancoQuestoesCarregando && (
                <p role="status" className="text-xs font-semibold text-amber-900">
                  {previaAdaptativa.aviso}
                </p>
              )}
              {previaAdaptativa.top3.length > 0 && (
                <div className="flex flex-wrap items-center gap-2 pt-0.5 text-[11px] text-slate-700">
                  <span className="text-slate-600 font-medium">Mais itens em:</span>
                  {previaAdaptativa.top3.map((d) => (
                    <span
                      key={d.disciplinaId}
                      className="px-2 py-0.5 rounded bg-slate-100 border border-slate-200 font-medium"
                    >
                      {d.nome}: {d.cotaQuestoes}
                      {d.errosQtd > 0 ? ` (você erra ${Math.round(d.taxaErro * 100)}%)` : ''}
                    </span>
                  ))}
                </div>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <div className="inline-flex rounded-lg border border-slate-200 bg-slate-50 p-0.5" role="group" aria-label="Quantidade de questões do simulado">
                {opcoesTotal.map((qtd) => (
                  <button
                    key={qtd}
                    type="button"
                    onClick={() => setTotalAdaptativo(qtd)}
                    aria-pressed={totalAdaptativo === qtd}
                    className={`min-w-11 min-h-11 px-2.5 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                      totalAdaptativo === qtd
                        ? 'bg-slate-900 text-white'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {qtd === totalDoEdital ? `Completo (${qtd})` : qtd}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={handleIniciarSimuladoAdaptativo}
                disabled={bancoQuestoesCarregando || !previaAdaptativa.questoes.length}
                className="min-h-11 px-4 py-2 text-xs font-bold text-white bg-orange-600 hover:bg-orange-700 rounded-lg transition-colors inline-flex items-center gap-1.5 cursor-pointer disabled:cursor-not-allowed disabled:opacity-60"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>{bancoQuestoesCarregando ? 'Carregando banco' : previaAdaptativa.aviso
                  ? previaAdaptativa.questoes.length ? `Iniciar com ${previaAdaptativa.questoes.length} itens` : 'Sem itens compatíveis'
                  : 'Começar simulado'}</span>
              </button>
            </div>
          </div>

          <div
            role="tablist"
            aria-label="Outras formas de montar um simulado"
            className="grid grid-cols-2 lg:grid-cols-4 gap-2 p-1.5 bg-slate-100 border border-slate-200 rounded-xl"
          >
            <button
              type="button"
              role="tab"
              aria-selected={abaStudio === 'ESCOLHER'}
              onClick={() => setAbaStudio('ESCOLHER')}
              className={`min-h-11 px-3.5 py-2.5 rounded-lg text-xs font-semibold transition-colors flex items-center justify-center gap-2 cursor-pointer ${
                abaStudio === 'ESCOLHER'
                  ? 'bg-slate-900 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-white/60'
              }`}
            >
              <SlidersHorizontal className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>Montar com filtros</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={abaStudio === 'CADERNOS_LONGOS'}
              onClick={() => {
                setCadernoLongoInicialId(null);
                setAbaStudio('CADERNOS_LONGOS');
              }}
              className={`min-h-11 px-3.5 py-2.5 rounded-lg text-xs font-semibold transition-colors flex items-center justify-center gap-2 cursor-pointer ${
                abaStudio === 'CADERNOS_LONGOS'
                  ? 'bg-slate-900 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-white/60'
              }`}
            >
              <BookOpenText className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>Casos com texto longo</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={abaStudio === 'PESQUISAR'}
              onClick={() => setAbaStudio('PESQUISAR')}
              className={`min-h-11 px-3.5 py-2.5 rounded-lg text-xs font-semibold transition-colors flex items-center justify-center gap-2 cursor-pointer ${
                abaStudio === 'PESQUISAR'
                  ? 'bg-slate-900 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-white/60'
              }`}
            >
              <Search className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>Buscar prova na web</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={abaStudio === 'COLAR'}
              onClick={() => setAbaStudio('COLAR')}
              className={`min-h-11 px-3.5 py-2.5 rounded-lg text-xs font-semibold transition-colors flex items-center justify-center gap-2 cursor-pointer ${
                abaStudio === 'COLAR'
                  ? 'bg-slate-900 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-white/60'
              }`}
            >
              <Scissors className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>Colar um caderno</span>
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
                  <div className="bg-slate-900 text-white rounded-xl px-4 py-3 text-xs flex items-center justify-between gap-3">
                    <div>
                      <span className="text-slate-400 block text-[11px] uppercase tracking-wider">
                        Configuração do simulado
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
                        setFormatoSelecionado(formatoDoEdital(concursoAtivo));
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
                        Filtros do caderno
                      </h2>
                      <p className="text-xs text-slate-500">
                        Escolha banca, prova, ano, formato e disciplinas.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setBancaSelecionada('TODAS');
                        setProvaSelecionada('TODAS');
                        setAnoSelecionado('TODOS');
                        setFormatoSelecionado(formatoDoEdital(concursoAtivo));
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
                        Banca
                      </label>
                      <select
                        id="filtro-banca-sim"
                        value={bancaSelecionada}
                        onChange={(e) => {
                          setBancaSelecionada(e.target.value);
                            setBannerPreset(null);
                          setProvaSelecionada('TODAS');
                          setAnoSelecionado('TODOS');
                          setIdsExcluidosManualmente([]);
                          if (e.target.value.includes('CEBRASPE') && formatoSelecionado !== 'MULTIPLA_ESCOLHA') {
                            setPenalidadeMontador(1);
                          } else if (e.target.value !== 'TODAS') {
                            setPenalidadeMontador(0);
                          }
                        }}
                        className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 bg-white text-slate-900 focus:outline-none focus:ring-1 focus:ring-slate-900"
                      >
                        <option value="TODAS">Todas as bancas ({opcoesBancas.length})</option>
                        {opcoesBancas.map((b) => (
                          <option key={b} value={b}>
                            {b}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="space-y-1">
                      <label htmlFor="filtro-prova-sim" className="text-xs font-semibold text-slate-700 block">
                        Prova
                      </label>
                      <select
                        id="filtro-prova-sim"
                        value={provaSelecionada}
                        onChange={(e) => {
                          setProvaSelecionada(e.target.value);
                          setAnoSelecionado('TODOS');
                          setIdsExcluidosManualmente([]);
                        }}
                        className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 bg-white text-slate-900 focus:outline-none focus:ring-1 focus:ring-slate-900"
                      >
                        <option value="TODAS">Todas</option>
                        {[
                          { grupo: 'Provas oficiais', lista: opcoesProvas.filter((o) => !o.startsWith('Treino ·')) },
                          { grupo: 'Treino por matéria', lista: opcoesProvas.filter((o) => o.startsWith('Treino ·')) },
                        ].map(({ grupo, lista }) => lista.length > 0 && (
                          <optgroup key={grupo} label={`${grupo} (${lista.length})`}>
                            {lista.map((o) => <option key={o} value={o}>{o}</option>)}
                          </optgroup>
                        ))}
                      </select>
                    </div>

                    <div className="space-y-1">
                      <label htmlFor="filtro-ano-sim" className="text-xs font-semibold text-slate-700 block">
                        Ano
                      </label>
                      <select
                        id="filtro-ano-sim"
                        value={anoSelecionado}
                        onChange={(e) => {
                          setAnoSelecionado(e.target.value);
                          setIdsExcluidosManualmente([]);
                        }}
                        className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 bg-white text-slate-900 focus:outline-none focus:ring-1 focus:ring-slate-900"
                      >
                        <option value="TODOS">Todos os anos</option>
                        {opcoesAnos.map((a) => (
                          <option key={a} value={a}>
                            {a}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="space-y-1">
                      <label htmlFor="filtro-formato-sim" className="text-xs font-semibold text-slate-700 block">
                        Formato
                      </label>
                      <select
                        id="filtro-formato-sim"
                        value={formatoSelecionado}
                        onChange={(e) => {
                          const formato = e.target.value as typeof formatoSelecionado;
                          setFormatoSelecionado(formato);
                            setBannerPreset(null);
                          if (formato === 'MULTIPLA_ESCOLHA') setPenalidadeMontador(0);
                          if (formato === 'CERTO_ERRADO') setPenalidadeMontador(1);
                        }}
                        className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 bg-white text-slate-900 focus:outline-none focus:ring-1 focus:ring-slate-900"
                      >
                        <option value="TODOS">Todos os Formatos</option>
                        <option value="MULTIPLA_ESCOLHA">Múltipla Escolha (A–E / A–D)</option>
                        <option value="CERTO_ERRADO">Certo / Errado (Estilo CESPE)</option>
                      </select>
                    </div>
                  </div>

                  <label className="flex min-h-11 items-center gap-2 text-sm font-medium text-slate-800 cursor-pointer">
                    <input
                      type="checkbox"
                      className="size-5 shrink-0 accent-orange-700 focus-visible:ring-2 focus-visible:ring-orange-500"
                      checked={soDoEdital}
                      onChange={(e) => {
                        setSoDoEdital(e.target.checked);
                        setBancaSelecionada('TODAS');
                        setProvaSelecionada('TODAS');
                        setAnoSelecionado('TODOS');
                        setDisciplinasSelecionadas([]);
                        setIdsExcluidosManualmente([]);
                      }}
                    />
                    Só matérias do meu edital ({concursoAtivo.sigla})
                  </label>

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
                                ? 'bg-slate-900 text-white border-slate-900'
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
                        Questões do simulado
                      </h3>
                      <p className="text-[11px] text-slate-500">
                        {questoesProntasParaIniciar.length.toLocaleString('pt-BR')} de {questoesDisponiveisNoFiltro.length.toLocaleString('pt-BR')} que passam nos filtros. Desmarque as que não quiser.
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
                      <p>Nenhuma questão com essa combinação de filtros.</p>
                      <button
                        type="button"
                        onClick={() => setAbaStudio('PESQUISAR')}
                        className="px-3.5 py-2 text-xs font-semibold text-white bg-slate-900 rounded-lg cursor-pointer"
                      >
                        Pesquisar essa prova na web
                      </button>
                    </div>
                  ) : (
                    <div className="divide-y divide-slate-100 max-h-80 overflow-y-auto pr-1">
                      {questoesDisponiveisNoFiltro.slice(0, limitePreview).map((q) => {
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
                              className="mt-0.5 rounded border-slate-300 text-slate-900 focus:ring-slate-900"
                            />
                            <div className="min-w-0 flex-1">
                              <ProcedenciaQuestao questao={q} />
                              <span className="block text-xs text-slate-600 mt-0.5">{q.disciplinaNome}</span>
                              <p className="text-slate-800 line-clamp-2 mt-0.5 leading-relaxed">
                                {q.enunciado}
                              </p>
                            </div>
                          </label>
                        );
                      })}
                      {questoesDisponiveisNoFiltro.length > limitePreview && (
                        <div className="pt-3 pb-1 text-center">
                          <button
                            type="button"
                            onClick={() => setLimitePreview((prev) => prev + 40)}
                            className="px-3.5 py-1.5 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer"
                          >
                            Carregar mais (+40) · exibindo {limitePreview} de{' '}
                            {questoesDisponiveisNoFiltro.length.toLocaleString('pt-BR')}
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
                    <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block">
                      Resumo
                    </span>
                    <div className="mt-1 flex items-baseline justify-between">
                      <span className="text-2xl font-bold text-slate-900 font-mono tabular-nums">
                        {questoesProntasParaIniciar.length}
                      </span>
                      <span className="text-xs text-slate-500">
                        questões · corte {calcularCorteProporcional(questoesProntasParaIniciar.length, concursoAtivo.regrasPontuacao)} pontos
                      </span>
                    </div>
                  </div>

                  <div className="space-y-3.5 text-xs">
                    <div className="space-y-1.5">
                      <span className="font-semibold text-slate-700 block">
                        Atalhos
                      </span>
                      <div className="grid grid-cols-3 gap-1.5">
                        <button
                          type="button"
                          onClick={() => {
                            setQuantidadeMaxima(30);
                            setDuracaoMinutos(90);
                            setOrdemQuestoes('ALEATORIA');
                            setIdsExcluidosManualmente([]);
                          }}
                          className={`px-2 py-1.5 rounded-lg border text-[11px] font-medium transition-colors cursor-pointer ${
                            quantidadeMaxima === 30 && duracaoMinutos === 90
                              ? 'border-slate-900 bg-slate-900 text-white'
                              : 'border-slate-200 text-slate-700 hover:border-slate-400 bg-slate-50'
                          }`}
                        >
                          30 itens (1h30)
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setQuantidadeMaxima(45);
                            setDuracaoMinutos(135);
                            setOrdemQuestoes('ALEATORIA');
                            setIdsExcluidosManualmente([]);
                          }}
                          className={`px-2 py-1.5 rounded-lg border text-[11px] font-medium transition-colors cursor-pointer ${
                            quantidadeMaxima === 45 && duracaoMinutos === 135
                              ? 'border-slate-900 bg-slate-900 text-white'
                              : 'border-slate-200 text-slate-700 hover:border-slate-400 bg-slate-50'
                          }`}
                        >
                          45 itens (2h15)
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setQuantidadeMaxima(60);
                            setDuracaoMinutos(180);
                            setOrdemQuestoes('ALEATORIA');
                            setIdsExcluidosManualmente([]);
                          }}
                          className={`px-2 py-1.5 rounded-lg border text-[11px] font-medium transition-colors cursor-pointer ${
                            quantidadeMaxima === 60 && duracaoMinutos === 180
                              ? 'border-slate-900 bg-slate-900 text-white'
                              : 'border-slate-200 text-slate-700 hover:border-slate-400 bg-slate-50'
                          }`}
                        >
                          60 itens (3h00)
                        </button>
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label htmlFor="sim-qtd-max" className="font-semibold text-slate-700 block">
                        Quantidade
                      </label>
                      <select
                        id="sim-qtd-max"
                        value={quantidadeMaxima}
                        onChange={(e) => setQuantidadeMaxima(Number(e.target.value))}
                        className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-slate-900"
                      >
                        <option value={5}>Até 5 questões</option>
                        <option value={10}>Até 10 questões</option>
                        <option value={15}>Até 15 questões</option>
                        <option value={25}>Até 25 questões</option>
                        <option value={30}>Até 30 questões</option>
                        <option value={45}>Até 45 questões</option>
                        <option value={50}>Até 50 questões</option>
                        <option value={60}>Até 60 questões</option>
                        <option value={80}>Até 80 questões</option>
                        <option value={120}>Até 120 questões</option>
                      </select>
                    </div>

                    <div className="space-y-1">
                      <label htmlFor="sim-ordem" className="font-semibold text-slate-700 block">
                        Ordem
                      </label>
                      <select
                        id="sim-ordem"
                        value={ordemQuestoes}
                        onChange={(e) => setOrdemQuestoes(e.target.value as 'ORIGINAL' | 'ALEATORIA')}
                        className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-slate-900"
                      >
                        <option value="ORIGINAL">Provas oficiais do meu cargo primeiro</option>
                        <option value="ALEATORIA">Embaralhada</option>
                      </select>
                    </div>

                    <div className="space-y-1">
                      <label htmlFor="sim-duracao" className="font-semibold text-slate-700 block">
                        Tempo
                      </label>
                      <select
                        id="sim-duracao"
                        value={duracaoMinutos}
                        onChange={(e) => setDuracaoMinutos(Number(e.target.value))}
                        className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-slate-900"
                      >
                        <option value={15}>15 minutos</option>
                        <option value={30}>30 minutos</option>
                        <option value={45}>45 minutos</option>
                        <option value={60}>1 hora</option>
                        <option value={90}>1h30</option>
                        <option value={120}>2 horas</option>
                        <option value={135}>2h15</option>
                        <option value={180}>3 horas</option>
                        <option value={270}>4h30</option>
                      </select>
                    </div>

                    <div className="space-y-1">
                      <label htmlFor="sim-penalidade" className="font-semibold text-slate-700 block">
                        Desconto por erro
                      </label>
                      <select
                        id="sim-penalidade"
                        value={penalidadeMontador}
                        onChange={(e) => setPenalidadeMontador(Number(e.target.value))}
                        className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-slate-900"
                      >
                        <option value={1}>Um erro anula um acerto (Cebraspe)</option>
                        <option value={0.5}>Dois erros anulam um acerto</option>
                        <option value={0}>Sem desconto por erro</option>
                      </select>
                    </div>

                    <div className="space-y-1.5">
                      <span className="font-semibold text-slate-700 block">Gabarito</span>
                      <div className="grid grid-cols-2 gap-2">
                        <button
                          type="button"
                          onClick={() => setModoCorrecao('AO_FINAL')}
                          className={`p-2 rounded-lg border text-center font-medium transition-colors cursor-pointer ${
                            modoCorrecao === 'AO_FINAL'
                              ? 'border-slate-900 bg-slate-900 text-white'
                              : 'border-slate-200 text-slate-600 hover:border-slate-300'
                          }`}
                        >
                          No fim
                        </button>
                        <button
                          type="button"
                          onClick={() => setModoCorrecao('IMEDIATA')}
                          className={`p-2 rounded-lg border text-center font-medium transition-colors cursor-pointer ${
                            modoCorrecao === 'IMEDIATA'
                              ? 'border-slate-900 bg-slate-900 text-white'
                              : 'border-slate-200 text-slate-600 hover:border-slate-300'
                          }`}
                        >
                          A cada questão
                        </button>
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    disabled={questoesProntasParaIniciar.length === 0}
                    onClick={handleIniciarDoMontador}
                    className="w-full px-5 py-3 text-sm font-bold text-white bg-orange-600 hover:bg-orange-700 disabled:opacity-40 rounded-lg transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>Começar simulado</span>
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
        <>
        <BarraProvaMovel
          segundosRestantes={tempoRestanteSegundos}
          respondidas={totalRespondidas}
          total={totalQuestoes}
          cartao={cartaoRespostasRef}
          emPausa={emPausa}
          onAlternarPausa={() => setEmPausa((p) => !p)}
        />
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Coluna da Questão Principal (75%) */}
          <div
            ref={cartaoQuestaoRef}
            className="lg:col-span-3 bg-white border border-slate-200 rounded-xl p-4 sm:p-6 shadow-xs space-y-6 scroll-mt-36 lg:scroll-mt-20"
          >
            <ProcedenciaQuestao questao={questaoAtiva} />

            {/* Barra de Status do Item */}
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100 text-xs">
              <div className="min-w-0 text-slate-600">
                <p className="font-bold text-slate-900 text-base tabular-nums">
                  Questão {indiceAtual + 1} de {totalQuestoes}
                </p>
                <p className="mt-0.5">
                  <span className="font-medium text-slate-800">{questaoAtiva.disciplinaNome}</span>
                  {questaoAtiva.topicoNome && questaoAtiva.topicoNome !== questaoAtiva.disciplinaNome && ` · ${questaoAtiva.topicoNome}`}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => alternarMarcacaoRevisao(questaoAtiva.id)}
                  aria-pressed={marcadasRevisao.includes(questaoAtiva.id)}
                  className={`min-h-9 px-3 rounded-lg text-xs font-medium inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                    marcadasRevisao.includes(questaoAtiva.id)
                      ? 'bg-amber-100 text-amber-900 border border-amber-300'
                      : 'bg-slate-100 hover:bg-slate-200 text-slate-600'
                  }`}
                  title="Marcar para rever antes de entregar"
                >
                  <Flag className="w-3.5 h-3.5" />
                  <span>
                    {marcadasRevisao.includes(questaoAtiva.id) ? 'Marcada para rever' : 'Marcar para rever'}
                  </span>
                </button>

                {respostas[questaoAtiva.id] && (
                  <button
                    type="button"
                    onClick={handleLimparResposta}
                    className="min-h-9 px-2 text-xs text-slate-600 hover:text-slate-900 hover:underline cursor-pointer"
                    title="Apagar a resposta desta questão"
                  >
                    Deixar em branco
                  </button>
                )}
              </div>
            </div>

            <EnunciadoQuestao questao={questaoAtiva} />

            {/* Alternativas com ferramenta de Riscar / Tachar Distratores */}
            <div className="space-y-2.5">
              {questaoAtiva.alternativas?.map((alt) => {
                const selecionada = respostas[questaoAtiva.id] === alt.letra;
                const riscada = (alternativasRiscadas[questaoAtiva.id] || []).includes(alt.letra);
                const ehCorreta = alt.letra.toUpperCase() === questaoAtiva.gabaritoOficial.toUpperCase();
                const mostrarCorrecaoImediata = modoCorrecao === 'IMEDIATA' && selecionada;

                let estilo = 'border-slate-200 hover:border-slate-300 bg-white text-slate-800';
                if (selecionada) {
                  estilo = 'border-slate-900 bg-slate-50 ring-1 ring-slate-900 font-medium text-slate-900';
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
                      aria-pressed={selecionada}
                      className={`flex-1 min-h-12 text-left p-3.5 rounded-lg border transition-colors text-sm sm:text-[15px] flex items-start gap-3 cursor-pointer ${estilo}`}
                    >
                      <span
                        className={`w-6 h-6 rounded-md flex items-center justify-center font-bold text-xs shrink-0 font-mono ${
                          selecionada ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-700'
                        }`}
                      >
                        {alt.letra}
                      </span>
                      <span
                        className={`min-w-0 pt-0.5 leading-relaxed flex-1 wrap-anywhere ${
                          riscada ? 'line-through opacity-45' : ''
                        }`}
                      >
                        <TextoProva texto={alt.textoMarcado ?? alt.texto} />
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
                          : 'bg-white border-slate-200 text-slate-400 hover:text-slate-700 hover:bg-slate-50'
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
                <p className="text-sm font-semibold text-slate-900 dark:text-[#e6e6eb]">Gabarito: {questaoAtiva.gabaritoOficial}</p>
                <QuestionExplanation key={questaoAtiva.id} questao={questaoAtiva} compact mostrarAcoes={false} />
              </div>
            )}

            {/* Barra de Navegação Inferior */}
            <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-2">
              <button
                type="button"
                disabled={indiceAtual === 0}
                onClick={() => setIndiceAtual((prev) => Math.max(0, prev - 1))}
                className="min-h-11 px-3.5 text-sm font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg disabled:opacity-30 inline-flex items-center gap-1 cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" /> Anterior
              </button>

              <button
                type="button"
                onClick={() => setModalConfirmacaoAberto(true)}
                className="min-h-11 px-3 sm:px-4 text-sm font-semibold text-slate-700 bg-white hover:bg-slate-50 border border-slate-300 rounded-lg transition-colors cursor-pointer"
              >
                Entregar
              </button>

              <button
                type="button"
                disabled={indiceAtual === totalQuestoes - 1}
                onClick={() => setIndiceAtual((prev) => Math.min(totalQuestoes - 1, prev + 1))}
                className="min-h-11 px-4 text-sm font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg disabled:opacity-30 inline-flex items-center gap-1 cursor-pointer"
              >
                Próxima <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Coluna Lateral: Cronômetro & Cartão de Respostas Digital (25%) */}
          <div className="space-y-4 lg:sticky lg:top-20 lg:self-start">
            <div className="hidden lg:block bg-white border border-slate-200 rounded-xl p-4 shadow-xs text-center space-y-2">
              <div className="flex items-center justify-between text-xs text-slate-500">
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" /> Tempo restante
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
                  Prova pausada
                </span>
              )}
            </div>

            {(() => {
              const resumoCartao = resumirCartaoResposta(
                questoesEmExecucao,
                respostas,
                marcadasRevisao
              );
              const itensVisiveis =
                filtroCartao === 'BRANCO'
                  ? resumoCartao.itensEmBranco
                  : filtroCartao === 'REVISAR'
                    ? resumoCartao.itensMarcados
                    : resumoCartao.itens;

              return (
                <div
                  ref={cartaoRespostasRef}
                  className="bg-white dark:bg-[#0b0b0f] border border-slate-200 dark:border-[#1b1b22] rounded-xl p-4 shadow-xs space-y-3 scroll-mt-36"
                >
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-slate-900 dark:text-[#e6e6eb]">Cartão de respostas</span>
                    <span className="text-slate-500 dark:text-[#9898a6] font-mono tabular-nums text-[11px]">
                      {resumoCartao.respondidas}/{resumoCartao.total}
                    </span>
                  </div>

                  {/* Filtro rápido do cartão */}
                  <div className="grid grid-cols-3 gap-1 p-0.5 rounded-lg bg-slate-100 dark:bg-[#14141c] text-[11px]">
                    {([
                      { id: 'TODAS', rotulo: 'Todas' },
                      { id: 'BRANCO', rotulo: `Branco (${resumoCartao.emBranco})` },
                      { id: 'REVISAR', rotulo: `Rever (${resumoCartao.marcadas})` },
                    ] as const).map((f) => (
                      <button
                        key={f.id}
                        type="button"
                        onClick={() => setFiltroCartao(f.id)}
                        className={`py-1.5 rounded-md font-medium cursor-pointer transition-colors ${
                          filtroCartao === f.id
                            ? 'bg-white dark:bg-[#22222d] text-slate-900 dark:text-[#e6e6eb] shadow-xs'
                            : 'text-slate-500 dark:text-[#9898a6] hover:text-slate-800 dark:hover:text-[#e6e6eb]'
                        }`}
                      >
                        {f.rotulo}
                      </button>
                    ))}
                  </div>

                  {itensVisiveis.length === 0 ? (
                    <div className="py-5 text-center text-[11px] text-slate-500 dark:text-[#848494]">
                      {filtroCartao === 'BRANCO'
                        ? 'Todas as questões foram respondidas.'
                        : 'Nenhuma questão marcada para rever.'}
                    </div>
                  ) : (
                    <div className="grid grid-cols-5 gap-1.5 text-xs max-h-72 overflow-y-auto p-1">
                      {itensVisiveis.map((item) => {
                        const atual = item.indice === indiceAtual;

                        let estiloBotao =
                          'bg-slate-100 dark:bg-[#16161f] text-slate-600 dark:text-[#a8a8b5] hover:bg-slate-200 dark:hover:bg-[#22222e]';
                        if (atual) {
                          estiloBotao = 'ring-2 ring-slate-900 dark:ring-orange-500 bg-slate-900 dark:bg-orange-600 text-white font-bold';
                        } else if (item.marcada) {
                          estiloBotao = 'bg-amber-100 dark:bg-amber-950/50 text-amber-900 dark:text-amber-300 border border-amber-300 dark:border-amber-700 font-bold';
                        } else if (item.respondida) {
                          estiloBotao = 'bg-emerald-100 dark:bg-emerald-950/50 text-emerald-800 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800 font-medium';
                        }

                        return (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => setIndiceAtual(item.indice)}
                            className={`h-9 min-w-[36px] rounded text-xs font-mono tabular-nums transition-all flex items-center justify-center relative cursor-pointer ${estiloBotao}`}
                            title={`Item ${item.numero}${item.respondida ? ` (${respostas[item.id]})` : ' (Em branco)'}${item.marcada ? ' · Revisar' : ''}`}
                          >
                            <span>{item.numero}</span>
                          </button>
                        );
                      })}
                    </div>
                  )}

                  <div className="pt-2 border-t border-slate-100 dark:border-[#1b1b22] text-[11px] text-slate-500 dark:text-[#9898a6] space-y-1">
                    <div className="flex items-center justify-between">
                      <span>Respondidas</span>
                      <strong className="text-slate-900 dark:text-[#e6e6eb] font-mono tabular-nums">{resumoCartao.respondidas}</strong>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>Para rever</span>
                      <strong className="text-amber-800 dark:text-amber-400 font-mono tabular-nums">{resumoCartao.marcadas}</strong>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>Em branco</span>
                      <strong className="text-slate-600 dark:text-[#b4b4c0] font-mono tabular-nums">{resumoCartao.emBranco}</strong>
                    </div>
                  </div>
                </div>
              );
            })()}

            {fatorPenalidadeCustom > 0 && (
              <p className="px-1 text-xs leading-relaxed text-slate-600">
                {textoDoDesconto(fatorPenalidadeCustom, pesos).replace('cada', 'Cada')}. Na dúvida total, deixe em branco.
              </p>
            )}
          </div>

          {/* Modal de Conferência e Confirmação de Entrega */}
          {modalConfirmacaoAberto && (() => {
            const resumoModal = resumirCartaoResposta(
              questoesEmExecucao,
              respostas,
              marcadasRevisao
            );
            const temPendencias = resumoModal.emBranco > 0 || resumoModal.marcadas > 0;
            const irParaItem = (indice: number) => {
              setIndiceAtual(indice);
              setModalConfirmacaoAberto(false);
              setConfirmoPendencias(false);
            };
            return (
              <DialogoUI tituloId="titulo-confirmar-entrega" aoFechar={() => setModalConfirmacaoAberto(false)}>
                <div
                  className="bg-white dark:bg-[#0e0e14] text-slate-900 dark:text-[#e6e6eb] rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 dark:border-[#242430] space-y-4 max-h-[90vh] overflow-y-auto"
                >
                  <div className="space-y-1">
                    <h3 id="titulo-confirmar-entrega" className="text-base font-bold">
                      Conferir antes de entregar
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-[#9898a6]">
                      Toque em uma questão para voltar a ela. Depois de entregar, não dá para mudar a resposta.
                    </p>
                  </div>

                  <div className="grid grid-cols-3 gap-2 text-center">
                    <div className="rounded-xl border border-emerald-200 dark:border-emerald-900/60 bg-emerald-50/70 dark:bg-emerald-950/30 p-3">
                      <div className="text-xl font-bold font-mono tabular-nums text-emerald-700 dark:text-emerald-400">
                        {resumoModal.respondidas}
                      </div>
                      <div className="text-[11px] text-emerald-800/80 dark:text-emerald-300/80">Respondidas</div>
                    </div>
                    <div className="rounded-xl border border-slate-200 dark:border-[#23232e] bg-slate-50 dark:bg-[#14141c] p-3">
                      <div className="text-xl font-bold font-mono tabular-nums text-slate-800 dark:text-[#e6e6eb]">
                        {resumoModal.emBranco}
                      </div>
                      <div className="text-[11px] text-slate-600 dark:text-[#9898a6]">Em branco</div>
                    </div>
                    <div className="rounded-xl border border-amber-200 dark:border-amber-900/60 bg-amber-50/70 dark:bg-amber-950/30 p-3">
                      <div className="text-xl font-bold font-mono tabular-nums text-amber-700 dark:text-amber-400">
                        {resumoModal.marcadas}
                      </div>
                      <div className="text-[11px] text-amber-800/80 dark:text-amber-300/80">Para rever</div>
                    </div>
                  </div>

                  {resumoModal.itensMarcados.length > 0 && (
                    <div className="space-y-1.5">
                      <div className="text-[11px] font-semibold text-amber-800 dark:text-amber-400">
                        Marcadas para rever
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {resumoModal.itensMarcados.map((item) => (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => irParaItem(item.indice)}
                            className="h-8 min-w-[36px] px-2 rounded-lg border border-amber-300 dark:border-amber-700 bg-amber-50 dark:bg-amber-950/40 text-amber-900 dark:text-amber-300 text-xs font-mono tabular-nums font-bold cursor-pointer hover:bg-amber-100"
                          >
                            #{item.numero}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {resumoModal.itensEmBranco.length > 0 && (
                    <div className="space-y-1.5">
                      <div className="text-[11px] font-semibold text-slate-700 dark:text-[#b4b4c0]">
                        Em branco
                      </div>
                      <div className="flex flex-wrap gap-1.5 max-h-28 overflow-y-auto">
                        {resumoModal.itensEmBranco.map((item) => (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => irParaItem(item.indice)}
                            className="h-8 min-w-[36px] px-2 rounded-lg border border-slate-300 dark:border-[#2a2a38] bg-slate-50 dark:bg-[#14141c] text-slate-800 dark:text-[#e6e6eb] text-xs font-mono tabular-nums cursor-pointer hover:bg-slate-200 dark:hover:bg-[#1f1f2c]"
                          >
                            #{item.numero}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {temPendencias && (
                    <label className="flex items-center gap-3 p-3 min-h-11 rounded-xl border border-slate-200 dark:border-[#23232e] bg-slate-50/70 dark:bg-[#12121a] text-xs text-slate-700 dark:text-[#cfcfd8] cursor-pointer">
                      <input
                        type="checkbox"
                        checked={confirmoPendencias}
                        onChange={(e) => setConfirmoPendencias(e.target.checked)}
                        className="mt-0.5 size-5 shrink-0 accent-orange-600"
                      />
                      <span>
                        Quero entregar assim mesmo, com{' '}
                        {[
                          resumoModal.emBranco > 0 && `${resumoModal.emBranco} em branco`,
                          resumoModal.marcadas > 0 && `${resumoModal.marcadas} para rever`,
                        ].filter(Boolean).join(' e ')}.
                      </span>
                    </label>
                  )}

                  <div className="flex items-center justify-end gap-2 pt-2">
                    <button
                      type="button"
                      onClick={() => {
                        setModalConfirmacaoAberto(false);
                        setConfirmoPendencias(false);
                      }}
                      className="px-3.5 py-2.5 text-xs font-semibold text-slate-700 dark:text-[#cfcfd8] hover:bg-slate-100 dark:hover:bg-[#1a1a24] rounded-lg transition-colors cursor-pointer min-h-[42px]"
                    >
                      Voltar à prova
                    </button>
                    <button
                      type="button"
                      disabled={temPendencias && !confirmoPendencias}
                      onClick={() => {
                        setConfirmoPendencias(false);
                        handleFinalizarSimuladoDirect();
                      }}
                      className="px-4 py-2.5 text-xs font-bold text-white bg-slate-900 dark:bg-orange-600 hover:bg-slate-800 dark:hover:bg-orange-500 rounded-lg transition-colors cursor-pointer min-h-[42px] disabled:opacity-45 disabled:cursor-not-allowed"
                    >
                      Entregar simulado
                    </button>
                  </div>
                </div>
              </DialogoUI>
            );
          })()}
        </div>
        </>
      ) : (
        /* BOLETIM DE DESEMPENHO OFICIAL (PÓS-PROVA) */
        <div className="max-w-4xl mx-auto space-y-6">
          <div className="bg-white border border-slate-200 rounded-xl p-4 sm:p-8 shadow-xs space-y-6">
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
                {resultado?.aprovado ? 'Você passou do corte' : 'Simulado entregue'}
              </h2>
              <p className="text-xs text-slate-600 max-w-md mx-auto">
                {resultado?.mensagemCriterio}
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 text-center">
                <span className="text-slate-600 block mb-1">Acertos</span>
                <span className="text-2xl font-bold text-emerald-700 font-mono tabular-nums">
                  {resultado?.totalAcertos}
                </span>
                <span className="text-slate-500 block text-[11px] mt-0.5">
                  de {resultado?.totalQuestoes} questões
                </span>
              </div>

              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 text-center">
                <span className="text-slate-600 block mb-1">Desconto por erro</span>
                <span className="text-2xl font-bold text-rose-700 font-mono tabular-nums">
                  {resultado?.penalidadeTotal ? `−${resultado.penalidadeTotal.toLocaleString('pt-BR')}` : '0'}
                </span>
                <span className="text-slate-500 block text-[11px] mt-0.5">
                  {resultado?.totalErros} erros · {resultado?.totalEmBranco} em branco
                </span>
              </div>

              <div className="bg-slate-900 text-white p-4 rounded-xl text-center">
                <span className="text-slate-300 block mb-1">Nota final</span>
                <span className="text-2xl font-bold text-amber-300 font-mono tabular-nums">
                  {resultado?.pontosLiquidos.toLocaleString('pt-BR')}
                </span>
                <span className="text-slate-300 block text-[11px] mt-0.5">
                  Corte: {resultado?.notaMinimaAprovacao} pts
                </span>
              </div>

              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 text-center">
                <span className="text-slate-600 block mb-1">Aproveitamento</span>
                <span className="text-2xl font-bold text-orange-700 font-mono tabular-nums">
                  {resultado?.percentualAproveitamento.toLocaleString('pt-BR')}%
                </span>
                <span className="text-slate-500 block text-[11px] mt-0.5">
                  Tempo: {Math.max(1, Math.round(tempoGastoSegundos / 60))} min
                </span>
              </div>
            </div>

            {/* Raio-X Pós-Simulado & Caderno de Recuperação */}
            {(() => {
              const raioX = calcularRaioXPosSimulado(questoesEmExecucao, respostas, temposPorQuestao);
              return (
                <div className="p-4 rounded-xl bg-orange-50/70 border border-orange-200 space-y-3 text-xs">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-bold text-orange-950 flex items-center gap-1.5">
                      <Target className="w-4 h-4 text-orange-600" />
                      O que estudar agora
                    </span>
                    {(raioX.tempoMedioAcertosSeg !== null || raioX.tempoMedioErrosSeg !== null) && (
                      <span className="text-xs text-slate-600">
                        {raioX.tempoMedioAcertosSeg !== null ? `${raioX.tempoMedioAcertosSeg} s por acerto` : ''}
                        {raioX.tempoMedioAcertosSeg !== null && raioX.tempoMedioErrosSeg !== null ? ' · ' : ''}
                        {raioX.tempoMedioErrosSeg !== null ? `${raioX.tempoMedioErrosSeg} s por erro` : ''}
                      </span>
                    )}
                  </div>
                  <p className="text-orange-950/90 leading-relaxed">{raioX.veredito}</p>
                  {raioX.disciplinasCriticas.length > 0 && (
                    <div className="flex flex-wrap gap-2 pt-1">
                      {raioX.disciplinasCriticas.map((disc) => (
                        <button
                          key={disc.disciplinaId}
                          type="button"
                          onClick={() =>
                            abrirQuestoesComFiltro({
                              disciplinaId: disc.disciplinaId,
                            })
                          }
                          className="inline-flex min-h-9 items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 text-white hover:bg-slate-800 font-semibold text-xs text-left transition-colors cursor-pointer"
                        >
                          Treinar {disc.disciplinaNome} ({disc.erros} {disc.erros === 1 ? 'erro' : 'erros'})
                          <ArrowRight className="w-3 h-3" />
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              );
            })()}

            {/* Desempenho por Disciplina */}
            {(() => {
              const porDisciplina = calcularDesempenhoPorDisciplina(
                questoesEmExecucao.map((q) => ({
                  disciplinaId: q.disciplinaId,
                  disciplinaNome: q.disciplinaNome,
                  respostaUsuario: respostas[q.id] || '',
                  gabaritoOficial: q.gabaritoOficial,
                  foiAnulada: q.foiAnulada,
                  peso: pesos?.[q.id],
                })),
                fatorPenalidadeCustom
              );
              if (porDisciplina.length === 0) return null;
              return (
                <div className="pt-4 border-t border-slate-200 space-y-2.5">
                  <div className="flex items-center justify-between text-xs">
                    <h3 className="font-bold text-slate-900 text-sm">
                      Desempenho por matéria
                    </h3>
                    <span className="text-[11px] text-slate-500">
                      {porDisciplina.length} {porDisciplina.length === 1 ? 'matéria avaliada' : 'matérias avaliadas'}
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                    {porDisciplina.map((disc) => (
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
                            {disc.percentual.toLocaleString('pt-BR')}%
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
                        <div className="flex items-center justify-between text-xs text-slate-600 tabular-nums">
                          <span>
                            {disc.acertos} de {disc.totalQuestoes} certas
                            {disc.emBranco > 0 && ` · ${disc.emBranco} em branco`}
                          </span>
                          <span className="font-semibold text-slate-700">
                            {disc.pontosLiquidos.toLocaleString('pt-BR')} pts
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })()}

            <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-xs text-slate-500">
                <Sparkles className="w-4 h-4 text-amber-500" />
                <span>Resultado salvo no Painel, na Revisão espaçada e no Caderno de erros.</span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => iniciarSessaoComQuestoes(questoesEmExecucao, tituloSimuladoAtivo, {
                    minutos: tempoTotalSegundos / 60,
                    corte: notaCorte,
                    penalidade: fatorPenalidadeCustom,
                    pesos,
                  })}
                  className="px-4 py-2 text-xs font-semibold text-slate-900 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" /> Refazer simulado
                </button>
                <button
                  type="button"
                  onClick={handleVoltarAoEstudio}
                  className="px-4 py-2 text-xs font-bold text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors cursor-pointer"
                >
                  Montar outro
                </button>
              </div>
            </div>
          </div>

          {/* Gabarito Comentado */}
          <div className="bg-white border border-slate-200 rounded-xl p-4 sm:p-6 shadow-xs space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
              <div>
                <h3 className="text-base font-bold text-slate-900">
                  Gabarito comentado
                </h3>
                <p className="text-xs text-slate-500">
                  Sua resposta, o gabarito e o comentário de cada questão.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg text-xs">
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
                      : `Em branco (${resultado?.totalEmBranco ?? 0})`}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              {questoesEmExecucao
                .filter((q) => {
                  const resp = respostas[q.id];
                  const acertou = q.foiAnulada || (resp && resp.toUpperCase() === q.gabaritoOficial.toUpperCase());
                  if (filtroGabarito === 'ACERTOS') return acertou;
                  if (filtroGabarito === 'ERRADAS') return resp && !acertou;
                  if (filtroGabarito === 'BRANCO') return !resp && !q.foiAnulada;
                  return true;
                })
                .map((q) => {
                  const idx = questoesEmExecucao.indexOf(q);
                  const resp = respostas[q.id];
                  const acertou = resp && resp.toUpperCase() === q.gabaritoOficial.toUpperCase();
                  const emBranco = !resp;

                  return (
                    <div
                      key={q.id}
                      className="border border-slate-200 rounded-xl p-4 sm:p-5 space-y-4"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs pb-3 border-b border-slate-100">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-bold text-slate-900 dark:text-[#e6e6eb]">Questão {idx + 1}</span>
                          <ProcedenciaQuestao questao={q} />
                          <span className="min-w-0 break-words text-slate-500">
                            {q.disciplinaNome}
                            {q.topicoNome && q.topicoNome !== q.disciplinaNome && ` · ${q.topicoNome}`}
                          </span>
                        </div>

                        <div>
                          {q.foiAnulada ? `Anulada (+${pontos(q)})` : acertou ? (
                            <span className="text-emerald-700 font-semibold inline-flex items-center gap-1">
                              <Check className="w-3.5 h-3.5" /> +{pontos(q)} {pontos(q) === '1' ? 'ponto' : 'pontos'}
                            </span>
                          ) : emBranco ? (
                            <span className="text-slate-500 font-medium">
                              0 pontos (em branco)
                            </span>
                          ) : (
                            <span className="text-rose-700 font-semibold inline-flex items-center gap-1">
                              <XCircle className="w-3.5 h-3.5" />
                              {fatorPenalidadeCustom > 0
                                ? `−${(fatorPenalidadeCustom * (pesos?.[q.id] ?? 1)).toLocaleString('pt-BR')} ponto`
                                : '0 pontos'}
                            </span>
                          )}
                        </div>
                      </div>

                      <EnunciadoQuestao questao={q} tamanho="sm" recolherTexto />
                      <AlternativasCorrigidas questao={q} resposta={resp} />
                      {emBranco && !q.foiAnulada && (
                        <p className="text-xs text-slate-600 dark:text-[#b4b4c2]">Você deixou esta questão em branco.</p>
                      )}
                      <QuestionExplanation questao={q} compact />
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
