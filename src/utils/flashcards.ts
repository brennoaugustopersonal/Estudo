import type { Concurso } from '../types';
import type { FlashcardEstudo } from '../data/flashcardsBanco';
import { materiasDoEdital } from './editalLinks';
import { separarLeisDoEdital } from './leiSecaAcervo';

export type AvaliacaoCard = 'ERREI' | 'DIFICIL' | 'BOM' | 'FACIL';

export interface RegistroFlashcard {
  avaliacao: AvaliacaoCard;
  atualizadoEm: string;
  /** Dias até a próxima revisão. */
  intervalo?: number;
  /** Dia (AAAA-MM-DD) em que o cartão volta. */
  proxima?: string;
  /** Dia em que o cartão foi visto pela primeira vez. */
  primeira?: string;
}

export type RegistrosFlashcards = Record<string, RegistroFlashcard>;

export const NOVOS_POR_DIA = 20;
const INTERVALO_MAXIMO = 180;

export function somarDias(diaIso: string, dias: number): string {
  const data = new Date(`${diaIso}T12:00:00Z`);
  data.setUTCDate(data.getUTCDate() + dias);
  return data.toISOString().slice(0, 10);
}

export function proximoIntervalo(atual: number, nota: AvaliacaoCard): number {
  if (nota === 'ERREI') return 0;
  const dias =
    nota === 'DIFICIL' ? Math.max(1, Math.round(atual * 1.2))
    : nota === 'BOM' ? (atual < 1 ? 2 : Math.round(atual * 2.2))
    : atual < 1 ? 4 : Math.round(atual * 3);
  return Math.min(INTERVALO_MAXIMO, dias);
}

export function avaliarCartao(
  registro: RegistroFlashcard | undefined,
  nota: AvaliacaoCard,
  hoje: string,
  agora = new Date()
): RegistroFlashcard {
  const intervalo = proximoIntervalo(registro?.intervalo ?? 0, nota);
  return {
    avaliacao: nota,
    atualizadoEm: agora.toISOString(),
    intervalo,
    proxima: somarDias(hoje, intervalo),
    primeira: registro ? registro.primeira : hoje,
  };
}

/** Registros antigos não tinham agenda: errados e difíceis voltam já; os outros, alguns dias depois. */
export function venceEm(registro: RegistroFlashcard): string {
  if (registro.proxima) return registro.proxima;
  const dias = registro.avaliacao === 'BOM' ? 3 : registro.avaliacao === 'FACIL' ? 7 : 0;
  const base = String(registro.atualizadoEm).slice(0, 10);
  return /^\d{4}-\d{2}-\d{2}$/.test(base) ? somarDias(base, dias) : '';
}

export function resumirBaralho(cartoes: FlashcardEstudo[], registros: RegistrosFlashcards, hoje: string) {
  let vencidos = 0;
  let novos = 0;
  let dificeis = 0;
  let amanha = 0;
  const diaSeguinte = somarDias(hoje, 1);
  for (const { id } of cartoes) {
    const registro = registros[id];
    if (!registro) {
      novos++;
      continue;
    }
    const dia = venceEm(registro);
    if (dia <= hoje) vencidos++;
    else if (dia === diaSeguinte) amanha++;
    if (registro.avaliacao === 'ERREI' || registro.avaliacao === 'DIFICIL') dificeis++;
  }
  return { total: cartoes.length, vencidos, novos, dificeis, amanha };
}

/** Quantos cartões novos ainda cabem hoje, somando todos os baralhos. */
export function novosRestantesHoje(registros: RegistrosFlashcards, hoje: string): number {
  const vistos = Object.values(registros).filter((r) => r.primeira === hoje).length;
  return Math.max(0, NOVOS_POR_DIA - vistos);
}

/** Primeiro o que venceu (mais antigo antes), depois os novos, alternando as disciplinas. */
export function montarFila(
  cartoes: FlashcardEstudo[],
  registros: RegistrosFlashcards,
  hoje: string,
  limiteNovos: number
): FlashcardEstudo[] {
  const vencidos = cartoes
    .filter((c) => registros[c.id] && venceEm(registros[c.id]) <= hoje)
    .sort((a, b) => venceEm(registros[a.id]).localeCompare(venceEm(registros[b.id])));
  const porDisciplina = new Map<string, FlashcardEstudo[]>();
  for (const c of cartoes) {
    if (registros[c.id]) continue;
    const grupo = porDisciplina.get(c.disciplinaId);
    if (grupo) grupo.push(c);
    else porDisciplina.set(c.disciplinaId, [c]);
  }
  const novos: FlashcardEstudo[] = [];
  const grupos = [...porDisciplina.values()];
  for (let i = 0; novos.length < limiteNovos && grupos.some((g) => i < g.length); i++) {
    for (const grupo of grupos) {
      if (i < grupo.length && novos.length < limiteNovos) novos.push(grupo[i]);
    }
  }
  return [...vencidos, ...novos];
}

/** Cartões das aulas e das leis que o edital cobra, com o nome de matéria que está nele. */
export function cartoesDoEdital(concurso: Concurso, cartoes: FlashcardEstudo[]): FlashcardEstudo[] {
  const materiaDaAula = new Map<string, { disciplinaId: string; disciplinaNome: string }>();
  for (const { id, nome, aulas } of materiasDoEdital(concurso)) {
    for (const { aulaId } of aulas) {
      if (!materiaDaAula.has(aulaId)) materiaDaAula.set(aulaId, { disciplinaId: id, disciplinaNome: nome });
    }
  }
  const leis = new Set(separarLeisDoEdital(concurso).doEdital.map((lei) => lei.id));
  return cartoes.flatMap((c) => {
    if (c.lei) return leis.has(c.lei.id) ? [{ ...c, disciplinaId: 'lei-seca', disciplinaNome: 'Lei seca' }] : [];
    const materia = materiaDaAula.get(c.topicoId ?? '');
    return materia ? [{ ...c, ...materia }] : [];
  });
}
