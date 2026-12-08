export interface CrimeTransitoItem {
  artigo: string;
  nome: string;
  pena: string;
  modalidade: 'Culposo' | 'Doloso';
  causasAumento: string[];
  diferencaChave: string;
}

export interface AulaCrimesTransito {
  id: string;
  disciplinaId: string;
  titulo: string;
  subtitulo: string;
  leiReferencia: string;
  crimesPrincipais: CrimeTransitoItem[];
  distincaoAlcoolemia: {
    esfera: 'ADMINISTRATIVA' | 'CRIMINAL';
    artigo: string;
    conduta: string;
    consequencias: string;
  }[];
  armadilhasBanca: string[];
}

export const AULA_CRIMES_TRANSITO: AulaCrimesTransito = {
  id: 'aula-crimes-transito-ctb',
  disciplinaId: 'transito-ctb',
  titulo: 'Crimes de Trânsito em Espécie (Arts. 302 a 312 do CTB)',
  subtitulo: 'Tipicidade Penal, Distinção entre Crime e Infração Administrativa e Causas de Aumento',
  leiReferencia: 'Código de Trânsito Brasileiro (Lei nº 9.503/1997 e alterações das Leis 13.546/17 e 14.071/20)',
  crimesPrincipais: [
    {
      artigo: 'Art. 302',
      nome: 'Homicídio Culposo na Direção de Veículo Automotor',
      pena: 'Detenção de 2 a 4 anos, e suspensão/proibição de se obter permissão/habilitação.',
      modalidade: 'Culposo',
      causasAumento: [
        'Sem possuir Permissão para Dirigir ou CNH (aumento de 1/3 à metade)',
        'Praticá-lo em faixa de pedestres ou na calçada',
        'Deixar de prestar socorro quando possível fazê-lo sem risco pessoal',
        'No exercício de sua profissão/atividade, conduzindo veículo de transporte de passageiros',
      ],
      diferencaChave:
        'Se o condutor estiver com capacidade psicomotora alterada por álcool/droga, a pena passa a ser de RECLUSÃO de 5 a 8 anos (§ 3º), não cabendo substituição por pena restritiva de direitos se preenchidos os requisitos da hediondez conexa.',
    },
    {
      artigo: 'Art. 303',
      nome: 'Lesão Corporal Culposa na Direção de Veículo',
      pena: 'Detenção de 6 meses a 2 anos, e suspensão da habilitação.',
      modalidade: 'Culposo',
      causasAumento: [
        'Mesmas causas do art. 302 (sem CNH, faixa de pedestres, não prestar socorro, transporte coletivo)',
        'Se sob efeito de álcool e da lesão resultar natureza grave/gravíssima: reclusão de 2 a 5 anos (§ 2º)',
      ],
      diferencaChave:
        'Regra geral: ação penal pública condicionada à representação (art. 88 da Lei 9.099/95). Exceção: vira pública incondicionada se sob influência de álcool, participando de racha ou em velocidade superior a 50 km/h do limite permitido (art. 291, § 1º).',
    },
    {
      artigo: 'Art. 306',
      nome: 'Embriaguez ao Volante',
      pena: 'Detenção de 6 meses a 3 anos, multa e suspensão da habilitação.',
      modalidade: 'Doloso',
      causasAumento: [],
      diferencaChave:
        'Crime de perigo abstrato. Configura-se com: 1) Concentração igual ou superior a 6 decigramas de álcool por litro de sangue (ou 0,34 mg/L de ar alveolar no bafômetro); OU 2) Sinais clínicos notórios de alteração da capacidade psicomotora atestados por vídeos, testemunhas ou laudo pericial.',
    },
    {
      artigo: 'Art. 308',
      nome: 'Participação em Racha / Exibição de Manobra Perigosa',
      pena: 'Detenção de 6 meses a 3 anos, multa e suspensão da habilitação.',
      modalidade: 'Doloso',
      causasAumento: [
        'Se resultar lesão corporal grave: Reclusão de 3 a 6 anos',
        'Se resultar morte: Reclusão de 5 a 10 anos',
      ],
      diferencaChave:
        'Exige geração de situação de perigo a incolumidade pública ou privada (perigo concreto no tipo fundamental caput).',
    },
    {
      artigo: 'Art. 309',
      nome: 'Direção sem Habilitação Gerando Perigo de Dano',
      pena: 'Detenção de 6 meses a 1 ano, ou multa.',
      modalidade: 'Doloso',
      causasAumento: [],
      diferencaChave:
        'Mera falta de CNH é infração administrativa gravíssima (art. 162, I). Só se torna CRIME (art. 309) se houver PERIGO CONCRETO de dano demonstrado (ex.: zigue-zague, excesso de velocidade ao lado de escola, quase atropelamento).',
    },
  ],
  distincaoAlcoolemia: [
    {
      esfera: 'ADMINISTRATIVA',
      artigo: 'Art. 165 e 165-A do CTB',
      conduta: 'Dirigir sob efeito de qualquer teor alcoólico OU Recusar o teste do etilômetro.',
      consequencias: 'Infração Gravíssima (fator 10x = R$ 2.934,70), suspensão da CNH por 12 meses e retenção do veículo.',
    },
    {
      esfera: 'CRIMINAL',
      artigo: 'Art. 306 do CTB',
      conduta: 'Conduzir com capacidade psicomotora alterada (>= 0,34 mg/L ar alveolar ou sinais notórios).',
      consequencias: 'Prisão em Flagrante Delito, fiança delegada ou custódia, detenção de 6 meses a 3 anos.',
    },
  ],
  armadilhasBanca: [
    'A banca afirma que dirigir sem habilitação SEMPRE é crime. FALSO! Sem perigo concreto de dano, é apenas infração administrativa do art. 162, I.',
    'Dizer que o crime do art. 306 exige que o condutor tenha provocado acidente. FALSO: é crime de perigo abstrato, punido pela mera condução com o teor mínimo legal.',
    'Confundir o homicídio culposo qualificado por embriaguez (art. 302, § 3º) com homicídio doloso por dolo eventual (art. 121 CP). Se a banca trouxer "sob a ótica do CTB", aplica-se a figura qualificada de 5 a 8 anos.',
    'Afirmar que a lesão corporal culposa de trânsito depende SEMPRE de representação da vítima. Se o condutor estiver embriagado, a ação vira pública INCONDICIONADA (art. 291, § 1º).',
  ],
};
