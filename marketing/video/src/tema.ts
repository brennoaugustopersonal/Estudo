import { loadFont } from '@remotion/fonts';
import { Easing, staticFile } from 'remotion';

// Fonte do app (Plus Jakarta Sans, licença OFL) empacotada em public/fontes:
// o render não depende de baixar nada da internet.
export const fontFamily = 'Plus Jakarta Sans';

loadFont({
  family: fontFamily,
  url: staticFile('fontes/plus-jakarta-sans-latin-wght-normal.woff2'),
  weight: '200 800',
  unicodeRange:
    'U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD',
});
loadFont({
  family: fontFamily,
  url: staticFile('fontes/plus-jakarta-sans-latin-ext-wght-normal.woff2'),
  weight: '200 800',
  unicodeRange:
    'U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C0, U+2113, U+2C60-2C7F, U+A720-A7FF',
});

// Cores da identidade do app (obsidiana + laranja)
export const COR = {
  fundo: '#050506',
  superficie: '#0b0b0f',
  superficie2: '#101016',
  borda: 'rgba(255,255,255,0.09)',
  laranja: '#f97316',
  laranjaForte: '#c2410c',
  laranjaClaro: '#fdba74',
  ouro: '#fbbf24',
  verde: '#34d399',
  texto: '#f4f4f5',
  textoSuave: '#a1a1aa',
  branco: '#ffffff',
} as const;

export const SUAVE = Easing.bezier(0.16, 1, 0.3, 1);
export const MOLA = Easing.spring({ damping: 200 });
export const CLAMP = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;

// Números verificados na base do app (scripts/auditoria-conteudo.ts)
export const NUMEROS = {
  questoes: 16287,
  carreiras: 151,
  topicosTeoria: 203,
  discursivas: 182,
  flashcards: 1047,
  bancas: 17,
} as const;

export const PRECOS = [
  { plano: 'Mensal', preco: 'R$ 39,90', periodo: 'por mês', detalhe: 'Cobrança mensal', destaque: false },
  { plano: 'Trimestral', preco: 'R$ 89,70', periodo: 'por trimestre', detalhe: 'Equivale a R$ 29,90/mês', destaque: false },
  { plano: 'Anual', preco: 'R$ 238,80', periodo: 'por ano', detalhe: 'Equivale a R$ 19,90/mês', destaque: true },
] as const;

export const formatarNumero = (n: number) => Math.round(n).toLocaleString('pt-BR');
