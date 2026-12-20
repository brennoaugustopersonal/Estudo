import type { TabelaTAFCarreira, ExercicioTAF } from '../types/autonomy';
import { CONCURSOS_DATA } from './concursos';

function exerciciosBasePolicial(prefixo: string, comNatacao: boolean): ExercicioTAF[] {
  const lista: ExercicioTAF[] = [
    {
      id: `${prefixo}-barra`,
      nome: 'Barra Fixa (M: Dinâmica / F: Suspensão Isométrica)',
      unidade: 'REPETICOES',
      unidadeLabel: 'reps (M) / seg (F)',
      menorMelhor: false,
      minimoMasculino: 3,
      maximoMasculino: 10,
      minimoFeminino: 12,
      maximoFeminino: 30,
      observacaoEdital: 'Referência de edital anterior: pegada pronada sem impulso das pernas; confira o edital vigente.',
    },
    {
      id: `${prefixo}-abdominal`,
      nome: 'Abdominal Supra / Remador (1 minuto)',
      unidade: 'REPETICOES',
      unidadeLabel: 'reps/min',
      menorMelhor: false,
      minimoMasculino: 35,
      maximoMasculino: 52,
      minimoFeminino: 28,
      maximoFeminino: 45,
      observacaoEdital: 'Execução contínua em 60 segundos conforme padrão técnico do edital.',
    },
    {
      id: `${prefixo}-flexao`,
      nome: 'Flexão de Braços no Solo (apoio de frente)',
      unidade: 'REPETICOES',
      unidadeLabel: 'reps',
      menorMelhor: false,
      minimoMasculino: 20,
      maximoMasculino: 40,
      minimoFeminino: 15,
      maximoFeminino: 30,
      observacaoEdital: 'Alinhamento corporal obrigatório durante descida e extensão completa.',
    },
    {
      id: `${prefixo}-corrida`,
      nome: 'Corrida de 12 Minutos (Teste de Cooper)',
      unidade: 'METROS',
      unidadeLabel: 'metros',
      menorMelhor: false,
      minimoMasculino: 2300,
      maximoMasculino: 2850,
      minimoFeminino: 1900,
      maximoFeminino: 2450,
      observacaoEdital: 'Referência de pista de 400m. Proibido parar ou caminhar para fora do percurso.',
    },
  ];

  if (comNatacao) {
    lista.push({
      id: `${prefixo}-natacao`,
      nome: 'Natação 50 Metros (Estilo Livre)',
      unidade: 'SEGUNDOS',
      unidadeLabel: 'segundos (menor é melhor)',
      menorMelhor: true,
      minimoMasculino: 50,
      maximoMasculino: 35,
      minimoFeminino: 60,
      maximoFeminino: 42,
      observacaoEdital: 'Exigida frequentemente em CBMs, CFO-CBMs, CFN e PF. Proibido apoiar-se nas raias ou fundo.',
    });
  }

  return lista;
}

