/**
 * Cliente mínimo da API da Stripe usado pelo servidor.
 * Concentra autenticação, tempo limite e erros sem segredo, para as rotas ficarem curtas.
 */

const BASE_STRIPE = 'https://api.stripe.com/v1';

export function redigirSegredosStripe(texto: string, maxLen = 140): string {
  return texto
    .replace(/(sk|rk|pk|whsec)_[a-zA-Z0-9_]+/g, '[redacted]')
    .replace(/[\r\n\t]+/g, ' ')
    .trim()
    .slice(0, maxLen);
}

export class ErroStripe extends Error {
  readonly status: number;
  readonly codigo: string;
  constructor(status: number, codigo: string, mensagem: string) {
    super(mensagem);
    this.name = 'ErroStripe';
    this.status = status;
    this.codigo = codigo;
  }
}

export type ObjetoStripe = Record<string, unknown>;

export interface ClienteStripe {
  get(caminho: string, parametros?: Record<string, string>): Promise<ObjetoStripe>;
  post(caminho: string, corpo: Record<string, string>, chaveIdempotencia?: string): Promise<ObjetoStripe>;
  apagar(caminho: string): Promise<ObjetoStripe>;
}

export function criarClienteStripe(chaveSecreta: string): ClienteStripe {
  async function chamar(
    metodo: 'GET' | 'POST' | 'DELETE',
    caminho: string,
    parametros?: Record<string, string>,
    chaveIdempotencia?: string
  ): Promise<ObjetoStripe> {
    const texto = new URLSearchParams(parametros || {}).toString();
    const url = `${BASE_STRIPE}${caminho}${metodo === 'GET' && texto ? `?${texto}` : ''}`;
    const resp = await fetch(url, {
      method: metodo,
      headers: {
        Authorization: `Bearer ${chaveSecreta}`,
        ...(metodo === 'POST' ? { 'Content-Type': 'application/x-www-form-urlencoded' } : {}),
        ...(chaveIdempotencia ? { 'Idempotency-Key': chaveIdempotencia } : {}),
      },
      ...(metodo === 'POST' ? { body: texto } : {}),
      signal: AbortSignal.timeout(15000),
    });
    const dados = (await resp.json().catch(() => ({}))) as ObjetoStripe;
    if (!resp.ok) {
      const erro = (dados.error || {}) as { code?: unknown; message?: unknown };
      throw new ErroStripe(
        resp.status,
        typeof erro.code === 'string' ? erro.code : '',
        redigirSegredosStripe(typeof erro.message === 'string' ? erro.message : `HTTP ${resp.status}`, 220)
      );
    }
    return dados;
  }

  return {
    get: (caminho, parametros) => chamar('GET', caminho, parametros),
    post: (caminho, corpo, chave) => chamar('POST', caminho, corpo, chave),
    apagar: caminho => chamar('DELETE', caminho),
  };
}

const REGEX_ASSINATURA = /^sub_[a-zA-Z0-9_]+$/;
const REGEX_CLIENTE = /^cus_[a-zA-Z0-9_]+$/;
export const REGEX_COBRANCA = /^(ch|py)_[a-zA-Z0-9_]+$/;

const texto = (valor: unknown): string => (typeof valor === 'string' ? valor : '');
const objeto = (valor: unknown): ObjetoStripe =>
  valor && typeof valor === 'object' && !Array.isArray(valor) ? (valor as ObjetoStripe) : {};
const lista = (valor: unknown): ObjetoStripe[] => (Array.isArray(valor) ? valor.map(objeto) : []);
const isoDeSegundos = (valor: unknown): string | null => {
  const n = Number(valor);
  return Number.isFinite(n) && n > 0 ? new Date(n * 1000).toISOString() : null;
};

/** Encerra a recorrência agora. Já encerrada ou inexistente conta como sucesso. */
export async function cancelarAssinaturaStripe(cliente: ClienteStripe, assinaturaId: string): Promise<void> {
  if (!REGEX_ASSINATURA.test(assinaturaId)) return;
  try {
    await cliente.apagar(`/subscriptions/${encodeURIComponent(assinaturaId)}`);
  } catch (erro) {
    if (erro instanceof ErroStripe && erro.status === 404) return;
    const situacao = await cliente.get(`/subscriptions/${encodeURIComponent(assinaturaId)}`).catch(() => null);
    if (situacao && (situacao.status === 'canceled' || situacao.status === 'incomplete_expired')) return;
    throw erro;
  }
}

