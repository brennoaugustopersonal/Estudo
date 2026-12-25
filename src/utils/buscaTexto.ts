import type { Concurso } from '../types';

export const semAcento = (texto: string) => texto.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

/** Sem acento, sem maiúscula e sem ponto de milhar: "Lei nº 11.343" e "lei nº 11343" ficam iguais. */
export const textoDeBusca = (texto: string) => semAcento(texto).replace(/(\d)\.(?=\d{3})/g, '$1');

/** Palavras da busca. Um trecho entre aspas vale inteiro. */
export function termosDaBusca(busca: string): string[] {
  return (textoDeBusca(busca).replace(/[“”]/g, '"').match(/"[^"]+"|[^\s"]+/g) ?? [])
    .map((t) => t.replace(/"/g, '').trim())
    .filter(Boolean);
}

/** Devolve um teste que aceita os textos com todas as palavras buscadas, em qualquer ordem. */
export function criarBusca(busca: string): (texto: string) => boolean {
  const termos = termosDaBusca(busca);
  return (texto) => {
    const alvo = textoDeBusca(texto);
    return termos.every((t) => alvo.includes(t));
  };
}

const LIGACOES = new Set(['de', 'da', 'do', 'das', 'dos', 'e', 'em', 'para']);

/** Posição da carreira na busca (menor é melhor) ou nulo se alguma palavra não aparece. */
function relevancia(c: Concurso, termos: string[]): number | null {
  const siglas = textoDeBusca(`${c.sigla} ${c.uf ?? ''}`).split(/[^a-z0-9]+/).filter(Boolean);
  const palavras = textoDeBusca(`${c.nome} ${c.cargo} ${c.orgao} ${c.banca} ${c.regiao ?? ''} ${c.subcategoria ?? ''}`)
    .split(/[^a-z0-9]+/)
    .filter(Boolean);
  let soma = 0;
  for (const t of termos) {
    if (siglas.includes(t)) continue;
    if (siglas.some((s) => s.startsWith(t) || s.endsWith(t))) soma += 1;
    else if (palavras.some((p) => p.startsWith(t))) soma += 2;
    else return null;
  }
  return soma;
}

/** Carreiras que atendem à busca, as de sigla igual primeiro. Sem busca, devolve a lista como veio. */
export function buscarCarreiras(carreiras: Concurso[], busca: string): Concurso[] {
  const termos = termosDaBusca(busca)
    .flatMap((t) => t.split(/[^a-z0-9]+/))
    .filter((t) => t && !LIGACOES.has(t));
  if (!termos.length) return carreiras;
  return carreiras
    .flatMap((concurso) => {
      const pontos = relevancia(concurso, termos);
      return pontos === null ? [] : [{ concurso, pontos }];
    })
    .sort((a, b) => a.pontos - b.pontos)
    .map((r) => r.concurso);
}
