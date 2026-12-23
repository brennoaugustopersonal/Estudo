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
  documentId,
  getDocs,
  limit,
  orderBy,
  query,
  startAfter,
} from 'firebase/firestore';
import {
  ADMIN_EMAIL_PRINCIPAL,
  db,
  handleFirestoreError,
  OperationType,
} from '../../firebase';
import { useAuth } from '../../context/AuthContext';
import { MAPA_PLANOS, formatarBRL, type PlanoAssinaturaId } from '../../config/planos';
import { CONCURSOS_DATA } from '../../data/concursos';
import { lerProgresso } from '../../utils/cloudProgress';
import type { AssinaturaRegistro } from '../../utils/subscription';
import type { PagamentoAluno, ReceitaStripe } from '../../utils/stripeApi';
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
  RegistroAuditoriaAdmin,
} from '../../utils/adminPrivileges';

type AbaPainelAdmin = 'visao' | 'assinantes' | 'alertas' | 'cobranca' | 'auditoria';

const LIMITE_CONSULTA_ADMIN = 500;
const LIMITE_AUDITORIA_ADMIN = 200;
const LIMITE_NOTAS_ADMIN = 2000;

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
  const notasRef = useRef<Map<string, string>>(new Map());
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
  const [receita, setReceita] = useState<ReceitaStripe | null>(null);
  const [versaoPagamentos, setVersaoPagamentos] = useState(0);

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

      const [resSubs, resUsers, resProg, resNotas] = await Promise.allSettled([
        promessaSubs,
        promessaUsers,
        promessaProg,
        apenasProximoLote ? Promise.resolve(null) : getDocs(query(collection(db, 'adminNotes'), limit(LIMITE_NOTAS_ADMIN))),
      ]);

      if (resNotas.status === 'fulfilled' && resNotas.value) {
        notasRef.current = new Map(
          resNotas.value.docs.map((d) => [d.id, String((d.data() as { nota?: unknown }).nota || '')])
        );
      }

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
      if (resNotas.status === 'rejected') avisos.push('notas internas');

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
        notasInternas: notasRef.current,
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

  const carregarReceita = useCallback(async () => {
    try {
      const token = await obterIdToken();
      const resp = await fetch('/api/admin/revenue', {
        headers: token ? { Authorization: `Bearer ${token}` } : undefined,
      });
      const json = (await resp.json()) as Partial<ReceitaStripe>;
      setReceita(resp.ok && Array.isArray(json.meses) ? { meses: json.meses, completa: json.completa !== false } : null);
    } catch {
      setReceita(null);
    }
  }, [obterIdToken]);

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
    void carregarReceita();
  }, [aberto, isAdmin, carregarDados, consultarBillingStatus, carregarAuditoria, carregarReceita]);

  const metricas = useMemo(() => calcularMetricasPainelAdmin(registros), [registros]);
  const alertas = useMemo(() => classificarAlertasAdmin(registros), [registros]);
  const serieMensal = useMemo(
    () =>
      construirSerieMensalAdmin(
        registros,
        auditLogs,
        new Date(),
        6,
        receita
          ? new Map(receita.meses.map((m) => [m.mes, (m.recebidoCentavos - m.devolvidoCentavos) / 100]))
          : undefined
      ),
    [registros, auditLogs, receita]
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

  const chamarServidor = async (
    rota: string,
    corpo: Record<string, unknown>
  ): Promise<{ ok: boolean; error?: string } & Record<string, unknown>> => {
    const token = await obterIdToken();
    if (!token) return { ok: false, error: 'Sessão expirada. Entre novamente.' };
    const resp = await fetch(rota, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify(corpo),
    });
    const json = (await resp.json().catch(() => ({}))) as Record<string, unknown>;
    return { ...json, ok: resp.ok && json.ok === true, error: typeof json.error === 'string' ? json.error : undefined };
  };

  /** Envia, mostra o resultado e recarrega. Toda regra de acesso e cobrança fica no servidor. */
  const executar = async (
    aluno: RegistroAlunoAdmin,
    rota: string,
    corpo: Record<string, unknown>,
    mensagem: string | ((resposta: Record<string, unknown>) => string)
  ) => {
    setProcessandoUid(aluno.uid);
    setErro(null);
    setSucesso(null);
    try {
      const resposta = await chamarServidor(rota, corpo);
      if (!resposta.ok) {
        setErro(resposta.error || 'O servidor recusou a ação. Nada foi alterado.');
        return;
      }
      mostrarSucesso(typeof mensagem === 'function' ? mensagem(resposta) : mensagem);
      if (resposta.aviso) setErro(String(resposta.aviso));
      setVersaoPagamentos((v) => v + 1);
      await Promise.all([carregarDados(), carregarAuditoria()]);
    } catch {
      setErro('Sem resposta do servidor. Atualize o painel e confira antes de repetir a ação.');
    } finally {
      setProcessandoUid(null);
      setConfirmacao(null);
    }
  };

  const executarAcao = (
    aluno: RegistroAlunoAdmin,
    acao: AcaoAuditoriaAdmin,
    extra: Record<string, unknown>,
    mensagem: string | ((resposta: Record<string, unknown>) => string)
  ) =>
    executar(
      aluno,
      '/api/admin/subscriptions/action',
      { ...extra, acao, targetUid: aluno.uid, targetEmail: aluno.email },
      mensagem
    );

  const salvarNota = (aluno: RegistroAlunoAdmin, notaBruta: string) =>
    executarAcao(aluno, 'UPDATE_NOTE', { nota: sanitizarNotaAdmin(notaBruta) }, `Nota interna salva para ${aluno.email}.`);

  const estenderDias = (aluno: RegistroAlunoAdmin, dias: number) =>
    executarAcao(aluno, 'EXTEND_DAYS', { dias }, `Prazo estendido em +${dias} dias para ${aluno.email}.`);

  const concederPlano = (aluno: RegistroAlunoAdmin, planId: PlanoAssinaturaId) =>
    executarAcao(aluno, 'GRANT_PLAN', { planId }, `Plano ${MAPA_PLANOS[planId].nome} liberado para ${aluno.email}.`);

  const concederDataCustomizada = (
    aluno: RegistroAlunoAdmin,
    planId: PlanoAssinaturaId,
    dataFim: Date,
    motivo?: string
  ) =>
    executarAcao(
      aluno,
      'GRANT_CUSTOM_DATE',
      { planId, dataFimIso: dataFim.toISOString(), motivo },
      `Plano ${MAPA_PLANOS[planId].nome} liberado para ${aluno.email} até ${dataFim.toLocaleDateString('pt-BR')}.`
    );

  const encerrarPedidoReembolso = (aluno: RegistroAlunoAdmin) =>
    executarAcao(aluno, 'CLOSE_REFUND_REQUEST', {}, `Pedido de reembolso de ${aluno.email} encerrado sem devolução.`);

  const solicitarPermanente = (aluno: RegistroAlunoAdmin) => {
    setConfirmacao({
      titulo: 'Conceder acesso permanente gratuito',
      descricao: `Qualquer assinatura no cartão de ${aluno.email} será cancelada na Stripe e o aluno terá acesso sem vencimento e sem cobrança.`,
      rotuloConfirmar: 'Confirmar permanente',
      tom: 'alerta',
      onConfirmar: () =>
        executarAcao(aluno, 'GRANT_PERMANENT', {}, (r) =>
          Number(r.recorrenciasCanceladas) > 0
            ? `${aluno.email} agora tem acesso permanente. A cobrança no cartão foi cancelada.`
            : `${aluno.email} agora tem acesso permanente gratuito.`
        ),
    });
  };

  const solicitarCancelarStripe = (aluno: RegistroAlunoAdmin) => {
    setConfirmacao({
      titulo: 'Cancelar recorrência no cartão',
      descricao: `As próximas cobranças de ${aluno.email} serão encerradas na Stripe. O período já pago continua valendo. Nenhum valor é devolvido por aqui.`,
      rotuloConfirmar: 'Cancelar recorrência',
      tom: 'alerta',
      onConfirmar: () =>
        executarAcao(aluno, 'CANCEL_STRIPE', {}, (r) =>
          Number(r.recorrenciasCanceladas) > 0
            ? `Recorrência de ${aluno.email} cancelada na Stripe.`
            : `Nenhuma recorrência ativa encontrada na Stripe para ${aluno.email}.`
        ),
    });
  };

  const solicitarBloqueio = (aluno: RegistroAlunoAdmin) => {
    setConfirmacao({
      titulo: 'Bloquear acesso do aluno',
      descricao: `${aluno.email} perde o acesso agora e a cobrança no cartão, se houver, é cancelada. Nenhum valor é devolvido: para isso, use "Reembolsar" no pagamento.`,
      rotuloConfirmar: 'Bloquear acesso',
      tom: 'perigo',
      onConfirmar: () => executarAcao(aluno, 'BLOCK_ACCESS', {}, `Acesso bloqueado para ${aluno.email}.`),
    });
  };

  const solicitarReembolso = (
    aluno: RegistroAlunoAdmin,
    pagamento: PagamentoAluno,
    valorCentavos: number,
    motivo: string
  ) => {
    const valor = formatarBRL(valorCentavos / 100);
    const total = valorCentavos === pagamento.valorCentavos - pagamento.reembolsadoCentavos;
    const efeito = !total
      ? 'O acesso do aluno não muda.'
      : pagamento.metodo === 'pix'
        ? 'Os dias desta compra saem do prazo do aluno.'
        : 'Se for a cobrança do período atual, a renovação é cancelada e o acesso termina agora.';
    setConfirmacao({
      titulo: `Devolver ${valor}`,
      descricao: `${valor} voltam para ${aluno.email} pelo mesmo meio de pagamento. ${efeito} Um reembolso não pode ser desfeito.`,
      rotuloConfirmar: `Devolver ${valor}`,
      tom: 'perigo',
      onConfirmar: () =>
        executar(
          aluno,
          '/api/admin/refund',
          { uid: aluno.uid, cobrancaId: pagamento.id, motivo, ...(total ? {} : { valorCentavos }) },
          `${valor} devolvidos para ${aluno.email}.`
        ).then(() => carregarReceita()),
    });
  };

  const totalAlertas =
    metricas.pedidosReembolso +
    metricas.cobrancasComProblema +
    metricas.trialsVencendo3d +
    metricas.pixVencendo3d +
    metricas.inativos7d;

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
            <span className="hidden sm:inline">
              MetaConcursos <span className="font-normal text-slate-400">/</span>{' '}
            </span>
            Admin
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
              void carregarReceita();
              setVersaoPagamentos((v) => v + 1);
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
              receitaReal={Boolean(receita)}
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
              receita={receita}
              carregandoBilling={carregandoBilling}
              onReverificar={() => {
                void consultarBillingStatus();
                void carregarReceita();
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
        versaoPagamentos={versaoPagamentos}
        obterIdToken={obterIdToken}
        onSolicitarReembolso={solicitarReembolso}
        onEncerrarPedidoReembolso={encerrarPedidoReembolso}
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
