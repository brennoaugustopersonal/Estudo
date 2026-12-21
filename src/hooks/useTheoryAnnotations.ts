import { useEffect, useState } from 'react';

export type CorMarcaTexto = 'nenhuma' | 'amarelo' | 'verde' | 'azul' | 'rosa';

export interface EstadoAnotacoesTeoria {
  grifosSecoes: Record<string, CorMarcaTexto>; // chave: `${topicoId}::${secaoIdx}`
  notasTopicos: Record<string, string>; // chave: topicoId
}

import { useApp } from '../context/AppContext';
import { chaveAluno } from '../utils/studentStorage';

const ESTADO_INICIAL: EstadoAnotacoesTeoria = {
  grifosSecoes: {},
  notasTopicos: {},
};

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

export function useTheoryAnnotations() {
  const STORAGE_KEY = chaveAluno(useApp().uid, 'notas');
  const [estado, setEstado] = useState<EstadoAnotacoesTeoria>(() => {
    if (typeof window === 'undefined') return ESTADO_INICIAL;
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return ESTADO_INICIAL;
      const parsed = JSON.parse(raw);
      return {
        grifosSecoes:
          parsed && typeof parsed.grifosSecoes === 'object' ? parsed.grifosSecoes : {},
        notasTopicos:
          parsed && typeof parsed.notasTopicos === 'object' ? parsed.notasTopicos : {},
      };
    } catch {
      return ESTADO_INICIAL;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(estado));
    } catch {
      // ignora restrições de armazenamento
    }
  }, [estado]);

  const definirGrifoSecao = (topicoId: string, secaoIdx: number, cor: CorMarcaTexto) => {
    const chave = `${topicoId}::${secaoIdx}`;
    setEstado((prev) => {
      const next = { ...prev.grifosSecoes };
      if (cor === 'nenhuma') {
        delete next[chave];
      } else {
        next[chave] = cor;
      }
      return { ...prev, grifosSecoes: next };
    });
  };

  const obterGrifoSecao = (topicoId: string, secaoIdx: number): CorMarcaTexto => {
    return estado.grifosSecoes[`${topicoId}::${secaoIdx}`] || 'nenhuma';
  };

  const salvarNotaTopico = (topicoId: string, texto: string) => {
    setEstado((prev) => {
      const next = { ...prev.notasTopicos };
      if (!texto.trim()) {
        delete next[topicoId];
      } else {
        next[topicoId] = texto;
      }
      return { ...prev, notasTopicos: next };
    });
  };

  const obterNotaTopico = (topicoId: string): string => {
    return estado.notasTopicos[topicoId] || '';
  };

  const totalGrifos = Object.keys(estado.grifosSecoes).length;
  const totalNotas = Object.keys(estado.notasTopicos).length;

  return {
    definirGrifoSecao,
    obterGrifoSecao,
    salvarNotaTopico,
    obterNotaTopico,
    totalGrifos,
    totalNotas,
  };
}
