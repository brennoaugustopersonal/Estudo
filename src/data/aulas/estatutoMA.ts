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
    penalidade: 'ADVERTÊNCIA' | 'SUSPENSÃO' | 'DEMISSÃO' | 'CASSAÇÃO DE APOSENTADORIA';
    prazoMaximo?: string;
    hipoteses: string[];
    prescricao: string;
  }[];
  pegadinhasCebraspeFsadu: string[];
}

export const AULA_ESTATUTO_MA: AulaLegislacao = {
  id: 'aula-estatuto-ma-6107',
  disciplinaId: 'estatuto-ma',
  titulo: 'Estatuto dos Servidores Públicos do Maranhão (Lei 6.107/1994)',
  subtitulo: 'Regime Jurídico Único dos Servidores Civis do Estado do Maranhão e Polícia Civil',
  leiReferencia: 'Lei Estadual nº 6.107, de 27 de julho de 1994',
  orgaoAplicavel: 'Polícia Civil do MA (subsidiário à Lei 8.508/06) e Administração Estadual',
  resumoConceitual:
    'A Lei nº 6.107/94 disciplina os direitos, deveres, proibições e responsabilidades dos servidores públicos civis do Estado do Maranhão. É cobrada com rigor literal tanto pela FSADU quanto pelo Cebraspe.',
  tabelaPrazosERegras: [
    {
      assunto: 'Posse no Cargo Público',
      prazoRegra: '30 dias contados da publicação do ato de provimento',
      artigoLegal: 'Art. 18 da Lei 6.107/94',
      detalheExaminador: 'Pode ser prorrogado por até 30 dias a requerimento do interessado.',
    },
    {
      assunto: 'Exercício no Cargo',
      prazoRegra: '30 dias contados da data da posse',
      artigoLegal: 'Art. 20 da Lei 6.107/94',
      detalheExaminador: 'Se o servidor não entrar em exercício no prazo legal, será EXONERADO.',
    },
    {
      assunto: 'Estágio Probatório e Estabilidade',
      prazoRegra: '3 anos (36 meses) de efetivo exercício',
      artigoLegal: 'Art. 28 da Lei c/c Art. 41 da CF/88',
      detalheExaminador: 'Critérios avaliados: assiduidade, disciplina, capacidade de iniciativa, produtividade e responsabilidade.',
    },
    {
      assunto: 'Suspensão Disciplinar',
      prazoRegra: 'Até 90 dias',
      artigoLegal: 'Art. 222 da Lei 6.107/94',
      detalheExaminador: 'Pode ser convertida em multa de 50% por dia de vencimento se houver conveniência para o serviço.',
    },
  ],
  formasProvimento: [
    {
      tipo: 'ORIGINÁRIO',
      nome: 'Nomeação',
      conceito: 'Única forma originária de provimento em cargo de carreira ou em comissão.',
      exemploPratico: 'Aprovação no concurso da PCMA para Oficial Investigador.',
    },
    {
      tipo: 'DERIVADO',
      nome: 'Reintegração',
      conceito: 'Retorno do servidor estável ao cargo anteriormente ocupado por decisão judicial ou administrativa que anula sua demissão.',
      exemploPratico: 'Investigador demitido ilegalmente tem ato anulado pelo TJMA com ressarcimento integral dos vencimentos.',
    },
    {
      tipo: 'DERIVADO',
      nome: 'Recondução',
      conceito: 'Retorno do servidor estável ao cargo de origem em decorrência de inabilitação em estágio probatório de outro cargo ou reintegração do anterior ocupante.',
      exemploPratico: 'Servidor estável do MA passa em novo concurso e é reprovado no probatório; retorna ao cargo anterior sem indenização.',
    },
    {
      tipo: 'DERIVADO',
      nome: 'Readaptação',
      conceito: 'Investidura do servidor em cargo de atribuições e responsabilidades compatíveis com a limitação que tenha sofrido em sua capacidade física ou mental.',
      exemploPratico: 'Policial lesionado em serviço é readaptado em funções cartorárias internas de apoio investigativo.',
    },
    {
      tipo: 'DERIVADO',
      nome: 'Reversão',
      conceito: 'Retorno à atividade de servidor aposentado quando insubsistentes os motivos da aposentadoria por invalidez.',
      exemploPratico: 'Junta médica oficial atesta recuperação plena da saúde de policial aposentado.',
    },
  ],
  regimeDisciplinar: [
    {
      penalidade: 'ADVERTÊNCIA',
      prazoMaximo: 'Imediata',
      hipoteses: ['Inobservância de dever funcional', 'Desobediência a ordens legais superiores que não tragam dano grave'],
      prescricao: 'Prescreve em 180 dias da data do conhecimento do fato.',
    },
    {
      penalidade: 'SUSPENSÃO',
      prazoMaximo: 'Até 90 dias',
      hipoteses: ['Reincidência em faltas punidas com advertência', 'Violação de proibições que não ensejem demissão', 'Recusa injustificada a exame médico oficial'],
      prescricao: 'Prescreve em 2 anos.',
    },
    {
      penalidade: 'DEMISSÃO',
      prazoMaximo: 'Definitiva com perda do cargo',
      hipoteses: ['Crime contra a administração pública', 'Abandono de cargo (ausência intencional por mais de 30 dias consecutivos)', 'Inassiduidade habitual (60 dias interpolados em 12 meses)', 'Improbidade administrativa e corrupção'],
      prescricao: 'Prescreve em 5 anos.',
    },
  ],
  pegadinhasCebraspeFsadu: [
    'Confundir Posse (30 dias da nomeação) com Exercício (30 dias da posse).',
    'Afirmar que quem não toma posse é demitido (na verdade, o ato de nomeação torna-se sem efeito; só é exonerado quem tomou posse mas não entrou em exercício).',
    'Esquecer que Transferência e Ascensão foram expurgadas do ordenamento pela Súmula Vinculante 43 do STF.',
    'Dizer que a suspensão pode ser superior a 90 dias na Lei do Maranhão (o limite rígido é 90 dias).',
  ],
};
