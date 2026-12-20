import type { GrauConfiancaUsuario } from '../types';

export const META_SEGUNDOS_POR_QUESTAO = 120;

export type RitmoItem = 'RAPIDO' | 'IDEAL' | 'ATENCAO' | 'LENTO';

export interface RegistroTempoItem {
  questaoId: string;
  numeroOrdem: number;
  disciplinaNome: string;
  topicoNome: string;
  respostaUsuario: string;
  gabaritoOficial: string;
  acertou: boolean;
  confianca: GrauConfiancaUsuario;
  tempoSegundos: number;
  respondidaEmIso: string;
}

export interface EstatisticasTempoSessao {
  totalRespondidas: number;
  acertos: number;
  erros: number;
  taxaAcerto: number;
  tempoTotalSeg: number;
  tempoMedioSeg: number;
  maisRapida: RegistroTempoItem | null;
  maisLenta: RegistroTempoItem | null;
  dentroDaMetaQtd: number;
  pctDentroDaMeta: number;
  tempoMedioAcertosSeg: number;
  tempoMedioErrosSeg: number;
  alertaLentoQtd: number;
  diagnostico: string;
}

export function formatarCronometro(segundos: number): string {
  const s = Math.max(0, Math.floor(Number.isFinite(segundos) ? segundos : 0));
  const horas = Math.floor(s / 3600);
  const mins = Math.floor((s % 3600) / 60);
  const segs = s % 60;
  const pad = (n: number) => String(n).padStart(2, '0');
  if (horas > 0) {
    return `${horas}:${pad(mins)}:${pad(segs)}`;
  }
  return `${pad(mins)}:${pad(segs)}`;
}

export function formatarTempoCurto(segundos: number): string {
  const s = Math.max(0, Math.round(Number.isFinite(segundos) ? segundos : 0));
  if (s < 60) return `${s}s`;
  const mins = Math.floor(s / 60);
  const resto = s % 60;
  if (resto === 0) return `${mins}m`;
  return `${mins}m ${String(resto).padStart(2, '0')}s`;
}

export function classificarRitmoItem(
  segundos: number,
  meta: number = META_SEGUNDOS_POR_QUESTAO
): RitmoItem {
  const s = Math.max(0, Number.isFinite(segundos) ? segundos : 0);
  const limiteRapido = meta * 0.5;
  const limiteAtencao = meta * 1.5;
  if (s <= limiteRapido) return 'RAPIDO';
  if (s <= meta) return 'IDEAL';
  if (s <= limiteAtencao) return 'ATENCAO';
  return 'LENTO';
}

export function obterMetaRitmo(ritmo: RitmoItem): {
  label: string;
  corTexto: string;
  corBarra: string;
  corBadge: string;
} {
  switch (ritmo) {
    case 'RAPIDO':
      return {
        label: 'Rápido',
        corTexto: 'text-emerald-700 dark:text-emerald-400',
        corBarra: 'bg-emerald-500',
        corBadge:
          'bg-emerald-50 text-emerald-800 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-700/50',
      };
    case 'IDEAL':
      return {
        label: 'No ritmo',
        corTexto: 'text-amber-700 dark:text-yellow-300',
        corBarra: 'bg-amber-500 dark:bg-yellow-400',
        corBadge:
          'bg-amber-50 text-amber-800 border-amber-200 dark:bg-yellow-950/50 dark:text-yellow-300 dark:border-yellow-700/50',
      };
    case 'ATENCAO':
      return {
        label: 'Atenção',
        corTexto: 'text-orange-700 dark:text-orange-400',
        corBarra: 'bg-orange-500',
        corBadge:
          'bg-orange-50 text-orange-800 border-orange-200 dark:bg-orange-950/60 dark:text-orange-300 dark:border-orange-700/60',
      };
    case 'LENTO':
      return {
        label: 'Acima da meta',
        corTexto: 'text-rose-700 dark:text-rose-400',
        corBarra: 'bg-rose-500',
        corBadge:
          'bg-rose-50 text-rose-800 border-rose-200 dark:bg-rose-950/60 dark:text-rose-300 dark:border-rose-700/60',
      };
  }
}

