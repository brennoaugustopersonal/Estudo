import { MAPA_PLANOS, type PlanoAssinaturaId } from '../config/planos';
import type { RegiaoBrasil, UFBrasil } from '../types';
import {
  calcularStatusAcesso,
  ehAssinaturaPermanente,
  normalizarData,
  obterRotuloPlano,
  obterRotuloStatusAssinatura,
  type AssinaturaRegistro,
  type ResultadoStatusAcesso,
} from './subscription';
import type { ProgressoCompacto } from './cloudProgress';

export interface PerfilAdminRegistro {
  uid: string;
  email: string;
  displayName: string;
  concursoAtivoId: string;
  role: 'ALUNO' | 'ADMIN';
  photoURL?: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface ConcursoResumoMeta {
  id: string;
  sigla: string;
  nome: string;
  cargo: string;
  uf?: UFBrasil | 'BR';
  regiao?: RegiaoBrasil;
  categoria?: string;
}

export interface RegistroAlunoAdmin {
  uid: string;
  email: string;
  nome: string;
  role: 'ALUNO' | 'ADMIN';
  photoURL?: string;
  concursoAtivoId: string;
  concursoSigla: string;
  concursoCargo: string;
  uf: UFBrasil | 'BR' | 'N/D';
  regiao: RegiaoBrasil | 'Não informado';
  cadastroEm: Date | null;
  assinatura: AssinaturaRegistro | null;
  acesso: ResultadoStatusAcesso;
  isPermanente: boolean;
  isPagoAtivo: boolean;
  /** Acesso ativo liberado manualmente pelo admin (cortesia): não entra em MRR nem receita. */
  isCortesiaAtiva: boolean;
  temRenovacaoAutomatica: boolean;
  vencimentoEm: Date | null;
  ultimoPagamentoEm: Date | null;
  mrrContribuicaoReais: number;
  progresso: ProgressoCompacto | null;
  xpTotal: number;
  totalResolvidas: number;
  totalAcertos: number;
  taxaAcerto: number | null;
  tempoMedioSegundos: number;
  topicosEstudadosQtd: number;
  artigosLidosQtd: number;
  favoritasQtd: number;
  ultimaAtividadeEm: Date | null;
  diasSemEstudar: number | null;
  /** Nota interna do admin (coleção adminNotes); o aluno não tem acesso. */
  notas: string;
  /** Último acontecimento da assinatura registrado pelo sistema. */
  ultimoEvento: string;
  /** Renovação desligada, com o período pago ainda valendo. */
  renovacaoDesligada: boolean;
  pedidoReembolsoEm: Date | null;
  pedidoReembolsoMotivo: string;
}

export type FiltroStatusAdmin =
  | 'todos'
  | 'trial'
  | 'ativo'
  | 'atrasado'
  | 'permanente'
  | 'bloqueado';

export type FiltroInatividadeAdmin =
  | 'todos'
  | 'ativo_3d'
  | '4_6d'
  | '7_14d'
  | '15d_mais'
  | 'nunca';

export type ColunaOrdenacaoAdmin =
  | 'aluno'
  | 'status'
  | 'plano'
  | 'vencimento'
  | 'questoes'
  | 'acerto'
  | 'atividade'
  | 'xp';

export type DirecaoOrdenacao = 'asc' | 'desc';

export type TipoFilaAlertaAdmin =
  | 'trial_vencendo'
  | 'pix_vencendo'
  | 'inativos'
  | 'expirados_recentes'
  | 'reembolso_pedido'
  | 'cobranca_problema'
  | 'renovacao_cancelada';

export interface MetricasPainelAdmin {
  totalAlunos: number;
  emTeste: number;
  ativosPagos: number;
  cortesiasAtivas: number;
  emAtraso: number;
  permanentes: number;
  bloqueados: number;
  mrrEstimadoReais: number;
  arrEstimadoReais: number;
  taxaConversaoPercent: number;
  trialsVencendo3d: number;
  pixVencendo3d: number;
  inativos7d: number;
  expiradosRecentes14d: number;
  pedidosReembolso: number;
  cobrancasComProblema: number;
  renovacoesCanceladas: number;
  novasContas7d: number;
  totalQuestoesResolvidas: number;
  mediaQuestoesPorAluno: number;
  alunosComEstudo: number;
  distribuicaoPlanos: { plano: string; chave: string; quantidade: number; mrrReais: number }[];
  distribuicaoRegioes: { regiao: string; quantidade: number }[];
  distribuicaoCarreiras: { id: string; sigla: string; cargo: string; quantidade: number }[];
}

export interface SerieMensalAdminPonto {
  chaveMes: string;
  rotulo: string;
  receitaEstimadaReais: number;
  ativacoesRenovacoes: number;
  cancelamentosAtrasos: number;
}

export interface FiltrosTabelaAdmin {
  busca: string;
  status: FiltroStatusAdmin;
  carreiraId: string;
  regiao: string;
  inatividade: FiltroInatividadeAdmin;
}

export const LIMITE_MAX_NOTAS_ADMIN = 300;
export const LIMITE_MIN_DIAS_ESTENDER = 1;
export const LIMITE_MAX_DIAS_ESTENDER = 3650;

const MS_POR_DIA = 24 * 60 * 60 * 1000;

// Textos gravados pelo webhook em `notes` (src/utils/stripeWebhookSync.ts).
const REGEX_RENOVACAO_ENCERRADA = /^(Renovação encerrada|Recorrência cancelada pelo admin: acesso mantido)/;
const REGEX_COBRANCA_COM_PROBLEMA = /^(ATENÇÃO|Contestação|Consulta do banco)/;

function parseDataIsoLocal(chaveData: string): Date | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(chaveData)) return null;
  const [ano, mes, dia] = chaveData.split('-').map(Number);
  const d = new Date(ano, mes - 1, dia, 12, 0, 0);
  if (
    Number.isNaN(d.getTime()) ||
    d.getFullYear() !== ano ||
    d.getMonth() !== mes - 1 ||
    d.getDate() !== dia
  ) {
    return null;
  }
  return d;
}

