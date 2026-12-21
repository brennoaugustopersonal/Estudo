import type { TentativaRegistro } from '../types';
import type { RegistroHistoricoXP } from '../types/gamification';

export interface ComboStatus {
  comboAtual: number;
  melhorCombo: number;
  rotulo: string | null;
}

export interface MissaoDiaria {
  id: 'questoes-hoje' | 'precisao-hoje' | 'revisao-ou-teoria';
  titulo: string;
  descricao: string;
  progressoAtual: number;
  meta: number;
  concluida: boolean;
  xpBonus: number;
  abaDestino: 'questoes' | 'revisao' | 'teoria' | 'simulado';
}

export interface ResumoMissoesDiarias {
  dataChave: string;
  missoes: MissaoDiaria[];
  concluidas: number;
  total: number;
  progressoGeralPercentual: number;
  todasConcluidas: boolean;
  xpTotalMissoes: number;
}

export function obterDataChaveLocal(agora: Date = new Date()): string {
  if (!(agora instanceof Date) || Number.isNaN(agora.getTime())) return '';
  const brasiliaMs = agora.getTime() - 3 * 60 * 60 * 1000;
  return new Date(brasiliaMs).toISOString().slice(0, 10);
}

export function listarBonusPendentes(
  resumo: ResumoMissoesDiarias,
  historico: RegistroHistoricoXP[]
): Pick<RegistroHistoricoXP, 'descricao' | 'pontosXP'>[] {
  return resumo.missoes.filter((m) => m.concluida)
    .map((m) => ({ descricao: `Missão Diária: ${m.titulo}`, pontosXP: m.xpBonus }))
    .filter(({ descricao }) => !historico.some((registro) =>
      registro.origem === 'MEDALHA' &&
      registro.descricao === descricao &&
      obterDataChaveLocal(new Date(registro.data)) === resumo.dataChave
    ));
}

export function calcularComboAtual(tentativas: TentativaRegistro[]): ComboStatus {
  if (!Array.isArray(tentativas) || tentativas.length === 0) {
    return { comboAtual: 0, melhorCombo: 0, rotulo: null };
  }

  const ordenadas = [...tentativas].sort(
    (a, b) => new Date(a.dataTentativa).getTime() - new Date(b.dataTentativa).getTime()
  );

  let melhorCombo = 0;
  let corrente = 0;
  for (const t of ordenadas) {
    if (t.acertou) {
      corrente += 1;
      if (corrente > melhorCombo) melhorCombo = corrente;
    } else {
      corrente = 0;
    }
  }

  const comboAtual = corrente;
  let rotulo: string | null = null;
  if (comboAtual >= 10) {
    rotulo = `Modo Sniper · ${comboAtual}x`;
  } else if (comboAtual >= 5) {
    rotulo = `Em Chamas · ${comboAtual}x`;
  } else if (comboAtual >= 3) {
    rotulo = `Combo · ${comboAtual}x`;
  }

  return { comboAtual, melhorCombo, rotulo };
}

export function gerarMissoesDiarias(params: {
  tentativas: TentativaRegistro[];
  historicoXP?: RegistroHistoricoXP[];
  revisoesPendentes: number;
  agora?: Date;
}): ResumoMissoesDiarias {
  const agora = params.agora ?? new Date();
  const dataChave = obterDataChaveLocal(agora);

  const tentativasHoje = params.tentativas.filter((t) => {
    const dt = new Date(t.dataTentativa);
    if (Number.isNaN(dt.getTime())) return false;
    return obterDataChaveLocal(dt) === dataChave;
  });

  const questoesHoje = tentativasHoje.length;
  const acertosHoje = tentativasHoje.filter((t) => t.acertou).length;
  const taxaHoje = questoesHoje > 0 ? Math.round((acertosHoje / questoesHoje) * 100) : 0;

  const m1Concluida = questoesHoje >= 10;
  const m2Concluida = questoesHoje >= 5 && taxaHoje >= 70;
  const feitas = params.historicoXP?.filter((h) => {
    if (h.origem !== 'SM2') return false;
    const dt = new Date(h.data);
    return !Number.isNaN(dt.getTime()) && obterDataChaveLocal(dt) === dataChave;
  }).length ?? 0;
  const totalFila = feitas + params.revisoesPendentes;
  const m3Concluida = params.revisoesPendentes === 0 && (feitas > 0 || questoesHoje >= 3);

  const missoes: MissaoDiaria[] = [
    {
      id: 'questoes-hoje',
      titulo: 'Bloco Tático de 10 Questões',
      descricao: 'Resolva 10 questões comentadas hoje para manter o ritmo de prova.',
      progressoAtual: Math.min(questoesHoje, 10),
      meta: 10,
      concluida: m1Concluida,
      xpBonus: 40,
      abaDestino: 'questoes',
    },
    {
      id: 'precisao-hoje',
      titulo: 'Precisão de Aprovação (≥ 70%)',
      descricao: 'Feche ao menos 5 questões hoje com 70% ou mais de acerto.',
      progressoAtual: questoesHoje >= 5 ? Math.min(taxaHoje, 100) : Math.min(questoesHoje, 5),
      meta: questoesHoje >= 5 ? 70 : 5,
      concluida: m2Concluida,
      xpBonus: 50,
      abaDestino: 'questoes',
    },
    {
      id: 'revisao-ou-teoria',
      titulo: 'Fila SM-2 em Dia',
      descricao:
        params.revisoesPendentes > 0
          ? `Zere ${params.revisoesPendentes} revisão(ões) espaçada(s) vencida(s).`
          : feitas ? 'Você concluiu todas as revisões de hoje.'
            : 'Sem revisões vencidas: resolva 3 questões hoje para fixar a memória.',
      progressoAtual: totalFila ? feitas : Math.min(questoesHoje, 3),
      meta: totalFila || 3,
      concluida: m3Concluida,
      xpBonus: 30,
      abaDestino: params.revisoesPendentes > 0 ? 'revisao' : 'questoes',
    },
  ];

  const concluidas = missoes.filter((m) => m.concluida).length;
  const total = missoes.length;
  const progressoGeralPercentual = Math.round((concluidas / total) * 100);
  const xpTotalMissoes = missoes.reduce((acc, m) => acc + (m.concluida ? m.xpBonus : 0), 0);

  return {
    dataChave,
    missoes,
    concluidas,
    total,
    progressoGeralPercentual,
    todasConcluidas: concluidas === total,
    xpTotalMissoes,
  };
}
