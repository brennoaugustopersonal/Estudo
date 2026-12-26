import type { User } from 'firebase/auth';
import {
  obterRotuloPlano,
  obterRotuloStatusAssinatura,
  type AssinaturaRegistro,
  type ResultadoStatusAcesso,
} from './subscription';

import type { Linha } from './nuvemEstudo';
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
  estudosNaNuvem?: unknown;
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
    estudosNaNuvem: params.estudosNaNuvem ?? null,
  };
}

async function lerEstudosNaNuvem(uid: string) {
  if (!navigator.onLine) return null;
  try {
    const [{ collection, doc, getDocFromServer, getDocsFromServer }, { db }, { juntar, lerLinhas }] = await Promise.all([
      import('firebase/firestore'),
      import('../firebase'),
      // Sob demanda: traz a lista de editais, pesada demais para a página de abertura.
      import('./nuvemEstudo'),
    ]);
    const [resumo, partes] = await Promise.all([
      getDocFromServer(doc(db, 'progress', uid)),
      getDocsFromServer(collection(db, 'estudos', uid, 'partes')),
    ]);
    const { extras, ...estudo } = juntar(partes.docs.map((d): [string, Linha[]] => [d.id, lerLinhas(d.data().dados)]));
    return {
      resumo: resumo.data() ?? null,
      ...estudo,
      discursivasAnotacoesEditalCronogramaTafRecortes: Object.fromEntries(Object.entries(extras).map(([chave, { em, valor }]) =>
        [chave, { editadoEm: em || null, valor: valor === null ? null : JSON.parse(valor) }])),
    };
  } catch {
    return null;
  }
}

/** Devolve se o arquivo saiu com o que está na nuvem, além dos dados deste aparelho. */
export async function baixarDadosLgpdUsuario(params: {
  user: User;
  displayName?: string | null;
  assinatura: AssinaturaRegistro | null;
  statusAcesso: ResultadoStatusAcesso;
  historicoEstudosJson?: string | null;
}): Promise<boolean> {
  const estudosNaNuvem = await lerEstudosNaNuvem(params.user.uid);
  const payload = montarPayloadLgpd({ ...params, estudosNaNuvem });
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `metaconcursos-meus-dados-${new Date().toISOString().slice(0, 10)}.json`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  return estudosNaNuvem !== null;
}
