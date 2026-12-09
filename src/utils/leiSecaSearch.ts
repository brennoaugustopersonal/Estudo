import type { ArtigoLeiSeca } from '../types/autonomy';
import type { Questao } from '../types';

export function normalizarBuscaLeiSeca(texto: string): string {
  return texto
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/n[º°]\s*/g, '')
    .replace(/[^a-z0-9]+/g, '');
}

export function artigoLeiSecaCorrespondeBusca(artigo: ArtigoLeiSeca, busca: string): boolean {
  const termos = busca
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .match(/[a-z0-9]+/g);
  if (!termos?.length) return true;
  const textoNormalizado = [artigo.numero, artigo.epigrafe, artigo.texto, artigo.topicoRelacionado]
    .map((campo) => normalizarBuscaLeiSeca(campo))
    .join(' ');
  return termos.every((termo) => textoNormalizado.includes(termo));
}

function normalizarRotuloTopico(texto: string): string {
  return texto
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

export function resolverPresetQuestoesArtigo(
  artigo: ArtigoLeiSeca,
  questoes: Questao[],
  disciplinaId?: string
): { disciplinaId?: string; busca?: string } {
  const base = disciplinaId ? questoes.filter((q) => q.disciplinaId === disciplinaId) : questoes;
  const alvo = normalizarRotuloTopico(artigo.topicoRelacionado);
  if (!alvo || base.length === 0) return { disciplinaId };

  const grupos = new Map<string, number>();
  for (const questao of base) {
    const nome = normalizarRotuloTopico(questao.topicoNome);
    const id = normalizarRotuloTopico(questao.topicoId.replace(/-/g, ' '));
    if (nome === alvo || id === alvo) {
      grupos.set(questao.topicoNome, (grupos.get(questao.topicoNome) || 0) + 1);
    }
  }

  const melhor = Array.from(grupos.entries()).sort((a, b) => b[1] - a[1])[0];
  if (!melhor) return { disciplinaId };
  return { disciplinaId, busca: melhor[0] };
}
