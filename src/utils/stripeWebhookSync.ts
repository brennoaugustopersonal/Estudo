import crypto from 'crypto';
import type { AcaoAuditoriaAdmin } from './adminPrivileges.ts';
import {
  DIAS_TOLERANCIA_RENOVACAO,
  calcularStatusAcesso,
  type PlanoRegistroId,
  type StatusAssinatura,
} from './subscription.ts';

export type PlanoStripeId = 'mensal' | 'trimestral' | 'anual';
export type StatusAssinaturaWebhook = 'trialing' | 'active' | 'past_due' | 'canceled' | 'expired';

export interface StripeWebhookEvent {
  id?: string;
  type?: string;
  created?: number;
  data?: {
    object?: Record<string, unknown>;
  };
}

/** Origem do evento: decide quem pode ampliar, manter ou encerrar o acesso. */
export type TipoEventoCobranca =
  | 'pagamento'
  | 'falha'
  | 'assinatura'
  | 'reembolso'
  | 'contestacao'
  | 'aviso';

export interface DadosReembolsoStripe {
  cobrancaId: string;
  total: boolean;
  valorCentavos: number;
  reembolsadoCentavos: number;
  cobradoEmIso: string;
  /** Cobrança de assinatura no cartão; falso no Pix avulso. */
  deAssinatura: boolean;
  /** Dias comprados no Pix, quando a cobrança traz essa informação. */
  duracaoDias?: number;
}

export interface AtualizacaoAssinaturaStripe {
  comprovanteId?: string;
  tipo: TipoEventoCobranca;
  uid?: string;
  email?: string;
  status: StatusAssinaturaWebhook;
  planId?: PlanoStripeId;
  gatewayCustomerId?: string;
  gatewaySubscriptionId?: string;
  limparGatewaySubscriptionId?: boolean;
  accessUntilIso?: string;
  accessUntilEstimado?: boolean;
  duracaoDiasAvulso?: number;
  lastPaymentAtIso?: string;
  eventCreatedIso: string;
  notes: string;
  /** Plano do preço atual diverge de metadata.planId da assinatura (troca pelo Portal). */
  planoMetadataDesatualizado?: boolean;
  /** O aluno desligou a renovação automática, mas o período pago continua. */
  cancelAtPeriodEnd?: boolean;
  /** Falha da primeira cobrança: a assinatura nem chegou a existir. */
  primeiraCobranca?: boolean;
  reembolso?: DadosReembolsoStripe;
}

export interface FirestoreRestConfig {
  projectId: string;
  databaseId: string;
  serviceAccountJson: string;
}

const MS_POR_DIA = 24 * 60 * 60 * 1000;

// Na virada do ciclo a Stripe avisa o novo período antes de cobrar (a fatura fecha cerca de 1 hora depois).
// DIAS_TOLERANCIA_RENOVACAO mantém o aluno estudando nesse intervalo; o ciclo inteiro só entra com a fatura paga.

const DURACAO_DIAS_PLANO: Record<PlanoStripeId, number> = {
  mensal: 30,
  trimestral: 90,
  anual: 365,
};

/** lookup_key dos preços recorrentes do catálogo Stripe (um por plano). */
export const LOOKUP_KEY_POR_PLANO: Record<PlanoStripeId, string> = {
  mensal: 'metaconcursos_mensal',
  trimestral: 'metaconcursos_trimestral',
  anual: 'metaconcursos_anual',
};

const PLANO_POR_LOOKUP_KEY: Record<string, PlanoStripeId> = Object.fromEntries(
  Object.entries(LOOKUP_KEY_POR_PLANO).map(([plano, chave]) => [chave, plano as PlanoStripeId])
);

/** Mapa de IDs reais do catálogo Stripe (preço e produto) para o plano interno. */
export interface CatalogoPlanosStripe {
  precoPorPlano: Partial<Record<PlanoStripeId, string>>;
  planoPorPreco: Record<string, PlanoStripeId>;
  planoPorProduto: Record<string, PlanoStripeId>;
}

/** Monta o catálogo a partir da lista de preços retornada por GET /v1/prices?lookup_keys[]=... */
export function montarCatalogoPlanosStripe(precos: unknown): CatalogoPlanosStripe {
  const catalogo: CatalogoPlanosStripe = { precoPorPlano: {}, planoPorPreco: {}, planoPorProduto: {} };
  if (!Array.isArray(precos)) return catalogo;
  for (const bruto of precos) {
    const preco = lerObjeto(bruto);
    if (!preco || preco.active === false) continue;
    const plano = PLANO_POR_LOOKUP_KEY[limparString(preco.lookup_key, 80) || ''];
    const id = limparString(preco.id, 128);
    if (!plano || !id || !/^price_[a-zA-Z0-9]+$/.test(id)) continue;
    catalogo.precoPorPlano[plano] = id;
    catalogo.planoPorPreco[id] = plano;
    const produto = limparString(preco.product, 128) || limparString(lerObjeto(preco.product)?.id, 128);
    if (produto) catalogo.planoPorProduto[produto] = plano;
  }
  return catalogo;
}

function planoPorRecorrencia(recurring: unknown): PlanoStripeId | undefined {
  const rec = lerObjeto(recurring);
  if (!rec) return undefined;
  const intervalo = limparString(rec.interval, 16);
  const qtd = Number(rec.interval_count ?? 1);
  if (intervalo === 'month' && qtd === 1) return 'mensal';
  if (intervalo === 'month' && qtd === 3) return 'trimestral';
  if ((intervalo === 'year' && qtd === 1) || (intervalo === 'month' && qtd === 12)) return 'anual';
  return undefined;
}

/**
 * Descobre o plano a partir de um preço Stripe (objeto ou ID), priorizando sinais do catálogo
 * sobre metadados antigos: na troca de plano pelo Portal, os metadados da assinatura continuam
 * com o plano de origem, mas o preço do item já é o novo.
 */
export function extrairPlanoDePrecoStripe(
  preco: unknown,
  produto?: unknown,
  catalogo?: CatalogoPlanosStripe | null
): PlanoStripeId | undefined {
  const obj = lerObjeto(preco);
  const precoId = typeof preco === 'string' ? preco : limparString(obj?.id, 128);
  const produtoBruto = produto ?? obj?.product;
  const produtoObj = lerObjeto(produtoBruto);
  const produtoId = typeof produtoBruto === 'string' ? produtoBruto : limparString(produtoObj?.id, 128);
  return (
    PLANO_POR_LOOKUP_KEY[limparString(obj?.lookup_key, 80) || ''] ||
    (precoId ? catalogo?.planoPorPreco[precoId] : undefined) ||
    (produtoId ? catalogo?.planoPorProduto[produtoId] : undefined) ||
    extrairPlano(lerObjeto(obj?.metadata)?.planId) ||
    extrairPlano(lerObjeto(produtoObj?.metadata)?.planId) ||
    planoPorRecorrencia(obj?.recurring)
  );
}

interface LinhaFaturaPrincipal {
  planId?: PlanoStripeId;
  periodEndIso?: string;
  metadata: Record<string, unknown>;
}

/**
 * Escolhe a linha de maior valor positivo da fatura. Em faturas de troca de plano (proração),
 * a primeira linha costuma ser o crédito negativo do plano antigo; a cobrança do plano novo
 * é a linha positiva.
 */
function lerLinhaPrincipalFatura(
  obj: Record<string, unknown>,
  catalogo?: CatalogoPlanosStripe | null
): LinhaFaturaPrincipal {
  const lines = lerObjeto(obj.lines);
  const linhas = (Array.isArray(lines?.data) ? lines.data : []).map(lerObjeto).filter(Boolean) as Record<string, unknown>[];
  let melhor: Record<string, unknown> | undefined;
  let melhorValor = -Infinity;
  for (const linha of linhas) {
    const valor = Number(linha.amount ?? 0);
    if (Number.isFinite(valor) && valor > melhorValor) {
      melhorValor = valor;
      melhor = linha;
    }
  }
  if (!melhor) return { metadata: {} };
  const detalhesPreco = lerObjeto(lerObjeto(melhor.pricing)?.price_details);
  const planId =
    extrairPlanoDePrecoStripe(detalhesPreco?.price ?? melhor.price, detalhesPreco?.product, catalogo) ||
    extrairPlanoDePrecoStripe(melhor.plan, undefined, catalogo);
  return {
    planId,
    periodEndIso: unixSegundosParaIso(lerObjeto(melhor.period)?.end),
    metadata: lerObjeto(melhor.metadata) || {},
  };
}

