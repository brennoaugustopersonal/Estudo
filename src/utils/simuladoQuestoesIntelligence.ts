import type { Questao, TentativaRegistro } from '../types';

export type FiltroEstadoQuestao =
  | 'TODOS'
  | 'NAO_RESOLVIDAS'
  | 'ERRADAS_RECENTES'
  | 'FAVORITAS';

export interface DisciplinaCriticaPosSimulado {
  disciplinaId: string;
  disciplinaNome: string;
  total: number;
  acertos: number;
  erros: number;
  emBranco: number;
  taxaAcerto: number;
}

export interface RaioXPosSimulado {
  tempoMedioAcertosSeg: number | null;
  tempoMedioErrosSeg: number | null;
  disciplinasCriticas: DisciplinaCriticaPosSimulado[];
  veredito: string;
}

export function filtrarQuestoesPorEstadoEstudo(
  questoes: Questao[],
  tentativas: TentativaRegistro[],
  filtroEstado: FiltroEstadoQuestao,
  favoritas: string[] = []
): Questao[] {
  if (filtroEstado === 'TODOS') return questoes;
  if (filtroEstado === 'FAVORITAS') {
    const ids = new Set(favoritas);
    return questoes.filter((q) => ids.has(q.id));
  }

  const ultimaTentativaPorQuestao = new Map<string, TentativaRegistro>();
  for (const t of tentativas) {
    const prev = ultimaTentativaPorQuestao.get(t.questaoId);
    if (!prev || String(t.dataTentativa) >= String(prev.dataTentativa)) {
      ultimaTentativaPorQuestao.set(t.questaoId, t);
    }
  }

  if (filtroEstado === 'NAO_RESOLVIDAS') {
    return questoes.filter((q) => !ultimaTentativaPorQuestao.has(q.id));
  }

  if (filtroEstado === 'ERRADAS_RECENTES') {
    return questoes.filter((q) => {
      const ultima = ultimaTentativaPorQuestao.get(q.id);
      return Boolean(ultima && !ultima.acertou);
    });
  }

  return questoes;
}

export function calcularRaioXPosSimulado(
  questoes: Questao[],
  respostas: Record<string, string>,
  temposPorQuestao?: Record<string, number>
): RaioXPosSimulado {
  let somaTempoAcertos = 0;
  let qtdTempoAcertos = 0;
  let somaTempoErros = 0;
  let qtdTempoErros = 0;

  const porDisc = new Map<
    string,
    { nome: string; total: number; acertos: number; erros: number; emBranco: number }
  >();

  for (const q of questoes) {
    if (q.foiAnulada) continue;
    const resp = (respostas[q.id] || '').trim().toUpperCase();
    const gab = (q.gabaritoOficial || '').trim().toUpperCase();
    const tempo = temposPorQuestao?.[q.id];

    const entry = porDisc.get(q.disciplinaId) || {
      nome: q.disciplinaNome,
      total: 0,
      acertos: 0,
      erros: 0,
      emBranco: 0,
    };
    entry.total++;

    if (!resp) {
      entry.emBranco++;
    } else if (resp === gab) {
      entry.acertos++;
      if (typeof tempo === 'number' && Number.isFinite(tempo) && tempo > 0) {
        somaTempoAcertos += tempo;
        qtdTempoAcertos++;
      }
    } else {
      entry.erros++;
      if (typeof tempo === 'number' && Number.isFinite(tempo) && tempo > 0) {
        somaTempoErros += tempo;
        qtdTempoErros++;
      }
    }

    porDisc.set(q.disciplinaId, entry);
  }

  const disciplinasCriticas: DisciplinaCriticaPosSimulado[] = Array.from(porDisc.entries())
    .map(([disciplinaId, info]) => ({
      disciplinaId,
      disciplinaNome: info.nome,
      total: info.total,
      acertos: info.acertos,
      erros: info.erros,
      emBranco: info.emBranco,
      taxaAcerto: Math.round((info.acertos / Math.max(1, info.acertos + info.erros)) * 100),
    }))
    .filter((d) => d.erros > 0)
    .sort((a, b) => a.taxaAcerto - b.taxaAcerto || b.erros - a.erros)
    .slice(0, 3);

  const tempoMedioAcertosSeg =
    qtdTempoAcertos > 0 ? Math.round(somaTempoAcertos / qtdTempoAcertos) : null;
  const tempoMedioErrosSeg =
    qtdTempoErros > 0 ? Math.round(somaTempoErros / qtdTempoErros) : null;

  let veredito: string;
  const emBranco = Array.from(porDisc.values()).reduce((soma, d) => soma + d.emBranco, 0);
  if (!porDisc.size) {
    veredito = 'Sem itens válidos para avaliar o desempenho.';
  } else if (!disciplinasCriticas.length && emBranco) {
    veredito = `${emBranco} em branco. Responda aos itens pendentes em um novo treino para avaliar essas matérias.`;
  } else if (disciplinasCriticas.length === 0) {
    veredito =
      'Desempenho impecável sem erros computados! Suba o nível com cadernos mais extensos ou tempo reduzido.';
  } else {
    const pior = disciplinasCriticas[0];
    const alertaTempo =
      tempoMedioErrosSeg && tempoMedioAcertosSeg && tempoMedioErrosSeg > tempoMedioAcertosSeg * 1.3
        ? ` Você gastou em média ${tempoMedioErrosSeg}s nos erros vs ${tempoMedioAcertosSeg}s nos acertos — pratique pular itens travados.`
        : '';
    veredito = `Prioridade imediata de recuperação: ${pior.disciplinaNome} (${pior.taxaAcerto}% · ${pior.erros} erros).${alertaTempo}`;
  }

  return {
    tempoMedioAcertosSeg,
    tempoMedioErrosSeg,
    disciplinasCriticas,
    veredito,
  };
}
