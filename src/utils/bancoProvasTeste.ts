import { readdirSync, readFileSync } from 'node:fs';
import { montarBancoProvasReais, type PacoteProvas, type ProvaReal } from './provasReais';

const pasta = new URL('../data/provasReais/', import.meta.url);
const ler = <T>(arquivo: string) => JSON.parse(readFileSync(new URL(arquivo, pasta), 'utf8')) as T;

/** Cadernos oficiais lidos do disco, para os testes. O app usa `carregarProvasReais`. */
export const INDICE_PROVAS = ler<ProvaReal[]>('indice.json');
export const PACOTES_PROVAS = readdirSync(pasta)
  .filter((arquivo) => arquivo.endsWith('.json') && arquivo !== 'indice.json')
  .map((arquivo) => ({ nome: arquivo.replace('.json', ''), pacote: ler<PacoteProvas>(arquivo) }));
export const BANCO_PROVAS = montarBancoProvasReais(INDICE_PROVAS, PACOTES_PROVAS.map((p) => p.pacote));
