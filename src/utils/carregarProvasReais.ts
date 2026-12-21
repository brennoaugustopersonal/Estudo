import type { BancoProvasReais, PacoteProvas, ProvaReal } from './provasReais';

/** Baixa os cadernos oficiais. Fica fora do pacote inicial e o service worker guarda a cópia. */
export async function carregarProvasReais(): Promise<BancoProvasReais> {
  const arquivos = import.meta.glob<{ default: unknown }>('../data/provasReais/*.json');
  const [{ montarBancoProvasReais }, conteudos] = await Promise.all([
    import('./provasReais'),
    Promise.all(
      Object.entries(arquivos).map(async ([caminho, carregar]) => [caminho, (await carregar()).default] as const)
    ),
  ]);
  const indice = conteudos.find(([caminho]) => caminho.endsWith('/indice.json'))?.[1] as ProvaReal[];
  const pacotes = conteudos.filter(([caminho]) => !caminho.endsWith('/indice.json')).map(([, c]) => c as PacoteProvas);
  return montarBancoProvasReais(indice, pacotes);
}
