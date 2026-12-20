import { useEffect, useMemo, useRef, useState } from 'react';
import { doc, getDocFromServer, runTransaction, serverTimestamp } from 'firebase/firestore';
import { db } from '../firebase';
import { useAuth } from '../context/AuthContext';
import { useApp } from '../context/AppContext';
import { construirSerieDesempenhoTemporal } from '../utils/dashboardCharts';
import { lerProgresso, reconciliarProgresso, type ProgressoCompacto } from '../utils/cloudProgress';

export type StatusSyncNuvem = 'idle' | 'syncing' | 'synced' | 'error';

export function useCloudProgressSync(habilitado: boolean) {
  const { user, acessoLiberado, atualizarConcursoPerfil } = useAuth();
  const {
    uid, concursoAtivoId, xpTotal, estatisticas, tentativas, topicosEstudados,
    questoesFavoritas, progressoLeiSeca, hidratarProgresso,
  } = useApp();
  const ativo = habilitado && acessoLiberado && user?.uid === uid;
  const [statusSync, setStatusSync] = useState<StatusSyncNuvem>('idle');
  const [ultimaSyncIso, setUltimaSyncIso] = useState<string | null>(null);
  const [pronto, setPronto] = useState(false);
  const anterior = useRef<ProgressoCompacto>(lerProgresso());
  const fila = useRef(Promise.resolve());

  useEffect(() => {
    setPronto(false);
    if (!ativo) return;
    let cancelado = false;
    let timer: number;
    async function carregar() {
      try {
        setStatusSync('syncing');
        const snap = await getDocFromServer(doc(db, 'progress', uid));
        if (cancelado) return;
        const remoto = lerProgresso(snap.data());
        anterior.current = remoto;
        hidratarProgresso(remoto);
        setPronto(true);
      } catch {
        if (cancelado) return;
        setStatusSync('error');
        timer = window.setTimeout(carregar, 30000);
      }
    }
    void carregar();
    return () => {
      cancelado = true;
      window.clearTimeout(timer);
    };
  }, [ativo, uid, hidratarProgresso]);

  const resumoDiario = useMemo(() => Object.fromEntries(
    construirSerieDesempenhoTemporal(tentativas, 'all').series.slice(-365).map(p => [
      p.dataIso, { q: p.questoes, a: p.acertos, t: p.tempoTotalSeg },
    ])
  ), [tentativas]);
  const { totalResolvidas, totalAcertos, tempoMedioSegundos } = estatisticas;
  const { artigosLidos } = progressoLeiSeca;
  useEffect(() => {
    if (!ativo || !pronto) return;
    const local = lerProgresso({
      concursoAtivoId, xpTotal, totalResolvidas, totalAcertos,
      tempoMedioSegundos: Math.round(tempoMedioSegundos),
      resumoDiario, topicosEstudados, questoesFavoritas, artigosLidos,
    });
    let cancelado = false;
    const ref = doc(db, 'progress', uid);
    const gravar = async () => {
      if (cancelado) return;
      setStatusSync('syncing');
      try {
        const salvo = await runTransaction(db, async tx => {
          const snap = await tx.get(ref);
          if (cancelado) return;
          const remoto = lerProgresso(snap.data());
          const dados = reconciliarProgresso(remoto, local, anterior.current);
          if (!snap.exists() || JSON.stringify(dados) !== JSON.stringify(remoto)) {
            tx.set(ref, { uid, ...dados, updatedAt: serverTimestamp() });
          }
          return dados;
        });
        if (!salvo) return;
        const mudouCarreira = anterior.current.concursoAtivoId !== salvo.concursoAtivoId;
        anterior.current = local;
        if (cancelado) return;
        if (mudouCarreira) void atualizarConcursoPerfil(concursoAtivoId);
        setUltimaSyncIso(new Date().toISOString());
        setStatusSync('synced');
      } catch {
        if (cancelado) return;
        setStatusSync('error');
        timer = window.setTimeout(enfileirar, 30000);
      }
    };
    const enfileirar = () => { fila.current = fila.current.then(gravar); };
    let timer = window.setTimeout(enfileirar, 3500);
    return () => {
      cancelado = true;
      window.clearTimeout(timer);
    };
  }, [ativo, pronto, uid, concursoAtivoId, xpTotal, totalResolvidas, totalAcertos,
    tempoMedioSegundos, resumoDiario, topicosEstudados, questoesFavoritas, artigosLidos,
    atualizarConcursoPerfil]);
  return { statusSync, ultimaSyncIso };
}
