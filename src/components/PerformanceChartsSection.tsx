import React, { useMemo, useState } from 'react';
import {
  ResponsiveContainer,
  ComposedChart,
  AreaChart,
  Area,
  Bar,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ReferenceLine,
} from 'recharts';
import { TrendingUp, Timer, ArrowRight, Flame, Target } from 'lucide-react';
import type { TentativaRegistro } from '../types';
import {
  construirSerieDesempenhoTemporal,
  formatarSegundosCurto,
  type PeriodoGrafico,
} from '../utils/dashboardCharts';

interface PerformanceChartsSectionProps {
  tentativas: TentativaRegistro[];
  darkMode?: boolean;
  onIrParaQuestoes: () => void;
}

const OPCOES_PERIODO: { id: PeriodoGrafico; label: string }[] = [
  { id: '7d', label: '7 dias' },
  { id: '30d', label: '30 dias' },
  { id: 'all', label: 'Tudo' },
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

export const PerformanceChartsSection: React.FC<PerformanceChartsSectionProps> = ({
  tentativas,
  onIrParaQuestoes,
}) => {
  const [periodo, setPeriodo] = useState<PeriodoGrafico>('30d');

  const resumo = useMemo(
    () => construirSerieDesempenhoTemporal(tentativas, periodo),
    [tentativas, periodo]
  );

  return (
    <section
      aria-label="Evolução temporal de acertos e ritmo"
      className="bg-white dark:bg-[#0b0b0f] border border-slate-200 dark:border-[#1b1b22] rounded-xl p-6 shadow-xs space-y-5"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-semibold text-slate-400 dark:text-[#9898a6] uppercase tracking-wider block mb-1">
            Evolução Temporal
          </span>
          <h2 className="text-lg font-bold text-slate-900 dark:text-[#e6e6eb] flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-orange-600 dark:text-[#f97316]" />
            Curva de Acertos & Ritmo por Questão
          </h2>
        </div>

        <div
          role="tablist"
          aria-label="Período dos gráficos"
          className="inline-flex items-center p-1 rounded-lg bg-slate-100 dark:bg-[#101016] border border-slate-200 dark:border-[#1f1f27] self-start sm:self-auto"
        >
          {OPCOES_PERIODO.map((op) => {
            const ativo = periodo === op.id;
            return (
              <button
                key={op.id}
                role="tab"
                type="button"
                aria-selected={ativo}
                onClick={() => setPeriodo(op.id)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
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

      {resumo.series.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-200 dark:border-[#23232c] bg-slate-50 dark:bg-[#101016] px-6 py-10 text-center space-y-3">
          <div className="w-11 h-11 rounded-xl bg-orange-50 dark:bg-orange-950/40 border border-orange-200 dark:border-orange-900/50 text-orange-600 dark:text-[#f97316] flex items-center justify-center mx-auto">
            <TrendingUp className="w-5 h-5" />
          </div>
          <div className="space-y-1 max-w-md mx-auto">
            <h3 className="text-sm font-bold text-slate-900 dark:text-[#e6e6eb]">
              Seus gráficos de evolução aparecem após as primeiras questões
            </h3>
            <p className="text-xs text-slate-600 dark:text-[#9898a6] leading-relaxed">
              Resolva um bloco rápido de questões no modo normal ou no Modo Imersivo com cronômetro para acompanhar sua curva de acertos e o tempo médio por item.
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
      ) : (
        <>
          {/* KPIs rápidos do período */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
            <div className="rounded-lg bg-slate-50 dark:bg-[#101016] border border-slate-100 dark:border-[#1f1f27] p-3">
              <span className="text-slate-500 dark:text-[#9898a6] block">Volume no período</span>
              <span className="text-xl font-bold text-slate-900 dark:text-[#e6e6eb] tabular-nums">
                {resumo.totalQuestoesPeriodo}
              </span>
              <span className="text-[11px] text-slate-500 dark:text-[#9898a6] block">
                {resumo.diasAtivos} {resumo.diasAtivos === 1 ? 'dia ativo' : 'dias ativos'}
              </span>
            </div>

            <div className="rounded-lg bg-slate-50 dark:bg-[#101016] border border-slate-100 dark:border-[#1f1f27] p-3">
              <span className="text-slate-500 dark:text-[#9898a6] block">Acerto no período</span>
              <span className="text-xl font-bold text-orange-600 dark:text-[#facc15] tabular-nums">
                {resumo.taxaAcertoPeriodo}%
              </span>
              <span className="text-[11px] text-slate-500 dark:text-[#9898a6] block tabular-nums">
                {resumo.totalAcertosPeriodo} acertos
              </span>
            </div>

            <div className="rounded-lg bg-slate-50 dark:bg-[#101016] border border-slate-100 dark:border-[#1f1f27] p-3">
              <span className="text-slate-500 dark:text-[#9898a6] flex items-center gap-1">
                <Timer className="w-3 h-3" /> Tempo médio / item
              </span>
              <span
                className={`text-xl font-bold tabular-nums ${
                  resumo.tempoMedioPeriodoSeg <= 120
                    ? 'text-emerald-600 dark:text-emerald-400'
                    : 'text-amber-600 dark:text-[#f97316]'
                }`}
              >
                {formatarSegundosCurto(resumo.tempoMedioPeriodoSeg)}
              </span>
              <span className="text-[11px] text-slate-500 dark:text-[#9898a6] block">
                meta militar: &lt; 2m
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
                    className={`text-xl font-bold tabular-nums ${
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
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {/* Gráfico 1: Taxa de Acerto (%) + Volume Diário */}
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

            {/* Gráfico 2: Tempo Médio por Questão */}
            <div className="rounded-xl bg-slate-50 dark:bg-[#101016] border border-slate-100 dark:border-[#1f1f27] p-4 space-y-3">
              <div className="flex items-center justify-between gap-2 text-xs">
                <div>
                  <h3 className="font-bold text-slate-900 dark:text-[#e6e6eb]">
                    Tempo Médio por Questão (segundos)
                  </h3>
                  <p className="text-[11px] text-slate-500 dark:text-[#9898a6]">
                    Linha de referência em 120s (2 min por item de prova)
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
        </>
      )}
    </section>
  );
};
