/** Marca de leitura de um artigo do texto integral: "cp:121-A". */
export const idArtigo = (leiId: string, numero: string) => `${leiId}:${numero.replace(/[º\s]/g, '')}`;

const DO_TEXTO = /^([a-z][a-z0-9-]*):([\d.]+(?:-[A-Z]+)*)$/;
const TAMANHO_MAXIMO = 150;

/**
 * As regras do banco aceitam até 500 textos em `artigosLidos`, e só o Código Civil tem 2 mil
 * artigos. Cada lei vira poucas linhas: "@cp=1..12,14,121-A".
 */
export function compactarArtigos(ids: string[]): string[] {
  const soltos: string[] = [];
  const porLei = new Map<string, string[]>();
  for (const id of ids) {
    const partes = DO_TEXTO.exec(id);
    if (!partes) soltos.push(id);
    else porLei.set(partes[1], [...(porLei.get(partes[1]) ?? []), partes[2]]);
  }
  const linhas = [...porLei].flatMap(([lei, numeros]) => {
    const inteiros = numeros.filter((n) => /^\d+$/.test(n)).map(Number).sort((a, b) => a - b);
    const trechos: string[] = [];
    for (let i = 0; i < inteiros.length; i++) {
      const inicio = inteiros[i];
      while (inteiros[i + 1] <= inteiros[i] + 1) i++;
      trechos.push(inteiros[i] > inicio ? `${inicio}..${inteiros[i]}` : `${inicio}`);
    }
    trechos.push(...new Set(numeros.filter((n) => !/^\d+$/.test(n)).sort()));
    const saida: string[] = [];
    for (const trecho of trechos) {
      const atual = saida.at(-1);
      if (atual && atual.length + trecho.length < TAMANHO_MAXIMO) saida[saida.length - 1] = `${atual},${trecho}`;
      else saida.push(`@${lei}=${trecho}`);
    }
    return saida;
  });
  return [...soltos, ...linhas];
}

export function expandirArtigos(linhas: string[]): string[] {
  const ids = linhas.flatMap((linha) => {
    const partes = /^@([a-z][a-z0-9-]*)=(.+)$/.exec(linha);
    if (!partes) return [linha];
    return partes[2].split(',').flatMap((trecho) => {
      const faixa = /^(\d{1,4})\.\.(\d{1,4})$/.exec(trecho);
      if (!faixa) return [`${partes[1]}:${trecho}`];
      const [inicio, fim] = [Number(faixa[1]), Number(faixa[2])];
      return Array.from({ length: Math.max(0, fim - inicio + 1) }, (_, i) => `${partes[1]}:${inicio + i}`);
    });
  });
  return [...new Set(ids)];
}
