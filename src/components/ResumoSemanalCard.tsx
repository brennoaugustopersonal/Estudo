import React, { useMemo } from 'react';
import { ArrowRight, TrendingUp, TrendingDown, Minus } from 'lucide-react';
import type { TentativaRegistro } from '../types';
import type { RegistroHistoricoXP } from '../types/gamification';
import { calcularResumoSemanal } from '../utils/engagementEngine';

interface ResumoSemanalCardProps {
  tentativas: TentativaRegistro[];
  historicoXP: RegistroHistoricoXP[];
  revisoesPendentes: number;
  onIrParaAba: (aba: 'revisao' | 'questoes' | 'simulado') => void;
}

export const ResumoSemanalCard: React.FC<ResumoSemanalCardProps> = ({
  tentativas,
  historicoXP,
  revisoesPendentes,
  onIrParaAba,
}) => {
  const resumo = useMemo(
    () => calcularResumoSemanal({ tentativas, historicoXP, revisoesPendentes }),
    [tentativas, historicoXP, revisoesPendentes]
  );

  const renderDelta = (valor: number | null, sufixo = '') => {
    if (valor === null) {
      return <span className="text-[11px] text-slate-400 dark:text-[#848494]">sem base anterior</span>;
    }
    if (valor > 0) {
      return (
        <span className="inline-flex items-center gap-0.5 text-[11px] font-mono tabular-nums text-emerald-700 dark:text-emerald-400">
          <TrendingUp className="w-3 h-3" /> +{valor}{sufixo} vs 7d ant.
        </span>
      );
    }
    if (valor < 0) {
      return (
        <span className="inline-flex items-center gap-0.5 text-[11px] font-mono tabular-nums text-rose-700 dark:text-rose-400">
          <TrendingDown className="w-3 h-3" /> {valor}{sufixo} vs 7d ant.
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-0.5 text-[11px] font-mono tabular-nums text-slate-500 dark:text-[#848494]">
        <Minus className="w-3 h-3" /> estável
      </span>
    );
  };

  const rotuloAcao =
    resumo.acaoSugerida === 'revisao'
      ? 'Ir para revisões'
      : resumo.acaoSugerida === 'simulado'
        ? 'Abrir simulado'
        : 'Resolver questões';

  return (
    <section
      aria-label="Resumo semanal automático"
      className="rounded-xl border border-slate-200 dark:border-[#1b1b22] bg-white dark:bg-[#0b0b0f] overflow-hidden"
    >
      <div className="px-5 py-3.5 border-b border-slate-100 dark:border-[#1b1b22] flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="text-sm font-bold text-slate-900 dark:text-[#e6e6eb]">
            Resumo semanal automático
          </h3>
          <p className="text-[11px] text-slate-500 dark:text-[#848494]">
            Últimos 7 dias comparados com os 7 dias anteriores
          </p>
        </div>
        <button
          type="button"
          onClick={() => onIrParaAba(resumo.acaoSugerida)}
          className="px-3 py-1.5 rounded-lg border border-slate-300 dark:border-[#242430] bg-slate-50 dark:bg-[#12121a] hover:bg-slate-100 dark:hover:bg-[#1a1a24] text-xs font-semibold text-slate-800 dark:text-[#e6e6eb] inline-flex items-center gap-1.5 cursor-pointer"
        >
          <span>{rotuloAcao}</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-slate-100 dark:divide-[#1b1b22]">
        <div className="p-4">
          <div className="text-[11px] font-medium text-slate-500 dark:text-[#9898a6]">Questões (7d)</div>
          <div className="mt-1 text-2xl font-bold font-mono tabular-nums text-slate-900 dark:text-[#e6e6eb]">
            {resumo.questoesSemana}
          </div>
          <div className="mt-1">{renderDelta(resumo.deltaQuestoes)}</div>
        </div>

        <div className="p-4">
          <div className="text-[11px] font-medium text-slate-500 dark:text-[#9898a6]">Taxa de acerto</div>
          <div className="mt-1 text-2xl font-bold font-mono tabular-nums text-slate-900 dark:text-[#e6e6eb]">
            {resumo.questoesSemana > 0 ? `${resumo.taxaAcertoSemana}%` : '—'}
          </div>
          <div className="mt-1">{renderDelta(resumo.deltaTaxaAcerto, ' pp')}</div>
        </div>

        <div className="p-4">
          <div className="text-[11px] font-medium text-slate-500 dark:text-[#9898a6]">Tempo médio</div>
          <div className="mt-1 text-2xl font-bold font-mono tabular-nums text-slate-900 dark:text-[#e6e6eb]">
            {resumo.tempoMedioSegundos > 0 ? `${resumo.tempoMedioSegundos}s` : '—'}
          </div>
          <div className="mt-1 text-[11px] text-slate-500 dark:text-[#848494]">por questão</div>
        </div>

        <div className="p-4">
          <div className="text-[11px] font-medium text-slate-500 dark:text-[#9898a6]">Revisões SM-2</div>
          <div className="mt-1 text-2xl font-bold font-mono tabular-nums text-slate-900 dark:text-[#e6e6eb]">
            {resumo.revisoesFeitasSemana}
          </div>
          <div className="mt-1 text-[11px] font-mono tabular-nums text-slate-500 dark:text-[#848494]">
            {resumo.revisoesPendentes} pendente(s) hoje
          </div>
        </div>
      </div>

      <div className="px-5 py-3 border-t border-slate-100 dark:border-[#1b1b22] bg-slate-50/60 dark:bg-[#0e0e14] text-xs text-slate-600 dark:text-[#b4b4c0]">
        <strong className="text-slate-900 dark:text-[#e6e6eb]">Foco sugerido: </strong>
        {resumo.focoSugerido}
      </div>
    </section>
  );
};
