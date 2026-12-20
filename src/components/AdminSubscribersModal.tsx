import React, { useEffect, useState, useCallback, useMemo } from 'react';
import {
  X,
  Search,
  RefreshCw,
  CheckCircle2,
  Ban,
  CalendarPlus,
  AlertCircle,
  Users,
} from 'lucide-react';
import {
  collection,
  getDocs,
  updateDoc,
  doc,
  serverTimestamp,
  Timestamp,
} from 'firebase/firestore';
import { db, OperationType, handleFirestoreError } from '../firebase';
import { useAuth } from '../context/AuthContext';
import {
  obterRotuloPlano,
  obterRotuloStatusAssinatura,
  normalizarData,
  type AssinaturaRegistro,
} from '../utils/subscription';
import { MAPA_PLANOS, type PlanoAssinaturaId } from '../config/planos';

interface AdminSubscribersModalProps {
  aberto: boolean;
  aoFechar: () => void;
}

export const AdminSubscribersModal: React.FC<AdminSubscribersModalProps> = ({
  aberto,
  aoFechar,
}) => {
  const { isAdmin } = useAuth();
  const [lista, setLista] = useState<AssinaturaRegistro[]>([]);
  const [carregando, setCarregando] = useState(false);
  const [busca, setBusca] = useState('');
  const [erro, setErro] = useState<string | null>(null);
  const [sucesso, setSucesso] = useState<string | null>(null);
  const [processandoUid, setProcessandoUid] = useState<string | null>(null);

  const carregarAssinantes = useCallback(async () => {
    if (!isAdmin) return;
    setCarregando(true);
    setErro(null);
    try {
      const snap = await getDocs(collection(db, 'subscriptions'));
      const itens: AssinaturaRegistro[] = [];
      snap.forEach((d) => {
        itens.push(d.data() as AssinaturaRegistro);
      });
      itens.sort((a, b) => (a.email || '').localeCompare(b.email || ''));
      setLista(itens);
    } catch (err) {
      try {
        handleFirestoreError(err, OperationType.LIST, 'subscriptions');
      } catch {
        setErro('Não foi possível carregar os assinantes agora. Confira suas permissões.');
      }
    } finally {
      setCarregando(false);
    }
  }, [isAdmin]);

  useEffect(() => {
    if (aberto && isAdmin) {
      void carregarAssinantes();
    }
  }, [aberto, isAdmin, carregarAssinantes]);

  useEffect(() => {
    if (!aberto) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') aoFechar();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [aberto, aoFechar]);

  const filtrados = useMemo(() => {
    const termo = busca.trim().toLowerCase();
    if (!termo) return lista;
    return lista.filter(
      (item) =>
        (item.email || '').toLowerCase().includes(termo) ||
        (item.status || '').toLowerCase().includes(termo) ||
        (item.planId || '').toLowerCase().includes(termo)
    );
  }, [lista, busca]);

  if (!aberto || !isAdmin) return null;

  const ativarPlano = async (sub: AssinaturaRegistro, planId: PlanoAssinaturaId) => {
    setProcessandoUid(sub.uid);
    setErro(null);
    setSucesso(null);
    try {
      const cfg = MAPA_PLANOS[planId];
      const ate = new Date(Date.now() + cfg.duracaoDias * 24 * 60 * 60 * 1000);
      await updateDoc(doc(db, 'subscriptions', sub.uid), {
        status: 'active',
        planId,
        gatewayProvider: 'manual_admin',
        accessUntil: Timestamp.fromDate(ate),
        lastPaymentAt: serverTimestamp(),
        notes: `Liberado manualmente (${cfg.nome})`.slice(0, 300),
        updatedAt: serverTimestamp(),
      });
      setSucesso(`Plano ${cfg.nome} liberado para ${sub.email}.`);
      await carregarAssinantes();
    } catch (err) {
      console.error(err);
      setErro('Falha ao atualizar assinatura.');
    } finally {
      setProcessandoUid(null);
    }
  };

  const estenderDias = async (sub: AssinaturaRegistro, dias: number) => {
    setProcessandoUid(sub.uid);
    setErro(null);
    setSucesso(null);
    try {
      const atual = normalizarData(sub.accessUntil);
      const baseMs = atual && atual.getTime() > Date.now() ? atual.getTime() : Date.now();
      const novoAte = Timestamp.fromDate(new Date(baseMs + dias * 24 * 60 * 60 * 1000));
      await updateDoc(doc(db, 'subscriptions', sub.uid), {
        status: sub.status === 'active' ? 'active' : 'trialing',
        accessUntil: novoAte,
        trialEndsAt: sub.planId === 'trial' ? novoAte : sub.trialEndsAt,
        notes: `Estendido +${dias} dias pelo admin`.slice(0, 300),
        updatedAt: serverTimestamp(),
      });
      setSucesso(`Prazo estendido em +${dias} dias para ${sub.email}.`);
      await carregarAssinantes();
    } catch (err) {
      console.error(err);
      setErro('Falha ao estender prazo.');
    } finally {
      setProcessandoUid(null);
    }
  };

  const bloquearAcesso = async (sub: AssinaturaRegistro) => {
    setProcessandoUid(sub.uid);
    setErro(null);
    setSucesso(null);
    try {
      await updateDoc(doc(db, 'subscriptions', sub.uid), {
        status: 'expired',
        accessUntil: Timestamp.fromDate(new Date(Date.now() - 1000)),
        notes: 'Acesso bloqueado manualmente pelo admin',
        updatedAt: serverTimestamp(),
      });
      setSucesso(`Acesso bloqueado para ${sub.email}.`);
      await carregarAssinantes();
    } catch (err) {
      console.error(err);
      setErro('Falha ao bloquear assinante.');
    } finally {
      setProcessandoUid(null);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="admin-subs-title"
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) aoFechar();
      }}
    >
      <div className="w-full max-w-4xl max-h-[88vh] bg-white dark:bg-[#121218] border border-slate-200 dark:border-[#23232c] rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-modal-enter">
        <div className="px-6 py-4 border-b border-slate-100 dark:border-[#1b1b22] flex items-center justify-between gap-3">
          <div>
            <h2
              id="admin-subs-title"
              className="text-base font-bold text-slate-900 dark:text-[#e6e6eb] flex items-center gap-2"
            >
              <Users className="w-4 h-4 text-orange-600 dark:text-[#f97316]" />
              Gestão de Assinantes
            </h2>
            <p className="text-xs text-slate-500 dark:text-[#9898a6]">
              Libere planos após pagamento Pix, estenda testes ou bloqueie inadimplentes.
            </p>
          </div>
          <button
            type="button"
            onClick={aoFechar}
            aria-label="Fechar painel admin"
            className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 dark:hover:bg-[#1a1a22] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 space-y-4 flex-1 overflow-y-auto">
          <div className="flex flex-col sm:flex-row gap-2">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={busca}
                onChange={(e) => setBusca(e.target.value)}
                placeholder="Buscar por e-mail, plano ou status..."
                className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-300 dark:border-[#23232c] bg-white dark:bg-[#0b0b0f] text-xs text-slate-900 dark:text-[#e6e6eb]"
              />
            </div>
            <button
              type="button"
              onClick={carregarAssinantes}
              disabled={carregando}
              className="px-3.5 py-2 rounded-xl border border-slate-300 dark:border-[#23232c] bg-slate-100 dark:bg-[#101016] text-xs font-semibold text-slate-700 dark:text-[#e6e6eb] inline-flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${carregando ? 'animate-spin' : ''}`} />
              <span>Atualizar</span>
            </button>
          </div>

          {erro && (
            <div className="rounded-xl border border-rose-200 dark:border-rose-900/60 bg-rose-50 dark:bg-rose-950/30 p-3 text-xs text-rose-800 dark:text-rose-200 flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{erro}</span>
            </div>
          )}

          {sucesso && (
            <div className="rounded-xl border border-emerald-200 dark:border-emerald-900/60 bg-emerald-50 dark:bg-emerald-950/30 p-3 text-xs text-emerald-800 dark:text-emerald-200 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>{sucesso}</span>
            </div>
          )}

          {filtrados.length === 0 ? (
            <div className="py-10 text-center text-xs text-slate-500 dark:text-[#9898a6]">
              {carregando ? 'Carregando assinantes...' : 'Nenhum assinante encontrado.'}
            </div>
          ) : (
            <div className="space-y-2.5">
              {filtrados.map((sub) => {
                const ate = normalizarData(sub.accessUntil);
                const ocupado = processandoUid === sub.uid;
                return (
                  <div
                    key={sub.uid}
                    className="rounded-xl border border-slate-200 dark:border-[#1f1f27] bg-slate-50 dark:bg-[#0b0b0f] p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-3 text-xs"
                  >
                    <div className="min-w-0 space-y-0.5">
                      <div className="font-bold text-slate-900 dark:text-[#e6e6eb] truncate">
                        {sub.email}
                      </div>
                      <div className="text-slate-500 dark:text-[#9898a6] tabular-nums">
                        {obterRotuloStatusAssinatura(sub.status)} · {obterRotuloPlano(sub.planId)}
                        {ate ? ` · até ${ate.toLocaleDateString('pt-BR')}` : ''}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        disabled={ocupado}
                        onClick={() => ativarPlano(sub, 'mensal')}
                        className="px-2.5 py-1.5 rounded-lg bg-emerald-700 hover:bg-emerald-600 text-white font-semibold cursor-pointer disabled:opacity-50"
                      >
                        Mensal
                      </button>
                      <button
                        type="button"
                        disabled={ocupado}
                        onClick={() => ativarPlano(sub, 'trimestral')}
                        className="px-2.5 py-1.5 rounded-lg bg-emerald-700 hover:bg-emerald-600 text-white font-semibold cursor-pointer disabled:opacity-50"
                      >
                        Trimestral
                      </button>
                      <button
                        type="button"
                        disabled={ocupado}
                        onClick={() => ativarPlano(sub, 'anual')}
                        className="px-2.5 py-1.5 rounded-lg bg-orange-600 hover:bg-orange-500 text-white font-semibold cursor-pointer disabled:opacity-50"
                      >
                        Anual
                      </button>
                      <button
                        type="button"
                        disabled={ocupado}
                        onClick={() => estenderDias(sub, 7)}
                        className="px-2.5 py-1.5 rounded-lg border border-slate-300 dark:border-[#2a2a35] bg-white dark:bg-[#101016] text-slate-700 dark:text-[#cfcfd8] font-semibold inline-flex items-center gap-1 cursor-pointer disabled:opacity-50"
                      >
                        <CalendarPlus className="w-3 h-3" /> +7d
                      </button>
                      <button
                        type="button"
                        disabled={ocupado}
                        onClick={() => bloquearAcesso(sub)}
                        className="px-2.5 py-1.5 rounded-lg border border-rose-200 dark:border-rose-900/50 text-rose-700 dark:text-rose-300 font-semibold inline-flex items-center gap-1 cursor-pointer disabled:opacity-50"
                      >
                        <Ban className="w-3 h-3" /> Bloquear
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