function tabelaEspecificaFFAA(concursoId: string): TabelaTAFCarreira | null {
  if (concursoId === 'esa-sargento') {
    return {
      concursoId: 'esa-sargento',
      tituloEdital: 'EAF / TAF Referência — ESA (Exército Brasileiro)',
      resumoBanca: 'Exército Brasileiro (DECEx) · Índices referenciais eliminatórios; confira sempre o Manual do Candidato vigente.',
      exercicios: [
        { id: 'esa-corrida', nome: 'Corrida de 12 Minutos', unidade: 'METROS', unidadeLabel: 'metros', menorMelhor: false, minimoMasculino: 2450, maximoMasculino: 2900, minimoFeminino: 2100, maximoFeminino: 2500, observacaoEdital: 'Referência histórica para aprovação no EAF da ESA.' },
        { id: 'esa-barra', nome: 'Flexão na Barra Fixa (M / F)', unidade: 'REPETICOES', unidadeLabel: 'reps', menorMelhor: false, minimoMasculino: 3, maximoMasculino: 10, minimoFeminino: 1, maximoFeminino: 5, observacaoEdital: 'Masculino: mín. 3 repetições. Feminino: mín. 1 repetição ou isometria conforme edital anual.' },
        { id: 'esa-flexao', nome: 'Flexão de Braços sobre o Solo', unidade: 'REPETICOES', unidadeLabel: 'reps', menorMelhor: false, minimoMasculino: 21, maximoMasculino: 36, minimoFeminino: 12, maximoFeminino: 25, observacaoEdital: 'Execução sem limite de tempo, mas sem pausa prolongada.' },
        { id: 'esa-abdominal', nome: 'Abdominal Supra (em 3 minutos)', unidade: 'REPETICOES', unidadeLabel: 'reps', menorMelhor: false, minimoMasculino: 30, maximoMasculino: 60, minimoFeminino: 27, maximoFeminino: 50, observacaoEdital: 'Padrão militar Exército Brasileiro.' },
      ],
    };
  }
  if (concursoId === 'espcex-cadete') {
    return {
      concursoId: 'espcex-cadete',
      tituloEdital: 'EAF / TAF Referência — EsPCEx (Cadete / AMAN)',
      resumoBanca: 'Exército Brasileiro · Exigência física elevada em dois dias de avaliação.',
      exercicios: [
        { id: 'espcex-corrida', nome: 'Corrida de 12 Minutos', unidade: 'METROS', unidadeLabel: 'metros', menorMelhor: false, minimoMasculino: 2450, maximoMasculino: 3000, minimoFeminino: 2100, maximoFeminino: 2600, observacaoEdital: 'Referência de edital anterior EsPCEx.' },
        { id: 'espcex-barra', nome: 'Flexão na Barra Fixa', unidade: 'REPETICOES', unidadeLabel: 'reps', menorMelhor: false, minimoMasculino: 3, maximoMasculino: 12, minimoFeminino: 1, maximoFeminino: 5, observacaoEdital: 'Pegada pronada ou supinada conforme edital.' },
        { id: 'espcex-flexao', nome: 'Flexão de Braços sobre o Solo', unidade: 'REPETICOES', unidadeLabel: 'reps', menorMelhor: false, minimoMasculino: 21, maximoMasculino: 39, minimoFeminino: 12, maximoFeminino: 27, observacaoEdital: 'Corpo estendido e execução contínua.' },
        { id: 'espcex-abdominal', nome: 'Abdominal Supra', unidade: 'REPETICOES', unidadeLabel: 'reps', menorMelhor: false, minimoMasculino: 30, maximoMasculino: 65, minimoFeminino: 27, maximoFeminino: 55, observacaoEdital: 'Padrão Exército Brasileiro.' },
      ],
    };
  }
  if (concursoId === 'eear-sargento') {
    return {
      concursoId: 'eear-sargento',
      tituloEdital: 'TACF Referência — EEAR (Força Aérea Brasileira)',
      resumoBanca: 'FAB (DEPENS) · Teste de Avaliação do Condicionamento Físico eliminatório.',
      exercicios: [
        { id: 'eear-corrida', nome: 'Corrida de 12 Minutos', unidade: 'METROS', unidadeLabel: 'metros', menorMelhor: false, minimoMasculino: 2250, maximoMasculino: 2800, minimoFeminino: 1850, maximoFeminino: 2400, observacaoEdital: 'Referência histórica do TACF da Aeronáutica.' },
        { id: 'eear-flexao', nome: 'Flexão e Extensão de Membros Superiores (Solo)', unidade: 'REPETICOES', unidadeLabel: 'reps', menorMelhor: false, minimoMasculino: 26, maximoMasculino: 42, minimoFeminino: 16, maximoFeminino: 30, observacaoEdital: 'Mãos na linha dos ombros; feminino permite apoio dos joelhos conforme norma.' },
        { id: 'eear-abdominal', nome: 'Flexão do Tronco sobre as Coxas (1 min)', unidade: 'REPETICOES', unidadeLabel: 'reps/min', menorMelhor: false, minimoMasculino: 42, maximoMasculino: 58, minimoFeminino: 34, maximoFeminino: 48, observacaoEdital: 'Execução em 60 segundos.' },
      ],
    };
  }
  if (concursoId === 'cfn-fuzileiro') {
    return {
      concursoId: 'cfn-fuzileiro',
      tituloEdital: 'TAF Referência — CFN (Soldado Fuzileiro Naval / Marinha)',
      resumoBanca: 'Marinha do Brasil (CPESPM) · Inclui Natação 50m e Corrida 3.200m (referência).',
      exercicios: [
        { id: 'cfn-natacao', nome: 'Natação 50 Metros (qualquer estilo)', unidade: 'SEGUNDOS', unidadeLabel: 'segundos (menor é melhor)', menorMelhor: true, minimoMasculino: 90, maximoMasculino: 50, minimoFeminino: 105, maximoFeminino: 60, observacaoEdital: 'Referência histórica: 50m em até 1m30s (M) sem apoio.' },
        { id: 'cfn-corrida', nome: 'Corrida 3.200 Metros (tempo máximo)', unidade: 'SEGUNDOS', unidadeLabel: 'segundos (menor é melhor)', menorMelhor: true, minimoMasculino: 1140, maximoMasculino: 840, minimoFeminino: 1260, maximoFeminino: 960, observacaoEdital: 'Referência: 3.200m em até 19 min (1.140s) para M / 21 min (1.260s) para F.' },
        { id: 'cfn-barra', nome: 'Flexão na Barra (M) / Isometria (F)', unidade: 'REPETICOES', unidadeLabel: 'reps / seg', menorMelhor: false, minimoMasculino: 3, maximoMasculino: 10, minimoFeminino: 10, maximoFeminino: 25, observacaoEdital: 'Padrão CPESPM Fuzileiro Naval.' },
        { id: 'cfn-abdominal', nome: 'Abdominal Remador (1 min)', unidade: 'REPETICOES', unidadeLabel: 'reps/min', menorMelhor: false, minimoMasculino: 30, maximoMasculino: 48, minimoFeminino: 26, maximoFeminino: 42, observacaoEdital: 'Padrão histórico Fuzileiro Naval.' },
      ],
    };
  }
  if (concursoId === 'prf-policial') {
    return {
      concursoId: 'prf-policial',
      tituloEdital: 'TAF Referência — Polícia Rodoviária Federal (PRF)',
      resumoBanca: 'CEBRASPE · Barra fixa, Shuttle Run, Impulsão horizontal, Flexão abdominal e Corrida 12 min.',
      exercicios: [
        { id: 'prf-barra', nome: 'Barra Fixa (M: reps / F: isometria seg)', unidade: 'REPETICOES', unidadeLabel: 'reps / seg', menorMelhor: false, minimoMasculino: 3, maximoMasculino: 12, minimoFeminino: 12, maximoFeminino: 32, observacaoEdital: 'Mínimo para aprovação na PRF (ref. edital 2021).' },
        { id: 'prf-impulsao', nome: 'Impulsão Horizontal', unidade: 'CENTIMETROS', unidadeLabel: 'cm', menorMelhor: false, minimoMasculino: 196, maximoMasculino: 236, minimoFeminino: 156, maximoFeminino: 196, observacaoEdital: 'Duas tentativas válidas.' },
        { id: 'prf-abdominal', nome: 'Flexão Abdominal (1 minuto)', unidade: 'REPETICOES', unidadeLabel: 'reps/min', menorMelhor: false, minimoMasculino: 30, maximoMasculino: 50, minimoFeminino: 25, maximoFeminino: 45, observacaoEdital: 'Padrão remador / supra conforme edital PRF.' },
        { id: 'prf-corrida', nome: 'Corrida de 12 Minutos', unidade: 'METROS', unidadeLabel: 'metros', menorMelhor: false, minimoMasculino: 2300, maximoMasculino: 2800, minimoFeminino: 1900, maximoFeminino: 2400, observacaoEdital: 'Pista oficial de atletismo.' },
      ],
    };
  }
  return null;
}