function limparString(val: unknown, maxLen = 160): string | undefined {
  if (typeof val !== 'string') return undefined;
  const s = val.trim();
  return s ? s.slice(0, maxLen) : undefined;
}

function extrairPlano(val: unknown): PlanoStripeId | undefined {
  const s = limparString(val, 32)?.toLowerCase();
  if (s === 'mensal' || s === 'trimestral' || s === 'anual') return s;
  return undefined;
}

function extrairUidValido(val: unknown): string | undefined {
  const s = limparString(val, 128);
  if (!s || s.includes('@') || !/^[a-zA-Z0-9_-]{1,128}$/.test(s)) return undefined;
  return s;
}

function extrairEmailValido(val: unknown): string | undefined {
  const s = limparString(val, 160)?.toLowerCase();
  if (!s || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(s)) return undefined;
  return s;
}

function somarDiasIso(base: Date, dias: number): string {
  return new Date(base.getTime() + dias * 24 * 60 * 60 * 1000).toISOString();
}

function unixSegundosParaIso(val: unknown): string | undefined {
  const n = Number(val);
  if (!Number.isFinite(n) || n <= 0) return undefined;
  return new Date(n * 1000).toISOString();
}

function lerObjeto(val: unknown): Record<string, unknown> | undefined {
  return val && typeof val === 'object' && !Array.isArray(val)
    ? (val as Record<string, unknown>)
    : undefined;
}

function menorIso(a: string, b: string): string {
  return Date.parse(a) <= Date.parse(b) ? a : b;
}

function formatarCentavos(centavos: number): string {
  return `R$ ${(centavos / 100).toFixed(2).replace('.', ',')}`;
}

/** Lê uma cobrança (charge) reembolsada, vinda do webhook ou da resposta da API ao admin. */
export function montarAtualizacaoReembolso(
  cobranca: Record<string, unknown>,
  eventCreatedIso: string
): AtualizacaoAssinaturaStripe | null {
  const cobrancaId = limparString(cobranca.id, 128);
  const valorCentavos = Number(cobranca.amount);
  const reembolsadoCentavos = Number(cobranca.amount_refunded);
  if (!cobrancaId || !(valorCentavos > 0) || !(reembolsadoCentavos > 0)) return null;

  const metadata = lerObjeto(cobranca.metadata) || {};
  const metodo = limparString(lerObjeto(cobranca.payment_method_details)?.type, 40);
  const duracao = Number(metadata.duracaoDias);
  const duracaoDias =
    Number.isInteger(duracao) && duracao >= 1 && duracao <= 400 ? duracao : undefined;
  const total = cobranca.refunded === true || reembolsadoCentavos >= valorCentavos;

  return {
    tipo: 'reembolso',
    uid: extrairUidValido(metadata.uid),
    email: extrairEmailValido(metadata.email),
    status: 'canceled',
    gatewayCustomerId: limparString(cobranca.customer, 128) || limparString(lerObjeto(cobranca.customer)?.id, 128),
    eventCreatedIso,
    notes: total
      ? `Reembolso total de ${formatarCentavos(reembolsadoCentavos)}: acesso encerrado`
      : `Reembolso parcial de ${formatarCentavos(reembolsadoCentavos)}: acesso mantido`,
    reembolso: {
      cobrancaId,
      total,
      valorCentavos,
      reembolsadoCentavos,
      cobradoEmIso: unixSegundosParaIso(cobranca.created) || eventCreatedIso,
      deAssinatura: metodo !== 'pix' && !duracaoDias,
      duracaoDias,
    },
  };
}

/** Eventos que só trazem o ID da cobrança: o servidor precisa buscá-la para achar o aluno. */
export function cobrancaReferenciadaNoEvento(event: StripeWebhookEvent): string | undefined {
  const tipo = event.type || '';
  if (!tipo.startsWith('charge.dispute.') && tipo !== 'refund.failed') return undefined;
  const obj = lerObjeto(event.data?.object);
  const id = limparString(obj?.charge, 128) || limparString(lerObjeto(obj?.charge)?.id, 128);
  return id && /^(ch|py)_[a-zA-Z0-9_]+$/.test(id) ? id : undefined;
}

const MOTIVOS_CONTESTACAO: Record<string, string> = {
  fraudulent: 'compra não reconhecida',
  subscription_canceled: 'assinatura que o cliente diz ter cancelado',
  product_not_received: 'produto não recebido',
  product_unacceptable: 'produto diferente do esperado',
  duplicate: 'cobrança em dobro',
  credit_not_processed: 'reembolso não recebido',
  unrecognized: 'cobrança não reconhecida',
  general: 'motivo geral',
};

function mapearStatusSubStripe(stripeStatus: string | undefined): StatusAssinaturaWebhook | null {
  switch (stripeStatus) {
    case 'active':
      return 'active';
    case 'trialing':
      return 'trialing';
    case 'past_due':
    case 'unpaid':
    case 'incomplete':
      return 'past_due';
    case 'canceled':
    case 'incomplete_expired':
      return 'canceled';
    default:
      return null;
  }
}

export function extrairAtualizacaoAssinaturaStripe(
  event: StripeWebhookEvent,
  agora: Date = new Date(),
  catalogo?: CatalogoPlanosStripe | null,
  cobranca?: Record<string, unknown> | null
): AtualizacaoAssinaturaStripe | null {
  const dados = interpretarEvento(event, agora, catalogo, cobranca);
  if (!dados) return null;
  // Checkout pode emitir dois eventos distintos para a mesma sessão paga.
  const id = dados.tipo === 'pagamento' ? event.data?.object?.id ?? event.id : event.id;
  dados.comprovanteId = gerarComprovanteId(dados, id);
  return dados;
}

/** O reembolso total usa a cobrança como chave: a ação do admin e o webhook dividem um só recibo. */
export function gerarComprovanteId(
  dados: AtualizacaoAssinaturaStripe,
  idEvento?: unknown
): string | undefined {
  const id = dados.reembolso?.total ? `refund:${dados.reembolso.cobrancaId}` : idEvento;
  if (typeof id !== 'string' || !/^[a-zA-Z0-9_:-]{1,255}$/.test(id)) return undefined;
  return crypto.createHash('sha256').update(id).digest('hex');
}