export function obterDataUltimaAtividade(
  progresso: ProgressoCompacto | null | undefined,
  rawProgressUpdatedAt?: unknown
): Date | null {
  let maisRecente: Date | null = null;
  if (progresso?.resumoDiario) {
    const chaves = Object.keys(progresso.resumoDiario)
      .filter((k) => (progresso.resumoDiario[k]?.q || 0) > 0)
      .sort();
    const ultimaChave = chaves[chaves.length - 1];
    if (ultimaChave) {
      maisRecente = parseDataIsoLocal(ultimaChave);
    }
  }
  const updatedDate = normalizarData(rawProgressUpdatedAt);
  if (updatedDate && progresso && (progresso.totalResolvidas > 0 || progresso.xpTotal > 0)) {
    if (!maisRecente || updatedDate.getTime() > maisRecente.getTime()) {
      maisRecente = updatedDate;
    }
  }
  return maisRecente;
}

function calcularMrrItem(
  assinatura: AssinaturaRegistro | null,
  acesso: ResultadoStatusAcesso,
  isPermanente: boolean
): number {
  if (!assinatura || isPermanente || acesso.estado !== 'active' || !acesso.temAcesso) {
    return 0;
  }
  if (assinatura.gatewayProvider === 'manual_admin') return 0;
  if (assinatura.planId === 'mensal' || assinatura.planId === 'trimestral' || assinatura.planId === 'anual') {
    const cfg = MAPA_PLANOS[assinatura.planId as PlanoAssinaturaId];
    return cfg ? cfg.precoMensalEquivalente : 0;
  }
  return 0;
}

