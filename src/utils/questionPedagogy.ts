import { Questao, TentativaRegistro, TipoErroClassificacao } from '../types';

export interface PlanoAcaoPedagogico {
  titulo: string;
  acaoImediata: string;
  focoRevisao: string;
}

export interface ComentarioPedagogicoEstruturado {
  fundamentacao: string;
  justificativas: { letra: string; texto: string }[];
  conceitoChave: string;
  padraoCobranca: string;
  padraoErroExplorado: string;
  armadilhaIdentificada: string;
  estrategiaResolucao: string;
  planoAcao?: PlanoAcaoPedagogico;
  fonteNome: string;
  fonteOficialUrl: string;
  tipoProcedencia: Questao['tipo'];
  completo: boolean;
}

const PLANOS_POR_TIPO_ERRO: Record<TipoErroClassificacao, PlanoAcaoPedagogico> = {
  FALTA_CONHECIMENTO: {
    titulo: 'Construir a base antes de acelerar',
    acaoImediata: 'Leia a fundamentação, identifique a regra central e estude a teoria do tópico antes de resolver uma nova bateria.',
    focoRevisao: 'Reveja em 24h com a questão oculta e tente reconstruir a regra com suas próprias palavras.',
  },
  ESQUECIMENTO: {
    titulo: 'Transformar reconhecimento em memória ativa',
    acaoImediata: 'Use o conceito-chave como flashcard e releia apenas depois de tentar recordar a regra sem olhar.',
    focoRevisao: 'Priorize revisões espaçadas curtas: 24h, 3 dias e 7 dias.',
  },
  INTERPRETACAO: {
    titulo: 'Treinar leitura jurídica e comando da questão',
    acaoImediata: 'Releia o enunciado marcando o comando, as exceções e os termos restritivos antes de comparar as alternativas.',
    focoRevisao: 'Na próxima tentativa, explique mentalmente o que a banca pediu antes de escolher a resposta.',
  },
  DESATENCAO: {
    titulo: 'Reduzir perda por distratores e pressa',
    acaoImediata: 'Compare a alternativa escolhida com o gabarito e identifique exatamente qual palavra ou detalhe passou despercebido.',
    focoRevisao: 'Use o risco/eliminação de alternativas e reserve segundos finais para reler termos como exceto, incorreto, sempre e nunca.',
  },
  CONFUSAO_CONCEITUAL: {
    titulo: 'Separar conceitos próximos',
    acaoImediata: 'Monte uma comparação mínima entre o conceito correto e o conceito confundido, usando a armadilha mapeada como contraste.',
    focoRevisao: 'Revisite o tema quando conseguir explicar a diferença sem consultar o material.',
  },
  ERRO_CALCULO: {
    titulo: 'Automatizar o procedimento numérico',
    acaoImediata: 'Refaça o cálculo linha a linha e compare cada etapa com a fundamentação antes de procurar outra questão.',
    focoRevisao: 'Resolva uma variação do mesmo cálculo sem consultar a fórmula.',
  },
  APLICACAO_INADEQUADA: {
    titulo: 'Ajustar regra ao caso concreto',
    acaoImediata: 'Identifique qual regra foi aplicada indevidamente e qual condição do enunciado deveria ter mudado a decisão.',
    focoRevisao: 'Treine questões do mesmo tópico com pequenas variações de fato e exceção.',
  },
  FALTA_TEMPO: {
    titulo: 'Ganhar velocidade sem perder precisão',
    acaoImediata: 'Refaça a questão com cronômetro curto e use a estratégia de resolução como roteiro de decisão.',
    focoRevisao: 'Inclua o tema em sprints cronometrados antes de cadernos longos.',
  },
  CHUTE: {
    titulo: 'Não consolidar acerto por sorte',
    acaoImediata: 'Mesmo que tenha acertado, trate a questão como pendência real: estude a fundamentação e marque o ponto de incerteza.',
    focoRevisao: 'A revisão em 24h é obrigatória; só avance quando conseguir justificar o gabarito.',
  },
};

export function obterPlanoAcaoTipoErro(
  tipoErro?: TentativaRegistro['tipoErro']
): PlanoAcaoPedagogico | undefined {
  return tipoErro ? PLANOS_POR_TIPO_ERRO[tipoErro] : undefined;
}

/**
 * Monta uma explicação completa a partir dos metadados pedagógicos já existentes.
 * Isso evita depender apenas do campo `explicacao`, que em parte do banco é uma síntese curta.
 */
export function montarComentarioPedagogico(
  questao: Questao,
  tipoErro?: TentativaRegistro['tipoErro']
): ComentarioPedagogicoEstruturado {
  const justificativas = Object.entries(questao.justificativaAlternativas || {})
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([letra, texto]) => ({ letra, texto }));

  return {
    fundamentacao: questao.explicacao,
    justificativas,
    conceitoChave: questao.conceitoChave,
    padraoCobranca: questao.padraoCobranca,
    padraoErroExplorado: questao.padraoErroExplorado,
    armadilhaIdentificada: questao.armadilhaIdentificada,
    estrategiaResolucao: questao.estrategiaResolucao,
    planoAcao: obterPlanoAcaoTipoErro(tipoErro),
    fonteNome: questao.fonteNome,
    fonteOficialUrl: questao.fonteOficialUrl,
    tipoProcedencia: questao.tipo,
    completo: Boolean(
      questao.explicacao &&
        questao.conceitoChave &&
        questao.padraoCobranca &&
        questao.padraoErroExplorado &&
        questao.armadilhaIdentificada &&
        questao.estrategiaResolucao
    ),
  };
}

/** Métrica simples para impedir regressão silenciosa da qualidade pedagógica mínima. */
export function avaliarCoberturaPedagogica(questao: Questao): {
  completa: boolean;
  camposAusentes: string[];
} {
  const campos: [keyof Questao, string][] = [
    ['explicacao', 'fundamentação'],
    ['conceitoChave', 'conceito-chave'],
    ['padraoCobranca', 'padrão de cobrança'],
    ['padraoErroExplorado', 'padrão de erro'],
    ['armadilhaIdentificada', 'armadilha'],
    ['estrategiaResolucao', 'estratégia'],
  ];
  const camposAusentes = campos
    .filter(([campo]) => !String(questao[campo] || '').trim())
    .map(([, rotulo]) => rotulo);
  if (questao.formato === 'MULTIPLA_ESCOLHA' && !questao.justificativaAlternativas) {
    camposAusentes.push('justificativas das alternativas');
  }
  return { completa: camposAusentes.length === 0, camposAusentes };
}
