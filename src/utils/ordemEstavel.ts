export function hashStr(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

/** Embaralha uma cópia da lista. A mesma chave dá sempre a mesma ordem. */
export function embaralharEstavel<T>(lista: readonly T[], chave: string): T[] {
  const itens = [...lista];
  let state = (hashStr(chave) ^ 0x9e3779b9) >>> 0;
  if (state === 0) state = 0x6d2b79f5;
  for (let i = itens.length - 1; i > 0; i--) {
    state ^= state << 13;
    state ^= state >>> 17;
    state ^= state << 5;
    const j = (state >>> 0) % (i + 1);
    [itens[i], itens[j]] = [itens[j], itens[i]];
  }
  return itens;
}

const LETRAS = ['A', 'B', 'C', 'D', 'E'];

/** Distribui as alternativas de uma questão escrita com a certa em posição fixa. */
export function embaralharAlternativas(
  id: string,
  opcoes: readonly string[],
  gabarito: string,
  justificativas?: Record<string, string>
) {
  const itens = embaralharEstavel(
    opcoes.map((texto, i) => ({ texto, antiga: LETRAS[i] })),
    id
  );
  return {
    alternativas: itens.map(({ texto }, i) => ({ letra: LETRAS[i], texto })),
    gabaritoOficial: LETRAS[itens.findIndex((it) => it.antiga === gabarito)],
    justificativaAlternativas:
      justificativas &&
      Object.fromEntries(itens.flatMap((it, i) => (justificativas[it.antiga] ? [[LETRAS[i], justificativas[it.antiga]]] : []))),
  };
}

const valor = (texto: string) => Number(texto.replace(/[^\d,.-]/g, '').replace(/\./g, '').replace(',', '.'));
/** Lista de números já em ordem crescente, como as bancas apresentam. */
const emOrdemNumerica = (opcoes: readonly string[]) =>
  opcoes.every((o) => /^\D{0,4}\d[\d.,]*\D{0,14}$/.test(o)) &&
  opcoes.every((o, i) => i === 0 || valor(opcoes[i - 1]) < valor(o));

/** Alternativas do exercício da aula em ordem estável, sem a certa sempre na mesma letra. */
export function distribuirExercicio<T extends { pergunta: string; opcoes: string[]; corretaIndex: number }>(ex: T): T {
  if (emOrdemNumerica(ex.opcoes)) return ex;
  const itens = embaralharEstavel(
    ex.opcoes.map((texto, i) => ({ texto, certa: i === ex.corretaIndex })),
    ex.pergunta
  );
  return { ...ex, opcoes: itens.map((it) => it.texto), corretaIndex: itens.findIndex((it) => it.certa) };
}
