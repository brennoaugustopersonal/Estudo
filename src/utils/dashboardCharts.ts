import type { TentativaRegistro } from '../types';

export type PeriodoGrafico = '7d' | '30d' | 'all';

export interface PontoDesempenhoDiario {
  dataIso: string; // YYYY-MM-DD
  dataLabel: string; // DD/MM
  questoes: number;
  acertos: number;
  erros: number;
  taxaAcerto: number; // 0..100
  tempoTotalSeg: number;
  tempoMedioSeg: number;
}

export interface ResumoTemporalGrafico {
  series: PontoDesempenhoDiario[];
  totalQuestoesPeriodo: number;
  totalAcertosPeriodo: number;
  taxaAcertoPeriodo: number;
  tempoMedioPeriodoSeg: number;
  diasAtivos: number;
  deltaTaxaVsInicio: number | null; // última metade vs primeira metade (p.p.)
}

function extrairDataIsoLocal(dataBruta: string): string | null {
  if (!dataBruta || typeof dataBruta !== 'string') return null;
  const parsed = new Date(dataBruta);
  if (Number.isNaN(parsed.getTime())) return null;
  const ano = parsed.getFullYear();
  const mes = String(parsed.getMonth() + 1).padStart(2, '0');
  const dia = String(parsed.getDate()).padStart(2, '0');
  return `${ano}-${mes}-${dia}`;
}

export function formatarLabelDataCurta(dataIso: string): string {
  const partes = dataIso.split('-');
  if (partes.length !== 3) return dataIso;
  return `${partes[2]}/${partes[1]}`;
}

export function formatarSegundosCurto(segundos: number): string {
  const seg = Math.max(0, Math.round(segundos));
  if (seg < 60) return `${seg}s`;
  const min = Math.floor(seg / 60);
  const resto = seg % 60;
  return resto === 0 ? `${min}m` : `${min}m${String(resto).padStart(2, '0')}s`;
}

export function construirSerieDesempenhoTemporal(
  tentativas: TentativaRegistro[],
  periodo: PeriodoGrafico = '30d',
  agora: Date = new Date()
): ResumoTemporalGrafico {
  const mapaPorDia = new Map<
    string,
    { questoes: number; acertos: number; erros: number; tempoTotalSeg: number }
  >();

  let limiteMs: number | null = null;
  if (periodo === '7d' || periodo === '30d') {
    const dias = periodo === '7d' ? 7 : 30;
    const inicio = new Date(agora.getFullYear(), agora.getMonth(), agora.getDate());
    inicio.setDate(inicio.getDate() - (dias - 1));
    limiteMs = inicio.getTime();
  }

  for (const t of tentativas) {
    const dataIso = extrairDataIsoLocal(t.dataTentativa);
    if (!dataIso) continue;
    const [ano, mes, dia] = dataIso.split('-').map(Number);
    const diaMs = new Date(ano, mes - 1, dia).getTime();
    if (limiteMs !== null && diaMs < limiteMs) continue;

    const atual = mapaPorDia.get(dataIso) || {
      questoes: 0,
      acertos: 0,
      erros: 0,
      tempoTotalSeg: 0,
    };

    atual.questoes += 1;
    if (t.acertou) atual.acertos += 1;
    else atual.erros += 1;

    const tempoValido =
      Number.isFinite(t.tempoSegundos) && t.tempoSegundos > 0
        ? Math.min(t.tempoSegundos, 900)
        : 0;
    atual.tempoTotalSeg += tempoValido;
    mapaPorDia.set(dataIso, atual);
  }

  const chavesOrdenadas = Array.from(mapaPorDia.keys()).sort();

  const series: PontoDesempenhoDiario[] = chavesOrdenadas.map((dataIso) => {
    const item = mapaPorDia.get(dataIso)!;
    const taxaAcerto =
      item.questoes > 0 ? Math.round((item.acertos / item.questoes) * 100) : 0;
    const tempoMedioSeg =
      item.questoes > 0 ? Math.round(item.tempoTotalSeg / item.questoes) : 0;

    return {
      dataIso,
      dataLabel: formatarLabelDataCurta(dataIso),
      questoes: item.questoes,
      acertos: item.acertos,
      erros: item.erros,
      taxaAcerto,
      tempoTotalSeg: item.tempoTotalSeg,
      tempoMedioSeg,
    };
  });

  const totalQuestoesPeriodo = series.reduce((acc, s) => acc + s.questoes, 0);
  const totalAcertosPeriodo = series.reduce((acc, s) => acc + s.acertos, 0);
  const tempoTotalPeriodo = series.reduce((acc, s) => acc + s.tempoTotalSeg, 0);

  const taxaAcertoPeriodo =
    totalQuestoesPeriodo > 0
      ? Math.round((totalAcertosPeriodo / totalQuestoesPeriodo) * 100)
      : 0;
  const tempoMedioPeriodoSeg =
    totalQuestoesPeriodo > 0
      ? Math.round(tempoTotalPeriodo / totalQuestoesPeriodo)
      : 0;

  let deltaTaxaVsInicio: number | null = null;
  if (series.length >= 2) {
    const meio = Math.floor(series.length / 2);
    const primeira = series.slice(0, meio);
    const segunda = series.slice(meio);
    const q1 = primeira.reduce((a, s) => a + s.questoes, 0);
    const a1 = primeira.reduce((a, s) => a + s.acertos, 0);
    const q2 = segunda.reduce((a, s) => a + s.questoes, 0);
    const a2 = segunda.reduce((a, s) => a + s.acertos, 0);
    if (q1 > 0 && q2 > 0) {
      deltaTaxaVsInicio = Math.round((a2 / q2) * 100 - (a1 / q1) * 100);
    }
  }

  return {
    series,
    totalQuestoesPeriodo,
    totalAcertosPeriodo,
    taxaAcertoPeriodo,
    tempoMedioPeriodoSeg,
    diasAtivos: series.length,
    deltaTaxaVsInicio,
  };
}
