import React, { useEffect, useState } from 'react';
import {
  X,
  User as UserIcon,
  Shield,
  LogOut,
  Cloud,
  CalendarClock,
  Crown,
  Users,
  CreditCard,
  AlertCircle,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { obterRotuloPlano, obterRotuloStatusAssinatura } from '../utils/subscription';

interface AccountModalProps {
  aberto: boolean;
  aoFechar: () => void;
  aoAbrirAdmin?: () => void;
  statusSync?: 'idle' | 'syncing' | 'synced' | 'error';
  ultimaSyncIso?: string | null;
}

export const AccountModal: React.FC<AccountModalProps> = ({
  aberto,
  aoFechar,
  aoAbrirAdmin,
  statusSync = 'idle',
  ultimaSyncIso,
}) => {
  const { user, perfil, assinatura, statusAcesso, isAdmin, sair, obterIdToken } = useAuth();
  const [abrindoPortal, setAbrindoPortal] = useState(false);
  const [erroPortal, setErroPortal] = useState<string | null>(null);

  const handleAbrirPortal = async () => {
    setAbrindoPortal(true);
    setErroPortal(null);
    try {
      const token = await obterIdToken();
      if (!token) {
        setErroPortal('Faça login novamente para acessar o portal de faturas.');
        return;
      }
      const resp = await fetch('/api/billing/portal', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
      });
      const data = (await resp.json()) as { url?: string; error?: string };
      if (!resp.ok || !data.url || !data.url.startsWith('https://')) {
        setErroPortal(data.error || 'Não foi possível abrir o portal da Stripe agora.');
        return;
      }
      window.location.assign(data.url);
    } catch {
      setErroPortal('Erro de conexão ao abrir o portal de assinatura.');
    } finally {
      setAbrindoPortal(false);
    }
  };

  useEffect(() => {
    if (!aberto) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') aoFechar();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [aberto, aoFechar]);

  if (!aberto || !user) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="account-modal-title"
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) aoFechar();
      }}
    >
      <div className="w-full max-w-md bg-white dark:bg-[#121218] border border-slate-200 dark:border-[#23232c] rounded-2xl shadow-2xl overflow-hidden animate-modal-enter">
        <div className="px-6 py-4 border-b border-slate-100 dark:border-[#1b1b22] flex items-center justify-between">
          <h2
            id="account-modal-title"
            className="text-base font-bold text-slate-900 dark:text-[#e6e6eb]"
          >
            Minha Conta
          </h2>
          <button
            type="button"
            onClick={aoFechar}
            aria-label="Fechar janela da conta"
            className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 dark:hover:bg-[#1a1a22] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 space-y-5">
          {/* Perfil */}
          <div className="flex items-center gap-3">
            {user.photoURL ? (
              <img
                src={user.photoURL}
                alt={perfil?.displayName || 'Foto do perfil'}
                className="w-11 h-11 rounded-full object-cover border border-slate-200 dark:border-[#2a2a35]"
              />
            ) : (
              <div className="w-11 h-11 rounded-full bg-orange-50 dark:bg-orange-950/40 border border-orange-200 dark:border-orange-900/50 text-orange-600 dark:text-[#f97316] flex items-center justify-center">
                <UserIcon className="w-5 h-5" />
              </div>
            )}
            <div className="min-w-0 flex-1">
              <div className="text-sm font-bold text-slate-900 dark:text-[#e6e6eb] truncate">
                {perfil?.displayName || user.displayName || 'Candidato'}
              </div>
              <div className="text-xs text-slate-500 dark:text-[#9898a6] truncate">
                {user.email}
              </div>
            </div>
            {isAdmin && (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-amber-100 dark:bg-amber-950/50 text-amber-800 dark:text-[#facc15] text-[10px] font-bold">
                <Crown className="w-3 h-3" /> Admin
              </span>
            )}
          </div>

          {/* Status da assinatura */}
          <div className="rounded-xl bg-slate-50 dark:bg-[#0b0b0f] border border-slate-200 dark:border-[#1b1b22] p-4 space-y-2.5 text-xs">
            <div className="flex items-center justify-between">
              <span className="text-slate-500 dark:text-[#9898a6] inline-flex items-center gap-1.5">
                <Shield className="w-3.5 h-3.5" /> Plano atual
              </span>
              <span className="font-bold text-slate-900 dark:text-[#e6e6eb]">
                {isAdmin
                  ? 'Acesso Administrador'
                  : obterRotuloPlano(assinatura?.planId, assinatura)}
              </span>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-slate-500 dark:text-[#9898a6]">Status</span>
              <span
                className={`font-bold ${
                  statusAcesso.temAcesso
                    ? 'text-emerald-700 dark:text-emerald-400'
                    : 'text-rose-700 dark:text-rose-400'
                }`}
              >
                {isAdmin
                  ? 'Liberado'
                  : obterRotuloStatusAssinatura(assinatura?.status, assinatura)}
              </span>
            </div>

            {!isAdmin && statusAcesso.isPermanente && (
              <div className="flex items-center justify-between">
                <span className="text-slate-500 dark:text-[#9898a6] inline-flex items-center gap-1.5">
                  <CalendarClock className="w-3.5 h-3.5" />
                  Validade
                </span>
                <span className="font-semibold text-emerald-700 dark:text-emerald-400">
                  Sem vencimento · Sem cobrança
                </span>
              </div>
            )}

            {!isAdmin && !statusAcesso.isPermanente && statusAcesso.expiraEmIso && (
              <div className="flex items-center justify-between">
                <span className="text-slate-500 dark:text-[#9898a6] inline-flex items-center gap-1.5">
                  <CalendarClock className="w-3.5 h-3.5" />
                  {statusAcesso.estado === 'trialing' ? 'Teste até' : 'Válido até'}
                </span>
                <span className="font-mono tabular-nums font-semibold text-slate-900 dark:text-[#facc15]">
                  {new Date(statusAcesso.expiraEmIso).toLocaleDateString('pt-BR')} (
                  {statusAcesso.diasRestantesAcesso}d)
                </span>
              </div>
            )}

            <div className="flex items-center justify-between pt-2 border-t border-slate-200 dark:border-[#1b1b22]">
              <span className="text-slate-500 dark:text-[#9898a6] inline-flex items-center gap-1.5">
                <Cloud className="w-3.5 h-3.5" /> Sincronização
              </span>
              <span className="font-medium text-slate-700 dark:text-[#cfcfd8] tabular-nums">
                {statusSync === 'syncing'
                  ? 'Salvando...'
                  : statusSync === 'synced' && ultimaSyncIso
                  ? `Salvo às ${new Date(ultimaSyncIso).toLocaleTimeString('pt-BR', {
                      hour: '2-digit',
                      minute: '2-digit',
                    })}`
                  : statusSync === 'error'
                  ? 'Offline (local ativo)'
                  : 'Backup local ativo'}
              </span>
            </div>
          </div>

          {/* Ações */}
          <div className="space-y-2">
            {erroPortal && (
              <div
                role="alert"
                className="rounded-xl border border-amber-200 dark:border-amber-900/60 bg-amber-50 dark:bg-amber-950/30 px-3 py-2 text-xs text-amber-900 dark:text-[#fde68a] flex items-start gap-2"
              >
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-amber-600 dark:text-[#facc15]" />
                <span>{erroPortal}</span>
              </div>
            )}

            {!isAdmin &&
              !statusAcesso.isPermanente &&
              (assinatura?.status === 'active' || assinatura?.gatewayProvider === 'stripe') && (
              <button
                type="button"
                disabled={abrindoPortal}
                onClick={handleAbrirPortal}
                className="w-full py-2.5 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-orange-600 dark:hover:bg-orange-500 text-white text-xs font-bold inline-flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
              >
                <CreditCard className="w-4 h-4" />
                <span>{abrindoPortal ? 'Abrindo portal...' : 'Gerenciar assinatura e faturas'}</span>
              </button>
            )}

            {isAdmin && aoAbrirAdmin && (
              <button
                type="button"
                onClick={() => {
                  aoFechar();
                  aoAbrirAdmin();
                }}
                className="w-full py-2.5 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-orange-600 dark:hover:bg-orange-500 text-white text-xs font-bold inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <Users className="w-4 h-4" />
                <span>Abrir Área do Admin</span>
              </button>
            )}

            <button
              type="button"
              onClick={async () => {
                aoFechar();
                await sair();
              }}
              className="w-full py-2.5 px-4 rounded-xl border border-rose-200 dark:border-rose-900/50 bg-white dark:bg-[#0b0b0f] hover:bg-rose-50 dark:hover:bg-rose-950/30 text-rose-700 dark:text-rose-300 text-xs font-bold inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              <span>Sair da conta</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
