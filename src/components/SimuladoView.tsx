import React, { useState, useEffect, useEffectEvent, useMemo, useCallback, useRef } from 'react';
import { useApp } from '../context/AppContext';
import { CONCURSOS_DATA } from '../data/concursos';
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
import { sanitizarUrlExterna } from '../utils/urlSecurity';
import { criarFiltroPerfilProva, montarSimuladoAdaptativo } from '../utils/adaptiveSimulado';
import { calcularRaioXPosSimulado } from '../utils/simuladoQuestoesIntelligence';
import { resumirCartaoResposta } from '../utils/simuladoCartao';
import { RecortadorProvaPanel } from './RecortadorProvaPanel';
import { CadernoLongoPlayer } from './CadernoLongoPlayer';
import { Questao } from '../types';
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

const concursoPcto = CONCURSOS_DATA.find(c => c.id === 'pcto-investigador')!;
const compativelPcto = criarFiltroPerfilProva(concursoPcto);

interface SimuladoSessionData {
  notaCorte?: number;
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
  const [abaStudio, setAbaStudio] = useState<AbaStudio>('CADERNOS_LONGOS');
  const [cadernoLongoInicialId, setCadernoLongoInicialId] = useState<string | null>(null);
  const [totalAdaptativo, setTotalAdaptativo] = useState<number>(30);
  const [concursoMultibancas, setConcursoMultibancas] = useState<string | null>(null);
  const multibancas = concursoMultibancas === concursoAtivo.id;

  // Filtros do Montador (Escolher Prova & Banca)
  const [bancaSelecionada, setBancaSelecionada] = useState<string>('TODAS');
  const [provaSelecionada, setProvaSelecionada] = useState<string>('TODAS');
  const [anoSelecionado, setAnoSelecionado] = useState<string>('TODOS');
  const [formatoSelecionado, setFormatoSelecionado] = useState<'TODOS' | 'MULTIPLA_ESCOLHA' | 'CERTO_ERRADO'>('TODOS');
  const [disciplinasSelecionadas, setDisciplinasSelecionadas] = useState<string[]>([]);
  const [ordemQuestoes, setOrdemQuestoes] = useState<'ORIGINAL' | 'ALEATORIA'>('ORIGINAL');
  const [quantidadeMaxima, setQuantidadeMaxima] = useState<number>(15);
  const [idsExcluidosManualmente, setIdsExcluidosManualmente] = useState<string[]>([]);
  const [limitePreview, setLimitePreview] = useState<number>(40);
  const [bannerPreset, setBannerPreset] = useState<string | null>(null);
  const [presetPcto, setPresetPcto] = useState(false);
  const concursoMontador = presetPcto ? concursoPcto : concursoAtivo;

  // Configurações de execução
  const [duracaoMinutos, setDuracaoMinutos] = useState<number>(45);
  const [penalidadeMontador, setPenalidadeMontador] = useState<number>(
    concursoAtivo.regrasPontuacao.temPenalizacaoErro ? concursoAtivo.regrasPontuacao.fatorPenalizacao : 0
  );
  const [fatorPenalidadeCustom, setFatorPenalidadeCustom] = useState(penalidadeMontador);
  const [modoCorrecao, setModoCorrecao] = useState<'AO_FINAL' | 'IMEDIATA'>('AO_FINAL');
  const [modoCadernoOficial, setModoCadernoOficial] = useState<boolean>(true);