export function construirRegistrosAlunosAdmin(params: {
  perfis: PerfilAdminRegistro[];
  assinaturas: AssinaturaRegistro[];
  progressos: { uid: string; data: ProgressoCompacto; updatedAt?: unknown }[];
  concursosMeta: ConcursoResumoMeta[];
  notasInternas?: ReadonlyMap<string, string>;
  agora?: Date;
}): RegistroAlunoAdmin[] {
  const agora = params.agora ?? new Date();
  const mapaPerfis = new Map<string, PerfilAdminRegistro>();
  const mapaSubs = new Map<string, AssinaturaRegistro>();
  const mapaProg = new Map<string, { data: ProgressoCompacto; updatedAt?: unknown }>();
  const mapaConcursos = new Map<string, ConcursoResumoMeta>();
  const todosUids = new Set<string>();

  for (const p of params.perfis) {
    if (p.uid) {
      mapaPerfis.set(p.uid, p);
      todosUids.add(p.uid);
    }
  }
  for (const s of params.assinaturas) {
    if (s.uid) {
      mapaSubs.set(s.uid, s);
      todosUids.add(s.uid);
    }
  }
  for (const pr of params.progressos) {
    if (pr.uid) {
      mapaProg.set(pr.uid, { data: pr.data, updatedAt: pr.updatedAt });
      todosUids.add(pr.uid);
    }
  }
  for (const c of params.concursosMeta) {
    mapaConcursos.set(c.id, c);
  }

  const registros: RegistroAlunoAdmin[] = [];

  for (const uid of todosUids) {
    const perfil = mapaPerfis.get(uid) ?? null;
    const assinatura = mapaSubs.get(uid) ?? null;
    const progEntry = mapaProg.get(uid) ?? null;
    const progresso = progEntry?.data ?? null;

    const acesso = calcularStatusAcesso(assinatura, agora, false);
    const isPermanente = Boolean(acesso.isPermanente) || ehAssinaturaPermanente(assinatura);
    const acessoAtivo = !isPermanente && acesso.estado === 'active' && acesso.temAcesso;
    const ehLiberacaoManual = assinatura?.gatewayProvider === 'manual_admin';
    const isPagoAtivo = acessoAtivo && !ehLiberacaoManual;
    const isCortesiaAtiva = acessoAtivo && ehLiberacaoManual;
    const temRenovacaoAutomatica =
      Boolean(assinatura?.gatewaySubscriptionId?.trim()) &&
      !assinatura?.cancelAtPeriodEnd &&
      (assinatura?.status === 'active' || assinatura?.status === 'past_due');
    const ultimoEvento = assinatura?.notes || '';
    const renovacaoDesligada =
      isPagoAtivo && (Boolean(assinatura?.cancelAtPeriodEnd) || REGEX_RENOVACAO_ENCERRADA.test(ultimoEvento));

    const email = (assinatura?.email || perfil?.email || '').trim();
    const nome = (perfil?.displayName || email.split('@')[0] || 'Aluno sem nome').trim();
    const concursoAtivoId = perfil?.concursoAtivoId || progresso?.concursoAtivoId || '';
    const metaConcurso = mapaConcursos.get(concursoAtivoId);

    const vencimentoEm = isPermanente
      ? null
      : normalizarData(assinatura?.accessUntil) || normalizarData(assinatura?.trialEndsAt);
    const cadastroEm = normalizarData(perfil?.createdAt) || normalizarData(assinatura?.createdAt);
    const ultimoPagamentoEm = normalizarData(assinatura?.lastPaymentAt);

    const totalResolvidas = progresso?.totalResolvidas ?? 0;
    const totalAcertos = progresso?.totalAcertos ?? 0;
    const taxaAcerto = totalResolvidas > 0 ? Math.round((totalAcertos / totalResolvidas) * 100) : null;

    const ultimaAtividadeEm = obterDataUltimaAtividade(progresso, progEntry?.updatedAt);
    const diasSemEstudar = ultimaAtividadeEm
      ? Math.max(0, Math.floor((agora.getTime() - ultimaAtividadeEm.getTime()) / MS_POR_DIA))
      : null;

    registros.push({
      uid,
      email,
      nome,
      role: perfil?.role ?? 'ALUNO',
      photoURL: perfil?.photoURL,
      concursoAtivoId,
      concursoSigla: metaConcurso?.sigla || (concursoAtivoId ? concursoAtivoId.toUpperCase() : 'Não definido'),
      concursoCargo: metaConcurso?.cargo || 'Carreira não informada',
      uf: metaConcurso?.uf || 'N/D',
      regiao: metaConcurso?.regiao || 'Não informado',
      cadastroEm,
      assinatura,
      acesso,
      isPermanente,
      isPagoAtivo,
      isCortesiaAtiva,
      temRenovacaoAutomatica,
      vencimentoEm,
      ultimoPagamentoEm,
      mrrContribuicaoReais: calcularMrrItem(assinatura, acesso, isPermanente),
      progresso,
      xpTotal: progresso?.xpTotal ?? 0,
      totalResolvidas,
      totalAcertos,
      taxaAcerto,
      tempoMedioSegundos: progresso?.tempoMedioSegundos ?? 0,
      topicosEstudadosQtd: progresso ? Object.keys(progresso.topicosEstudados).length : 0,
      artigosLidosQtd: progresso ? progresso.artigosLidos.length : 0,
      favoritasQtd: progresso ? progresso.questoesFavoritas.length : 0,
      ultimaAtividadeEm,
      diasSemEstudar,
      notas: params.notasInternas?.get(uid) || '',
      ultimoEvento,
      renovacaoDesligada,
      pedidoReembolsoEm: normalizarData(assinatura?.refundRequestedAt),
      pedidoReembolsoMotivo: assinatura?.refundRequestReason || '',
    });
  }

  return registros;
}

