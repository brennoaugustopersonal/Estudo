import { useCallback, useEffect, useRef, useState } from 'react';

const QUADROS_PARA_RESTAURAR = 30;

/** A tela chega aos poucos (carregamento sob demanda): insiste até a altura permitir a posição. */
function restaurarRolagem(posicao: number) {
  let quadro = 0;
  const tentar = () => {
    window.scrollTo(0, posicao);
    if (Math.abs(window.scrollY - posicao) > 2 && ++quadro < QUADROS_PARA_RESTAURAR) requestAnimationFrame(tentar);
  };
  requestAnimationFrame(tentar);
}

/**
 * Aba atual ligada ao histórico do navegador: trocar de aba começa do topo e o botão
 * Voltar (inclusive o do celular) devolve à aba anterior, na altura em que ela estava.
 */
export function useAbaNoHistorico<A extends string>(inicial: A, abas: ReadonlySet<A>) {
  const [aba, setAba] = useState(inicial);
  const atual = useRef(inicial);

  useEffect(() => {
    const restauracaoAnterior = window.history.scrollRestoration;
    window.history.scrollRestoration = 'manual';
    window.history.replaceState({ ...window.history.state, aba: atual.current }, '');
    const aoVoltar = (evento: PopStateEvent) => {
      const destino = evento.state?.aba as A | undefined;
      if (!destino || !abas.has(destino)) return;
      atual.current = destino;
      setAba(destino);
      restaurarRolagem(Number(evento.state.rolagem) || 0);
    };
    window.addEventListener('popstate', aoVoltar);
    return () => {
      window.removeEventListener('popstate', aoVoltar);
      window.history.scrollRestoration = restauracaoAnterior;
    };
  }, [abas]);

  const irPara = useCallback((destino: A) => {
    if (destino !== atual.current) {
      const estado = window.history.state;
      window.history.replaceState({ ...estado, aba: atual.current, rolagem: window.scrollY }, '');
      window.history.pushState({ ...estado, aba: destino, rolagem: 0 }, '');
      atual.current = destino;
      setAba(destino);
    }
    window.scrollTo({ top: 0 });
  }, []);

  return [aba, irPara] as const;
}