function interpretarEvento(
  event: StripeWebhookEvent,
  agora: Date = new Date(),
  catalogo?: CatalogoPlanosStripe | null,
  cobranca?: Record<string, unknown> | null
): AtualizacaoAssinaturaStripe | null {
  const eventType = limparString(event.type, 80);
  const obj = lerObjeto(event.data?.object);
  if (!eventType || !obj) return null;

  const metadata = lerObjeto(obj.metadata) || {};
  const eventCreatedIso = unixSegundosParaIso(event.created) || agora.toISOString();

  if (eventType === 'charge.refunded') {
    return montarAtualizacaoReembolso(obj, eventCreatedIso);
  }

  if (
    eventType === 'charge.dispute.created' ||
    eventType === 'charge.dispute.closed' ||
    eventType === 'refund.failed'
  ) {
    const metaCobranca = lerObjeto(cobranca?.metadata) || {};
    const base = {
      uid: extrairUidValido(metaCobranca.uid),
      email: extrairEmailValido(metaCobranca.email),
      status: 'canceled' as const,
      gatewayCustomerId:
        limparString(cobranca?.customer, 128) || limparString(lerObjeto(cobranca?.customer)?.id, 128),
      eventCreatedIso,
    };
    const valor = formatarCentavos(Number(obj.amount) || 0);
    if (eventType === 'refund.failed') {
      return {
        ...base,
        tipo: 'aviso',
        notes: `ATENÇÃO: o reembolso de ${valor} falhou no banco. Confira na Stripe e combine outra forma com o aluno`,
      };
    }
    const situacao = limparString(obj.status, 40) || '';
    if (eventType === 'charge.dispute.closed') {
      const desfecho =
        situacao === 'won'
          ? 'ganha: reative o acesso se for o caso'
          : situacao === 'lost'
            ? 'perdida: o valor voltou para o cliente'
            : 'encerrada sem débito: reative o acesso se for o caso';
      return { ...base, tipo: 'aviso', notes: `Contestação de ${valor} ${desfecho}` };
    }
    const motivo = MOTIVOS_CONTESTACAO[limparString(obj.reason, 60) || ''] || 'motivo não informado';
    // Consulta prévia do banco (warning_*): ainda não há débito, só avisa o admin.
    if (situacao.startsWith('warning_')) {
      return { ...base, tipo: 'aviso', notes: `Consulta do banco sobre ${valor} (${motivo}). Responda na Stripe` };
    }
    return {
      ...base,
      tipo: 'contestacao',
      notes: `Contestação de ${valor} aberta no banco (${motivo}): acesso suspenso. Responda na Stripe`,
    };
  }

  if (
    eventType === 'checkout.session.completed' ||
    eventType === 'checkout.session.async_payment_succeeded'
  ) {
    const paymentStatus = limparString(obj.payment_status, 40);
    if (paymentStatus !== 'paid' && paymentStatus !== 'no_payment_required') {
      return null;
    }

    const uid = extrairUidValido(metadata.uid) || extrairUidValido(obj.client_reference_id);
    const customerDetails = lerObjeto(obj.customer_details);
    const email =
      extrairEmailValido(metadata.email) ||
      extrairEmailValido(customerDetails?.email) ||
      extrairEmailValido(obj.customer_email);
    const planId = extrairPlano(metadata.planId);
    const duracaoMeta = Number(metadata.duracaoDias);
    const duracaoDias =
      Number.isFinite(duracaoMeta) && duracaoMeta >= 1 && duracaoMeta <= 400
        ? Math.trunc(duracaoMeta)
        : planId
          ? DURACAO_DIAS_PLANO[planId]
          : 30;
    const subscriptionId = limparString(obj.subscription, 128);
    const isPagamentoAvulso = obj.mode === 'payment' || !subscriptionId;

    return {
      tipo: 'pagamento',
      uid,
      email,
      status: 'active',
      planId,
      cancelAtPeriodEnd: false,
      gatewayCustomerId: limparString(obj.customer, 128),
      gatewaySubscriptionId: subscriptionId,
      limparGatewaySubscriptionId: isPagamentoAvulso,
      // No cartão o período começa na compra: um aviso reenviado dias depois não dá dias a mais.
      accessUntilIso: somarDiasIso(isPagamentoAvulso ? agora : new Date(eventCreatedIso), duracaoDias),
      accessUntilEstimado: !isPagamentoAvulso,
      duracaoDiasAvulso: isPagamentoAvulso ? duracaoDias : undefined,
      lastPaymentAtIso: eventCreatedIso,
      eventCreatedIso,
      notes: `Liberado automaticamente via Stripe (${eventType})`,
    };
  }

  if (eventType === 'checkout.session.async_payment_failed') {
    const uid = extrairUidValido(metadata.uid) || extrairUidValido(obj.client_reference_id);
    const customerDetails = lerObjeto(obj.customer_details);
    const email =
      extrairEmailValido(metadata.email) ||
      extrairEmailValido(customerDetails?.email) ||
      extrairEmailValido(obj.customer_email);

    return {
      tipo: 'falha',
      uid,
      email,
      status: 'past_due',
      planId: extrairPlano(metadata.planId),
      gatewayCustomerId: limparString(obj.customer, 128),
      gatewaySubscriptionId: limparString(obj.subscription, 128),
      eventCreatedIso,
      notes: 'Falha no pagamento assíncrono Stripe',
    };
  }

  if (eventType === 'invoice.payment_succeeded' || eventType === 'invoice.payment_failed') {
    const subDetails = lerObjeto(obj.subscription_details);
    const parentSubDetails = lerObjeto(lerObjeto(obj.parent)?.subscription_details);
    const linhaPrincipal = lerLinhaPrincipalFatura(obj, catalogo);
    const lineMeta = linhaPrincipal.metadata;
    const subMeta = lerObjeto(subDetails?.metadata) || lerObjeto(parentSubDetails?.metadata) || {};

    const uid =
      extrairUidValido(subMeta.uid) ||
      extrairUidValido(lineMeta.uid) ||
      extrairUidValido(metadata.uid);
    const email =
      extrairEmailValido(subMeta.email) ||
      extrairEmailValido(lineMeta.email) ||
      extrairEmailValido(obj.customer_email);
    const planId =
      linhaPrincipal.planId ||
      extrairPlano(subMeta.planId) ||
      extrairPlano(lineMeta.planId) ||
      extrairPlano(metadata.planId);
    const gatewaySubscriptionId =
      limparString(obj.subscription, 128) ||
      limparString(parentSubDetails?.subscription, 128);

    if (eventType === 'invoice.payment_succeeded') {
      const periodEndIso =
        linhaPrincipal.periodEndIso ||
        somarDiasIso(agora, planId ? DURACAO_DIAS_PLANO[planId] : 30);

      return {
        tipo: 'pagamento',
        uid,
        email,
        status: 'active',
        planId,
        gatewayCustomerId: limparString(obj.customer, 128),
        gatewaySubscriptionId,
        accessUntilIso: periodEndIso,
        lastPaymentAtIso: eventCreatedIso,
        eventCreatedIso,
        notes: 'Fatura Stripe paga e renovada automaticamente',
      };
    }

    return {
      tipo: 'falha',
      uid,
      email,
      status: 'past_due',
      primeiraCobranca: limparString(obj.billing_reason, 40) === 'subscription_create',
      gatewayCustomerId: limparString(obj.customer, 128),
      gatewaySubscriptionId,
      eventCreatedIso,
      notes: 'Falha na cobrança do cartão. A Stripe vai tentar de novo',
    };
  }

  if (
    eventType === 'customer.subscription.created' ||
    eventType === 'customer.subscription.updated' ||
    eventType === 'customer.subscription.deleted'
  ) {
    const status =
      eventType === 'customer.subscription.deleted'
        ? 'canceled'
        : mapearStatusSubStripe(limparString(obj.status, 40));
    if (!status) return null;

    const items = lerObjeto(obj.items);
    const firstItem = Array.isArray(items?.data) ? lerObjeto(items.data[0]) : undefined;
    const periodEndIso =
      unixSegundosParaIso(obj.current_period_end) ||
      unixSegundosParaIso(firstItem?.current_period_end);
    const periodStartIso =
      unixSegundosParaIso(obj.current_period_start) ||
      unixSegundosParaIso(firstItem?.current_period_start);
    // Assinatura "ativa" não prova pagamento: só garante a folga até a fatura do ciclo ser paga.
    let accessUntilIso: string | undefined;
    if (status === 'trialing') {
      accessUntilIso = periodEndIso;
    } else if (status === 'active' && periodStartIso && periodEndIso) {
      accessUntilIso = menorIso(
        somarDiasIso(new Date(periodStartIso), DIAS_TOLERANCIA_RENOVACAO),
        periodEndIso
      );
    }
    const renovacaoDesligada = obj.cancel_at_period_end === true || Number(obj.cancel_at) > 0;
    const planoMetadata = extrairPlano(metadata.planId);
    const planoPreco = extrairPlanoDePrecoStripe(firstItem?.price ?? firstItem?.plan, undefined, catalogo);
    const planId = planoPreco || planoMetadata;

    return {
      tipo: 'assinatura',
      uid: extrairUidValido(metadata.uid),
      email: extrairEmailValido(metadata.email),
      status,
      planId,
      cancelAtPeriodEnd: status !== 'canceled' && renovacaoDesligada,
      primeiraCobranca: ['incomplete', 'incomplete_expired'].includes(limparString(obj.status, 40) || ''),
      planoMetadataDesatualizado:
        eventType !== 'customer.subscription.deleted' && Boolean(planoPreco && planoPreco !== planoMetadata),
      gatewayCustomerId: limparString(obj.customer, 128),
      gatewaySubscriptionId: limparString(obj.id, 128),
      accessUntilIso,
      eventCreatedIso,
      notes:
        status === 'canceled'
          ? 'Assinatura encerrada na Stripe'
          : renovacaoDesligada
            ? 'Renovação automática desligada'
            : `Assinatura sincronizada via Stripe (${eventType})`,
    };
  }

  return null;
}

