/** Preserva a ação nativa do controle focado e o teclado de outros diálogos. */
export function ignorarAtalhoQuestao(evento: KeyboardEvent, dialogo?: HTMLElement | null) {
  if (evento.defaultPrevented || evento.isComposing || evento.ctrlKey || evento.altKey || evento.metaKey) {
    return true;
  }
  const alvo = evento.target as HTMLElement | null;
  if (alvo?.isContentEditable || alvo?.closest?.('input, textarea, select, [role="textbox"]')) {
    return true;
  }
  const ativacao = evento.key === 'Enter' || evento.code === 'Space';
  if (ativacao && (evento.repeat || alvo?.closest?.('button, a[href], summary, [role="button"], [role="link"]'))) {
    return true;
  }
  const modais = document.querySelectorAll('dialog[open], [aria-modal="true"], [role="dialog"], [role="alertdialog"]');
  return Array.from(modais).some((modal) => modal !== dialogo);
}
