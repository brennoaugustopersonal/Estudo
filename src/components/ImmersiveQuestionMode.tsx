import React, { useEffect, useMemo, useState } from 'react';
import { ignorarAtalhoQuestao } from '../utils/atalhosQuestoes';
import { createPortal } from 'react-dom';
import {
  Bookmark,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Clock,
  ExternalLink,
  Flag,
  Minimize2,
  Pause,
  Play,
  RotateCcw,
  Timer,
  TrendingUp,
  X,
  XCircle,
  AlertTriangle,
  Zap,
} from 'lucide-react';
import type { GrauConfiancaUsuario, Questao, TipoErroClassificacao } from '../types';
import { sanitizarUrlExterna } from '../utils/urlSecurity';
import {
  META_SEGUNDOS_POR_QUESTAO,
  calcularEstatisticasTempoSessao,
  calcularLarguraBarraTempo,
  classificarRitmoItem,
  formatarCronometro,
  formatarTempoCurto,
  obterMetaRitmo,
  type RegistroTempoItem,
} from '../utils/tempoQuestoes';

interface ImmersiveQuestionModeProps {
  questoes: Questao[];
  indiceAtual: number;
  onIrParaIndice: (novoIndice: number) => void;
  respostaSelecionada: string;
  onSelecionarResposta: (letra: string) => void;
  confianca: GrauConfiancaUsuario;
  onAlterarConfianca: (nivel: GrauConfiancaUsuario) => void;
  tipoErro: TipoErroClassificacao | undefined;
  onAlterarTipoErro: (tipo: TipoErroClassificacao) => void;
  respondida: boolean;
  onConfirmarResposta: () => void;
  segundosDecorridos: number;
  cronometroPausado: boolean;
  onAlternarPausa: () => void;
  ehFavorita: boolean;
  onAlternarFavorito: (questaoId: string) => void;
  registrosSessao: RegistroTempoItem[];
  onReiniciarSessao: () => void;
  onSair: () => void;
  abrirEstatisticasInicial?: boolean;
}

const CLASSES_FONTE_ENUNCIADO = [
  'text-base sm:text-[17px] leading-relaxed',
  'text-lg sm:text-[19px] leading-relaxed',
  'text-xl sm:text-[22px] leading-relaxed',
];

const CLASSES_FONTE_OPCAO = [
  'text-sm leading-relaxed',
  'text-[15px] leading-relaxed',
  'text-base leading-relaxed',
];

