import type { PlanoAssinaturaId } from '../config/planos';

export type StatusAssinatura =
  | 'trialing'
  | 'active'
  | 'past_due'
  | 'canceled'
  | 'expired';

export type GatewayAssinatura = 'none' | 'stripe' | 'manual_admin';

export type PlanoRegistroId = PlanoAssinaturaId | 'trial' | 'vitalicio';

export function statusAposProrrogacao(plano: PlanoRegistroId): StatusAssinatura {
  return plano === 'trial' ? 'trialing' : 'active';
}

export const DATA_ACESSO_PERMANENTE = new Date('2099-12-31T23:59:59.000Z');
const LIMIAR_ANO_PERMANENTE = 2090;

export interface AssinaturaRegistro {
  uid: string;
  email: string;
  status: StatusAssinatura;
  planId: PlanoRegistroId;
  gatewayProvider: GatewayAssinatura;
  gatewayCustomerId?: string;
  gatewaySubscriptionId?: string;
  trialEndsAt: unknown;
  accessUntil: unknown;
  lastPaymentAt?: unknown;
  /** Último acontecimento da assinatura, escrito pelo sistema. A nota do admin fica em adminNotes. */
  notes?: string;
  /** Renovação automática desligada: o acesso vale até accessUntil e não há nova cobrança. */
  cancelAtPeriodEnd?: boolean;
  /** Pedido de reembolso feito pelo aluno em Minha Conta. */
  refundRequestedAt?: unknown;
  refundRequestReason?: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export type EstadoAcessoCalculado =
  | 'admin'
  | 'active'
  | 'trialing'
  | 'trial_expired'
  | 'past_due'
  | 'canceled'
  | 'expired'
  | 'none';

export interface ResultadoStatusAcesso {
  temAcesso: boolean;
  estado: EstadoAcessoCalculado;
  diasRestantesTrial: number;
  diasRestantesAcesso: number;
  expiraEmIso: string | null;
  isPermanente?: boolean;
}

/**
 * Converte Date, Timestamp do Firestore, ISO string ou milissegundos em Date válida.
 */
export function normalizarData(valor: unknown): Date | null {
  if (!valor) return null;
  if (valor instanceof Date) {
    return Number.isNaN(valor.getTime()) ? null : valor;
  }
  if (typeof valor === 'string' || typeof valor === 'number') {
    const d = new Date(valor);
    return Number.isNaN(d.getTime()) ? null : d;
  }
  if (typeof valor === 'object' && valor !== null) {
    const v = valor as { toDate?: () => Date; seconds?: number };
    if (typeof v.toDate === 'function') {
      const d = v.toDate();
      return d instanceof Date && !Number.isNaN(d.getTime()) ? d : null;
    }
    if (typeof v.seconds === 'number') {
      const d = new Date(v.seconds * 1000);
      return Number.isNaN(d.getTime()) ? null : d;
    }
  }
  return null;
}

function diasAte(alvo: Date, agora: Date): number {
  const diffMs = alvo.getTime() - agora.getTime();
  if (diffMs <= 0) return 0;
  return Math.ceil(diffMs / (1000 * 60 * 60 * 24));
}

/**
 * Calcula de forma determinística se o usuário pode acessar a plataforma.
 * Administradores verificados sempre têm acesso liberado.
 */
export function calcularStatusAcesso(
  assinatura: Partial<AssinaturaRegistro> | null | undefined,
  agora: Date = new Date(),
  isAdmin = false
): ResultadoStatusAcesso {
  if (isAdmin) {
    return {
      temAcesso: true,
      estado: 'admin',
      diasRestantesTrial: 0,
      diasRestantesAcesso: 9999,
      expiraEmIso: null,
    };
  }

  if (!assinatura) {
    return {
      temAcesso: false,
      estado: 'none',
      diasRestantesTrial: 0,
      diasRestantesAcesso: 0,
      expiraEmIso: null,
    };
  }

  const trialEnd = normalizarData(assinatura.trialEndsAt);
  const accessUntil = normalizarData(assinatura.accessUntil);

  if (ehAssinaturaPermanente(assinatura)) {
    return {
      temAcesso: true,
      estado: 'active',
      diasRestantesTrial: 0,
      diasRestantesAcesso: 9999,
      expiraEmIso: null,
      isPermanente: true,
    };
  }

  if (assinatura.status === 'active') {
    if (accessUntil && accessUntil.getTime() > agora.getTime()) {
      return {
        temAcesso: true,
        estado: 'active',
        diasRestantesTrial: 0,
        diasRestantesAcesso: diasAte(accessUntil, agora),
        expiraEmIso: accessUntil.toISOString(),
        isPermanente: false,
      };
    }
    return {
      temAcesso: false,
      estado: 'expired',
      diasRestantesTrial: 0,
      diasRestantesAcesso: 0,
      expiraEmIso: accessUntil ? accessUntil.toISOString() : null,
      isPermanente: false,
    };
  }

  if (assinatura.status === 'trialing') {
    const limite = accessUntil || trialEnd;
    if (limite && limite.getTime() > agora.getTime()) {
      const dias = diasAte(limite, agora);
      return {
        temAcesso: true,
        estado: 'trialing',
        diasRestantesTrial: dias,
        diasRestantesAcesso: dias,
        expiraEmIso: limite.toISOString(),
      };
    }
    return {
      temAcesso: false,
      estado: 'trial_expired',
      diasRestantesTrial: 0,
      diasRestantesAcesso: 0,
      expiraEmIso: limite ? limite.toISOString() : null,
    };
  }

  // Cartão recusado na renovação: a folga gravada em accessUntil dá tempo de atualizar o pagamento.
  if (assinatura.status === 'past_due') {
    const naFolga = Boolean(accessUntil && accessUntil.getTime() > agora.getTime());
    return {
      temAcesso: naFolga,
      estado: 'past_due',
      diasRestantesTrial: 0,
      diasRestantesAcesso: naFolga && accessUntil ? diasAte(accessUntil, agora) : 0,
      expiraEmIso: accessUntil ? accessUntil.toISOString() : null,
    };
  }

  if (assinatura.status === 'canceled') {
    return {
      temAcesso: false,
      estado: 'canceled',
      diasRestantesTrial: 0,
      diasRestantesAcesso: 0,
      expiraEmIso: accessUntil ? accessUntil.toISOString() : null,
    };
  }

  return {
    temAcesso: false,
    estado: 'expired',
    diasRestantesTrial: 0,
    diasRestantesAcesso: 0,
    expiraEmIso: accessUntil ? accessUntil.toISOString() : trialEnd ? trialEnd.toISOString() : null,
  };
}

export function ehAssinaturaPermanente(
  assinatura?: Partial<AssinaturaRegistro> | null
): boolean {
  if (!assinatura || assinatura.status !== 'active') return false;
  if (assinatura.planId === 'vitalicio') return true;
  if (assinatura.gatewayProvider === 'manual_admin') {
    const ate = normalizarData(assinatura.accessUntil);
    if (ate && ate.getUTCFullYear() >= LIMIAR_ANO_PERMANENTE) {
      return true;
    }
  }
  return false;
}

export function obterRotuloPlano(
  planId?: string,
  assinatura?: Partial<AssinaturaRegistro> | null
): string {
  if (planId === 'vitalicio' || ehAssinaturaPermanente(assinatura)) {
    return 'Permanente (Cortesia · Sem cobrança)';
  }
  switch (planId) {
    case 'mensal':
      return 'Mensal (R$ 39,90)';
    case 'trimestral':
      return 'Trimestral (R$ 89,70)';
    case 'anual':
      return 'Anual Militar Pro (R$ 238,80)';
    case 'trial':
      return 'Teste Grátis (7 dias)';
    default:
      return 'Sem plano ativo';
  }
}

export function obterRotuloStatusAssinatura(
  status?: StatusAssinatura,
  assinatura?: Partial<AssinaturaRegistro> | null
): string {
  if (ehAssinaturaPermanente(assinatura)) {
    return 'Permanente (Grátis)';
  }
  switch (status) {
    case 'active':
      return 'Ativa';
    case 'trialing':
      return 'Teste grátis';
    case 'past_due':
      return 'Pagamento pendente';
    case 'canceled':
      return 'Cancelada';
    case 'expired':
      return 'Expirada';
    default:
      return 'Indefinida';
  }
}

/** Prazo do art. 49 do Código de Defesa do Consumidor para desistir de compra feita pela internet. */
export const DIAS_ARREPENDIMENTO = 7;

/** Folga de acesso enquanto a Stripe tenta de novo um cartão recusado na renovação. */
export const DIAS_TOLERANCIA_RENOVACAO = 3;

export interface SituacaoReembolsoAluno {
  /** Há pagamento da Stripe nesta conta que pode ser devolvido. */
  podePedir: boolean;
  pedidoEm: Date | null;
  /** O último pagamento ainda está dentro do prazo de desistência. */
  dentroDoPrazo: boolean;
  prazoAte: Date | null;
}

export function obterSituacaoReembolso(
  assinatura: Partial<AssinaturaRegistro> | null | undefined,
  agora: Date = new Date()
): SituacaoReembolsoAluno {
  const pago = normalizarData(assinatura?.lastPaymentAt);
  const pedidoEm = normalizarData(assinatura?.refundRequestedAt);
  if (!pago || !assinatura?.gatewayCustomerId) {
    return { podePedir: false, pedidoEm, dentroDoPrazo: false, prazoAte: null };
  }
  const prazoAte = new Date(pago.getTime() + DIAS_ARREPENDIMENTO * 24 * 60 * 60 * 1000);
  const dentroDoPrazo = agora.getTime() <= prazoAte.getTime();
  // 'canceled' é o que fica depois de um reembolso ou contestação: não há mais o que devolver.
  const planoEmUso = assinatura.status === 'active' || assinatura.status === 'past_due';
  const podePedir = planoEmUso || (dentroDoPrazo && assinatura.status !== 'canceled');
  return { podePedir, pedidoEm, dentroDoPrazo, prazoAte };
}

export interface AvisoVencimentoAcesso {
  tipo: 'trial' | 'pix' | 'cartao_recusado' | 'renovacao_cancelada';
  diasRestantes: number;
  mensagem: string;
  textoBotao: string;
}

/**
 * Retorna um aviso discreto nos últimos 3 dias do teste grátis ou de um ciclo
 * pago avulso (Pix / liberação temporária sem renovação automática no cartão).
 */
export function obterAvisoVencimentoAcesso(
  assinatura: Partial<AssinaturaRegistro> | null | undefined,
  statusAcesso: ResultadoStatusAcesso,
  isAdmin = false
): AvisoVencimentoAcesso | null {
  if (isAdmin || statusAcesso.isPermanente || !statusAcesso.temAcesso) {
    return null;
  }

  if (
    statusAcesso.estado === 'trialing' &&
    statusAcesso.diasRestantesTrial > 0 &&
    statusAcesso.diasRestantesTrial <= 3
  ) {
    const d = statusAcesso.diasRestantesTrial;
    return {
      tipo: 'trial',
      diasRestantes: d,
      mensagem:
        d === 1
          ? 'Último dia do seu teste grátis de 7 dias. Garanta sua assinatura para não interromper seus estudos.'
          : `Restam ${d} dias no seu teste grátis de 7 dias.`,
      textoBotao: 'Assinar agora',
    };
  }

  if (statusAcesso.estado === 'past_due') {
    const d = statusAcesso.diasRestantesAcesso;
    return {
      tipo: 'cartao_recusado',
      diasRestantes: d,
      mensagem: `O cartão foi recusado na renovação. Atualize o pagamento em até ${d} ${d === 1 ? 'dia' : 'dias'} para não perder o acesso.`,
      textoBotao: 'Atualizar cartão',
    };
  }

  const temCartao = Boolean(assinatura?.gatewaySubscriptionId?.trim());
  const renovacaoCancelada = temCartao && Boolean(assinatura?.cancelAtPeriodEnd);
  if (
    statusAcesso.estado === 'active' &&
    renovacaoCancelada &&
    statusAcesso.diasRestantesAcesso <= 3
  ) {
    const d = statusAcesso.diasRestantesAcesso;
    return {
      tipo: 'renovacao_cancelada',
      diasRestantes: d,
      mensagem: `Você cancelou a renovação e seu acesso termina em ${d} ${d === 1 ? 'dia' : 'dias'}.`,
      textoBotao: 'Reativar renovação',
    };
  }

  if (
    statusAcesso.estado === 'active' &&
    !temCartao &&
    statusAcesso.diasRestantesAcesso > 0 &&
    statusAcesso.diasRestantesAcesso <= 3
  ) {
    const d = statusAcesso.diasRestantesAcesso;
    return {
      tipo: 'pix',
      diasRestantes: d,
      mensagem:
        d === 1
          ? 'Seu acesso termina em 1 dia e não renova sozinho.'
          : `Seu acesso termina em ${d} dias e não renova sozinho.`,
      textoBotao: 'Renovar agora',
    };
  }

  return null;
}