export interface AlvoRecorrenciaStripe {
  uid: string;
  email: string;
  assinaturaId?: string;
  clienteId?: string;
}

/** Cancela todas as recorrências do aluno, inclusive uma segunda que o app não conheça. */
export async function cancelarRecorrenciasDoAluno(
  cliente: ClienteStripe,
  alvo: AlvoRecorrenciaStripe
): Promise<string[]> {
  const ids = new Set<string>();
  if (REGEX_ASSINATURA.test(alvo.assinaturaId || '')) ids.add(alvo.assinaturaId!);

  let clientes = REGEX_CLIENTE.test(alvo.clienteId || '') ? [alvo.clienteId!] : [];
  // Sem vínculo gravado, procura pelo e-mail, mas só aceita o que trouxer o uid deste aluno.
  const semVinculo = clientes.length === 0 && ids.size === 0;
  if (semVinculo && alvo.email) {
    const busca = await cliente.get('/customers', { email: alvo.email, limit: '10' });
    clientes = lista(busca.data)
      .filter(c => !texto(objeto(c.metadata).uid) || objeto(c.metadata).uid === alvo.uid)
      .map(c => texto(c.id))
      .filter(id => REGEX_CLIENTE.test(id));
  }

  for (const clienteId of clientes) {
    const assinaturas = await cliente.get('/subscriptions', { customer: clienteId, status: 'all', limit: '20' });
    for (const sub of lista(assinaturas.data)) {
      const uidStripe = texto(objeto(sub.metadata).uid);
      const doAluno = semVinculo ? uidStripe === alvo.uid : !uidStripe || uidStripe === alvo.uid;
      const encerrada = sub.status === 'canceled' || sub.status === 'incomplete_expired';
      if (doAluno && !encerrada && REGEX_ASSINATURA.test(texto(sub.id))) ids.add(texto(sub.id));
      if (encerrada) ids.delete(texto(sub.id));
    }
  }

  for (const id of ids) await cancelarAssinaturaStripe(cliente, id);
  return [...ids];
}

/** Assinatura que ainda pode cobrar o aluno: comprar outra geraria cobrança em dobro. */
export async function assinaturaAindaCobra(cliente: ClienteStripe, assinaturaId: string): Promise<boolean> {
  if (!REGEX_ASSINATURA.test(assinaturaId)) return false;
  try {
    const sub = await cliente.get(`/subscriptions/${encodeURIComponent(assinaturaId)}`);
    return ['active', 'trialing', 'past_due', 'unpaid', 'paused'].includes(texto(sub.status));
  } catch (erro) {
    if (erro instanceof ErroStripe && erro.status === 404) return false;
    throw erro;
  }
}

export interface PagamentoAluno {
  id: string;
  valorCentavos: number;
  reembolsadoCentavos: number;
  criadoEm: string | null;
  metodo: 'pix' | 'cartao' | 'outro';
  finalCartao: string | null;
  situacao: 'pago' | 'pendente' | 'recusado' | 'reembolsado' | 'reembolso_parcial' | 'contestado';
  motivoRecusa: string | null;
  reciboUrl: string | null;
}

export function resumirCobranca(cobranca: ObjetoStripe): PagamentoAluno {
  const detalhes = objeto(cobranca.payment_method_details);
  const tipo = texto(detalhes.type);
  const valorCentavos = Number(cobranca.amount) || 0;
  const reembolsadoCentavos = Number(cobranca.amount_refunded) || 0;
  const status = texto(cobranca.status);
  const situacao: PagamentoAluno['situacao'] =
    status === 'failed'
      ? 'recusado'
      : status === 'pending'
        ? 'pendente'
        : cobranca.disputed === true
          ? 'contestado'
          : reembolsadoCentavos > 0
            ? reembolsadoCentavos >= valorCentavos
              ? 'reembolsado'
              : 'reembolso_parcial'
            : 'pago';
  const recibo = texto(cobranca.receipt_url);
  return {
    id: texto(cobranca.id),
    valorCentavos,
    reembolsadoCentavos,
    criadoEm: isoDeSegundos(cobranca.created),
    metodo: tipo === 'pix' ? 'pix' : tipo === 'card' ? 'cartao' : 'outro',
    finalCartao: texto(objeto(detalhes.card).last4) || null,
    situacao,
    motivoRecusa: situacao === 'recusado' ? texto(cobranca.failure_message) || null : null,
    reciboUrl: /^https:\/\/([a-z0-9-]+\.)*stripe\.com\//.test(recibo) ? recibo : null,
  };
}

