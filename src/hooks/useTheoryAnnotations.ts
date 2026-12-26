import { useSyncExternalStore } from 'react';
import { useApp } from '../context/AppContext';
import { gravarAreasSincronizadas, lerAreasSincronizadas, ouvirAreas, type CorGrifo } from '../utils/studentStorage';

export type CorMarcaTexto = 'nenhuma' | CorGrifo;

export const ESTILOS_GRIFO: Record<CorMarcaTexto, { label: string; swatch: string; classeSecao: string }> = {
  nenhuma: {
    label: 'Sem grifo',
    swatch: 'bg-slate-200 dark:bg-slate-700',
    classeSecao: '',
  },
  amarelo: {
    label: 'Amarelo (Revisar)',
    swatch: 'bg-amber-300',
    classeSecao:
      'bg-amber-50/90 dark:bg-amber-950/35 border-l-4 border-amber-400 pl-4 pr-3 py-3 rounded-r-xl',
  },
  verde: {
    label: 'Verde (Dominado)',
    swatch: 'bg-emerald-300',
    classeSecao:
      'bg-emerald-50/90 dark:bg-emerald-950/35 border-l-4 border-emerald-500 pl-4 pr-3 py-3 rounded-r-xl',
  },
  azul: {
    label: 'Azul (Doutrina)',
    swatch: 'bg-sky-300',
    classeSecao:
      'bg-sky-50/90 dark:bg-sky-950/35 border-l-4 border-sky-500 pl-4 pr-3 py-3 rounded-r-xl',
  },
  rosa: {
    label: 'Rosa (Pegadinha)',
    swatch: 'bg-rose-300',
    classeSecao:
      'bg-rose-50/90 dark:bg-rose-950/35 border-l-4 border-rose-500 pl-4 pr-3 py-3 rounded-r-xl',
  },
};

/** Grifos (chave `${topicoId}::${secaoIdx}`) e anotações das aulas; acompanham a conta do aluno. */
export function useTheoryAnnotations() {
  const { uid } = useApp();
  const { notas } = useSyncExternalStore(ouvirAreas, () => lerAreasSincronizadas(uid));

  const definirGrifoSecao = (topicoId: string, secaoIdx: number, cor: CorMarcaTexto) => {
    const atuais = lerAreasSincronizadas(uid).notas;
    const { [`${topicoId}::${secaoIdx}`]: _, ...grifosSecoes } = atuais.grifosSecoes;
    if (cor !== 'nenhuma') grifosSecoes[`${topicoId}::${secaoIdx}`] = cor;
    gravarAreasSincronizadas(uid, { notas: { ...atuais, grifosSecoes } });
  };

  const obterGrifoSecao = (topicoId: string, secaoIdx: number): CorMarcaTexto =>
    notas.grifosSecoes[`${topicoId}::${secaoIdx}`] || 'nenhuma';

  const salvarNotaTopico = (topicoId: string, texto: string) => {
    const atuais = lerAreasSincronizadas(uid).notas;
    const { [topicoId]: _, ...notasTopicos } = atuais.notasTopicos;
    if (texto.trim()) notasTopicos[topicoId] = texto;
    gravarAreasSincronizadas(uid, { notas: { ...atuais, notasTopicos } });
  };

  const obterNotaTopico = (topicoId: string): string => notas.notasTopicos[topicoId] || '';

  return {
    definirGrifoSecao,
    obterGrifoSecao,
    salvarNotaTopico,
    obterNotaTopico,
    totalGrifos: Object.keys(notas.grifosSecoes).length,
    totalNotas: Object.keys(notas.notasTopicos).length,
  };
}
