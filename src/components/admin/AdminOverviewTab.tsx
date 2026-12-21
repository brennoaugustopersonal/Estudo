import React from 'react';
import {
  BarChart,
  Bar,
  ComposedChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
  Legend,
} from 'recharts';
import { ArrowRight } from 'lucide-react';
import { formatarBRL } from '../../config/planos';
import type {
  MetricasPainelAdmin,
  SerieMensalAdminPonto,
  TipoFilaAlertaAdmin,
  FiltroStatusAdmin,
} from '../../utils/adminAnalytics';

interface AdminOverviewTabProps {
  metricas: MetricasPainelAdmin;
  serieMensal: SerieMensalAdminPonto[];
  carregando: boolean;
  onIrParaAssinantes: (status: FiltroStatusAdmin, regiao?: string, carreiraId?: string) => void;
  onIrParaAlertas: (fila: TipoFilaAlertaAdmin) => void;
}

const CORES_PLANOS: Record<string, string> = {
  anual: '#f97316',
  trimestral: '#facc15',
  mensal: '#10b981',
  trial: '#d97706',
  vitalicio: '#64748b',
  none: '#475569',
};

export const AdminOverviewTab: React.FC<AdminOverviewTabProps> = ({
  metricas,
  serieMensal,
  carregando,
  onIrParaAssinantes,
  onIrParaAlertas,
}) => {
  const temMovimentoMensal = serieMensal.some(
    (p) => p.receitaEstimadaReais > 0 || p.ativacoesRenovacoes > 0 || p.cancelamentosAtrasos > 0
  );
  if (carregando && metricas.totalAlunos === 0) {
    return (
      <div className="space-y-6 animate-pulse">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="h-24 rounded-xl border border-slate-200 dark:border-[#1b1b22] bg-white dark:bg-[#0b0b0f]" />
          ))}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="h-64 rounded-xl border border-slate-200 dark:border-[#1b1b22] bg-white dark:bg-[#0b0b0f]" />
          <div className="h-64 rounded-xl border border-slate-200 dark:border-[#1b1b22] bg-white dark:bg-[#0b0b0f]" />
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* KPI Strip principal */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="rounded-xl border border-slate-200 dark:border-[#1b1b22] bg-white dark:bg-[#0b0b0f] p-4">
          <div className="text-xs font-medium text-slate-500 dark:text-[#9898a6]">
            MRR estimado
          </div>
          <div className="mt-1 text-2xl font-bold text-slate-900 dark:text-[#e6e6eb] font-mono tabular-nums">
            {formatarBRL(metricas.mrrEstimadoReais)}
          </div>
          <div className="mt-1.5 text-[11px] text-slate-500 dark:text-[#848494] tabular-nums">
            ARR {formatarBRL(metricas.arrEstimadoReais)} · sem cortesias
          </div>
        </div>

        <button
          type="button"
          onClick={() => onIrParaAssinantes('ativo')}
          className="text-left rounded-xl border border-slate-200 dark:border-[#1b1b22] bg-white dark:bg-[#0b0b0f] hover:border-orange-400/70 dark:hover:border-orange-500/50 p-4 transition-colors cursor-pointer"
        >
          <div className="text-xs font-medium text-slate-500 dark:text-[#9898a6]">
            Assinantes ativos pagos
          </div>
          <div className="mt-1 text-2xl font-bold text-emerald-700 dark:text-emerald-400 font-mono tabular-nums">
            {metricas.ativosPagos}
          </div>
          <div className="mt-1.5 text-[11px] text-slate-500 dark:text-[#848494] tabular-nums">
            {metricas.permanentes} permanentes · {metricas.cortesiasAtivas} cortesias · {metricas.totalAlunos} total
          </div>
        </button>

        <div className="rounded-xl border border-slate-200 dark:border-[#1b1b22] bg-white dark:bg-[#0b0b0f] p-4">
          <div className="text-xs font-medium text-slate-500 dark:text-[#9898a6]">
            Conversão pós-teste
          </div>
          <div className="mt-1 text-2xl font-bold text-slate-900 dark:text-[#e6e6eb] font-mono tabular-nums">
            {metricas.taxaConversaoPercent.toLocaleString('pt-BR', { minimumFractionDigits: 1, maximumFractionDigits: 1 })}%
          </div>
          <div className="mt-1.5 text-[11px] text-slate-500 dark:text-[#848494] tabular-nums">
            {metricas.ativosPagos} pagos / {metricas.ativosPagos + metricas.bloqueados} encerrados
          </div>
        </div>

        <button
          type="button"
          onClick={() => onIrParaAlertas('trial_vencendo')}
          className="text-left rounded-xl border border-slate-200 dark:border-[#1b1b22] bg-white dark:bg-[#0b0b0f] hover:border-amber-400/70 dark:hover:border-amber-500/50 p-4 transition-colors cursor-pointer"
        >
          <div className="text-xs font-medium text-slate-500 dark:text-[#9898a6]">
            Vencendo em até 3 dias
          </div>
          <div className="mt-1 text-2xl font-bold text-amber-700 dark:text-amber-400 font-mono tabular-nums">
            {metricas.trialsVencendo3d + metricas.pixVencendo3d}
          </div>
          <div className="mt-1.5 text-[11px] text-slate-500 dark:text-[#848494] tabular-nums">
            {metricas.trialsVencendo3d} teste grátis · {metricas.pixVencendo3d} Pix/avulso
          </div>
        </button>
      </div>

      {/* Filas rápidas de atenção */}
      <section className="rounded-xl border border-slate-200 dark:border-[#1b1b22] bg-white dark:bg-[#0b0b0f] overflow-hidden">
        <div className="px-4 py-3 border-b border-slate-100 dark:border-[#1b1b22] flex items-center justify-between">
          <h3 className="text-sm font-semibold text-slate-900 dark:text-[#e6e6eb]">
            Ações recomendadas de retenção
          </h3>
          <span className="text-[11px] text-slate-500 dark:text-[#848494] tabular-nums">
            {metricas.totalQuestoesResolvidas.toLocaleString('pt-BR')} questões na base · média {metricas.mediaQuestoesPorAluno}/aluno
          </span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 divide-y sm:divide-y-0 sm:divide-x divide-slate-100 dark:divide-[#1b1b22]">
          <button
            type="button"
            onClick={() => onIrParaAssinantes('atrasado')}
            className="p-4 text-left hover:bg-slate-50 dark:hover:bg-[#101016] transition-colors flex items-center justify-between gap-2 cursor-pointer"
          >
            <div>
              <div className="text-xs text-slate-500 dark:text-[#9898a6]">Pagamentos em atraso</div>
              <div className="text-lg font-bold text-rose-700 dark:text-rose-400 font-mono tabular-nums mt-0.5">
                {metricas.emAtraso}
              </div>
              <div className="text-[11px] text-slate-400 dark:text-[#848494]">Ação imediata</div>
            </div>
            <ArrowRight className="w-4 h-4 text-slate-400 shrink-0" />
          </button>

          <button
            type="button"
            onClick={() => onIrParaAlertas('trial_vencendo')}
            className="p-4 text-left hover:bg-slate-50 dark:hover:bg-[#101016] transition-colors flex items-center justify-between gap-2 cursor-pointer"
          >
            <div>
              <div className="text-xs text-slate-500 dark:text-[#9898a6]">Testes acabando</div>
              <div className="text-lg font-bold text-amber-700 dark:text-amber-400 font-mono tabular-nums mt-0.5">
                {metricas.trialsVencendo3d}
              </div>
              <div className="text-[11px] text-slate-400 dark:text-[#848494]">≤ 3 dias restantes</div>
            </div>
            <ArrowRight className="w-4 h-4 text-slate-400 shrink-0" />
          </button>

          <button
            type="button"
            onClick={() => onIrParaAlertas('pix_vencendo')}
            className="p-4 text-left hover:bg-slate-50 dark:hover:bg-[#101016] transition-colors flex items-center justify-between gap-2 cursor-pointer"
          >
            <div>
              <div className="text-xs text-slate-500 dark:text-[#9898a6]">Pix / avulso vencendo</div>
              <div className="text-lg font-bold text-orange-700 dark:text-orange-400 font-mono tabular-nums mt-0.5">
                {metricas.pixVencendo3d}
              </div>
              <div className="text-[11px] text-slate-400 dark:text-[#848494]">Sem renovação auto</div>
            </div>
            <ArrowRight className="w-4 h-4 text-slate-400 shrink-0" />
          </button>

          <button
            type="button"
            onClick={() => onIrParaAlertas('inativos')}
            className="p-4 text-left hover:bg-slate-50 dark:hover:bg-[#101016] transition-colors flex items-center justify-between gap-2 cursor-pointer"
          >
            <div>
              <div className="text-xs text-slate-500 dark:text-[#9898a6]">Ativos inativos</div>
              <div className="text-lg font-bold text-slate-900 dark:text-[#e6e6eb] font-mono tabular-nums mt-0.5">
                {metricas.inativos7d}
              </div>
              <div className="text-[11px] text-slate-400 dark:text-[#848494]">7+ dias sem estudar</div>
            </div>
            <ArrowRight className="w-4 h-4 text-slate-400 shrink-0" />
          </button>

          <button
            type="button"
            onClick={() => onIrParaAlertas('expirados_recentes')}
            className="p-4 text-left hover:bg-slate-50 dark:hover:bg-[#101016] transition-colors flex items-center justify-between gap-2 cursor-pointer"
          >
            <div>
              <div className="text-xs text-slate-500 dark:text-[#9898a6]">Expirados recentes</div>
              <div className="text-lg font-bold text-rose-700 dark:text-rose-400 font-mono tabular-nums mt-0.5">
                {metricas.expiradosRecentes14d}
              </div>
              <div className="text-[11px] text-slate-400 dark:text-[#848494]">Últimos 14 dias</div>
            </div>
            <ArrowRight className="w-4 h-4 text-slate-400 shrink-0" />
          </button>
        </div>
      </section>

      {/* Evolução mensal real (últimos 6 meses) */}
      <section className="rounded-xl border border-slate-200 dark:border-[#1b1b22] bg-white dark:bg-[#0b0b0f] p-4">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <div>
            <h3 className="text-sm font-semibold text-slate-900 dark:text-[#e6e6eb]">
              Evolução mensal (últimos 6 meses)
            </h3>
            <p className="text-[11px] text-slate-500 dark:text-[#848494]">
              Receita estimada de pagamentos confirmados, ativações/renovações e cancelamentos/atrasos reais.
            </p>
          </div>
          <span className="text-[11px] font-mono tabular-nums text-slate-500 dark:text-[#848494]">
            Base carregada · {metricas.totalAlunos} contas
          </span>
        </div>
        {!temMovimentoMensal ? (
          <div className="h-52 flex items-center justify-center text-xs text-slate-500 dark:text-[#848494]">
            Ainda não há movimentações financeiras ou cancelamentos registrados nos últimos 6 meses.
          </div>
        ) : (
          <div className="h-60 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart data={serieMensal} margin={{ top: 8, right: 16, left: 0, bottom: 4 }}>
                <XAxis dataKey="rotulo" tick={{ fontSize: 11, fill: '#9898a6' }} axisLine={false} tickLine={false} />
                <YAxis
                  yAxisId="qtd"
                  allowDecimals={false}
                  tick={{ fontSize: 11, fill: '#9898a6' }}
                  axisLine={false}
                  tickLine={false}
                  width={32}
                />
                <YAxis
                  yAxisId="brl"
                  orientation="right"
                  tick={{ fontSize: 11, fill: '#9898a6' }}
                  axisLine={false}
                  tickLine={false}
                  width={56}
                  tickFormatter={(v) => `R$${Number(v)}`}
                />
                <Tooltip
                  cursor={{ fill: 'rgba(249,115,22,0.08)' }}
                  contentStyle={{
                    backgroundColor: '#101016',
                    borderColor: '#23232c',
                    borderRadius: '8px',
                    fontSize: '12px',
                    color: '#e6e6eb',
                  }}
                  formatter={(value: unknown, name: unknown) => {
                    const n = String(name ?? '');
                    if (n === 'receitaEstimadaReais') return [formatarBRL(Number(value ?? 0)), 'Receita est.'];
                    if (n === 'ativacoesRenovacoes') return [String(Number(value ?? 0)), 'Ativações / renov.'];
                    return [String(Number(value ?? 0)), 'Cancel. / atrasos'];
                  }}
                />
                <Legend
                  wrapperStyle={{ fontSize: '11px' }}
                  formatter={(value: string) =>
                    value === 'receitaEstimadaReais'
                      ? 'Receita estimada (R$)'
                      : value === 'ativacoesRenovacoes'
                        ? 'Ativações / renovações'
                        : 'Cancelamentos / atrasos'
                  }
                />
                <Bar
                  yAxisId="qtd"
                  dataKey="ativacoesRenovacoes"
                  fill="#10b981"
                  radius={[4, 4, 0, 0]}
                  maxBarSize={24}
                />
                <Bar
                  yAxisId="qtd"
                  dataKey="cancelamentosAtrasos"
                  fill="#f43f5e"
                  radius={[4, 4, 0, 0]}
                  maxBarSize={24}
                />
                <Line
                  yAxisId="brl"
                  type="monotone"
                  dataKey="receitaEstimadaReais"
                  stroke="#f97316"
                  strokeWidth={2}
                  dot={{ r: 3, fill: '#f97316' }}
                  activeDot={{ r: 5 }}
                />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        )}
      </section>

      {/* Gráficos compactos */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="rounded-xl border border-slate-200 dark:border-[#1b1b22] bg-white dark:bg-[#0b0b0f] p-4">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-semibold text-slate-900 dark:text-[#e6e6eb]">
              Distribuição por plano
            </h3>
            <span className="text-[11px] text-slate-500 dark:text-[#848494] tabular-nums">
              {metricas.totalAlunos} contas
            </span>
          </div>
          {metricas.distribuicaoPlanos.length === 0 ? (
            <div className="h-56 flex items-center justify-center text-xs text-slate-500 dark:text-[#848494]">
              Sem dados de assinatura ainda.
            </div>
          ) : (
            <div className="h-56 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={metricas.distribuicaoPlanos}
                  layout="vertical"
                  margin={{ top: 4, right: 20, left: 10, bottom: 4 }}
                >
                  <XAxis type="number" allowDecimals={false} tick={{ fontSize: 11, fill: '#9898a6' }} axisLine={false} tickLine={false} />
                  <YAxis
                    type="category"
                    dataKey="plano"
                    width={92}
                    tick={{ fontSize: 11, fill: '#9898a6' }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip
                    cursor={{ fill: 'rgba(249,115,22,0.08)' }}
                    contentStyle={{
                      backgroundColor: '#101016',
                      borderColor: '#23232c',
                      borderRadius: '8px',
                      fontSize: '12px',
                      color: '#e6e6eb',
                    }}
                    formatter={(value: unknown, _name, item) => {
                      const qtd = Number(value ?? 0);
                      const mrr = Number(item?.payload?.mrrReais ?? 0);
                      return mrr > 0 ? `${qtd} alunos · MRR ${formatarBRL(mrr)}` : `${qtd} alunos`;
                    }}
                  />
                  <Bar dataKey="quantidade" radius={[0, 6, 6, 0]} maxBarSize={26}>
                    {metricas.distribuicaoPlanos.map((entry) => (
                      <Cell key={entry.chave} fill={CORES_PLANOS[entry.chave] || '#f97316'} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>

        <div className="rounded-xl border border-slate-200 dark:border-[#1b1b22] bg-white dark:bg-[#0b0b0f] p-4">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-semibold text-slate-900 dark:text-[#e6e6eb]">
              Alunos por região
            </h3>
            <span className="text-[11px] text-slate-500 dark:text-[#848494]">
              Clique para filtrar
            </span>
          </div>
          {metricas.distribuicaoRegioes.length === 0 ? (
            <div className="h-56 flex items-center justify-center text-xs text-slate-500 dark:text-[#848494]">
              Sem dados regionais ainda.
            </div>
          ) : (
            <div className="h-56 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={metricas.distribuicaoRegioes}
                  margin={{ top: 8, right: 12, left: -12, bottom: 4 }}
                >
                  <XAxis dataKey="regiao" tick={{ fontSize: 11, fill: '#9898a6' }} axisLine={false} tickLine={false} />
                  <YAxis allowDecimals={false} tick={{ fontSize: 11, fill: '#9898a6' }} axisLine={false} tickLine={false} />
                  <Tooltip
                    cursor={{ fill: 'rgba(249,115,22,0.08)' }}
                    contentStyle={{
                      backgroundColor: '#101016',
                      borderColor: '#23232c',
                      borderRadius: '8px',
                      fontSize: '12px',
                      color: '#e6e6eb',
                    }}
                    formatter={(value: unknown) => [`${Number(value ?? 0)} alunos`, 'Total']}
                  />
                  <Bar
                    dataKey="quantidade"
                    fill="#f97316"
                    radius={[6, 6, 0, 0]}
                    maxBarSize={38}
                    onClick={(data) => {
                      const reg = data?.payload?.regiao;
                      if (typeof reg === 'string' && reg !== 'Não informado') {
                        onIrParaAssinantes('todos', reg);
                      }
                    }}
                    className="cursor-pointer"
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>
      </div>

      {/* Top carreiras */}
      {metricas.distribuicaoCarreiras.length > 0 && (
        <section className="rounded-xl border border-slate-200 dark:border-[#1b1b22] bg-white dark:bg-[#0b0b0f] overflow-hidden">
          <div className="px-4 py-3 border-b border-slate-100 dark:border-[#1b1b22] flex items-center justify-between">
            <h3 className="text-sm font-semibold text-slate-900 dark:text-[#e6e6eb]">
              Carreiras mais escolhidas
            </h3>
            <span className="text-[11px] text-slate-500 dark:text-[#848494]">
              Top {metricas.distribuicaoCarreiras.length} no catálogo ativo
            </span>
          </div>
          <div className="divide-y divide-slate-100 dark:divide-[#1b1b22]">
            {metricas.distribuicaoCarreiras.map((c) => {
              const pct = metricas.totalAlunos > 0 ? Math.round((c.quantidade / metricas.totalAlunos) * 100) : 0;
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => onIrParaAssinantes('todos', undefined, c.id)}
                  className="w-full px-4 py-2.5 flex items-center justify-between gap-4 hover:bg-slate-50 dark:hover:bg-[#101016] transition-colors text-left cursor-pointer"
                >
                  <div className="min-w-0 flex items-center gap-2 text-xs">
                    <span className="font-semibold text-slate-900 dark:text-[#e6e6eb] whitespace-nowrap">
                      {c.sigla}
                    </span>
                    <span aria-hidden="true" className="text-slate-400">·</span>
                    <span className="text-slate-500 dark:text-[#9898a6] truncate">{c.cargo}</span>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <div className="w-24 h-1.5 rounded-full bg-slate-100 dark:bg-[#1b1b22] overflow-hidden hidden sm:block">
                      <div className="h-full bg-orange-500 rounded-full" style={{ width: `${Math.min(100, Math.max(4, pct))}%` }} />
                    </div>
                    <span className="font-mono tabular-nums text-xs text-slate-700 dark:text-[#cfcfd8] w-16 text-right">
                      {c.quantidade} ({pct}%)
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
};
