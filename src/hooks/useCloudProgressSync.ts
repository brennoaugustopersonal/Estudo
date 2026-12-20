import { useEffect, useRef, useState } from 'react';
import { doc, getDoc, setDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../firebase';
import { useAuth } from '../context/AuthContext';
import { useApp } from '../context/AppContext';
import { construirSerieDesempenhoTemporal } from '../utils/dashboardCharts';

export type StatusSyncNuvem = 'idle' | 'syncing' | 'synced' | 'error';

/**
 * Sincronização compacta e com debounce entre progresso local e Firestore (/progress/{uid}).
 * Respeita estritamente os limites de schema das firestore.rules.
 */
export function useCloudProgressSync(habilitado: boolean) {
  const { user, acessoLiberado, atualizarConcursoPerfil } = useAuth();
  const {
    concursoAtivoId,
    xpTotal,
    estatisticas,
    tentativas,
    topicosEstudados,
    questoesFavoritas,
    progressoLeiSeca,
    marcarStatusTopico,
    alternarFavorito,
    alternarArtigoLido,
  } = useApp();

  const [statusSync, setStatusSync] = useState<StatusSyncNuvem>('idle');
  const [ultimaSyncIso, setUltimaSyncIso] = useState<string | null>(null);
  const ultimoHashRef = useRef<string>('');
  const hidratadoUidRef = useRef<string | null>(null);
  const ultimoConcursoPerfilRef = useRef<string>('');

  // Hidratação inicial única por usuário ao entrar em novo dispositivo (mescla favoritos/tópicos/artigos)
  useEffect(() => {
    if (!habilitado || !user || !acessoLiberado) return;
    if (hidratadoUidRef.current === user.uid) return;
    hidratadoUidRef.current = user.uid;

    let cancelado = false;
    (async () => {
      try {
        const snap = await getDoc(doc(db, 'progress', user.uid));
        if (cancelado || !snap.exists()) return;
        const data = snap.data() as {
          topicosEstudados?: Record<string, 'LIDO' | 'PRATICADO' | 'REVISADO' | 'DOMINADO'>;
          questoesFavoritas?: string[];
          artigosLidos?: string[];
        };

        if (data.topicosEstudados && typeof data.topicosEstudados === 'object') {
          Object.entries(data.topicosEstudados).forEach(([topId, status]) => {
            if (
              !topicosEstudados[topId] &&
              (status === 'LIDO' ||
                status === 'PRATICADO' ||
                status === 'REVISADO' ||
                status === 'DOMINADO')
            ) {
              marcarStatusTopico(topId, status);
            }
          });
        }

        if (Array.isArray(data.questoesFavoritas)) {
          const favSet = new Set(questoesFavoritas);
          data.questoesFavoritas.forEach((id) => {
            if (typeof id === 'string' && !favSet.has(id)) {
              alternarFavorito(id);
            }
          });
        }

        if (Array.isArray(data.artigosLidos)) {
          const lidosSet = new Set(progressoLeiSeca.artigosLidos);
          data.artigosLidos.forEach((id) => {
            if (typeof id === 'string' && !lidosSet.has(id)) {
              alternarArtigoLido(id);
            }
          });
        }
      } catch (err) {
        console.error('Erro ao hidratar progresso da nuvem:', err);
      }
    })();

    return () => {
      cancelado = true;
    };
  }, [
    habilitado,
    user,
    acessoLiberado,
    topicosEstudados,
    questoesFavoritas,
    progressoLeiSeca.artigosLidos,
    marcarStatusTopico,
    alternarFavorito,
    alternarArtigoLido,
  ]);

  // Escrita com debounce (>= 3.5s) apenas quando há alteração real
  useEffect(() => {
    if (!habilitado || !user || !acessoLiberado) return;

    const serie = construirSerieDesempenhoTemporal(tentativas, 'all');
    const resumoDiario: Record<string, { q: number; a: number; t: number }> = {};
    serie.series.slice(-365).forEach((ponto) => {
      resumoDiario[ponto.dataIso] = {
        q: ponto.questoes,
        a: ponto.acertos,
        t: ponto.tempoTotalSeg,
      };
    });

    const topicosCompactos: Record<string, string> = {};
    Object.entries(topicosEstudados)
      .slice(0, 580)
      .forEach(([k, v]) => {
        topicosCompactos[k] = v;
      });

    const favoritosLimitados = questoesFavoritas.slice(0, 300);
    const artigosLimitados = progressoLeiSeca.artigosLidos.slice(0, 500);
    const totalResolvidas = Math.max(0, Math.trunc(estatisticas.totalResolvidas));
    const totalAcertos = Math.min(totalResolvidas, Math.max(0, Math.trunc(estatisticas.totalAcertos)));
    const tempoMedioSegundos = Math.min(36000, Math.max(0, Math.round(estatisticas.tempoMedioSegundos)));
    const xpSeguro = Math.min(10000000, Math.max(0, Math.trunc(xpTotal)));

    const assinaturaHash = JSON.stringify({
      concursoAtivoId,
      xpSeguro,
      totalResolvidas,
      totalAcertos,
      tempoMedioSegundos,
      dias: Object.keys(resumoDiario).length,
      topicos: Object.keys(topicosCompactos).length,
      favoritos: favoritosLimitados.length,
      artigos: artigosLimitados.length,
    });

    if (assinaturaHash === ultimoHashRef.current) return;

    const timer = window.setTimeout(async () => {
      setStatusSync('syncing');
      try {
        await setDoc(doc(db, 'progress', user.uid), {
          uid: user.uid,
          concursoAtivoId,
          xpTotal: xpSeguro,
          totalResolvidas,
          totalAcertos,
          tempoMedioSegundos,
          resumoDiario,
          topicosEstudados: topicosCompactos,
          questoesFavoritas: favoritosLimitados,
          artigosLidos: artigosLimitados,
          updatedAt: serverTimestamp(),
        });
        ultimoHashRef.current = assinaturaHash;
        setUltimaSyncIso(new Date().toISOString());
        setStatusSync('synced');

        if (ultimoConcursoPerfilRef.current !== concursoAtivoId) {
          ultimoConcursoPerfilRef.current = concursoAtivoId;
          void atualizarConcursoPerfil(concursoAtivoId);
        }
      } catch (err) {
        console.error('Erro ao sincronizar progresso com a nuvem:', err);
        setStatusSync('error');
      }
    }, 3500);

    return () => window.clearTimeout(timer);
  }, [
    habilitado,
    user,
    acessoLiberado,
    concursoAtivoId,
    xpTotal,
    estatisticas.totalResolvidas,
    estatisticas.totalAcertos,
    estatisticas.tempoMedioSegundos,
    tentativas,
    topicosEstudados,
    questoesFavoritas,
    progressoLeiSeca.artigosLidos,
    atualizarConcursoPerfil,
  ]);

  return { statusSync, ultimaSyncIso };
}
