export interface AulaLegislacao {
  id: string;
  disciplinaId: string;
  titulo: string;
  subtitulo: string;
  leiReferencia: string;
  orgaoAplicavel: string;
  resumoConceitual: string;
  tabelaPrazosERegras: {
    assunto: string;
    prazoRegra: string;
    artigoLegal: string;
    detalheExaminador: string;
  }[];
  formasProvimento: {
    tipo: 'ORIGINÁRIO' | 'DERIVADO';
    nome: string;
    conceito: string;
    exemploPratico: string;
  }[];
  regimeDisciplinar: {
    penalidade: 'ADVERTÊNCIA' | 'REPREENSÃO' | 'SUSPENSÃO' | 'DEMISSÃO' | 'CASSAÇÃO DE APOSENTADORIA OU DISPONIBILIDADE' | 'DESTITUIÇÃO DO CARGO EM COMISSÃO';
    artigoLegal: string;
    hipoteses: string[];
    prescricao: string;
  }[];
  pegadinhas: string[];
}

export const AULA_ESTATUTO_MA: AulaLegislacao = {
  id: 'aula-estatuto-ma-6107',
  disciplinaId: 'estatuto-ma',
  titulo: 'Estatuto dos Servidores Públicos do Maranhão (Lei 6.107/1994)',
  subtitulo: 'Regime Jurídico Único dos Servidores Civis do Estado do Maranhão e Polícia Civil',
  leiReferencia: 'Lei Estadual nº 6.107, de 27 de julho de 1994',
  orgaoAplicavel: 'Polícia Civil do MA (subsidiário à Lei 8.508/06) e Administração Estadual',
  resumoConceitual:
    'A Lei nº 6.107/94 disciplina os direitos, deveres, proibições e responsabilidades dos servidores públicos civis do Estado do Maranhão. Vale treinar a letra da lei: prazos, formas de provimento e penalidades.',
  tabelaPrazosERegras: [
    {
      assunto: 'Posse no Cargo Público',
      prazoRegra: '30 dias contados da publicação do ato de provimento',
      artigoLegal: 'Art. 17, § 1º, da Lei 6.107/94',
      detalheExaminador: 'Prorrogável por mais 30 dias, a requerimento do interessado.',
    },
    {
      assunto: 'Exercício no Cargo',
      prazoRegra: '30 dias contados da data da posse',
      artigoLegal: 'Art. 20, §§ 1º e 2º, da Lei 6.107/94',
      detalheExaminador: 'O servidor empossado que não entrar em exercício no prazo será EXONERADO.',
    },
    {
      assunto: 'Estágio Probatório e Estabilidade',
      prazoRegra: '3 anos (36 meses) de efetivo exercício',
      artigoLegal: 'Arts. 23 e 24 da Lei 6.107/94 c/c art. 41 da CF/88',
      detalheExaminador: 'O texto da lei ainda fala em 24 meses, mas vale o prazo de 3 anos do art. 41 da CF (EC 19/98). Critérios avaliados: assiduidade, disciplina, capacidade de iniciativa, produtividade e responsabilidade.',
    },
    {
      assunto: 'Suspensão Disciplinar',
      prazoRegra: 'Até 90 dias',
      artigoLegal: 'Art. 225 da Lei 6.107/94',
      detalheExaminador: 'Por conveniência do serviço, pode virar multa de 50% por dia de vencimento ou remuneração, e o servidor continua trabalhando (§ 2º).',
    },
  ],
  formasProvimento: [
    {
      tipo: 'ORIGINÁRIO',
      nome: 'Nomeação',
      conceito: 'Forma originária de provimento: não depende de vínculo anterior. Em cargo efetivo, exige concurso; em cargo em comissão, é livre.',
      exemploPratico: 'Aprovação no concurso da PCMA para Oficial Investigador.',
    },
    {
      tipo: 'DERIVADO',
      nome: 'Reintegração',
      conceito: 'Reinvestidura do servidor estável no cargo anterior quando a demissão é invalidada por decisão administrativa ou judicial, com ressarcimento de todas as vantagens (art. 32).',
      exemploPratico: 'Investigador demitido ilegalmente tem o ato anulado pela Justiça e volta com ressarcimento de todas as vantagens.',
    },
    {
      tipo: 'DERIVADO',
      nome: 'Recondução',
      conceito: 'Retorno do servidor estável ao cargo de origem em decorrência de inabilitação em estágio probatório de outro cargo ou de reintegração do anterior ocupante (art. 33).',
      exemploPratico: 'Servidor estável do MA passa em novo concurso e é reprovado no probatório; retorna ao cargo anterior sem indenização.',
    },
    {
      tipo: 'DERIVADO',
      nome: 'Readaptação',
      conceito: 'Investidura do servidor estável em cargo compatível com a limitação que sofreu na capacidade física ou mental, verificada em inspeção médica. Independe de vaga (art. 29).',
      exemploPratico: 'Policial lesionado em serviço é readaptado em funções cartorárias internas de apoio investigativo.',
    },
    {
      tipo: 'DERIVADO',
      nome: 'Reversão',
      conceito: 'Retorno à atividade do aposentado por invalidez quando junta médica oficial declara insubsistentes os motivos da aposentadoria. Depende de vaga (art. 30).',
      exemploPratico: 'Junta médica oficial atesta recuperação plena da saúde de policial aposentado por invalidez.',
    },
    {
      tipo: 'DERIVADO',
      nome: 'Promoção e aproveitamento',
      conceito: 'Completam a lista do art. 11: a promoção faz o servidor avançar na carreira; o aproveitamento traz de volta quem estava em disponibilidade.',
      exemploPratico: 'Servidor em disponibilidade por extinção do cargo é aproveitado em outro de atribuições e vencimentos compatíveis.',
    },
  ],
  regimeDisciplinar: [
    {
      penalidade: 'ADVERTÊNCIA',
      artigoLegal: 'Art. 223',
      hipoteses: ['Aplicada por escrito', 'Violação das proibições do art. 210, I a VIII', 'Inobservância de dever funcional que não justifique pena mais grave'],
      prescricao: '180 dias',
    },
    {
      penalidade: 'REPREENSÃO',
      artigoLegal: 'Art. 224',
      hipoteses: ['Falta de cumprimento dos deveres', 'Violação das proibições', 'Reincidência em falta punida com advertência'],
      prescricao: '180 dias',
    },
    {
      penalidade: 'SUSPENSÃO',
      artigoLegal: 'Art. 225',
      hipoteses: ['Até 90 dias', 'Reincidência em falta punida com repreensão', 'Violação das demais proibições que não levem à demissão', 'Recusa injustificada a inspeção médica: até 15 dias (§ 3º)'],
      prescricao: '2 anos',
    },
    {
      penalidade: 'DEMISSÃO',
      artigoLegal: 'Art. 228',
      hipoteses: ['Crime contra a administração pública', 'Abandono de cargo: ausência intencional por mais de 30 dias consecutivos', 'Inassiduidade habitual: 60 dias de falta, interpolados, em 12 meses', 'Improbidade administrativa, corrupção e acumulação ilegal de cargos'],
      prescricao: '5 anos',
    },
    {
      penalidade: 'CASSAÇÃO DE APOSENTADORIA OU DISPONIBILIDADE',
      artigoLegal: 'Art. 221, V',
      hipoteses: ['Pena própria de quem já está inativo ou em disponibilidade'],
      prescricao: '5 anos',
    },
    {
      penalidade: 'DESTITUIÇÃO DO CARGO EM COMISSÃO',
      artigoLegal: 'Art. 221, VI',
      hipoteses: ['Pode ser cumulada com a suspensão, se couber (art. 225, § 1º)'],
      prescricao: '5 anos',
    },
  ],
  pegadinhas: [
    'Confundir posse (30 dias da publicação do ato de provimento) com exercício (30 dias da posse).',
    'Afirmar que quem não toma posse é demitido (na verdade, o ato de nomeação torna-se sem efeito; só é exonerado quem tomou posse mas não entrou em exercício).',
    'Listar acesso e transferência como formas de provimento: a Súmula Vinculante 43 do STF veda investir o servidor, sem concurso, em cargo de outra carreira.',
    'Esquecer a repreensão: ela vem entre a advertência e a suspensão (art. 221). A suspensão pune a reincidência em falta punida com repreensão, e não com advertência (art. 225).',
    'Dizer que a suspensão pode ser superior a 90 dias na Lei do Maranhão (o limite é de 90 dias). Quem recusa sem motivo a inspeção médica recebe suspensão de até 15 dias (art. 225, § 3º).',
  ],
};
