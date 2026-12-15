import React, { useEffect, useState } from 'react';
import { KeyRound, X, ShieldCheck } from 'lucide-react';
import { EVENTO_SOLICITAR_TOKEN_IA, responderSolicitacaoTokenIA, salvarTokenAcessoIA } from '../utils/aiClient';

export const TokenIAModal: React.FC = () => {
  const [aberto, setAberto] = useState(false);
  const [valor, setValor] = useState('');

  useEffect(() => {
    const aoSolicitar = () => {
      setValor('');
      setAberto(true);
    };
    window.addEventListener(EVENTO_SOLICITAR_TOKEN_IA, aoSolicitar);
    return () => window.removeEventListener(EVENTO_SOLICITAR_TOKEN_IA, aoSolicitar);
  }, []);

  if (!aberto) return null;

  const confirmar = () => {
    const limpo = valor.trim();
    if (!limpo) return;
    salvarTokenAcessoIA(limpo);
    setAberto(false);
    responderSolicitacaoTokenIA(limpo);
  };

  const cancelar = () => {
    setAberto(false);
    responderSolicitacaoTokenIA(null);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="token-ia-titulo"
      className="fixed inset-0 z-[90] flex items-end sm:items-center justify-center bg-slate-950/60 backdrop-blur-sm p-4"
      onClick={cancelar}
    >
      <div
        className="w-full max-w-md rounded-2xl bg-white shadow-2xl border border-slate-200 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-5 py-4 border-b border-slate-100">
          <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 border border-indigo-200 flex items-center justify-center shrink-0">
            <KeyRound size={18} />
          </div>
          <div className="flex-1 min-w-0">
            <h3 id="token-ia-titulo" className="font-bold text-slate-900 text-sm">
              Acesso ao Tutor IA
            </h3>
            <p className="text-[11px] text-slate-500 mt-0.5">
              Necessário apenas uma vez — fica salvo neste navegador.
            </p>
          </div>
          <button
            type="button"
            onClick={cancelar}
            aria-label="Fechar"
            className="p-2 rounded-lg text-slate-500 hover:text-slate-600 hover:bg-slate-100"
          >
            <X size={16} />
          </button>
        </div>

        <form
          className="px-5 py-4"
          onSubmit={(e) => {
            e.preventDefault();
            confirmar();
          }}
        >
          <label htmlFor="token-ia-input" className="block text-xs font-bold text-slate-700 mb-1.5">
            Token de acesso
          </label>
          <input
            id="token-ia-input"
            type="password"
            autoComplete="off"
            autoFocus
            value={valor}
            onChange={(e) => setValor(e.target.value)}
            placeholder="Cole aqui o token fornecido"
            className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
          />
          <p className="mt-2 flex items-start gap-1.5 text-[11px] text-slate-500 leading-relaxed">
            <ShieldCheck size={13} className="mt-0.5 shrink-0 text-emerald-600" />
            O token protege o servidor contra uso indevido das rotas de IA e nunca sai do seu navegador.
          </p>
          <div className="mt-4 flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={cancelar}
              className="px-4 py-2.5 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-100"
            >
              Agora não
            </button>
            <button
              type="submit"
              disabled={!valor.trim()}
              className="px-5 py-2.5 rounded-xl text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 disabled:opacity-40 disabled:cursor-not-allowed shadow-sm"
            >
              Ativar Tutor IA
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
