import React, { useEffect, useState } from 'react';
import { Award, CheckCircle2, ArrowRight, X } from 'lucide-react';
import type { Medalha, NivelUsuario, RegistroHistoricoXP } from '../types/gamification';
import { MedalIcon } from './MedalIcon';

export interface EventoXPToast {
  id: string;
  pontosXP: number;
  descricao: string;
  origem: RegistroHistoricoXP['origem'];
}

export interface EventoPromocaoNivel {
  nivelAnterior: NivelUsuario;
  nivelNovo: NivelUsuario;
}

const PARTICULAS_MEDALHA: Array<{ tx: string; ty: string; rot: string; cor: string; delay: string }> = [
  { tx: '-34px', ty: '-26px', rot: '20deg', cor: 'bg-amber-400', delay: '60ms' },
  { tx: '32px', ty: '-28px', rot: '45deg', cor: 'bg-orange-500', delay: '90ms' },
  { tx: '-40px', ty: '4px', rot: '12deg', cor: 'bg-yellow-300', delay: '110ms' },
  { tx: '38px', ty: '2px', rot: '65deg', cor: 'bg-amber-500', delay: '120ms' },
  { tx: '-24px', ty: '28px', rot: '30deg', cor: 'bg-orange-400', delay: '140ms' },
  { tx: '26px', ty: '26px', rot: '75deg', cor: 'bg-yellow-400', delay: '100ms' },
  { tx: '0px', ty: '-38px', rot: '45deg', cor: 'bg-emerald-400', delay: '80ms' },
  { tx: '2px', ty: '34px', rot: '15deg', cor: 'bg-amber-300', delay: '150ms' },
];

const ROTULO_ORIGEM_XP: Record<RegistroHistoricoXP['origem'], string> = {
  QUESTAO: 'Questão',
  LICAO: 'Aula',
  SIMULADO: 'Simulado',
  REVISAO: 'Revisão',
  SM2: 'Revisão',
  MEDALHA: 'Conquista',
  DISCURSIVA: 'Discursiva',
};

interface MedalUnlockToastProps {
  medalha: Medalha;
  totalNaFila: number;
  aoVerPainel: () => void;
  aoDispensar: () => void;
}

export const MedalUnlockToast: React.FC<MedalUnlockToastProps> = ({
  medalha,
  totalNaFila,
  aoVerPainel,
  aoDispensar,
}) => {
  const [pausado, setPausado] = useState(false);

  useEffect(() => {
    if (pausado) return;
    const timer = window.setTimeout(aoDispensar, 6500);
    return () => window.clearTimeout(timer);
  }, [medalha.id, pausado, aoDispensar]);

  return (
    <div
      key={medalha.id}
      role="status"
      aria-live="polite"
      onMouseEnter={() => setPausado(true)}
      onMouseLeave={() => setPausado(false)}
      className="group/toast fixed bottom-20 lg:bottom-6 right-4 lg:right-6 z-50 max-w-sm w-[calc(100%-2rem)] sm:w-full rounded-2xl bg-white dark:bg-[#111117] border border-amber-400/70 dark:border-amber-500/60 shadow-2xl shadow-amber-950/10 dark:shadow-black/60 medal-sheen-layer animate-medal-unlock"
    >
      <div className="p-4 flex items-start gap-3.5 relative">
        <div className="relative shrink-0 mt-0.5">
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center" aria-hidden="true">
            {PARTICULAS_MEDALHA.map((p, idx) => (
              <span
                key={idx}
                className={`absolute left-1/2 top-1/2 w-1.5 h-1.5 rounded-[1px] ${p.cor} animate-burst-particle`}
                style={
                  {
                    '--tx': p.tx,
                    '--ty': p.ty,
                    '--rot': p.rot,
                    animationDelay: p.delay,
                  } as React.CSSProperties
                }
              />
            ))}
          </div>
          <div className="relative w-11 h-11 rounded-xl bg-gradient-to-br from-amber-50 to-orange-100 dark:from-amber-950/80 dark:to-orange-950/60 border border-amber-300 dark:border-amber-500/70 flex items-center justify-center shadow-sm">
            <MedalIcon nomeIcone={medalha.icone} className="w-5 h-5" desbloqueada={true} />
          </div>
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 text-[11px] font-semibold text-emerald-700 dark:text-emerald-400">
            <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
            <span>Medalha desbloqueada</span>
            {totalNaFila > 1 && (
              <>
                <span aria-hidden="true" className="text-slate-300 dark:text-[#3f3f4e]">·</span>
                <span className="font-mono tabular-nums text-amber-700 dark:text-[#facc15]">
                  1 de {totalNaFila}
                </span>
              </>
            )}
          </div>
          <h4 className="font-bold text-slate-900 dark:text-[#f4f4f6] text-sm leading-snug mt-0.5 truncate">
            {medalha.titulo}
          </h4>
          <p className="text-xs text-slate-600 dark:text-[#a7a7b5] mt-0.5 tabular-nums">
            <span className="font-mono font-bold text-orange-700 dark:text-[#facc15]">
              +{medalha.xpRecompensa} XP
            </span>{' '}
            creditados à sua preparação.
          </p>
          <div className="mt-2.5 flex items-center gap-2">
            <button
              type="button"
              onClick={aoVerPainel}
              className="inline-flex items-center gap-1 px-3 py-1.5 text-[11px] font-bold text-white bg-slate-900 dark:bg-orange-600 rounded-lg hover:bg-slate-800 dark:hover:bg-orange-500 transition-colors btn-tactile cursor-pointer whitespace-nowrap"
            >
              Ver no Painel
              <ArrowRight className="w-3 h-3" />
            </button>
            <button
              type="button"
              onClick={aoDispensar}
              className="px-2.5 py-1.5 text-[11px] font-medium text-slate-500 dark:text-[#9898a6] hover:text-slate-900 dark:hover:text-[#e6e6eb] transition-colors cursor-pointer whitespace-nowrap"
            >
              {totalNaFila > 1 ? 'Próxima' : 'Dispensar'}
            </button>
          </div>
        </div>

        <button
          type="button"
          onClick={aoDispensar}
          className="text-slate-400 hover:text-slate-700 dark:hover:text-[#e6e6eb] p-1 rounded-md transition-colors cursor-pointer shrink-0"
          aria-label="Fechar notificação de medalha"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <div className="h-[3px] w-full bg-slate-100 dark:bg-[#1b1b24] overflow-hidden rounded-b-2xl" aria-hidden="true">
        <div
          key={`${medalha.id}-bar`}
          className="h-full w-full bg-gradient-to-r from-orange-600 via-amber-500 to-yellow-400 animate-toast-drain"
        />
      </div>
    </div>
  );
};

