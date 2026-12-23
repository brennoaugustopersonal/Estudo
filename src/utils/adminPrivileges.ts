export const ACOES_AUDITORIA_ADMIN = [
  'EXTEND_DAYS',
  'GRANT_PLAN',
  'GRANT_CUSTOM_DATE',
  'GRANT_PERMANENT',
  'BLOCK_ACCESS',
  'CANCEL_STRIPE',
  'REFUND',
  'CLOSE_REFUND_REQUEST',
  'UPDATE_NOTE',
] as const;

export type AcaoAuditoriaAdmin = (typeof ACOES_AUDITORIA_ADMIN)[number];

export type OrigemAuditoriaAdmin = 'server_verified' | 'server_firestore';

export type PlanoComercialAdminId = 'mensal' | 'trimestral' | 'anual';

export const ROTULOS_ACAO_AUDITORIA: Record<AcaoAuditoriaAdmin, string> = {
  EXTEND_DAYS: 'Prazo estendido',
  GRANT_PLAN: 'Plano liberado',
  GRANT_CUSTOM_DATE: 'Cortesia customizada',
  GRANT_PERMANENT: 'Acesso permanente',
  BLOCK_ACCESS: 'Acesso bloqueado',
  CANCEL_STRIPE: 'Recorrência cancelada',
  REFUND: 'Reembolso',
  CLOSE_REFUND_REQUEST: 'Pedido de reembolso encerrado',
  UPDATE_NOTE: 'Nota interna',
};

export const ROTULOS_ORIGEM_AUDITORIA: Record<OrigemAuditoriaAdmin, string> = {
  server_firestore: 'Servidor direto',
  server_verified: 'Painel validado',
};

export interface RegistroAuditoriaAdmin {
  id: string;
  acao: AcaoAuditoriaAdmin;
  adminEmail: string;
  targetUid: string;
  targetEmail: string;
  resumo: string;
  origem: OrigemAuditoriaAdmin;
  detalhes?: Record<string, string | number>;
  createdAt?: unknown;
}

export interface PayloadValidadoAcaoAdmin {
  acao: AcaoAuditoriaAdmin;
  targetUid: string;
  targetEmail: string;
  dias?: number;
  planId?: PlanoComercialAdminId;
  dataFimIso?: string;
  nota?: string;
  resumo: string;
  detalhes: Record<string, string | number>;
}

const REGEX_UID = /^[a-zA-Z0-9_-]{1,128}$/;
const REGEX_EMAIL = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
const PLANOS_COMERCIAIS = new Set<PlanoComercialAdminId>(['mensal', 'trimestral', 'anual']);

const NOMES_PLANOS_CURTOS: Record<PlanoComercialAdminId, string> = {
  mensal: 'Mensal',
  trimestral: 'Trimestral',
  anual: 'Anual Militar Pro',
};

export function normalizarCaminhoRota(pathname: string): '/' | '/admin' {
  const limpo = (pathname || '/').trim().toLowerCase().replace(/\/+$/, '');
  if (limpo === '/admin' || limpo.startsWith('/admin/')) {
    return '/admin';
  }
  return '/';
}

export function ehRotaAdmin(pathname: string): boolean {
  return normalizarCaminhoRota(pathname) === '/admin';
}

export type VistaDestinoApp = 'publico' | 'paywall' | 'admin' | 'estudo';

export interface DecisaoRotaAcesso {
  vista: VistaDestinoApp;
  redirecionarPara?: '/' | '/admin';
  avisoAcessoNegado?: boolean;
}

export function resolverDestinoAcesso(params: {
  pathname: string;
  autenticado: boolean;
  isAdmin: boolean;
  acessoLiberado: boolean;
  modoEstudoAdmin: boolean;
}): DecisaoRotaAcesso {
  const naRotaAdmin = ehRotaAdmin(params.pathname);

  if (!params.autenticado) {
    return { vista: 'publico' };
  }

  if (params.isAdmin) {
    if (params.modoEstudoAdmin && !naRotaAdmin) {
      return { vista: 'estudo' };
    }
    if (!naRotaAdmin && !params.modoEstudoAdmin) {
      return { vista: 'admin', redirecionarPara: '/admin' };
    }
    return { vista: 'admin' };
  }

  // Aluno ou conta não-admin: nunca acessa /admin
  if (naRotaAdmin) {
    return {
      vista: params.acessoLiberado ? 'estudo' : 'paywall',
      redirecionarPara: '/',
      avisoAcessoNegado: true,
    };
  }

  return { vista: params.acessoLiberado ? 'estudo' : 'paywall' };
}