export function classificarAlertasAdmin(
  registros: RegistroAlunoAdmin[],
  agora: Date = new Date()
): Record<TipoFilaAlertaAdmin, RegistroAlunoAdmin[]> {
  const trialVencendo: RegistroAlunoAdmin[] = [];
  const pixVencendo: RegistroAlunoAdmin[] = [];
  const inativos: RegistroAlunoAdmin[] = [];
  const expiradosRecentes: RegistroAlunoAdmin[] = [];
  const reembolsoPedido = registros.filter((r) => r.pedidoReembolsoEm);
  const cobrancaProblema = registros.filter(
    (r) => !r.isPermanente && (r.acesso.estado === 'past_due' || REGEX_COBRANCA_COM_PROBLEMA.test(r.ultimoEvento))
  );
  const renovacaoCancelada = registros.filter((r) => r.renovacaoDesligada);

  for (const r of registros) {
    if (
      !r.isPermanente &&
      r.acesso.estado === 'trialing' &&
      r.acesso.diasRestantesTrial > 0 &&
      r.acesso.diasRestantesTrial <= 3
    ) {
      trialVencendo.push(r);
    }

    if (
      r.isPagoAtivo &&
      !r.temRenovacaoAutomatica &&
      r.acesso.diasRestantesAcesso > 0 &&
      r.acesso.diasRestantesAcesso <= 3
    ) {
      pixVencendo.push(r);
    }

    if (
      r.acesso.temAcesso &&
      r.diasSemEstudar !== null &&
      r.diasSemEstudar >= 7
    ) {
      inativos.push(r);
    }

    if (!r.isPermanente && !r.acesso.temAcesso && r.vencimentoEm) {
      const diasApos = Math.floor((agora.getTime() - r.vencimentoEm.getTime()) / MS_POR_DIA);
      if (diasApos >= 0 && diasApos <= 14) {
        expiradosRecentes.push(r);
      }
    }
  }

  const porVencimentoAsc = (a: RegistroAlunoAdmin, b: RegistroAlunoAdmin) =>
    (a.vencimentoEm?.getTime() ?? Infinity) - (b.vencimentoEm?.getTime() ?? Infinity);

  trialVencendo.sort(porVencimentoAsc);
  pixVencendo.sort(porVencimentoAsc);
  inativos.sort((a, b) => (b.diasSemEstudar ?? 0) - (a.diasSemEstudar ?? 0));
  expiradosRecentes.sort((a, b) => (b.vencimentoEm?.getTime() ?? 0) - (a.vencimentoEm?.getTime() ?? 0));

  // Pedido mais antigo primeiro: o prazo de resposta conta a partir dele.
  reembolsoPedido.sort((a, b) => (a.pedidoReembolsoEm?.getTime() ?? 0) - (b.pedidoReembolsoEm?.getTime() ?? 0));
  cobrancaProblema.sort(porVencimentoAsc);
  renovacaoCancelada.sort(porVencimentoAsc);

  return {
    reembolso_pedido: reembolsoPedido,
    cobranca_problema: cobrancaProblema,
    renovacao_cancelada: renovacaoCancelada,
    trial_vencendo: trialVencendo,
    pix_vencendo: pixVencendo,
    inativos,
    expirados_recentes: expiradosRecentes,
  };
}

