import React, { useEffect, useMemo, useState } from 'react';
import {
  ResponsiveContainer,
  ComposedChart,
  AreaChart,
  Area,
  BarChart,
  Bar,
  Cell,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ReferenceLine,
} from 'recharts';
import {
  TrendingUp,
  Timer,
  ArrowRight,
  Flame,
  Target,
  Search,
  RotateCcw,
  AlertTriangle,
} from 'lucide-react';
import type { Questao, TentativaRegistro } from '../types';
import {
  construirSerieDesempenhoTemporal,
  formatarSegundosCurto,
  type PeriodoGrafico,
} from '../utils/dashboardCharts';
import {
  analisarHistoricoQuestoes,
  filtrarHistoricoDetalhado,
  formatarDuracaoTotal,
  type FiltroResultadoHistorico,
} from '../utils/questionHistoryAnalytics';
import { obterRotuloTipoErro } from '../utils/studyAnalytics';

interface PerformanceChartsSectionProps {
  tentativas: TentativaRegistro[];
  todasQuestoes?: Questao[];
  darkMode?: boolean;
  onIrParaQuestoes: () => void;
  onIrParaCadernoErros?: () => void;
}

type AbaAnaliseHistorico = 'evolucao' | 'disciplinas' | 'confianca' | 'historico';

const OPCOES_PERIODO: { id: PeriodoGrafico; label: string }[] = [
  { id: '7d', label: '7 dias' },
  { id: '30d', label: '30 dias' },
  { id: 'all', label: 'Tudo' },
];

const FILTROS_HISTORICO: { id: FiltroResultadoHistorico; label: string }[] = [
  { id: 'todos', label: 'Todas' },
  { id: 'acertos', label: 'Acertos' },
  { id: 'erros', label: 'Erros' },
  { id: 'alta_confianca_erro', label: 'Erro c/ alta certeza' },
  { id: 'chute_ou_baixa', label: 'Chute / baixa' },
];

interface TooltipPayloadItem {
  dataKey?: string;
  value?: number;
  payload?: {
    dataLabel: string;
    questoes: number;
    acertos: number;
    erros: number;
    taxaAcerto: number;
    tempoMedioSeg: number;
  };
}

const TooltipAcerto: React.FC<{
  active?: boolean;
  payload?: TooltipPayloadItem[];
}> = ({ active, payload }) => {
  if (!active || !payload || payload.length === 0 || !payload[0].payload) return null;
  const p = payload[0].payload;
  return (
    <div className="bg-white dark:bg-[#121218] border border-slate-200 dark:border-[#2a2a35] rounded-xl px-3.5 py-2.5 shadow-xl text-xs space-y-1">
      <div className="font-bold text-slate-900 dark:text-[#e6e6eb] border-b border-slate-100 dark:border-[#1f1f27] pb-1">
        {p.dataLabel}
      </div>
      <div className="flex items-center justify-between gap-4">
        <span className="text-slate-500 dark:text-[#9898a6]">Taxa de acerto</span>
        <span className="font-mono font-bold tabular-nums text-orange-600 dark:text-[#facc15]">
          {p.taxaAcerto}%
        </span>
      </div>
      <div className="flex items-center justify-between gap-4">
        <span className="text-slate-500 dark:text-[#9898a6]">Resolvidas</span>
        <span className="font-mono font-semibold tabular-nums text-slate-900 dark:text-[#e6e6eb]">
          {p.questoes} ({p.acertos}✓ · {p.erros}×)
        </span>
      </div>
    </div>
  );
};

const TooltipTempo: React.FC<{
  active?: boolean;
  payload?: TooltipPayloadItem[];
}> = ({ active, payload }) => {
  if (!active || !payload || payload.length === 0 || !payload[0].payload) return null;
  const p = payload[0].payload;
  const dentroDaMeta = p.tempoMedioSeg <= 120;
  return (
    <div className="bg-white dark:bg-[#121218] border border-slate-200 dark:border-[#2a2a35] rounded-xl px-3.5 py-2.5 shadow-xl text-xs space-y-1">
      <div className="font-bold text-slate-900 dark:text-[#e6e6eb] border-b border-slate-100 dark:border-[#1f1f27] pb-1">
        {p.dataLabel}
      </div>
      <div className="flex items-center justify-between gap-4">
        <span className="text-slate-500 dark:text-[#9898a6]">Tempo médio</span>
        <span
          className={`font-mono font-bold tabular-nums ${
            dentroDaMeta
              ? 'text-emerald-600 dark:text-emerald-400'
              : 'text-amber-600 dark:text-[#f97316]'
          }`}
        >
          {formatarSegundosCurto(p.tempoMedioSeg)}
        </span>
      </div>
      <div className="text-[11px] text-slate-500 dark:text-[#9898a6]">
        {dentroDaMeta ? 'Dentro da meta (< 2 min)' : 'Acima da meta (2 min)'}
      </div>
    </div>
  );
};

function corPorTaxa(taxa: number): string {
  if (taxa >= 80) return '#10b981';
  if (taxa >= 60) return '#eab308';
  return '#f43f5e';
}

