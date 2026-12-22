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
      return <span className="text-xs text-slate-400 dark:text-[#9898a6]">sem semana anterior para comparar</span>;
    }
    if (valor > 0) {
      return (
        <span className="inline-flex items-center gap-0.5 text-xs tabular-nums text-emerald-700 dark:text-emerald-400">
          <TrendingUp className="w-3 h-3" /> {valor}{sufixo} a mais que na semana anterior
        </span>
      );
    }
    if (valor < 0) {
      return (
        <span className="inline-flex items-center gap-0.5 text-xs tabular-nums text-rose-700 dark:text-rose-400">
          <TrendingDown className="w-3 h-3" /> {-valor}{sufixo} a menos que na semana anterior
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-0.5 text-xs tabular-nums text-slate-500 dark:text-[#9898a6]">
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
      aria-label="Resumo da semana"
      className="rounded-xl border border-slate-200 dark:border-[#1b1b22] bg-white dark:bg-[#0b0b0f] overflow-hidden"
    >
      <div className="px-5 py-3.5 border-b border-slate-100 dark:border-[#1b1b22] flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="text-sm font-bold text-slate-900 dark:text-[#e6e6eb]">
            Resumo da semana
          </h3>
          <p className="text-xs text-slate-500 dark:text-[#9898a6]">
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
          <div className="text-xs font-medium text-slate-500 dark:text-[#9898a6]">Questões</div>
          <div className="mt-1 text-2xl font-bold tabular-nums text-slate-900 dark:text-[#e6e6eb]">
            {resumo.questoesSemana}
          </div>
          <div className="mt-1">{renderDelta(resumo.deltaQuestoes)}</div>
        </div>

        <div className="p-4">
          <div className="text-xs font-medium text-slate-500 dark:text-[#9898a6]">Taxa de acerto</div>
          <div className="mt-1 text-2xl font-bold tabular-nums text-slate-900 dark:text-[#e6e6eb]">
            {resumo.questoesSemana > 0 ? `${resumo.taxaAcertoSemana}%` : '—'}
          </div>
          <div className="mt-1">{renderDelta(resumo.deltaTaxaAcerto, ' pontos')}</div>
        </div>

        <div className="p-4">
          <div className="text-xs font-medium text-slate-500 dark:text-[#9898a6]">Tempo médio</div>
          <div className="mt-1 text-2xl font-bold tabular-nums text-slate-900 dark:text-[#e6e6eb]">
            {resumo.tempoMedioSegundos > 0 ? `${resumo.tempoMedioSegundos}s` : '—'}
          </div>
          <div className="mt-1 text-xs text-slate-500 dark:text-[#9898a6]">por questão</div>
        </div>

        <div className="p-4">
          <div className="text-xs font-medium text-slate-500 dark:text-[#9898a6]">Revisões</div>
          <div className="mt-1 text-2xl font-bold tabular-nums text-slate-900 dark:text-[#e6e6eb]">
            {resumo.revisoesFeitasSemana}
          </div>
          <div className="mt-1 text-xs tabular-nums text-slate-500 dark:text-[#9898a6]">
            {resumo.revisoesPendentes === 1 ? '1 pendente' : `${resumo.revisoesPendentes} pendentes`} hoje
          </div>
        </div>
      </div>

      <div className="px-5 py-3 border-t border-slate-100 dark:border-[#1b1b22] bg-slate-50/60 dark:bg-[#0e0e14] text-xs text-slate-600 dark:text-[#b4b4c0]">
        <strong className="text-slate-900 dark:text-[#e6e6eb]">Próximo passo: </strong>
        {resumo.focoSugerido}
      </div>
    </section>
  );
};
