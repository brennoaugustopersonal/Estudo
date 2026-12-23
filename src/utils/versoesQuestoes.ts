import type { ItemRevisaoEspacada, Questao, TentativaRegistro } from '../types';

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

/**
 * Leva o histórico da questão repetida, que saiu do banco, para a equivalente que ficou.
 * Cada função devolve a mesma referência quando não há nada a trocar.
 */
export function historicoSemRepetidas(apelidos: Map<string, string>, questoes: Map<string, Questao>) {
  const atual = (id: string) => apelidos.get(id) ?? id;
  const { favoritas, revisoes } = vinculosDeEstudo(Object.fromEntries(apelidos));
  return {
    tentativas(lista: TentativaRegistro[]) {
      if (!lista.some((t) => apelidos.has(t.questaoId))) return lista;
      return lista.map((t) => {
        const questaoId = atual(t.questaoId);
        if (questaoId === t.questaoId) return t;
        // As alternativas podem estar em outra ordem: a letra marcada só vale se combinar com o resultado.
        const gabarito = questoes.get(questaoId)?.gabaritoOficial ?? t.respostaUsuario;
        const respostaUsuario = t.acertou ? gabarito : t.respostaUsuario === gabarito ? '' : t.respostaUsuario;
        return { ...t, questaoId, respostaUsuario };
      });
    },
    revisoes: (itens: ItemRevisaoEspacada[]) =>
      itens.some((i) => apelidos.has(i.questaoId)) ? revisoes(itens) : itens,
    favoritas: (ids: string[]) => (ids.some((id) => apelidos.has(id)) ? favoritas(ids) : ids),
    anotacoes(notas: Record<string, string>) {
      const antigas = Object.keys(notas).filter((id) => apelidos.has(id));
      if (!antigas.length) return notas;
      const novas = { ...notas };
      for (const id of antigas) {
        delete novas[id];
        const destino = atual(id);
        // A nuvem pode devolver a anotação antiga depois que ela já foi juntada.
        if (novas[destino]?.includes(notas[id])) continue;
        novas[destino] = [novas[destino], notas[id]].filter((n) => n?.trim()).join('\n\n');
      }
      return novas;
    },
  };
}