export function resolverUrlBaseAppSeguro(
  reqOrigin: unknown,
  reqHost: unknown,
  envAppUrl: unknown
): string {
  const sanitizar = (raw: unknown): URL | null => {
    if (typeof raw !== 'string') return null;
    const limpa = raw.trim();
    if (!limpa || limpa.length > 2048) return null;
    try {
      const parsed = new URL(limpa);
      if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') return null;
      return parsed;
    } catch {
      return null;
    }
  };

  const envParsed = sanitizar(envAppUrl);
  if (envParsed) {
    return envParsed.origin;
  }

  const originParsed = sanitizar(reqOrigin);
  if (originParsed) {
    const hostHeader = typeof reqHost === 'string' ? reqHost.trim().toLowerCase() : '';
    const isLocalhost =
      originParsed.hostname === 'localhost' || originParsed.hostname === '127.0.0.1';
    if (isLocalhost || (hostHeader && originParsed.host.toLowerCase() === hostHeader)) {
      return originParsed.origin;
    }
  }

  return 'http://localhost:3000';
}

export interface FirestoreDocFields {
  gatewayCustomerId?: { stringValue?: string };
  planId?: { stringValue?: string };
  status?: { stringValue?: string };
  gatewayProvider?: { stringValue?: string };
  gatewaySubscriptionId?: { stringValue?: string };
  accessUntil?: { timestampValue?: string };
  trialEndsAt?: { timestampValue?: string };
  lastPaymentAt?: { timestampValue?: string };
  updatedAt?: { timestampValue?: string };
  cancelAtPeriodEnd?: { booleanValue?: boolean };
  refundRequestedAt?: { timestampValue?: string };
  email?: { stringValue?: string };
}

export function devePreservarAssinaturaManualPermanente(fields?: FirestoreDocFields): boolean {
  if (!fields || fields.status?.stringValue !== 'active') return false;
  if (fields.planId?.stringValue === 'vitalicio') return true;
  if (fields.gatewayProvider?.stringValue === 'manual_admin') {
    const ts = fields.accessUntil?.timestampValue;
    if (ts) {
      const d = new Date(ts);
      if (!Number.isNaN(d.getTime()) && d.getUTCFullYear() >= 2090) return true;
    }
  }
  return false;
}

export interface DecisaoWebhook {
  aplicar: boolean;
  reason?: string;
  preservarAccessUntilExistente?: boolean;
  preservarLastPaymentAtExistente?: boolean;
  accessUntilCalculadoIso?: string;
  /** Troca o status do evento: cancelar com período pago mantém o acesso ativo. */
  statusFinal?: StatusAssinaturaWebhook;
  notaFinal?: string;
  /** Registra só a anotação, sem mexer em acesso, plano ou renovação. */
  somenteNota?: boolean;
  limparGatewaySubscriptionId?: boolean;
  /** Recorrência que o servidor deve encerrar na Stripe antes de gravar. */
  cancelarAssinaturaId?: string;
}

function lerMs(campo?: { timestampValue?: string }): number {
  return campo?.timestampValue ? new Date(campo.timestampValue).getTime() : NaN;
}

function dataPtBr(iso: string): string {
  return new Date(iso).toLocaleDateString('pt-BR', { timeZone: 'America/Sao_Paulo' });
}

/** Reembolso total encerra o que foi pago; parcial, antigo ou de quem tem cortesia vira só anotação. */
function avaliarReembolso(
  atualizacao: AtualizacaoAssinaturaStripe,
  reembolso: DadosReembolsoStripe,
  existente: FirestoreDocFields,
  agora: Date
): DecisaoWebhook {
  const status = existente.status?.stringValue || '';
  const nota = (texto: string): DecisaoWebhook => ({ aplicar: true, somenteNota: true, notaFinal: texto });
  const valor = formatarCentavos(reembolso.reembolsadoCentavos);

  if (!reembolso.total) return nota(atualizacao.notes);
  if (existente.gatewayProvider?.stringValue === 'manual_admin' && status === 'active') {
    return nota(`Reembolso total de ${valor}: acesso de cortesia mantido`);
  }
  if (status !== 'active' && status !== 'past_due') {
    return nota(`Reembolso total de ${valor}: a conta já estava sem plano pago`);
  }

  const assinaturaId = existente.gatewaySubscriptionId?.stringValue || '';
  const cancelarAssinaturaId = /^sub_[a-zA-Z0-9_]+$/.test(assinaturaId) ? assinaturaId : undefined;
  const cobradoMs = Date.parse(reembolso.cobradoEmIso);
  const encerrar: DecisaoWebhook = {
    aplicar: true,
    statusFinal: 'canceled',
    accessUntilCalculadoIso: agora.toISOString(),
    cancelarAssinaturaId,
  };

  if (reembolso.deAssinatura) {
    const ultimoPagamentoMs = lerMs(existente.lastPaymentAt);
    const cobrancaAntiga = Number.isFinite(ultimoPagamentoMs) && ultimoPagamentoMs - cobradoMs > 60 * 60 * 1000;
    return cobrancaAntiga
      ? nota(`Reembolso de ${valor} de uma cobrança antiga: acesso atual mantido`)
      : encerrar;
  }

  if (cancelarAssinaturaId && status === 'active') {
    return nota(`Reembolso de ${valor} de um Pix: acesso mantido pela assinatura no cartão`);
  }

  const plano = extrairPlano(existente.planId?.stringValue);
  const dias = reembolso.duracaoDias ?? (plano ? DURACAO_DIAS_PLANO[plano] : 30);
  if (cobradoMs + dias * MS_POR_DIA <= agora.getTime()) {
    return nota(`Reembolso de ${valor} de um Pix antigo: acesso atual mantido`);
  }
  const novoFimMs = lerMs(existente.accessUntil) - dias * MS_POR_DIA;
  if (!Number.isFinite(novoFimMs) || novoFimMs <= agora.getTime()) return encerrar;
  const novoFimIso = new Date(novoFimMs).toISOString();
  return {
    aplicar: true,
    statusFinal: 'active',
    accessUntilCalculadoIso: novoFimIso,
    notaFinal: `Reembolso total de ${valor}: ${dias} dias retirados. Acesso até ${dataPtBr(novoFimIso)}`,
  };
}