export function calcularMetricasPainelAdmin(
  registros: RegistroAlunoAdmin[],
  agora: Date = new Date()
): MetricasPainelAdmin {
  let emTeste = 0;
  let ativosPagos = 0;
  let cortesiasAtivas = 0;
  let emAtraso = 0;
  let permanentes = 0;
  let bloqueados = 0;
  let mrrEstimadoReais = 0;
  let totalQuestoesResolvidas = 0;
  let alunosComEstudo = 0;

  const contagemPlanos = new Map<string, { plano: string; quantidade: number; mrrReais: number }>();
  const contagemRegioes = new Map<string, number>();
  const contagemCarreiras = new Map<string, { id: string; sigla: string; cargo: string; quantidade: number }>();

  for (const r of registros) {
    if (r.isPermanente) {
      permanentes++;
    } else if (r.acesso.estado === 'trialing') {
      emTeste++;
    } else if (r.acesso.estado === 'past_due') {
      emAtraso++;
      if (!r.acesso.temAcesso) bloqueados++;
    } else if (r.isPagoAtivo) {
      ativosPagos++;
    } else if (r.isCortesiaAtiva) {
      cortesiasAtivas++;
    } else {
      bloqueados++;
    }

    mrrEstimadoReais += r.mrrContribuicaoReais;
    totalQuestoesResolvidas += r.totalResolvidas;
    if (r.totalResolvidas > 0) alunosComEstudo++;

    const chavePlano = r.isPermanente ? 'vitalicio' : (r.assinatura?.planId || 'none');
    const rotuloPlano = r.isPermanente
      ? 'Permanente'
      : chavePlano === 'mensal'
        ? 'Mensal'
        : chavePlano === 'trimestral'
          ? 'Trimestral'
          : chavePlano === 'anual'
            ? 'Anual Pro'
            : chavePlano === 'trial'
              ? 'Teste grátis'
              : 'Sem plano';

    const atualPlano = contagemPlanos.get(chavePlano) ?? { plano: rotuloPlano, quantidade: 0, mrrReais: 0 };
    atualPlano.quantidade++;
    atualPlano.mrrReais = Math.round((atualPlano.mrrReais + r.mrrContribuicaoReais) * 100) / 100;
    contagemPlanos.set(chavePlano, atualPlano);

    const regiao = r.regiao || 'Não informado';
    contagemRegioes.set(regiao, (contagemRegioes.get(regiao) ?? 0) + 1);

    if (r.concursoAtivoId) {
      const atualCarreira = contagemCarreiras.get(r.concursoAtivoId) ?? {
        id: r.concursoAtivoId,
        sigla: r.concursoSigla,
        cargo: r.concursoCargo,
        quantidade: 0,
      };
      atualCarreira.quantidade++;
      contagemCarreiras.set(r.concursoAtivoId, atualCarreira);
    }
  }

  mrrEstimadoReais = Math.round(mrrEstimadoReais * 100) / 100;
  const arrEstimadoReais = Math.round(mrrEstimadoReais * 12 * 100) / 100;
  // Base de conversão: quem já pagou ou encerrou o teste (ativos pagos + expirados/bloqueados)
  const baseConversao = ativosPagos + bloqueados;
  const taxaConversaoPercent =
    baseConversao > 0 ? Math.round((ativosPagos / baseConversao) * 1000) / 10 : 0;

  const alertas = classificarAlertasAdmin(registros, agora);

  const ordemPlanos = ['anual', 'trimestral', 'mensal', 'trial', 'vitalicio', 'none'];
  const distribuicaoPlanos = ordemPlanos
    .filter((k) => contagemPlanos.has(k))
    .map((k) => ({ chave: k, ...contagemPlanos.get(k)! }));

  const distribuicaoRegioes = Array.from(contagemRegioes.entries())
    .map(([regiao, quantidade]) => ({ regiao, quantidade }))
    .sort((a, b) => b.quantidade - a.quantidade);

  const distribuicaoCarreiras = Array.from(contagemCarreiras.values())
    .sort((a, b) => b.quantidade - a.quantidade)
    .slice(0, 6);

  return {
    totalAlunos: registros.length,
    emTeste,
    ativosPagos,
    cortesiasAtivas,
    emAtraso,
    permanentes,
    bloqueados,
    mrrEstimadoReais,
    arrEstimadoReais,
    taxaConversaoPercent,
    trialsVencendo3d: alertas.trial_vencendo.length,
    pixVencendo3d: alertas.pix_vencendo.length,
    inativos7d: alertas.inativos.length,
    expiradosRecentes14d: alertas.expirados_recentes.length,
    pedidosReembolso: alertas.reembolso_pedido.length,
    cobrancasComProblema: alertas.cobranca_problema.length,
    renovacoesCanceladas: alertas.renovacao_cancelada.length,
    novasContas7d: registros.filter((r) => r.cadastroEm && agora.getTime() - r.cadastroEm.getTime() <= 7 * MS_POR_DIA).length,
    totalQuestoesResolvidas,
    mediaQuestoesPorAluno:
      registros.length > 0 ? Math.round(totalQuestoesResolvidas / registros.length) : 0,
    alunosComEstudo,
    distribuicaoPlanos,
    distribuicaoRegioes,
    distribuicaoCarreiras,
  };
}