function sanitizarTextoSimples(valor: unknown, maxLen: number): string {
  if (typeof valor !== 'string') return '';
  let limpo = '';
  for (let i = 0; i < valor.length; i++) {
    const code = valor.charCodeAt(i);
    if (code >= 32 && code !== 127) limpo += valor[i];
  }
  return limpo.replace(/\s+/g, ' ').trim().slice(0, maxLen);
}

export function validarRequisicaoAcaoAdmin(
  raw: unknown,
  agora: Date = new Date()
): { ok: true; dados: PayloadValidadoAcaoAdmin } | { ok: false; erro: string } {
  if (!raw || typeof raw !== 'object') {
    return { ok: false, erro: 'Corpo da requisição inválido.' };
  }
  const body = raw as Record<string, unknown>;
  const acaoRaw = typeof body.acao === 'string' ? body.acao.trim() : '';
  // Reembolso mexe com dinheiro e tem rota própria, que confere o pagamento na Stripe.
  if (acaoRaw === 'REFUND' || !ACOES_AUDITORIA_ADMIN.includes(acaoRaw as AcaoAuditoriaAdmin)) {
    return { ok: false, erro: 'Ação administrativa inválida.' };
  }
  const acao = acaoRaw as AcaoAuditoriaAdmin;

  const targetUid = typeof body.targetUid === 'string' ? body.targetUid.trim() : '';
  if (!REGEX_UID.test(targetUid)) {
    return { ok: false, erro: 'Identificador do aluno inválido.' };
  }

  const targetEmail =
    typeof body.targetEmail === 'string' ? body.targetEmail.trim().toLowerCase() : '';
  if (targetEmail.length > 160 || !REGEX_EMAIL.test(targetEmail)) {
    return { ok: false, erro: 'E-mail do aluno inválido.' };
  }

  const motivoExtra = sanitizarTextoSimples(body.motivo, 120);

  if (acao === 'EXTEND_DAYS') {
    const dias = Number(body.dias);
    if (!Number.isInteger(dias) || dias < 1 || dias > 3650) {
      return { ok: false, erro: 'Informe uma quantidade inteira entre 1 e 3650 dias.' };
    }
    return {
      ok: true,
      dados: {
        acao,
        targetUid,
        targetEmail,
        dias,
        resumo: sanitizarTextoSimples(`Prazo estendido em +${dias} dia(s)`, 240),
        detalhes: { dias },
      },
    };
  }

  if (acao === 'GRANT_PLAN') {
    const planIdRaw = typeof body.planId === 'string' ? body.planId.trim() : '';
    if (!PLANOS_COMERCIAIS.has(planIdRaw as PlanoComercialAdminId)) {
      return { ok: false, erro: 'Plano inválido para liberação manual.' };
    }
    const planId = planIdRaw as PlanoComercialAdminId;
    const nomePlano = NOMES_PLANOS_CURTOS[planId];
    return {
      ok: true,
      dados: {
        acao,
        targetUid,
        targetEmail,
        planId,
        resumo: sanitizarTextoSimples(`Plano ${nomePlano} liberado manualmente`, 240),
        detalhes: { planId },
      },
    };
  }

  if (acao === 'GRANT_CUSTOM_DATE') {
    const planIdRaw = typeof body.planId === 'string' ? body.planId.trim() : '';
    if (!PLANOS_COMERCIAIS.has(planIdRaw as PlanoComercialAdminId)) {
      return { ok: false, erro: 'Plano inválido para cortesia customizada.' };
    }
    const planId = planIdRaw as PlanoComercialAdminId;
    const dataStr = typeof body.dataFimIso === 'string' ? body.dataFimIso.trim() : '';
    const dataFim = new Date(dataStr);
    const limiteFuturoMs = agora.getTime() + 10 * 366 * 24 * 60 * 60 * 1000;
    if (
      !dataStr ||
      Number.isNaN(dataFim.getTime()) ||
      dataFim.getTime() <= agora.getTime() ||
      dataFim.getTime() > limiteFuturoMs
    ) {
      return { ok: false, erro: 'Informe uma data final futura válida (máximo de 10 anos).' };
    }
    const dataPtBr = dataFim.toLocaleDateString('pt-BR', { timeZone: 'UTC' });
    return {
      ok: true,
      dados: {
        acao,
        targetUid,
        targetEmail,
        planId,
        dataFimIso: dataFim.toISOString(),
        nota: motivoExtra || `Cortesia ${NOMES_PLANOS_CURTOS[planId]} até ${dataPtBr}`,
        resumo: sanitizarTextoSimples(
          motivoExtra
            ? `${NOMES_PLANOS_CURTOS[planId]} até ${dataPtBr} — ${motivoExtra}`
            : `Cortesia ${NOMES_PLANOS_CURTOS[planId]} até ${dataPtBr}`,
          240
        ),
        detalhes: { planId, dataFimIso: dataFim.toISOString() },
      },
    };
  }

  if (acao === 'GRANT_PERMANENT') {
    return {
      ok: true,
      dados: {
        acao,
        targetUid,
        targetEmail,
        resumo: 'Acesso permanente gratuito liberado',
        detalhes: {},
      },
    };
  }

  if (acao === 'BLOCK_ACCESS') {
    return {
      ok: true,
      dados: {
        acao,
        targetUid,
        targetEmail,
        resumo: 'Acesso bloqueado manualmente pelo administrador',
        detalhes: { statusNovo: 'expired' },
      },
    };
  }

  if (acao === 'CANCEL_STRIPE') {
    return {
      ok: true,
      dados: {
        acao,
        targetUid,
        targetEmail,
        resumo: 'Recorrência no cartão encerrada',
        detalhes: {},
      },
    };
  }

  if (acao === 'CLOSE_REFUND_REQUEST') {
    return {
      ok: true,
      dados: {
        acao,
        targetUid,
        targetEmail,
        resumo: sanitizarTextoSimples(
          motivoExtra ? `Pedido de reembolso encerrado: ${motivoExtra}` : 'Pedido de reembolso encerrado sem devolução',
          240
        ),
        detalhes: {},
      },
    };
  }

  // UPDATE_NOTE
  const nota = sanitizarTextoSimples(body.nota, 300);
  return {
    ok: true,
    dados: {
      acao,
      targetUid,
      targetEmail,
      nota,
      resumo: nota
        ? sanitizarTextoSimples(`Nota atualizada: ${nota.slice(0, 120)}`, 240)
        : 'Nota interna removida',
      detalhes: { tamanhoNota: nota.length },
    },
  };
}

