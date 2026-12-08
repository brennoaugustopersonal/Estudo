import { ConcursoId } from '../types';
import {
  ExercicioTAF,
  RegistroTesteTAF,
  SexoTAF,
  TabelaTAFCarreira,
} from '../types/autonomy';
import { TABELAS_TAF_CARREIRAS } from '../data/tafData';

export type StatusExercicioTAF = 'APTO' | 'QUASE_LA' | 'ABAIXO_MINIMO' | 'SEM_REGISTRO';

export interface ResultadoExercicioTAF {
  exercicio: ExercicioTAF;
  minimoExigido: number;
  referenciaMaxima: number;
  ultimoValor: number | null;
  ultimaDataIso: string | null;
  status: StatusExercicioTAF;
  percentualMeta: number; // 0..100+
  diferencaParaMinimo: number | null; // positivo = folga; negativo = déficit
  mensagemDiferenca: string;
}

export interface PlanoSemanaTAF {
  semana: number;
  fase: string;
  foco: string;
  sessoes: string[];
}

export function obterTabelaTAF(concursoId: ConcursoId): TabelaTAFCarreira {
  return (
    TABELAS_TAF_CARREIRAS.find((t) => t.concursoId === concursoId) || TABELAS_TAF_CARREIRAS[0]
  );
}

export function formatarValorTAF(valor: number, exercicio: ExercicioTAF): string {
  if (exercicio.unidade === 'SEGUNDOS' && valor >= 120) {
    const mins = Math.floor(valor / 60);
    const secs = Math.round(valor % 60);
    return `${mins}m${String(secs).padStart(2, '0')}s (${valor}s)`;
  }
  if (exercicio.unidade === 'SEGUNDOS') {
    return `${Number(valor.toFixed(1))}s`;
  }
  if (exercicio.unidade === 'METROS') {
    return `${Math.round(valor).toLocaleString('pt-BR')} m`;
  }
  if (exercicio.unidade === 'CENTIMETROS') {
    return `${Math.round(valor)} cm`;
  }
  return `${Math.round(valor)} reps/s`;
}