export function avaliarAplicacaoWebhook(
  atualizacao: AtualizacaoAssinaturaStripe,
  existingFields?: FirestoreDocFields,
  agora: Date = new Date()
): DecisaoWebhook {
  const permanente = devePreservarAssinaturaManualPermanente(existingFields);

  if (atualizacao.tipo === 'aviso') return { aplicar: true, somenteNota: true };
  if (atualizacao.reembolso) {
    return permanente
      ? { aplicar: true, somenteNota: true, notaFinal: 'Reembolso registrado: acesso permanente mantido' }
      : avaliarReembolso(atualizacao, atualizacao.reembolso, existingFields || {}, agora);
  }
  if (permanente) {
    return { aplicar: false, reason: 'preserved_permanent_manual' };
  }

  const existingStatus = existingFields?.status?.stringValue || '';
  const existingActive = existingStatus === 'active' || existingStatus === 'past_due';
  const existingTrial = existingStatus === 'trial' || existingStatus === 'trialing';
  const existingTrialEndsMs = lerMs(existingFields?.trialEndsAt);
  const existingAccessUntilMs = lerMs(existingFields?.accessUntil);
  const existingAccessFuture =
    Number.isFinite(existingAccessUntilMs) && existingAccessUntilMs > agora.getTime();
  const existingTrialFuture =
    existingTrial &&
    ((Number.isFinite(existingTrialEndsMs) && existingTrialEndsMs > agora.getTime()) ||
      existingAccessFuture);
  const existingSubId = existingFields?.gatewaySubscriptionId?.stringValue || '';
  const existingIsStripe = existingFields?.gatewayProvider?.stringValue === 'stripe';
  const existingLastPayMs = lerMs(existingFields?.lastPaymentAt);
  const existingUpdatedAtMs = lerMs(existingFields?.updatedAt);
  const eventMs = new Date(atualizacao.eventCreatedIso).getTime();
  const eventoAnteriorAoRegistro =
    Number.isFinite(existingUpdatedAtMs) && Number.isFinite(eventMs) && eventMs <= existingUpdatedAtMs;

  if (atualizacao.tipo === 'contestacao') {
    if (existingFields?.gatewayProvider?.stringValue === 'manual_admin' && existingStatus === 'active') {
      return { aplicar: true, somenteNota: true };
    }
    return {
      aplicar: true,
      statusFinal: 'canceled',
      accessUntilCalculadoIso: new Date(
        Math.min(agora.getTime(), Number.isFinite(existingAccessUntilMs) ? existingAccessUntilMs : Infinity)
      ).toISOString(),
      cancelarAssinaturaId: /^sub_[a-zA-Z0-9_]+$/.test(existingSubId) ? existingSubId : undefined,
    };
  }

  if (
    atualizacao.status === 'active' &&
    existingStatus === 'canceled' &&
    atualizacao.gatewaySubscriptionId &&
    existingSubId === atualizacao.gatewaySubscriptionId &&
    eventoAnteriorAoRegistro
  ) {
    return { aplicar: false, reason: 'stale_activation_after_cancel' };
  }

  // Renovação já encerrada com o período pago mantido: aviso atrasado não religa a recorrência.
  if (
    atualizacao.tipo === 'assinatura' &&
    atualizacao.status === 'active' &&
    existingActive &&
    existingIsStripe &&
    !existingSubId &&
    eventoAnteriorAoRegistro
  ) {
    return { aplicar: false, reason: 'stale_subscription_event' };
  }

  if (atualizacao.status === 'past_due' || atualizacao.status === 'canceled') {
    if (existingTrialFuture && (!existingSubId || existingSubId !== atualizacao.gatewaySubscriptionId)) {
      return { aplicar: false, reason: 'preserved_active_trial' };
    }
    if (atualizacao.primeiraCobranca) {
      return { aplicar: false, reason: 'first_payment_not_completed' };
    }
    if (existingActive) {
      if (
        atualizacao.gatewaySubscriptionId &&
        existingAccessFuture &&
        existingSubId !== atualizacao.gatewaySubscriptionId
      ) {
        return { aplicar: false, reason: 'stale_different_subscription' };
      }
      if (
        atualizacao.status === 'past_due' &&
        Number.isFinite(existingLastPayMs) &&
        Number.isFinite(eventMs) &&
        existingLastPayMs >= eventMs
      ) {
        return { aplicar: false, reason: 'stale_failure_after_payment' };
      }
      // Pix que não foi pago: nada a cobrar, o período em curso continua igual.
      if (atualizacao.status === 'past_due' && existingAccessFuture && !atualizacao.gatewaySubscriptionId) {
        return { aplicar: false, reason: 'preserved_paid_period' };
      }
      // Cancelar encerra a renovação, não o que já foi pago.
      if (atualizacao.status === 'canceled' && existingStatus === 'active' && existingAccessFuture) {
        return {
          aplicar: true,
          statusFinal: 'active',
          preservarAccessUntilExistente: true,
          limparGatewaySubscriptionId: true,
          notaFinal: `Renovação encerrada: acesso mantido até ${dataPtBr(new Date(existingAccessUntilMs).toISOString())}`,
        };
      }
    }
    return {
      aplicar: true,
      accessUntilCalculadoIso:
        atualizacao.status === 'canceled' && existingAccessFuture ? agora.toISOString() : undefined,
    };
  }

  const preservarAccessUntilExistente = Boolean(
    existingActive && existingAccessFuture && !atualizacao.duracaoDiasAvulso && (
      (atualizacao.accessUntilEstimado && existingSubId === atualizacao.gatewaySubscriptionId) ||
      (atualizacao.accessUntilIso && Date.parse(atualizacao.accessUntilIso) < existingAccessUntilMs)
    )
  );

  const incomingLastPayMs = atualizacao.lastPaymentAtIso
    ? new Date(atualizacao.lastPaymentAtIso).getTime()
    : NaN;
  const preservarLastPaymentAtExistente = Boolean(
    existingIsStripe &&
      Number.isFinite(existingLastPayMs) &&
      Number.isFinite(incomingLastPayMs) &&
      existingLastPayMs >= incomingLastPayMs
  );

  const accessUntilCalculadoIso =
    atualizacao.duracaoDiasAvulso &&
    existingActive &&
    existingAccessFuture &&
    existingFields?.planId?.stringValue !== 'trial'
      ? somarDiasIso(new Date(existingAccessUntilMs), atualizacao.duracaoDiasAvulso)
      : undefined;

  return {
    aplicar: true,
    preservarAccessUntilExistente,
    preservarLastPaymentAtExistente,
    accessUntilCalculadoIso,
  };
}

let cachedToken: { token: string; expiresAt: number; projectId: string } | null = null;

async function obterAccessTokenGoogle(config: FirestoreRestConfig): Promise<string> {
  const sa = JSON.parse(config.serviceAccountJson) as {
    project_id?: string;
    client_email?: string;
    private_key?: string;
    token_uri?: string;
  };

  if (sa.project_id !== config.projectId) {
    throw new Error(
      `Projeto Firebase incompatível na credencial (${sa.project_id || 'desconhecido'} !== ${config.projectId}).`
    );
  }
  if (!sa.client_email || !sa.private_key) {
    throw new Error('Credencial de conta de serviço Firebase incompleta.');
  }

  const agoraMs = Date.now();
  if (cachedToken && cachedToken.projectId === config.projectId && agoraMs < cachedToken.expiresAt) {
    return cachedToken.token;
  }

  const nowSec = Math.floor(agoraMs / 1000);
  const tokenUri = sa.token_uri || 'https://oauth2.googleapis.com/token';
  const header = Buffer.from(JSON.stringify({ alg: 'RS256', typ: 'JWT' })).toString('base64url');
  const claim = Buffer.from(
    JSON.stringify({
      iss: sa.client_email,
      scope: 'https://www.googleapis.com/auth/datastore',
      aud: tokenUri,
      exp: nowSec + 3600,
      iat: nowSec,
    })
  ).toString('base64url');
  const signature = crypto
    .createSign('RSA-SHA256')
    .update(`${header}.${claim}`)
    .sign(sa.private_key, 'base64url');

  const resp = await fetch(tokenUri, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer',
      assertion: `${header}.${claim}.${signature}`,
    }),
  });
  const data = (await resp.json()) as { access_token?: string; expires_in?: number };
  if (!resp.ok || !data.access_token) {
    throw new Error(`Falha ao obter token OAuth Firebase (HTTP ${resp.status}).`);
  }

  cachedToken = {
    token: data.access_token,
    expiresAt: agoraMs + Math.max(300, (data.expires_in || 3600) - 300) * 1000,
    projectId: config.projectId,
  };
  return data.access_token;
}