interface XPRewardStackProps {
  eventos: EventoXPToast[];
  aoDispensar: (id: string) => void;
}

export const XPRewardStack: React.FC<XPRewardStackProps> = ({ eventos, aoDispensar }) => {
  if (!eventos.length) return null;

  return (
    <div
      aria-live="polite"
      className="pointer-events-none fixed top-28 right-4 lg:right-6 z-40 flex flex-col items-end gap-1.5 max-w-[18rem]"
    >
      {eventos.slice(-3).map((ev) => (
        <button
          key={ev.id}
          type="button"
          onClick={() => aoDispensar(ev.id)}
          className="pointer-events-auto flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/95 dark:bg-[#121218]/95 border border-orange-200 dark:border-amber-500/40 shadow-lg shadow-slate-900/5 dark:shadow-black/50 backdrop-blur-xs text-xs animate-xp-float cursor-pointer"
          title="Clique para fechar"
        >
          <span className="font-mono font-bold tabular-nums text-orange-700 dark:text-[#facc15] whitespace-nowrap shrink-0">
            +{ev.pontosXP} XP
          </span>
          <span aria-hidden="true" className="text-slate-300 dark:text-[#343442]">·</span>
          <span className="text-slate-700 dark:text-[#e6e6eb] truncate max-w-[11rem]">
            {ROTULO_ORIGEM_XP[ev.origem]}
          </span>
        </button>
      ))}
    </div>
  );
};

interface LevelUpBannerProps {
  evento: EventoPromocaoNivel;
  aoVerPainel: () => void;
  aoFechar: () => void;
}

export const LevelUpBanner: React.FC<LevelUpBannerProps> = ({
  evento,
  aoVerPainel,
  aoFechar,
}) => {
  useEffect(() => {
    const timer = window.setTimeout(aoFechar, 7000);
    return () => window.clearTimeout(timer);
  }, [evento.nivelNovo.nivel, aoFechar]);

  return (
    <div
      key={evento.nivelNovo.nivel}
      role="status"
      aria-live="polite"
      className="fixed bottom-20 lg:bottom-6 left-4 lg:left-6 z-50 max-w-sm w-[calc(100%-2rem)] sm:w-full rounded-2xl bg-slate-950 dark:bg-[#101016] text-white border border-amber-400/60 shadow-2xl shadow-black/40 medal-sheen-layer animate-level-up"
    >
      <div className="p-4 flex items-center gap-3.5">
        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-orange-600 to-amber-400 text-slate-950 flex flex-col items-center justify-center font-extrabold shrink-0 shadow-md">
          <span className="text-[11px] leading-none font-bold opacity-80">Nv.</span>
          <span className="text-lg leading-tight tabular-nums font-mono">
            {evento.nivelNovo.nivel}
          </span>
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1.5 text-[11px] font-semibold text-amber-300">
            <Award className="w-3.5 h-3.5 shrink-0" />
            <span>Promoção de patente</span>
          </div>
          <p className="text-sm font-bold text-white truncate mt-0.5">
            {evento.nivelNovo.titulo}
          </p>
          <p className="text-[11px] text-slate-300 mt-0.5 tabular-nums">
            {evento.nivelAnterior.titulo} → {evento.nivelNovo.titulo}
          </p>
          <div className="mt-2 flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                aoVerPainel();
                aoFechar();
              }}
              className="px-2.5 py-1 rounded-lg bg-amber-400 hover:bg-amber-300 text-slate-950 text-[11px] font-bold transition-colors btn-tactile cursor-pointer whitespace-nowrap"
            >
              Ver patentes
            </button>
            <button
              type="button"
              onClick={aoFechar}
              className="px-2 py-1 text-[11px] text-slate-300 hover:text-white transition-colors cursor-pointer whitespace-nowrap"
            >
              Fechar
            </button>
          </div>
        </div>
        <button
          type="button"
          onClick={aoFechar}
          aria-label="Fechar aviso de promoção"
          className="text-slate-400 hover:text-white p-1 cursor-pointer self-start shrink-0"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
