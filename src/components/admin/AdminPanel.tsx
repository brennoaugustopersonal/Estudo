import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ShieldCheck,
  RefreshCw,
  Download,
  ArrowLeft,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import {
  collection,
  doc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  Timestamp,
  updateDoc,
} from 'firebase/firestore';
import {
  ADMIN_EMAIL_PRINCIPAL,
  db,
  ehErroDePermissaoFirestore,
  handleFirestoreError,
  OperationType,
} from '../../firebase';
import { useAuth } from '../../context/AuthContext';
import { MAPA_PLANOS, type PlanoAssinaturaId } from '../../config/planos';
import { CONCURSOS_DATA } from '../../data/concursos';
import { lerProgresso } from '../../utils/cloudProgress';
import {
  DATA_ACESSO_PERMANENTE,
  normalizarData,
  statusAposProrrogacao,
  type AssinaturaRegistro,
} from '../../utils/subscription';
import {
  calcularMetricasPainelAdmin,
  classificarAlertasAdmin,
  construirRegistrosAlunosAdmin,
  filtrarRegistrosAdmin,
  gerarCsvAssinantes,
  ordenarRegistrosAdmin,
  sanitizarNotaAdmin,
  type ColunaOrdenacaoAdmin,
  type ConcursoResumoMeta,
  type DirecaoOrdenacao,
  type FiltroStatusAdmin,
  type FiltrosTabelaAdmin,
  type PerfilAdminRegistro,
  type RegistroAlunoAdmin,
  type TipoFilaAlertaAdmin,
} from '../../utils/adminAnalytics';
import { AdminOverviewTab } from './AdminOverviewTab';
import { AdminSubscribersTable } from './AdminSubscribersTable';
import { AdminAlertsTab } from './AdminAlertsTab';
import { AdminBillingTab, type BillingStatusAdmin } from './AdminBillingTab';
import { AdminStudentDrawer } from './AdminStudentDrawer';
import { AdminConfirmDialog, type ConfigConfirmacaoAdmin } from './AdminConfirmDialog';

type AbaPainelAdmin = 'visao' | 'assinantes' | 'alertas' | 'cobranca';

const LIMITE_CONSULTA_ADMIN = 500;

interface AdminPanelProps {
  aberto: boolean;
  aoFechar: () => void;
}

const FILTROS_INICIAIS: FiltrosTabelaAdmin = {
  busca: '',
  status: 'todos',
  carreiraId: 'todas',
  regiao: 'todas',
  inatividade: 'todos',
};

