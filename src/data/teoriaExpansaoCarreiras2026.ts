import type { TopicoTeoriaItem } from './teoriaCompleta';

interface TopicoNovoInput {
  id: string;
  titulo: string;
  subtitulo: string;
  fundamentos: string[];
  resumo: string;
  aplicacao: string;
  erroComum: string;
  comparacaoCerta: string;
  comparacaoErrada: string;
  questoesIds: string[];
  questoesDisciplinaId: string;
  leiSecaDiplomaId?: string;
  leiSecaBusca?: string;
}

function topico(input: TopicoNovoInput): TopicoTeoriaItem {
  return {
    id: input.id,
    titulo: input.titulo,
    subtitulo: input.subtitulo,
    artigosOuFundamentos: input.fundamentos,
    resumoDoutrinario: input.resumo,
    secoesDoutrina: [
      {
        titulo: 'Núcleo obrigatório do edital',
        conteudo: input.resumo,
        pontosChave: input.fundamentos.slice(0, 3),
      },
      {
        titulo: 'Como a banca transforma o tema em erro',
        conteudo: `${input.aplicacao} O erro de prova normalmente não está no tema inteiro, mas em uma troca curta de sujeito, finalidade, prazo, proporção ou classificação. Por isso, a leitura deve ser comparativa: primeiro identifique a regra correta; depois procure o elemento que a assertiva substituiu. ${input.erroComum}`,
        pontosChave: [input.comparacaoCerta, input.erroComum],
      },
    ],
    exemploAplicado: {
      titulo: 'Aplicação rápida em item de prova',
      cenario: `Um item afirma que ${input.comparacaoErrada}`,
      analisePassoAPasso: [
        'Separe a afirmação em núcleo normativo e consequência prática.',
        `Compare o núcleo com a regra correta: ${input.comparacaoCerta}`,
        'Se houver troca de órgão, finalidade, prazo, proporção ou natureza, marque erro mesmo quando o restante parecer plausível.',
      ],
      conclusaoBanca: `Conclusão: a assertiva está errada porque ${input.erroComum}`,
    },
    pegadinhasComparadas: [
      {
        certo: input.comparacaoCerta,
        pegadinha: input.comparacaoErrada,
      },
    ],
    armadilhaBanca: input.erroComum,
    questoesRelacionadasIds: input.questoesIds,
    miniQuizFixacao: [
      {
        pergunta: `Qual é o núcleo correto de ${input.titulo}?`,
        opcoes: [input.comparacaoErrada, input.comparacaoCerta, 'O tema é irrelevante para o edital atual', 'A regra depende exclusivamente de entendimento doutrinário minoritário'],
        corretaIndex: 1,
        explicacao: input.resumo,
      },
      {
        pergunta: 'Qual erro a banca mais tende a explorar?',
        opcoes: ['Ausência total de cobrança do tema', input.erroComum, 'Impossibilidade de comparação literal', 'Ausência de fonte normativa no programa'],
        corretaIndex: 1,
        explicacao: input.aplicacao,
      },
    ],
    questoesDisciplinaId: input.questoesDisciplinaId,
    leiSecaDiplomaId: input.leiSecaDiplomaId,
    leiSecaBusca: input.leiSecaBusca,
  };
}