export function filtrarRegistrosAdmin(
  registros: RegistroAlunoAdmin[],
  filtros: FiltrosTabelaAdmin
): RegistroAlunoAdmin[] {
  const termo = filtros.busca.trim().toLowerCase();

  return registros.filter((r) => {
    if (filtros.status === 'trial' && r.acesso.estado !== 'trialing') return false;
    if (filtros.status === 'permanente' && !r.isPermanente) return false;
    if (filtros.status === 'ativo' && !r.isPagoAtivo && !r.isCortesiaAtiva) return false;
    if (filtros.status === 'atrasado' && r.acesso.estado !== 'past_due') return false;
    if (filtros.status === 'bloqueado' && (r.acesso.temAcesso || r.isPermanente)) return false;

    if (filtros.carreiraId && filtros.carreiraId !== 'todas' && r.concursoAtivoId !== filtros.carreiraId) {
      return false;
    }

    if (filtros.regiao && filtros.regiao !== 'todas' && r.regiao !== filtros.regiao) {
      return false;
    }

    if (filtros.inatividade !== 'todos') {
      const d = r.diasSemEstudar;
      if (filtros.inatividade === 'nunca' && d !== null) return false;
      if (filtros.inatividade === 'ativo_3d' && (d === null || d > 3)) return false;
      if (filtros.inatividade === '4_6d' && (d === null || d < 4 || d > 6)) return false;
      if (filtros.inatividade === '7_14d' && (d === null || d < 7 || d > 14)) return false;
      if (filtros.inatividade === '15d_mais' && (d === null || d < 15)) return false;
    }

    if (!termo) return true;
    return (
      r.nome.toLowerCase().includes(termo) ||
      r.email.toLowerCase().includes(termo) ||
      r.uid.toLowerCase().includes(termo) ||
      r.concursoSigla.toLowerCase().includes(termo) ||
      r.concursoCargo.toLowerCase().includes(termo) ||
      r.notas.toLowerCase().includes(termo) ||
      (r.assinatura?.planId || '').toLowerCase().includes(termo) ||
      (r.assinatura?.status || '').toLowerCase().includes(termo)
    );
  });
}

function prioridadeStatusOrdem(r: RegistroAlunoAdmin): number {
  if (r.isPagoAtivo || r.isCortesiaAtiva) return 1;
  if (r.acesso.estado === 'trialing') return 2;
  if (r.isPermanente) return 3;
  if (r.acesso.estado === 'past_due') return 4;
  return 5;
}

export function ordenarRegistrosAdmin(
  registros: RegistroAlunoAdmin[],
  coluna: ColunaOrdenacaoAdmin,
  direcao: DirecaoOrdenacao
): RegistroAlunoAdmin[] {
  const mult = direcao === 'asc' ? 1 : -1;
  const copia = [...registros];

  copia.sort((a, b) => {
    let cmp = 0;
    switch (coluna) {
      case 'aluno':
        cmp = a.nome.localeCompare(b.nome, 'pt-BR') || a.email.localeCompare(b.email, 'pt-BR');
        break;
      case 'status':
        cmp = prioridadeStatusOrdem(a) - prioridadeStatusOrdem(b);
        break;
      case 'plano':
        cmp = (a.assinatura?.planId || '').localeCompare(b.assinatura?.planId || '', 'pt-BR');
        break;
      case 'vencimento': {
        const av = a.isPermanente ? Number.MAX_SAFE_INTEGER : (a.vencimentoEm?.getTime() ?? 0);
        const bv = b.isPermanente ? Number.MAX_SAFE_INTEGER : (b.vencimentoEm?.getTime() ?? 0);
        cmp = av - bv;
        break;
      }
      case 'questoes':
        cmp = a.totalResolvidas - b.totalResolvidas;
        break;
      case 'acerto':
        cmp = (a.taxaAcerto ?? -1) - (b.taxaAcerto ?? -1);
        break;
      case 'atividade':
        cmp = (a.ultimaAtividadeEm?.getTime() ?? 0) - (b.ultimaAtividadeEm?.getTime() ?? 0);
        break;
      case 'xp':
        cmp = a.xpTotal - b.xpTotal;
        break;
    }
    if (cmp === 0) {
      return a.email.localeCompare(b.email, 'pt-BR');
    }
    return cmp * mult;
  });

  return copia;
}

