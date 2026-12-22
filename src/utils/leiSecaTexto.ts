import type { ArtigoIntegral, LeiIntegral, ParagrafoLei } from '../data/leis/tipos';
import type { ArtigoLeiSeca, GrifoArtigo } from '../types/autonomy';

export const semAcento = (t: string) => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

export const textoDe = (p: ParagrafoLei) => (typeof p === 'string' ? p : p[0]);
export const notaDe = (p: ParagrafoLei) => (typeof p === 'string' ? undefined : p[1]);
export const ehArtigo = (b: LeiIntegral['blocos'][number]): b is ArtigoIntegral => 'n' in b;

/** Ano da norma que deu a redação atual do trecho. */
export const anoDaNota = (nota: string | undefined) => Number(/\/(\d{4})$/.exec(nota ?? '')?.[1] ?? 0);
export const mudouRecentemente = (a: ArtigoIntegral) => a.p.some((p) => anoDaNota(notaDe(p)) >= 2025);

const numeroPuro = (n: string) => n.replace(/[º.\s]/g, '').toUpperCase();

/** "art. 121-a", "121 A" e "1.228" viram o número procurado; qualquer outro texto devolve nulo. */
export function lerNumeroArtigo(busca: string): string | null {
  const m = /^(?:art(?:igo)?s?\.?\s*)?(\d[\d.]*)\s*[ºo°]?\s*(?:-?\s*([a-z]{1,2}))?$/i.exec(busca.trim());
  return m ? `${m[1].replace(/\./g, '')}${m[2] ? `-${m[2].toUpperCase()}` : ''}` : null;
}

export function indiceDoArtigo(lei: LeiIntegral, numero: string): number {
  const alvo = numeroPuro(numero);
  return lei.blocos.findIndex((b) => ehArtigo(b) && numeroPuro(b.n) === alvo);
}

export function buscarNaLei(lei: LeiIntegral, busca: string): number[] {
  const termos = semAcento(busca).split(/\s+/).filter(Boolean);
  if (!termos.length) return [];
  return lei.blocos.flatMap((b, i) => {
    if (!ehArtigo(b)) return [];
    const alvo = semAcento(`${b.r ?? ''} ${b.p.map(textoDe).join(' ')}`);
    return termos.every((t) => alvo.includes(t)) ? [i] : [];
  });
}

/** Artigos citados no cabeçalho de um comentário: "Arts. 33, § 4º e 51 (Lei 11.343/06)" → 33 e 51. */
export function artigosCitados(cabecalho: string): string[] {
  const limpo = cabecalho.replace(
    /\([^)]*\)|\bLei[^,·]*?\d[\d.]*\/\d+|\bCF\/\d+|\bTema \d+|§§\s*\d+º?(?:-[A-Z])?(?:(?:,| e|–)\s*\d+º?(?:-[A-Z])?)*|§\s*\d+º?(?:-[A-Z])?/g,
    ' '
  );
  return [...limpo.matchAll(/\d[\d.]*º?(?:-[A-Z]+)?/g)].map((m) => numeroPuro(m[0]));
}

/** Junta cada dica ao artigo que traz o trecho comentado; sem trecho igual, ao primeiro citado. */
export function dicasPorArtigo(lei: LeiIntegral, comentados: ArtigoLeiSeca[]): Map<number, GrifoArtigo[]> {
  const mapa = new Map<number, GrifoArtigo[]>();
  for (const comentado of comentados) {
    const citados = artigosCitados(comentado.numero).map((n) => indiceDoArtigo(lei, n)).filter((i) => i >= 0);
    if (!citados.length) continue;
    for (const grifo of comentado.grifos) {
      const trecho = semAcento(grifo.trecho);
      const indice = citados.find((i) =>
        semAcento((lei.blocos[i] as ArtigoIntegral).p.map(textoDe).join(' ')).includes(trecho)) ?? citados[0];
      const lista = mapa.get(indice) ?? [];
      if (!lista.some((g) => g.nota === grifo.nota)) mapa.set(indice, [...lista, grifo]);
    }
  }
  return mapa;
}

export interface Trecho {
  texto: string;
  oculto?: boolean;
}

const EXTENSO = '(?:\\s*\\([^()]{2,45}\\))?';
const UNIDADE = '(?:\\s+(?:dias?|horas?|minutos?|m[eê]s(?:es)?|anos?|semanas?|votos?|membros?|km\\/h|metros?|por cento)(?:\\s+(?:úteis|corridos))?)?';
const DATA = '\\d{1,2}[ºo°]?\\s+de\\s+[a-zç]+\\s+de\\s+\\d{4}';
const REFERENCIA = `${DATA}|(?:arts?\\.|artigos?|§+|n[º°]s?|incisos?|Lei|Decreto|Emenda)\\s*\\d[\\d.\\/]*[ºo°]?(?:-[A-Z]+)?(?:(?:\\s+(?:a|e|ou)|,)\\s+\\d+[ºo°]?(?!\\s*\\())*`;
const PRAZO = `\\d+(?:[.,\\/]\\d+)*%?${EXTENSO}${UNIDADE}`;
const POR_EXTENSO = '(?:um|dois|duas|três|quatro|cinco|seis|oito|dez|doze|quinze|vinte|trinta|quarenta|sessenta|noventa)(?:\\s+e\\s+[a-zç]+)?\\s+(?:dias?|horas?|m[eê]s(?:es)?|anos?)';
const PALAVRAS = 'salvo|exceto|vedad[oa]s?|proibid[oa]s?|somente|apenas|exclusivamente|privativamente|independentemente|facultativ[oa]s?|obrigatóri[oa]s?|obrigatoriamente|imediatamente|poderá|deverá|insuscetíve(?:l|is)|inafiançáve(?:l|is)|imprescritíve(?:l|is)|reclusão|detenção|doloso|culposo|dobro|metade|(?:um|dois) terços?|prévia|público incondicionad[oa]|incondicionad[oa]|condicionad[oa]';
const LACUNA = new RegExp(`(?<ref>${REFERENCIA})|(?<oculto>${PRAZO}|[a-zç]+ vezes(?=\\))|(?:${POR_EXTENSO}|${PALAVRAS})(?![\\p{L}]))`, 'giu');

/** Esconde prazos, penas, quantidades e as palavras que as bancas trocam. */
export function esconderTermos(texto: string): Trecho[] {
  const trechos: Trecho[] = [];
  let fim = 0;
  // O rótulo do dispositivo ("§ 1º", "II -", "a)") nunca é escondido.
  const rotulo = /^(?:§\s*\d+º?(?:-[A-Z]+)?\.?|Parágrafo único\.|[IVXLCDM]+(?:-[A-Z])?\s*[-–]|[a-z]\)|\d+\s*[-.)])/.exec(texto)?.[0].length ?? 0;
  for (const m of texto.matchAll(LACUNA)) {
    if (m.index < rotulo || !m.groups?.oculto || (m.index > 0 && /[\p{L}\d]/u.test(texto[m.index - 1]))) continue;
    if (m.index > fim) trechos.push({ texto: texto.slice(fim, m.index) });
    trechos.push({ texto: m[0], oculto: true });
    fim = m.index + m[0].length;
  }
  if (fim < texto.length) trechos.push({ texto: texto.slice(fim) });
  return trechos;
}