async function localizarUidPorCampoFirestore(
  baseDocsUrl: string,
  accessToken: string,
  fieldPath: string,
  value: string
): Promise<string | undefined> {
  const resp = await fetch(`${baseDocsUrl}:runQuery`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      structuredQuery: {
        from: [{ collectionId: 'subscriptions' }],
        where: {
          fieldFilter: {
            field: { fieldPath },
            op: 'EQUAL',
            value: { stringValue: value },
          },
        },
        limit: 1,
      },
    }),
  });
  if (!resp.ok) return undefined;
  const rows = (await resp.json()) as { document?: { name?: string } }[];
  const docName = rows?.[0]?.document?.name;
  return docName ? docName.split('/').pop() : undefined;
}

export interface OpcoesGravacaoAssinatura {
  /** Encerra a recorrência na Stripe. Se falhar, nada é gravado e a Stripe reenvia o evento. */
  cancelarAssinaturaStripe?: (assinaturaId: string) => Promise<void>;
}

export interface ResultadoGravacaoAssinatura {
  synced: boolean;
  uid?: string;
  reason?: string;
}

export async function sincronizarAssinaturaFirestoreViaRest(
  atualizacao: AtualizacaoAssinaturaStripe,
  config: FirestoreRestConfig,
  opcoes: OpcoesGravacaoAssinatura = {}
): Promise<ResultadoGravacaoAssinatura> {
  const accessToken = await obterAccessTokenGoogle(config);
  return gravarAssinatura(atualizacao, config, accessToken, opcoes);
}

const MAX_TENTATIVAS_GRAVACAO = 4;

export async function gravarAssinatura(
  atualizacao: AtualizacaoAssinaturaStripe,
  config: Pick<FirestoreRestConfig, 'projectId' | 'databaseId'>,
  accessToken: string,
  opcoes: OpcoesGravacaoAssinatura = {}
): Promise<ResultadoGravacaoAssinatura> {
  if (!atualizacao.comprovanteId) throw new Error('Evento sem identificação.');
  const baseDocsUrl = `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(
    config.projectId
  )}/databases/${encodeURIComponent(config.databaseId)}/documents`;

  let uid = atualizacao.uid;
  if (!uid && atualizacao.gatewaySubscriptionId) {
    uid = await localizarUidPorCampoFirestore(
      baseDocsUrl,
      accessToken,
      'gatewaySubscriptionId',
      atualizacao.gatewaySubscriptionId
    );
  }
  if (!uid && atualizacao.gatewayCustomerId) {
    uid = await localizarUidPorCampoFirestore(
      baseDocsUrl,
      accessToken,
      'gatewayCustomerId',
      atualizacao.gatewayCustomerId
    );
  }
  if (!uid) {
    return { synced: false, reason: 'uid_not_found' };
  }

  // Dois eventos do mesmo aluno podem chegar juntos: relê e reavalia em vez de sobrescrever.
  for (let tentativa = 1; ; tentativa++) {
    const resultado = await tentarGravarAssinatura(atualizacao, uid, config, baseDocsUrl, accessToken, opcoes);
    if (resultado !== 'conflito') return resultado;
    if (tentativa >= MAX_TENTATIVAS_GRAVACAO) {
      throw new Error('Assinatura alterada ao mesmo tempo por outro evento.');
    }
  }
}

async function tentarGravarAssinatura(
  atualizacao: AtualizacaoAssinaturaStripe,
  uid: string,
  config: Pick<FirestoreRestConfig, 'projectId' | 'databaseId'>,
  baseDocsUrl: string,
  accessToken: string,
  opcoes: OpcoesGravacaoAssinatura
): Promise<ResultadoGravacaoAssinatura | 'conflito'> {
  const docName = `projects/${config.projectId}/databases/${config.databaseId}/documents/subscriptions/${uid}`;
  const existingResp = await fetch(`${baseDocsUrl}/subscriptions/${encodeURIComponent(uid)}`, {
    headers: { Authorization: `Bearer ${accessToken}` },
  });

  if (!existingResp.ok && existingResp.status !== 404) {
    const errText = await existingResp.text().catch(() => '');
    throw new Error(
      `Erro ao ler assinatura existente no Firestore (HTTP ${existingResp.status}): ${errText.slice(0, 200)}`
    );
  }

  const exists = existingResp.status !== 404;
  let existingUpdateTime: string | undefined;
  let decisao: DecisaoWebhook = { aplicar: true };
  if (exists) {
    const existingDoc = (await existingResp.json()) as {
      fields?: FirestoreDocFields;
      updateTime?: string;
    };
    existingUpdateTime = existingDoc.updateTime;
    decisao = avaliarAplicacaoWebhook(atualizacao, existingDoc.fields);
    if (!decisao.aplicar) {
      return { synced: false, uid, reason: decisao.reason };
    }
    if (decisao.cancelarAssinaturaId && opcoes.cancelarAssinaturaStripe) {
      await opcoes.cancelarAssinaturaStripe(decisao.cancelarAssinaturaId);
    }
  } else if (atualizacao.tipo === 'reembolso' || atualizacao.tipo === 'contestacao' || atualizacao.tipo === 'aviso') {
    return { synced: false, uid, reason: 'subscription_not_found' };
  }

  const agoraIso = new Date().toISOString();
  const fields: Record<string, { stringValue?: string; timestampValue?: string; booleanValue?: boolean }> = {
    notes: { stringValue: (decisao.notaFinal || atualizacao.notes).slice(0, 300) },
  };

  if (!decisao.somenteNota) {
    fields.status = { stringValue: decisao.statusFinal || atualizacao.status };
    fields.gatewayProvider = { stringValue: 'stripe' };
    if (atualizacao.planId) {
      fields.planId = { stringValue: atualizacao.planId };
    }
    if (atualizacao.gatewayCustomerId) {
      fields.gatewayCustomerId = { stringValue: atualizacao.gatewayCustomerId };
    }
    if (atualizacao.limparGatewaySubscriptionId || decisao.limparGatewaySubscriptionId) {
      fields.gatewaySubscriptionId = { stringValue: '' };
    } else if (atualizacao.gatewaySubscriptionId) {
      fields.gatewaySubscriptionId = { stringValue: atualizacao.gatewaySubscriptionId };
    }
    const accessUntilFinalIso = decisao.accessUntilCalculadoIso || atualizacao.accessUntilIso;
    if (accessUntilFinalIso && !decisao.preservarAccessUntilExistente) {
      fields.accessUntil = { timestampValue: accessUntilFinalIso };
    }
    if (atualizacao.lastPaymentAtIso && !decisao.preservarLastPaymentAtExistente) {
      fields.lastPaymentAt = { timestampValue: atualizacao.lastPaymentAtIso };
    }
    if (decisao.limparGatewaySubscriptionId || fields.status.stringValue === 'canceled') {
      fields.cancelAtPeriodEnd = { booleanValue: false };
    } else if (atualizacao.cancelAtPeriodEnd !== undefined) {
      fields.cancelAtPeriodEnd = { booleanValue: atualizacao.cancelAtPeriodEnd };
    }
  }

  const updateTransforms: { fieldPath: string; setToServerValue: 'REQUEST_TIME' }[] = [
    { fieldPath: 'updatedAt', setToServerValue: 'REQUEST_TIME' },
  ];

  if (!exists) {
    if (!atualizacao.email) {
      return { synced: false, uid, reason: 'missing_email_for_create' };
    }
    fields.uid = { stringValue: uid };
    fields.email = { stringValue: atualizacao.email };
    if (!fields.planId) fields.planId = { stringValue: 'mensal' };
    if (!fields.accessUntil) fields.accessUntil = { timestampValue: agoraIso };
    fields.trialEndsAt = { timestampValue: agoraIso };
    updateTransforms.push({ fieldPath: 'createdAt', setToServerValue: 'REQUEST_TIME' });
  }

  const currentDocument =
    exists && existingUpdateTime
      ? { updateTime: existingUpdateTime }
      : exists
        ? { exists: true }
        : { exists: false };

  // O pedido do aluno sai da fila quando o dinheiro volta: campo na máscara e sem valor é apagado.
  const camposApagados = atualizacao.reembolso?.total ? ['refundRequestedAt', 'refundRequestReason'] : [];

  const recibo = `stripeReceipts/${atualizacao.comprovanteId}`;
  const commitResp = await fetch(`${baseDocsUrl}:commit`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      writes: [
        {
          update: {
            name: `projects/${config.projectId}/databases/${config.databaseId}/documents/${recibo}`,
            fields: { receivedAt: { timestampValue: agoraIso } },
          },
          currentDocument: { exists: false },
        },
        {
          update: {
            name: docName,
            fields,
          },
          updateMask: {
            fieldPaths: [...Object.keys(fields), ...camposApagados],
          },
          updateTransforms,
          currentDocument,
        },
      ],
    }),
  });

  if (!commitResp.ok) {
    const confirmado = await fetch(`${baseDocsUrl}/${recibo}`, {
      headers: { Authorization: `Bearer ${accessToken}` },
    });
    if (confirmado.ok) return { synced: false, uid, reason: 'duplicate' };
    // 400 FAILED_PRECONDITION / 409 ABORTED: o documento mudou depois da leitura.
    if (commitResp.status === 400 || commitResp.status === 409) return 'conflito';
    throw new Error(`Erro Firestore commit (HTTP ${commitResp.status})`);
  }

  return { synced: true, uid };
}

