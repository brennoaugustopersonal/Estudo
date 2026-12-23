import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react';
import { collection, doc, onSnapshot, runTransaction, serverTimestamp, type Timestamp } from 'firebase/firestore';
import { db } from '../firebase';
import { useApp } from '../context/AppContext';
import {
  juntar, juntarNotas, lerLinhas, medalhasGanhas, planejarEnvio, repartir, type Linha, type ParteRemota,
} from '../utils/nuvemEstudo';
import { registrarEnvio } from '../utils/pendenciasNuvem';
import { lerFlashcards, ouvirFlashcards, receberFlashcardsDaNuvem } from '../utils/studentStorage';
import type { StatusSyncNuvem } from './useCloudProgressSync';

const ESPERA_MS = 10_000;
const NOVA_TENTATIVA_MS = 30_000;
const NOVA_TENTATIVA_MAX_MS = 600_000;
/** Cabe com folga em uma transação do Firestore (10 MiB). */
const LIMITE_GRUPO_BYTES = 4_000_000;

type Conhecida = ParteRemota & { em: Timestamp | null };

/**
 * Leva o estudo do aluno (caderno de erros, flashcards, conquistas, discursivas, edital marcado,
 * cronograma, TAF, recortes e anotações) para a nuvem e traz o que foi feito em outro aparelho. Só começa depois do resumo (`pronto`), que diz
 * qual reinício ou restauração vale.
 */