export function calcularLarguraBarraTempo(segundos: number, maxSegundos: number): number {
  if (!Number.isFinite(segundos) || segundos <= 0) return 0;
  const teto = Math.max(1, maxSegundos);
  const pct = (segundos / teto) * 100;
  return Math.max(6, Math.min(100, Math.round(pct * 10) / 10));
}

export function calcularEstatisticasTempoSessao(
  registros: RegistroTempoItem[],
  meta: number = META_SEGUNDOS_POR_QUESTAO
): EstatisticasTempoSessao {
  if (!registros.length) {
    return {
      totalRespondidas: 0,
      acertos: 0,
      erros: 0,
      taxaAcerto: 0,
      tempoTotalSeg: 0,
      tempoMedioSeg: 0,
      maisRapida: null,
      maisLenta: null,
      dentroDaMetaQtd: 0,
      pctDentroDaMeta: 0,
      tempoMedioAcertosSeg: 0,
      tempoMedioErrosSeg: 0,
      alertaLentoQtd: 0,
      diagnostico: 'Responda questões nesta sessão para gerar seu diagnóstico de ritmo.',
    };
  }

  let acertos = 0;
  let tempoTotalSeg = 0;
  let dentroDaMetaQtd = 0;
  let somaAcertosSeg = 0;
  let somaErrosSeg = 0;
  let maisRapida = registros[0];
  let maisLenta = registros[0];

  for (const reg of registros) {
    const t = Math.max(0, Number.isFinite(reg.tempoSegundos) ? reg.tempoSegundos : 0);
    tempoTotalSeg += t;
    if (t <= meta) dentroDaMetaQtd += 1;
    if (reg.acertou) {
      acertos += 1;
      somaAcertosSeg += t;
    } else {
      somaErrosSeg += t;
    }
    if (t < maisRapida.tempoSegundos) maisRapida = reg;
    if (t > maisLenta.tempoSegundos) maisLenta = reg;
  }

  const totalRespondidas = registros.length;
  const erros = totalRespondidas - acertos;
  const taxaAcerto = Math.round((acertos / totalRespondidas) * 100);
  const tempoMedioSeg = Math.round(tempoTotalSeg / totalRespondidas);
  const pctDentroDaMeta = Math.round((dentroDaMetaQtd / totalRespondidas) * 100);
  const tempoMedioAcertosSeg = acertos > 0 ? Math.round(somaAcertosSeg / acertos) : 0;
  const tempoMedioErrosSeg = erros > 0 ? Math.round(somaErrosSeg / erros) : 0;
  const alertaLentoQtd = totalRespondidas - dentroDaMetaQtd;

  let diagnostico: string;
  if (erros > 0 && acertos > 0 && tempoMedioErrosSeg > tempoMedioAcertosSeg + 25) {
    diagnostico =
      'Você demorou bem mais nas questões que errou. Se passar de 2 min em dúvida, marque para revisão e avance.';
  } else if (tempoMedioSeg <= meta && taxaAcerto >= 75) {
    diagnostico =
      'Ritmo de prova excelente: alta precisão dentro da meta de 2 minutos por item. Mantenha a constância.';
  } else if (tempoMedioSeg <= meta * 0.65 && taxaAcerto < 60) {
    diagnostico =
      'Resolução muito rápida com erros evitáveis. Reduza levemente o passo para conferir o comando e pegadinhas.';
  } else if (tempoMedioSeg > meta * 1.25) {
    diagnostico = `Média acima da meta de ${formatarTempoCurto(meta)}. Treine leitura ativa do comando e eliminação rápida de distratores.`;
  } else {
    diagnostico =
      'Ritmo equilibrado próximo da meta. Revise as questões acima de 2 minutos para ganhar margem no dia da prova.';
  }

  return {
    totalRespondidas,
    acertos,
    erros,
    taxaAcerto,
    tempoTotalSeg,
    tempoMedioSeg,
    maisRapida,
    maisLenta,
    dentroDaMetaQtd,
    pctDentroDaMeta,
    tempoMedioAcertosSeg,
    tempoMedioErrosSeg,
    alertaLentoQtd,
    diagnostico,
  };
}
