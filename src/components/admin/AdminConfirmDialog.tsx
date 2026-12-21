import React, { useEffect } from 'react';
import { AlertTriangle, X } from 'lucide-react';

export interface ConfigConfirmacaoAdmin {
  titulo: string;
  descricao: string;
  rotuloConfirmar: string;
  tom?: 'perigo' | 'alerta' | 'padrao';
  onConfirmar: () => Promise<void> | void;
}

interface AdminConfirmDialogProps {
  config: ConfigConfirmacaoAdmin | null;
  processando: boolean;
  onCancelar: () => void;
}

export const AdminConfirmDialog: React.FC<AdminConfirmDialogProps> = ({
  config,
  processando,
  onCancelar,
}) => {
  useEffect(() => {
    if (!config) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !processando) {
        e.stopPropagation();
        onCancelar();
      }
    };
    window.addEventListener('keydown', onKey, true);
    return () => window.removeEventListener('keydown', onKey, true);
  }, [config, processando, onCancelar]);

  if (!config) return null;

  const classeBotao =
    config.tom === 'perigo'
      ? 'bg-rose-600 hover:bg-rose-500 text-white'
      : config.tom === 'alerta'
        ? 'bg-amber-500 hover:bg-amber-400 text-slate-950'
        : 'bg-orange-600 hover:bg-orange-500 text-white';

  return (
    <div
      role="alertdialog"
      aria-modal="true"
      aria-labelledby="admin-confirm-title"
      className="fixed inset-0 z-[70] bg-black/70 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget && !processando) onCancelar();
      }}
    >
      <div className="w-full max-w-md rounded-xl border border-slate-200 dark:border-[#23232c] bg-white dark:bg-[#101016] shadow-2xl animate-modal-enter overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-100 dark:border-[#1b1b22] flex items-center justify-between gap-3">
          <h3
            id="admin-confirm-title"
            className="text-sm font-bold text-slate-900 dark:text-[#e6e6eb] flex items-center gap-2"
          >
            <AlertTriangle
              className={`w-4 h-4 shrink-0 ${
                config.tom === 'perigo'
                  ? 'text-rose-600 dark:text-rose-400'
                  : 'text-amber-600 dark:text-amber-400'
              }`}
            />
            {config.titulo}
          </h3>
          <button
            type="button"
            disabled={processando}
            onClick={onCancelar}
            aria-label="Fechar confirmação"
            className="p-1 rounded-md text-slate-400 hover:bg-slate-100 dark:hover:bg-[#1a1a22] cursor-pointer disabled:opacity-40"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="px-5 py-4 text-xs leading-relaxed text-slate-600 dark:text-[#cfcfd8]">
          {config.descricao}
        </div>

        <div className="px-5 py-3 border-t border-slate-100 dark:border-[#1b1b22] bg-slate-50/70 dark:bg-[#0b0b0f] flex items-center justify-end gap-2">
          <button
            type="button"
            disabled={processando}
            onClick={onCancelar}
            className="px-3.5 py-2 rounded-lg border border-slate-300 dark:border-[#2a2a35] bg-white dark:bg-[#101016] hover:bg-slate-100 dark:hover:bg-[#1a1a22] text-xs font-medium text-slate-700 dark:text-[#cfcfd8] cursor-pointer disabled:opacity-40"
          >
            Cancelar
          </button>
          <button
            type="button"
            disabled={processando}
            onClick={() => {
              void config.onConfirmar();
            }}
            className={`px-3.5 py-2 rounded-lg text-xs font-semibold cursor-pointer disabled:opacity-50 ${classeBotao}`}
          >
            {processando ? 'Processando...' : config.rotuloConfirmar}
          </button>
        </div>
      </div>
    </div>
  );
};
