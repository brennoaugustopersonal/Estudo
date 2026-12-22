import { useMemo } from 'react';
import { useApp } from '../context/AppContext';
import type { BlocoEstudoDia } from '../types/autonomy';
import { idArtigo } from '../utils/artigosLidos';
import { gerarCronogramaSemanalAdaptativo } from '../utils/cronogramaEngine';
import { obterDataChaveLocal } from '../utils/engagementEngine';
import { aulaFoiLida } from '../utils/progressoEdital';
import { useProgressoEdital } from './useProgressoEdital';

export function useCronograma() {
  const { concursoAtivo, estadoCronograma, tentativas, todasQuestoes, itensRevisao, topicosEstudados, progressoLeiSeca } =
    useApp();
  const progresso = useProgressoEdital();
  const hojeIso = obterDataChaveLocal();
  const { config, estudadosHoje } = estadoCronograma;

  const cronograma = useMemo(
    () =>
      gerarCronogramaSemanalAdaptativo({
        concurso: concursoAtivo,
        config,
        tentativas,
        todasQuestoes,
        itensRevisao,
        progressoLeiSeca,
        progresso,
        estudadosHoje: estudadosHoje?.data === hojeIso ? estudadosHoje.ids : [],
      }),
    [concursoAtivo, config, estudadosHoje, tentativas, todasQuestoes, itensRevisao, progressoLeiSeca, progresso, hojeIso]
  );

  /** O estudo feito no app conclui o bloco; o clique vale para o que foi feito fora dele. */
  const feitoNoApp = (bloco: BlocoEstudoDia) =>
    bloco.tipo === 'TEORIA'
      ? Boolean(bloco.teoriaTopicoId && aulaFoiLida(bloco.teoriaTopicoId, topicosEstudados))
      : bloco.tipo === 'LEI_SECA' && Boolean(
          bloco.lei?.artigo && progressoLeiSeca.artigosLidos.includes(idArtigo(bloco.lei.id, bloco.lei.artigo))
        );
  const concluido = (bloco: BlocoEstudoDia) =>
    feitoNoApp(bloco) ||
    Boolean(estadoCronograma.blocosConcluidosPorData[cronograma.datasPorDia[bloco.diaSemana]]?.includes(bloco.id));

  return { cronograma, hojeIso, feitoNoApp, concluido };
}
