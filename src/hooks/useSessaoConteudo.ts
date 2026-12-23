import { useCallback, useEffect, useState } from 'react';
import { CHAVE_CONTEUDO_LIBERADO } from '../config/sessaoConteudo';
import { auth } from '../firebase';

export type SessaoConteudo = 'pendente' | 'pronta' | 'negada';

const RENOVAR_ANTES_MS = 6 * 60 * 60 * 1000;
const CONFERIR_A_CADA_MS = 10 * 60 * 1000;
/** A conta acabou de ser criada ou paga: o servidor pode levar alguns segundos para enxergar. */
const ESPERAS_MS = [1000, 2500, 5000];

function restante(uid: string): number {
  try {
    const salvo = JSON.parse(localStorage.getItem(CHAVE_CONTEUDO_LIBERADO) ?? 'null');
    return salvo?.uid === uid ? Number(salvo.ate) - Date.now() || 0 : 0;
  } catch {
    return 0;
  }
}

async function pedir(uid: string): Promise<'pronta' | 'negada' | 'sem-resposta'> {
  const usuario = auth.currentUser;
  if (usuario?.uid !== uid) return 'sem-resposta';
  try {
    const resposta = await fetch('/api/conteudo/sessao', {
      method: 'POST', headers: { Authorization: `Bearer ${await usuario.getIdToken()}` },
      signal: AbortSignal.timeout(15_000),
    });
    if ([401, 402, 403].includes(resposta.status)) return 'negada';
    if (!resposta.ok) return 'sem-resposta';
    const { duracaoMs } = await resposta.json();
    localStorage.setItem(CHAVE_CONTEUDO_LIBERADO, JSON.stringify({ uid, ate: Date.now() + Number(duracaoMs) }));
    return 'pronta';
  } catch {
    return 'sem-resposta';
  }
}

/**
 * Pede ao servidor a liberação dos arquivos de estudo antes de abrir a área do aluno e a renova em
 * segundo plano. Sem internet, ou se o servidor não responder, a área abre com o que já foi baixado.
 */
export function useSessaoConteudo(uid: string): { sessao: SessaoConteudo; tentarDeNovo: () => void } {
  const [sessao, setSessao] = useState<SessaoConteudo>(() => (restante(uid) > 60_000 || !navigator.onLine ? 'pronta' : 'pendente'));
  const [rodada, setRodada] = useState(0);
  const tentarDeNovo = useCallback(() => {
    setSessao('pendente');
    setRodada((r) => r + 1);
  }, []);

  useEffect(() => {
    let cancelado = false;
    let emCurso = false;
    const renovar = async () => {
      if (emCurso || cancelado || !navigator.onLine || restante(uid) > RENOVAR_ANTES_MS) return;
      emCurso = true;
      let resultado = await pedir(uid);
      for (const espera of ESPERAS_MS) {
        if (resultado !== 'negada' || cancelado) break;
        await new Promise((ok) => setTimeout(ok, espera));
        if (!cancelado) resultado = await pedir(uid);
      }
      emCurso = false;
      if (cancelado) return;
      // Uma renovação recusada não derruba quem já está estudando: o plano vencido leva à tela de planos.
      setSessao((atual) => (atual === 'pendente' ? (resultado === 'negada' ? 'negada' : 'pronta') : atual));
    };
    const aoVoltar = () => { if (document.visibilityState === 'visible') void renovar(); };
    void renovar();
    const relogio = window.setInterval(renovar, CONFERIR_A_CADA_MS);
    window.addEventListener('online', renovar);
    document.addEventListener('visibilitychange', aoVoltar);
    return () => {
      cancelado = true;
      window.clearInterval(relogio);
      window.removeEventListener('online', renovar);
      document.removeEventListener('visibilitychange', aoVoltar);
    };
  }, [uid, rodada]);

  return { sessao, tentarDeNovo };
}
