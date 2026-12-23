import { Concurso, ItemRevisaoEspacada, Questao, TentativaRegistro } from '../types';
import {
  BlocoEstudoDia,
  ConfiguracaoCronograma,
  ProgressoLeiSeca,
} from '../types/autonomy';
import { calcularDominioDisciplinasEdital } from './bancaEditalIntelligence';
import { formatarDataIsoLocal, hojeEmBrasilia, obterDiasDaSemana } from './goals';
import { aulaDoTopico } from './indiceTeoria';
import { CONFIG_CRONOGRAMA_PADRAO } from '../config/cronograma';
import { idArtigo } from './artigosLidos';
import { idAulaLida, type ProgressoDoEdital } from './progressoEdital';
import { gerarChaveSubitemEdital, resolverLinksTopicoEdital } from './editalLinks';
import { CATALOGO_LEIS } from '../data/leis/catalogo';
import type { RefLei } from '../data/leis/leisPorAula';

export const NOMES_DIAS_SEMANA = [
  'Domingo',
  'Segunda',
  'Terça',
  'Quarta',
  'Quinta',
  'Sexta',
  'Sábado',
];

export interface DisciplinaPrioridade {
  disciplinaId: string;
  disciplinaNome: string;
  teoriaModuloId?: string;
  teoriaTopicoId?: string;
  questoesDisciplinaId: string;
  questoesOutrasCarreiras: boolean;
  pesoEdital: number;
  taxaAcerto: number | null;
  totalTentativas: number;
  scorePrioridade: number;
  motivo: string;
}

export function calcularPrioridadesDisciplinas(params: {
  concurso: Concurso;
  tentativas: TentativaRegistro[];
  todasQuestoes: Questao[];
}): DisciplinaPrioridade[] {
  const { concurso, tentativas, todasQuestoes } = params;
  const dominio = calcularDominioDisciplinasEdital(concurso, todasQuestoes, tentativas);
  const disciplinasCarreira = new Set<string>();
  for (const q of todasQuestoes) {
    if (q.concursoAlvo.includes(concurso.id)) disciplinasCarreira.add(q.disciplinaId);
  }

  return concurso.disciplinas
    .map((d) => {
      const links = d.topicos.map(t => resolverLinksTopicoEdital(concurso.id, d.id, t));
      const ids = [...links.map(link => link.questoesDisciplinaId), d.id];
      const questoesDisciplinaId = ids.find(id => disciplinasCarreira.has(id)) ?? ids[0];
      const { taxaAcerto, resolvidas: total } = dominio[d.id];
      const pesoEdital = Math.round((d.peso || 1) * (d.questoesQtd || 10));

      // Multiplicador de fraqueza: quanto menor o acerto (ou se nunca praticou), maior a prioridade
      let multFraqueza = 1.25;
      let motivo = `${d.questoesQtd} questões previstas na prova. Você ainda não treinou esta disciplina.`;

      if (taxaAcerto !== null) {
        if (taxaAcerto < 55) {
          multFraqueza = 1.85;
          motivo = `Ponto crítico: ${taxaAcerto}% de acerto em ${total} questões.`;
        } else if (taxaAcerto < 75) {
          multFraqueza = 1.35;
          motivo = `${taxaAcerto}% de acerto em ${total} questões. Dá para subir.`;
        } else {
          multFraqueza = 0.85;
          motivo = `${taxaAcerto}% de acerto em ${total} questões. Mantenha o ritmo.`;
        }
      }

      return {
        disciplinaId: d.id,
        disciplinaNome: d.nome,
        teoriaModuloId: links[0]?.teoriaModuloId,
        teoriaTopicoId: links[0]?.teoriaTopicoId,
        questoesDisciplinaId,
        questoesOutrasCarreiras: !disciplinasCarreira.has(questoesDisciplinaId),
        pesoEdital,
        taxaAcerto,
        totalTentativas: total,
        scorePrioridade: Math.round(pesoEdital * multFraqueza * 10) / 10,
        motivo,
      };
    })
    .sort((a, b) => b.scorePrioridade - a.scorePrioridade);
}

