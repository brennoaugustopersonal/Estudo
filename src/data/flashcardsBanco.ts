import { TEORIA_COMPLETA_DATA } from './teoriaCompleta';
import { refDoComentado } from '../utils/leiSecaAcervo';
import type { RefLei } from './leis/leisPorAula';
import { DIPLOMAS_LEI_SECA } from './leiSecaData';
import { enriquecerTopicoTeoria } from '../utils/teoriaEnrichment';
import type { ConcursoId } from '../types';

export type CategoriaFlashcard = 'MNEMONICO' | 'PEGADINHA' | 'LEI_SECA' | 'FUNDAMENTO';

export interface FlashcardEstudo {
  id: string;
  disciplinaId: string;
  disciplinaNome: string;
  concursosAlvo: ConcursoId[];
  categoria: CategoriaFlashcard;
  frente: string;
  verso: string;
  detalhe?: string;
  fonte: string;
  moduloId?: string;
  topicoId?: string;
  lei?: RefLei;
}

function construirBancoFlashcards(): FlashcardEstudo[] {
  const cards: FlashcardEstudo[] = [];
  const idsVistos = new Set<string>();

  const adicionar = (card: FlashcardEstudo) => {
    if (!card.frente.trim() || !card.verso.trim()) return;
    if (idsVistos.has(card.id)) return;
    idsVistos.add(card.id);
    cards.push(card);
  };

  for (const modulo of TEORIA_COMPLETA_DATA) {
    for (const topico of modulo.topicos) {
      const enr = enriquecerTopicoTeoria(modulo, topico);

      // 1. Mnemônicos curados / gerados
      enr.mnemonicos.slice(0, 2).forEach((m, idx) => {
        if (!m.sigla || !m.significado) return;
        adicionar({
          id: `fc-mn-${topico.id}-${idx}`,
          disciplinaId: modulo.id,
          disciplinaNome: modulo.nome,
          concursosAlvo: modulo.concursosAlvo as ConcursoId[],
          categoria: 'MNEMONICO',
          frente: `O que significa o macete "${m.sigla}" em ${topico.titulo}?`,
          verso: m.significado,
          detalhe: m.aplicacao || undefined,
          fonte: `${modulo.sigla} · ${topico.titulo}`,
          moduloId: modulo.id,
          topicoId: topico.id,
        });
      });

      // 2. Pegadinhas comparadas (Certo x Armadilha)
      enr.pegadinhasComparadas.slice(0, 2).forEach((p, idx) => {
        if (!p.certo || !p.pegadinha) return;
        adicionar({
          id: `fc-pg-${topico.id}-${idx}`,
          disciplinaId: modulo.id,
          disciplinaNome: modulo.nome,
          concursosAlvo: modulo.concursosAlvo as ConcursoId[],
          categoria: 'PEGADINHA',
          frente: `Julgue a armadilha de banca (${topico.titulo}): "${p.pegadinha}"`,
          verso: `INCORRETO / PEGADINHA. Regra correta: ${p.certo}`,
          fonte: `${modulo.sigla} · Pegadinha Comparada`,
          moduloId: modulo.id,
          topicoId: topico.id,
        });
      });

      // 3. Fundamento / Dica de prova principal
      if (enr.dicasProva.length > 0) {
        adicionar({
          id: `fc-fd-${topico.id}-0`,
          disciplinaId: modulo.id,
          disciplinaNome: modulo.nome,
          concursosAlvo: modulo.concursosAlvo as ConcursoId[],
          categoria: 'FUNDAMENTO',
          frente: `Qual é o ponto-chave mais cobrado sobre "${topico.titulo}"?`,
          verso: enr.dicasProva[0],
          detalhe: topico.artigosOuFundamentos.slice(0, 2).join(' · ') || undefined,
          fonte: `${modulo.sigla} · ${topico.titulo}`,
          moduloId: modulo.id,
          topicoId: topico.id,
        });
      }
    }
  }

  // 4. Grifos críticos do Vade Mecum de Lei Seca (PRAZO, EXCECAO, PEGADINHA, SUMULA)
  for (const diploma of DIPLOMAS_LEI_SECA) {
    for (const art of diploma.artigos) {
      art.grifos.slice(0, 2).forEach((grifo, idx) => {
        const rotuloTipo =
          grifo.tipo === 'PRAZO'
            ? 'Prazo Legal'
            : grifo.tipo === 'EXCECAO'
            ? 'Exceção Legal'
            : grifo.tipo === 'SUMULA'
            ? 'Entendimento / Súmula'
            : 'Pegadinha de Literalidade';
        adicionar({
          id: `fc-ls-${art.id}-${idx}`,
          disciplinaId: `leiseca-${diploma.id}`,
          disciplinaNome: `${diploma.sigla} · Lei Seca`,
          concursosAlvo: diploma.concursosAlvo,
          categoria: 'LEI_SECA',
          frente: `[${rotuloTipo}] ${diploma.sigla} — ${art.numero} (${art.epigrafe}): qual a regra sobre "${grifo.trecho}"?`,
          verso: grifo.nota,
          detalhe: art.texto.slice(0, 240) + (art.texto.length > 240 ? '…' : ''),
          fonte: `${diploma.sigla} · ${art.numero}`,
          lei: refDoComentado(diploma.id, art),
        });
      });
    }
  }

  return cards;
}

export const FLASHCARDS_BANCO: FlashcardEstudo[] = construirBancoFlashcards();

export const DISCIPLINAS_FLASHCARDS: { id: string; nome: string; total: number }[] = (() => {
  const mapa = new Map<string, { nome: string; total: number }>();
  for (const c of FLASHCARDS_BANCO) {
    const atual = mapa.get(c.disciplinaId);
    if (atual) {
      atual.total += 1;
    } else {
      mapa.set(c.disciplinaId, { nome: c.disciplinaNome, total: 1 });
    }
  }
  return Array.from(mapa.entries())
    .map(([id, v]) => ({ id, nome: v.nome, total: v.total }))
    .sort((a, b) => a.nome.localeCompare(b.nome, 'pt-BR'));
})();

export function embaralharFlashcards<T>(itens: T[]): T[] {
  const copia = [...itens];
  for (let i = copia.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = copia[i];
    copia[i] = copia[j];
    copia[j] = tmp;
  }
  return copia;
}
