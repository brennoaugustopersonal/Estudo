/** Marca de leitura de um artigo do texto integral: "cp:121-A". */
export const idArtigo = (leiId: string, numero: string) => `${leiId}:${numero.replace(/[º\s]/g, '')}`;

const DO_TEXTO = /^([a-z][a-z0-9-]*):([\d.]+(?:-[A-Z]+)*)$/;
const TAMANHO_MAXIMO = 150;
const BASE64 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';
const POR_MAPA = 110 * 6;

/** Junta trechos separados por vírgula em linhas de até 150 letras. */
function emLinhas(prefixo: string, trechos: string[]): string[] {
  const saida: string[] = [];
  for (const trecho of trechos) {
    const atual = saida.at(-1);
    if (atual && atual.length + trecho.length < TAMANHO_MAXIMO) saida[saida.length - 1] = `${atual},${trecho}`;
    else saida.push(`${prefixo}=${trecho}`);
  }
  return saida;
}

/** Leitura muito salteada: um bit por artigo, a partir do número que aparece depois de "~". */
function emMapa(prefixo: string, numeros: number[]): string[] {
  const linhas = new Map<number, number[]>();
  for (const n of numeros) {
    const inicio = n - (n % POR_MAPA);
    const letras = linhas.get(inicio) ?? [];
    const letra = Math.floor((n - inicio) / 6);
    while (letras.length <= letra) letras.push(0);
    letras[letra] |= 1 << ((n - inicio) % 6);
    linhas.set(inicio, letras);
  }
  return [...linhas].map(([inicio, letras]) => `${prefixo}~${inicio}=${letras.map((v) => BASE64[v]).join('')}`);
}

/**
 * As regras do banco aceitam até 500 textos em `artigosLidos`, e só o Código Civil tem 2 mil
 * artigos. Cada lei vira poucas linhas: "@cp=1..12,14,121-A". Os números escritos com ponto,
 * como 1.228, ficam em linhas "@.codigo-civil=".
 */
export function compactarArtigos(ids: string[]): string[] {
  const soltos: string[] = [];
  const porLei = new Map<string, string[]>();
  for (const id of ids) {
    const partes = DO_TEXTO.exec(id);
    if (!partes) {
      soltos.push(id);
      continue;
    }
    const comPonto = /^[1-9]\.\d{3}$/.test(partes[2]);
    const chave = `${comPonto ? '.' : ''}${partes[1]}`;
    const numeros = porLei.get(chave) ?? [];
    numeros.push(comPonto ? partes[2].replace('.', '') : partes[2]);
    porLei.set(chave, numeros);
  }
  const linhas = [...porLei].flatMap(([lei, numeros]) => {
    const inteiros = numeros.filter((n) => /^\d{1,4}$/.test(n)).map(Number).sort((a, b) => a - b);
    const faixas: string[] = [];
    for (let i = 0; i < inteiros.length; i++) {
      const inicio = inteiros[i];
      while (inteiros[i + 1] <= inteiros[i] + 1) i++;
      faixas.push(inteiros[i] > inicio ? `${inicio}..${inteiros[i]}` : `${inicio}`);
    }
    const outros = [...new Set(numeros.filter((n) => !/^\d{1,4}$/.test(n)).sort())];
    const juntos = emLinhas(`@${lei}`, [...faixas, ...outros]);
    const comMapa = [...emMapa(`@${lei}`, inteiros), ...emLinhas(`@${lei}`, outros)];
    return comMapa.length < juntos.length ? comMapa : juntos;
  });
  return [...soltos, ...linhas];
}

export function expandirArtigos(linhas: string[]): string[] {
  const ids = linhas.flatMap((linha) => {
    const partes = /^@(\.?)([a-z][a-z0-9-]*)(?:~(\d{1,4}))?=(.+)$/.exec(linha);
    if (!partes) return [linha];
    const [, ponto, lei, mapa, conteudo] = partes;
    const id = (n: number) => `${lei}:${ponto ? String(n).replace(/(\d{3})$/, '.$1') : n}`;
    if (mapa) {
      return [...conteudo].flatMap((letra, i) =>
        [0, 1, 2, 3, 4, 5].filter((bit) => (BASE64.indexOf(letra) >> bit) & 1 && BASE64.includes(letra)).map((bit) => id(Number(mapa) + i * 6 + bit)));
    }
    return conteudo.split(',').flatMap((trecho) => {
      const faixa = /^(\d{1,4})(?:\.\.(\d{1,4}))?$/.exec(trecho);
      if (!faixa) return [`${lei}:${trecho}`];
      const [inicio, fim] = [Number(faixa[1]), Number(faixa[2] ?? faixa[1])];
      return Array.from({ length: Math.max(0, fim - inicio + 1) }, (_, i) => id(inicio + i));
    });
  });
  return [...new Set(ids)];
}
