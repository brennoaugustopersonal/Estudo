import React, { useLayoutEffect, useRef } from 'react';

interface DialogoUIProps {
  tituloId: string;
  aoFechar: () => void;
  children: React.ReactNode;
  lateral?: boolean;
}

export function acionadorDialogo(abrir: () => void) {
  return {
    'aria-haspopup': 'dialog' as const,
    onClick(evento: React.MouseEvent<HTMLButtonElement>) {
      // O Safari não foca o botão ao toque. showModal guarda o foco atual.
      evento.currentTarget.focus({ preventScroll: true });
      abrir();
    },
  };
}

export function navegarNoDialogo(evento: React.KeyboardEvent<HTMLDialogElement>) {
  evento.stopPropagation();
  if (evento.key !== 'Tab') return;

  // Evita que Tab passe para a barra do navegador nas extremidades.
  const controles = Array.from(evento.currentTarget.querySelectorAll<HTMLElement>(
    'button:enabled, input:enabled, a[href], select:enabled, textarea:enabled, [tabindex="0"]'
  )).filter((elemento) => elemento.getClientRects().length > 0);
  const primeiro = controles[0];
  const ultimo = controles.at(-1);
  const limite = evento.shiftKey ? primeiro : ultimo;
  if (evento.target === limite || evento.target === evento.currentTarget) {
    evento.preventDefault();
    (evento.shiftKey ? ultimo : primeiro)?.focus();
  }
}

// showModal torna o restante da página inerte. Fechar antes de desmontar
// permite ao navegador devolver o foco ao acionador, inclusive com Escape.
export function DialogoUI({ tituloId, aoFechar, children, lateral }: DialogoUIProps) {
  const ref = useRef<HTMLDialogElement>(null);

  useLayoutEffect(() => {
    const dialogo = ref.current!;
    dialogo.showModal();
    return () => dialogo.close();
  }, []);

  return (
    <dialog
      ref={ref}
      aria-modal="true"
      aria-labelledby={tituloId}
      className={`dialogo-ui ${lateral ? 'justify-start' : 'justify-center p-3 sm:p-4'}`}
      onCancel={(evento) => {
        evento.stopPropagation();
        evento.preventDefault();
        aoFechar();
      }}
      onKeyDown={navegarNoDialogo}
      onClick={(evento) => {
        if (evento.target === evento.currentTarget) aoFechar();
      }}
    >
      {children}
    </dialog>
  );
}