  // Estados da Sala de Prova em andamento
  const [simuladoIniciado, setSimuladoIniciado] = useState(false);
  const [notaCorte, setNotaCorte] = useState(0);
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
    const banco = presetPcto ? todasQuestoes.filter(compativelPcto) : todasQuestoes;
    return filtrarQuestoesParaSimulado(banco, {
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
    presetPcto,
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
    (lista: Questao[], titulo: string, opcoes: { penalidade?: number; minutos?: number; corte?: number } = {}) => {
      if (lista.length === 0) return;
      entregue.current = false;
      const totalSegundos = (opcoes.minutos ?? duracaoMinutos) * 60;
      setNotaCorte(opcoes.corte ?? calcularCorteProporcional(lista.length, concursoAtivo.regrasPontuacao));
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
      multibancas,
    });
    const { distribuicao } = simulado;
    const totalComErro = distribuicao.filter((d) => d.errosQtd > 0).length;
    return {
      ...simulado,
      top3: distribuicao.filter((d) => d.cotaQuestoes > 0).slice(0, 3),
      totalComErro,
    };
  }, [concursoAtivo, tentativas, todasQuestoes, totalAdaptativo, multibancas]);

  const handleIniciarSimuladoAdaptativo = () => {
    if (!previaAdaptativa.questoes.length || bancoQuestoesCarregando) return;
    iniciarSessaoComQuestoes(previaAdaptativa.questoes, previaAdaptativa.titulo, {
      minutos: previaAdaptativa.duracaoMinutosSugerida,
      penalidade: previaAdaptativa.fatorPenalidadeSugerido,
    });
  };

  // Consome preset vindo de ExamInventoryView ou outras telas
  useEffect(() => {
    if (!simuladoPreset) return;

    setPresetPcto(false);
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
      const cebraspe = normalizarNomeBanca(simuladoPreset.banca) === 'CEBRASPE / CESPE';
      setPenalidadeMontador(cebraspe && simuladoPreset.formato !== 'MULTIPLA_ESCOLHA' ? 1 : 0);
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
      pontuacaoMaxima: questoesEmExecucao.length,
    });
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
      `${bancaSelecionada === 'TODAS' ? 'Multibancas' : bancaSelecionada} · ${
        provaSelecionada === 'TODAS' ? 'Caderno Personalizado' : provaSelecionada
      }`;
    iniciarSessaoComQuestoes(questoesProntasParaIniciar, titulo, {
      corte: calcularCorteProporcional(questoesProntasParaIniciar.length, concursoMontador.regrasPontuacao),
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
  const totalRespondidas = Object.keys(respostas).length;
  const totalEmBranco = totalQuestoes - totalRespondidas;
  const totalMarcadas = marcadasRevisao.length;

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
              ? 'Boletim e gabarito do simulado'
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
                  ? 'bg-slate-900 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-white/60'
              }`}
            >
              <BookOpenText className="w-3.5 h-3.5 shrink-0" />
              <span>1. Cadernos Longos ({CONCURSOS_DATA.length} Carreiras)</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={abaStudio === 'ESCOLHER'}
              onClick={() => setAbaStudio('ESCOLHER')}
              className={`px-3.5 py-2.5 rounded-lg text-xs font-semibold transition-all flex items-center justify-center gap-2 cursor-pointer ${
                abaStudio === 'ESCOLHER'
                  ? 'bg-slate-900 text-white shadow-xs'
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
                  ? 'bg-slate-900 text-white shadow-xs'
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
                  ? 'bg-slate-900 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-white/60'
              }`}
            >
              <Scissors className="w-3.5 h-3.5 shrink-0" />
              <span>4. Colar & Recortar Caderno</span>
            </button>
          </div>

          {/* Card Compacto de Simulado Adaptativo (1 clique) */}
          <div className="bg-white border border-slate-200 rounded-xl p-4 sm:p-5 shadow-xs flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="space-y-1.5 min-w-0">
              <div className="flex items-center gap-2">
                <span className="w-7 h-7 rounded-lg bg-indigo-50 text-indigo-700 border border-indigo-200 flex items-center justify-center shrink-0">
                  <Target className="w-4 h-4" />
                </span>
                <h2 className="text-sm font-bold text-slate-900">
                  Simulado Adaptativo · {concursoAtivo.sigla}
                </h2>
                <span className="text-[11px] font-medium text-indigo-700 bg-indigo-50 border border-indigo-200 px-2 py-0.5 rounded">
                  Pesos + Erros
                </span>
              </div>
              <p className="text-xs text-slate-600">
                Treino por peso das disciplinas e histórico de erros
                {previaAdaptativa.totalComErro > 0
                  ? ` (${previaAdaptativa.totalComErro} matéria(s) reforçada(s) por erros recentes).`
                  : ' (priorizando questões inéditas do seu edital).'}
              </p>
              <label className="flex min-h-11 items-center gap-2 text-sm font-medium cursor-pointer">
                <input
                  type="checkbox"
                  className="size-5 shrink-0 accent-indigo-700 focus-visible:ring-2 focus-visible:ring-indigo-500"
                  checked={multibancas}
                  onChange={e => setConcursoMultibancas(e.target.checked ? concursoAtivo.id : null)}
                />
                Incluir outras bancas mantendo as matérias e o formato
              </label>
              <p aria-live="polite" className="text-xs text-slate-700">
                {multibancas ? 'Treino multibancas' : concursoAtivo.banca} · {concursoAtivo.formatoProva}
                {previaAdaptativa.questoes.length > 0 && (
                  <> · {previaAdaptativa.duracaoMinutosSugerida} min · 1 ponto por acerto
                    {' '}· desconto por erro de {previaAdaptativa.fatorPenalidadeSugerido} pt
                    {' '}· corte {calcularCorteProporcional(previaAdaptativa.questoes.length, concursoAtivo.regrasPontuacao)} pts</>
                )}
              </p>
              {previaAdaptativa.aviso && !bancoQuestoesCarregando && (
                <p role="status" className="text-xs font-semibold text-amber-900">
                  {previaAdaptativa.aviso}
                </p>
              )}
              {previaAdaptativa.top3.length > 0 && (
                <div className="flex flex-wrap items-center gap-2 pt-0.5 text-[11px] text-slate-700">
                  <span className="text-slate-400 font-medium">Top prioridades:</span>
                  {previaAdaptativa.top3.map((d) => (
                    <span
                      key={d.disciplinaId}
                      className="px-2 py-0.5 rounded bg-slate-100 border border-slate-200 font-medium"
                    >
                      {d.nome}: {d.cotaQuestoes} itens
                      {d.errosQtd > 0 ? ` · ${Math.round(d.taxaErro * 100)}% erro` : ''}
                    </span>
                  ))}
                </div>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <div className="inline-flex rounded-lg border border-slate-200 bg-slate-50 p-0.5" role="group" aria-label="Quantidade de itens no simulado adaptativo">
                {[20, 30, 45, 60].map((qtd) => (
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
                    {qtd}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={handleIniciarSimuladoAdaptativo}
                disabled={bancoQuestoesCarregando || !previaAdaptativa.questoes.length}
                className="min-h-11 px-4 py-2 text-xs font-bold text-white bg-indigo-700 hover:bg-indigo-800 rounded-lg transition-colors inline-flex items-center gap-1.5 cursor-pointer disabled:cursor-not-allowed disabled:opacity-60"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>{bancoQuestoesCarregando ? 'Carregando banco' : previaAdaptativa.aviso
                  ? previaAdaptativa.questoes.length ? `Iniciar com ${previaAdaptativa.questoes.length} itens` : 'Sem itens compatíveis'
                  : multibancas ? 'Iniciar treino multibancas' : 'Iniciar Adaptativo'}</span>
              </button>
            </div>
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
                      <span className="text-slate-400 block text-[10px] uppercase tracking-wider">
                        Configuração do simulado
                      </span>
                      <strong className="font-semibold">{bannerPreset}</strong>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setBannerPreset(null);
                        setPresetPcto(false);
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
                        Filtros do caderno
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
                        setPresetPcto(false);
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
                          setPresetPcto(false);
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
                        className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 bg-white text-slate-900 focus:outline-none focus:ring-1 focus:ring-slate-900"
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
                        className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 bg-white text-slate-900 focus:outline-none focus:ring-1 focus:ring-slate-900"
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
                        onChange={(e) => {
                          const formato = e.target.value as typeof formatoSelecionado;
                          setFormatoSelecionado(formato);
                          setPresetPcto(false);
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
                        Recorte de Itens do Caderno ({questoesProntasParaIniciar.length.toLocaleString('pt-BR')} selecionadas de {questoesDisponiveisNoFiltro.length.toLocaleString('pt-BR')})
                      </h3>
                      <p className="text-[11px] text-slate-500">
                        Desmarque itens específicos para montar um caderno sob medida mantendo a numeração original.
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
                        className="px-3.5 py-2 text-xs font-semibold text-white bg-slate-900 rounded-lg cursor-pointer"
                      >
                        Pesquisar essa prova na Web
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
                      Resumo do Caderno
                    </span>
                    <div className="mt-1 flex items-baseline justify-between">
                      <span className="text-2xl font-bold text-slate-900 font-mono tabular-nums">
                        {questoesProntasParaIniciar.length}
                      </span>
                      <span className="text-xs text-slate-500">
                        questões · corte {calcularCorteProporcional(questoesProntasParaIniciar.length, concursoMontador.regrasPontuacao)} pts ({concursoMontador.sigla})
                      </span>
                    </div>
                  </div>

                  <div className="space-y-3.5 text-xs">
                    <div className="space-y-1.5">
                      <span className="font-semibold text-slate-700 block">
                        Presets Rápidos de Prova
                      </span>
                      <div className="grid grid-cols-2 gap-1.5">
                        <button
                          type="button"
                          onClick={() => {
                            setQuantidadeMaxima(30);
                            setDuracaoMinutos(90);
                            setOrdemQuestoes('ALEATORIA');
                            setIdsExcluidosManualmente([]);
                            setBannerPreset('Preset aplicado: 30 questões · 1h30 de prova.');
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
                            setBannerPreset('Preset aplicado: 45 questões · 2h15 de prova.');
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
                            setBannerPreset('Preset aplicado: 60 questões · 3h00 de prova.');
                          }}
                          className={`px-2 py-1.5 rounded-lg border text-[11px] font-medium transition-colors cursor-pointer ${
                            quantidadeMaxima === 60 && duracaoMinutos === 180
                              ? 'border-slate-900 bg-slate-900 text-white'
                              : 'border-slate-200 text-slate-700 hover:border-slate-400 bg-slate-50'
                          }`}
                        >
                          60 itens (3h00)
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setBancaSelecionada('CEBRASPE / CESPE');
                            setPresetPcto(true);
                            setProvaSelecionada('TODAS');
                            setAnoSelecionado('TODOS');
                            setFormatoSelecionado('MULTIPLA_ESCOLHA');
                            setDisciplinasSelecionadas([]);
                            setQuantidadeMaxima(80);
                            setDuracaoMinutos(270);
                            setPenalidadeMontador(0);
                            setOrdemQuestoes('ALEATORIA');
                            setIdsExcluidosManualmente([]);
                            setBannerPreset(
                              'Treino PC-TO 2027 · A–E CEBRASPE'
                            );
                          }}
                          className={`px-2 py-1.5 rounded-lg border text-[11px] font-semibold transition-colors cursor-pointer ${
                            presetPcto && quantidadeMaxima === 80 &&
                            duracaoMinutos === 270 &&
                            penalidadeMontador === 0 &&
                            formatoSelecionado === 'MULTIPLA_ESCOLHA'
                              ? 'border-blue-700 bg-blue-700 text-white'
                              : 'border-blue-200 text-blue-800 hover:border-blue-400 bg-blue-50'
                          }`}
                        >
                          80 itens PC-TO
                        </button>
                      </div>
                      <p className="text-[10px] text-slate-500 leading-snug">
                        PC-TO: 80 itens A–E CEBRASPE · 4h30 · sem desconto por erro · corte 40 pts.
                      </p>
                    </div>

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
                        <option value={30}>Até 30 questões (Bloco Rápido)</option>
                        <option value={45}>Até 45 questões (Simulado Médio)</option>
                        <option value={50}>Até 50 questões (Caderno Padrão)</option>
                        <option value={60}>Até 60 questões (Simulado Estendido)</option>
                        <option value={80}>Até 80 questões (PC-TO / PC / PM / PP)</option>
                        <option value={120}>Até 120 questões (Maratona PF / CESPE)</option>
                      </select>
                    </div>

                    <div className="space-y-1">
                      <label htmlFor="sim-ordem" className="font-semibold text-slate-700 block">
                        Ordem das Questões
                      </label>
                      <select
                        id="sim-ordem"
                        value={ordemQuestoes}
                        onChange={(e) => setOrdemQuestoes(e.target.value as 'ORIGINAL' | 'ALEATORIA')}
                        className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-slate-900"
                      >
                        <option value="ORIGINAL">Ordem Original do Caderno (Q#)</option>
                        <option value="ALEATORIA">Ordem Embaralhada</option>
                      </select>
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
                        <option value={90}>90 minutos (30 itens)</option>
                        <option value={120}>120 minutos (Maratona)</option>
                        <option value={135}>135 minutos (2h15 · 45 itens)</option>
                        <option value={180}>180 minutos (3h00 · 60 itens)</option>
                        <option value={270}>270 minutos (4h30 · Prova PC-TO)</option>
                      </select>
                    </div>

                    <div className="space-y-1">
                      <label htmlFor="sim-penalidade" className="font-semibold text-slate-700 block">
                        Regra de Penalização
                      </label>
                      <select
                        id="sim-penalidade"
                        value={penalidadeMontador}
                        onChange={(e) => setPenalidadeMontador(Number(e.target.value))}
                        className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-slate-900"
                      >
                        <option value={1}>CEBRASPE Certo/Errado (1 Erro anula 1 Acerto)</option>
                        <option value={0.5}>Moderada (2 Erros anulam 1 Acerto)</option>
                        <option value={0}>Sem Penalidade (PC-TO / FSADU / FGV)</option>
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
                              ? 'border-slate-900 bg-slate-900 text-white'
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
                              ? 'border-slate-900 bg-slate-900 text-white'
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
                    className="w-full px-5 py-3 text-xs font-bold text-white bg-slate-900 hover:bg-slate-800 disabled:opacity-40 rounded-lg transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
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
          {/* Coluna da Questão Principal (75%) */}
          <div className="lg:col-span-3 bg-white border border-slate-200 rounded-xl p-6 shadow-xs space-y-6">
            {/* Cabeçalho Modo Caderno Oficial (quando ativado) */}
            {modoCadernoOficial && (
              <div className="bg-slate-50 border border-slate-200 rounded-lg px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-700 font-mono">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-bold text-slate-900 uppercase">CADERNO DE TREINO</span>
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
                      ? 'bg-slate-900 text-white border-slate-900'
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
              <div className="bg-slate-50 p-4 rounded-lg border border-slate-200 text-xs text-slate-700 leading-relaxed font-serif">
                <strong className="font-sans text-slate-900 block mb-1">Texto de Apoio:</strong>
                {questaoAtiva.textoBase}
              </div>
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
                      className={`flex-1 text-left p-3.5 rounded-lg border transition-all text-xs flex items-start gap-3 cursor-pointer ${estilo}`}
                    >
                      <span
                        className={`w-6 h-6 rounded-md flex items-center justify-center font-bold text-xs shrink-0 font-mono ${
                          selecionada ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-700'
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
              <div className="bg-slate-50 p-4 rounded-lg border border-slate-200 text-xs text-slate-700 space-y-1">
                <span className="font-semibold text-slate-900 block">
                  Gabarito: {questaoAtiva.gabaritoOficial} · Comentário Preliminar:
                </span>
                <p className="text-[11px] leading-relaxed text-slate-600 whitespace-pre-line">
                  {questaoAtiva.explicacao}
                </p>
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
                className="px-4 py-1.5 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded disabled:opacity-30 inline-flex items-center gap-1 cursor-pointer"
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
                <div className="bg-white dark:bg-[#0b0b0f] border border-slate-200 dark:border-[#1b1b22] rounded-xl p-4 shadow-xs space-y-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-slate-900 dark:text-[#e6e6eb]">Cartão de Respostas</span>
                    <span className="text-slate-500 dark:text-[#9898a6] font-mono tabular-nums text-[11px]">
                      {resumoCartao.respondidas}/{resumoCartao.total}
                    </span>
                  </div>

                  {/* Filtro rápido do cartão */}
                  <div className="grid grid-cols-3 gap-1 p-0.5 rounded-lg bg-slate-100 dark:bg-[#14141c] text-[11px]">
                    {([
                      { id: 'TODAS', rotulo: 'Todas' },
                      { id: 'BRANCO', rotulo: `Branco (${resumoCartao.emBranco})` },
                      { id: 'REVISAR', rotulo: `Revisar (${resumoCartao.marcadas})` },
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
                        : 'Nenhuma questão marcada para revisão.'}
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
                      <span>Para Revisar</span>
                      <strong className="text-amber-800 dark:text-amber-400 font-mono tabular-nums">{resumoCartao.marcadas}</strong>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>Em Branco</span>
                      <strong className="text-slate-600 dark:text-[#b4b4c0] font-mono tabular-nums">{resumoCartao.emBranco}</strong>
                    </div>
                  </div>
                </div>
              );
            })()}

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
              <div className="fixed inset-0 z-50 bg-slate-900/50 dark:bg-black/75 backdrop-blur-xs flex items-center justify-center p-4">
                <div
                  role="dialog"
                  aria-modal="true"
                  aria-labelledby="titulo-confirmar-entrega"
                  className="bg-white dark:bg-[#0e0e14] text-slate-900 dark:text-[#e6e6eb] rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 dark:border-[#242430] space-y-4 max-h-[90vh] overflow-y-auto"
                >
                  <div className="space-y-1">
                    <h3 id="titulo-confirmar-entrega" className="text-base font-bold">
                      Conferência final antes de entregar
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-[#9898a6]">
                      Verifique o cartão-resposta abaixo ou clique em qualquer item pendente para revisá-lo antes da correção.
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
                      <div className="text-[11px] text-amber-800/80 dark:text-amber-300/80">Para revisar</div>
                    </div>
                  </div>

                  {resumoModal.itensMarcados.length > 0 && (
                    <div className="space-y-1.5">
                      <div className="text-[11px] font-semibold text-amber-800 dark:text-amber-400">
                        Ir para itens marcados para revisão:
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
                        Ir para itens em branco:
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
                    <label className="flex items-start gap-2.5 p-3 rounded-xl border border-slate-200 dark:border-[#23232e] bg-slate-50/70 dark:bg-[#12121a] text-xs text-slate-700 dark:text-[#cfcfd8] cursor-pointer">
                      <input
                        type="checkbox"
                        checked={confirmoPendencias}
                        onChange={(e) => setConfirmoPendencias(e.target.checked)}
                        className="mt-0.5 accent-orange-600"
                      />
                      <span>
                        Confirmo que desejo entregar o simulado mesmo com{' '}
                        {resumoModal.emBranco} item(ns) em branco e {resumoModal.marcadas} marcado(s) para revisão.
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
                      Confirmar e entregar
                    </button>
                  </div>
                </div>
              </div>
            );
          })()}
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
                {resultado?.aprovado ? 'Atingiu o corte do simulado' : 'Simulado Finalizado'}
              </h2>
              <p className="text-xs text-slate-600 max-w-md mx-auto">
                {resultado?.mensagemCriterio}
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 text-center">
                <span className="text-slate-400 block mb-1">Acertos Brutos</span>
                <span className="text-2xl font-bold text-emerald-700 font-mono tabular-nums">
                  +{resultado?.totalAcertos}
                </span>
                <span className="text-slate-500 block text-[11px] mt-0.5">
                  de {resultado?.totalQuestoes} itens
                </span>
              </div>

              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 text-center">
                <span className="text-slate-400 block mb-1">Penalidade</span>
                <span className="text-2xl font-bold text-rose-700 font-mono tabular-nums">
                  -{resultado?.penalidadeTotal}
                </span>
                <span className="text-slate-500 block text-[11px] mt-0.5">
                  {resultado?.totalErros} erros · {resultado?.totalEmBranco} em branco
                </span>
              </div>

              <div className="bg-slate-900 text-white p-4 rounded-xl text-center">
                <span className="text-slate-300 block mb-1">Nota Líquida Final</span>
                <span className="text-2xl font-bold text-amber-300 font-mono tabular-nums">
                  {resultado?.pontosLiquidos}
                </span>
                <span className="text-slate-300 block text-[11px] mt-0.5">
                  Corte: {resultado?.notaMinimaAprovacao} pts
                </span>
              </div>

              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 text-center">
                <span className="text-slate-400 block mb-1">Aproveitamento</span>
                <span className="text-2xl font-bold text-indigo-700 font-mono tabular-nums">
                  {resultado?.percentualAproveitamento}%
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
                      Raio-X Pós-Simulado & Recuperação Imediata
                    </span>
                    {(raioX.tempoMedioAcertosSeg !== null || raioX.tempoMedioErrosSeg !== null) && (
                      <span className="text-[11px] font-mono text-orange-900/80">
                        {raioX.tempoMedioAcertosSeg !== null ? `Acertos: ${raioX.tempoMedioAcertosSeg}s/q` : ''}
                        {raioX.tempoMedioAcertosSeg !== null && raioX.tempoMedioErrosSeg !== null ? ' · ' : ''}
                        {raioX.tempoMedioErrosSeg !== null ? `Erros: ${raioX.tempoMedioErrosSeg}s/q` : ''}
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
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 text-white hover:bg-orange-600 font-semibold text-[11px] transition-colors cursor-pointer"
                        >
                          Recuperar {disc.disciplinaNome} ({disc.erros} erros · {disc.taxaAcerto}%)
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
                })),
                fatorPenalidadeCustom
              );
              if (porDisciplina.length === 0) return null;
              return (
                <div className="pt-4 border-t border-slate-200 space-y-2.5">
                  <div className="flex items-center justify-between text-xs">
                    <h3 className="font-bold text-slate-900 uppercase tracking-wider text-[11px]">
                      Desempenho por Disciplina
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
              );
            })()}

            <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-xs text-slate-500">
                <Sparkles className="w-4 h-4 text-amber-500" />
                <span>Desempenho registrado no Painel, Revisão SM-2 e Caderno de Erros.</span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => iniciarSessaoComQuestoes(questoesEmExecucao, tituloSimuladoAtivo, {
                    minutos: tempoTotalSegundos / 60,
                    corte: notaCorte,
                    penalidade: fatorPenalidadeCustom,
                  })}
                  className="px-4 py-2 text-xs font-semibold text-slate-900 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" /> Refazer Este Caderno
                </button>
                <button
                  type="button"
                  onClick={handleVoltarAoEstudio}
                  className="px-4 py-2 text-xs font-bold text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors cursor-pointer"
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
                  Gabarito comentado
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
                  const acertou = q.foiAnulada || (resp && resp.toUpperCase() === q.gabaritoOficial.toUpperCase());
                  if (filtroGabarito === 'ACERTOS') return acertou;
                  if (filtroGabarito === 'ERRADAS') return resp && !acertou;
                  if (filtroGabarito === 'BRANCO') return !resp && !q.foiAnulada;
                  return true;
                })
                .map((q, idx) => {
                  const resp = respostas[q.id];
                  const acertou = resp && resp.toUpperCase() === q.gabaritoOficial.toUpperCase();
                  const emBranco = !resp;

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
                          <span className="min-w-0 break-words text-slate-500">
                            {q.disciplinaNome}
                            {q.topicoNome && q.topicoNome !== q.disciplinaNome && ` · ${q.topicoNome}`}
                          </span>
                        </div>

                        <div>
                          {q.foiAnulada ? 'Anulada (+1)' : acertou ? (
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
                          <span className="text-slate-500 mr-1.5">Gabarito:</span>
                          <strong className="text-emerald-700">Opção {q.gabaritoOficial}</strong>
                        </div>
                      </div>

                      <div className="text-xs text-slate-700 space-y-2">
                        <div>
                          <strong className="text-slate-900 block mb-0.5">Fundamentação:</strong>
                          <p className="leading-relaxed whitespace-pre-line text-slate-600">
                            {q.explicacao}
                          </p>
                        </div>

                        {q.armadilhaIdentificada && (
                          <div className="bg-amber-50/70 p-3 rounded border border-amber-200/80 text-[11px] text-amber-900">
                            <strong className="block mb-0.5">Pegadinha da Banca:</strong>
                            {q.armadilhaIdentificada}
                          </div>
                        )}

                        {q.estrategiaResolucao && (
                          <div className="bg-indigo-50/60 p-3 rounded border border-indigo-200/80 text-[11px] text-indigo-950">
                            <strong className="block mb-0.5">Estratégia &amp; Macete Rápido:</strong>
                            {q.estrategiaResolucao}
                          </div>
                        )}

                        {(() => {
                          const urlSegura = sanitizarUrlExterna(q.fonteOficialUrl);
                          if (!urlSegura) return null;
                          return (
                            <div className="pt-1 flex items-center justify-between gap-2 text-[11px]">
                              <span className="text-slate-500 truncate">{q.fonteNome}</span>
                              <a
                                href={urlSegura}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 font-semibold text-indigo-700 hover:underline shrink-0"
                              >
                                <span>Consultar referência</span>
                                <ExternalLink className="w-3 h-3" />
                              </a>
                            </div>
                          );
                        })()}
                      </div>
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