/**
 * Gera automaticamente tabelas de TAF referenciais para todas as carreiras
 * nacionais que ainda não possuam tabela específica cadastrada.
 */
export function completarTabelasTAFNacionais(existentes: TabelaTAFCarreira[]): TabelaTAFCarreira[] {
  const idsExistentes = new Set(existentes.map((t) => t.concursoId));
  const novas: TabelaTAFCarreira[] = [];

  for (const c of CONCURSOS_DATA) {
    if (idsExistentes.has(c.id)) continue;

    const esp = tabelaEspecificaFFAA(c.id);
    if (esp) {
      novas.push(esp);
      continue;
    }

    const ehBombeiro = c.categoria === 'CBM' || c.subcategoria?.includes('Bombeiro');
    novas.push({
      concursoId: c.id,
      tituloEdital: `TAF Referência — ${c.sigla} (${c.cargo})`,
      resumoBanca: `${c.banca} · Valores de referência baseados em editais anteriores de ${c.uf || 'âmbito nacional'}. Confira sempre o edital vigente.${ehBombeiro ? ' Inclui Natação 50m (padrão CBM).' : ''}`,
      exercicios: exerciciosBasePolicial(c.id, Boolean(ehBombeiro)),
    });
  }

  return [...existentes, ...novas];
}
