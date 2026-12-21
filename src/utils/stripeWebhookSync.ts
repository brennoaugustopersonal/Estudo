import crypto from 'crypto';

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

export interface AtualizacaoAssinaturaStripe {
  comprovanteId?: string;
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
}

export interface FirestoreRestConfig {
  projectId: string;
  databaseId: string;
  serviceAccountJson: string;
}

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
  catalogo?: CatalogoPlanosStripe | null
): AtualizacaoAssinaturaStripe | null {
  const dados = interpretarEvento(event, agora, catalogo);
  if (!dados) return null;
  // Checkout pode emitir dois eventos distintos para a mesma sessão paga.
  const pagamento = dados.status === 'active' && dados.lastPaymentAtIso;
  const id = pagamento ? event.data?.object?.id ?? event.id : event.id;
  if (typeof id === 'string' && /^[a-zA-Z0-9_-]{1,255}$/.test(id)) {
    dados.comprovanteId = crypto.createHash('sha256').update(id).digest('hex');
  }
  return dados;
}

function interpretarEvento(
  event: StripeWebhookEvent,
  agora: Date = new Date(),
  catalogo?: CatalogoPlanosStripe | null
): AtualizacaoAssinaturaStripe | null {
  const eventType = limparString(event.type, 80);
  const obj = lerObjeto(event.data?.object);
  if (!eventType || !obj) return null;

  const metadata = lerObjeto(obj.metadata) || {};
  const eventCreatedIso = unixSegundosParaIso(event.created) || agora.toISOString();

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
      uid,
      email,
      status: 'active',
      planId,
      gatewayCustomerId: limparString(obj.customer, 128),
      gatewaySubscriptionId: subscriptionId,
      limparGatewaySubscriptionId: isPagamentoAvulso,
      accessUntilIso: somarDiasIso(agora, duracaoDias),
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
      uid,
      email,
      status: 'past_due',
      planId,
      gatewayCustomerId: limparString(obj.customer, 128),
      gatewaySubscriptionId,
      eventCreatedIso,
      notes: 'Falha na cobrança da fatura Stripe',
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
    const planoMetadata = extrairPlano(metadata.planId);
    const planoPreco = extrairPlanoDePrecoStripe(firstItem?.price ?? firstItem?.plan, undefined, catalogo);
    const planId = planoPreco || planoMetadata;

    return {
      uid: extrairUidValido(metadata.uid),
      email: extrairEmailValido(metadata.email),
      status,
      planId,
      planoMetadataDesatualizado:
        eventType !== 'customer.subscription.deleted' && Boolean(planoPreco && planoPreco !== planoMetadata),
      gatewayCustomerId: limparString(obj.customer, 128),
      gatewaySubscriptionId: limparString(obj.id, 128),
      accessUntilIso: periodEndIso,
      eventCreatedIso,
      notes: `Assinatura sincronizada via Stripe (${eventType})`,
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

export function avaliarAplicacaoWebhook(
  atualizacao: AtualizacaoAssinaturaStripe,
  existingFields?: FirestoreDocFields,
  agora: Date = new Date()
): {
  aplicar: boolean;
  reason?: string;
  preservarAccessUntilExistente?: boolean;
  preservarLastPaymentAtExistente?: boolean;
  accessUntilCalculadoIso?: string;
} {
  if (devePreservarAssinaturaManualPermanente(existingFields)) {
    return { aplicar: false, reason: 'preserved_permanent_manual' };
  }

  const existingStatus = existingFields?.status?.stringValue || '';
  const existingActive = existingStatus === 'active';
  const existingTrial = existingStatus === 'trial' || existingStatus === 'trialing';
  const existingTrialEndsMs = existingFields?.trialEndsAt?.timestampValue
    ? new Date(existingFields.trialEndsAt.timestampValue).getTime()
    : NaN;
  const existingAccessUntilMs = existingFields?.accessUntil?.timestampValue
    ? new Date(existingFields.accessUntil.timestampValue).getTime()
    : NaN;
  const existingAccessFuture =
    Number.isFinite(existingAccessUntilMs) && existingAccessUntilMs > agora.getTime();
  const existingTrialFuture =
    existingTrial &&
    ((Number.isFinite(existingTrialEndsMs) && existingTrialEndsMs > agora.getTime()) ||
      existingAccessFuture);
  const existingSubId = existingFields?.gatewaySubscriptionId?.stringValue || '';
  const existingIsStripe = existingFields?.gatewayProvider?.stringValue === 'stripe';
  const existingLastPayMs = existingFields?.lastPaymentAt?.timestampValue
    ? new Date(existingFields.lastPaymentAt.timestampValue).getTime()
    : NaN;
  const existingUpdatedAtMs = existingFields?.updatedAt?.timestampValue
    ? new Date(existingFields.updatedAt.timestampValue).getTime()
    : NaN;
  const eventMs = new Date(atualizacao.eventCreatedIso).getTime();

  if (
    atualizacao.status === 'active' &&
    existingStatus === 'canceled' &&
    atualizacao.gatewaySubscriptionId &&
    existingSubId === atualizacao.gatewaySubscriptionId &&
    Number.isFinite(existingUpdatedAtMs) &&
    Number.isFinite(eventMs) &&
    eventMs <= existingUpdatedAtMs
  ) {
    return { aplicar: false, reason: 'stale_activation_after_cancel' };
  }

  if ((atualizacao.status === 'past_due' || atualizacao.status === 'canceled') && existingTrialFuture) {
    if (!existingSubId || existingSubId !== atualizacao.gatewaySubscriptionId) {
      return { aplicar: false, reason: 'preserved_active_trial' };
    }
  }

  if ((atualizacao.status === 'past_due' || atualizacao.status === 'canceled') && existingActive) {
    if (
      atualizacao.gatewaySubscriptionId &&
      existingAccessFuture &&
      (!existingSubId || existingSubId !== atualizacao.gatewaySubscriptionId)
    ) {
      return { aplicar: false, reason: 'stale_different_subscription' };
    }

    if (atualizacao.status === 'past_due' && Number.isFinite(existingLastPayMs)) {
      if (Number.isFinite(eventMs) && existingLastPayMs >= eventMs) {
        return { aplicar: false, reason: 'stale_failure_after_payment' };
      }
    }
    if (atualizacao.status === 'past_due' && existingAccessFuture) {
      return { aplicar: false, reason: 'preserved_paid_period' };
    }
  }

  const preservarAccessUntilExistente = Boolean(
    existingActive && existingAccessFuture && atualizacao.status === 'active' &&
    !atualizacao.duracaoDiasAvulso && (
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

export async function sincronizarAssinaturaFirestoreViaRest(
  atualizacao: AtualizacaoAssinaturaStripe,
  config: FirestoreRestConfig
): Promise<{ synced: boolean; uid?: string; reason?: string }> {
  const accessToken = await obterAccessTokenGoogle(config);
  return gravarAssinatura(atualizacao, config, accessToken);
}

export async function gravarAssinatura(
  atualizacao: AtualizacaoAssinaturaStripe,
  config: Pick<FirestoreRestConfig, 'projectId' | 'databaseId'>,
  accessToken: string
): Promise<{ synced: boolean; uid?: string; reason?: string }> {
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

  const docName = `projects/${config.projectId}/databases/${config.databaseId}/documents/subscriptions/${uid}`;
  const docUrl = `${baseDocsUrl}/subscriptions/${encodeURIComponent(uid)}`;
  const existingResp = await fetch(docUrl, {
    headers: { Authorization: `Bearer ${accessToken}` },
  });

  if (!existingResp.ok && existingResp.status !== 404) {
    const errText = await existingResp.text().catch(() => '');
    throw new Error(
      `Erro ao ler assinatura existente no Firestore (HTTP ${existingResp.status}): ${errText.slice(0, 200)}`
    );
  }

  const exists = existingResp.status !== 404;
  let existingFields: FirestoreDocFields | undefined;
  let existingUpdateTime: string | undefined;
  let preservarAccessUntilExistente = false;
  let preservarLastPaymentAtExistente = false;
  let accessUntilCalculadoIso: string | undefined;
  if (exists) {
    const existingDoc = (await existingResp.json()) as {
      fields?: FirestoreDocFields;
      updateTime?: string;
    };
    existingFields = existingDoc.fields;
    existingUpdateTime = existingDoc.updateTime;
    const decisao = avaliarAplicacaoWebhook(atualizacao, existingFields);
    if (!decisao.aplicar) {
      return { synced: false, uid, reason: decisao.reason };
    }
    preservarAccessUntilExistente = Boolean(decisao.preservarAccessUntilExistente);
    preservarLastPaymentAtExistente = Boolean(decisao.preservarLastPaymentAtExistente);
    accessUntilCalculadoIso = decisao.accessUntilCalculadoIso;
  }

  const agoraIso = new Date().toISOString();
  const fields: Record<string, { stringValue?: string; timestampValue?: string }> = {
    status: { stringValue: atualizacao.status },
    gatewayProvider: { stringValue: 'stripe' },
    notes: { stringValue: atualizacao.notes.slice(0, 300) },
  };

  if (atualizacao.planId) {
    fields.planId = { stringValue: atualizacao.planId };
  }
  if (atualizacao.gatewayCustomerId) {
    fields.gatewayCustomerId = { stringValue: atualizacao.gatewayCustomerId };
  }
  if (atualizacao.limparGatewaySubscriptionId) {
    fields.gatewaySubscriptionId = { stringValue: '' };
  } else if (atualizacao.gatewaySubscriptionId) {
    fields.gatewaySubscriptionId = { stringValue: atualizacao.gatewaySubscriptionId };
  }
  const accessUntilFinalIso = accessUntilCalculadoIso || atualizacao.accessUntilIso;
  if (accessUntilFinalIso && !preservarAccessUntilExistente) {
    fields.accessUntil = { timestampValue: accessUntilFinalIso };
  }
  if (atualizacao.lastPaymentAtIso && !preservarLastPaymentAtExistente) {
    fields.lastPaymentAt = { timestampValue: atualizacao.lastPaymentAtIso };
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
            fieldPaths: Object.keys(fields),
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

export async function consultarTierAssinaturaFirestoreViaRest(
  uid: string,
  config: FirestoreRestConfig,
  agora: Date = new Date()
): Promise<'paid' | 'trial'> {
  const fields = await consultarAssinaturaFirestore(uid, config);
  if (!fields) return 'trial';

  if (devePreservarAssinaturaManualPermanente(fields)) {
    return 'paid';
  }

  const status = fields.status?.stringValue;
  const planId = fields.planId?.stringValue;
  const accessUntilIso = fields.accessUntil?.timestampValue;
  const accessUntilMs = accessUntilIso ? new Date(accessUntilIso).getTime() : NaN;

  if (
    status === 'active' &&
    planId !== 'trial' &&
    Number.isFinite(accessUntilMs) &&
    accessUntilMs > agora.getTime()
  ) {
    return 'paid';
  }

  return 'trial';
}

export interface EntradaExecucaoAcaoAdminRest {
  auditLogId: string;
  adminEmail: string;
  acao:
    | 'EXTEND_DAYS'
    | 'GRANT_PLAN'
    | 'GRANT_CUSTOM_DATE'
    | 'GRANT_PERMANENT'
    | 'BLOCK_ACCESS'
    | 'CANCEL_STRIPE'
    | 'UPDATE_NOTE';
  targetUid: string;
  targetEmail: string;
  dias?: number;
  planId?: PlanoStripeId;
  dataFimIso?: string;
  nota?: string;
  qtdCanceladasStripe?: number;
  resumo: string;
  detalhes: Record<string, string | number>;
}

const DATA_PERMANENTE_ISO = '2099-12-31T23:59:59.000Z';

function paraValorFirestoreRest(valor: string | number): {
  stringValue?: string;
  integerValue?: string;
} {
  if (typeof valor === 'number' && Number.isFinite(valor)) {
    return { integerValue: String(Math.trunc(valor)) };
  }
  return { stringValue: String(valor).slice(0, 240) };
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
  const baseDocsUrl = `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(
    config.projectId
  )}/databases/${encodeURIComponent(config.databaseId)}/documents`;

  const subDocName = `projects/${config.projectId}/databases/${config.databaseId}/documents/subscriptions/${entrada.targetUid}`;
  const subDocUrl = `${baseDocsUrl}/subscriptions/${encodeURIComponent(entrada.targetUid)}`;
  const existingResp = await fetch(subDocUrl, {
    headers: { Authorization: `Bearer ${accessToken}` },
  });

  if (existingResp.status === 404) {
    return { applied: false, reason: 'subscription_not_found' };
  }
  if (!existingResp.ok) {
    throw new Error(`Erro ao ler assinatura no Firestore (HTTP ${existingResp.status})`);
  }

  const existingDoc = (await existingResp.json()) as {
    fields?: FirestoreDocFields;
    updateTime?: string;
  };
  const existingFields = existingDoc.fields || {};
  const planoAtual = existingFields.planId?.stringValue || 'trial';
  const accessUntilAtualIso = existingFields.accessUntil?.timestampValue;
  const accessUntilAtualMs = accessUntilAtualIso ? new Date(accessUntilAtualIso).getTime() : NaN;

  const subFields: Record<string, { stringValue?: string; timestampValue?: string }> = {};

  if (entrada.acao === 'EXTEND_DAYS') {
    const dias = Math.max(1, Math.min(3650, Math.trunc(entrada.dias || 1)));
    const baseMs =
      Number.isFinite(accessUntilAtualMs) && accessUntilAtualMs > agora.getTime()
        ? accessUntilAtualMs
        : agora.getTime();
    const novoAteIso = new Date(baseMs + dias * 24 * 60 * 60 * 1000).toISOString();
    subFields.status = { stringValue: planoAtual === 'trial' ? 'trialing' : 'active' };
    subFields.accessUntil = { timestampValue: novoAteIso };
    if (planoAtual === 'trial') {
      subFields.trialEndsAt = { timestampValue: novoAteIso };
    }
    subFields.notes = { stringValue: `Estendido +${dias} dias pelo admin`.slice(0, 300) };
  } else if (entrada.acao === 'GRANT_PLAN') {
    const planId = entrada.planId || 'mensal';
    const duracao = DURACAO_DIAS_PLANO[planId];
    const novoAteIso = new Date(agora.getTime() + duracao * 24 * 60 * 60 * 1000).toISOString();
    subFields.status = { stringValue: 'active' };
    subFields.planId = { stringValue: planId };
    subFields.gatewayProvider = { stringValue: 'manual_admin' };
    subFields.accessUntil = { timestampValue: novoAteIso };
    subFields.lastPaymentAt = { timestampValue: agora.toISOString() };
    subFields.notes = { stringValue: `Liberado manualmente (${planId})`.slice(0, 300) };
  } else if (entrada.acao === 'GRANT_CUSTOM_DATE') {
    const planId = entrada.planId || 'mensal';
    const dataFimIso = entrada.dataFimIso || agora.toISOString();
    subFields.status = { stringValue: 'active' };
    subFields.planId = { stringValue: planId };
    subFields.gatewayProvider = { stringValue: 'manual_admin' };
    subFields.accessUntil = { timestampValue: dataFimIso };
    subFields.lastPaymentAt = { timestampValue: agora.toISOString() };
    subFields.notes = {
      stringValue: (entrada.nota || `Cortesia ${planId}`).slice(0, 300),
    };
  } else if (entrada.acao === 'GRANT_PERMANENT') {
    const qtd = entrada.qtdCanceladasStripe || 0;
    subFields.status = { stringValue: 'active' };
    subFields.planId = { stringValue: 'vitalicio' };
    subFields.gatewayProvider = { stringValue: 'manual_admin' };
    subFields.gatewaySubscriptionId = { stringValue: '' };
    subFields.accessUntil = { timestampValue: DATA_PERMANENTE_ISO };
    subFields.notes = {
      stringValue: (qtd > 0
        ? 'Acesso permanente (cortesia admin — recorrência Stripe cancelada)'
        : 'Acesso permanente (cortesia admin — sem recorrência ativa)'
      ).slice(0, 300),
    };
  } else if (entrada.acao === 'BLOCK_ACCESS') {
    subFields.status = { stringValue: 'expired' };
    subFields.accessUntil = { timestampValue: new Date(agora.getTime() - 1000).toISOString() };
    subFields.notes = { stringValue: 'Acesso bloqueado manualmente pelo admin' };
  } else if (entrada.acao === 'CANCEL_STRIPE') {
    const qtd = entrada.qtdCanceladasStripe || 0;
    subFields.gatewaySubscriptionId = { stringValue: '' };
    subFields.notes = {
      stringValue: (qtd > 0
        ? `Recorrência Stripe cancelada (${qtd}) mantendo prazo atual`
        : 'Verificação Stripe sem recorrência ativa'
      ).slice(0, 300),
    };
  } else {
    subFields.notes = { stringValue: (entrada.nota || '').slice(0, 300) };
  }

  const detalhesFields: Record<string, { stringValue?: string; integerValue?: string }> = {};
  for (const [chave, val] of Object.entries(entrada.detalhes).slice(0, 10)) {
    detalhesFields[chave] = paraValorFirestoreRest(val);
  }

  const auditDocName = `projects/${config.projectId}/databases/${config.databaseId}/documents/admin_audit_logs/${entrada.auditLogId}`;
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
            name: subDocName,
            fields: subFields,
          },
          updateMask: {
            fieldPaths: Object.keys(subFields),
          },
          updateTransforms: [{ fieldPath: 'updatedAt', setToServerValue: 'REQUEST_TIME' }],
          currentDocument: existingDoc.updateTime
            ? { updateTime: existingDoc.updateTime }
            : { exists: true },
        },
        {
          update: {
            name: auditDocName,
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
        },
      ],
    }),
  });

  if (!commitResp.ok) {
    throw new Error(`Erro Firestore commit admin (HTTP ${commitResp.status})`);
  }

  return { applied: true };
}
