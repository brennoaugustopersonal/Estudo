/** Gravações na nuvem que ainda esperam a vez. Vão na hora quando a tela é fechada ou o aluno sai da conta. */
const envios = new Set<() => Promise<unknown>>();

export function registrarEnvio(enviar: () => Promise<unknown>) {
  envios.add(enviar);
  return () => {
    envios.delete(enviar);
  };
}

/** Nunca prende o aluno: sem internet ou com a rede lenta, o que faltar vai na próxima abertura neste aparelho. */
export async function enviarPendencias(limiteMs = 4000) {
  if (!envios.size || !navigator.onLine) return;
  await Promise.race([
    Promise.allSettled([...envios].map((enviar) => enviar())),
    new Promise((resolve) => setTimeout(resolve, limiteMs)),
  ]);
}

if (typeof document !== 'undefined') {
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') void enviarPendencias();
  });
}
