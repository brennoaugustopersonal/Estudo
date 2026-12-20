import type { User } from 'firebase/auth';
import {
  obterRotuloPlano,
  obterRotuloStatusAssinatura,
  type AssinaturaRegistro,
  type ResultadoStatusAcesso,
} from './subscription';

const STORAGE_KEY_ESTUDO = 'concursos_plataforma_dados_v2';
const STORAGE_KEY_RECORTES = 'concursos_recortes_v1';

function lerJsonLocalSeguro(chave: string): unknown {
  try {
    const raw = localStorage.getItem(chave);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

export function montarPayloadLgpd(params: {
  user: User;
  displayName?: string | null;
  assinatura: AssinaturaRegistro | null;
  statusAcesso: ResultadoStatusAcesso;
  historicoEstudosJson?: string | null;
}) {
  const provedorPrincipal = params.user.providerData?.[0]?.providerId ?? 'password';
  let historicoEstudos: unknown = null;

  if (params.historicoEstudosJson) {
    try {
      historicoEstudos = JSON.parse(params.historicoEstudosJson);
    } catch {
      historicoEstudos = null;
    }
  }

  if (!historicoEstudos) {
    historicoEstudos = {
      dadosPlataforma: lerJsonLocalSeguro(STORAGE_KEY_ESTUDO),
      questoesRecortadas: lerJsonLocalSeguro(STORAGE_KEY_RECORTES),
    };
  }

  return {
    plataforma: 'MetaConcursos',
    baseLegal: 'LGPD Art. 18 (Portabilidade e Acesso aos Dados)',
    exportadoEmIso: new Date().toISOString(),
    conta: {
      uid: params.user.uid,
      email: params.user.email,
      nome: params.displayName || params.user.displayName || null,
      provedor: provedorPrincipal,
      emailVerificado: params.user.emailVerified,
    },
    assinatura: {
      plano: obterRotuloPlano(params.assinatura?.planId),
      status: obterRotuloStatusAssinatura(params.assinatura?.status),
      acessoLiberado: params.statusAcesso.temAcesso,
      expiraEmIso: params.statusAcesso.expiraEmIso,
    },
    historicoEstudos,
  };
}

export function baixarDadosLgpdUsuario(params: {
  user: User;
  displayName?: string | null;
  assinatura: AssinaturaRegistro | null;
  statusAcesso: ResultadoStatusAcesso;
  historicoEstudosJson?: string | null;
}): void {
  const payload = montarPayloadLgpd(params);
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `metaconcursos-meus-dados-${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
  URL.revokeObjectURL(url);
}