export function useNuvemEstudo(pronto: boolean): { status: StatusSyncNuvem; salvoEm: string | null } {
  const {
    uid, geracao, substituirResumo, tentativas, itensRevisao, anotacoesQuestoes, anotacoesEm, historicoXP, medalhas,
    receberEstudo, fontesExtras, extrasParaNuvem, confirmarExtras,
  } = useApp();
  const flashcards = useSyncExternalStore(ouvirFlashcards, () => lerFlashcards(uid));
  const local = useMemo(
    () => ({ tentativas, itensRevisao, anotacoesQuestoes, anotacoesEm, historicoXP, medalhas, flashcards }),
    // As fontes dos extras só avisam que há o que enviar; o conteúdo é montado na hora.
    [tentativas, itensRevisao, anotacoesQuestoes, anotacoesEm, historicoXP, medalhas, flashcards, fontesExtras]
  );
  const atual = useRef(local);
  const agendar = useRef<() => void>(() => {});
  const [status, setStatus] = useState<StatusSyncNuvem>('idle');
  const [salvoEm, setSalvoEm] = useState<string | null>(null);
  const ativo = pronto && !substituirResumo;

  useEffect(() => {
    if (!ativo) return;
    const remotas = new Map<string, Conhecida>();
    const pasta = collection(db, 'estudos', uid, 'partes');
    let cancelado = false;
    let carregado = false;
    let emCurso: Promise<void> | null = null;
    let falhas = 0;
    let timer: number | undefined;
    let parar: (() => void) | undefined;

    const marcar = (espera: number) => {
      if (cancelado || !carregado || timer !== undefined) return;
      timer = window.setTimeout(enviar, espera);
    };
    const falhou = (tentarDeNovo: () => void) => {
      if (cancelado) return;
      setStatus('error');
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        timer = undefined;
        tentarDeNovo();
      }, Math.min(NOVA_TENTATIVA_MAX_MS, NOVA_TENTATIVA_MS * 2 ** falhas++));
    };

    function carregar() {
      setStatus('syncing');
      parar?.();
      parar = onSnapshot(pasta, { includeMetadataChanges: true }, (snap) => {
        if (cancelado || snap.metadata.fromCache) return;
        const novas: [string, Linha[]][] = [];
        const presentes = new Set<string>();
        for (const d of snap.docs) {
          presentes.add(d.id);
          const { geracao: g, dados, updatedAt } = d.data() as { geracao: string; dados: string; updatedAt: Timestamp | null };
          const conhecida = remotas.get(d.id);
          if (conhecida && updatedAt && conhecida.em?.isEqual(updatedAt)) continue;
          const linhas = lerLinhas(dados);
          remotas.set(d.id, { geracao: g, linhas, em: updatedAt });
          if (g === geracao) novas.push([d.id, linhas]);
        }
        for (const id of remotas.keys()) if (!presentes.has(id)) remotas.delete(id);
        if (novas.length) {
          const { flashcards: cartoes, ...estudo } = juntar(novas);
          receberEstudo(estudo);
          receberFlashcardsDaNuvem(uid, cartoes);
        }
        if (!carregado) {
          carregado = true;
          falhas = 0;
          marcar(1000);
        }
      }, () => {
        carregado = false;
        falhou(carregar);
      });
    }

    function enviar(): Promise<void> {
      window.clearTimeout(timer);
      timer = undefined;
      if (emCurso) marcar(3000);
      else emCurso = executar().finally(() => { emCurso = null; });
      return emCurso ?? Promise.resolve();
    }

    async function executar() {
      if (cancelado) return;
      const { anotacoesQuestoes: textos, anotacoesEm: em, medalhas: todas, ...resto } = atual.current;
      const envio = planejarEnvio(
        remotas,
        repartir({ ...resto, notas: juntarNotas(textos, em), medalhas: medalhasGanhas(todas), extras: extrasParaNuvem() }),
        geracao
      );
      if (!envio.size) {
        confirmarExtras();
        setStatus('synced');
        return;
      }
      setStatus('syncing');
      try {
        let conferidas = true;
        for (const grupo of agrupar(envio)) {
          conferidas = await gravar(grupo);
          if (cancelado) return;
          if (!conferidas) break;
        }
        falhas = 0;
        // Outro aparelho gravou no meio: a novidade chega pela escuta e a conta é refeita.
        if (!conferidas) return marcar(3000);
        confirmarExtras();
        setSalvoEm(new Date().toISOString());
        // Mudou alguma coisa durante a gravação: continua "salvando" até a próxima.
        if (timer === undefined) setStatus('synced');
      } catch {
        falhou(enviar);
      }
    }

    /** Só grava se nada mudou desde a última leitura; assim nenhum aparelho passa por cima do outro. */
    function gravar(grupo: [string, string | null][]) {
      const conhecidas = new Map(remotas);
      return runTransaction(db, async (tx) => {
        const [resumo, ...partes] = await Promise.all([
          tx.get(doc(db, 'progress', uid)),
          ...grupo.map(([id]) => tx.get(doc(pasta, id))),
        ]);
        if (cancelado || (resumo.data()?.geracao ?? '') !== geracao) return false;
        const mudou = partes.some((parte) => {
          const conhecida = conhecidas.get(parte.id);
          if (!parte.exists() || !conhecida) return parte.exists() !== !!conhecida;
          return !conhecida.em?.isEqual(parte.data().updatedAt);
        });
        if (mudou) return false;
        for (const [id, dados] of grupo) {
          if (dados === null) tx.delete(doc(pasta, id));
          else tx.set(doc(pasta, id), { uid, geracao, dados, updatedAt: serverTimestamp() });
        }
        return true;
      });
    }

    agendar.current = () => {
      if (carregado && !falhas) setStatus('syncing');
      marcar(ESPERA_MS);
    };
    const esquecer = registrarEnvio(async () => {
      await emCurso;
      if (carregado && timer !== undefined) await enviar();
    });
    carregar();
    return () => {
      cancelado = true;
      agendar.current = () => {};
      window.clearTimeout(timer);
      esquecer();
      parar?.();
    };
  }, [ativo, uid, geracao, receberEstudo, extrasParaNuvem, confirmarExtras]);

  useEffect(() => {
    atual.current = local;
    agendar.current();
  }, [local]);

  return { status: ativo ? status : 'idle', salvoEm };
}

/** Conquistas e XP vão no primeiro grupo: se chegassem depois das respostas, o outro aparelho premiaria de novo. */
function agrupar(envio: Map<string, Linha[] | null>): [string, string | null][][] {
  const ordem = (id: string) => (id[0] === 'm' || id[0] === 'x' ? 0 : 1);
  const grupos: [string, string | null][][] = [];
  let livre = 0;
  for (const [id, linhas] of [...envio].sort(([a], [b]) => ordem(a) - ordem(b))) {
    const dados = linhas && JSON.stringify(linhas);
    const tamanho = (dados?.length ?? 0) * 2;
    if (!grupos.length || tamanho > livre || grupos.at(-1)!.length >= 20) {
      grupos.push([]);
      livre = LIMITE_GRUPO_BYTES;
    }
    grupos.at(-1)!.push([id, dados]);
    livre -= tamanho;
  }
  return grupos;
}