export async function consultarAssinaturaFirestore(
  uid: string,
  config: FirestoreRestConfig
): Promise<FirestoreDocFields | undefined> {
  if (!extrairUidValido(uid)) throw new Error('Conta inválida.');
  const accessToken = await obterAccessTokenGoogle(config);
  const docUrl = `https://firestore.googleapis.com/v1/projects/${config.projectId}/databases/${config.databaseId}/documents/subscriptions/${encodeURIComponent(uid)}`;
  const resp = await fetch(docUrl, {
    headers: { Authorization: `Bearer ${accessToken}` },
  });
  if (resp.status === 404) return undefined;
  if (!resp.ok) throw new Error('Consulta de assinatura indisponível.');
  const doc = (await resp.json()) as { fields?: FirestoreDocFields };
  return doc.fields;
}

/** O mesmo cálculo de acesso da tela, com os campos lidos pelo servidor. */
export function calcularAcessoFirestore(campos: FirestoreDocFields | undefined, agora: Date = new Date()) {
  if (!campos) return calcularStatusAcesso(null, agora);
  return calcularStatusAcesso(
    {
      status: campos.status?.stringValue as StatusAssinatura | undefined,
      planId: campos.planId?.stringValue as PlanoRegistroId | undefined,
      trialEndsAt: campos.trialEndsAt?.timestampValue,
      accessUntil: campos.accessUntil?.timestampValue,
    },
    agora
  );
}

/** Nível de uso da IA. Conta sem documento ainda está em cadastro e conta como teste. */
export function definirNivelIA(
  campos: FirestoreDocFields | undefined,
  agora: Date = new Date()
): 'paid' | 'trial' | 'sem_acesso' {
  if (!campos) return 'trial';
  if (devePreservarAssinaturaManualPermanente(campos)) return 'paid';
  const { temAcesso, estado } = calcularAcessoFirestore(campos, agora);
  if (!temAcesso) return 'sem_acesso';
  return estado === 'trialing' ? 'trial' : 'paid';
}

export async function consultarTierAssinaturaFirestoreViaRest(
  uid: string,
  config: FirestoreRestConfig,
  agora: Date = new Date()
): Promise<'paid' | 'trial' | 'sem_acesso'> {
  return definirNivelIA(await consultarAssinaturaFirestore(uid, config), agora);
}

export interface EntradaExecucaoAcaoAdminRest {
  auditLogId: string;
  adminEmail: string;
  acao: AcaoAuditoriaAdmin;
  targetUid: string;
  targetEmail: string;
  dias?: number;
  planId?: PlanoStripeId;
  dataFimIso?: string;
  nota?: string;
  /** Recorrências que o servidor acabou de encerrar na Stripe. */
  recorrenciasCanceladas?: number;
  resumo: string;
  detalhes: Record<string, string | number>;
}

const DATA_PERMANENTE_ISO = '2099-12-31T23:59:59.000Z';

type CamposFirestore = Record<string, { stringValue?: string; timestampValue?: string; booleanValue?: boolean }>;

function paraValorFirestoreRest(valor: string | number): {
  stringValue?: string;
  integerValue?: string;
} {
  if (typeof valor === 'number' && Number.isFinite(valor)) {
    return { integerValue: String(Math.trunc(valor)) };
  }
  return { stringValue: String(valor).slice(0, 240) };
}

/** O que cada ação do admin grava na assinatura. `null` = a ação não se aplica a esta conta. */
export function montarCamposAcaoAdmin(
  entrada: EntradaExecucaoAcaoAdminRest,
  existente: FirestoreDocFields,
  agora: Date
): { campos: CamposFirestore; apagar?: string[] } | { recusa: string } {
  const status = existente.status?.stringValue || '';
  const plano = existente.planId?.stringValue || 'trial';
  const fimMs = lerMs(existente.accessUntil);
  const vigente = Number.isFinite(fimMs) && fimMs > agora.getTime();
  const comRecorrencia =
    (status === 'active' || status === 'past_due') && Boolean(existente.gatewaySubscriptionId?.stringValue);
  const canceladas = entrada.recorrenciasCanceladas || 0;
  const nota = (texto: string) => ({ stringValue: texto.slice(0, 300) });

  switch (entrada.acao) {
    case 'EXTEND_DAYS': {
      const dias = Math.max(1, Math.min(3650, Math.trunc(entrada.dias || 1)));
      const fim = { timestampValue: new Date((vigente ? fimMs : agora.getTime()) + dias * MS_POR_DIA).toISOString() };
      if (plano === 'trial') {
        return { campos: { status: { stringValue: 'trialing' }, accessUntil: fim, trialEndsAt: fim, notes: nota(`Estendido +${dias} dias pelo admin`) } };
      }
      const pagamentoPendente = status === 'past_due' && comRecorrencia;
      return {
        campos: {
          status: { stringValue: pagamentoPendente ? 'past_due' : 'active' },
          accessUntil: fim,
          // Dias dados a quem já não pagava são cortesia, não receita.
          ...(status !== 'active' && !pagamentoPendente
            ? { gatewayProvider: { stringValue: 'manual_admin' }, gatewaySubscriptionId: { stringValue: '' } }
            : {}),
          notes: nota(`Estendido +${dias} dias pelo admin`),
        },
      };
    }
    case 'GRANT_PLAN':
    case 'GRANT_CUSTOM_DATE': {
      if (comRecorrencia) return { recusa: 'has_active_recurrence' };
      const planId = entrada.planId || 'mensal';
      const pagoVigente = vigente && status === 'active' && plano !== 'trial';
      const fimPlano = agora.getTime() + DURACAO_DIAS_PLANO[planId] * MS_POR_DIA;
      return {
        campos: {
          status: { stringValue: 'active' },
          planId: { stringValue: planId },
          gatewayProvider: { stringValue: 'manual_admin' },
          gatewaySubscriptionId: { stringValue: '' },
          cancelAtPeriodEnd: { booleanValue: false },
          accessUntil: {
            timestampValue:
              entrada.acao === 'GRANT_CUSTOM_DATE'
                ? entrada.dataFimIso || agora.toISOString()
                // Liberar um plano nunca encurta o prazo que o aluno já tem.
                : new Date(pagoVigente ? Math.max(fimPlano, fimMs) : fimPlano).toISOString(),
          },
          notes: nota(entrada.acao === 'GRANT_PLAN' ? `Liberado manualmente (${planId})` : entrada.nota || `Cortesia ${planId}`),
        },
      };
    }
    case 'GRANT_PERMANENT':
      return {
        campos: {
          status: { stringValue: 'active' },
          planId: { stringValue: 'vitalicio' },
          gatewayProvider: { stringValue: 'manual_admin' },
          gatewaySubscriptionId: { stringValue: '' },
          cancelAtPeriodEnd: { booleanValue: false },
          accessUntil: { timestampValue: DATA_PERMANENTE_ISO },
          notes: nota(
            canceladas > 0
              ? 'Acesso permanente (cortesia; recorrência no cartão cancelada)'
              : 'Acesso permanente (cortesia; sem recorrência ativa)'
          ),
        },
      };
    case 'BLOCK_ACCESS':
      return {
        campos: {
          status: { stringValue: 'expired' },
          gatewaySubscriptionId: { stringValue: '' },
          cancelAtPeriodEnd: { booleanValue: false },
          accessUntil: { timestampValue: new Date(agora.getTime() - 1000).toISOString() },
          notes: nota(
            canceladas > 0
              ? 'Acesso bloqueado pelo admin e recorrência no cartão cancelada'
              : 'Acesso bloqueado pelo admin'
          ),
        },
      };
    case 'CANCEL_STRIPE': {
      // Em atraso não há período pago a preservar: a folga acaba junto com a recorrência.
      const encerrar = status === 'past_due';
      return {
        campos: {
          gatewaySubscriptionId: { stringValue: '' },
          cancelAtPeriodEnd: { booleanValue: false },
          ...(encerrar
            ? { status: { stringValue: 'canceled' }, accessUntil: { timestampValue: agora.toISOString() } }
            : {}),
          notes: nota(
            canceladas === 0
              ? 'Verificação na Stripe: nenhuma recorrência ativa'
              : encerrar || !vigente
                ? 'Recorrência cancelada pelo admin'
                : `Recorrência cancelada pelo admin: acesso mantido até ${dataPtBr(new Date(fimMs).toISOString())}`
          ),
        },
      };
    }
    case 'CLOSE_REFUND_REQUEST':
      return {
        campos: { notes: nota('Pedido de reembolso encerrado pelo admin') },
        apagar: ['refundRequestedAt', 'refundRequestReason'],
      };
    default:
      return { campos: {} };
  }
}

