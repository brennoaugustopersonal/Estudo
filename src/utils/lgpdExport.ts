import type { User } from 'firebase/auth';
import {
  obterRotuloPlano,
  obterRotuloStatusAssinatura,
  type AssinaturaRegistro,
  type ResultadoStatusAcesso,
} from './subscription';

import { chaveAluno } from './studentStorage';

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
  const ler = (area: Parameters<typeof chaveAluno>[1]) => lerJsonLocalSeguro(chaveAluno(params.user.uid, area));
  let historicoEstudos: Record<string, unknown> | null = null;

  if (params.historicoEstudosJson) {
    try {
      const dados = JSON.parse(params.historicoEstudosJson);
      if (dados?.uid === params.user.uid) historicoEstudos = dados;
    } catch {
      historicoEstudos = null;
    }
  }

  if (!historicoEstudos) {
    historicoEstudos = {
      dadosPlataforma: ler('dados'),
      questoesRecortadas: ler('recortes'),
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
    assinatura: params.assinatura ? {
      plano: obterRotuloPlano(params.assinatura.planId, params.assinatura),
      status: obterRotuloStatusAssinatura(params.assinatura.status, params.assinatura),
      acessoLiberado: params.statusAcesso.temAcesso,
      expiraEmIso: params.statusAcesso.expiraEmIso,
    } : {
      plano: null,
      status: 'Não verificada',
      acessoLiberado: params.statusAcesso.temAcesso ? true : null,
      expiraEmIso: null,
    },
    historicoEstudos: {
      ...historicoEstudos,
      anotacoesTeoria: ler('notas'),
      flashcards: ler('flashcards'),
      rascunhosDiscursivas: ler('rascunhos'),
      carreirasFavoritas: ler('carreiras'),
      sessaoSimulado: ler('simulado'),
    },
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
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
