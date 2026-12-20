import React, { useState } from 'react';
import { GitBranch, Zap, AlertTriangle, CheckCircle2, ChevronRight } from 'lucide-react';
import type { CentralEsquemasModulo } from '../data/esquemasMnemonicos';

interface Props {
  dados: CentralEsquemasModulo;
}

export const EsquemasMnemonicosPanel: React.FC<Props> = ({ dados }) => {
  const [aba, setAba] = useState<'esquemas' | 'mnemonicos'>('esquemas');

  return (
    <section
      id="esquemas-visuais"
      className="max-w-3xl rounded-xl border border-orange-200 dark:border-orange-500/35 bg-orange-50/40 dark:bg-[#0e0e11] overflow-hidden scroll-mt-24"
    >
      {/* Header */}
      <div className="px-4 py-3 border-b border-orange-200/80 dark:border-[#242429] flex flex-wrap items-center justify-between gap-2 bg-white/70 dark:bg-[#141418]">
        <div className="space-y-0.5">
          <div className="text-[10px] font-bold uppercase tracking-wider text-orange-700 dark:text-orange-400">
            {dados.categoria}
          </div>
          <h3 className="text-sm font-bold text-slate-900 dark:text-zinc-50 flex items-center gap-1.5">
            <GitBranch className="w-4 h-4 text-orange-600 dark:text-yellow-400" />
            <span>Esquemas Esquematizados & Mnemônicos Avançados</span>
          </h3>
        </div>

        <div className="inline-flex rounded-lg border border-slate-200 dark:border-[#2e2e35] bg-slate-100/80 dark:bg-[#0a0a0d] p-0.5 text-[11px] font-semibold">
          <button
            type="button"
            onClick={() => setAba('esquemas')}
            className={`px-2.5 py-1 rounded-md transition-colors cursor-pointer inline-flex items-center gap-1 ${
              aba === 'esquemas'
                ? 'bg-orange-600 text-white dark:bg-orange-500 dark:text-zinc-950 font-bold'
                : 'text-slate-600 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-zinc-100'
            }`}
          >
            <GitBranch className="w-3 h-3" />
            <span>Esquemas ({dados.esquemas.length})</span>
          </button>
          <button
            type="button"
            onClick={() => setAba('mnemonicos')}
            className={`px-2.5 py-1 rounded-md transition-colors cursor-pointer inline-flex items-center gap-1 ${
              aba === 'mnemonicos'
                ? 'bg-amber-500 text-zinc-950 dark:bg-yellow-400 dark:text-zinc-950 font-bold'
                : 'text-slate-600 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-zinc-100'
            }`}
          >
            <Zap className="w-3 h-3" />
            <span>Mnemônicos ({dados.mnemonicosAvancados.length})</span>
          </button>
        </div>
      </div>

      {/* Body */}
      <div className="p-4 space-y-4">
        {aba === 'esquemas' ? (
          dados.esquemas.map((esq) => (
            <div
              key={esq.id}
              className="rounded-xl border border-slate-200 dark:border-[#26262c] bg-white dark:bg-[#141418] p-4 space-y-3"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h4 className="text-xs font-bold text-slate-900 dark:text-zinc-50">
                    {esq.titulo}
                  </h4>
                  <span className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded bg-orange-100 text-orange-800 dark:bg-orange-500/15 dark:text-orange-300 border border-orange-200 dark:border-orange-500/30">
                    {esq.tipo.replace('-', ' ')}
                  </span>
                </div>
                <p className="text-[11px] text-slate-500 dark:text-zinc-400 mt-0.5">
                  {esq.subtitulo}
                </p>
              </div>

              <div
                className={
                  esq.tipo === 'fluxograma'
                    ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2'
                    : esq.tipo === 'hierarquia'
                    ? 'space-y-2'
                    : 'grid grid-cols-1 sm:grid-cols-2 gap-2.5'
                }
              >
                {esq.etapas.map((etapa, idx) => (
                  <div
                    key={idx}
                    className={`relative rounded-lg border p-3 text-xs space-y-1 transition-colors ${
                      etapa.destaque
                        ? 'border-orange-400 bg-orange-50/70 dark:border-orange-500/60 dark:bg-orange-500/10'
                        : 'border-slate-200 bg-slate-50/70 dark:border-[#2a2a31] dark:bg-[#0c0c10]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-1.5">
                      <span
                        className={`text-[10px] font-mono font-bold px-1.5 py-0.5 rounded ${
                          etapa.destaque
                            ? 'bg-orange-600 text-white dark:bg-yellow-400 dark:text-zinc-950'
                            : 'bg-slate-200 text-slate-800 dark:bg-[#232329] dark:text-orange-300'
                        }`}
                      >
                        {etapa.badge}
                      </span>
                      {esq.tipo === 'fluxograma' && idx < esq.etapas.length - 1 && (
                        <ChevronRight
                          className="w-3.5 h-3.5 text-orange-500 dark:text-yellow-400 hidden lg:block"
                          aria-hidden="true"
                        />
                      )}
                    </div>
                    <div className="font-bold text-slate-900 dark:text-zinc-100 leading-snug">
                      {etapa.titulo}
                    </div>
                    <p className="text-[11px] text-slate-600 dark:text-zinc-300 leading-relaxed">
                      {etapa.detalhe}
                    </p>
                  </div>
                ))}
              </div>

              <div className="flex items-start gap-2 rounded-lg bg-amber-50/90 dark:bg-yellow-500/10 border border-amber-200 dark:border-yellow-500/30 px-3 py-2 text-[11px] text-amber-950 dark:text-yellow-200">
                <CheckCircle2 className="w-3.5 h-3.5 shrink-0 mt-0.5 text-amber-600 dark:text-yellow-400" />
                <span>
                  <strong className="font-bold">Regra de ouro:</strong> {esq.regraDeOuro}
                </span>
              </div>
            </div>
          ))
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {dados.mnemonicosAvancados.map((mnem, i) => (
              <div
                key={i}
                className="rounded-xl border border-slate-200 dark:border-[#2a2a31] bg-white dark:bg-[#141418] p-4 space-y-2.5 text-xs flex flex-col justify-between"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono font-extrabold text-sm tracking-tight px-2 py-0.5 rounded bg-orange-600 text-white dark:bg-gradient-to-r dark:from-orange-500 dark:to-yellow-400 dark:text-zinc-950">
                      {mnem.sigla}
                    </span>
                    <span className="text-[10px] font-medium text-slate-500 dark:text-zinc-400">
                      {mnem.gatilhoProva}
                    </span>
                  </div>
                  <div className="font-bold text-slate-900 dark:text-zinc-50 leading-snug">
                    {mnem.titulo}
                  </div>
                  <p className="text-slate-700 dark:text-zinc-300 leading-relaxed">
                    {mnem.expansao}
                  </p>
                </div>

                <div className="flex items-start gap-1.5 rounded-lg bg-rose-50/70 dark:bg-orange-950/35 border border-rose-200/80 dark:border-orange-500/35 p-2.5 text-[11px] text-rose-900 dark:text-orange-200">
                  <AlertTriangle className="w-3.5 h-3.5 shrink-0 mt-0.5 text-rose-600 dark:text-yellow-400" />
                  <span>
                    <strong>Alerta de banca:</strong> {mnem.alertaBanca}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