export async function executarAcaoAdminFirestoreViaRest(
  entrada: EntradaExecucaoAcaoAdminRest,
  config: FirestoreRestConfig,
  agora: Date = new Date()
): Promise<{ applied: boolean; reason?: string }> {
  if (!extrairUidValido(entrada.targetUid) || !extrairUidValido(entrada.auditLogId)) {
    return { applied: false, reason: 'invalid_id' };
  }
  const accessToken = await obterAccessTokenGoogle(config);
  const raiz = `projects/${config.projectId}/databases/${config.databaseId}/documents`;
  const baseDocsUrl = `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(
    config.projectId
  )}/databases/${encodeURIComponent(config.databaseId)}/documents`;
  const cabecalhos = { Authorization: `Bearer ${accessToken}`, 'Content-Type': 'application/json' };

  const detalhesFields: Record<string, { stringValue?: string; integerValue?: string }> = {};
  for (const [chave, val] of Object.entries(entrada.detalhes).slice(0, 10)) {
    detalhesFields[chave] = paraValorFirestoreRest(val);
  }
  const auditoria = {
    update: {
      name: `${raiz}/admin_audit_logs/${entrada.auditLogId}`,
      fields: {
        acao: { stringValue: entrada.acao },
        adminEmail: { stringValue: entrada.adminEmail.toLowerCase() },
        targetUid: { stringValue: entrada.targetUid },
        targetEmail: { stringValue: entrada.targetEmail.toLowerCase() },
        resumo: { stringValue: entrada.resumo.slice(0, 240) },
        origem: { stringValue: 'server_firestore' },
        detalhes: { mapValue: { fields: detalhesFields } },
      },
    },
    updateTransforms: [{ fieldPath: 'createdAt', setToServerValue: 'REQUEST_TIME' }],
    currentDocument: { exists: false },
  };
  const gravar = (writes: unknown[]) =>
    fetch(`${baseDocsUrl}:commit`, { method: 'POST', headers: cabecalhos, body: JSON.stringify({ writes }) });

  // Reembolso já aconteceu na Stripe e a nota fica fora da assinatura: só registra.
  if (entrada.acao === 'REFUND' || entrada.acao === 'UPDATE_NOTE') {
    const writes: unknown[] = [auditoria];
    if (entrada.acao === 'UPDATE_NOTE') {
      writes.push({
        update: {
          name: `${raiz}/adminNotes/${entrada.targetUid}`,
          fields: { uid: { stringValue: entrada.targetUid }, nota: { stringValue: (entrada.nota || '').slice(0, 300) } },
        },
        updateTransforms: [{ fieldPath: 'updatedAt', setToServerValue: 'REQUEST_TIME' }],
      });
    }
    const resp = await gravar(writes);
    if (!resp.ok) throw new Error(`Erro Firestore commit admin (HTTP ${resp.status})`);
    return { applied: true };
  }

  // Cancelar na Stripe dispara um webhook que pode gravar no meio do caminho: relê e tenta de novo.
  for (let tentativa = 1; ; tentativa++) {
    const existingResp = await fetch(`${baseDocsUrl}/subscriptions/${encodeURIComponent(entrada.targetUid)}`, {
      headers: { Authorization: `Bearer ${accessToken}` },
    });
    if (existingResp.status === 404) return { applied: false, reason: 'subscription_not_found' };
    if (!existingResp.ok) {
      throw new Error(`Erro ao ler assinatura no Firestore (HTTP ${existingResp.status})`);
    }
    const existingDoc = (await existingResp.json()) as { fields?: FirestoreDocFields; updateTime?: string };
    const montagem = montarCamposAcaoAdmin(entrada, existingDoc.fields || {}, agora);
    if ('recusa' in montagem) return { applied: false, reason: montagem.recusa };

    const commitResp = await gravar([
      {
        update: { name: `${raiz}/subscriptions/${entrada.targetUid}`, fields: montagem.campos },
        updateMask: { fieldPaths: [...Object.keys(montagem.campos), ...(montagem.apagar || [])] },
        updateTransforms: [{ fieldPath: 'updatedAt', setToServerValue: 'REQUEST_TIME' }],
        currentDocument: existingDoc.updateTime ? { updateTime: existingDoc.updateTime } : { exists: true },
      },
      auditoria,
    ]);
    if (commitResp.ok) return { applied: true };
    const conflito = commitResp.status === 400 || commitResp.status === 409;
    if (!conflito || tentativa >= MAX_TENTATIVAS_GRAVACAO) {
      throw new Error(`Erro Firestore commit admin (HTTP ${commitResp.status})`);
    }
  }
}

/** Pedido de reembolso feito pelo aluno (texto) ou retirado por ele (null). */
export async function registrarPedidoReembolso(
  uid: string,
  motivo: string | null,
  config: FirestoreRestConfig
): Promise<void> {
  if (!extrairUidValido(uid)) throw new Error('Conta inválida.');
  const accessToken = await obterAccessTokenGoogle(config);
  const url = new URL(
    `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(config.projectId)}/databases/${encodeURIComponent(
      config.databaseId
    )}/documents/subscriptions/${encodeURIComponent(uid)}`
  );
  url.searchParams.append('updateMask.fieldPaths', 'refundRequestedAt');
  url.searchParams.append('updateMask.fieldPaths', 'refundRequestReason');
  url.searchParams.set('currentDocument.exists', 'true');
  const fields =
    motivo === null
      ? {}
      : {
          refundRequestedAt: { timestampValue: new Date().toISOString() },
          refundRequestReason: { stringValue: motivo.slice(0, 300) },
        };
  const resp = await fetch(url, {
    method: 'PATCH',
    headers: { Authorization: `Bearer ${accessToken}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ fields }),
  });
  if (!resp.ok) throw new Error(`Erro ao registrar pedido de reembolso (HTTP ${resp.status})`);
}
