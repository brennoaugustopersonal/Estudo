declare const __VERSOES_QUESTOES__: Record<string, string>;

// Só vínculos de estudo acompanham a versão atual. Tentativas e notas mantêm a autoria original.
export function vinculosDeEstudo(versoes: Record<string, string>) {
  const atual = (id: string) => Object.hasOwn(versoes, id) ? versoes[id] : id;
  return {
    favoritas: (ids: string[]) => [...new Set(ids.map(atual))],
    revisoes<T extends { questaoId: string }>(itens: T[]) {
      const fila = new Map<string, T>();
      for (const item of itens) {
        const id = atual(item.questaoId);
        if (id === item.questaoId) fila.set(id, item);
        else if (!fila.has(id)) fila.set(id, { ...item, questaoId: id });
      }
      return [...fila.values()];
    },
    notasAnteriores(notas: Record<string, string>, emEdicao: string | null = null) {
      const ids = Object.keys(notas).filter(id => atual(id) !== id && notas[id].trim());
      // Apagar para reescrever não deve desmontar o campo que ainda está em foco.
      if (emEdicao && atual(emEdicao) !== emEdicao && !ids.includes(emEdicao)) ids.push(emEdicao);
      return ids.sort();
    },
  };
}

export const vinculos = vinculosDeEstudo(typeof __VERSOES_QUESTOES__ === 'undefined' ? {} : __VERSOES_QUESTOES__);