export function construirSerieAtividade14Dias(
  progresso: ProgressoCompacto | null | undefined,
  agora: Date = new Date()
): { data: string; label: string; questoes: number; acertos: number }[] {
  const serie: { data: string; label: string; questoes: number; acertos: number }[] = [];
  const mapa = progresso?.resumoDiario || {};

  for (let i = 13; i >= 0; i--) {
    const d = new Date(agora.getTime() - i * MS_POR_DIA);
    const ano = d.getFullYear();
    const mes = String(d.getMonth() + 1).padStart(2, '0');
    const dia = String(d.getDate()).padStart(2, '0');
    const chave = `${ano}-${mes}-${dia}`;
    const item = mapa[chave];
    serie.push({
      data: chave,
      label: `${dia}/${mes}`,
      questoes: item?.q ?? 0,
      acertos: item?.a ?? 0,
    });
  }

  return serie;
}

const NOMES_MES_CURTO = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'];

function formatarChaveMes(data: Date): string {
  return `${data.getFullYear()}-${String(data.getMonth() + 1).padStart(2, '0')}`;
}

export function construirSerieMensalAdmin(
  registros: RegistroAlunoAdmin[],
  auditLogs: { acao: string; createdAt?: unknown }[] = [],
  agora: Date = new Date(),
  quantidadeMeses = 6,
  /** Receita líquida real por mês (Stripe). Sem ela, estima pelo último pagamento de cada aluno. */
  receitaReal?: ReadonlyMap<string, number>
): SerieMensalAdminPonto[] {
  const meses: SerieMensalAdminPonto[] = [];
  const indiceMes = new Map<string, SerieMensalAdminPonto>();

  for (let i = quantidadeMeses - 1; i >= 0; i--) {
    const ref = new Date(agora.getFullYear(), agora.getMonth() - i, 1);
    const chaveMes = formatarChaveMes(ref);
    const ponto: SerieMensalAdminPonto = {
      chaveMes,
      rotulo: `${NOMES_MES_CURTO[ref.getMonth()]}/${String(ref.getFullYear()).slice(-2)}`,
      receitaEstimadaReais: 0,
      ativacoesRenovacoes: 0,
      cancelamentosAtrasos: 0,
    };
    meses.push(ponto);
    indiceMes.set(chaveMes, ponto);
  }

  for (const r of registros) {
    // Ativações e renovações baseadas na data real de pagamento (ou criação de assinatura paga)
    const dataPgto = r.ultimoPagamentoEm;
    if (dataPgto && !r.isPermanente) {
      const pontoPgto = indiceMes.get(formatarChaveMes(dataPgto));
      if (pontoPgto) {
        pontoPgto.ativacoesRenovacoes += 1;
        const planId = r.assinatura?.planId;
        const cobradoNaStripe = r.assinatura?.gatewayProvider !== 'manual_admin';
        if (cobradoNaStripe && (planId === 'mensal' || planId === 'trimestral' || planId === 'anual')) {
          const cfg = MAPA_PLANOS[planId];
          if (cfg) {
            pontoPgto.receitaEstimadaReais =
              Math.round((pontoPgto.receitaEstimadaReais + cfg.precoTotalReais) * 100) / 100;
          }
        }
      }
    }

    // Cancelamentos, atrasos e expirações registrados no mês correspondente
    const isCanceladoOuAtrasado =
      !r.isPermanente &&
      (r.acesso.estado === 'past_due' ||
        r.acesso.estado === 'canceled' ||
        r.acesso.estado === 'expired');
    if (isCanceladoOuAtrasado) {
      const refData =
        normalizarData(r.assinatura?.updatedAt) || r.vencimentoEm || r.cadastroEm;
      if (refData) {
        const pontoSaida = indiceMes.get(formatarChaveMes(refData));
        if (pontoSaida) {
          pontoSaida.cancelamentosAtrasos += 1;
        }
      }
    }
  }

  // Soma ações explícitas da auditoria que não estejam refletidas apenas no último pagamento
  const contarAtivacoesAudit = new Set(['GRANT_PLAN', 'GRANT_CUSTOM_DATE']);
  const contarSaidasAudit = new Set(['BLOCK_ACCESS', 'CANCEL_STRIPE']);
  for (const log of auditLogs) {
    const d = normalizarData(log.createdAt);
    if (!d) continue;
    const ponto = indiceMes.get(formatarChaveMes(d));
    if (!ponto) continue;
    if (contarAtivacoesAudit.has(log.acao)) {
      // Já contado via lastPaymentAt se coincidir; apenas incrementa se não houver pagamentos no mês
      if (ponto.ativacoesRenovacoes === 0) {
        ponto.ativacoesRenovacoes += 1;
      }
    } else if (contarSaidasAudit.has(log.acao)) {
      ponto.cancelamentosAtrasos += 1;
    }
  }

  if (receitaReal) {
    for (const ponto of meses) ponto.receitaEstimadaReais = receitaReal.get(ponto.chaveMes) ?? 0;
  }

  return meses;
}