export function avaliarDesempenhoTAF(params: {
  concursoId: ConcursoId;
  sexo: SexoTAF;
  registros: RegistroTesteTAF[];
}): {
  tabela: TabelaTAFCarreira;
  resultados: ResultadoExercicioTAF[];
  statusGeral: 'APTO_GERAL' | 'EM_EVOLUCAO' | 'INAPTO_PARCIAL' | 'SEM_DADOS';
  totalAptos: number;
  totalExercicios: number;
} {
  const { concursoId, sexo, registros } = params;
  const tabela = obterTabelaTAF(concursoId);

  const resultados: ResultadoExercicioTAF[] = tabela.exercicios.map((ex) => {
    const minimoExigido = sexo === 'MASCULINO' ? ex.minimoMasculino : ex.minimoFeminino;
    const referenciaMaxima = sexo === 'MASCULINO' ? ex.maximoMasculino : ex.maximoFeminino;

    const historicoEx = registros
      .filter((r) => r.concursoId === concursoId && r.exercicioId === ex.id)
      .sort((a, b) => b.dataIso.localeCompare(a.dataIso));

    const ultimo = historicoEx[0];
    if (!ultimo) {
      return {
        exercicio: ex,
        minimoExigido,
        referenciaMaxima,
        ultimoValor: null,
        ultimaDataIso: null,
        status: 'SEM_REGISTRO',
        percentualMeta: 0,
        diferencaParaMinimo: null,
        mensagemDiferenca: `Meta mínima: ${formatarValorTAF(minimoExigido, ex)}`,
      };
    }

    const val = ultimo.valor;
    let status: StatusExercicioTAF;
    let percentualMeta: number;
    let diferencaParaMinimo: number;
    let mensagemDiferenca: string;

    if (ex.menorMelhor) {
      // Menor tempo é melhor (ex: Natação 50m <= 41s ou Corrida 2400m <= 720s)
      diferencaParaMinimo = Math.round((minimoExigido - val) * 10) / 10;
      percentualMeta = val > 0 ? Math.min(120, Math.round((minimoExigido / val) * 100)) : 0;

      if (val <= minimoExigido) {
        status = 'APTO';
        mensagemDiferenca =
          diferencaParaMinimo === 0
            ? 'No limite exato do mínimo (busque margem de segurança)'
            : `Folga de ${Math.abs(diferencaParaMinimo)}s abaixo do tempo máximo`;
      } else if (val <= minimoExigido * 1.1) {
        status = 'QUASE_LA';
        mensagemDiferenca = `Falta reduzir ${Math.abs(diferencaParaMinimo)}s para atingir o mínimo`;
      } else {
        status = 'ABAIXO_MINIMO';
        mensagemDiferenca = `Déficit de ${Math.abs(diferencaParaMinimo)}s acima do limite eliminatório`;
      }
    } else {
      // Maior valor é melhor (ex: Barra >= 3, Corrida 12m >= 2200m)
      diferencaParaMinimo = Math.round((val - minimoExigido) * 10) / 10;
      percentualMeta =
        minimoExigido > 0 ? Math.min(120, Math.round((val / minimoExigido) * 100)) : 0;

      if (val >= minimoExigido) {
        status = 'APTO';
        mensagemDiferenca =
          diferencaParaMinimo === 0
            ? 'No limite exato do mínimo (busque +15% de margem)'
            : `Folga de +${diferencaParaMinimo} ${ex.unidadeLabel} acima do mínimo`;
      } else if (val >= minimoExigido * 0.85) {
        status = 'QUASE_LA';
        mensagemDiferenca = `Faltam ${Math.abs(diferencaParaMinimo)} ${ex.unidadeLabel} para o mínimo`;
      } else {
        status = 'ABAIXO_MINIMO';
        mensagemDiferenca = `Déficit de ${Math.abs(diferencaParaMinimo)} ${ex.unidadeLabel} abaixo do mínimo`;
      }
    }

    return {
      exercicio: ex,
      minimoExigido,
      referenciaMaxima,
      ultimoValor: val,
      ultimaDataIso: ultimo.dataIso,
      status,
      percentualMeta,
      diferencaParaMinimo,
      mensagemDiferenca,
    };
  });

  const comDados = resultados.filter((r) => r.status !== 'SEM_REGISTRO');
  const totalAptos = resultados.filter((r) => r.status === 'APTO').length;
  const totalExercicios = resultados.length;

  let statusGeral: 'APTO_GERAL' | 'EM_EVOLUCAO' | 'INAPTO_PARCIAL' | 'SEM_DADOS' = 'SEM_DADOS';
  if (comDados.length === 0) {
    statusGeral = 'SEM_DADOS';
  } else if (totalAptos === totalExercicios) {
    statusGeral = 'APTO_GERAL';
  } else if (comDados.some((r) => r.status === 'ABAIXO_MINIMO')) {
    statusGeral = 'INAPTO_PARCIAL';
  } else {
    statusGeral = 'EM_EVOLUCAO';
  }

  return {
    tabela,
    resultados,
    statusGeral,
    totalAptos,
    totalExercicios,
  };
}