export interface SituacaoRecorrencia {
  id: string;
  status: string;
  renovaEm: string | null;
  cancelaNoFim: boolean;
}

export async function listarPagamentosAluno(
  cliente: ClienteStripe,
  alvo: { clienteId?: string; assinaturaId?: string }
): Promise<{ pagamentos: PagamentoAluno[]; recorrencia: SituacaoRecorrencia | null }> {
  if (!REGEX_CLIENTE.test(alvo.clienteId || '')) return { pagamentos: [], recorrencia: null };
  const [cobrancas, assinatura] = await Promise.all([
    cliente.get('/charges', { customer: alvo.clienteId!, limit: '24' }),
    REGEX_ASSINATURA.test(alvo.assinaturaId || '')
      ? cliente.get(`/subscriptions/${encodeURIComponent(alvo.assinaturaId!)}`).catch((erro: unknown) => {
          if (erro instanceof ErroStripe && erro.status === 404) return null;
          throw erro;
        })
      : Promise.resolve(null),
  ]);
  const item = assinatura ? lista(objeto(assinatura.items).data)[0] || {} : {};
  return {
    pagamentos: lista(cobrancas.data).filter(c => REGEX_COBRANCA.test(texto(c.id))).map(resumirCobranca),
    recorrencia: assinatura
      ? {
          id: texto(assinatura.id),
          status: texto(assinatura.status),
          renovaEm: isoDeSegundos(assinatura.current_period_end) || isoDeSegundos(item.current_period_end),
          cancelaNoFim: assinatura.cancel_at_period_end === true || Number(assinatura.cancel_at) > 0,
        }
      : null,
  };
}

export type ResultadoReembolso =
  | { ok: true; reembolsoId: string; valorCentavos: number; total: boolean; cobranca: ObjetoStripe }
  | { ok: false; status: number; erro: string };

/**
 * Devolve o dinheiro na Stripe. A chave de idempotência inclui o que já foi devolvido:
 * clicar duas vezes repete a mesma operação, e um segundo reembolso parcial continua possível.
 */
export async function reembolsarCobranca(
  cliente: ClienteStripe,
  pedido: { cobrancaId: string; clienteId: string; uid: string; valorCentavos?: number; motivo: string }
): Promise<ResultadoReembolso> {
  if (!REGEX_COBRANCA.test(pedido.cobrancaId)) return { ok: false, status: 400, erro: 'Pagamento inválido.' };
  let cobranca: ObjetoStripe;
  try {
    cobranca = await cliente.get(`/charges/${encodeURIComponent(pedido.cobrancaId)}`);
  } catch (erro) {
    if (erro instanceof ErroStripe && erro.status === 404) {
      return { ok: false, status: 404, erro: 'Pagamento não encontrado na Stripe.' };
    }
    throw erro;
  }
  const dono = texto(cobranca.customer) || texto(objeto(cobranca.customer).id);
  if (!pedido.clienteId || dono !== pedido.clienteId) {
    return { ok: false, status: 403, erro: 'Este pagamento não pertence ao aluno selecionado.' };
  }
  const atual = resumirCobranca(cobranca);
  if (atual.situacao === 'recusado' || atual.situacao === 'pendente') {
    return { ok: false, status: 409, erro: 'Só é possível reembolsar um pagamento confirmado.' };
  }
  if (atual.situacao === 'contestado') {
    return { ok: false, status: 409, erro: 'Há uma contestação aberta neste pagamento. Responda pela Stripe para não devolver em dobro.' };
  }
  const restante = atual.valorCentavos - atual.reembolsadoCentavos;
  if (restante <= 0) return { ok: false, status: 409, erro: 'Este pagamento já foi reembolsado por completo.' };
  const valor = pedido.valorCentavos ?? restante;
  if (!Number.isInteger(valor) || valor < 1 || valor > restante) {
    return { ok: false, status: 400, erro: `Informe um valor entre R$ 0,01 e R$ ${(restante / 100).toFixed(2).replace('.', ',')}.` };
  }

  const reembolso = await cliente.post(
    '/refunds',
    {
      charge: pedido.cobrancaId,
      amount: String(valor),
      reason: 'requested_by_customer',
      'metadata[uid]': pedido.uid,
      'metadata[motivo]': pedido.motivo.slice(0, 200) || 'Solicitado pelo aluno',
      'expand[]': 'charge',
    },
    `refund:${pedido.cobrancaId}:${atual.reembolsadoCentavos}:${valor}`
  );
  if (reembolso.status === 'failed' || reembolso.status === 'canceled') {
    return { ok: false, status: 502, erro: 'O banco recusou o reembolso. Confira o pagamento na Stripe.' };
  }
  // O Pix pode ficar "pending" por alguns minutos; a cobrança expandida já traz o valor devolvido.
  const depois = objeto(reembolso.charge);
  const devolvido = atual.reembolsadoCentavos + valor;
  return {
    ok: true,
    reembolsoId: texto(reembolso.id),
    valorCentavos: valor,
    total: devolvido >= atual.valorCentavos,
    cobranca: {
      ...cobranca,
      ...(texto(depois.id) ? depois : {}),
      amount_refunded: devolvido,
      refunded: devolvido >= atual.valorCentavos,
    },
  };
}

