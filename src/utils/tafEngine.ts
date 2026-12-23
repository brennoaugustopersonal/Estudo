import { ConcursoId } from '../types';
import {
  ExercicioTAF,
  ModalidadeTAF,
  RegistroTesteTAF,
  SexoTAF,
  TabelaTAFCarreira,
} from '../types/autonomy';
import { TABELAS_TAF_CARREIRAS, TABELAS_TAF_REFERENCIA } from '../data/tafData';

export type StatusExercicioTAF = 'APTO' | 'QUASE_LA' | 'ABAIXO_MINIMO' | 'SEM_REGISTRO';

export interface ExercicioTAFResolvido extends ExercicioTAF {
  sexo: SexoTAF;
  modalidade: ModalidadeTAF;
}

export interface ResultadoExercicioTAF {
  exercicio: ExercicioTAFResolvido;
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
    TABELAS_TAF_CARREIRAS.find(t => t.concursoId === concursoId) ??
    // Cargo administrativo não tem teste físico (Concurso.semTaf).
    { concursoId, tituloEdital: '', resumoBanca: '', exercicios: [] }
  );
}

/** Exercícios com esse ID na tabela atual e na antiga: o histórico não perde marcas quando o edital muda. */
export function exerciciosDoHistorico(concursoId: ConcursoId, exercicioId: string): ExercicioTAF[] {
  const antiga = TABELAS_TAF_REFERENCIA.find(t => t.concursoId === concursoId);
  return [...obterTabelaTAF(concursoId).exercicios, ...(antiga?.exercicios ?? [])].filter(e => e.id === exercicioId);
}

export function resolverExercicioTAF(ex: ExercicioTAF, sexo: SexoTAF): ExercicioTAFResolvido {
  // O catálogo distingue barras mistas das barras dinâmicas para ambos os sexos (ESA e EsPCEx).
  const barraMista = ex.id.endsWith('-barra') && ex.unidade === 'REPETICOES' && ex.unidadeLabel.includes('seg');
  if (barraMista) {
    const estatica = sexo === 'FEMININO';
    return {
      ...ex,
      sexo,
      nome: estatica ? 'Barra fixa — suspensão isométrica' : 'Barra fixa — flexão dinâmica',
      modalidade: estatica ? 'ISOMETRIA' : 'DINAMICA',
      unidade: estatica ? 'SEGUNDOS' : 'REPETICOES',
      unidadeLabel: estatica ? 'segundos' : 'repetições',
    };
  }
  if (ex.unidade === 'SEGUNDOS') {
    return { ...ex, sexo, modalidade: ex.menorMelhor ? 'TEMPO' : 'ISOMETRIA' };
  }
  return { ...ex, sexo, modalidade: ex.unidade === 'REPETICOES' ? 'DINAMICA' : 'DISTANCIA' };
}

export function valorTAFValido(valor: number, ex: ExercicioTAF): boolean {
  if (!Number.isFinite(valor) || valor <= 0 || valor > 100000) return false;
  return ex.unidade === 'REPETICOES' ? Number.isInteger(valor) : Number(valor.toFixed(2)) === valor;
}

export function marcaTAFCompativel(
  marca: { sexo?: unknown; unidade?: unknown; modalidade?: unknown; valor: number },
  ex: ExercicioTAFResolvido
): boolean {
  return (
    (marca.sexo === 'MASCULINO' || marca.sexo === 'FEMININO') &&
    marca.sexo === ex.sexo &&
    marca.unidade === ex.unidade &&
    marca.modalidade === ex.modalidade &&
    valorTAFValido(marca.valor, ex)
  );
}

export function formatarValorTAF(valor: number, exercicio: ExercicioTAF): string {
  if (exercicio.unidade === 'SEGUNDOS' && valor >= 120) {
    const mins = Math.floor(valor / 60);
    const secs = (valor % 60).toLocaleString('pt-BR', { minimumIntegerDigits: 2, maximumFractionDigits: 2 });
    return `${mins}m${secs}s (${valor.toLocaleString('pt-BR')}s)`;
  }
  if (exercicio.unidade === 'SEGUNDOS') {
    return `${valor.toLocaleString('pt-BR')}s`;
  }
  if (exercicio.unidade === 'METROS') {
    return `${valor.toLocaleString('pt-BR')} m`;
  }
  if (exercicio.unidade === 'CENTIMETROS') {
    return `${valor.toLocaleString('pt-BR')} cm`;
  }
  return `${valor} rep.`;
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

  const resultados: ResultadoExercicioTAF[] = tabela.exercicios.filter((ex) => !ex.apenas || ex.apenas === sexo).map((original) => {
    const ex = resolverExercicioTAF(original, sexo);
    const minimoExigido = sexo === 'MASCULINO' ? ex.minimoMasculino : ex.minimoFeminino;
    const referenciaMaxima = sexo === 'MASCULINO' ? ex.maximoMasculino : ex.maximoFeminino;

    // O contexto insere a marca mais nova no início. Preserve a primeira em caso de empate.
    let ultimo: RegistroTesteTAF | undefined;
    for (const r of registros) {
      if (r.concursoId !== concursoId || r.exercicioId !== ex.id || !marcaTAFCompativel(r, ex)) continue;
      if (!ultimo || r.dataIso > ultimo.dataIso) ultimo = r;
    }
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
        mensagemDiferenca: `${ex.menorMelhor ? 'Tempo máximo' : 'Meta mínima'}: ${formatarValorTAF(minimoExigido, ex)}`,
      };
    }

    const val = ultimo.valor;
    let status: StatusExercicioTAF;
    let percentualMeta: number;
    let diferencaParaMinimo: number;
    let mensagemDiferenca: string;

    if (ex.menorMelhor) {
      // Menor tempo é melhor (ex: Natação 50m <= 41s ou Corrida 2400m <= 720s)
      diferencaParaMinimo = Number((minimoExigido - val).toFixed(2));
      percentualMeta = Math.min(120, Math.round((minimoExigido / val) * 100));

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
        mensagemDiferenca = `Déficit de ${Math.abs(diferencaParaMinimo)}s acima da referência`;
      }
    } else {
      // Maior valor é melhor (ex: Barra >= 3, Corrida 12m >= 2200m)
      diferencaParaMinimo = Number((val - minimoExigido).toFixed(2));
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
      percentualMeta: status === 'APTO' ? percentualMeta : Math.min(99, percentualMeta),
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
      fase: 'Simulado Geral de Treino',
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
