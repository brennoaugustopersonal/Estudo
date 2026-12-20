import React, { useEffect, useState, useCallback, useMemo } from 'react';
import {
  X,
  Search,
  RefreshCw,
  CheckCircle2,
  Ban,
  CalendarPlus,
  AlertCircle,
  ShieldCheck,
  Infinity as InfinityIcon,
  Clock,
  CreditCard,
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
import { db, OperationType, handleFirestoreError, ehErroDePermissaoFirestore } from '../firebase';
import { useAuth } from '../context/AuthContext';
import {
  obterRotuloPlano,
  obterRotuloStatusAssinatura,
  normalizarData,
  ehAssinaturaPermanente,
  calcularStatusAcesso,
  DATA_ACESSO_PERMANENTE,
  type AssinaturaRegistro,
} from '../utils/subscription';
import { MAPA_PLANOS, type PlanoAssinaturaId } from '../config/planos';

type FiltroAdmin = 'todos' | 'trial' | 'permanente' | 'ativo' | 'bloqueado';

interface BillingStatusAdmin {
  configured: boolean;
  webhookConfigured: boolean;
  firestoreSyncConfigured?: boolean;
}

interface AdminSubscribersModalProps {
  aberto: boolean;
  aoFechar: () => void;
}

export const AdminSubscribersModal: React.FC<AdminSubscribersModalProps> = ({
  aberto,
  aoFechar,
}) => {
  const { isAdmin, obterIdToken } = useAuth();
  const [lista, setLista] = useState<AssinaturaRegistro[]>([]);
  const [carregando, setCarregando] = useState(false);
  const [busca, setBusca] = useState('');
  const [filtro, setFiltro] = useState<FiltroAdmin>('todos');
  const [erro, setErro] = useState<string | null>(null);
  const [sucesso, setSucesso] = useState<string | null>(null);
  const [processandoUid, setProcessandoUid] = useState<string | null>(null);
  const [confirmandoBloqueioUid, setConfirmandoBloqueioUid] = useState<string | null>(null);
  const [billingStatus, setBillingStatus] = useState<BillingStatusAdmin | null>(null);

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
    if (!aberto || !isAdmin) return;
    void carregarAssinantes();
    let ativo = true;
    fetch('/api/billing/status')
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (ativo && data && typeof data.configured === 'boolean') {
          setBillingStatus({
            configured: data.configured,
            webhookConfigured: Boolean(data.webhookConfigured),
            firestoreSyncConfigured: Boolean(data.firestoreSyncConfigured),
          });
        }
      })
      .catch(() => {
        // Silencioso em modo offline/estático
      });
    return () => {
      ativo = false;
    };
  }, [aberto, isAdmin, carregarAssinantes]);

  useEffect(() => {
    if (!aberto) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') aoFechar();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [aberto, aoFechar]);

  const metricas = useMemo(() => {
    const agora = new Date();
    let emTeste = 0;
    let permanentes = 0;
    let ativosPagos = 0;
    let bloqueados = 0;

    for (const item of lista) {
      const acesso = calcularStatusAcesso(item, agora);
      if (acesso.isPermanente) {
        permanentes++;
      } else if (acesso.estado === 'trialing') {
        emTeste++;
      } else if (acesso.estado === 'active') {
        ativosPagos++;
      } else {
        bloqueados++;
      }
    }

    return {
      total: lista.length,
      emTeste,
      permanentes,
      ativosPagos,
      bloqueados,
    };
  }, [lista]);

  const filtrados = useMemo(() => {
    const agora = new Date();
    const termo = busca.trim().toLowerCase();
    return lista.filter((item) => {
      const acesso = calcularStatusAcesso(item, agora);
      if (filtro === 'trial' && acesso.estado !== 'trialing') return false;
      if (filtro === 'permanente' && !acesso.isPermanente) return false;
      if (filtro === 'ativo' && (acesso.estado !== 'active' || acesso.isPermanente)) return false;
      if (filtro === 'bloqueado' && acesso.temAcesso) return false;

      if (!termo) return true;
      return (
        (item.email || '').toLowerCase().includes(termo) ||
        (item.status || '').toLowerCase().includes(termo) ||
        (acesso.estado || '').toLowerCase().includes(termo) ||
        (item.planId || '').toLowerCase().includes(termo) ||
        (item.notes || '').toLowerCase().includes(termo)
      );
    });
  }, [lista, busca, filtro]);

  if (!aberto || !isAdmin) return null;

  const tornarPermanenteGratis = async (sub: AssinaturaRegistro) => {
    const temVinculoStripe =
      sub.gatewayProvider === 'stripe' ||
      Boolean(sub.gatewaySubscriptionId) ||
      Boolean(sub.gatewayCustomerId);
    if (temVinculoStripe) {
      const confirmado = window.confirm(
        `O aluno ${sub.email} possui vínculo com a Stripe. Ao continuar, vamos cancelar automaticamente qualquer assinatura recorrente ativa na Stripe e liberar acesso Permanente (Grátis) no app. Deseja continuar?`
      );
      if (!confirmado) return;
    }

    setProcessandoUid(sub.uid);
    setErro(null);
    setSucesso(null);

    let stripeCanceladoAuto = false;
    let qtdCanceladasStripe = 0;

    if (temVinculoStripe || Boolean(sub.email)) {
      try {
        const token = await obterIdToken();
        if (!token) {
          setErro('Sessão expirada. Faça login novamente para cancelar a assinatura na Stripe.');
          setProcessandoUid(null);
          return;
        }
        const cancelResp = await fetch('/api/admin/cancel-stripe-subscription', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            uid: sub.uid,
            subscriptionId: sub.gatewaySubscriptionId || '',
            customerId: sub.gatewayCustomerId || '',
            email: sub.email,
          }),
        });
        const cancelJson = (await cancelResp.json().catch(() => ({}))) as {
          ok?: boolean;
          canceledIds?: string[];
          error?: string;
        };
        const stripeNaoConfiguradaSemVinculo = !temVinculoStripe && cancelResp.status === 503;
        if (!stripeNaoConfiguradaSemVinculo && (!cancelResp.ok || !cancelJson.ok)) {
          const continuarMesmoAssim = window.confirm(
            `Não foi possível verificar/cancelar automaticamente na Stripe (${cancelJson.error || `HTTP ${cancelResp.status}`}). Deseja liberar o acesso Permanente (Grátis) no app mesmo assim e conferir depois manualmente na Stripe?`
          );
          if (!continuarMesmoAssim) {
            setErro(
              cancelJson.error ||
                'Cancelamento automático na Stripe não concluído; operação abortada.'
            );
            setProcessandoUid(null);
            return;
          }
        } else if (cancelResp.ok && cancelJson.ok) {
          stripeCanceladoAuto = true;
          qtdCanceladasStripe = Array.isArray(cancelJson.canceledIds)
            ? cancelJson.canceledIds.length
            : 0;
        }
      } catch (cancelErr) {
        console.error(cancelErr);
        const continuarMesmoAssim = window.confirm(
          'Falha de rede ao verificar/cancelar na Stripe. Deseja liberar o acesso Permanente (Grátis) no app mesmo assim e conferir a Stripe manualmente?'
        );
        if (!continuarMesmoAssim) {
          setErro('Falha ao comunicar com a Stripe; operação abortada.');
          setProcessandoUid(null);
          return;
        }
      }
    }

    const basePayload: Record<string, unknown> = {
      status: 'active' as const,
      gatewayProvider: 'manual_admin' as const,
      accessUntil: Timestamp.fromDate(DATA_ACESSO_PERMANENTE),
      notes: stripeCanceladoAuto
        ? qtdCanceladasStripe > 0
          ? 'Acesso permanente (cortesia admin — recorrência Stripe cancelada automaticamente)'
          : 'Acesso permanente (cortesia admin — sem recorrência ativa na Stripe)'
        : temVinculoStripe
          ? 'Acesso permanente (cortesia admin — conferir cancelamento na Stripe)'
          : 'Acesso permanente (cortesia admin — sem cobrança)',
      updatedAt: serverTimestamp(),
    };
    if (stripeCanceladoAuto) {
      basePayload.gatewaySubscriptionId = '';
    }

    const msgSucesso = stripeCanceladoAuto
      ? qtdCanceladasStripe > 0
        ? `${sub.email} agora tem acesso permanente gratuito e ${qtdCanceladasStripe} assinatura(s) recorrente(s) na Stripe foram canceladas automaticamente.`
        : `${sub.email} agora tem acesso permanente gratuito (nenhuma assinatura recorrente ativa na Stripe).`
      : temVinculoStripe
        ? `${sub.email} recebeu acesso permanente no app. Lembrete: confira o cancelamento da assinatura recorrente no painel da Stripe.`
        : `${sub.email} agora tem acesso permanente gratuito (sem cobrança e sem vencimento).`;

    try {
      await updateDoc(doc(db, 'subscriptions', sub.uid), {
        ...basePayload,
        planId: 'vitalicio',
      });
      setSucesso(msgSucesso);
      await carregarAssinantes();
    } catch (err) {
      if (ehErroDePermissaoFirestore(err)) {
        try {
          await updateDoc(doc(db, 'subscriptions', sub.uid), {
            ...basePayload,
            planId: 'anual',
          });
          setSucesso(msgSucesso);
          await carregarAssinantes();
          return;
        } catch (fallbackErr) {
          console.error(fallbackErr);
        }
      } else {
        console.error(err);
      }
      setErro('Falha ao conceder acesso permanente gratuito.');
    } finally {
      setProcessandoUid(null);
    }
  };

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
      setConfirmandoBloqueioUid(null);
      await carregarAssinantes();
    } catch (err) {
      console.error(err);
      setErro('Falha ao bloquear assinante.');
    } finally {
      setProcessandoUid(null);
    }
  };

  const filtrosOpcoes: { id: FiltroAdmin; rotulo: string; qtd: number }[] = [
    { id: 'todos', rotulo: 'Todos', qtd: metricas.total },
    { id: 'trial', rotulo: 'Teste grátis', qtd: metricas.emTeste },
    { id: 'permanente', rotulo: 'Permanentes', qtd: metricas.permanentes },
    { id: 'ativo', rotulo: 'Ativos', qtd: metricas.ativosPagos },
    { id: 'bloqueado', rotulo: 'Bloqueados / Expirados', qtd: metricas.bloqueados },
  ];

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
      <div className="w-full max-w-5xl max-h-[90vh] bg-white dark:bg-[#121218] border border-slate-200 dark:border-[#23232c] rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-modal-enter">
        <div className="px-6 py-4 border-b border-slate-100 dark:border-[#1b1b22] flex items-center justify-between gap-3">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h2
                id="admin-subs-title"
                className="text-base font-bold text-slate-900 dark:text-[#e6e6eb] flex items-center gap-2"
              >
                <ShieldCheck className="w-4.5 h-4.5 text-amber-600 dark:text-amber-400" />
                Área do Admin · Assinantes & Cortesia
              </h2>
              {billingStatus && (
                <>
                  <span
                    className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold border ${
                      billingStatus.configured
                        ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800/60'
                        : 'bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300 border-amber-200 dark:border-amber-800/60'
                    }`}
                  >
                    <CreditCard className="w-3 h-3" />
                    {billingStatus.configured ? 'Stripe MetaConcursos ativo' : 'Stripe aguardando chaves'}
                  </span>
                  {billingStatus.webhookConfigured && billingStatus.firestoreSyncConfigured && (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold border bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800/60">
                      <CheckCircle2 className="w-3 h-3" />
                      Webhook + Firestore Sync OK
                    </span>
                  )}
                </>
              )}
            </div>
            <p className="text-xs text-slate-500 dark:text-[#9898a6] mt-0.5">
              Converta alunos do teste grátis em acesso permanente sem cobrança, libere planos ou gerencie acessos.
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
          {/* Resumo */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            <div className="rounded-xl border border-slate-200 dark:border-[#1f1f27] bg-slate-50 dark:bg-[#0b0b0f] p-3">
              <div className="text-[11px] text-slate-500 dark:text-[#9898a6] flex items-center gap-1.5">
                <Users className="w-3.5 h-3.5 text-slate-400" /> Total de alunos
              </div>
              <div className="text-lg font-bold text-slate-900 dark:text-[#e6e6eb] tabular-nums mt-0.5">
                {metricas.total}
              </div>
            </div>
            <div className="rounded-xl border border-amber-200/80 dark:border-amber-900/40 bg-amber-50/60 dark:bg-amber-950/20 p-3">
              <div className="text-[11px] text-amber-800 dark:text-amber-300 flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5" /> Em teste grátis
              </div>
              <div className="text-lg font-bold text-amber-900 dark:text-amber-200 tabular-nums mt-0.5">
                {metricas.emTeste}
              </div>
            </div>
            <div className="rounded-xl border border-emerald-200/80 dark:border-emerald-900/40 bg-emerald-50/60 dark:bg-emerald-950/20 p-3">
              <div className="text-[11px] text-emerald-800 dark:text-emerald-300 flex items-center gap-1.5">
                <InfinityIcon className="w-3.5 h-3.5" /> Permanentes (Grátis)
              </div>
              <div className="text-lg font-bold text-emerald-900 dark:text-emerald-200 tabular-nums mt-0.5">
                {metricas.permanentes}
              </div>
            </div>
            <div className="rounded-xl border border-slate-200 dark:border-[#1f1f27] bg-slate-50 dark:bg-[#0b0b0f] p-3">
              <div className="text-[11px] text-slate-500 dark:text-[#9898a6] flex items-center gap-1.5">
                <CreditCard className="w-3.5 h-3.5 text-orange-500" /> Planos ativos
              </div>
              <div className="text-lg font-bold text-slate-900 dark:text-[#e6e6eb] tabular-nums mt-0.5">
                {metricas.ativosPagos}
              </div>
            </div>
          </div>

          {/* Busca + Atualizar */}
          <div className="flex flex-col sm:flex-row gap-2">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={busca}
                onChange={(e) => setBusca(e.target.value)}
                placeholder="Buscar por e-mail, plano, status ou observação..."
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

          {/* Filtros rápidos */}
          <div className="flex flex-wrap items-center gap-1.5">
            {filtrosOpcoes.map((op) => {
              const ativo = filtro === op.id;
              return (
                <button
                  key={op.id}
                  type="button"
                  onClick={() => setFiltro(op.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer inline-flex items-center gap-1.5 ${
                    ativo
                      ? 'bg-slate-900 dark:bg-orange-600 text-white'
                      : 'bg-slate-100 dark:bg-[#101016] text-slate-600 dark:text-[#b4b4c0] hover:bg-slate-200 dark:hover:bg-[#1a1a22]'
                  }`}
                >
                  <span>{op.rotulo}</span>
                  <span
                    className={`px-1.5 py-0.2 rounded text-[10px] font-mono tabular-nums ${
                      ativo
                        ? 'bg-white/20 text-white'
                        : 'bg-slate-200/80 dark:bg-[#1f1f27] text-slate-700 dark:text-[#cfcfd8]'
                    }`}
                  >
                    {op.qtd}
                  </span>
                </button>
              );
            })}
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
              {carregando ? 'Carregando assinantes...' : 'Nenhum assinante encontrado neste filtro.'}
            </div>
          ) : (
            <div className="space-y-2.5">
              {filtrados.map((sub) => {
                const ate = normalizarData(sub.accessUntil);
                const acesso = calcularStatusAcesso(sub);
                const permanente = Boolean(acesso.isPermanente) || ehAssinaturaPermanente(sub);
                const ocupado = processandoUid === sub.uid;
                return (
                  <div
                    key={sub.uid}
                    className="rounded-xl border border-slate-200 dark:border-[#1f1f27] bg-slate-50 dark:bg-[#0b0b0f] p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-3 text-xs"
                  >
                    <div className="min-w-0 space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-bold text-slate-900 dark:text-[#e6e6eb] truncate">
                          {sub.email}
                        </span>
                        {permanente && (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 border border-emerald-300/70 dark:border-emerald-800/60 text-[10px] font-bold">
                            <InfinityIcon className="w-3 h-3" /> Permanente · Sem cobrança
                          </span>
                        )}
                        {!permanente && acesso.estado === 'trialing' && (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 border border-amber-300/70 dark:border-amber-800/60 text-[10px] font-bold">
                            <Clock className="w-3 h-3" /> Teste grátis
                          </span>
                        )}
                        {!permanente && !acesso.temAcesso && (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-rose-100 dark:bg-rose-950/60 text-rose-800 dark:text-rose-300 border border-rose-300/70 dark:border-rose-800/60 text-[10px] font-bold">
                            <Ban className="w-3 h-3" /> Expirado / Bloqueado
                          </span>
                        )}
                      </div>
                      <div className="text-slate-500 dark:text-[#9898a6] tabular-nums">
                        {obterRotuloStatusAssinatura(sub.status, sub)} ·{' '}
                        {obterRotuloPlano(sub.planId, sub)}
                        {!permanente && ate ? ` · até ${ate.toLocaleDateString('pt-BR')}` : ''}
                      </div>
                      {sub.notes && (
                        <div className="text-[11px] text-slate-400 dark:text-[#7e7e8f] truncate">
                          {sub.notes}
                        </div>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                      {!permanente && (
                        <button
                          type="button"
                          disabled={ocupado}
                          onClick={() => tornarPermanenteGratis(sub)}
                          title="Transformar em acesso permanente gratuito, sem cobrança e sem vencimento"
                          className="px-2.5 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold inline-flex items-center gap-1 cursor-pointer disabled:opacity-50"
                        >
                          <InfinityIcon className="w-3.5 h-3.5" />
                          <span>Permanente (Grátis)</span>
                        </button>
                      )}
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
                      {confirmandoBloqueioUid === sub.uid ? (
                        <div className="inline-flex items-center gap-1">
                          <button
                            type="button"
                            disabled={ocupado}
                            onClick={() => bloquearAcesso(sub)}
                            className="px-2.5 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-500 text-white font-bold inline-flex items-center gap-1 cursor-pointer disabled:opacity-50"
                          >
                            <Ban className="w-3 h-3" /> Confirmar
                          </button>
                          <button
                            type="button"
                            disabled={ocupado}
                            onClick={() => setConfirmandoBloqueioUid(null)}
                            className="px-2 py-1.5 rounded-lg border border-slate-300 dark:border-[#2a2a35] text-slate-600 dark:text-[#9898a6] font-semibold cursor-pointer"
                          >
                            Cancelar
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          disabled={ocupado}
                          onClick={() => setConfirmandoBloqueioUid(sub.uid)}
                          className="px-2.5 py-1.5 rounded-lg border border-rose-200 dark:border-rose-900/50 text-rose-700 dark:text-rose-300 font-semibold inline-flex items-center gap-1 cursor-pointer disabled:opacity-50"
                        >
                          <Ban className="w-3 h-3" /> Bloquear
                        </button>
                      )}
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