interface TemaDoEdital {
  moduloId?: string;
  aulaId?: string;
  titulo: string;
  leis: RefLei[];
  teoria: boolean;
  questoes: boolean;
}

/** Temas do edital por disciplina, sem repetir aula, com o que já foi concluído antes de hoje. */
function listarTemas(
  concurso: Concurso,
  progresso: ProgressoDoEdital | undefined,
  estudadosHoje: string[]
): Map<string, TemaDoEdital[]> {
  return new Map(concurso.disciplinas.map((d) => {
    const vistas = new Set<string>();
    const temas = d.topicos.flatMap((t): TemaDoEdital[] => {
      const links = resolverLinksTopicoEdital(concurso.id, d.id, t);
      const aulaId = links.teoriaTopicoId;
      if (vistas.has(aulaId ?? t.id)) return [];
      vistas.add(aulaId ?? t.id);
      const marcado = (campo: 'teoria' | 'questoes') => t.subitens.length > 0 && t.subitens.every((_, i) =>
        progresso?.mapa[gerarChaveSubitemEdital(concurso.id, t.id, i)]?.[campo]);
      return [{
        moduloId: links.teoriaModuloId || undefined,
        aulaId,
        titulo: (aulaId && aulaDoTopico(aulaId)?.titulo) || t.nome.replace(/^\d+\.\s*/, ''),
        leis: links.leis,
        teoria: marcado('teoria') && !(aulaId && estudadosHoje.includes(idAulaLida(aulaId))),
        questoes: marcado('questoes'),
      }];
    });
    return [d.id, temas] as const;
  }));
}

const nomeDaLei = (id: string) => CATALOGO_LEIS.find((l) => l.id === id)?.nome ?? 'Legislação da carreira';