export const ImmersiveQuestionMode: React.FC<ImmersiveQuestionModeProps> = ({
  questoes,
  indiceAtual,
  onIrParaIndice,
  respostaSelecionada,
  onSelecionarResposta,
  confianca,
  onAlterarConfianca,
  tipoErro,
  onAlterarTipoErro,
  respondida,
  onConfirmarResposta,
  segundosDecorridos,
  cronometroPausado,
  onAlternarPausa,
  ehFavorita,
  onAlternarFavorito,
  registrosSessao,
  onReiniciarSessao,
  onSair,
  abrirEstatisticasInicial = false,
}) => {
  const [tamanhoFonte, setTamanhoFonte] = useState<number>(0);
  const [mostrarGavetaStats, setMostrarGavetaStats] = useState<boolean>(abrirEstatisticasInicial);
  const [mostrarRelatorioFinal, setMostrarRelatorioFinal] = useState<boolean>(false);
  const [mostrarDistratores, setMostrarDistratores] = useState<boolean>(true);
  const [filtroRevisao, setFiltroRevisao] = useState<'TODAS' | 'ERRADAS' | 'LENTAS'>('TODAS');

  const questaoAtual = questoes[indiceAtual];
  const registroPorId = useMemo(() => {
    const mapa = new Map<string, RegistroTempoItem>();
    for (const r of registrosSessao) {
      mapa.set(r.questaoId, r);
    }
    return mapa;
  }, [registrosSessao]);

  const registroAtual = questaoAtual ? registroPorId.get(questaoAtual.id) : undefined;
  const stats = useMemo(
    () => calcularEstatisticasTempoSessao(registrosSessao, META_SEGUNDOS_POR_QUESTAO),
    [registrosSessao]
  );

  // Travar rolagem de fundo enquanto o modo imersivo estiver ativo
  const dialogo = React.useRef<HTMLDivElement>(null);
  useEffect(() => {
    const anterior = document.activeElement;
    dialogo.current?.focus({ preventScroll: true });
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
      if (anterior instanceof HTMLElement) anterior.focus({ preventScroll: true });
    };
  }, []);

  // Ao mudar de questão, reabre explicação de distratores para revisão rápida
  useEffect(() => {
    setMostrarDistratores(true);
  }, [indiceAtual]);

  // Atalhos de teclado dedicados ao modo imersivo
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (ignorarAtalhoQuestao(e, dialogo.current)) return;

      if (e.key === 'Escape') {
        e.preventDefault();
        if (mostrarGavetaStats) {
          setMostrarGavetaStats(false);
        } else if (mostrarRelatorioFinal) {
          setMostrarRelatorioFinal(false);
        } else {
          onSair();
        }
        return;
      }

      if (mostrarRelatorioFinal || !questaoAtual) return;

      if (e.key === 't' || e.key === 'T') {
        e.preventDefault();
        setMostrarGavetaStats((visivel) => !visivel);
        return;
      }

      if (mostrarGavetaStats) return;

      if (e.code === 'Space' && !respondida) {
        e.preventDefault();
        onAlternarPausa();
        return;
      }

      if (e.key === 'ArrowRight') {
        e.preventDefault();
        if (indiceAtual < questoes.length - 1) onIrParaIndice(indiceAtual + 1);
        return;
      }

      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        if (indiceAtual > 0) onIrParaIndice(indiceAtual - 1);
        return;
      }

      if (e.key === 'Enter') {
        e.preventDefault();
        if (!respondida && respostaSelecionada) {
          onConfirmarResposta();
        } else if (respondida && indiceAtual < questoes.length - 1) {
          onIrParaIndice(indiceAtual + 1);
        }
        return;
      }

      if (!respondida && questaoAtual.alternativas?.length) {
        const lower = e.key.toLowerCase();
        const porLetra = questaoAtual.alternativas.find((a) => a.letra.toLowerCase() === lower);
        if (porLetra) {
          e.preventDefault();
          onSelecionarResposta(porLetra.letra);
          return;
        }
        const idxNum = parseInt(lower, 10);
        if (idxNum >= 1 && idxNum <= questaoAtual.alternativas.length) {
          e.preventDefault();
          onSelecionarResposta(questaoAtual.alternativas[idxNum - 1].letra);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [
    indiceAtual,
    mostrarGavetaStats,
    mostrarRelatorioFinal,
    onAlternarPausa,
    onConfirmarResposta,
    onIrParaIndice,
    onSair,
    onSelecionarResposta,
    questaoAtual,
    questoes.length,
    respondida,
    respostaSelecionada,
  ]);

  if (!questaoAtual) return null;

  const segundosExibidos = registroAtual && respondida ? registroAtual.tempoSegundos : segundosDecorridos;
  const ritmoAtual = classificarRitmoItem(segundosExibidos, META_SEGUNDOS_POR_QUESTAO);
  const metaRitmo = obterMetaRitmo(ritmoAtual);
  const progressoBarraPct = Math.min(100, Math.round((segundosExibidos / (META_SEGUNDOS_POR_QUESTAO * 1.5)) * 100));
  const acertou = respondida && respostaSelecionada.toUpperCase() === questaoAtual.gabaritoOficial.toUpperCase();
  const urlFonteSegura = sanitizarUrlExterna(questaoAtual.fonteOficialUrl);

  // Janela de bolinhas clicáveis ao redor do item atual
  const tamanhoJanela = 11;
  const metade = Math.floor(tamanhoJanela / 2);
  let inicioJanela = Math.max(0, indiceAtual - metade);
  let fimJanela = Math.min(questoes.length, inicioJanela + tamanhoJanela);
  if (fimJanela - inicioJanela < tamanhoJanela) {
    inicioJanela = Math.max(0, fimJanela - tamanhoJanela);
  }
  const indicesJanela = Array.from({ length: fimJanela - inicioJanela }, (_, i) => inicioJanela + i);

  const pularParaQuestaoId = (questaoId: string) => {
    const idx = questoes.findIndex((q) => q.id === questaoId);
    if (idx >= 0) {
      onIrParaIndice(idx);
      setMostrarGavetaStats(false);
      setMostrarRelatorioFinal(false);
    }
  };

  const renderPainelEstatisticas = (modoRelatorio: boolean) => {
    const registrosFiltrados = registrosSessao.filter((r) => {
      if (filtroRevisao === 'ERRADAS') return !r.acertou;
      if (filtroRevisao === 'LENTAS') return r.tempoSegundos > META_SEGUNDOS_POR_QUESTAO;
      return true;
    });

    const maxTempoBarra = Math.max(
      META_SEGUNDOS_POR_QUESTAO * 1.25,
      ...registrosSessao.map((r) => r.tempoSegundos)
    );
    const posicaoLinhaMetaPct = Math.min(
      95,
      Math.max(10, Math.round((META_SEGUNDOS_POR_QUESTAO / maxTempoBarra) * 100))
    );

    return (
      <div className={modoRelatorio ? 'max-w-4xl mx-auto w-full px-4 sm:px-6 py-6 sm:py-8 space-y-6' : 'p-5 space-y-5'}>
        {/* Cabeçalho do painel */}
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-orange-600 dark:text-orange-400 mb-1">
              <Timer className="w-3.5 h-3.5" />
              {modoRelatorio ? 'Relatório da Sessão Imersiva' : 'Estatísticas de Tempo'}
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-zinc-100">
              {modoRelatorio ? 'Análise de Ritmo & Precisão' : 'Tempo por Questão'}
            </h2>
            <p className="text-xs text-slate-500 dark:text-zinc-400 mt-0.5">
              Meta de referência: <strong className="text-slate-700 dark:text-zinc-200">{formatarTempoCurto(META_SEGUNDOS_POR_QUESTAO)}</strong> por item · {stats.totalRespondidas}{' '}
              {stats.totalRespondidas === 1 ? 'respondida' : 'respondidas'} nesta sessão
            </p>
          </div>
          <button
            type="button"
            onClick={() => (modoRelatorio ? setMostrarRelatorioFinal(false) : setMostrarGavetaStats(false))}
            className="p-2 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 dark:text-zinc-400 dark:hover:text-zinc-100 dark:hover:bg-zinc-800 cursor-pointer"
            aria-label="Fechar painel de estatísticas"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Diagnóstico automático */}
        <div className="p-4 rounded-xl border border-amber-200 bg-amber-50/70 dark:border-orange-500/35 dark:bg-orange-950/25 flex items-start gap-3">
          <TrendingUp className="w-4 h-4 text-amber-700 dark:text-yellow-300 shrink-0 mt-0.5" />
          <p className="text-xs sm:text-sm text-slate-800 dark:text-zinc-200 leading-relaxed">{stats.diagnostico}</p>
        </div>

        {/* Grade de KPIs */}
        <div className={`grid gap-3 ${modoRelatorio ? 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-6' : 'grid-cols-2'}`}>
          <div className="p-3.5 rounded-xl bg-white border border-slate-200 dark:bg-[#141418] dark:border-zinc-800">
            <span className="text-[10px] uppercase tracking-wider font-semibold text-slate-500 dark:text-zinc-400 block">
              Média / Item
            </span>
            <span className="text-lg font-bold font-mono tabular-nums text-slate-900 dark:text-yellow-300 mt-0.5 block">
              {stats.totalRespondidas ? formatarCronometro(stats.tempoMedioSeg) : '--:--'}
            </span>
          </div>

          <div className="p-3.5 rounded-xl bg-white border border-slate-200 dark:bg-[#141418] dark:border-zinc-800">
            <span className="text-[10px] uppercase tracking-wider font-semibold text-slate-500 dark:text-zinc-400 block">
              Na Meta (≤2m)
            </span>
            <span className="text-lg font-bold font-mono tabular-nums text-emerald-700 dark:text-emerald-400 mt-0.5 block">
              {stats.pctDentroDaMeta}%
            </span>
          </div>

          <div className="p-3.5 rounded-xl bg-white border border-slate-200 dark:bg-[#141418] dark:border-zinc-800">
            <span className="text-[10px] uppercase tracking-wider font-semibold text-slate-500 dark:text-zinc-400 block">
              Mais Rápida
            </span>
            <span className="text-lg font-bold font-mono tabular-nums text-slate-900 dark:text-zinc-100 mt-0.5 block">
              {stats.maisRapida ? formatarCronometro(stats.maisRapida.tempoSegundos) : '--:--'}
            </span>
            {stats.maisRapida && (
              <span className="text-[10px] text-slate-500 dark:text-zinc-400">Item #{stats.maisRapida.numeroOrdem}</span>
            )}
          </div>

          <div className="p-3.5 rounded-xl bg-white border border-slate-200 dark:bg-[#141418] dark:border-zinc-800">
            <span className="text-[10px] uppercase tracking-wider font-semibold text-slate-500 dark:text-zinc-400 block">
              Mais Lenta
            </span>
            <span className="text-lg font-bold font-mono tabular-nums text-orange-700 dark:text-orange-400 mt-0.5 block">
              {stats.maisLenta ? formatarCronometro(stats.maisLenta.tempoSegundos) : '--:--'}
            </span>
            {stats.maisLenta && (
              <span className="text-[10px] text-slate-500 dark:text-zinc-400">Item #{stats.maisLenta.numeroOrdem}</span>
            )}
          </div>

          <div className="p-3.5 rounded-xl bg-white border border-slate-200 dark:bg-[#141418] dark:border-zinc-800">
            <span className="text-[10px] uppercase tracking-wider font-semibold text-slate-500 dark:text-zinc-400 block">
              Precisão
            </span>
            <span className="text-lg font-bold font-mono tabular-nums text-slate-900 dark:text-zinc-100 mt-0.5 block">
              {stats.taxaAcerto}%
            </span>
            <span className="text-[10px] text-slate-500 dark:text-zinc-400">
              {stats.acertos}✓ · {stats.erros}✗
            </span>
          </div>

          <div className="p-3.5 rounded-xl bg-white border border-slate-200 dark:bg-[#141418] dark:border-zinc-800">
            <span className="text-[10px] uppercase tracking-wider font-semibold text-slate-500 dark:text-zinc-400 block">
              Tempo Total
            </span>
            <span className="text-lg font-bold font-mono tabular-nums text-slate-900 dark:text-zinc-100 mt-0.5 block">
              {formatarCronometro(stats.tempoTotalSeg)}
            </span>
          </div>
        </div>

        {/* Comparativo Acertos vs Erros */}
        {stats.totalRespondidas > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="p-3.5 rounded-xl bg-emerald-50/70 border border-emerald-200 dark:bg-emerald-950/25 dark:border-emerald-800/50 flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs font-semibold text-emerald-900 dark:text-emerald-300">
                <CheckCircle2 className="w-4 h-4" />
                Média nos Acertos
              </div>
              <span className="font-mono tabular-nums font-bold text-sm text-emerald-800 dark:text-emerald-300">
                {stats.acertos > 0 ? formatarTempoCurto(stats.tempoMedioAcertosSeg) : '—'}
              </span>
            </div>
            <div className="p-3.5 rounded-xl bg-rose-50/70 border border-rose-200 dark:bg-rose-950/25 dark:border-rose-800/50 flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs font-semibold text-rose-900 dark:text-rose-300">
                <XCircle className="w-4 h-4" />
                Média nos Erros
              </div>
              <span className="font-mono tabular-nums font-bold text-sm text-rose-800 dark:text-rose-300">
                {stats.erros > 0 ? formatarTempoCurto(stats.tempoMedioErrosSeg) : '—'}
              </span>
            </div>
          </div>
        )}

        {/* Gráfico de barras horizontais por questão */}
        <div className="rounded-xl bg-white border border-slate-200 dark:bg-[#111115] dark:border-zinc-800 p-4 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-bold text-slate-800 dark:text-zinc-200">
              Tempo gasto por questão (clique para revisar)
            </span>
            <div className="flex items-center gap-1">
              {(['TODAS', 'ERRADAS', 'LENTAS'] as const).map((filtro) => (
                <button
                  key={filtro}
                  type="button"
                  onClick={() => setFiltroRevisao(filtro)}
                  className={`px-2 py-1 rounded text-[11px] font-semibold transition-colors cursor-pointer ${
                    filtroRevisao === filtro
                      ? 'bg-slate-900 text-white dark:bg-orange-600 dark:text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800'
                  }`}
                >
                  {filtro === 'TODAS'
                    ? `Todas (${registrosSessao.length})`
                    : filtro === 'ERRADAS'
                    ? `Erradas (${stats.erros})`
                    : `Lentas (${stats.alertaLentoQtd})`}
                </button>
              ))}
            </div>
          </div>

          {registrosFiltrados.length === 0 ? (
            <div className="py-8 text-center text-xs text-slate-500 dark:text-zinc-400">
              {registrosSessao.length === 0
                ? 'Nenhuma questão respondida ainda. Ao confirmar a primeira resposta, o gráfico aparecerá aqui.'
                : 'Nenhuma questão corresponde a este filtro.'}
            </div>
          ) : (
            <div className="space-y-2 max-h-[340px] overflow-y-auto pr-1">
              {registrosFiltrados.map((reg) => {
                const ritmo = classificarRitmoItem(reg.tempoSegundos, META_SEGUNDOS_POR_QUESTAO);
                const metaR = obterMetaRitmo(ritmo);
                const larguraPct = calcularLarguraBarraTempo(reg.tempoSegundos, maxTempoBarra);
                return (
                  <button
                    key={`${reg.questaoId}-${reg.numeroOrdem}`}
                    type="button"
                    onClick={() => pularParaQuestaoId(reg.questaoId)}
                    className="w-full text-left group p-2 rounded-lg hover:bg-slate-50 dark:hover:bg-zinc-900/90 transition-colors cursor-pointer"
                  >
                    <div className="flex items-center justify-between gap-2 text-[11px] mb-1">
                      <div className="flex items-center gap-2 min-w-0">
                        <span className="font-mono font-bold text-slate-800 dark:text-zinc-200 shrink-0">
                          #{reg.numeroOrdem}
                        </span>
                        <span
                          className={`inline-flex items-center gap-0.5 font-semibold shrink-0 ${
                            reg.acertou ? 'text-emerald-700 dark:text-emerald-400' : 'text-rose-700 dark:text-rose-400'
                          }`}
                        >
                          {reg.acertou ? 'Acerto' : 'Erro'}
                        </span>
                        <span className="truncate text-slate-500 dark:text-zinc-400">{reg.disciplinaNome}</span>
                      </div>
                      <span className={`font-mono tabular-nums font-bold shrink-0 ${metaR.corTexto}`}>
                        {formatarCronometro(reg.tempoSegundos)}
                      </span>
                    </div>
                    <div className="relative h-2.5 rounded-full bg-slate-100 dark:bg-zinc-800 overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-300 ${metaR.corBarra}`}
                        style={{ width: `${larguraPct}%` }}
                      />
                      <span
                        title="Meta: 2 minutos"
                        className="absolute top-0 bottom-0 w-px border-l border-dashed border-slate-500/80 dark:border-yellow-300/70 pointer-events-none"
                        style={{ left: `${posicaoLinhaMetaPct}%` }}
                      />
                    </div>
                  </button>
                );
              })}
              <div className="flex items-center justify-between text-[10px] text-slate-500 dark:text-zinc-500 pt-1">
                <span>Linha tracejada = meta de {formatarTempoCurto(META_SEGUNDOS_POR_QUESTAO)}</span>
                <span className="flex items-center gap-2">
                  <span className="inline-flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-emerald-500" /> ≤1m
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-yellow-400" /> ≤2m
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-orange-500" /> ≤3m
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-rose-500" /> &gt;3m
                  </span>
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Ações finais */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-200 dark:border-zinc-800">
          <button
            type="button"
            onClick={onReiniciarSessao}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 dark:text-zinc-300 dark:bg-zinc-900 dark:hover:bg-zinc-800 border border-slate-200 dark:border-zinc-700 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Zerar Estatísticas
          </button>

          <div className="flex items-center gap-2">
            {modoRelatorio && (
              <button
                type="button"
                onClick={() => setMostrarRelatorioFinal(false)}
                className="px-4 py-2 rounded-lg text-xs font-semibold text-slate-800 bg-slate-100 hover:bg-slate-200 dark:text-zinc-200 dark:bg-zinc-800 dark:hover:bg-zinc-700 cursor-pointer"
              >
                Continuar Sessão
              </button>
            )}
            <button
              type="button"
              onClick={onSair}
              className="px-4 py-2 rounded-lg text-xs font-bold text-white bg-slate-900 hover:bg-slate-800 dark:bg-[#9a3412] dark:hover:bg-[#7c2d12] cursor-pointer"
            >
              Voltar ao Banco
            </button>
          </div>
        </div>
      </div>
    );
  };

  return createPortal(
    <div
      ref={dialogo}
      tabIndex={-1}
      role="dialog"
      aria-modal="true"
      aria-label="Modo Imersivo de Resolução de Questões"
      className="fixed inset-0 z-[90] flex flex-col bg-[#F8FAFC] dark:bg-[#050506] text-slate-900 dark:text-zinc-100"
    >
      {/* Barra Superior Minimalista */}
      <header className="shrink-0 bg-white/95 dark:bg-[#0b0b0e]/95 backdrop-blur-md border-b border-slate-200 dark:border-zinc-800/90 px-3 sm:px-5 py-2.5">
        <div className="max-w-5xl mx-auto flex flex-wrap items-center justify-between gap-2.5">
          {/* Esquerda: Sair + Posição + Disciplina */}
          <div className="flex items-center gap-2.5 min-w-0">
            <button
              type="button"
              onClick={onSair}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 dark:text-zinc-200 dark:bg-zinc-900 dark:hover:bg-zinc-800 border border-slate-200 dark:border-zinc-700 cursor-pointer shrink-0"
              title="Sair do modo imersivo (Esc)"
            >
              <Minimize2 className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Sair</span>
            </button>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5 text-xs font-bold text-slate-900 dark:text-zinc-100 font-mono tabular-nums">
                <span>
                  {indiceAtual + 1} / {questoes.length}
                </span>
                <span className="text-slate-300 dark:text-zinc-600 hidden md:inline">·</span>
                <span className="hidden md:inline font-sans font-medium text-slate-600 dark:text-zinc-400 truncate max-w-[200px]">
                  {questaoAtual.disciplinaNome}
                </span>
              </div>
              <span className="hidden sm:block text-[10px] text-slate-500 dark:text-zinc-500 truncate max-w-[260px]">
                {questaoAtual.banca} · {questaoAtual.ano}
              </span>
            </div>
          </div>

          {/* Centro: Cronômetro por Item + Barra de Ritmo */}
          <div className="flex items-center gap-2 order-3 w-full sm:order-none sm:w-auto justify-center">
            <div
              className={`flex flex-col gap-1 px-3 py-1 rounded-xl border min-w-[155px] transition-colors ${
                cronometroPausado && !respondida
                  ? 'border-amber-400 bg-amber-50/70 dark:border-yellow-500/60 dark:bg-yellow-950/30'
                  : 'border-slate-200 bg-slate-50 dark:border-zinc-800 dark:bg-[#121216]'
              }`}
            >
              <div className="flex items-center justify-between gap-2.5">
                <div className="flex items-center gap-1.5">
                  <Clock className={`w-3.5 h-3.5 ${metaRitmo.corTexto}`} />
                  <span
                    className={`font-mono tabular-nums font-bold text-sm ${metaRitmo.corTexto}`}
                    aria-label="Tempo decorrido nesta questão"
                  >
                    {formatarCronometro(segundosExibidos)}
                  </span>
                </div>
                <span className="text-[10px] font-semibold text-slate-500 dark:text-zinc-400">
                  {cronometroPausado && !respondida ? 'Pausado' : metaRitmo.label}
                </span>
                {!respondida && (
                  <button
                    type="button"
                    onClick={onAlternarPausa}
                    className="p-1 rounded-md hover:bg-slate-200 dark:hover:bg-zinc-800 text-slate-700 dark:text-zinc-200 cursor-pointer"
                    title={cronometroPausado ? 'Retomar cronômetro (Espaço)' : 'Pausar cronômetro (Espaço)'}
                    aria-label={cronometroPausado ? 'Retomar cronômetro' : 'Pausar cronômetro'}
                  >
                    {cronometroPausado ? <Play className="w-3 h-3" /> : <Pause className="w-3 h-3" />}
                  </button>
                )}
              </div>
              <div className="h-1 w-full rounded-full bg-slate-200 dark:bg-zinc-800 overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-500 ${metaRitmo.corBarra}`}
                  style={{ width: `${progressoBarraPct}%` }}
                />
              </div>
            </div>
          </div>

          {/* Direita: Precisão + Fonte + Estatísticas + Encerrar */}
          <div className="flex items-center gap-1.5 shrink-0">
            <div className="hidden lg:flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-slate-100 dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 text-[11px] font-mono tabular-nums font-semibold">
              <span className="text-emerald-700 dark:text-emerald-400">{stats.acertos}✓</span>
              <span className="text-slate-300 dark:text-zinc-600">·</span>
              <span className="text-rose-700 dark:text-rose-400">{stats.erros}✗</span>
            </div>

            <div className="hidden sm:flex items-center rounded-lg border border-slate-200 dark:border-zinc-700 bg-slate-100 dark:bg-zinc-900 p-0.5">
              <button
                type="button"
                onClick={() => setTamanhoFonte((t) => Math.max(0, t - 1))}
                disabled={tamanhoFonte === 0}
                className="px-1.5 py-1 text-[11px] font-bold text-slate-700 dark:text-zinc-200 disabled:opacity-40 cursor-pointer"
                title="Diminuir tamanho da fonte"
                aria-label="Diminuir fonte"
              >
                A-
              </button>
              <button
                type="button"
                onClick={() => setTamanhoFonte((t) => Math.min(2, t + 1))}
                disabled={tamanhoFonte === 2}
                className="px-1.5 py-1 text-[11px] font-bold text-slate-700 dark:text-zinc-200 disabled:opacity-40 cursor-pointer"
                title="Aumentar tamanho da fonte"
                aria-label="Aumentar fonte"
              >
                A+
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                setMostrarRelatorioFinal(false);
                setMostrarGavetaStats((v) => !v);
              }}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                mostrarGavetaStats
                  ? 'bg-orange-800 text-white border-orange-500'
                  : 'bg-slate-100 text-slate-800 border-slate-200 hover:bg-slate-200 dark:bg-zinc-900 dark:text-zinc-200 dark:border-zinc-700 dark:hover:bg-zinc-800'
              }`}
              title="Estatísticas de tempo por questão (T)"
            >
              <Timer className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Tempo</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setMostrarGavetaStats(false);
                setMostrarRelatorioFinal((v) => !v);
              }}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-bold text-white bg-slate-900 hover:bg-slate-800 dark:bg-[#9a3412] dark:hover:bg-[#7c2d12] cursor-pointer"
              title="Encerrar sessão e ver relatório completo"
            >
              <Flag className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Relatório</span>
            </button>
          </div>
        </div>
      </header>

      {/* Palco Principal Rolável */}
      <main className="flex-1 overflow-y-auto">
        {mostrarRelatorioFinal ? (
          renderPainelEstatisticas(true)
        ) : (
          <div className="max-w-3xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6">
            {/* Banner de pausa */}
            {cronometroPausado && !respondida && (
              <div className="px-4 py-2.5 rounded-xl bg-amber-50 border border-amber-300 dark:bg-yellow-950/35 dark:border-yellow-500/40 flex items-center justify-between gap-3 text-xs">
                <span className="font-semibold text-amber-900 dark:text-yellow-200">
                  Cronômetro pausado — pressione Espaço ou clique em Retomar para continuar contando.
                </span>
                <button
                  type="button"
                  onClick={onAlternarPausa}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-amber-600 hover:bg-amber-700 text-white dark:bg-yellow-400 dark:text-zinc-950 dark:hover:bg-yellow-300 font-bold shrink-0 cursor-pointer"
                >
                  <Play className="w-3 h-3" /> Retomar
                </button>
              </div>
            )}

            {/* Metadados discretos */}
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`font-semibold px-2 py-0.5 rounded text-[11px] border ${
                    questaoAtual.tipo === 'REAL'
                      ? 'bg-emerald-50 text-emerald-800 border-emerald-200 dark:bg-emerald-950/50 dark:text-emerald-300 dark:border-emerald-700/50'
                      : questaoAtual.tipo === 'ADAPTADA'
                      ? 'bg-amber-50 text-amber-800 border-amber-200 dark:bg-yellow-950/50 dark:text-yellow-300 dark:border-yellow-700/50'
                      : 'bg-indigo-50 text-indigo-800 border-indigo-200 dark:bg-orange-950/50 dark:text-orange-300 dark:border-orange-700/50'
                  }`}
                >
                  {questaoAtual.tipo}
                </span>
                <span className="font-semibold text-slate-800 dark:text-zinc-200">{questaoAtual.topicoNome}</span>
                <span className="text-slate-300 dark:text-zinc-600">·</span>
                <span className="text-slate-500 dark:text-zinc-400">Nível {questaoAtual.nivelDificuldade}</span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => onAlternarFavorito(questaoAtual.id)}
                  className={`p-1.5 rounded-lg hover:bg-slate-200/70 dark:hover:bg-zinc-800 transition-colors cursor-pointer ${
                    ehFavorita ? 'text-amber-500 dark:text-yellow-400' : 'text-slate-400 dark:text-zinc-500'
                  }`}
                  title={ehFavorita ? 'Remover dos favoritos' : 'Favoritar questão'}
                  aria-label={ehFavorita ? 'Remover dos favoritos' : 'Favoritar questão'}
                >
                  <Bookmark className="w-4 h-4 fill-current" />
                </button>
                {urlFonteSegura && (
                  <a
                    href={urlFonteSegura}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[11px] font-semibold text-blue-600 hover:text-blue-800 dark:text-yellow-300 dark:hover:text-yellow-200 hover:underline"
                  >
                    Fonte <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </div>
            </div>

            {/* Cartão Editorial Central */}
            <article className="bg-white dark:bg-[#0e0e11] border border-slate-200 dark:border-zinc-800 rounded-2xl p-5 sm:p-7 shadow-xs space-y-6">
              {questaoAtual.textoBase && (
                <div className="bg-slate-50 dark:bg-[#141418] p-4 rounded-xl border border-slate-200 dark:border-zinc-800 text-xs sm:text-sm text-slate-700 dark:text-zinc-300 leading-relaxed font-serif">
                  <span className="text-[10px] font-sans font-bold text-slate-400 dark:text-orange-400 uppercase tracking-wider block mb-1">
                    Texto-Base Oficial
                  </span>
                  {questaoAtual.textoBase}
                </div>
              )}

              <div className={`${CLASSES_FONTE_ENUNCIADO[tamanhoFonte]} font-medium text-slate-900 dark:text-zinc-100 whitespace-pre-line`}>
                {questaoAtual.enunciado}
              </div>

              {/* Alternativas */}
              <div className="space-y-2.5">
                {questaoAtual.alternativas?.map((alt) => {
                  const selecionada = respostaSelecionada === alt.letra;
                  const ehCorreta = alt.letra.toUpperCase() === questaoAtual.gabaritoOficial.toUpperCase();

                  let estilo =
                    'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50 dark:border-zinc-800 dark:bg-[#131317] dark:hover:border-zinc-600 dark:hover:bg-[#18181d] text-slate-800 dark:text-zinc-200';
                  let badge =
                    'bg-slate-100 text-slate-700 dark:bg-zinc-800 dark:text-zinc-300';

                  if (respondida) {
                    if (ehCorreta) {
                      estilo =
                        'border-emerald-500 bg-emerald-50/70 text-emerald-950 dark:bg-emerald-950/35 dark:border-emerald-500 dark:text-emerald-100 font-medium';
                      badge = 'bg-emerald-600 text-white';
                    } else if (selecionada && !ehCorreta) {
                      estilo =
                        'border-rose-500 bg-rose-50/70 text-rose-950 dark:bg-rose-950/35 dark:border-rose-500 dark:text-rose-100';
                      badge = 'bg-rose-600 text-white';
                    }
                  } else if (selecionada) {
                    estilo =
                      'border-slate-900 bg-slate-50 text-slate-900 ring-1 ring-slate-900 dark:border-orange-500 dark:bg-orange-950/25 dark:text-zinc-100 dark:ring-orange-500 font-medium';
                    badge = 'bg-slate-900 text-white dark:bg-orange-500 dark:text-zinc-950';
                  }

                  return (
                    <button
                      key={alt.letra}
                      type="button"
                      disabled={respondida}
                      onClick={() => onSelecionarResposta(alt.letra)}
                      className={`w-full text-left p-3.5 sm:p-4 rounded-xl border transition-all flex items-start gap-3.5 cursor-pointer disabled:cursor-default ${estilo} ${CLASSES_FONTE_OPCAO[tamanhoFonte]}`}
                    >
                      <span
                        className={`w-7 h-7 rounded-lg flex items-center justify-center font-bold text-xs shrink-0 transition-colors ${badge}`}
                      >
                        {alt.letra}
                      </span>
                      <span className="pt-0.5">{alt.texto}</span>
                    </button>
                  );
                })}
              </div>

              {/* Barra de Confirmação / Feedback */}
              {!respondida ? (
                <div className="pt-4 border-t border-slate-100 dark:border-zinc-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-1.5 text-xs">
                    <span className="font-semibold text-slate-600 dark:text-zinc-400 mr-1">Certeza:</span>
                    {(['ALTA', 'MEDIA', 'BAIXA'] as GrauConfiancaUsuario[]).map((nivel) => (
                      <button
                        key={nivel}
                        type="button"
                        onClick={() => onAlterarConfianca(nivel)}
                        className={`px-2.5 py-1.5 rounded-lg text-[11px] font-semibold transition-colors cursor-pointer ${
                          confianca === nivel
                            ? 'bg-slate-900 text-white dark:bg-yellow-400 dark:text-zinc-950'
                            : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800'
                        }`}
                      >
                        {nivel === 'ALTA' ? 'Certeza' : nivel === 'MEDIA' ? 'Dúvida' : 'Chute'}
                      </button>
                    ))}
                  </div>

                  <button
                    type="button"
                    disabled={!respostaSelecionada}
                    onClick={onConfirmarResposta}
                    className="px-5 py-2.5 text-xs sm:text-sm font-bold text-white bg-slate-900 hover:bg-slate-800 dark:bg-[#9a3412] dark:hover:bg-[#7c2d12] disabled:opacity-35 rounded-xl transition-colors cursor-pointer disabled:cursor-not-allowed"
                  >
                    Confirmar Resposta (Enter)
                  </button>
                </div>
              ) : (
                <div className="space-y-4 pt-4 border-t border-slate-200 dark:border-zinc-800 text-xs">
                  <div
                    className={`p-4 rounded-xl border flex flex-wrap items-center justify-between gap-3 ${
                      acertou
                        ? 'bg-emerald-50 text-emerald-950 border-emerald-200 dark:bg-emerald-950/35 dark:text-emerald-100 dark:border-emerald-700/60'
                        : 'bg-rose-50 text-rose-950 border-rose-200 dark:bg-rose-950/35 dark:text-rose-100 dark:border-rose-700/60'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      {acertou ? (
                        <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                      ) : (
                        <XCircle className="w-5 h-5 text-rose-600 dark:text-rose-400 shrink-0" />
                      )}
                      <div>
                        <span className="font-bold text-sm block">
                          {acertou ? 'Resposta Correta!' : 'Resposta Incorreta'}
                        </span>
                        <span className="text-[11px] opacity-90">
                          Gabarito: <strong>{questaoAtual.gabaritoOficial}</strong> · Marcada:{' '}
                          <strong>{respostaSelecionada}</strong>
                        </span>
                      </div>
                    </div>

                    <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-[11px] font-mono tabular-nums font-bold ${metaRitmo.corBadge}`}>
                      {ritmoAtual === 'RAPIDO' ? (
                        <Zap className="w-3.5 h-3.5" />
                      ) : ritmoAtual === 'LENTO' ? (
                        <AlertTriangle className="w-3.5 h-3.5" />
                      ) : (
                        <Clock className="w-3.5 h-3.5" />
                      )}
                      {formatarCronometro(segundosExibidos)} · {metaRitmo.label}
                    </div>
                  </div>

                  {(!acertou || confianca === 'BAIXA') && (
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-slate-600 dark:text-zinc-400 font-semibold">Motivo do erro:</span>
                      <select
                        value={tipoErro || (confianca === 'BAIXA' ? 'CHUTE' : 'FALTA_CONHECIMENTO')}
                        onChange={(e) => onAlterarTipoErro(e.target.value as TipoErroClassificacao)}
                        className="text-xs font-medium px-2.5 py-1.5 rounded-lg bg-white border border-slate-300 text-slate-800 dark:bg-zinc-900 dark:border-zinc-700 dark:text-zinc-100 focus:outline-none"
                      >
                        <option value="FALTA_CONHECIMENTO">Falta de Conhecimento</option>
                        <option value="DESATENCAO">Desatenção / Pegadinha</option>
                        <option value="INTERPRETACAO">Erro de Interpretação</option>
                        <option value="CONFUSAO_CONCEITUAL">Confusão entre Conceitos</option>
                        <option value="ESQUECIMENTO">Esquecimento</option>
                        <option value="CHUTE">Chute</option>
                      </select>
                    </div>
                  )}

                  {/* Explicação expansível */}
                  <div className="rounded-xl border border-slate-200 dark:border-zinc-800 bg-slate-50 dark:bg-[#131317] overflow-hidden">
                    <button
                      type="button"
                      onClick={() => setMostrarDistratores((v) => !v)}
                      className="w-full flex items-center justify-between px-4 py-3 text-left font-bold text-slate-900 dark:text-zinc-100 hover:bg-slate-100 dark:hover:bg-zinc-800/70 transition-colors cursor-pointer"
                    >
                      <span>Explicação Oficial & Análise de Distratores</span>
                      {mostrarDistratores ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </button>
                    {mostrarDistratores && (
                      <div className="px-4 pb-4 space-y-3 border-t border-slate-200 dark:border-zinc-800 pt-3">
                        <p className="text-slate-700 dark:text-zinc-300 whitespace-pre-line leading-relaxed">
                          {questaoAtual.explicacao}
                        </p>
                        {questaoAtual.justificativaAlternativas && (
                          <div className="space-y-1.5 pt-2 border-t border-slate-200 dark:border-zinc-800">
                            {Object.entries(questaoAtual.justificativaAlternativas).map(([letra, just]) => (
                              <div
                                key={letra}
                                className="text-[11px] text-slate-700 dark:text-zinc-300 bg-white dark:bg-[#0e0e11] p-2.5 rounded-lg border border-slate-100 dark:border-zinc-800"
                              >
                                <strong className="text-slate-900 dark:text-yellow-300">Opção {letra}: </strong>
                                {just}
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              )}
            </article>
          </div>
        )}
      </main>

      {/* Rodapé Minimalista com Bolinhas Clicáveis e Atalhos */}
      {!mostrarRelatorioFinal && (
        <footer className="shrink-0 bg-white/95 dark:bg-[#0b0b0e]/95 backdrop-blur-md border-t border-slate-200 dark:border-zinc-800/90 px-3 sm:px-5 py-2.5">
          <div className="max-w-5xl mx-auto flex flex-col gap-1.5">
            <div className="flex items-center justify-between gap-3">
              <button
                type="button"
                disabled={indiceAtual === 0}
                onClick={() => onIrParaIndice(Math.max(0, indiceAtual - 1))}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 dark:text-zinc-200 dark:bg-zinc-900 dark:hover:bg-zinc-800 disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed"
              >
                <ChevronLeft className="w-3.5 h-3.5" /> Anterior
              </button>

              <div className="hidden sm:flex items-center gap-1.5 py-1.5 px-1.5">
                {indicesJanela.map((idx) => {
                  const q = questoes[idx];
                  const reg = registroPorId.get(q.id);
                  const ativo = idx === indiceAtual;
                  let corDot = 'bg-slate-300 dark:bg-zinc-700 hover:bg-slate-400 dark:hover:bg-zinc-500';
                  if (reg) {
                    corDot = reg.acertou ? 'bg-emerald-500' : 'bg-rose-500';
                  }
                  if (ativo) {
                    corDot = `${reg ? corDot : 'bg-slate-900 dark:bg-orange-500'} ring-2 ring-offset-2 ring-slate-900 dark:ring-orange-400 dark:ring-offset-[#0b0b0e]`;
                  }
                  return (
                    <button
                      key={q.id}
                      type="button"
                      onClick={() => onIrParaIndice(idx)}
                      title={`Questão ${idx + 1}${reg ? ` · ${formatarCronometro(reg.tempoSegundos)}` : ''}`}
                      aria-label={`Ir para questão ${idx + 1}`}
                      className={`w-2.5 h-2.5 rounded-full transition-all cursor-pointer ${corDot}`}
                    />
                  );
                })}
              </div>

              <button
                type="button"
                disabled={indiceAtual >= questoes.length - 1}
                onClick={() => onIrParaIndice(Math.min(questoes.length - 1, indiceAtual + 1))}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-bold text-white bg-slate-900 hover:bg-slate-800 dark:bg-[#9a3412] dark:hover:bg-[#7c2d12] disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed"
              >
                Próxima <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="hidden md:flex items-center justify-center gap-4 text-[10px] text-slate-400 dark:text-zinc-500">
              <span>A–E selecionar</span>
              <span>Enter confirmar / avançar</span>
              <span>Espaço pausar</span>
              <span>← → navegar</span>
              <span>T tempo</span>
              <span>Esc sair</span>
            </div>
          </div>
        </footer>
      )}

      {/* Gaveta Lateral de Estatísticas de Tempo */}
      {mostrarGavetaStats && !mostrarRelatorioFinal && (
        <div className="fixed inset-0 z-[95] flex justify-end">
          <div
            className="absolute inset-0 bg-black/55 backdrop-blur-[1px]"
            onClick={() => setMostrarGavetaStats(false)}
          />
          <aside className="relative z-10 w-full max-w-md h-full overflow-y-auto bg-white dark:bg-[#0b0b0e] border-l border-slate-200 dark:border-zinc-800 shadow-2xl">
            {renderPainelEstatisticas(false)}
          </aside>
        </div>
      )}
    </div>,
    document.body
  );
};
