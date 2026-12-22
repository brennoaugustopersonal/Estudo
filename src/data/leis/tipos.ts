/** Texto e, quando houve mudança, a norma que deu a redação atual. "rubrica" marca o nome do crime ou do parágrafo. */
export type ParagrafoLei = string | [texto: string, nota: string];

export interface ArtigoIntegral {
  /** Número como se lê: "5º", "121-A". */
  n: string;
  /** Rubrica: "Homicídio simples". */
  r?: string;
  p: ParagrafoLei[];
}

export interface TituloLei {
  t: string;
  /** 0 parte, 1 livro, 2 título, 3 capítulo, 4 seção, 5 subseção. */
  l: number;
  o?: string;
}

export interface LeiIntegral {
  id: string;
  blocos: (ArtigoIntegral | TituloLei)[];
}

export interface IndiceLei {
  artigos: number;
  /** Artigos com texto alterado desde 2025. */
  mudancas: number;
  /** Norma mais recente que mexeu no texto. */
  ultima?: string;
}