export function gerarCronogramaSemanalAdaptativo(params: {
  concurso: Concurso;
  config: ConfiguracaoCronograma;
  tentativas: TentativaRegistro[];
  todasQuestoes: Questao[];
  itensRevisao: ItemRevisaoEspacada[];
  progressoLeiSeca: ProgressoLeiSeca;
  progresso?: ProgressoDoEdital;
  estudadosHoje?: string[];
  hoje?: Date;
}): {
  prioridades: DisciplinaPrioridade[];
  blocosPorDia: Record<number, BlocoEstudoDia[]>;
  datasPorDia: Record<number, string>;
  avisosPorDia: Record<number, string>;
  diasRestantesProva: number | null;
  revisoesVencidasHoje: number;
} {
  const { concurso, config, tentativas, todasQuestoes, itensRevisao, progressoLeiSeca, progresso } = params;
  const estudadosHoje = params.estudadosHoje ?? [];

  const prioridades = calcularPrioridadesDisciplinas({
    concurso,
    tentativas,
    todasQuestoes,
  });

  const hoje = params.hoje ?? hojeEmBrasilia();
  const hojeIso = formatarDataIsoLocal(hoje);
  const semana = obterDiasDaSemana(hoje);
  const datasPorDia = Object.fromEntries(semana.map(d => [d.getDay(), formatarDataIsoLocal(d)]));
  const avisosPorDia: Record<number, string> = {};
  const revisoesVencidasHoje = itensRevisao.filter(
    (item) => item.proximaRevisaoData <= hojeIso
  ).length;

  let diasRestantesProva: number | null = null;
  if (config.dataProvaAlvo) {
    const diffMs = Date.parse(config.dataProvaAlvo) - Date.parse(hojeIso);
    if (Number.isFinite(diffMs)) diasRestantesProva = Math.max(0, diffMs / 86_400_000);
  }

  const diasAtivos = semana.map(d => d.getDay()).filter(d => config.diasSemanaAtivos.includes(d));
  if (!diasAtivos.length) diasAtivos.push(...CONFIG_CRONOGRAMA_PADRAO.diasSemanaAtivos);
  const minutosTotaisDia = Math.max(60, Math.min(480, Math.round(config.horasPorDia * 60)));
  const blocosPorDia: Record<number, BlocoEstudoDia[]> = {
    0: [],
    1: [],
    2: [],
    3: [],
    4: [],
    5: [],
    6: [],
  };

  const temas = listarTemas(concurso, progresso, estudadosHoje);
  const temLei = [...temas.values()].some((lista) => lista.some((t) => t.leis.length > 0));
  const comTeoria = prioridades.filter((p) => temas.get(p.disciplinaId)?.some((t) => !t.teoria));
  const rodizio = comTeoria.length ? comTeoria : prioridades;

  let cursorDisc = 0;
  const proximaDisc = () => {
    if (prioridades.length === 0) {
      return {
        disciplinaId: 'geral',
        disciplinaNome: 'Disciplinas do Edital',
        teoriaModuloId: undefined,
        teoriaTopicoId: undefined,
        questoesDisciplinaId: undefined,
        questoesOutrasCarreiras: false,
        motivo: 'Ciclo geral do concurso ativo.',
        taxaAcerto: null,
        scorePrioridade: 10,
      };
    }
    const item = rodizio[cursorDisc % rodizio.length];
    cursorDisc += 1;
    return item;
  };

  const ultimoDiaAtivo = diasAtivos[diasAtivos.length - 1];
  let cursorAtividade = 0;

  diasAtivos.forEach((diaSemana, idxDia) => {
    const blocos: BlocoEstudoDia[] = [];
    let minutosRestantes = minutosTotaisDia;
    const diaLabel = NOMES_DIAS_SEMANA[diaSemana] || `Dia ${diaSemana}`;

    // 1. Revisão primeiro; hoje, só quando há questão vencida.
    if (revisoesVencidasHoje > 0 || datasPorDia[diaSemana] !== hojeIso) {
      const minRevisao = Math.min(30, Math.round(minutosTotaisDia * 0.2));
      const pendentes = `${revisoesVencidasHoje} ${revisoesVencidasHoje === 1 ? 'questão' : 'questões'}`;
      blocos.push({
        id: `crono-${concurso.id}-d${diaSemana}-sm2`,
        diaSemana,
        diaLabel,
        tipo: 'REVISAO_SM2',
        titulo: revisoesVencidasHoje > 0 ? `Revisar ${pendentes}` : 'Revisar o que venceu e os erros recentes',
        disciplinaNome: 'Revisão espaçada',
        duracaoMinutos: minRevisao,
        prioridade: revisoesVencidasHoje > 5 ? 'CRITICA' : 'ALTA',
        motivoAdaptativo: 'Rever no dia certo evita esquecer o que você já acertou.',
        abaDestino: 'revisao',
      });
      minutosRestantes -= minRevisao;
    }

    // 2. Dia de Simulado + Discursiva (último dia ativo da semana)
    if (diaSemana === ultimoDiaAtivo && diasAtivos.length >= 4) {
      const querDiscursiva = config.incluirDiscursiva && concurso.regrasPontuacao.temDiscursiva;
      const cabeDiscursiva = querDiscursiva && minutosRestantes >= 45 + 30;
      const minSim = cabeDiscursiva ? Math.round(minutosRestantes * 0.6) : minutosRestantes;
      if (querDiscursiva && !cabeDiscursiva) {
        avisosPorDia[diaSemana] = 'Discursiva adiada. Após a revisão, são necessários 45 min de simulado e 30 min de redação.';
      }
      blocos.push({
        id: `crono-${concurso.id}-d${diaSemana}-simulado`,
        diaSemana,
        diaLabel,
        tipo: 'SIMULADO',
        titulo: `Simulado do edital (${concurso.sigla})`,
        disciplinaNome: 'Prova completa',
        duracaoMinutos: minSim,
        prioridade: 'CRITICA',
        motivoAdaptativo: 'Treina o tempo e a resistência que a prova exige.',
        abaDestino: 'simulado',
      });
      minutosRestantes -= minSim;

      if (cabeDiscursiva) {
        blocos.push({
          id: `crono-${concurso.id}-d${diaSemana}-discursiva`,
          diaSemana,
          diaLabel,
          tipo: 'DISCURSIVA',
          titulo: 'Escrever uma discursiva e corrigir pelo espelho',
          disciplinaNome: 'Discursiva',
          duracaoMinutos: minutosRestantes,
          prioridade: 'ALTA',
          motivoAdaptativo: 'Uma por semana, de 20 a 30 linhas.',
          abaDestino: 'discursiva',
        });
      }
    } else {
      // Reserve o treino antes de repartir o saldo entre os blocos de estudo.
      const minTAF = config.incluirTAF && !concurso.semTaf && idxDia % 2 === 0 ? 30 : 0;
      const saldo = minutosRestantes - minTAF;
      let minLei = temLei ? Math.min(35, Math.max(20, Math.round(saldo * 0.25))) : 0;
      let minTeoria = Math.max(25, Math.round((saldo - minLei) * 0.45));
      let minQuestoes = saldo - minLei - minTeoria;

      if (saldo < (temLei ? 20 : 0) + 25 + 20) {
        // Em dias curtos, alterne uma ou duas atividades em vez de criar sobras de poucos minutos.
        const atividades = temLei ? ['Teoria', 'Questões', 'Lei Seca'] : ['Teoria', 'Questões'];
        const minutos = [0, 0, 0];
        const quantidade = saldo >= 40 ? 2 : 1;
        minutos[cursorAtividade++ % atividades.length] = Math.ceil(saldo / quantidade);
        if (quantidade === 2) minutos[cursorAtividade++ % atividades.length] = Math.floor(saldo / 2);
        [minTeoria, minQuestoes, minLei] = minutos;
        const adiadas = atividades.filter((_, i) => !minutos[i]);
        if (adiadas.length) avisosPorDia[diaSemana] = `Rodízio para respeitar a carga diária. Atividades adiadas: ${adiadas.join(' e ')}.`;
      }

      if (minLei) {
        blocos.push({
          id: `crono-${concurso.id}-d${diaSemana}-leiseca`,
          diaSemana,
          diaLabel,
          tipo: 'LEI_SECA',
          titulo: 'Ler a lei do seu edital',
          disciplinaNome: 'Lei Seca',
          duracaoMinutos: minLei,
          prioridade: 'ALTA',
          motivoAdaptativo: 'Leia o artigo, treine a memória e marque como lido.',
          abaDestino: 'lei-seca',
        });
      }

      const discA = minTeoria || minQuestoes ? proximaDisc() : null;
      if (discA && minTeoria) {
        blocos.push({
          id: `crono-${concurso.id}-d${diaSemana}-teoria-${discA.disciplinaId}`,
          diaSemana,
          diaLabel,
          tipo: 'TEORIA',
          titulo: discA.disciplinaNome,
          disciplinaNome: discA.disciplinaNome,
          disciplinaId: discA.disciplinaId,
          teoriaModuloId: discA.teoriaModuloId,
          teoriaTopicoId: discA.teoriaTopicoId,
          duracaoMinutos: minTeoria,
          prioridade: discA.taxaAcerto !== null && discA.taxaAcerto < 60 ? 'CRITICA' : 'ALTA',
          motivoAdaptativo: discA.motivo,
          abaDestino: 'teoria',
        });
      }

      if (discA && minQuestoes) {
        const discB = minTeoria && minQuestoes >= 45 ? proximaDisc() : discA;
        blocos.push({
          id: `crono-${concurso.id}-d${diaSemana}-questoes-${discB.disciplinaId}`,
          diaSemana,
          diaLabel,
          tipo: 'QUESTOES',
          titulo: `Questões de ${discB.disciplinaNome}`,
          disciplinaNome: discB.disciplinaNome,
          disciplinaId: discB.disciplinaId,
          questoesDisciplinaId: discB.questoesDisciplinaId,
          questoesOutrasCarreiras: discB.questoesOutrasCarreiras,
          duracaoMinutos: minQuestoes,
          prioridade: 'ALTA',
          motivoAdaptativo: discB.questoesOutrasCarreiras
            ? 'Treino desta disciplina com questões de outras carreiras.'
            : 'Responda, leia o comentário e classifique cada erro.',
          abaDestino: 'questoes',
        });
      }

      if (minTAF) {
        blocos.push({
          id: `crono-${concurso.id}-d${diaSemana}-taf`,
          diaSemana,
          diaLabel,
          tipo: 'TAF',
          titulo: 'Treino para o TAF',
          disciplinaNome: 'Preparo físico',
          duracaoMinutos: minTAF,
          prioridade: 'NORMAL',
          motivoAdaptativo: 'Acompanhe suas marcas e confira as exigências do edital vigente.',
          abaDestino: 'cronograma',
        });
      }
    }

    blocosPorDia[diaSemana] = blocos;
  });

  // Os temas são distribuídos de hoje em diante: o que ficou para trás não consome o próximo assunto.
  const ordem = [
    ...diasAtivos.filter((d) => datasPorDia[d] >= hojeIso),
    ...diasAtivos.filter((d) => datasPorDia[d] < hojeIso),
  ];
  const filas = new Map([...temas].map(([id, lista]) => {
    const pendentes = lista.filter((t) => !t.teoria);
    return [id, pendentes.length ? pendentes : [...lista]] as const;
  }));
  const lidos = new Set(progressoLeiSeca.artigosLidos.filter((id) => !estudadosHoje.includes(id)));
  const chaveLei = (ref: RefLei) => idArtigo(ref.id, ref.artigo ?? '');
  const leis = [...new Map(
    prioridades
      .flatMap((p) => temas.get(p.disciplinaId) ?? [])
      .flatMap((t) => t.leis)
      .filter((ref) => ref.artigo && !lidos.has(chaveLei(ref)))
      .map((ref) => [chaveLei(ref), ref] as const)
  ).values()];

  for (const dia of ordem) {
    let doDia: TemaDoEdital | undefined;
    for (const bloco of blocosPorDia[dia]) {
      const fila = filas.get(bloco.disciplinaId ?? '');
      if (bloco.tipo === 'TEORIA' && fila?.length) {
        doDia = fila.shift()!;
        fila.push(doDia);
        bloco.titulo = `${doDia.teoria ? 'Rever' : 'Aula'}: ${doDia.titulo}`;
        bloco.teoriaModuloId = doDia.moduloId;
        bloco.teoriaTopicoId = doDia.aulaId;
      }
      if (bloco.tipo === 'QUESTOES') {
        const daAula = blocosPorDia[dia].find((b) => b.tipo === 'TEORIA' && b.disciplinaId === bloco.disciplinaId);
        const estudado = temas.get(bloco.disciplinaId ?? '')?.find((t) => t.teoria && !t.questoes);
        const tema = daAula ? doDia : estudado;
        if (tema?.aulaId) {
          bloco.titulo = `Questões: ${tema.titulo}`;
          bloco.teoriaTopicoId = tema.aulaId;
        }
      }
    }
    const leitura = blocosPorDia[dia].find((b) => b.tipo === 'LEI_SECA');
    if (leitura && leis.length) {
      const daAula = leis.findIndex((ref) => doDia?.leis.some((l) => chaveLei(l) === chaveLei(ref)));
      const [ref] = leis.splice(Math.max(0, daAula), 1);
      leitura.lei = ref;
      leitura.titulo = `${nomeDaLei(ref.id)}: a partir do art. ${ref.artigo}`;
    }
  }

  return {
    prioridades,
    blocosPorDia,
    datasPorDia,
    avisosPorDia,
    diasRestantesProva,
    revisoesVencidasHoje,
  };
}