/** Ações que encerram a cobrança no cartão antes de mudar o acesso. */
export const ACOES_QUE_CANCELAM_RECORRENCIA: ReadonlySet<AcaoAuditoriaAdmin> = new Set([
  'GRANT_PERMANENT',
  'BLOCK_ACCESS',
  'CANCEL_STRIPE',
]);

export interface PedidoReembolsoAdmin {
  uid: string;
  cobrancaId: string;
  motivo: string;
  /** Ausente = devolver tudo o que resta. */
  valorCentavos?: number;
}

export function validarPedidoReembolsoAdmin(
  raw: unknown
): { ok: true; dados: PedidoReembolsoAdmin } | { ok: false; erro: string } {
  const body = raw && typeof raw === 'object' ? (raw as Record<string, unknown>) : {};
  const uid = typeof body.uid === 'string' ? body.uid.trim() : '';
  if (!REGEX_UID.test(uid)) return { ok: false, erro: 'Identificador do aluno inválido.' };
  const cobrancaId = typeof body.cobrancaId === 'string' ? body.cobrancaId.trim() : '';
  if (!/^(ch|py)_[a-zA-Z0-9_]{1,120}$/.test(cobrancaId)) return { ok: false, erro: 'Pagamento inválido.' };
  const motivo = sanitizarTextoSimples(body.motivo, 200);
  if (motivo.length < 3) return { ok: false, erro: 'Escreva o motivo do reembolso.' };
  if (body.valorCentavos === undefined || body.valorCentavos === null) {
    return { ok: true, dados: { uid, cobrancaId, motivo } };
  }
  const valorCentavos = Number(body.valorCentavos);
  if (!Number.isInteger(valorCentavos) || valorCentavos < 1) {
    return { ok: false, erro: 'Informe um valor de reembolso válido.' };
  }
  return { ok: true, dados: { uid, cobrancaId, motivo, valorCentavos } };
}

/** Texto livre digitado pelo aluno no pedido de reembolso. */
export function sanitizarMotivoReembolso(valor: unknown): string {
  return sanitizarTextoSimples(valor, 300);
}
