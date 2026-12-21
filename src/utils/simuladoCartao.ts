export interface ItemCartaoResumo {
  indice: number;
  numero: number;
  id: string;
  respondida: boolean;
  marcada: boolean;
}

export interface ResumoCartaoResposta {
  total: number;
  respondidas: number;
  emBranco: number;
  marcadas: number;
  itensEmBranco: ItemCartaoResumo[];
  itensMarcados: ItemCartaoResumo[];
  itens: ItemCartaoResumo[];
}

export function resumirCartaoResposta(
  questoes: { id: string }[],
  respostas: Record<string, string>,
  marcadasRevisao: string[]
): ResumoCartaoResposta {
  const conjuntoMarcadas = new Set(marcadasRevisao);
  const itens: ItemCartaoResumo[] = questoes.map((q, indice) => ({
    indice,
    numero: indice + 1,
    id: q.id,
    respondida: Boolean(respostas[q.id]),
    marcada: conjuntoMarcadas.has(q.id),
  }));

  const itensEmBranco = itens.filter((i) => !i.respondida);
  const itensMarcados = itens.filter((i) => i.marcada);

  return {
    total: itens.length,
    respondidas: itens.length - itensEmBranco.length,
    emBranco: itensEmBranco.length,
    marcadas: itensMarcados.length,
    itensEmBranco,
    itensMarcados,
    itens,
  };
}