export function gerarPlanoCondicionamento8Semanas(tabela: TabelaTAFCarreira): PlanoSemanaTAF[] {
  const temNatacao = tabela.exercicios.some((e) => e.id.includes('natacao'));
  const temBarra = tabela.exercicios.some((e) => e.id.includes('barra'));

  return [
    {
      semana: 1,
      fase: 'Base Anatômica & Técnica',
      foco: 'Adaptação articular, técnica de pegada/postura e ritmo aeróbico leve.',
      sessoes: [
        'Corrida leve 20–25 min contínuos (Zona 2)',
        temBarra ? 'Barra negativa controlada (4x4 descidas lentas de 4s) + remada australiana' : 'Flexão inclinada/solo (4x10) + prancha isométrica 3x40s',
        temNatacao ? 'Natação técnica 6x50m crawl com foco em respiração bilateral' : 'Abdominal técnico 3x20 + mobilidade de tornozelo e quadril',
      ],
    },
    {
      semana: 2,
      fase: 'Base Anatômica & Técnica',
      foco: 'Consolidar volume semanal sem dor articular e padronizar execução de edital.',
      sessoes: [
        'Corrida contínua 25 min + 4 tiros curtos de 100m',
        temBarra ? 'Barra com elástico ou repetições submáximas (5x2–3) + abdominal 4x20' : 'Flexão 4x12 + abdominal 4x22 + impulsão técnica 4x4 saltos',
        'Teste diagnóstico parcial (sem fadiga máxima) e registro no painel TAF',
      ],
    },
    {
      semana: 3,
      fase: 'Construção de Força & Ritmo',
      foco: 'Aumentar capacidade de força relativa e introduzir intervalos de corrida.',
      sessoes: [
        'Treino intervalado: 6x400m no pace-alvo do edital (intervalo 90s)',
        temBarra ? 'Barra fixa estrita (queixo acima da barra) 5 séries até 1 rep antes da falha' : 'Flexão em 1 minuto (3 blocos de 40s) + core avançado',
        temNatacao ? 'Natação 8x25m ritmo forte + virada rápida sem tocar o fundo' : 'Pliometria leve (saltos horizontais 5x4) + corrida regenerativa 20 min',
      ],
    },
    {
      semana: 4,
      fase: 'Avaliação Intermediária (Check-in)',
      foco: 'Simulado TAF parcial para medir evolução real e ajustar gargalos.',
      sessoes: [
        'Simulado completo na mesma ordem do edital (registrar todos os índices no app)',
        'Sessão regenerativa: caminhada rápida / natação leve + alongamento miofascial',
      ],
    },
    {
      semana: 5,
      fase: 'Especificidade de Edital',
      foco: 'Treinar sob fadiga controlada para suportar os testes no mesmo dia.',
      sessoes: [
        'Intervalado longo: 4x800m no ritmo de prova (descanso 2 min)',
        'Circuito específico: Barra/Flexão + Abdominal 1 min + Impulsão (pausa 5 min entre provas)',
        temNatacao ? 'Simulação 50m cronometrados (3 tiros com 3 min de descanso)' : 'Corrida tempo-run 15 min em ritmo moderado-forte',
      ],
    },
    {
      semana: 6,
      fase: 'Sobrecarga Controlada (Margem +15%)',
      foco: 'Ultrapassar o índice mínimo com folga para compensar nervosismo e clima no dia.',
      sessoes: [
        'Corrida 12 min em pista de 400m buscando +150m além do corte',
        'Força específica: 6 séries submáximas com execução rigorosa (padrão banca)',
        'Treino técnico de saída, impulsão e respiração sob fadiga',
      ],
    },
    {
      semana: 7,
      fase: 'Simulado Geral Oficial',
      foco: 'Reproduzir horário, vestimenta, ordem dos testes e critérios eliminatórios.',
      sessoes: [
        'Simulado TAF integral cronometrado (gravar vídeo para checar técnica válida)',
        'Dois treinos de manutenção moderada (70% do volume) priorizando sono e hidratação',
      ],
    },
    {
      semana: 8,
      fase: 'Polimento (Tapering) Pré-Prova',
      foco: 'Chegar 100% recuperado muscularmente no dia da avaliação oficial.',
      sessoes: [
        'Redução de 40% do volume mantendo estímulos curtos e rápidos',
        'Zero treinos exaustivos nas 48h anteriores; foco em hidratação, carboidratos e sono',
      ],
    },
  ];
}
