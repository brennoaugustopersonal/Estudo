export type BlocoTexto = { tipo: 'paragrafo'; texto: string } | { tipo: 'lista'; itens: string[] };

const MARCADORES = [/(?<![\p{L}\d§º])\((\d{1,2})\)\s+/gu, /(?<=^|[\s:;.])(\d{1,2})\)\s+/gu];

/** "(1) … (2) … (3) …" dentro de um parágrafo vira lista; o que vem depois do último item volta a ser parágrafo. */
function separarLista(paragrafo: string): BlocoTexto[] {
  for (const marcador of MARCADORES) {
    const achados = [...paragrafo.matchAll(marcador)];
    if (achados.length < 3 || achados.some((m, i) => Number(m[1]) !== i + 1)) continue;
    const itens = achados.map((m, i) =>
      paragrafo.slice(m.index + m[0].length, achados[i + 1]?.index ?? paragrafo.length).trim().replace(/(?:[;,]| e|; e)$/u, '').trim()
    );
    const introducao = paragrafo.slice(0, achados[0].index).trim();
    const ultimo = itens[itens.length - 1];
    const fim = ultimo.match(/^.*?[^\s.\d]{3,}[)"”]?[.!](?=\s+[\p{Lu}"“])/su)?.[0];
    const resto = fim ? ultimo.slice(fim.length).trim() : '';
    if (fim) itens[itens.length - 1] = fim;
    return [
      ...(introducao ? [{ tipo: 'paragrafo' as const, texto: introducao }] : []),
      { tipo: 'lista', itens },
      ...(resto ? [{ tipo: 'paragrafo' as const, texto: resto }] : []),
    ];
  }
  return [{ tipo: 'paragrafo', texto: paragrafo }];
}

export function formatarAula(texto: string): BlocoTexto[] {
  return texto
    .replace(/\s*(?:->|=>)\s*/g, ' → ')
    .split(/\n{2,}/)
    .filter((p) => p.trim())
    .flatMap((p) => separarLista(p.trim()));
}