export interface ReceitaMensal {
  /** AAAA-MM no fuso de Brasília. */
  mes: string;
  recebidoCentavos: number;
  devolvidoCentavos: number;
  pagamentos: number;
}

export interface ReceitaStripe {
  meses: ReceitaMensal[];
  /** Falso quando há mais cobranças do que o limite lido. */
  completa: boolean;
}

const MAX_PAGINAS_RECEITA = 10;

function mesBrasilia(data: Date): string {
  const [dia, mes, ano] = data
    .toLocaleDateString('pt-BR', { timeZone: 'America/Sao_Paulo', day: '2-digit', month: '2-digit', year: 'numeric' })
    .split('/');
  return dia && mes && ano ? `${ano}-${mes}` : '';
}

/** Soma o que entrou de fato na Stripe, mês a mês (valor bruto, antes das tarifas). */
export async function resumirReceitaStripe(
  cliente: ClienteStripe,
  agora: Date = new Date(),
  quantidadeMeses = 6
): Promise<ReceitaStripe> {
  const [ano, mes] = mesBrasilia(agora).split('-').map(Number);
  const porMes = new Map<string, ReceitaMensal>();
  for (let i = quantidadeMeses - 1; i >= 0; i--) {
    const chave = new Date(Date.UTC(ano, mes - 1 - i, 1)).toISOString().slice(0, 7);
    porMes.set(chave, { mes: chave, recebidoCentavos: 0, devolvidoCentavos: 0, pagamentos: 0 });
  }
  // Brasília é UTC-3 o ano todo.
  const inicio = Date.UTC(ano, mes - quantidadeMeses, 1, 3) / 1000;
  let cursor = '';
  for (let pagina = 0; pagina < MAX_PAGINAS_RECEITA; pagina++) {
    const resposta = await cliente.get('/charges', {
      limit: '100',
      'created[gte]': String(inicio),
      ...(cursor ? { starting_after: cursor } : {}),
    });
    const cobrancas = lista(resposta.data);
    for (const cobranca of cobrancas) {
      const criado = isoDeSegundos(cobranca.created);
      const ponto = criado ? porMes.get(mesBrasilia(new Date(criado))) : undefined;
      if (!ponto || cobranca.status !== 'succeeded' || cobranca.currency !== 'brl') continue;
      ponto.recebidoCentavos += Number(cobranca.amount) || 0;
      ponto.devolvidoCentavos += Number(cobranca.amount_refunded) || 0;
      ponto.pagamentos++;
    }
    cursor = texto(cobrancas.at(-1)?.id);
    if (resposta.has_more !== true || !cursor) return { meses: [...porMes.values()], completa: true };
  }
  return { meses: [...porMes.values()], completa: false };
}
