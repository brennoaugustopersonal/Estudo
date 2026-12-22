import { useEffect, useRef } from 'react';

/** Altura da barra do topo do app, em px. */
const ALTURA_BARRA = 64;

/**
 * Ao trocar de questão, leva a tela ao começo do cartão se ele já tiver saído pelo topo.
 * Sem isso, quem toca em "Próxima" depois de um texto longo cai no meio da questão seguinte.
 */
export function useTopoDaQuestao<T extends HTMLElement>(questaoId: string | undefined) {
  const cartao = useRef<T>(null);
  const anterior = useRef(questaoId);
  useEffect(() => {
    const trocou = Boolean(anterior.current && questaoId && anterior.current !== questaoId);
    anterior.current = questaoId;
    if (trocou && cartao.current && cartao.current.getBoundingClientRect().top < ALTURA_BARRA) {
      cartao.current.scrollIntoView({ block: 'start' });
    }
  }, [questaoId]);
  return cartao;
}