export const PerformanceChartsSection: React.FC<PerformanceChartsSectionProps> = ({
  tentativas,
  todasQuestoes = [],
  darkMode,
  onIrParaQuestoes,
  onIrParaCadernoErros,
}) => {
  const [periodo, setPeriodo] = useState<PeriodoGrafico>('30d');
  const [disciplinaFiltro, setDisciplinaFiltro] = useState<string>('todas');
  const [aba, setAba] = useState<AbaAnaliseHistorico>('evolucao');
  const [filtroResultado, setFiltroResultado] = useState<FiltroResultadoHistorico>('todos');
  const [buscaHistorico, setBuscaHistorico] = useState('');
  const [limiteHistorico, setLimiteHistorico] = useState(15);
  const [temaEscuroDom, setTemaEscuroDom] = useState(() =>
    typeof document !== 'undefined' && document.documentElement.classList.contains('dark')
  );

  useEffect(() => {
    if (typeof darkMode === 'boolean' || typeof MutationObserver === 'undefined') return;
    const alvo = document.documentElement;
    const obs = new MutationObserver(() => {
      setTemaEscuroDom(alvo.classList.contains('dark'));
    });
    obs.observe(alvo, { attributes: true, attributeFilter: ['class'] });
    return () => obs.disconnect();
  }, [darkMode]);

  const usarEscuro = typeof darkMode === 'boolean' ? darkMode : temaEscuroDom;

  const tooltipStyle = useMemo(
    () => ({
      backgroundColor: usarEscuro ? '#121218' : '#ffffff',
      borderColor: usarEscuro ? '#2a2a35' : '#e2e8f0',
      borderRadius: '8px',
      fontSize: '12px',
      color: usarEscuro ? '#e6e6eb' : '#0f172a',
    }),
    [usarEscuro]
  );

  const analise = useMemo(
    () =>
      analisarHistoricoQuestoes({
        tentativas,
        todasQuestoes,
        periodo,
        disciplinaFiltro,
      }),
    [tentativas, todasQuestoes, periodo, disciplinaFiltro]
  );

  const resumo = useMemo(
    () => construirSerieDesempenhoTemporal(analise.tentativasFiltradas, periodo),
    [analise.tentativasFiltradas, periodo]
  );

  const historicoFiltrado = useMemo(
    () => filtrarHistoricoDetalhado(analise.historicoDetalhado, filtroResultado, buscaHistorico),
    [analise.historicoDetalhado, filtroResultado, buscaHistorico]
  );

  const historicoVisivel = historicoFiltrado.slice(0, limiteHistorico);

  const abasAnalise: { id: AbaAnaliseHistorico; label: string; qtd?: number }[] = [
    { id: 'evolucao', label: 'Evolução' },
    { id: 'disciplinas', label: 'Disciplinas e bancas', qtd: analise.porDisciplina.length },
    { id: 'confianca', label: 'Confiança e erros', qtd: analise.totalErros },
    { id: 'historico', label: 'Histórico detalhado', qtd: analise.totalResolvidas },
  ];

  const temDadosQualquerPeriodo = tentativas.length > 0;

  return (
    <section
      aria-label="Análise detalhada do histórico de questões resolvidas"
      className="bg-white dark:bg-[#0b0b0f] border border-slate-200 dark:border-[#1b1b22] rounded-xl p-5 sm:p-6 shadow-xs space-y-5"
    >
      {/* Cabeçalho + filtros globais */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-medium text-slate-500 dark:text-[#9898a6] block mb-0.5">
            Histórico de questões resolvidas
          </span>
          <h2 className="text-lg font-bold text-slate-900 dark:text-[#e6e6eb] flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-orange-600 dark:text-[#f97316]" />
            Gráficos e Análises Detalhadas
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {(analise.disciplinasDisponiveis.length > 1 || disciplinaFiltro !== 'todas') && (
            <select
              value={disciplinaFiltro}
              onChange={(e) => {
                setDisciplinaFiltro(e.target.value);
                setLimiteHistorico(15);
              }}
              aria-label="Filtrar análise por disciplina"
              className="h-9 px-2.5 rounded-lg border border-slate-300 dark:border-[#23232c] bg-white dark:bg-[#101016] text-xs font-medium text-slate-700 dark:text-[#cfcfd8]"
            >
              <option value="todas">Todas as disciplinas</option>
              {disciplinaFiltro !== 'todas' &&
                !analise.disciplinasDisponiveis.some((d) => d.id === disciplinaFiltro) && (
                  <option value={disciplinaFiltro}>{disciplinaFiltro} (0 neste período)</option>
                )}
              {analise.disciplinasDisponiveis.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.nome}
                </option>
              ))}
            </select>
          )}

          <div
            role="tablist"
            aria-label="Período dos gráficos"
            className="inline-flex items-center p-1 rounded-lg bg-slate-100 dark:bg-[#101016] border border-slate-200 dark:border-[#1f1f27]"
          >
            {OPCOES_PERIODO.map((op) => {
              const ativo = periodo === op.id;
              return (
                <button
                  key={op.id}
                  role="tab"
                  type="button"
                  aria-selected={ativo}
                  onClick={() => {
                    setPeriodo(op.id);
                    setLimiteHistorico(15);
                  }}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                    ativo
                      ? 'bg-slate-900 text-white dark:bg-orange-600 dark:text-white shadow-xs'
                      : 'text-slate-600 dark:text-[#9898a6] hover:text-slate-900 dark:hover:text-[#e6e6eb]'
                  }`}
                >
                  {op.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {!temDadosQualquerPeriodo ? (
        <div className="rounded-xl border border-dashed border-slate-200 dark:border-[#23232c] bg-slate-50 dark:bg-[#101016] px-6 py-10 text-center space-y-3">
          <div className="w-11 h-11 rounded-xl bg-orange-50 dark:bg-orange-950/40 border border-orange-200 dark:border-orange-900/50 text-orange-600 dark:text-[#f97316] flex items-center justify-center mx-auto">
            <TrendingUp className="w-5 h-5" />
          </div>
          <div className="space-y-1 max-w-md mx-auto">
            <h3 className="text-sm font-bold text-slate-900 dark:text-[#e6e6eb]">
              Suas análises aparecem após as primeiras questões
            </h3>
            <p className="text-xs text-slate-600 dark:text-[#9898a6] leading-relaxed">
              Resolva um bloco rápido de questões no modo normal ou no Modo Imersivo para acompanhar evolução diária, desempenho por disciplina, calibração de confiança e histórico completo.
            </p>
          </div>
          <button
            type="button"
            onClick={onIrParaQuestoes}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold rounded-lg bg-slate-900 hover:bg-slate-800 dark:bg-orange-600 dark:hover:bg-orange-500 text-white transition-colors cursor-pointer"
          >
            Resolver Questões Agora
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      ) : analise.totalResolvidas === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-200 dark:border-[#23232c] bg-slate-50 dark:bg-[#101016] px-6 py-8 text-center space-y-3">
          <p className="text-xs text-slate-600 dark:text-[#9898a6]">
            Nenhuma questão resolvida neste filtro de período ou disciplina.
          </p>
          <button
            type="button"
            onClick={() => {
              setPeriodo('all');
              setDisciplinaFiltro('todas');
            }}
            className="px-3.5 py-1.5 rounded-lg border border-slate-300 dark:border-[#2a2a35] text-xs font-semibold text-slate-700 dark:text-[#e6e6eb] hover:bg-slate-100 dark:hover:bg-[#1a1a22] cursor-pointer"
          >
            Ver todo o histórico
          </button>
        </div>
      ) : (
        <>
          {/* KPIs rápidos do período */}
          <div className="grid grid-cols-2 lg:grid-cols-5 gap-3 text-xs">
            <div className="rounded-lg bg-slate-50 dark:bg-[#101016] border border-slate-100 dark:border-[#1f1f27] p-3">
              <span className="text-slate-500 dark:text-[#9898a6] block">Volume</span>
              <span className="text-xl font-bold text-slate-900 dark:text-[#e6e6eb] font-mono tabular-nums">
                {resumo.totalQuestoesPeriodo}
              </span>
              <span className="text-[11px] text-slate-500 dark:text-[#9898a6] block tabular-nums">
                {resumo.diasAtivos} {resumo.diasAtivos === 1 ? 'dia ativo' : 'dias ativos'}
              </span>
            </div>

            <div className="rounded-lg bg-slate-50 dark:bg-[#101016] border border-slate-100 dark:border-[#1f1f27] p-3">
              <span className="text-slate-500 dark:text-[#9898a6] block">Acerto</span>
              <span className="text-xl font-bold text-orange-600 dark:text-[#facc15] font-mono tabular-nums">
                {resumo.taxaAcertoPeriodo}%
              </span>
              <span className="text-[11px] text-slate-500 dark:text-[#9898a6] block tabular-nums">
                {analise.totalAcertos}✓ · {analise.totalErros}×
              </span>
            </div>

            <div className="rounded-lg bg-slate-50 dark:bg-[#101016] border border-slate-100 dark:border-[#1f1f27] p-3">
              <span className="text-slate-500 dark:text-[#9898a6] flex items-center gap-1">
                <Timer className="w-3 h-3" /> Tempo médio
              </span>
              <span
                className={`text-xl font-bold font-mono tabular-nums ${
                  resumo.tempoMedioPeriodoSeg <= 120
                    ? 'text-emerald-600 dark:text-emerald-400'
                    : 'text-amber-600 dark:text-[#f97316]'
                }`}
              >
                {formatarSegundosCurto(resumo.tempoMedioPeriodoSeg)}
              </span>
              <span className="text-[11px] text-slate-500 dark:text-[#9898a6] block tabular-nums">
                total {formatarDuracaoTotal(analise.tempoTotalSeg)}
              </span>
            </div>

            <div className="rounded-lg bg-slate-50 dark:bg-[#101016] border border-slate-100 dark:border-[#1f1f27] p-3">
              <span className="text-slate-500 dark:text-[#9898a6] flex items-center gap-1">
                <Flame className="w-3 h-3" /> Tendência
              </span>
              {resumo.deltaTaxaVsInicio === null ? (
                <>
                  <span className="text-xl font-bold text-slate-700 dark:text-[#cfcfd8]">—</span>
                  <span className="text-[11px] text-slate-500 dark:text-[#9898a6] block">
                    estude 2+ dias
                  </span>
                </>
              ) : (
                <>
                  <span
                    className={`text-xl font-bold font-mono tabular-nums ${
                      resumo.deltaTaxaVsInicio >= 0
                        ? 'text-emerald-600 dark:text-emerald-400'
                        : 'text-rose-600 dark:text-rose-400'
                    }`}
                  >
                    {resumo.deltaTaxaVsInicio >= 0 ? '+' : ''}
                    {resumo.deltaTaxaVsInicio} p.p.
                  </span>
                  <span className="text-[11px] text-slate-500 dark:text-[#9898a6] block">
                    início vs recente
                  </span>
                </>
              )}
            </div>

            <div className="rounded-lg bg-slate-50 dark:bg-[#101016] border border-slate-100 dark:border-[#1f1f27] p-3 col-span-2 lg:col-span-1">
              <span className="text-slate-500 dark:text-[#9898a6] block">Sequência</span>
              <span className="text-xl font-bold text-slate-900 dark:text-[#e6e6eb] font-mono tabular-nums">
                {analise.streakAtualDias}d
              </span>
              <span className="text-[11px] text-slate-500 dark:text-[#9898a6] block tabular-nums">
                recorde {analise.maiorStreakDias}d
              </span>
            </div>
          </div>

          {/* Sub-abas da análise */}
          <div
            role="tablist"
            aria-label="Dimensões da análise de questões"
            className="flex items-center gap-1 border-b border-slate-200 dark:border-[#1b1b22] overflow-x-auto"
          >
            {abasAnalise.map((item) => {
              const ativa = aba === item.id;
              return (
                <button
                  key={item.id}
                  role="tab"
                  type="button"
                  aria-selected={ativa}
                  onClick={() => setAba(item.id)}
                  className={`px-3.5 py-2 text-xs font-semibold border-b-2 whitespace-nowrap shrink-0 transition-colors cursor-pointer inline-flex items-center gap-1.5 ${
                    ativa
                      ? 'border-orange-600 dark:border-orange-500 text-slate-900 dark:text-[#e6e6eb]'
                      : 'border-transparent text-slate-500 dark:text-[#9898a6] hover:text-slate-900 dark:hover:text-[#e6e6eb]'
                  }`}
                >
                  <span>{item.label}</span>
                  {typeof item.qtd === 'number' && (
                    <span className="font-mono tabular-nums text-[11px] text-slate-500 dark:text-[#9898a6]">
                      {item.qtd}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* ABA 1: EVOLUÇÃO */}
          {aba === 'evolucao' && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                <div className="rounded-xl bg-slate-50 dark:bg-[#101016] border border-slate-100 dark:border-[#1f1f27] p-4 space-y-3">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <div>
                      <h3 className="font-bold text-slate-900 dark:text-[#e6e6eb]">
                        Aproveitamento (%) & Volume Diário
                      </h3>
                      <p className="text-[11px] text-slate-500 dark:text-[#9898a6]">
                        Linha: taxa de acerto · Barras: questões · Meta: 80%
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-amber-700 dark:text-[#facc15]">
                      <Target className="w-3 h-3" /> 80%
                    </span>
                  </div>

                  <div className="h-64 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <ComposedChart
                        data={resumo.series}
                        margin={{ top: 10, right: 8, left: -16, bottom: 0 }}
                      >
                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.16)" vertical={false} />
                        <XAxis
                          dataKey="dataLabel"
                          tick={{ fontSize: 11, fill: '#9898a6' }}
                          axisLine={false}
                          tickLine={false}
                        />
                        <YAxis
                          yAxisId="left"
                          domain={[0, 100]}
                          tickFormatter={(v) => `${v}%`}
                          tick={{ fontSize: 11, fill: '#9898a6' }}
                          axisLine={false}
                          tickLine={false}
                        />
                        <YAxis
                          yAxisId="right"
                          orientation="right"
                          allowDecimals={false}
                          tick={{ fontSize: 11, fill: '#71717a' }}
                          axisLine={false}
                          tickLine={false}
                        />
                        <Tooltip content={<TooltipAcerto />} />
                        <ReferenceLine
                          yAxisId="left"
                          y={80}
                          stroke="#eab308"
                          strokeDasharray="4 4"
                          strokeOpacity={0.65}
                        />
                        <Bar
                          yAxisId="right"
                          dataKey="questoes"
                          name="Questões"
                          fill="#ea580c"
                          fillOpacity={0.28}
                          radius={[4, 4, 0, 0]}
                          maxBarSize={28}
                        />
                        <Line
                          yAxisId="left"
                          type="monotone"
                          dataKey="taxaAcerto"
                          name="Taxa de Acerto"
                          stroke="#f97316"
                          strokeWidth={2.5}
                          dot={{ r: 3.5, fill: '#facc15', stroke: '#0b0b0f', strokeWidth: 1.5 }}
                          activeDot={{ r: 5.5, fill: '#facc15', stroke: '#f97316', strokeWidth: 2 }}
                        />
                      </ComposedChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                <div className="rounded-xl bg-slate-50 dark:bg-[#101016] border border-slate-100 dark:border-[#1f1f27] p-4 space-y-3">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <div>
                      <h3 className="font-bold text-slate-900 dark:text-[#e6e6eb]">
                        Tempo Médio por Questão (segundos)
                      </h3>
                      <p className="text-[11px] text-slate-500 dark:text-[#9898a6]">
                        Referência em 120s (2 min por item de prova)
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700 dark:text-emerald-400">
                      <Timer className="w-3 h-3" /> 120s
                    </span>
                  </div>

                  <div className="h-64 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart
                        data={resumo.series}
                        margin={{ top: 10, right: 8, left: -12, bottom: 0 }}
                      >
                        <defs>
                          <linearGradient id="gradTempoObsidiana" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#eab308" stopOpacity={0.32} />
                            <stop offset="95%" stopColor="#eab308" stopOpacity={0.02} />
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.16)" vertical={false} />
                        <XAxis
                          dataKey="dataLabel"
                          tick={{ fontSize: 11, fill: '#9898a6' }}
                          axisLine={false}
                          tickLine={false}
                        />
                        <YAxis
                          tickFormatter={(v) => `${v}s`}
                          tick={{ fontSize: 11, fill: '#9898a6' }}
                          axisLine={false}
                          tickLine={false}
                        />
                        <Tooltip content={<TooltipTempo />} />
                        <ReferenceLine
                          y={120}
                          stroke="#34d399"
                          strokeDasharray="4 4"
                          strokeOpacity={0.75}
                        />
                        <Area
                          type="monotone"
                          dataKey="tempoMedioSeg"
                          name="Tempo Médio"
                          stroke="#eab308"
                          strokeWidth={2.25}
                          fill="url(#gradTempoObsidiana)"
                          dot={{ r: 3, fill: '#eab308', stroke: '#0b0b0f', strokeWidth: 1.5 }}
                          activeDot={{ r: 5, fill: '#facc15', stroke: '#0b0b0f', strokeWidth: 2 }}
                        />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>

              {/* Faixa de consistência */}
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-slate-600 dark:text-[#9898a6] pt-1">
                <span>
                  Dia mais frequente:{' '}
                  <strong className="text-slate-900 dark:text-[#e6e6eb]">
                    {analise.diaSemanaMaisAtivo || '—'}
                  </strong>
                </span>
                <span aria-hidden="true">·</span>
                <span>
                  Melhor dia (3+ itens):{' '}
                  <strong className="text-slate-900 dark:text-[#e6e6eb] font-mono tabular-nums">
                    {analise.melhorDiaTaxa
                      ? `${analise.melhorDiaTaxa.dataLabel} (${analise.melhorDiaTaxa.taxaAcerto}%)`
                      : '—'}
                  </strong>
                </span>
                <span aria-hidden="true">·</span>
                <span>
                  Erros com alta certeza:{' '}
                  <strong className="text-rose-700 dark:text-rose-400 font-mono tabular-nums">
                    {analise.errosAltaConfianca}
                  </strong>
                </span>
              </div>
            </div>
          )}

          {/* ABA 2: DISCIPLINAS & BANCAS */}
          {aba === 'disciplinas' && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                <div className="rounded-xl bg-slate-50 dark:bg-[#101016] border border-slate-100 dark:border-[#1f1f27] p-4 space-y-3">
                  <div>
                    <h3 className="text-xs font-bold text-slate-900 dark:text-[#e6e6eb]">
                      Taxa de Acerto por Disciplina
                    </h3>
                    <p className="text-[11px] text-slate-500 dark:text-[#9898a6]">
                      Verde ≥80% · Amarelo 60–79% · Vermelho &lt;60% (ordenado por prioridade)
                    </p>
                  </div>
                  <div className="h-64 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart
                        data={analise.porDisciplina.slice(0, 8)}
                        layout="vertical"
                        margin={{ top: 4, right: 18, left: 6, bottom: 4 }}
                      >
                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.14)" horizontal={false} />
                        <XAxis
                          type="number"
                          domain={[0, 100]}
                          tickFormatter={(v) => `${v}%`}
                          tick={{ fontSize: 11, fill: '#9898a6' }}
                          axisLine={false}
                          tickLine={false}
                        />
                        <YAxis
                          type="category"
                          dataKey="disciplinaNome"
                          width={120}
                          tick={{ fontSize: 10, fill: '#9898a6' }}
                          axisLine={false}
                          tickLine={false}
                          tickFormatter={(v: string) => (v.length > 18 ? `${v.slice(0, 17)}…` : v)}
                        />
                        <Tooltip
                          cursor={{ fill: 'rgba(249,115,22,0.08)' }}
                          contentStyle={tooltipStyle}
                          formatter={(value: unknown, _name, item) => {
                            const p = item?.payload;
                            return [
                              `${Number(value ?? 0)}% (${p?.acertos ?? 0}/${p?.total ?? 0})`,
                              'Acerto',
                            ];
                          }}
                        />
                        <ReferenceLine x={80} stroke="#eab308" strokeDasharray="4 4" strokeOpacity={0.55} />
                        <Bar dataKey="taxaAcerto" radius={[0, 5, 5, 0]} maxBarSize={20}>
                          {analise.porDisciplina.slice(0, 8).map((entry) => (
                            <Cell key={entry.disciplinaId} fill={corPorTaxa(entry.taxaAcerto)} />
                          ))}
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                <div className="rounded-xl bg-slate-50 dark:bg-[#101016] border border-slate-100 dark:border-[#1f1f27] p-4 space-y-3">
                  <div>
                    <h3 className="text-xs font-bold text-slate-900 dark:text-[#e6e6eb]">
                      Desempenho por Dificuldade
                    </h3>
                    <p className="text-[11px] text-slate-500 dark:text-[#9898a6]">
                      Compare acertos em itens fáceis, médios e difíceis
                    </p>
                  </div>
                  <div className="h-64 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart
                        data={analise.porDificuldade}
                        margin={{ top: 10, right: 12, left: -12, bottom: 4 }}
                      >
                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.14)" vertical={false} />
                        <XAxis dataKey="nivel" tick={{ fontSize: 11, fill: '#9898a6' }} axisLine={false} tickLine={false} />
                        <YAxis
                          domain={[0, 100]}
                          tickFormatter={(v) => `${v}%`}
                          tick={{ fontSize: 11, fill: '#9898a6' }}
                          axisLine={false}
                          tickLine={false}
                        />
                        <Tooltip
                          cursor={{ fill: 'rgba(249,115,22,0.08)' }}
                          contentStyle={tooltipStyle}
                          formatter={(value: unknown, _name, item) => {
                            const p = item?.payload;
                            return [
                              `${Number(value ?? 0)}% (${p?.acertos ?? 0}/${p?.total ?? 0}) · ${formatarSegundosCurto(p?.tempoMedioSeg ?? 0)}`,
                              'Acerto',
                            ];
                          }}
                        />
                        <Bar dataKey="taxaAcerto" radius={[6, 6, 0, 0]} maxBarSize={54}>
                          {analise.porDificuldade.map((entry) => (
                            <Cell key={entry.nivel} fill={corPorTaxa(entry.taxaAcerto)} />
                          ))}
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>

              {/* Tabela de bancas */}
              <div className="rounded-xl border border-slate-200 dark:border-[#1f1f27] overflow-hidden">
                <div className="px-4 py-2.5 border-b border-slate-100 dark:border-[#1f1f27] bg-slate-50/70 dark:bg-[#0e0e13] text-xs font-bold text-slate-900 dark:text-[#e6e6eb]">
                  Rendimento por Banca Examinadora
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="border-b border-slate-100 dark:border-[#1f1f27] text-[11px] text-slate-500 dark:text-[#848494]">
                        <th className="py-2 px-4">Banca</th>
                        <th className="py-2 px-3 text-right">Resolvidas</th>
                        <th className="py-2 px-3 text-right">Acertos</th>
                        <th className="py-2 px-3 text-right">Taxa</th>
                        <th className="py-2 px-4 text-right">Tempo médio</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-[#1f1f27]">
                      {analise.porBanca.map((b) => (
                        <tr key={b.banca} className="hover:bg-slate-50 dark:hover:bg-[#101016]">
                          <td className="py-2 px-4 font-semibold text-slate-900 dark:text-[#e6e6eb]">
                            {b.banca}
                          </td>
                          <td className="py-2 px-3 text-right font-mono tabular-nums text-slate-700 dark:text-[#cfcfd8]">
                            {b.total}
                          </td>
                          <td className="py-2 px-3 text-right font-mono tabular-nums text-slate-700 dark:text-[#cfcfd8]">
                            {b.acertos}
                          </td>
                          <td
                            className={`py-2 px-3 text-right font-mono font-bold tabular-nums ${
                              b.taxaAcerto >= 80
                                ? 'text-emerald-700 dark:text-emerald-400'
                                : b.taxaAcerto >= 60
                                  ? 'text-amber-700 dark:text-amber-400'
                                  : 'text-rose-700 dark:text-rose-400'
                            }`}
                          >
                            {b.taxaAcerto}%
                          </td>
                          <td className="py-2 px-4 text-right font-mono tabular-nums text-slate-600 dark:text-[#9898a6]">
                            {formatarSegundosCurto(b.tempoMedioSeg)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* ABA 3: CONFIANÇA & ERROS */}
          {aba === 'confianca' && (
            <div className="space-y-4">
              {analise.errosAltaConfianca > 0 && (
                <div className="rounded-lg border border-amber-200 dark:border-amber-900/50 bg-amber-50/70 dark:bg-amber-950/20 px-3.5 py-2.5 text-xs text-amber-900 dark:text-amber-200 flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 shrink-0 text-amber-600 dark:text-amber-400" />
                  <span>
                    Você errou{' '}
                    <strong className="font-mono tabular-nums">{analise.errosAltaConfianca}</strong>{' '}
                    questão(ões) marcando <strong>alta confiança</strong>. Priorize revisar esses itens para blindar contra pegadinhas da banca.
                  </span>
                </div>
              )}

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                <div className="rounded-xl bg-slate-50 dark:bg-[#101016] border border-slate-100 dark:border-[#1f1f27] p-4 space-y-3">
                  <div>
                    <h3 className="text-xs font-bold text-slate-900 dark:text-[#e6e6eb]">
                      Calibração: Confiança vs. Resultado Real
                    </h3>
                    <p className="text-[11px] text-slate-500 dark:text-[#9898a6]">
                      Acertos (verde) e erros (vermelho) agrupados pela certeza declarada
                    </p>
                  </div>
                  <div className="h-60 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart
                        data={analise.calibracaoConfianca}
                        margin={{ top: 10, right: 12, left: -12, bottom: 4 }}
                      >
                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.14)" vertical={false} />
                        <XAxis dataKey="rotulo" tick={{ fontSize: 11, fill: '#9898a6' }} axisLine={false} tickLine={false} />
                        <YAxis allowDecimals={false} tick={{ fontSize: 11, fill: '#9898a6' }} axisLine={false} tickLine={false} />
                        <Tooltip
                          cursor={{ fill: 'rgba(249,115,22,0.08)' }}
                          contentStyle={tooltipStyle}
                        />
                        <Bar dataKey="acertos" name="Acertos" stackId="a" fill="#10b981" radius={[0, 0, 0, 0]} maxBarSize={48} />
                        <Bar dataKey="erros" name="Erros" stackId="a" fill="#f43f5e" radius={[5, 5, 0, 0]} maxBarSize={48} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                <div className="rounded-xl bg-slate-50 dark:bg-[#101016] border border-slate-100 dark:border-[#1f1f27] p-4 space-y-3">
                  <div>
                    <h3 className="text-xs font-bold text-slate-900 dark:text-[#e6e6eb]">
                      Causas Mais Frequentes de Erro
                    </h3>
                    <p className="text-[11px] text-slate-500 dark:text-[#9898a6]">
                      Classificação dos seus erros e acertos por chute no período
                    </p>
                  </div>
                  {analise.taxonomiaErros.length === 0 ? (
                    <div className="h-60 flex items-center justify-center text-xs text-slate-500 dark:text-[#848494]">
                      Nenhum erro registrado neste período.
                    </div>
                  ) : (
                    <div className="h-60 w-full">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart
                          data={analise.taxonomiaErros.slice(0, 6)}
                          layout="vertical"
                          margin={{ top: 4, right: 20, left: 6, bottom: 4 }}
                        >
                          <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.14)" horizontal={false} />
                          <XAxis type="number" allowDecimals={false} tick={{ fontSize: 11, fill: '#9898a6' }} axisLine={false} tickLine={false} />
                          <YAxis
                            type="category"
                            dataKey="rotulo"
                            width={140}
                            tick={{ fontSize: 10, fill: '#9898a6' }}
                            axisLine={false}
                            tickLine={false}
                            tickFormatter={(v: string) => (v.length > 22 ? `${v.slice(0, 21)}…` : v)}
                          />
                          <Tooltip
                            cursor={{ fill: 'rgba(249,115,22,0.08)' }}
                            contentStyle={tooltipStyle}
                            formatter={(value: unknown, _name, item) => [
                              `${Number(value ?? 0)} (${item?.payload?.percentual ?? 0}%)`,
                              'Ocorrências',
                            ]}
                          />
                          <Bar dataKey="quantidade" fill="#f97316" radius={[0, 5, 5, 0]} maxBarSize={20} />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  )}
                </div>
              </div>

              {/* Tópicos críticos */}
              {analise.topicosCriticos.length > 0 && (
                <div className="rounded-xl border border-slate-200 dark:border-[#1f1f27] overflow-hidden">
                  <div className="px-4 py-2.5 border-b border-slate-100 dark:border-[#1f1f27] bg-slate-50/70 dark:bg-[#0e0e13] flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-slate-900 dark:text-[#e6e6eb]">
                      Tópicos com Mais Erros no Período
                    </span>
                    {onIrParaCadernoErros && (
                      <button
                        type="button"
                        onClick={onIrParaCadernoErros}
                        className="text-[11px] font-semibold text-orange-700 dark:text-orange-400 hover:underline inline-flex items-center gap-1 cursor-pointer"
                      >
                        <RotateCcw className="w-3 h-3" />
                        Abrir Caderno de Erros
                      </button>
                    )}
                  </div>
                  <div className="divide-y divide-slate-100 dark:divide-[#1f1f27] text-xs">
                    {analise.topicosCriticos.map((top) => (
                      <div
                        key={top.chave}
                        className="px-4 py-2.5 flex items-center justify-between gap-3"
                      >
                        <div className="min-w-0">
                          <div className="font-semibold text-slate-900 dark:text-[#e6e6eb] truncate">
                            {top.topicoNome}
                          </div>
                          <div className="text-[11px] text-slate-500 dark:text-[#848494] truncate">
                            {top.disciplinaNome} · {top.erros} erro(s) em {top.total}
                          </div>
                        </div>
                        <span
                          className={`font-mono font-bold tabular-nums shrink-0 ${
                            top.taxaAcerto >= 60
                              ? 'text-amber-700 dark:text-amber-400'
                              : 'text-rose-700 dark:text-rose-400'
                          }`}
                        >
                          {top.taxaAcerto}%
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* ABA 4: HISTÓRICO DETALHADO */}
          {aba === 'historico' && (
            <div className="space-y-3">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-2.5">
                <div className="flex flex-wrap items-center gap-1 p-1 rounded-lg bg-slate-100 dark:bg-[#101016] border border-slate-200 dark:border-[#1f1f27]">
                  {FILTROS_HISTORICO.map((op) => {
                    const ativo = filtroResultado === op.id;
                    return (
                      <button
                        key={op.id}
                        type="button"
                        onClick={() => {
                          setFiltroResultado(op.id);
                          setLimiteHistorico(15);
                        }}
                        className={`px-2.5 py-1 rounded-md text-[11px] font-medium whitespace-nowrap cursor-pointer transition-colors ${
                          ativo
                            ? 'bg-white dark:bg-[#1d1d26] text-slate-900 dark:text-[#e6e6eb] shadow-xs'
                            : 'text-slate-600 dark:text-[#9898a6] hover:text-slate-900 dark:hover:text-[#e6e6eb]'
                        }`}
                      >
                        {op.label}
                      </button>
                    );
                  })}
                </div>

                <div className="relative md:w-64">
                  <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    value={buscaHistorico}
                    onChange={(e) => {
                      setBuscaHistorico(e.target.value);
                      setLimiteHistorico(15);
                    }}
                    placeholder="Buscar disciplina, tópico, banca..."
                    aria-label="Buscar no histórico de questões"
                    className="w-full h-8 pl-8 pr-3 rounded-lg border border-slate-300 dark:border-[#23232c] bg-white dark:bg-[#101016] text-xs text-slate-900 dark:text-[#e6e6eb]"
                  />
                </div>
              </div>

              <div className="rounded-xl border border-slate-200 dark:border-[#1f1f27] overflow-hidden">
                {historicoFiltrado.length === 0 ? (
                  <div className="py-10 text-center text-xs text-slate-500 dark:text-[#848494]">
                    Nenhuma tentativa corresponde a este filtro.
                  </div>
                ) : (
                  <>
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse text-xs">
                        <thead>
                          <tr className="border-b border-slate-100 dark:border-[#1f1f27] bg-slate-50/70 dark:bg-[#0e0e13] text-[11px] font-medium text-slate-500 dark:text-[#848494]">
                            <th className="py-2 px-3.5">Data</th>
                            <th className="py-2 px-3">Disciplina / Tópico</th>
                            <th className="py-2 px-3">Banca</th>
                            <th className="py-2 px-3 text-center">Resultado</th>
                            <th className="py-2 px-3 text-right">Tempo</th>
                            <th className="py-2 px-3.5">Confiança / Motivo</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 dark:divide-[#1f1f27]">
                          {historicoVisivel.map((item) => (
                            <tr
                              key={item.tentativaId}
                              className="hover:bg-slate-50 dark:hover:bg-[#101016]"
                            >
                              <td className="py-2 px-3.5 font-mono tabular-nums whitespace-nowrap text-slate-600 dark:text-[#9898a6]">
                                {item.dataFormatada}
                              </td>
                              <td className="py-2 px-3 min-w-[200px] max-w-[300px]">
                                <div className="font-semibold text-slate-900 dark:text-[#e6e6eb] truncate">
                                  {item.disciplinaNome}
                                </div>
                                <div className="text-[11px] text-slate-500 dark:text-[#848494] truncate">
                                  {item.topicoNome}
                                  {item.nivelDificuldade !== 'N/D' ? ` · ${item.nivelDificuldade}` : ''}
                                </div>
                              </td>
                              <td className="py-2 px-3 whitespace-nowrap text-slate-600 dark:text-[#b4b4c0]">
                                {item.banca}
                              </td>
                              <td className="py-2 px-3 text-center whitespace-nowrap">
                                <span
                                  className={`font-semibold ${
                                    item.acertou
                                      ? 'text-emerald-700 dark:text-emerald-400'
                                      : 'text-rose-700 dark:text-rose-400'
                                  }`}
                                >
                                  {item.acertou ? 'Acerto' : 'Erro'}
                                </span>
                                <span className="ml-1.5 font-mono text-[11px] text-slate-400">
                                  {item.respostaUsuario}/{item.gabaritoOficial}
                                </span>
                              </td>
                              <td className="py-2 px-3 text-right font-mono tabular-nums whitespace-nowrap text-slate-700 dark:text-[#cfcfd8]">
                                {formatarSegundosCurto(item.tempoSegundos)}
                              </td>
                              <td className="py-2 px-3.5 whitespace-nowrap text-[11px] text-slate-600 dark:text-[#9898a6]">
                                {item.confianca}
                                {item.tipoErro
                                  ? ` · ${obterRotuloTipoErro(item.tipoErro).split(' (')[0]}`
                                  : ''}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>

                    {historicoFiltrado.length > historicoVisivel.length && (
                      <div className="px-4 py-2.5 border-t border-slate-100 dark:border-[#1f1f27] flex items-center justify-between text-xs">
                        <span className="text-slate-500 dark:text-[#848494] tabular-nums">
                          Mostrando {historicoVisivel.length} de {historicoFiltrado.length} tentativas
                        </span>
                        <button
                          type="button"
                          onClick={() => setLimiteHistorico((prev) => prev + 25)}
                          className="px-3 py-1 rounded-md border border-slate-300 dark:border-[#2a2a35] text-slate-700 dark:text-[#e6e6eb] hover:bg-slate-50 dark:hover:bg-[#1a1a22] font-medium cursor-pointer"
                        >
                          Carregar mais
                        </button>
                      </div>
                    )}
                  </>
                )}
              </div>
            </div>
          )}
        </>
      )}
    </section>
  );
};
