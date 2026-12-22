import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ShieldCheck,
  RefreshCw,
  Download,
  BookOpen,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import {
  collection,
  doc,
  documentId,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  startAfter,
  Timestamp,
  writeBatch,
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
  construirSerieMensalAdmin,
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
import { AdminAuditTab } from './AdminAuditTab';
import { AdminStudentDrawer } from './AdminStudentDrawer';
import { AdminConfirmDialog, type ConfigConfirmacaoAdmin } from './AdminConfirmDialog';
import type {
  AcaoAuditoriaAdmin,
  OrigemAuditoriaAdmin,
  RegistroAuditoriaAdmin,
} from '../../utils/adminPrivileges';

type AbaPainelAdmin = 'visao' | 'assinantes' | 'alertas' | 'cobranca' | 'auditoria';

const LIMITE_CONSULTA_ADMIN = 500;
const LIMITE_AUDITORIA_ADMIN = 200;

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
  const [carregandoMais, setCarregandoMais] = useState(false);
  const [temMaisRegistros, setTemMaisRegistros] = useState(false);
  const [carregandoBilling, setCarregandoBilling] = useState(false);
  const [ultimaAtualizacao, setUltimaAtualizacao] = useState<Date | null>(null);
  const [billingStatus, setBillingStatus] = useState<BillingStatusAdmin | null>(null);

  const cacheSubsRef = useRef<Map<string, AssinaturaRegistro>>(new Map());
  const cacheUsersRef = useRef<Map<string, PerfilAdminRegistro>>(new Map());
  const cacheProgRef = useRef<Map<string, { uid: string; data: ReturnType<typeof lerProgresso>; updatedAt?: unknown }>>(new Map());
  const cursoresRef = useRef<{
    subs: string | null;
    users: string | null;
    prog: string | null;
    temMaisSubs: boolean;
    temMaisUsers: boolean;
    temMaisProg: boolean;
  }>({
    subs: null,
    users: null,
    prog: null,
    temMaisSubs: false,
    temMaisUsers: false,
    temMaisProg: false,
  });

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
  const [auditLogs, setAuditLogs] = useState<RegistroAuditoriaAdmin[]>([]);
  const [carregandoAuditoria, setCarregandoAuditoria] = useState(false);
  const [erroAuditoria, setErroAuditoria] = useState<string | null>(null);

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

  const buscarLoteAdmin = useCallback(
    async (apenasProximoLote: boolean) => {
      if (!isAdmin) return;
      if (apenasProximoLote) {
        setCarregandoMais(true);
      } else {
        setCarregando(true);
        cacheSubsRef.current.clear();
        cacheUsersRef.current.clear();
        cacheProgRef.current.clear();
        cursoresRef.current = {
          subs: null,
          users: null,
          prog: null,
          temMaisSubs: true,
          temMaisUsers: true,
          temMaisProg: true,
        };
      }
      setErro(null);
      setAvisoParcial(null);

      const cur = cursoresRef.current;
      const montarQuery = (nome: 'subscriptions' | 'users' | 'progress', cursorId: string | null) =>
        cursorId
          ? query(
              collection(db, nome),
              orderBy(documentId()),
              startAfter(cursorId),
              limit(LIMITE_CONSULTA_ADMIN)
            )
          : query(collection(db, nome), orderBy(documentId()), limit(LIMITE_CONSULTA_ADMIN));

      const promessaSubs =
        !apenasProximoLote || cur.temMaisSubs
          ? getDocs(montarQuery('subscriptions', apenasProximoLote ? cur.subs : null))
          : Promise.resolve(null);
      const promessaUsers =
        !apenasProximoLote || cur.temMaisUsers
          ? getDocs(montarQuery('users', apenasProximoLote ? cur.users : null))
          : Promise.resolve(null);
      const promessaProg =
        !apenasProximoLote || cur.temMaisProg
          ? getDocs(montarQuery('progress', apenasProximoLote ? cur.prog : null))
          : Promise.resolve(null);

      const [resSubs, resUsers, resProg] = await Promise.allSettled([
        promessaSubs,
        promessaUsers,
        promessaProg,
      ]);

      if (
        !apenasProximoLote &&
        resSubs.status === 'rejected' &&
        resUsers.status === 'rejected'
      ) {
        try {
          handleFirestoreError(resSubs.reason, OperationType.LIST, 'subscriptions');
        } catch {
          setErro('Não foi possível carregar os dados administrativos. Verifique suas permissões.');
        }
        setCarregando(false);
        setCarregandoMais(false);
        return;
      }

      if (resSubs.status === 'fulfilled' && resSubs.value) {
        resSubs.value.forEach((d) => {
          cacheSubsRef.current.set(d.id, d.data() as AssinaturaRegistro);
        });
        const docs = resSubs.value.docs;
        if (docs.length > 0) cur.subs = docs[docs.length - 1].id;
        cur.temMaisSubs = docs.length >= LIMITE_CONSULTA_ADMIN;
      }

      if (resUsers.status === 'fulfilled' && resUsers.value) {
        resUsers.value.forEach((d) => {
          cacheUsersRef.current.set(d.id, d.data() as PerfilAdminRegistro);
        });
        const docs = resUsers.value.docs;
        if (docs.length > 0) cur.users = docs[docs.length - 1].id;
        cur.temMaisUsers = docs.length >= LIMITE_CONSULTA_ADMIN;
      }

      if (resProg.status === 'fulfilled' && resProg.value) {
        resProg.value.forEach((d) => {
          const raw = d.data() as Record<string, unknown>;
          const uid = typeof raw.uid === 'string' && raw.uid ? raw.uid : d.id;
          cacheProgRef.current.set(uid, {
            uid,
            data: lerProgresso(raw),
            updatedAt: raw.updatedAt,
          });
        });
        const docs = resProg.value.docs;
        if (docs.length > 0) cur.prog = docs[docs.length - 1].id;
        cur.temMaisProg = docs.length >= LIMITE_CONSULTA_ADMIN;
      }

      const avisos: string[] = [];
      if (resSubs.status === 'rejected') avisos.push('assinaturas');
      if (resUsers.status === 'rejected') avisos.push('perfis');
      if (resProg.status === 'rejected') avisos.push('progresso');

      const aindaTemMais = cur.temMaisSubs || cur.temMaisUsers || cur.temMaisProg;
      setTemMaisRegistros(aindaTemMais);

      if (avisos.length > 0) {
        setAvisoParcial(`Leitura parcial: não foi possível carregar ${avisos.join(', ')} nesta tentativa.`);
      } else if (aindaTemMais) {
        setAvisoParcial('Há mais de 500 registros na base. Use "Carregar próximo lote (+500)" na aba Assinantes.');
      }

      const unificados = construirRegistrosAlunosAdmin({
        perfis: Array.from(cacheUsersRef.current.values()),
        assinaturas: Array.from(cacheSubsRef.current.values()),
        progressos: Array.from(cacheProgRef.current.values()),
        concursosMeta,
        agora: new Date(),
      });
      setRegistros(unificados);
      setUltimaAtualizacao(new Date());
      setCarregando(false);
      setCarregandoMais(false);
    },
    [isAdmin, concursosMeta]
  );

  const carregarDados = useCallback(async () => {
    await buscarLoteAdmin(false);
  }, [buscarLoteAdmin]);

  const carregarProximoLote = useCallback(async () => {
    if (carregandoMais || !temMaisRegistros) return;
    await buscarLoteAdmin(true);
  }, [buscarLoteAdmin, carregandoMais, temMaisRegistros]);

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

  const carregarAuditoria = useCallback(async () => {
    if (!isAdmin) return;
    setCarregandoAuditoria(true);
    setErroAuditoria(null);
    try {
      const snap = await getDocs(
        query(
          collection(db, 'admin_audit_logs'),
          orderBy('createdAt', 'desc'),
          limit(LIMITE_AUDITORIA_ADMIN)
        )
      );
      const lista: RegistroAuditoriaAdmin[] = [];
      snap.forEach((d) => {
        const raw = d.data() as Record<string, unknown>;
        lista.push({
          id: d.id,
          acao: (typeof raw.acao === 'string' ? raw.acao : 'UPDATE_NOTE') as AcaoAuditoriaAdmin,
          adminEmail: typeof raw.adminEmail === 'string' ? raw.adminEmail : '',
          targetUid: typeof raw.targetUid === 'string' ? raw.targetUid : '',
          targetEmail: typeof raw.targetEmail === 'string' ? raw.targetEmail : '',
          resumo: typeof raw.resumo === 'string' ? raw.resumo : '',
          origem:
            raw.origem === 'server_firestore' ? 'server_firestore' : 'server_verified',
          detalhes:
            raw.detalhes && typeof raw.detalhes === 'object'
              ? (raw.detalhes as Record<string, string | number>)
              : undefined,
          createdAt: raw.createdAt,
        });
      });
      setAuditLogs(lista);
    } catch {
      setErroAuditoria('Não foi possível carregar os registros de auditoria.');
    } finally {
      setCarregandoAuditoria(false);
    }
  }, [isAdmin]);

  useEffect(() => {
    if (!aberto || !isAdmin) return;
    void carregarDados();
    void consultarBillingStatus();
    void carregarAuditoria();
  }, [aberto, isAdmin, carregarDados, consultarBillingStatus, carregarAuditoria]);

  const metricas = useMemo(() => calcularMetricasPainelAdmin(registros), [registros]);
  const alertas = useMemo(() => classificarAlertasAdmin(registros), [registros]);
  const serieMensal = useMemo(
    () => construirSerieMensalAdmin(registros, auditLogs),
    [registros, auditLogs]
  );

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

  type RespostaValidacaoAcaoServidor =
    | {
        ok: true;
        appliedOnServer: boolean;
        auditLogId: string;
        origem: OrigemAuditoriaAdmin;
        resumo: string;
        detalhes: Record<string, string | number>;
      }
    | { ok: false; erro: string };

  const executarAcaoValidada = async (
    aluno: RegistroAlunoAdmin,
    payload: {
      acao: AcaoAuditoriaAdmin;
      dias?: number;
      planId?: PlanoAssinaturaId;
      dataFimIso?: string;
      motivo?: string;
      nota?: string;
      qtdCanceladasStripe?: number;
    },
    camposAssinatura: Record<string, unknown>,
    mensagemSucesso: string
  ): Promise<boolean> => {
    if (!user?.email) {
      setErro('Sessão inválida. Entre novamente como administrador.');
      return false;
    }
    const token = await obterIdToken();
    if (!token) {
      setErro('Sessão expirada. Faça login novamente.');
      return false;
    }

    const resp = await fetch('/api/admin/subscriptions/action', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        ...payload,
        targetUid: aluno.uid,
        targetEmail: aluno.email,
      }),
    });

    const json = (await resp.json().catch(() => ({}))) as Partial<RespostaValidacaoAcaoServidor> & {
      error?: string;
    };

    if (!resp.ok || !json.ok || !json.auditLogId || !json.resumo) {
      setErro(json.error || 'Ação administrativa recusada pelo servidor.');
      return false;
    }

    if (!json.appliedOnServer) {
      const batch = writeBatch(db);
      batch.update(doc(db, 'subscriptions', aluno.uid), {
        ...camposAssinatura,
        updatedAt: serverTimestamp(),
      });
      batch.set(doc(db, 'admin_audit_logs', json.auditLogId), {
        acao: payload.acao,
        adminEmail: user.email.toLowerCase(),
        targetUid: aluno.uid,
        targetEmail: aluno.email.toLowerCase(),
        resumo: json.resumo,
        origem: json.origem || 'server_verified',
        detalhes: json.detalhes || {},
        createdAt: serverTimestamp(),
      });
      await batch.commit();
    }

    mostrarSucesso(mensagemSucesso);
    await Promise.all([carregarDados(), carregarAuditoria()]);
    return true;
  };

  const salvarNota = async (aluno: RegistroAlunoAdmin, notaBruta: string) => {
    if (!aluno.assinatura) return;
    const nota = sanitizarNotaAdmin(notaBruta);
    setProcessandoUid(aluno.uid);
    setErro(null);
    setSucesso(null);
    try {
      await executarAcaoValidada(
        aluno,
        { acao: 'UPDATE_NOTE', nota },
        { notes: nota },
        `Nota interna salva para ${aluno.email}.`
      );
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
      await executarAcaoValidada(
        aluno,
        { acao: 'EXTEND_DAYS', dias },
        {
          status: statusAposProrrogacao(aluno.assinatura.planId),
          accessUntil: novoAte,
          trialEndsAt: aluno.assinatura.planId === 'trial' ? novoAte : aluno.assinatura.trialEndsAt,
          notes: sanitizarNotaAdmin(`Estendido +${dias} dias pelo admin`),
        },
        `Prazo estendido em +${dias} dias para ${aluno.email}.`
      );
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
    setProcessandoUid(aluno.uid);
    setErro(null);
    setSucesso(null);
    try {
      await executarAcaoValidada(
        aluno,
        { acao: 'GRANT_PLAN', planId },
        {
          status: 'active',
          planId,
          gatewayProvider: 'manual_admin',
          accessUntil: Timestamp.fromDate(ate),
          lastPaymentAt: serverTimestamp(),
          notes: sanitizarNotaAdmin(`Liberado manualmente (${cfg.nome})`),
        },
        `Plano ${cfg.nome} liberado para ${aluno.email} até ${ate.toLocaleDateString('pt-BR')}.`
      );
    } catch {
      setErro('Falha ao atualizar assinatura do aluno.');
    } finally {
      setProcessandoUid(null);
    }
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
      await executarAcaoValidada(
        aluno,
        {
          acao: 'GRANT_CUSTOM_DATE',
          planId,
          dataFimIso: dataFim.toISOString(),
          motivo,
        },
        {
          status: 'active',
          planId,
          gatewayProvider: 'manual_admin',
          accessUntil: Timestamp.fromDate(dataFim),
          lastPaymentAt: serverTimestamp(),
          notes: sanitizarNotaAdmin(
            motivo || `Cortesia ${cfg.nome} até ${dataFim.toLocaleDateString('pt-BR')}`
          ),
        },
        `Plano ${cfg.nome} liberado para ${aluno.email} até ${dataFim.toLocaleDateString('pt-BR')}.`
      );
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
    };

    const msg =
      resStripe.qtdCanceladas > 0
        ? `${aluno.email} agora tem acesso permanente e ${resStripe.qtdCanceladas} recorrência(s) Stripe foram canceladas.`
        : `${aluno.email} agora tem acesso permanente gratuito.`;

    try {
      await executarAcaoValidada(
        aluno,
        { acao: 'GRANT_PERMANENT', qtdCanceladasStripe: resStripe.qtdCanceladas },
        { ...basePayload, planId: 'vitalicio' },
        msg
      );
    } catch (err) {
      if (ehErroDePermissaoFirestore(err)) {
        try {
          await executarAcaoValidada(
            aluno,
            { acao: 'GRANT_PERMANENT', qtdCanceladasStripe: resStripe.qtdCanceladas },
            { ...basePayload, planId: 'anual' },
            `${aluno.email} agora tem acesso permanente gratuito.`
          );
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
      await executarAcaoValidada(
        aluno,
        { acao: 'CANCEL_STRIPE', qtdCanceladasStripe: resStripe.qtdCanceladas },
        {
          gatewaySubscriptionId: '',
          notes: sanitizarNotaAdmin(
            resStripe.qtdCanceladas > 0
              ? `Recorrência Stripe cancelada (${resStripe.qtdCanceladas}) mantendo prazo atual`
              : 'Verificação Stripe sem recorrência ativa'
          ),
        },
        resStripe.qtdCanceladas > 0
          ? `${resStripe.qtdCanceladas} assinatura(s) recorrente(s) cancelada(s) na Stripe para ${aluno.email}.`
          : `Nenhuma recorrência ativa encontrada na Stripe para ${aluno.email}.`
      );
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
      await executarAcaoValidada(
        aluno,
        { acao: 'BLOCK_ACCESS' },
        {
          status: 'expired',
          accessUntil: Timestamp.fromDate(new Date(Date.now() - 1000)),
          notes: sanitizarNotaAdmin('Acesso bloqueado manualmente pelo admin'),
        },
        `Acesso bloqueado para ${aluno.email}.`
      );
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
    { id: 'auditoria', rotulo: 'Auditoria', contador: auditLogs.length },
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
              void carregarAuditoria();
            }}
            disabled={carregando || carregandoAuditoria}
            className="px-3 py-1.5 rounded-lg border border-slate-300 dark:border-[#23232c] bg-white dark:bg-[#101016] hover:bg-slate-50 dark:hover:bg-[#1a1a22] text-xs font-medium text-slate-700 dark:text-[#cfcfd8] inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-50"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${carregando || carregandoAuditoria ? 'animate-spin' : ''}`} aria-hidden="true" />
            <span className="max-sm:sr-only">Atualizar</span>
          </button>
          <button
            type="button"
            onClick={() => exportarCsvLista(filtrados, 'assinantes')}
            disabled={filtrados.length === 0}
            className="px-3 py-1.5 rounded-lg border border-slate-300 dark:border-[#23232c] bg-white dark:bg-[#101016] hover:bg-slate-50 dark:hover:bg-[#1a1a22] text-xs font-medium text-slate-700 dark:text-[#cfcfd8] inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-45"
          >
            <Download className="w-3.5 h-3.5" />
            <span className="max-sm:sr-only">Exportar CSV</span>
          </button>
          <button
            type="button"
            onClick={aoFechar}
            className="px-3 py-1.5 rounded-lg bg-slate-900 dark:bg-orange-600 hover:bg-slate-800 dark:hover:bg-orange-500 text-white text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>Área de estudo</span>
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
                <span className="font-mono tabular-nums text-[11px] text-slate-500 dark:text-[#9898a6]">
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
              serieMensal={serieMensal}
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
              carregandoMais={carregandoMais}
              temMais={temMaisRegistros}
              onCarregarMais={() => {
                void carregarProximoLote();
              }}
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
              onReverificar={() => {
                void consultarBillingStatus();
              }}
            />
          )}

          {aba === 'auditoria' && (
            <AdminAuditTab
              logs={auditLogs}
              carregando={carregandoAuditoria}
              erro={erroAuditoria}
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
