import type { DiplomaLegal } from '../types/autonomy';

export const DIPLOMA_SUS_ENFERMAGEM: DiplomaLegal = {
  id: 'legislacao-sus-enfermagem',
  sigla: 'SUS / COFEN',
  titulo: 'Legislação do SUS, Lei do Exercício Profissional & Código de Ética de Enfermagem',
  numeroNorma: 'CF/88 Arts. 196–200 · Leis 8.080/90, 8.142/90, 7.498/86 · COFEN 564/2017',
  esfera: 'FEDERAL',
  ultimaAtualizacao: 'Atualizado com Lei nº 14.434/2022 (Piso Nacional da Enfermagem)',
  resumoEstrategico:
    'Compilado essencial para Técnico de Enfermagem da Prefeitura de Imperatriz (SEMUS-ITZ). Foque nos princípios doutrinários e organizativos da Lei 8.080/90, paridade de 50% dos usuários na Lei 8.142/90, competências privativas do Enfermeiro na Lei 7.498/86 e penalidades éticas da Resolução COFEN 564/2017.',
  concursosAlvo: ['tec-enfermagem-imperatriz'],
  artigos: [
    {
      id: 'sus-cf-art196',
      numero: 'Art. 196, CF/88',
      epigrafe: 'Direito Universal à Saúde',
      texto:
        'A saúde é direito de todos e dever do Estado, garantido mediante políticas sociais e econômicas que visem à redução do risco de doença e de outros agravos e ao acesso universal e igualitário às ações e serviços para sua promoção, proteção e recuperação.',
      grifos: [
        {
          trecho: 'direito de todos e dever do Estado',
          tipo: 'SUMULA',
          nota: 'Independe de contribuição prévia à Seguridade Social (diferente da Previdência Social).',
        },
        {
          trecho: 'acesso universal e igualitário',
          tipo: 'PEGADINHA',
          nota: 'Não restringe atendimento apenas a trabalhadores formais ou contribuintes.',
        },
      ],
      lacunas: ['direito de todos', 'dever do Estado', 'acesso universal e igualitário'],
      disciplinaId: 'enfermagem-sus',
      topicoRelacionado: 'Base Constitucional do SUS',
      incidencia: 'ALTISSIMA',
    },
    {
      id: 'sus-cf-art199',
      numero: 'Art. 199, CF/88',
      epigrafe: 'Participação Complementar da Iniciativa Privada',
      texto:
        'A assistência à saúde é livre à iniciativa privada. As instituições privadas poderão participar de forma complementar do sistema único de saúde, segundo diretrizes deste, mediante contrato de direito público ou convênio, tendo preferência as entidades filantrópicas e as sem fins lucrativos.',
      grifos: [
        {
          trecho: 'de forma complementar',
          tipo: 'EXCECAO',
          nota: 'A iniciativa privada NÃO substitui o Estado; atua complementarmente quando há insuficiência na rede pública.',
        },
        {
          trecho: 'entidades filantrópicas e as sem fins lucrativos',
          tipo: 'PEGADINHA',
          nota: 'Preferência constitucional expressa! É vedado destinar recursos públicos para auxílios ou subvenções a instituições privadas com fins lucrativos.',
        },
      ],
      lacunas: ['de forma complementar', 'entidades filantrópicas', 'sem fins lucrativos'],
      disciplinaId: 'enfermagem-sus',
      topicoRelacionado: 'Iniciativa Privada no SUS',
      incidencia: 'ALTISSIMA',
    },
    {
      id: 'sus-8080-art7',
      numero: 'Art. 7º, Lei nº 8.080/90',
      epigrafe: 'Princípios e Diretrizes do SUS',
      texto:
        'As ações e serviços públicos de saúde e os serviços privados contratados ou conveniados que integram o SUS obedecem aos princípios de universalidade de acesso, integralidade de assistência, igualdade da assistência à saúde sem preconceitos ou privilégios, descentralização político-administrativa com direção única em cada esfera de governo e participação da comunidade.',
      grifos: [
        {
          trecho: 'universalidade de acesso, integralidade de assistência',
          tipo: 'SUMULA',
          nota: 'Base dos princípios doutrinários (U-I-E: Universalidade, Integralidade e Equidade).',
        },
        {
          trecho: 'direção única em cada esfera de governo',
          tipo: 'PEGADINHA',
          nota: 'União = Ministério da Saúde | Estado = SES | Município = SEMUS (nunca direção colegiada única centralizada em Brasília!).',
        },
      ],
      lacunas: ['universalidade de acesso', 'integralidade de assistência', 'direção única'],
      disciplinaId: 'enfermagem-sus',
      topicoRelacionado: 'Princípios e Diretrizes do SUS',
      incidencia: 'ALTISSIMA',
    },
    {
      id: 'sus-8142-art1',
      numero: 'Art. 1º, Lei nº 8.142/90',
      epigrafe: 'Conferência e Conselho de Saúde',
      texto:
        'A Conferência de Saúde reunir-se-á a cada quatro anos com a representação dos vários segmentos sociais, para avaliar a situação de saúde e propor as diretrizes para a formulação da política de saúde. O Conselho de Saúde, em caráter permanente e deliberativo, órgão colegiado composto por representantes do governo, prestadores de serviço, profissionais de saúde e usuários, atua na formulação de estratégias e no controle da execução da política de saúde. A representação dos usuários será paritária em relação ao conjunto dos demais segmentos.',
      grifos: [
        {
          trecho: 'a cada quatro anos',
          tipo: 'PRAZO',
          nota: 'Periodicidade ordinária da Conferência de Saúde.',
        },
        {
          trecho: 'permanente e deliberativo',
          tipo: 'PEGADINHA',
          nota: 'O Conselho de Saúde NÃO é apenas consultivo! Suas decisões são homologadas pelo chefe do Executivo.',
        },
        {
          trecho: 'paritária em relação ao conjunto dos demais segmentos',
          tipo: 'EXCECAO',
          nota: 'Usuários = 50%. A divisão 25% trabalhadores | 25% governo e prestadores vem da Resolução CNS nº 453/2012.',
        },
      ],
      lacunas: ['quatro anos', 'permanente e deliberativo', 'paritária'],
      disciplinaId: 'enfermagem-sus',
      topicoRelacionado: 'Controle Social no SUS',
      incidencia: 'ALTISSIMA',
    },
    {
      id: 'enf-7498-art15',
      numero: 'Arts. 11, 12 e 15, Lei nº 7.498/86',
      epigrafe: 'Exercício Profissional e Supervisão Obrigatória',
      texto:
        'Cabe privativamente ao Enfermeiro a direção, chefia, consultoria, auditoria, consulta de enfermagem, prescrição da assistência de enfermagem e cuidados diretos a pacientes graves com risco de vida. O Técnico de Enfermagem exerce atividade de nível médio envolvendo orientação do trabalho auxiliar e participação no planejamento e execução assistencial. As atividades referidas para Técnico e Auxiliar somente podem ser desempenhadas sob orientação e supervisão de Enfermeiro.',
      grifos: [
        {
          trecho: 'consulta de enfermagem, prescrição da assistência',
          tipo: 'EXCECAO',
          nota: 'Atos PRIVATIVOS do Enfermeiro — não podem ser delegados ao Técnico de Enfermagem.',
        },
        {
          trecho: 'sob orientação e supervisão de Enfermeiro',
          tipo: 'PEGADINHA',
          nota: 'Art. 15: o Técnico JAMAIS pode atuar de modo autônomo em instituições públicas ou privadas sem supervisão de Enfermeiro.',
        },
      ],
      lacunas: ['consulta de enfermagem', 'orientação e supervisão de Enfermeiro'],
      disciplinaId: 'enfermagem-sus',
      topicoRelacionado: 'Lei do Exercício Profissional',
      incidencia: 'ALTISSIMA',
    },
    {
      id: 'enf-cofen-564-art108',
      numero: 'Art. 108, Res. COFEN nº 564/2017',
      epigrafe: 'Penalidades Ético-Disciplinares na Enfermagem',
      texto:
        'As penalidades a serem impostas pelo Sistema COFEN/Conselhos Regionais de Enfermagem são: advertência verbal; multa correspondente ao valor de 01 a 10 vezes o valor da anuidade; censura; suspensão do exercício profissional por até 90 dias; e cassação do direito ao exercício profissional por um período de até 30 anos, sendo esta última de competência exclusiva do Conselho Federal de Enfermagem.',
      grifos: [
        {
          trecho: 'até 90 dias',
          tipo: 'PRAZO',
          nota: 'Prazo máximo da penalidade de suspensão (aplicada pelo COREN).',
        },
        {
          trecho: 'competência exclusiva do Conselho Federal de Enfermagem',
          tipo: 'PEGADINHA',
          nota: 'COREN aplica advertência, multa, censura e suspensão. SOMENTE o COFEN aplica cassação (até 30 anos)!',
        },
      ],
      lacunas: ['até 90 dias', 'até 30 anos', 'Conselho Federal de Enfermagem'],
      disciplinaId: 'enfermagem-sus',
      topicoRelacionado: 'Código de Ética de Enfermagem',
      incidencia: 'ALTISSIMA',
    },
  ],
};
