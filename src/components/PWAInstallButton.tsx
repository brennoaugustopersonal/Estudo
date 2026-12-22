import React, { useState } from 'react';
import { Download, Smartphone, X } from 'lucide-react';
import { acionadorDialogo, DialogoUI } from './DialogoUI';
import { usePWAInstall } from '../hooks/usePWAInstall';

interface PWAInstallButtonProps {
  compact?: boolean;
}

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({ compact = false }) => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [mostrarGuiaIOS, setMostrarGuiaIOS] = useState(false);

  if (isInstalled) return null;

  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={install}
        title="Instalar MetaConcursos"
        className={`inline-flex items-center justify-center gap-1.5 rounded-lg font-semibold text-white bg-orange-600 hover:bg-orange-700 transition-colors cursor-pointer whitespace-nowrap ${
          compact ? 'px-2.5 py-1.5 text-xs' : 'w-full px-3 py-2 text-xs'
        }`}
      >
        <Download className="w-3.5 h-3.5 shrink-0" />
        <span className={compact ? 'sr-only' : undefined}>Instalar App</span>
      </button>
    );
  }

  if (isIOS) {
    return (
      <>
        <button
          type="button"
          title="Instalar no iPhone"
          {...acionadorDialogo(() => setMostrarGuiaIOS(true))}
          className={`inline-flex items-center justify-center gap-1.5 rounded-lg font-semibold border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer whitespace-nowrap ${
            compact ? 'px-2.5 py-1.5 text-xs' : 'w-full px-3 py-2 text-xs'
          }`}
        >
          <Smartphone className="w-3.5 h-3.5 shrink-0" />
          <span className={compact ? 'sr-only' : undefined}>Instalar no iPhone</span>
        </button>

        {mostrarGuiaIOS && (
          <DialogoUI tituloId="guia-ios-titulo" aoFechar={() => setMostrarGuiaIOS(false)}>
            <div className="w-full max-w-sm max-h-full overflow-y-auto overscroll-contain rounded-2xl bg-white dark:bg-[#0e0e11] border border-slate-200 dark:border-zinc-800 p-5 shadow-2xl space-y-3">
              <div className="flex items-start justify-between gap-2">
                <h3 id="guia-ios-titulo" className="text-base font-bold text-slate-900 dark:text-white">
                  Instalar no iPhone ou iPad
                </h3>
                <button
                  type="button"
                  onClick={() => setMostrarGuiaIOS(false)}
                  className="flex shrink-0 items-center justify-center text-slate-500 hover:text-slate-700 dark:hover:text-slate-200 p-1 cursor-pointer"
                  aria-label="Fechar instruções"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <ol className="text-xs text-slate-600 dark:text-slate-300 space-y-2 list-decimal list-inside leading-relaxed">
                <li>
                  Toque no botão <strong>Compartilhar</strong> na barra do Safari.
                </li>
                <li>
                  Role as opções e toque em <strong>Adicionar à Tela de Início</strong>.
                </li>
                <li>
                  Confirme em <strong>Adicionar</strong> para criar o atalho na tela de início.
                </li>
              </ol>
              <button
                type="button"
                onClick={() => setMostrarGuiaIOS(false)}
                className="w-full rounded-lg bg-slate-900 dark:bg-orange-600 text-white py-2 text-xs font-semibold hover:bg-slate-800 dark:hover:bg-orange-500 cursor-pointer"
              >
                Entendi
              </button>
            </div>
          </DialogoUI>
        )}
      </>
    );
  }

  return null;
};
