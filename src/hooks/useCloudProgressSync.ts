import { useEffect, useMemo, useRef, useState } from 'react';
import { doc, onSnapshot, runTransaction, serverTimestamp } from 'firebase/firestore';
import { db } from '../firebase';
import { useAuth } from '../context/AuthContext';
import { useApp } from '../context/AppContext';
import { construirSerieDesempenhoTemporal } from '../utils/dashboardCharts';
import { documentoProgresso, lerProgresso, reconciliarProgresso, type ProgressoCompacto } from '../utils/cloudProgress';
import { obterMetaSemanalQuestoes } from '../utils/goals';
import { registrarEnvio } from '../utils/pendenciasNuvem';

export type StatusSyncNuvem = 'idle' | 'syncing' | 'synced' | 'error';

export function useCloudProgressSync(habilitado: boolean) {
  const { user, acessoLiberado, atualizarConcursoPerfil } = useAuth();
  const {
    uid, concursoAtivoId, xpTotal, estatisticas, tentativas, topicosEstudados,
    questoesFavoritas, progressoLeiSeca, metasEstudo, onboardingConcluido,
    licoesConcluidas, simuladosRecentes, hidratarProgresso, geracao, geracaoBase,
    substituirResumo, confirmarResumo,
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
    let parar: (() => void) | undefined;
    function falhou() {
      if (cancelado) return;
      parar?.();
      setPronto(false);
      setStatusSync('error');
      timer = window.setTimeout(carregar, 30000);
    }
    function carregar() {
      let inicial = true;
      setStatusSync('syncing');
      parar = onSnapshot(doc(db, 'progress', uid), { includeMetadataChanges: true }, snap => {
        if (cancelado || snap.metadata.fromCache || snap.metadata.hasPendingWrites) return;
        const remoto = lerProgresso(snap.data());
        if (!inicial && (substituirResumo || remoto.geracao === geracao)) return;
        inicial = false;
        try {
          anterior.current = remoto;
          if (!substituirResumo) hidratarProgresso(remoto);
          setPronto(true);
        } catch {
          falhou();
        }
      }, falhou);
    }
    carregar();
    return () => {
      cancelado = true;
      parar?.();
      window.clearTimeout(timer);
    };
  }, [ativo, uid, hidratarProgresso, geracao, substituirResumo]);

  const resumoDiario = useMemo(() => Object.fromEntries(
    construirSerieDesempenhoTemporal(tentativas, 'all').series.slice(-365).map(p => [
      p.dataIso, { q: p.questoes, a: p.acertos, t: p.tempoTotalSeg },
    ])
  ), [tentativas]);
  const { totalResolvidas, totalAcertos, tempoMedioSegundos } = estatisticas;
  const { artigosLidos } = progressoLeiSeca;
  const metaSemanalQuestoes = obterMetaSemanalQuestoes(metasEstudo);
  useEffect(() => {
    if (!ativo || !pronto) return;
    const local = lerProgresso({
      geracao, concursoAtivoId, xpTotal, totalResolvidas, totalAcertos,
      tempoMedioSegundos: Math.round(tempoMedioSegundos),
      resumoDiario, topicosEstudados, questoesFavoritas, artigosLidos,
      metaSemanalQuestoes, onboardingConcluido, licoesConcluidas, simuladosRecentes,
    });
    let cancelado = false;
    let salvo = false;
    const ref = doc(db, 'progress', uid);
    const gravar = async () => {
      if (cancelado || salvo) return;
      setStatusSync('syncing');
      try {
        const gravado = await runTransaction(db, async tx => {
          const snap = await tx.get(ref);
          if (cancelado) return;
          const remoto = lerProgresso(snap.data());
          const dados = reconciliarProgresso(remoto, local, anterior.current, substituirResumo ? geracaoBase : undefined);
          if (!snap.exists() || JSON.stringify(dados) !== JSON.stringify(remoto)) {
            tx.set(ref, { uid, ...documentoProgresso(dados), updatedAt: serverTimestamp() });
          }
          return dados;
        });
        if (!gravado) return;
        if (substituirResumo) confirmarResumo(geracao);
        if (gravado.geracao !== geracao) return;
        const mudouCarreira = anterior.current.concursoAtivoId !== gravado.concursoAtivoId;
        anterior.current = local;
        if (cancelado) return;
        salvo = true;
        if (mudouCarreira && gravado.concursoAtivoId) void atualizarConcursoPerfil(gravado.concursoAtivoId);
        setUltimaSyncIso(new Date().toISOString());
        setStatusSync('synced');
      } catch {
        if (cancelado) return;
        setStatusSync('error');
        timer = window.setTimeout(enfileirar, 30000);
      }
    };
    const enfileirar = () => { fila.current = fila.current.then(gravar); };
    let timer = window.setTimeout(enfileirar, substituirResumo ? 0 : 3500);
    const esquecer = registrarEnvio(() => {
      enfileirar();
      return fila.current;
    });
    return () => {
      cancelado = true;
      esquecer();
      window.clearTimeout(timer);
    };
  }, [ativo, pronto, uid, concursoAtivoId, xpTotal, totalResolvidas, totalAcertos,
    tempoMedioSegundos, resumoDiario, topicosEstudados, questoesFavoritas, artigosLidos,
    metaSemanalQuestoes, onboardingConcluido, licoesConcluidas, simuladosRecentes,
    atualizarConcursoPerfil, geracao, geracaoBase, substituirResumo, confirmarResumo]);
  return { statusSync, ultimaSyncIso, pronto: ativo && pronto };
}
