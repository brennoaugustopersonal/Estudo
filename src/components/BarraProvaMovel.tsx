import React from 'react';
import { Clock, LayoutGrid, Pause, Play } from 'lucide-react';

/** Tempo, progresso e atalho para o cartão de respostas, sempre à vista no celular e no tablet. */
export const BarraProvaMovel: React.FC<{
  segundosRestantes: number;
  respondidas: number;
  total: number;
  cartao: React.RefObject<HTMLElement | null>;
  emPausa?: boolean;
  onAlternarPausa?: () => void;
}> = ({ segundosRestantes, respondidas, total, cartao, emPausa = false, onAlternarPausa }) => {
  const tempo = `${String(Math.floor(segundosRestantes / 60)).padStart(2, '0')}:${String(segundosRestantes % 60).padStart(2, '0')}`;
  const cor =
    segundosRestantes < 300
      ? 'text-rose-700 dark:text-rose-400'
      : segundosRestantes < 600
        ? 'text-amber-800 dark:text-amber-400'
        : 'text-slate-900 dark:text-[#e6e6eb]';
  return (
    <div className="lg:hidden sticky top-[4.5rem] z-30 flex items-center justify-between gap-2 rounded-xl border border-slate-200 bg-white pl-3 pr-1.5 py-1 shadow-md dark:border-[#1b1b22] dark:bg-[#101016]">
      <div className="flex items-center gap-1">
        <span className={`inline-flex items-center gap-1.5 text-base font-bold tabular-nums ${cor}`}>
          <Clock className="w-4 h-4" aria-hidden="true" />
          <span className="sr-only">Tempo restante: </span>
          {tempo}
        </span>
        {onAlternarPausa && (
          <button
            type="button"
            onClick={onAlternarPausa}
            aria-label={emPausa ? 'Retomar cronômetro' : 'Pausar cronômetro'}
            className="w-11 h-11 grid place-items-center rounded-lg text-slate-600 hover:bg-slate-100 cursor-pointer dark:text-[#b4b4c2] dark:hover:bg-[#1b1b22]"
          >
            {emPausa ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
          </button>
        )}
        {emPausa && <span className="text-xs font-semibold text-amber-800 dark:text-amber-400">Pausado</span>}
      </div>
      <button
        type="button"
        onClick={() => cartao.current?.scrollIntoView({ block: 'start' })}
        className="min-h-11 px-3 inline-flex items-center gap-1.5 rounded-lg text-sm font-semibold text-slate-800 hover:bg-slate-100 cursor-pointer dark:text-[#dcdce4] dark:hover:bg-[#1b1b22]"
      >
        <LayoutGrid className="w-4 h-4" aria-hidden="true" />
        Cartão <span className="tabular-nums font-normal">{respondidas}/{total}</span>
      </button>
    </div>
  );
};