function baixarCsv(nomeArquivo: string, conteudoCsv: string) {
  const blob = new Blob([conteudoCsv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', nomeArquivo);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export const AdminPanel: React.FC<AdminPanelProps> = ({ aberto, aoFechar }) => {
  const { user, isAdmin, obterIdToken } = useAuth();
  const podeCancelarStripe = Boolean(
    user?.emailVerified && user.email?.toLowerCase() === ADMIN_EMAIL_PRINCIPAL.toLowerCase()
  );

  const [aba, setAba] = useState<AbaPainelAdmin>('visao');
  const [filaAlerta, setFilaAlerta] = useState<TipoFilaAlertaAdmin>('trial_vencendo');
  const [registros, setRegistros] = useState<RegistroAlunoAdmin[]>([]);
  const [carregando, setCarregando] = useState(false);
  const [carregandoBilling, setCarregandoBilling] = useState(false);
  const [ultimaAtualizacao, setUltimaAtualizacao] = useState<Date | null>(null);
  const [billingStatus, setBillingStatus] = useState<BillingStatusAdmin | null>(null);

  const [filtros, setFiltros] = useState<FiltrosTabelaAdmin>(FILTROS_INICIAIS);
  const [ordenacao, setOrdenacao] = useState<{
    coluna: ColunaOrdenacaoAdmin;
    direcao: DirecaoOrdenacao;
  }>({ coluna: 'atividade', direcao: 'desc' });

  const [selecionadoUid, setSelecionadoUid] = useState<string | null>(null);
  const [processandoUid, setProcessandoUid] = useState<string | null>(null);
  const [confirmacao, setConfirmacao] = useState<ConfigConfirmacaoAdmin | null>(null);
  const [erro, setErro] = useState<string | null>(null);
  const [sucesso, setSucesso] = useState<string | null>(null);
  const [avisoParcial, setAvisoParcial] = useState<string | null>(null);

  const concursosMeta = useMemo<ConcursoResumoMeta[]>(
    () =>
      CONCURSOS_DATA.map((c) => ({
        id: c.id,
        sigla: c.sigla,
        nome: c.nome,
        cargo: c.cargo,
        uf: c.uf,
        regiao: c.regiao,
        categoria: c.categoria,
      })),
    []
  );

  const carregarDados = useCallback(async () => {
    if (!isAdmin) return;
    setCarregando(true);
    setErro(null);
    setAvisoParcial(null);

    const [resSubs, resUsers, resProg] = await Promise.allSettled([
      getDocs(query(collection(db, 'subscriptions'), limit(LIMITE_CONSULTA_ADMIN))),
      getDocs(query(collection(db, 'users'), limit(LIMITE_CONSULTA_ADMIN))),
      getDocs(query(collection(db, 'progress'), limit(LIMITE_CONSULTA_ADMIN))),
    ]);

    if (resSubs.status === 'rejected' && resUsers.status === 'rejected') {
      try {
        handleFirestoreError(resSubs.reason, OperationType.LIST, 'subscriptions');
      } catch {
        setErro('Não foi possível carregar os dados administrativos. Verifique suas permissões.');
      }
      setCarregando(false);
      return;
    }

    const assinaturas: AssinaturaRegistro[] = [];
    if (resSubs.status === 'fulfilled') {
      resSubs.value.forEach((d) => assinaturas.push(d.data() as AssinaturaRegistro));
    }

    const perfis: PerfilAdminRegistro[] = [];
    if (resUsers.status === 'fulfilled') {
      resUsers.value.forEach((d) => perfis.push(d.data() as PerfilAdminRegistro));
    }

    const progressos: { uid: string; data: ReturnType<typeof lerProgresso>; updatedAt?: unknown }[] = [];
    if (resProg.status === 'fulfilled') {
      resProg.value.forEach((d) => {
        const raw = d.data() as Record<string, unknown>;
        progressos.push({
          uid: typeof raw.uid === 'string' && raw.uid ? raw.uid : d.id,
          data: lerProgresso(raw),
          updatedAt: raw.updatedAt,
        });
      });
    }

    const avisos: string[] = [];
    if (resSubs.status === 'rejected') avisos.push('assinaturas');
    if (resUsers.status === 'rejected') avisos.push('perfis');
    if (resProg.status === 'rejected') avisos.push('progresso');
    const atingiuLimite =
      (resSubs.status === 'fulfilled' && resSubs.value.size >= LIMITE_CONSULTA_ADMIN) ||
      (resUsers.status === 'fulfilled' && resUsers.value.size >= LIMITE_CONSULTA_ADMIN) ||
      (resProg.status === 'fulfilled' && resProg.value.size >= LIMITE_CONSULTA_ADMIN);
    if (avisos.length > 0) {
      setAvisoParcial(`Leitura parcial: não foi possível carregar ${avisos.join(', ')} nesta tentativa.`);
    } else if (atingiuLimite) {
      setAvisoParcial(`Exibindo os primeiros ${LIMITE_CONSULTA_ADMIN} registros por coleção.`);
    }

    const unificados = construirRegistrosAlunosAdmin({
      perfis,
      assinaturas,
      progressos,
      concursosMeta,
      agora: new Date(),
    });
    setRegistros(unificados);
    setUltimaAtualizacao(new Date());
    setCarregando(false);
  }, [isAdmin, concursosMeta]);

  const consultarBillingStatus = useCallback(async () => {
    setCarregandoBilling(true);
    try {
      const resp = await fetch('/api/billing/status');
      if (resp.ok) {
        const data = (await resp.json()) as BillingStatusAdmin;
        if (typeof data?.configured === 'boolean') {
          setBillingStatus({
            configured: data.configured,
            webhookConfigured: Boolean(data.webhookConfigured),
            firestoreSyncConfigured: Boolean(data.firestoreSyncConfigured),
          });
        }
      }
    } catch {
      // Silencioso se offline/estático
    } finally {
      setCarregandoBilling(false);
    }
  }, []);

  useEffect(() => {
    if (!aberto || !isAdmin) return;
    void carregarDados();
    void consultarBillingStatus();
  }, [aberto, isAdmin, carregarDados, consultarBillingStatus]);

  useEffect(() => {
    if (!aberto) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !selecionadoUid && !confirmacao) {
        aoFechar();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [aberto, selecionadoUid, confirmacao, aoFechar]);

  const metricas = useMemo(() => calcularMetricasPainelAdmin(registros), [registros]);
  const alertas = useMemo(() => classificarAlertasAdmin(registros), [registros]);

  const carreirasDisponiveis = useMemo(() => {
    const mapa = new Map<string, { id: string; sigla: string; cargo: string }>();
    for (const r of registros) {
      if (r.concursoAtivoId && !mapa.has(r.concursoAtivoId)) {
        mapa.set(r.concursoAtivoId, {
          id: r.concursoAtivoId,
          sigla: r.concursoSigla,
          cargo: r.concursoCargo,
        });
      }
    }
    return Array.from(mapa.values()).sort((a, b) => a.sigla.localeCompare(b.sigla, 'pt-BR'));
  }, [registros]);

  const regioesDisponiveis = useMemo(() => {
    const set = new Set<string>();
    for (const r of registros) {
      if (r.regiao) set.add(r.regiao);
    }
    return Array.from(set).sort((a, b) => a.localeCompare(b, 'pt-BR'));
  }, [registros]);

  const filtrados = useMemo(() => {
    const base = filtrarRegistrosAdmin(registros, filtros);
    return ordenarRegistrosAdmin(base, ordenacao.coluna, ordenacao.direcao);
  }, [registros, filtros, ordenacao]);

  const alunoSelecionado = useMemo(
    () => registros.find((r) => r.uid === selecionadoUid) ?? null,
    [registros, selecionadoUid]
  );

  if (!aberto || !isAdmin) return null;

  const mostrarSucesso = (msg: string) => {
    setErro(null);
    setSucesso(msg);
  };

  const atualizarFiltros = (parcial: Partial<FiltrosTabelaAdmin>) => {
    setFiltros((prev) => ({ ...prev, ...parcial }));
  };

  const alternarOrdenacao = (coluna: ColunaOrdenacaoAdmin) => {
    setOrdenacao((prev) =>
      prev.coluna === coluna
        ? { coluna, direcao: prev.direcao === 'asc' ? 'desc' : 'asc' }
        : { coluna, direcao: coluna === 'aluno' ? 'asc' : 'desc' }
    );
  };

  const irParaAssinantes = (status: FiltroStatusAdmin, regiao?: string, carreiraId?: string) => {
    setFiltros({
      busca: '',
      status,
      regiao: regiao || 'todas',
      carreiraId: carreiraId || 'todas',
      inatividade: 'todos',
    });
    setAba('assinantes');
  };

  const irParaAlertas = (fila: TipoFilaAlertaAdmin) => {
    setFilaAlerta(fila);
    setAba('alertas');
  };

  const exportarCsvLista = (lista: RegistroAlunoAdmin[], sufixo: string) => {
    if (lista.length === 0) return;
    const dataHoje = new Date().toISOString().slice(0, 10);
    baixarCsv(`metaconcursos-${sufixo}-${dataHoje}.csv`, gerarCsvAssinantes(lista));
    mostrarSucesso(`Exportação CSV concluída (${lista.length} registro(s)).`);
  };

  const chamarCancelamentoStripe = async (aluno: RegistroAlunoAdmin) => {
    const token = await obterIdToken();
    if (!token) {
      return { ok: false as const, erro: 'Sessão expirada. Faça login novamente.' };
    }
    const resp = await fetch('/api/admin/cancel-stripe-subscription', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        uid: aluno.uid,
        subscriptionId: aluno.assinatura?.gatewaySubscriptionId || '',
        customerId: aluno.assinatura?.gatewayCustomerId || '',
        email: aluno.email,
      }),
    });
    const json = (await resp.json().catch(() => ({}))) as {
      ok?: boolean;
      canceledIds?: string[];
      error?: string;
    };
    if (!resp.ok || !json.ok) {
      return {
        ok: false as const,
        erro: json.error || 'Não foi possível confirmar o cancelamento na Stripe.',
      };
    }
    return {
      ok: true as const,
      qtdCanceladas: Array.isArray(json.canceledIds) ? json.canceledIds.length : 0,
    };
  };

  const salvarNota = async (aluno: RegistroAlunoAdmin, notaBruta: string) => {
    if (!aluno.assinatura) return;
    const nota = sanitizarNotaAdmin(notaBruta);
    setProcessandoUid(aluno.uid);
    setErro(null);
    setSucesso(null);
    try {
      await updateDoc(doc(db, 'subscriptions', aluno.uid), {
        notes: nota,
        updatedAt: serverTimestamp(),
      });
      mostrarSucesso(`Nota interna salva para ${aluno.email}.`);
      await carregarDados();
    } catch {
      setErro('Falha ao salvar nota interna no Firestore.');
    } finally {
      setProcessandoUid(null);
    }
  };

  const estenderDias = async (aluno: RegistroAlunoAdmin, dias: number) => {
    if (!aluno.assinatura) return;
    setProcessandoUid(aluno.uid);
    setErro(null);
    setSucesso(null);
    try {
      const atual = normalizarData(aluno.assinatura.accessUntil);
      const baseMs = atual && atual.getTime() > Date.now() ? atual.getTime() : Date.now();
      const novoAte = Timestamp.fromDate(new Date(baseMs + dias * 24 * 60 * 60 * 1000));
      await updateDoc(doc(db, 'subscriptions', aluno.uid), {
        status: statusAposProrrogacao(aluno.assinatura.planId),
        accessUntil: novoAte,
        trialEndsAt: aluno.assinatura.planId === 'trial' ? novoAte : aluno.assinatura.trialEndsAt,
        notes: sanitizarNotaAdmin(`Estendido +${dias} dias pelo admin`),
        updatedAt: serverTimestamp(),
      });
      mostrarSucesso(`Prazo estendido em +${dias} dias para ${aluno.email}.`);
      await carregarDados();
    } catch {
      setErro('Falha ao estender prazo do aluno.');
    } finally {
      setProcessandoUid(null);
    }
  };

  const concederPlano = async (aluno: RegistroAlunoAdmin, planId: PlanoAssinaturaId) => {
    if (!aluno.assinatura) return;
    const cfg = MAPA_PLANOS[planId];
    const ate = new Date(Date.now() + cfg.duracaoDias * 24 * 60 * 60 * 1000);
    await concederDataCustomizada(aluno, planId, ate, `Liberado manualmente (${cfg.nome})`);
  };

  const concederDataCustomizada = async (
    aluno: RegistroAlunoAdmin,
    planId: PlanoAssinaturaId,
    dataFim: Date,
    motivo?: string
  ) => {
    if (!aluno.assinatura) return;
    const cfg = MAPA_PLANOS[planId];
    setProcessandoUid(aluno.uid);
    setErro(null);
    setSucesso(null);
    try {
      await updateDoc(doc(db, 'subscriptions', aluno.uid), {
        status: 'active',
        planId,
        gatewayProvider: 'manual_admin',
        accessUntil: Timestamp.fromDate(dataFim),
        lastPaymentAt: serverTimestamp(),
        notes: sanitizarNotaAdmin(
          motivo || `Cortesia ${cfg.nome} até ${dataFim.toLocaleDateString('pt-BR')}`
        ),
        updatedAt: serverTimestamp(),
      });
      mostrarSucesso(
        `Plano ${cfg.nome} liberado para ${aluno.email} até ${dataFim.toLocaleDateString('pt-BR')}.`
      );
      await carregarDados();
    } catch {
      setErro('Falha ao atualizar assinatura do aluno.');
    } finally {
      setProcessandoUid(null);
    }
  };

  const executarPermanenteGratis = async (aluno: RegistroAlunoAdmin) => {
    if (!aluno.assinatura) return;
    setProcessandoUid(aluno.uid);
    setErro(null);
    setSucesso(null);

    const resStripe = await chamarCancelamentoStripe(aluno).catch(() => ({
      ok: false as const,
      erro: 'Falha ao comunicar com a Stripe; operação abortada.',
    }));
    if (!resStripe.ok) {
      setErro(resStripe.erro);
      setProcessandoUid(null);
      setConfirmacao(null);
      return;
    }

    const basePayload: Record<string, unknown> = {
      status: 'active' as const,
      gatewayProvider: 'manual_admin' as const,
      gatewaySubscriptionId: '',
      accessUntil: Timestamp.fromDate(DATA_ACESSO_PERMANENTE),
      notes: sanitizarNotaAdmin(
        resStripe.qtdCanceladas > 0
          ? 'Acesso permanente (cortesia admin — recorrência Stripe cancelada)'
          : 'Acesso permanente (cortesia admin — sem recorrência ativa)'
      ),
      updatedAt: serverTimestamp(),
    };

    try {
      await updateDoc(doc(db, 'subscriptions', aluno.uid), {
        ...basePayload,
        planId: 'vitalicio',
      });
      mostrarSucesso(
        resStripe.qtdCanceladas > 0
          ? `${aluno.email} agora tem acesso permanente e ${resStripe.qtdCanceladas} recorrência(s) Stripe foram canceladas.`
          : `${aluno.email} agora tem acesso permanente gratuito.`
      );
      await carregarDados();
    } catch (err) {
      if (ehErroDePermissaoFirestore(err)) {
        try {
          await updateDoc(doc(db, 'subscriptions', aluno.uid), {
            ...basePayload,
            planId: 'anual',
          });
          mostrarSucesso(`${aluno.email} agora tem acesso permanente gratuito.`);
          await carregarDados();
          return;
        } catch {
          setErro('Falha ao conceder acesso permanente gratuito.');
        }
      } else {
        setErro('Falha ao conceder acesso permanente gratuito.');
      }
    } finally {
      setProcessandoUid(null);
      setConfirmacao(null);
    }
  };

  const executarCancelamentoStripeAvulso = async (aluno: RegistroAlunoAdmin) => {
    if (!aluno.assinatura) return;
    setProcessandoUid(aluno.uid);
    setErro(null);
    setSucesso(null);
    try {
      const resStripe = await chamarCancelamentoStripe(aluno);
      if (!resStripe.ok) {
        setErro(resStripe.erro);
        return;
      }
      await updateDoc(doc(db, 'subscriptions', aluno.uid), {
        gatewaySubscriptionId: '',
        notes: sanitizarNotaAdmin(
          resStripe.qtdCanceladas > 0
            ? `Recorrência Stripe cancelada (${resStripe.qtdCanceladas}) mantendo prazo atual`
            : 'Verificação Stripe sem recorrência ativa'
        ),
        updatedAt: serverTimestamp(),
      });
      mostrarSucesso(
        resStripe.qtdCanceladas > 0
          ? `${resStripe.qtdCanceladas} assinatura(s) recorrente(s) cancelada(s) na Stripe para ${aluno.email}.`
          : `Nenhuma recorrência ativa encontrada na Stripe para ${aluno.email}.`
      );
      await carregarDados();
    } catch {
      setErro('Falha ao cancelar recorrência na Stripe.');
    } finally {
      setProcessandoUid(null);
      setConfirmacao(null);
    }
  };

  const executarBloqueio = async (aluno: RegistroAlunoAdmin) => {
    if (!aluno.assinatura) return;
    setProcessandoUid(aluno.uid);
    setErro(null);
    setSucesso(null);
    try {
      await updateDoc(doc(db, 'subscriptions', aluno.uid), {
        status: 'expired',
        accessUntil: Timestamp.fromDate(new Date(Date.now() - 1000)),
        notes: sanitizarNotaAdmin('Acesso bloqueado manualmente pelo admin'),
        updatedAt: serverTimestamp(),
      });
      mostrarSucesso(`Acesso bloqueado para ${aluno.email}.`);
      await carregarDados();
    } catch {
      setErro('Falha ao bloquear acesso do aluno.');
    } finally {
      setProcessandoUid(null);
      setConfirmacao(null);
    }
  };

  const solicitarPermanente = (aluno: RegistroAlunoAdmin) => {
    setConfirmacao({
      titulo: 'Conceder acesso permanente gratuito',
      descricao: `Ao confirmar, qualquer assinatura recorrente ativa de ${aluno.email} na Stripe será cancelada automaticamente e o aluno receberá acesso sem vencimento e sem cobrança.`,
      rotuloConfirmar: 'Confirmar permanente',
      tom: 'alerta',
      onConfirmar: () => executarPermanenteGratis(aluno),
    });
  };

  const solicitarCancelarStripe = (aluno: RegistroAlunoAdmin) => {
    setConfirmacao({
      titulo: 'Cancelar recorrência na Stripe',
      descricao: `As cobranças recorrentes futuras de ${aluno.email} serão encerradas na Stripe, mas o prazo de acesso atual já pago será preservado no aplicativo.`,
      rotuloConfirmar: 'Cancelar recorrência',
      tom: 'alerta',
      onConfirmar: () => executarCancelamentoStripeAvulso(aluno),
    });
  };

  const solicitarBloqueio = (aluno: RegistroAlunoAdmin) => {
    setConfirmacao({
      titulo: 'Bloquear acesso do aluno',
      descricao: `O acesso de ${aluno.email} será marcado como expirado imediatamente e o aluno verá a tela de assinatura até nova liberação.`,
      rotuloConfirmar: 'Bloquear acesso',
      tom: 'perigo',
      onConfirmar: () => executarBloqueio(aluno),
    });
  };

  const totalAlertas =
    metricas.trialsVencendo3d + metricas.pixVencendo3d + metricas.inativos7d;

  const abas: { id: AbaPainelAdmin; rotulo: string; contador?: number }[] = [
    { id: 'visao', rotulo: 'Visão geral' },
    { id: 'assinantes', rotulo: 'Assinantes', contador: metricas.totalAlunos },
    { id: 'alertas', rotulo: 'Alertas e retenção', contador: totalAlertas },
    { id: 'cobranca', rotulo: 'Cobrança' },
  ];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="admin-panel-title"
      className="fixed inset-0 z-50 bg-slate-50 dark:bg-[#050506] text-slate-900 dark:text-[#e6e6eb] flex flex-col overflow-hidden"
    >
      {/* Top Bar de uma linha */}
      <header className="shrink-0 h-14 px-4 sm:px-6 border-b border-slate-200 dark:border-[#1b1b22] bg-white dark:bg-[#0b0b0f] flex items-center justify-between gap-4">
        <div className="flex items-center gap-2.5 min-w-0">
          <ShieldCheck className="w-4.5 h-4.5 text-orange-600 dark:text-orange-400 shrink-0" />
          <h1
            id="admin-panel-title"
            className="text-sm font-bold text-slate-900 dark:text-[#e6e6eb] whitespace-nowrap truncate"
          >
            MetaConcursos <span className="font-normal text-slate-400">/</span> Admin
          </h1>
          {ultimaAtualizacao && (
            <span className="hidden md:inline text-[11px] font-mono tabular-nums text-slate-400 dark:text-[#848494] whitespace-nowrap">
              · atualizado às{' '}
              {ultimaAtualizacao.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}
            </span>
          )}
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => {
              void carregarDados();
              void consultarBillingStatus();
            }}
            disabled={carregando}
            className="px-3 py-1.5 rounded-lg border border-slate-300 dark:border-[#23232c] bg-white dark:bg-[#101016] hover:bg-slate-50 dark:hover:bg-[#1a1a22] text-xs font-medium text-slate-700 dark:text-[#cfcfd8] inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-50"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${carregando ? 'animate-spin' : ''}`} />
            <span className="hidden sm:inline">Atualizar</span>
          </button>
          <button
            type="button"
            onClick={() => exportarCsvLista(filtrados, 'assinantes')}
            disabled={filtrados.length === 0}
            className="px-3 py-1.5 rounded-lg border border-slate-300 dark:border-[#23232c] bg-white dark:bg-[#101016] hover:bg-slate-50 dark:hover:bg-[#1a1a22] text-xs font-medium text-slate-700 dark:text-[#cfcfd8] inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-45"
          >
            <Download className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Exportar CSV</span>
          </button>
          <button
            type="button"
            onClick={aoFechar}
            className="px-3 py-1.5 rounded-lg bg-slate-900 dark:bg-orange-600 hover:bg-slate-800 dark:hover:bg-orange-500 text-white text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Voltar</span>
          </button>
        </div>
      </header>

      {/* Navegação por abas */}
      <nav
        aria-label="Seções do painel administrativo"
        className="shrink-0 px-4 sm:px-6 border-b border-slate-200 dark:border-[#1b1b22] bg-white dark:bg-[#0b0b0f] flex items-center gap-1 overflow-x-auto"
      >
        {abas.map((item) => {
          const ativa = aba === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setAba(item.id)}
              className={`px-3.5 py-2.5 text-xs font-medium border-b-2 whitespace-nowrap shrink-0 transition-colors cursor-pointer inline-flex items-center gap-1.5 ${
                ativa
                  ? 'border-orange-600 dark:border-orange-500 text-slate-900 dark:text-[#e6e6eb]'
                  : 'border-transparent text-slate-500 dark:text-[#9898a6] hover:text-slate-900 dark:hover:text-[#e6e6eb]'
              }`}
            >
              <span>{item.rotulo}</span>
              {typeof item.contador === 'number' && (
                <span className="font-mono tabular-nums text-[11px] opacity-75">
                  {item.contador}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Área principal */}
      <main className="flex-1 overflow-y-auto px-4 sm:px-6 py-5">
        <div className="max-w-7xl mx-auto space-y-4">
          {erro && (
            <div className="rounded-lg border border-rose-200 dark:border-rose-900/60 bg-rose-50 dark:bg-rose-950/30 px-3.5 py-2.5 text-xs text-rose-800 dark:text-rose-200 flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{erro}</span>
            </div>
          )}

          {avisoParcial && (
            <div className="rounded-lg border border-amber-200 dark:border-amber-900/60 bg-amber-50 dark:bg-amber-950/30 px-3.5 py-2.5 text-xs text-amber-800 dark:text-amber-200 flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{avisoParcial}</span>
            </div>
          )}

          {sucesso && (
            <div className="rounded-lg border border-emerald-200 dark:border-emerald-900/60 bg-emerald-50 dark:bg-emerald-950/30 px-3.5 py-2.5 text-xs text-emerald-800 dark:text-emerald-200 flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                {sucesso}
              </span>
              <button
                type="button"
                onClick={() => setSucesso(null)}
                className="text-[11px] font-medium hover:underline cursor-pointer"
              >
                Dispensar
              </button>
            </div>
          )}

          {aba === 'visao' && (
            <AdminOverviewTab
              metricas={metricas}
              carregando={carregando}
              onIrParaAssinantes={irParaAssinantes}
              onIrParaAlertas={irParaAlertas}
            />
          )}

          {aba === 'assinantes' && (
            <AdminSubscribersTable
              registros={filtrados}
              metricas={metricas}
              filtros={filtros}
              onAtualizarFiltros={atualizarFiltros}
              onLimparFiltros={() => setFiltros(FILTROS_INICIAIS)}
              ordenacao={ordenacao}
              onAlternarOrdenacao={alternarOrdenacao}
              carreirasDisponiveis={carreirasDisponiveis}
              regioesDisponiveis={regioesDisponiveis}
              carregando={carregando}
              selecionadoUid={selecionadoUid}
              onSelecionarAluno={(a) => setSelecionadoUid(a.uid)}
            />
          )}

          {aba === 'alertas' && (
            <AdminAlertsTab
              alertas={alertas}
              filaAtiva={filaAlerta}
              onMudarFila={setFilaAlerta}
              onAbrirFicha={(a) => setSelecionadoUid(a.uid)}
              onEstenderRapido={(a, dias) => {
                void estenderDias(a, dias);
              }}
              onExportarFilaCsv={(fila, itens) => exportarCsvLista(itens, `alerta-${fila}`)}
              processandoUid={processandoUid}
            />
          )}

          {aba === 'cobranca' && (
            <AdminBillingTab
              billingStatus={billingStatus}
              metricas={metricas}
              carregandoBilling={carregandoBilling}
            />
          )}
        </div>
      </main>

      <AdminStudentDrawer
        aluno={alunoSelecionado}
        podeCancelarStripe={podeCancelarStripe}
        processando={Boolean(alunoSelecionado && processandoUid === alunoSelecionado.uid)}
        bloqueadoEscape={Boolean(confirmacao)}
        onFechar={() => setSelecionadoUid(null)}
        onSalvarNota={salvarNota}
        onEstenderDias={estenderDias}
        onConcederPlano={concederPlano}
        onConcederDataCustomizada={concederDataCustomizada}
        onSolicitarPermanente={solicitarPermanente}
        onSolicitarCancelarStripe={solicitarCancelarStripe}
        onSolicitarBloqueio={solicitarBloqueio}
      />

      <AdminConfirmDialog
        config={confirmacao}
        processando={Boolean(processandoUid)}
        onCancelar={() => {
          if (!processandoUid) setConfirmacao(null);
        }}
      />
    </div>
  );
};