/**
 * Neutraliza injeção de fórmulas em planilhas (Excel/Sheets/Calc) antes de escapar CSV.
 */
export function sanitizarCelulaCSV(valor: unknown): string {
  const bruto = valor === null || valor === undefined ? '' : String(valor);
  const semQuebras = bruto.replace(/\r?\n/g, ' ');
  const seguro = /^[=+\-@\t\r]/.test(semQuebras) ? `'${semQuebras}` : semQuebras;
  if (/[;"\n\r,]/.test(seguro)) {
    return `"${seguro.replace(/"/g, '""')}"`;
  }
  return seguro;
}

export function gerarCsvAssinantes(registros: RegistroAlunoAdmin[]): string {
  const cabecalho = [
    'UID',
    'Nome',
    'E-mail',
    'Status',
    'Plano',
    'Gateway',
    'Renovação Automática',
    'Vencimento',
    'MRR Estimado (R$)',
    'Carreira',
    'UF',
    'Região',
    'Questões Resolvidas',
    'Acertos',
    'Taxa de Acerto (%)',
    'XP Total',
    'Última Atividade',
    'Dias sem Estudar',
    'Notas Internas',
    'Último Evento de Cobrança',
    'Pedido de Reembolso',
  ];

  const linhas = registros.map((r) => [
    r.uid,
    r.nome,
    r.email,
    obterRotuloStatusAssinatura(r.assinatura?.status, r.assinatura),
    obterRotuloPlano(r.assinatura?.planId, r.assinatura),
    r.assinatura?.gatewayProvider || 'none',
    r.temRenovacaoAutomatica ? 'Sim' : 'Não',
    r.isPermanente
      ? 'Permanente'
      : r.vencimentoEm
        ? r.vencimentoEm.toLocaleDateString('pt-BR')
        : '',
    r.mrrContribuicaoReais.toFixed(2).replace('.', ','),
    r.concursoSigla,
    r.uf,
    r.regiao,
    r.totalResolvidas,
    r.totalAcertos,
    r.taxaAcerto ?? '',
    r.xpTotal,
    r.ultimaAtividadeEm ? r.ultimaAtividadeEm.toLocaleDateString('pt-BR') : '',
    r.diasSemEstudar ?? '',
    r.notas,
    r.ultimoEvento,
    r.pedidoReembolsoEm ? r.pedidoReembolsoEm.toLocaleDateString('pt-BR') : '',
  ]);

  const conteudo = [cabecalho, ...linhas]
    .map((linha) => linha.map(sanitizarCelulaCSV).join(';'))
    .join('\r\n');

  // BOM UTF-8 para abrir acentos corretamente no Excel em português
  return `\uFEFF${conteudo}`;
}

export function validarDiasExtensao(valor: string): number | null {
  const limpo = valor.trim();
  if (!/^\d+$/.test(limpo)) return null;
  const n = Number.parseInt(limpo, 10);
  if (!Number.isFinite(n) || n < LIMITE_MIN_DIAS_ESTENDER || n > LIMITE_MAX_DIAS_ESTENDER) {
    return null;
  }
  return n;
}

export function validarDataCustomizadaAcesso(dataYmd: string, agora: Date = new Date()): Date | null {
  const d = parseDataIsoLocal(dataYmd.trim());
  if (!d) return null;
  d.setHours(23, 59, 59, 0);
  const limiteMin = agora.getTime() - MS_POR_DIA;
  const limiteMax = Date.UTC(2099, 11, 31, 23, 59, 59);
  if (d.getTime() < limiteMin || d.getTime() > limiteMax) return null;
  return d;
}

export function sanitizarNotaAdmin(nota: string): string {
  return nota.replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g, '').trim().slice(0, LIMITE_MAX_NOTAS_ADMIN);
}

export function formatarDataCurta(data: Date | null): string {
  if (!data) return '—';
  return data.toLocaleDateString('pt-BR');
}

export function formatarTempoRelativoDias(dias: number | null): string {
  if (dias === null) return 'Nunca';
  if (dias === 0) return 'Hoje';
  if (dias === 1) return 'Ontem';
  return `Há ${dias}d`;
}