export const TEORIA_EXPANSAO_CARREIRAS_2026: Record<string, TopicoTeoriaItem[]> = {
  'direito-militar': [
    topico({
      id: 'lei-organica-nacional-14751',
      titulo: 'Lei Orgânica Nacional das PMs e CBMs — Lei nº 14.751/2023',
      subtitulo: 'Natureza militar estadual, princípios, diretrizes e integração ao SUSP',
      fundamentos: [
        'Art. 2º: instituições militares permanentes, exclusivas e típicas de Estado, forças auxiliares e reserva do Exército',
        'Art. 2º, § 1º: PMs integram o SUSP e atuam na preservação da ordem pública, polícia ostensiva e polícia judiciária militar',
        'Art. 3º: hierarquia, disciplina, direitos humanos, legalidade, impessoalidade, publicidade, moralidade, eficiência, efetividade, razoabilidade, proporcionalidade e participação comunitária',
      ],
      resumo:
        'A Lei nº 14.751/2023 uniformiza o núcleo orgânico das polícias militares e corpos de bombeiros militares estaduais. O ponto mais cobrado é a combinação entre natureza militar estadual — hierarquia e disciplina — e limites jurídicos da atuação: legalidade, direitos humanos, razoabilidade, proporcionalidade e transparência. A PM não é órgão federal, não é simples braço operacional do Exército e não deixa de integrar o SUSP.',
      aplicacao:
        'Na prova PMMA 2026, a lei aparece como conteúdo específico da P2 e deve ser lida junto com a Lei estadual nº 12.896/2026: a primeira dá o padrão nacional; a segunda organiza a estrutura estadual.',
      erroComum: 'A banca troca a natureza estadual por federal, remove direitos humanos/proporcionalidade ou afirma subordinação operacional direta ao Exército.',
      comparacaoCerta: 'PM é instituição militar estadual, força auxiliar e reserva do Exército, integrante do SUSP.',
      comparacaoErrada: 'a PM é órgão federal comandado operacionalmente pelo Exército e estranho ao SUSP.',
      questoesIds: ['pmma26-lei14751-natureza-mc', 'pmma26-lei14751-principios-ce'],
      questoesDisciplinaId: 'direito-militar',
      leiSecaDiplomaId: 'leis-carreiras-militar-guarda-2026',
      leiSecaBusca: 'Lei 14.751/2023',
    }),
    topico({
      id: 'organizacao-basica-pmma-12896',
      titulo: 'Lei nº 12.896/2026 — Organização Básica da PMMA',
      subtitulo: 'Subordinação estadual, competências e estrutura organizacional da corporação',
      fundamentos: [
        'PMMA: instituição militar permanente, exclusiva e típica de Estado, organizada com base em hierarquia e disciplina',
        'Órgão da administração direta estadual, subordinado hierarquicamente ao Governador e vinculado à Secretaria de Segurança Pública',
        'Estrutura com órgãos de direção, assessoramento, apoio e execução, incluindo CPA e UPM',
      ],
      resumo:
        'A Lei nº 12.896/2026 é a lei de organização básica da PMMA. O foco operacional é entender quem comanda, a qual secretaria a corporação se vincula e como a estrutura se divide. A PMMA não é entidade federal nem órgão do Judiciário: é órgão da administração direta estadual, subordinado ao Governador e vinculado à Secretaria de Segurança Pública. Sua estrutura ultrapassa batalhões de rua: há órgãos de direção, assessoramento, apoio e execução.',
      aplicacao:
        'A comparação com a Lei nº 14.751/2023 é essencial: a lei nacional fixa princípios e natureza geral; a lei estadual concretiza organização, subordinação e estrutura da PMMA.',
      erroComum: 'A banca federaliza a subordinação hierárquica ou reduz a estrutura organizacional a unidades operacionais de rua.',
      comparacaoCerta: 'PMMA subordina-se hierarquicamente ao Governador e vincula-se à Secretaria de Segurança Pública.',
      comparacaoErrada: 'a PMMA subordina-se hierarquicamente ao Ministério da Justiça ou ao Comando Militar do Norte.',
      questoesIds: ['pmma26-lob-subordinacao-mc', 'pmma26-lob-estrutura-ce'],
      questoesDisciplinaId: 'direito-militar',
      leiSecaDiplomaId: 'leis-carreiras-militar-guarda-2026',
      leiSecaBusca: 'Lei 12.896/2026 Maranhão',
    }),
  ],
  'execucao-penal': [
    topico({
      id: 'ppma-lei-11342-susp',
      titulo: 'Polícia Penal do Maranhão e SUSP',
      subtitulo: 'Lei nº 11.342/2020, Lei nº 13.675/2018 e integração federativa',
      fundamentos: [
        'Lei estadual nº 11.342/2020: institui a Polícia Penal do Maranhão',
        'Lei nº 13.675/2018: institui o Sistema Único de Segurança Pública',
        'Decreto nº 9.489/2018: regulamenta a Lei nº 13.675/2018',
      ],
      resumo:
        'Para o Inspetor de Polícia Penal, a lei institucional estadual não pode ser confundida com legislação penal comum. A Lei nº 11.342/2020 institui a Polícia Penal do Maranhão; a Lei nº 13.675/2018 cria o marco nacional de integração federativa da segurança pública. O estudo correto separa diploma institucional, sistema federativo e regras operacionais de execução penal.',
      aplicacao:
        'O edital SEAP/MA 2026 cobra os diplomas juntos porque a atividade do inspetor depende tanto da organização estadual quanto da cooperação federativa e das normas de execução.',
      erroComum: 'A banca trata o SUSP como sistema apenas federal, transforma a Polícia Penal em Polícia Civil ou atribui à lei estadual efeitos federais inexistentes.',
      comparacaoCerta: 'A Lei nº 11.342/2020 institui a Polícia Penal do Maranhão; a Lei nº 13.675/2018 institui o SUSP.',
      comparacaoErrada: 'a Lei nº 11.342/2020 criou a Polícia Civil do Maranhão ou substituiu a LEP federal.',
      questoesIds: ['seap26-ppma-lei-11342-mc', 'seap26-susp-13675-ce'],
      questoesDisciplinaId: 'legislacao-especial',
      leiSecaDiplomaId: 'lep-lei-7210',
      leiSecaBusca: 'Lei 11.342/2020 Maranhão',
    }),
    topico({
      id: 'resolucoes-cnpp-saude-monitoracao',
      titulo: 'Resoluções CNPCP e atenção a pessoas privadas de liberdade',
      subtitulo: 'Educação, saúde mental, assistência material, saúde prisional, mulheres e monitoração eletrônica',
      fundamentos: [
        'Resolução CNPCP nº 3/2009: diretrizes de educação no sistema prisional',
        'Resoluções CNPCP nº 1/2014 e nº 4/2014: atenção em saúde mental e assistência à saúde',
        'Resolução CNPCP nº 4/2017: padrões mínimos de assistência material; Resolução nº 31/2022: monitoração eletrônica',
      ],
      resumo:
        'O edital SEAP/MA 2026 não cobra apenas LEP: exige resoluções do Conselho Nacional de Política Criminal e Penitenciária e portarias sobre saúde e mulheres privadas de liberdade. O método correto é montar mapa por tema: educação, saúde mental, assistência à saúde, assistência material, monitoração e atenção às mulheres. Evite decorar números sem associar cada resolução ao objeto normativo correspondente.',
      aplicacao:
        'Em múltipla escolha, a banca tende a trocar número da resolução, ano ou objeto. Como o conteúdo é normativo e fragmentado, a prioridade é dominar a correspondência tema ↔ diploma antes de detalhes operacionais.',
      erroComum: 'A banca embaralha as resoluções CNPCP, troca monitoração por assistência material ou apaga a especificidade das normas sobre mulheres privadas de liberdade.',
      comparacaoCerta: 'Cada resolução/portaria deve ser associada ao seu tema: educação, saúde, assistência material, monitoração ou mulheres.',
      comparacaoErrada: 'todas as resoluções CNPCP tratam exclusivamente de progressão de regime.',
      questoesIds: ['seap26-mandela-isolamento-mc', 'seap26-bangkok-mulheres-ce'],
      questoesDisciplinaId: 'execucao-penal',
    }),
  ],
  'legislacao-penal-extravagante': [
    topico({
      id: 'pf-legislacao-especial-2025',
      titulo: 'Legislação Especial da PF 2025',
      subtitulo: 'Segurança privada, migração, drogas, tortura, ECA, armas, ambiente e identificação civil',
      fundamentos: [
        'Lei nº 14.967/2024: Estatuto da Segurança Privada e da Segurança das Instituições Financeiras',
        'Lei nº 13.445/2017: migração; Lei nº 11.343/2006: drogas; Lei nº 9.455/1997: tortura; Lei nº 8.069/1990: ECA',
        'Lei nº 10.826/2003: armas; Lei nº 9.605/1998: infrações ambientais; normas federais de identificação civil e Convenção sobre Crime Cibernético',
      ],
      resumo:
        'A Legislação Especial da PF não deve ser estudada como bloco indistinto. O edital PF 2025 combina competências federais clássicas — drogas, armas, migração, crimes interestaduais/internacionais — com novidades institucionais como segurança privada, identificação civil e crime cibernético. A primeira camada de estudo é saber o objeto de cada diploma; a segunda é isolar aspectos penais e processuais cobrados.',
      aplicacao:
        'Como a prova é Certo/Errado com penalidade, a estratégia é não chutar diplomas recentes ou pouco treinados. Monte quadro de correspondência lei ↔ objeto antes de avançar para artigos específicos.',
      erroComum: 'A banca troca ano, objeto ou competência do diploma, especialmente em leis novas e em normas de identificação civil.',
      comparacaoCerta: 'A Lei nº 14.967/2024 trata de segurança privada e segurança das instituições financeiras.',
      comparacaoErrada: 'a Lei nº 14.967/2024 é o Estatuto do Desarmamento ou a Lei de Migração.',
      questoesIds: ['pf25-pf-nuvem-modelos-mc', 'pf25-pf-etl-api-ce'],
      questoesDisciplinaId: 'legislacao-especial',
    }),
  ],
  'estatuto-guardas-13022': [
    topico({
      id: 'estatuto-gm-natureza-controle-transito',
      titulo: 'Estatuto das Guardas: natureza civil, controle e trânsito',
      subtitulo: 'Pontos centrais da Lei nº 13.022/2014 para GMI',
      fundamentos: [
        'Art. 2º: instituições de caráter civil, uniformizadas e armadas, com proteção municipal preventiva',
        'Art. 13: corregedoria como controle interno e ouvidoria independente como controle externo',
        'Art. 5º, VI: competências de trânsito conferidas nas vias e logradouros municipais ou mediante convênio',
      ],
      resumo:
        'O Estatuto Geral das Guardas deve ser dominado por blocos. Primeiro, natureza: guarda municipal é instituição civil, uniformizada e armada, não militar. Segundo, competência: proteção de bens, serviços, logradouros públicos municipais e instalações municipais. Terceiro, controle: corregedoria interna e ouvidoria externa independente. Quarto, trânsito: atuação conferida nos termos do CTB ou concorrente por convênio, nunca poder automático e ilimitado.',
      aplicacao:
        'Na FSADU, a literalidade pesa. O candidato deve reconhecer o termo exato — civil, preventiva, logradouros, corregedoria, ouvidoria, vias municipais — porque uma troca curta altera a resposta.',
      erroComum: 'A banca atribui natureza militar à guarda, restringe a competência a prédios ou concede poder de trânsito automático em qualquer via.',
      comparacaoCerta: 'Guarda municipal é instituição civil, uniformizada e armada, de proteção municipal preventiva.',
      comparacaoErrada: 'guarda municipal é instituição militar subordinada a regulamento disciplinar militar.',
      questoesIds: ['gmi19-gmi-natureza-civil-mc', 'gmi19-gmi-controle-ce', 'gmi19-gmi-transito-mc'],
      questoesDisciplinaId: 'especifica-gmi',
      leiSecaDiplomaId: 'estatuto-guardas-13022',
      leiSecaBusca: 'Lei 13.022/2014',
    }),
  ],
  'ctb-legislacao-transito': [
    topico({
      id: 'ctb-velocidade-prevalencia-pontuacao',
      titulo: 'CTB operacional: velocidades, prevalência e pontuação',
      subtitulo: 'Bloco de decisão rápida para Agente de Trânsito',
      fundamentos: [
        'Art. 61: vias urbanas sem sinalização — 80 trânsito rápido, 60 arterial, 40 coletora, 30 local',
        'Art. 89: ordens do agente prevalecem sobre normas e sinais; semáforo prevalece sobre demais sinais',
        'Art. 261: teto de pontuação escalonado em 20, 30 ou 40 conforme infrações gravíssimas em 12 meses',
      ],
      resumo:
        'O estudo operacional do CTB exige memorização com comparação. Velocidade depende da classificação da via; prevalência depende da hierarquia entre agente, semáforo e sinais; pontuação da suspensão depende da quantidade de gravíssimas no período. Não basta saber números isolados: a questão costuma trocar uma variável curta e transformar a alternativa em erro.',
      aplicacao:
        'Na prática da fiscalização, esses três blocos orientam abordagem, ordenação do tráfego e identificação de risco de suspensão. Na prova, aparecem em itens diretos e em situações-problema.',
      erroComum: 'A banca fixa limite urbano único, coloca placa acima do agente ou ignora o escalonamento 20/30/40 da suspensão.',
      comparacaoCerta: 'Ordem de prevalência: agente > semáforo > sinais > demais normas de trânsito.',
      comparacaoErrada: 'a placa de regulamentação prevalece sobre a ordem direta do agente de trânsito.',
      questoesIds: ['trn19-ctb-velocidades-mc', 'trn19-ctb-prevalencia-sinalizacao-ce', 'trn19-ctb-pontuacao-suspensao-mc'],
      questoesDisciplinaId: 'ctb-especifica',
      leiSecaDiplomaId: 'ctb-lei-9503',
      leiSecaBusca: 'CTB arts. 61, 89 e 261',
    }),
  ],
};
