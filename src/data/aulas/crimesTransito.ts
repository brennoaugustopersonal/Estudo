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
  leiReferencia: 'Código de Trânsito Brasileiro (Lei nº 9.503/1997, com as Leis 13.546/2017, 14.071/2020 e 14.599/2023)',
  crimesPrincipais: [
    {
      artigo: 'Art. 302',
      nome: 'Homicídio Culposo na Direção de Veículo Automotor',
      pena: 'Detenção de 2 a 4 anos, e suspensão/proibição de se obter permissão/habilitação.',
      modalidade: 'Culposo',
      causasAumento: [
        'Aumento de 1/3 à metade em qualquer destes casos (§ 1º):',
        'Não possuir Permissão para Dirigir ou Carteira de Habilitação',
        'Praticá-lo em faixa de pedestres ou na calçada',
        'Deixar de prestar socorro à vítima, quando possível fazê-lo sem risco pessoal',
        'No exercício de sua profissão/atividade, conduzindo veículo de transporte de passageiros',
      ],
      diferencaChave:
        'Se o condutor dirige sob a influência de álcool ou de outra substância psicoativa, a pena passa a ser de RECLUSÃO de 5 a 8 anos (§ 3º). O art. 312-B afasta, nesse caso, a regra do Código Penal que permite trocar a prisão por pena restritiva de direitos em crime culposo de qualquer pena. O crime não é hediondo.',
    },
    {
      artigo: 'Art. 303',
      nome: 'Lesão Corporal Culposa na Direção de Veículo',
      pena: 'Detenção de 6 meses a 2 anos, e suspensão ou proibição de se obter a permissão ou a habilitação.',
      modalidade: 'Culposo',
      causasAumento: [
        'As mesmas causas do art. 302, § 1º, com aumento de 1/3 à metade (§ 1º)',
        'Capacidade psicomotora alterada por álcool ou droga E lesão grave ou gravíssima: reclusão de 2 a 5 anos (§ 2º)',
      ],
      diferencaChave:
        'Regra geral: ação penal pública condicionada à representação (art. 88 da Lei 9.099/95). Passa a ser incondicionada, e exige inquérito, se o agente estiver sob influência de álcool ou droga, em racha ou mais de 50 km/h acima da velocidade máxima da via (art. 291, §§ 1º e 2º).',
    },
    {
      artigo: 'Art. 306',
      nome: 'Embriaguez ao Volante',
      pena: 'Detenção de 6 meses a 3 anos, multa e suspensão da habilitação.',
      modalidade: 'Doloso',
      causasAumento: [],
      diferencaChave:
        'Crime de perigo abstrato. Prova-se por: 1) concentração igual ou superior a 6 decigramas de álcool por litro de sangue ou a 0,3 miligrama por litro de ar alveolar (no visor do etilômetro, 0,34 mg/L, por causa da margem de erro); OU 2) sinais de alteração da capacidade psicomotora, na forma do Contran. Servem teste, exame clínico, perícia, vídeo e testemunha, com direito à contraprova.',
    },
    {
      artigo: 'Art. 308',
      nome: 'Participação em Racha / Exibição de Manobra Perigosa',
      pena: 'Detenção de 6 meses a 3 anos, multa e suspensão da habilitação.',
      modalidade: 'Doloso',
      causasAumento: [
        'Se resultar lesão corporal grave, sem dolo quanto a ela: reclusão de 3 a 6 anos (§ 1º)',
        'Se resultar morte, sem dolo quanto a ela: reclusão de 5 a 10 anos (§ 2º)',
      ],
      diferencaChave:
        'Exige via pública, falta de autorização da autoridade e situação de risco à incolumidade pública ou privada.',
    },
    {
      artigo: 'Art. 309',
      nome: 'Direção sem Habilitação Gerando Perigo de Dano',
      pena: 'Detenção de 6 meses a 1 ano, ou multa.',
      modalidade: 'Doloso',
      causasAumento: [],
      diferencaChave:
        'Mera falta de CNH é infração administrativa gravíssima (art. 162, I). Só vira CRIME (art. 309) se gerar PERIGO DE DANO demonstrado no caso. Vale também para quem dirige com o direito cassado (ex.: zigue-zague, excesso de velocidade ao lado de escola, quase atropelamento).',
    },
  ],
  distincaoAlcoolemia: [
    {
      esfera: 'ADMINISTRATIVA',
      artigo: 'Art. 165 e 165-A do CTB',
      conduta: 'Dirigir sob influência de álcool em qualquer concentração, respeitada a margem de tolerância do aparelho, OU recusar o teste.',
      consequencias: 'Infração gravíssima com multa de dez vezes (R$ 2.934,70), em dobro na reincidência em 12 meses, suspensão do direito de dirigir por 12 meses, recolhimento da CNH e retenção do veículo.',
    },
    {
      esfera: 'CRIMINAL',
      artigo: 'Art. 306 do CTB',
      conduta: 'Conduzir com capacidade psicomotora alterada (0,34 mg/L ou mais no visor do etilômetro, ou sinais de alteração).',
      consequencias: 'Prisão em flagrante, com fiança que o delegado pode arbitrar (pena máxima de até 4 anos). Pena de detenção de 6 meses a 3 anos, multa e suspensão da habilitação.',
    },
  ],
  armadilhasBanca: [
    'A banca pode afirmar que dirigir sem habilitação SEMPRE é crime. FALSO! Sem perigo de dano, é apenas infração administrativa do art. 162, I.',
    'Dizer que o crime do art. 306 exige que o condutor tenha provocado acidente. FALSO: é crime de perigo abstrato, punido pela mera condução com o teor mínimo legal.',
    'Tratar toda morte causada por motorista embriagado como homicídio doloso. A regra é o art. 302, § 3º, do CTB (culposo, reclusão de 5 a 8 anos); o dolo eventual do art. 121 do CP depende de prova de que o agente assumiu o risco de matar.',
    'Afirmar que a lesão corporal culposa de trânsito depende SEMPRE de representação da vítima. Com álcool ou droga, racha ou mais de 50 km/h acima do limite, a ação é pública INCONDICIONADA (art. 291, § 1º).',
    'Prender em flagrante o condutor que presta pronto e integral socorro à vítima. O art. 301 proíbe a prisão em flagrante e a exigência de fiança nesse caso.',
  ],
};
