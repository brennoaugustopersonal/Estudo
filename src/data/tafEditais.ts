import type { ExercicioTAF, TabelaTAFCarreira } from '../types/autonomy';
import { REFERENCIAS_IMPERATRIZ } from './editaisImperatriz';
import { REFERENCIAS_POLICIAIS } from './editaisPoliciais';
import { EDITAIS_REFERENCIA } from './editaisReferencia';

/**
 * Índices do teste físico copiados do edital de cada carreira (o mesmo documento de EDITAIS_REFERENCIA,
 * salvo quando a linha informa outra fonte). Tempos em segundos, distâncias em metros, saltos em centímetros.
 */
type TipoTeste = keyof typeof TESTES;

interface Extra {
  /** Nota máxima do edital (homens, mulheres). Sem ela, a tela mostra uma meta com folga calculada pelo app. */
  max?: [number | null, number | null];
  obs?: string;
  nome?: string;
}

/** null = o edital não aplica o teste àquele sexo. */
type Teste = [tipo: TipoTeste, homens: number | null, mulheres: number | null, extra?: Extra];

interface TafDoEdital {
  testes: Teste[];
  regra?: string;
  /** Provas do edital sem índice numérico. */
  outros?: string;
}

type Modelo = Pick<ExercicioTAF, 'nome' | 'unidade' | 'unidadeLabel' | 'menorMelhor'> & { id: string; obs: string };

const reps = (id: string, nome: string, obs: string): Modelo => ({ id, nome, obs, unidade: 'REPETICOES', unidadeLabel: 'repetições', menorMelhor: false });
const tempo = (id: string, nome: string, obs: string): Modelo => ({ id, nome, obs, unidade: 'SEGUNDOS', unidadeLabel: 'segundos', menorMelhor: true });
const centimetros = (id: string, nome: string, obs: string): Modelo => ({ id, nome, obs, unidade: 'CENTIMETROS', unidadeLabel: 'cm', menorMelhor: false });

const OBS_BARRA_F = 'Mulheres: tempo com o queixo acima da barra.';
const OBS_CORRIDA = 'Distância fixa: vale o tempo.';

const TESTES = {
  barra: { ...reps('barra', 'Barra fixa (M: flexões / F: sustentação)', `Homens: flexões completas, com extensão total dos cotovelos. ${OBS_BARRA_F}`), unidadeLabel: 'reps (M) / seg (F)' },
  barraDinamica: reps('barra', 'Barra fixa — flexão dinâmica', 'Flexões completas, com extensão total dos cotovelos e queixo acima da barra.'),
  flexao: reps('flexao', 'Flexão de braços no solo', 'Homens em 4 apoios e mulheres em 6 apoios (joelhos no solo), salvo regra diferente do edital.'),
  abdominal: reps('abdominal', 'Abdominal em 1 minuto', 'Repetições completas em 60 segundos.'),
  meioSugado: reps('meio-sugado', 'Meio sugado em 1 minuto', 'Agachar, estender as pernas para trás, voltar e ficar de pé.'),
  halteres: reps('halteres', 'Desenvolvimento com halteres', 'Elevação dos halteres acima da cabeça, com extensão completa dos braços.'),
  corrida12: { id: 'corrida', nome: 'Corrida de 12 minutos', unidade: 'METROS', unidadeLabel: 'metros', menorMelhor: false, obs: 'Vale a distância percorrida em 12 minutos.' },
  corrida50: tempo('corrida-50', 'Corrida de 50 metros', OBS_CORRIDA),
  corrida100: tempo('corrida-100', 'Corrida de 100 metros', OBS_CORRIDA),
  corrida300: tempo('corrida-300', 'Corrida de 300 metros', OBS_CORRIDA),
  corrida1600: tempo('corrida-1600', 'Corrida de 1.600 metros', OBS_CORRIDA),
  corrida1800: tempo('corrida-1800', 'Corrida de 1.800 metros', OBS_CORRIDA),
  corrida2000: tempo('corrida-2000', 'Corrida de 2.000 metros', OBS_CORRIDA),
  corrida2400: tempo('corrida-2400', 'Corrida de 2.400 metros', OBS_CORRIDA),
  corrida3200: tempo('corrida', 'Corrida de 3.200 metros', OBS_CORRIDA),
  natacao25: tempo('natacao-25', 'Natação de 25 metros', 'Tempo máximo para completar a distância.'),
  natacao50: tempo('natacao', 'Natação de 50 metros', 'Tempo máximo para completar a distância.'),
  natacao100: tempo('natacao-100', 'Natação de 100 metros', 'Tempo máximo para completar a distância.'),
  natacao200: tempo('natacao-200', 'Natação aplicada de 200 metros', 'Tempo máximo para completar a distância.'),
  agilidade: tempo('shuttle', 'Teste de agilidade (shuttle run)', 'Ida e volta com transporte dos blocos. Vale o tempo.'),
  saltoHorizontal: centimetros('impulsao', 'Salto horizontal, sem corrida', 'Impulsão com os dois pés, medida até o ponto de contato mais próximo da linha.'),
  saltoDistancia: centimetros('salto-distancia', 'Salto em distância, com corrida', 'Salto com corrida de aproximação, na caixa de areia.'),
  saltoAltura: centimetros('salto-altura', 'Salto em altura', 'Passar o sarrafo sem derrubá-lo.'),
  flexibilidade: centimetros('flexibilidade', 'Sentar e alcançar (banco de Wells)', 'Vale a maior distância alcançada.'),
  escalada: tempo('escalada', 'Escalada vertical de 12 metros', 'Tempo máximo para completar.'),
  carga: tempo('carga', 'Deslocamento de 50 metros com carga de 20 kg', 'Tempo máximo para completar.'),
  travessia: tempo('travessia', 'Travessia em altura', 'Tempo máximo para completar.'),
  pista: tempo('pista', 'Pista de aptidão física policial-militar', 'Tempo máximo para completar.'),
  resgate: tempo('resgate', 'Simulação de resgate', 'Tempo máximo para completar.'),
  meioLiquido: tempo('meio-liquido', 'Deslocamento em meio líquido', 'Tempo máximo para completar.'),
} satisfies Record<string, Modelo>;

const min = (minutos: number, segundos = 0) => minutos * 60 + segundos;

const AM_BM: TafDoEdital = {
  testes: [
    ['barraDinamica', 5, null], ['flexao', null, 15], ['abdominal', 35, 30, { nome: 'Abdominal supra em 1 minuto' }],
    ['corrida12', 2400, 2000],
  ],
  outros: 'natação de 25 m em estilo livre',
};
const TO_BM: TafDoEdital = {
  testes: [['barra', 6, 13], ['natacao50', 50, 60], ['abdominal', 38, 34], ['flexao', 34, 34, { nome: 'Flexão de braços no solo em 1 minuto' }], ['corrida12', 2400, 2100]],
};
const AL_PM: TafDoEdital = {
  testes: [
    ['abdominal', 40, 30, { nome: 'Abdominal supra em 1 minuto' }], ['barra', 4, 10], ['agilidade', 11, 13],
    ['corrida2000', min(11), null], ['corrida1800', null, min(13)], ['natacao50', 65, 65],
  ],
};
const AL_BM: TafDoEdital = {
  testes: [['barra', 6, 12], ['flexao', 26, 32], ['abdominal', 42, 36, { nome: 'Abdominal supra em 1 minuto' }], ['corrida1600', min(8), min(9)], ['natacao50', 51, 57]],
};
const PE: TafDoEdital = {
  testes: [
    ['barra', 5, 25], ['saltoDistancia', 360, 280], ['natacao50', 60, 70],
    ['abdominal', 40, 36, { nome: 'Abdominal remador em 1 minuto' }], ['corrida2400', min(11, 30), min(13, 30)],
  ],
};
const DF_BM: TafDoEdital = {
  testes: [
    ['barraDinamica', 6, 1, { max: [10, 5] }], ['corrida2400', min(12), min(13, 5), { max: [min(9, 17), min(10, 41)] }],
    ['natacao100', min(2, 7), min(2, 27), { max: [82, 93] }],
  ],
  regra: 'O edital exige nota média de 1,33: quem fica no mínimo dos três testes alcança exatamente essa nota.',
};
const GO_BM: TafDoEdital = {
  testes: [
    ['barra', 3, 15, { max: [10, 36] }], ['flexao', 22, 22, { max: [31, 31] }], ['corrida12', 2400, 2100, { max: [3001, 2601] }],
    ['natacao50', 60, 65, { max: [30, 35] }], ['travessia', 60, 60, { max: [20, 20] }],
  ],
  regra: 'Os mínimos só evitam a nota zero. Para passar, a soma dos cinco testes precisa chegar a 22 pontos.',
};
const MS_PM: TafDoEdital = {
  testes: [['barraDinamica', 5, null], ['flexao', null, 12], ['abdominal', 32, 28, { nome: 'Abdominal curl-up em 1 minuto' }], ['corrida12', 2400, 2000]],
};
const ES_BM: TafDoEdital = {
  testes: [
    ['barra', 7, 21], ['abdominal', 40, 30, { nome: 'Abdominal remador em 1 minuto' }], ['flexao', 28, 24],
    ['corrida2400', min(12, 40), min(15, 45)], ['natacao200', min(5), min(5)],
  ],
};
const MG_PM: TafDoEdital = {
  testes: [
    ['abdominal', 15, 15, { nome: 'Abdominal remador em 30 segundos', max: [30, 30], obs: 'Repetições completas em 30 segundos.' }],
    ['barra', 2, 6, { max: [10, 38] }], ['corrida2400', min(13), min(15), { max: [min(9), min(11)] }],
    ['pista', 165, 165],
  ],
  regra: 'O edital exige ao menos 60% dos pontos em cada teste, que é o índice mostrado aqui.',
};
const MG_BM: TafDoEdital = {
  testes: [
    ['corrida2400', min(12, 45), min(16, 26), { max: [min(8, 44), min(10, 45)] }], ['abdominal', 40, 32, { max: [67, 65] }],
    ['barra', 3, 1, { max: [15, 28] }], ['agilidade', 10.84, 12.22, { max: [8.88, 9.9] }], ['natacao50', 58, 70, { max: [29, 32] }],
  ],
  regra: 'O mínimo vale 12 dos 20 pontos de cada teste.',
};
const RJ_PM: TafDoEdital = { testes: [['barra', 3, 8], ['abdominal', 36, 26], ['corrida2400', min(12), min(14)]] };
const RS_PM: TafDoEdital = { testes: [['barra', 5, 20], ['abdominal', 40, 32], ['corrida12', 2500, 2100]] };
const PR: Teste[] = [
  ['barra', 6, 15], ['abdominal', 31, 26, { nome: 'Abdominal remador em 1 minuto' }], ['corrida300', 56, 64],
  ['corrida2400', min(11, 58), min(14, 7)],
];
const SC_BM: TafDoEdital = {
  testes: [
    ['barra', 3, 10], ['meioSugado', 16, 12], ['abdominal', 32, 26, { nome: 'Abdominal remador em 1 minuto' }],
    ['corrida50', 8, 9], ['corrida12', 2400, 2000], ['natacao50', 70, 80],
  ],
};
const MA_SD: Teste[] = [['barra', 4, 15], ['meioSugado', 25, 20], ['abdominal', 35, 25], ['corrida12', 2200, 1900]];
const EB: TafDoEdital = {
  testes: [
    ['corrida12', 2450, 2100], ['barraDinamica', 3, 1], ['flexao', 21, 12],
    ['abdominal', 30, 27, { nome: 'Abdominal supra (até 3 minutos)', obs: 'Repetições completas, sem parada, em até 3 minutos.' }],
  ],
};

const SEAP_MA: TafDoEdital = {
  testes: [['barra', 6, 20], ['abdominal', 30, 25, { nome: 'Abdominal remador em 1 minuto' }], ['corrida12', 2200, 1800]],
  regra: 'O teste é eliminatório. Na barra e no abdominal há segunda tentativa, depois de ao menos dez minutos. A corrida tem tentativa única.',
};

/** PMTO 2025 (FGV): o Anexo V é igual nos editais de Oficial e de Soldado. */
const TO_PM: TafDoEdital = {
  testes: [
    ['flexibilidade', 30, 33], ['flexao', 32, 35], ['natacao50', 60, 65], ['barraDinamica', 5, 2],
    ['abdominal', 34, 32, { nome: 'Abdominal supra em 1 minuto' }], ['corrida12', 2350, 2050],
  ],
  regra: 'Índices para quem tem até 25 anos. A partir de 26 anos, o edital exige um pouco menos: na corrida, por exemplo, 2.300 m (homens) e 2.000 m (mulheres).',
};

export const TAF_DOS_EDITAIS: Record<string, TafDoEdital> = {
  // Prefeitura de Imperatriz: Guarda (2018) e Agente de Trânsito (2019)
  'gmi-imperatriz': {
    testes: [
      ['flexao', 5, 3, { obs: 'Execução contínua. Neste edital, as mulheres apoiam os joelhos em banco de 30 cm.' }],
      ['agilidade', 11, 13, { obs: 'Precisa ficar abaixo do tempo indicado. Há uma segunda tentativa, depois de pelo menos 2 minutos.' }],
      ['abdominal', 15, 10, { nome: 'Abdominal remador em 1 minuto' }], ['corrida12', 2400, 2000],
    ],
    regra: 'O resultado é apto ou inapto, sem nota. É preciso atestado médico emitido até 30 dias antes.',
  },
  'transito-imperatriz': {
    testes: [
      ['barraDinamica', 6, null],
      ['flexao', null, 10, { nome: 'Flexão de braços no solo em 1 minuto', obs: 'Neste edital, só para mulheres, com os joelhos em banco de 36 cm.' }],
      ['abdominal', 25, 15, { nome: 'Abdominal remador em 1 minuto' }], ['corrida12', 2400, 2000],
    ],
    regra: 'Tentativa única em cada teste. O resultado é apto ou inapto, sem nota.',
  },
  // Norte
  'pmac-soldado': { testes: [['barra', 6, 10], ['flexao', 20, 12], ['abdominal', 30, 26], ['corrida12', 2400, 1800], ['natacao50', 60, 75]] },
  'cbmam-soldado': AM_BM,
  'cfo-cbmam': AM_BM,
  'pmpa-soldado': { testes: [['barra', 2, 12], ['abdominal', 30, 27], ['flexao', 23, 23], ['corrida12', 2000, 1600]] },
  'cbmpa-soldado': { testes: [['abdominal', 32, 26, { nome: 'Abdominal a 45º em 1 minuto' }], ['flexao', 23, 17], ['corrida12', 2200, 1800], ['natacao50', 60, 65]] },
  'pmro-soldado': { testes: [['barraDinamica', 5, null], ['flexao', null, 18], ['abdominal', 36, 20], ['corrida12', 2400, 1800]] },
  'cfo-pmro': { testes: [['barra', 3, 10], ['abdominal', 36, 26, { nome: 'Abdominal curl-up em 1 minuto' }], ['corrida12', 2200, 1800]] },
  'cbmrr-soldado': {
    testes: [
      ['barraDinamica', 6, 3, { max: [10, 5], obs: 'Abaixo de 3 (homens) ou 1 (mulheres) elimina.' }],
      ['saltoHorizontal', 200, 165, { max: [220, 185], obs: 'Abaixo de 1,80 m (homens) ou 1,45 m (mulheres) elimina.' }],
      ['corrida12', 2500, 2200, { max: [2700, 2400], obs: 'Abaixo de 2.300 m (homens) ou 2.000 m (mulheres) elimina.' }],
      ['flexao', 34, 17, { max: [42, 21], obs: 'Abaixo de 25 (homens) ou 13 (mulheres) elimina.' }],
      ['abdominal', 40, 35, { nome: 'Abdominal supra em 1 minuto', max: [50, 44], obs: 'Abaixo de 30 (homens) ou 26 (mulheres) elimina.' }],
      ['natacao50', 39.99, 46.99, { max: [33.99, 39.99], obs: 'Acima de 46,99 s (homens) ou 54,99 s (mulheres) elimina.' }],
    ],
    regra: 'O edital exige 18 pontos na soma dos seis testes, sem zero em nenhum. A meta mostrada é a de 3 pontos por teste, que chega a esse total.',
  },
  'cfo-pmto': TO_PM,
  'pmto-soldado': TO_PM,
  'cbmto-soldado': TO_BM,
  'cfo-cbmto': TO_BM,

  // Nordeste
  'pmal-soldado': AL_PM,
  'cfo-pmal': AL_PM,
  'cbmal-soldado': AL_BM,
  'cfo-cbmal': AL_BM,
  'cfo-pmba': { testes: [['barra', 3, 10], ['corrida50', 8, 9.2], ['corrida2400', min(13), min(15)], ['natacao25', 40, 50]] },
  'cfo-cbmba': {
    testes: [
      ['flexao', 24, 14], ['abdominal', 32, 26, { nome: 'Abdominal remador em 1 minuto' }], ['corrida50', 8, 9],
      ['corrida2400', min(12), min(14), { obs: 'O edital se contradiz: traz 12:00 e 14:00 em algarismos, mas "treze" e "quinze" por extenso. Treine pelo mais exigente.' }],
      ['natacao100', min(2, 30), min(3)],
    ],
  },
  'pmce-soldado': { testes: [['corrida12', 2400, 2000], ['barra', 6, 10], ['abdominal', 42, 38, { nome: 'Abdominal supra em 1 minuto' }], ['corrida50', 9, 10]] },
  'cbmce-soldado': {
    testes: [
      ['natacao100', min(1, 50), min(2)], ['corrida50', 10, 12], ['barra', 7, 16], ['corrida2400', min(12), min(14, 30)],
      ['abdominal', 42, 34], ['flexao', 34, 32],
    ],
    regra: 'O edital aprova quem cumpre seis dos sete testes, e a natação é obrigatória.',
    outros: 'apneia de 25 m',
  },
  'cfo-pmce': {
    testes: [
      ['abdominal', 31, 25, { nome: 'Abdominal remador em 1 minuto', max: [36, 30], obs: 'Abaixo de 27 (homens) ou 21 (mulheres) a nota é zero e elimina.' }],
      ['barraDinamica', 5, null, { max: [10, null], obs: 'Nenhuma flexão completa zera a prova e elimina.' }],
      ['flexao', null, 20, { max: [null, 25], obs: 'Seis apoios. Abaixo de 16 a nota é zero e elimina.' }],
      ['corrida12', 1700, 1300, { max: [2200, 1800], obs: 'Abaixo de 1.300 m (homens) ou 900 m (mulheres) a nota é zero e elimina.' }],
    ],
    regra: 'O edital exige média de 50 pontos nas três provas. A meta mostrada é a que vale 50 pontos em cada uma.',
  },
  'pmma-soldado': { testes: MA_SD },
  'cbmma-soldado': { testes: MA_SD, outros: 'natação de 50 m, sem tempo fixado' },
  'cfo-pmma': {
    testes: [
      ['natacao50', min(2, 10), min(2, 20), { obs: 'De 24 a 28 anos: 2min20s e 2min30s. De 29 a 35 anos: 2min30s e 2min40s.' }],
      ['barraDinamica', 6, null, { obs: 'De 24 a 28 anos: 4. De 29 a 35 anos: 2.' }],
      ['flexao', null, 25, { obs: 'De 24 a 28 anos: 20. De 29 a 35 anos: 15.' }],
      ['meioSugado', 25, 20, { obs: 'De 24 a 28 anos: 23 e 18. De 29 a 35 anos: 21 e 16.' }],
      ['abdominal', 40, 25, { nome: 'Abdominal remador em 1 minuto', obs: 'De 24 a 28 anos: 35 e 20. De 29 a 35 anos: 30 e 15.' }],
      ['corrida12', 2500, 2100, { obs: 'A distância é a mesma para todos. De 24 a 28 anos o tempo sobe para 14 minutos e, de 29 a 35, para 16.' }],
    ],
    regra: 'Índices da faixa até 23 anos. Em cada teste está o índice das outras faixas (homens e mulheres).',
  },
  'cfo-cbmma': {
    testes: [
      ['natacao50', 60, 65, { max: [35, 40] }], ['flexao', 17, 15, { max: [22, 20] }], ['barra', 7, 28, { max: [12, 38] }],
      ['abdominal', 28, 26, { nome: 'Abdominal poolock', max: [38, 36], obs: 'Execução no padrão poolock, descrito no anexo do edital.' }],
      ['corrida50', 8.4, 9.2, { max: [6.4, 7.2] }], ['corrida2400', min(12, 45), min(13, 15), { max: [min(11, 30), min(12)] }],
    ],
    regra: 'O edital exige 50% dos pontos no total e ao menos 20 pontos por teste. A meta é a de 50 pontos na faixa até 23 anos; quem tem de 24 a 35 anos pontua mais com a mesma marca.',
  },
  'pmpb-soldado': {
    testes: [['barra', 7, 15], ['corrida100', 15, 17], ['corrida2400', min(12), min(14)], ['abdominal', 35, 30, { nome: 'Abdominal remador em 1 minuto' }], ['saltoAltura', 120, 100]],
  },
  'cbmpb-soldado': { testes: [['barra', 7, 15], ['corrida100', 15, 17], ['corrida2400', min(12), min(14)], ['abdominal', 35, 30], ['natacao50', 60, 70]] },
  'cfo-pmpb': {
    testes: [['barra', 5, 10], ['corrida100', 15, 19], ['corrida2400', min(12), min(14)], ['abdominal', 35, 30, { nome: 'Abdominal remador em 1 minuto' }], ['saltoDistancia', 370, 290]],
  },
  'cfo-cbmpb': {
    testes: [['barra', 7, 15], ['corrida50', 9, 10], ['corrida1600', min(7, 40), min(9)], ['abdominal', 40, 35, { nome: 'Abdominal remador em 1 minuto' }], ['natacao100', min(2, 10), min(2, 20)]],
  },
  'pmpe-soldado': PE,
  'cfo-pmpe': PE,
  'pmpi-soldado': {
    testes: [['abdominal', 35, 30], ['barraDinamica', 3, null], ['flexao', null, 19, { nome: 'Flexão de braços em 6 apoios, 1 minuto' }], ['corrida12', 2400, 2000], ['natacao50', 60, 70]],
  },
  'cbmpi-soldado': { testes: [['flexao', 30, 25], ['abdominal', 30, 25, { nome: 'Abdominal remador em 1 minuto' }], ['corrida12', 2400, 1800]] },
  'cfo-pmpi': {
    testes: [
      ['barraDinamica', 3, null], ['flexao', null, 30, { nome: 'Flexão de braços em 6 apoios, 1 minuto' }],
      ['abdominal', 30, 25, { nome: 'Abdominal remador em 1 minuto' }], ['corrida12', 2400, 1800],
    ],
  },
  'pmrn-soldado': {
    testes: [['barra', 5, 10], ['agilidade', 11.7, 12.5], ['abdominal', 36, 26, { nome: 'Abdominal remador em 1 minuto' }], ['saltoHorizontal', 180, 150], ['corrida12', 2400, 2000]],
  },
  'cbmrn-soldado': { testes: [['saltoHorizontal', 200, 160], ['corrida12', 2500, 2000], ['barra', 4, 13], ['natacao100', 120, 140]] },
  'pmse-soldado': {
    testes: [['barra', 5, 25], ['abdominal', 40, 30, { nome: 'Abdominal curl-up em 1 minuto' }], ['flexao', 30, 25], ['corrida12', 2200, 1800]],
    outros: 'natação de 50 m (homens) e 25 m (mulheres), sem tempo fixado',
  },

  // Centro-Oeste
  'pmdf-soldado': { testes: [['barra', 8, 20], ['abdominal', 41, 35, { nome: 'Abdominal remador em 1 minuto' }], ['corrida12', 2600, 2100], ['natacao50', 60, 70]] },
  'cfo-pmdf': { testes: [['barra', 6, 15], ['abdominal', 35, 28], ['natacao50', 60, 70], ['corrida12', 2400, 2200]] },
  'cbmdf-soldado': DF_BM,
  'cfo-cbmdf': DF_BM,
  'pmgo-soldado': {
    testes: [
      ['barra', 7, 45, { max: [12, 70] }], ['flexao', 30, 30, { max: [40, 40] }],
      ['abdominal', 50, 44, { nome: 'Abdominal curl-up em 1 minuto', max: [60, 54] }], ['corrida12', 2500, 2100, { max: [3000, 2600] }],
    ],
    regra: 'O edital exige média de 5 pontos e nenhum zero. A meta mostrada é a que vale 5 pontos em cada teste.',
    outros: 'natação de 25 m, sem tempo fixado',
  },
  'cbmgo-soldado': GO_BM,
  'cfo-cbmgo': GO_BM,
  'pmms-soldado': MS_PM,
  'cfo-pmms': MS_PM,
  'cbmms-soldado': {
    testes: [
      ['barra', 5, 15], ['abdominal', 45, 35, { nome: 'Abdominal remador em 1 minuto' }], ['corrida2400', min(12), min(15)], ['natacao50', 80, 100],
      ['flexao', 24, 14, { obs: 'Quatro apoios para homens e mulheres.' }], ['escalada', min(5), min(5)], ['carga', 50, 60],
    ],
  },
  'cfo-cbmmt': {
    testes: [
      ['corrida12', 2600, 2200, { max: [2800, 2400] }], ['barra', 6, 13, { max: [8, 15] }], ['meioSugado', 14, 11, { nome: 'Meio sugado', max: [16, 13] }],
      ['abdominal', 43, 33, { nome: 'Abdominal remador em 1 minuto', max: [47, 37] }], ['natacao100', min(2), min(2, 20), { max: [100, 120] }],
    ],
    regra: 'O edital exige 15 pontos na soma dos cinco testes, com ao menos 1 em cada. A meta mostrada é a de 3 pontos por teste.',
    outros: 'salto da plataforma',
  },

  // Sudeste
  'pmes-soldado': {
    testes: [['barraDinamica', 4, 1], ['abdominal', 35, 30, { nome: 'Abdominal remador em 1 minuto' }], ['agilidade', 10.5, 11.5], ['corrida2400', min(12), min(15, 54)]],
  },
  'cbmes-soldado': ES_BM,
  'cfo-cbmes': ES_BM,
  'pmmg-soldado': MG_PM,
  'cfo-pmmg': MG_PM,
  'cbmmg-soldado': MG_BM,
  'cfo-cbmmg': MG_BM,
  'pmrj-soldado': RJ_PM,
  'cfo-pmrj': RJ_PM,
  'cbmrj-soldado': {
    testes: [['corrida2400', min(12), min(12)], ['barraDinamica', 3, 3], ['abdominal', 35, 35]],
    regra: 'Os índices são iguais para homens e mulheres.',
    outros: 'teste de habilidade específica na água',
  },
  'cfo-cbmrj': {
    testes: [['corrida2400', min(12), min(12)], ['natacao100', min(2), min(2)], ['barraDinamica', 3, 3], ['abdominal', 42, 42]],
    regra: 'Os índices são iguais para homens e mulheres.',
  },
  'pmsp-soldado': { testes: [['barra', 3, 7], ['abdominal', 36, 32, { nome: 'Abdominal remador em 1 minuto' }], ['corrida50', 8.25, 9.5], ['corrida2400', min(13), min(15)]] },

  // Sul
  'pmpr-soldado': { testes: PR },
  'cbmpr-soldado': { testes: [...PR, ['resgate', min(4, 15), min(4, 15)], ['meioLiquido', min(2, 20), min(2, 20)]] },
  'pmrs-soldado': RS_PM,
  'cfo-pmrs': RS_PM,
  'pmsc-soldado': {
    testes: [
      ['barraDinamica', 3, null], ['halteres', null, 21, { nome: 'Desenvolvimento com halteres de 10 kg' }],
      ['abdominal', 30, 25, { nome: 'Abdominal remador em 1 minuto' }], ['meioSugado', 16, 11], ['corrida100', 17.5, 19], ['corrida12', 2400, 1970],
    ],
  },
  'cbmsc-soldado': SC_BM,
  'cfo-cbmsc': SC_BM,

  // Forças Armadas
  'esa-sargento': { ...EB, regra: 'Índices das áreas geral e de saúde. Na área de música, a corrida é de 2.250 m (homens) e 1.900 m (mulheres), a flexão cai para 12 e 6, e não há barra.' },
  'espcex-cadete': EB,
  'eear-sargento': {
    testes: [
      ['flexao', 26, 16], ['abdominal', 42, 34, { nome: 'Flexão do tronco sobre as coxas em 1 minuto' }], ['saltoHorizontal', 180, 140], ['corrida12', 2250, 1850],
    ],
  },
  'cfn-fuzileiro': {
    testes: [
      ['natacao50', 90, 140], ['corrida3200', min(18, 30), min(20, 30)], ['barra', 3, 30], ['flexao', 12, 10],
      ['abdominal', 30, 26, { nome: 'Abdominal remador em 1 minuto' }],
    ],
  },
  'pf-agente': {
    testes: [['barra', 5, 15], ['saltoHorizontal', 205, 156], ['natacao50', 56, 64], ['corrida12', 2300, 1800]],
    regra: 'O teste é eliminatório: quem não atinge o mínimo de um exercício sai do concurso.',
  },
  'prf-policial': {
    testes: [
      ['barra', 3, 10, { max: [9, 28] }], ['agilidade', 13.9, 15.9, { max: [10.9, 12.9] }], ['saltoHorizontal', 201, 161, { max: [231, 191] }],
      ['abdominal', 35, 28, { max: [59, 46] }], ['corrida12', 2301, 2001, { max: [2901, 2601] }],
    ],
    regra: 'Cada teste vale de 0 a 5 pontos. É preciso tirar ao menos 2 em cada um e média mínima de 3.',
  },
  'pcma-investigador': {
    testes: [['barra', 5, 15], ['saltoHorizontal', 170, 130], ['abdominal', 30, 25], ['corrida12', 2200, 1800]],
    regra: 'O teste é eliminatório: quem não atinge o mínimo de um exercício sai do concurso.',
  },
  'pcto-investigador': {
    testes: [
      ['flexao', 25, 20, { nome: 'Flexão de braços no solo em 1 minuto' }], ['abdominal', 35, 28],
      ['agilidade', 12, 14, { obs: 'Duas linhas a 9,14 metros uma da outra e dois blocos de madeira.' }], ['corrida12', 2200, 1800],
    ],
    regra: 'O teste é eliminatório. Há segunda tentativa, depois de ao menos cinco minutos, em todos os exercícios, menos na corrida.',
  },
  // Inspetor e Monitor fazem o mesmo teste.
  'pp-ma': SEAP_MA,
  'ma-monitor-ressocializacao': SEAP_MA,
  'policia-penal': {
    testes: [
      ['barra', 3, 11, { max: [6, 26] }], ['abdominal', 31, 25, { max: [43, 34] }],
      ['saltoHorizontal', 186, 146, { max: [216, 176] }], ['corrida12', 2301, 2001, { max: [2601, 2301] }],
    ],
    regra: 'Cada teste vale de 0 a 5 pontos. É preciso tirar ao menos 2 em cada um e média mínima de 3. Há segunda tentativa, depois de ao menos cinco minutos, em todos os exercícios, menos na corrida.',
  },
};

/** Prefixo e sufixo dos IDs já gravados no histórico do aluno, para as marcas antigas continuarem valendo. */
const PREFIXOS: Record<string, string> = {
  'pcma-investigador': 'pcma', 'pcto-investigador': 'pcto', 'pf-agente': 'pf', 'prf-policial': 'prf', 'policia-penal': 'pp',
  'pmma-soldado': 'pmma', 'cbmma-soldado': 'cbmma', 'cfo-pmma': 'cfopmma', 'pmpi-soldado': 'pmpi', 'pmce-soldado': 'pmce',
  'esa-sargento': 'esa', 'espcex-cadete': 'espcex', 'eear-sargento': 'eear', 'cfn-fuzileiro': 'cfn',
};
const CORRIDA_12_ANTIGA = new Set(['pcma', 'pcto', 'pf', 'pp', 'pmma', 'cbmma', 'cfopmma', 'pmpi', 'pmce']);

function idDoTeste(concursoId: string, modelo: Modelo): string {
  const prefixo = PREFIXOS[concursoId] ?? concursoId;
  const sufixo = modelo.id === 'corrida' && CORRIDA_12_ANTIGA.has(prefixo) ? 'corrida-12' : modelo.id;
  return `${prefixo}-${sufixo}`;
}

/** Meta de treino acima do mínimo: 20% nas repetições e na sustentação, 10% nas distâncias e 8% nos tempos. */
function metaComFolga(minimo: number, modelo: Modelo): number {
  if (modelo.menorMelhor) return minimo >= 60 ? Math.floor(minimo * 0.92) : Math.floor(minimo * 9.2) / 10;
  if (modelo.unidade === 'METROS') return Math.ceil((minimo * 1.1) / 50) * 50;
  if (modelo.unidade === 'CENTIMETROS') return Math.ceil(minimo * 1.1);
  return Math.max(minimo + 2, Math.ceil(minimo * 1.2));
}

function montarExercicio(concursoId: string, [tipo, homens, mulheres, extra = {}]: Teste): ExercicioTAF {
  const modelo: Modelo = TESTES[tipo];
  const minimoMasculino = homens ?? mulheres!;
  const minimoFeminino = mulheres ?? homens!;
  const { max, obs, nome } = extra;
  return {
    id: idDoTeste(concursoId, modelo),
    nome: nome ?? modelo.nome,
    unidade: modelo.unidade,
    unidadeLabel: modelo.unidadeLabel,
    menorMelhor: modelo.menorMelhor,
    minimoMasculino,
    minimoFeminino,
    maximoMasculino: max?.[0] ?? max?.[1] ?? metaComFolga(minimoMasculino, modelo),
    maximoFeminino: max?.[1] ?? max?.[0] ?? metaComFolga(minimoFeminino, modelo),
    maximoDoEdital: Boolean(max),
    observacaoEdital: obs ? `${modelo.obs} ${obs}` : modelo.obs,
    ...(homens === null && { apenas: 'FEMININO' as const }),
    ...(mulheres === null && { apenas: 'MASCULINO' as const }),
  };
}

/** Troca a tabela de referência pela do edital quando ela existe. */
export function aplicarEditais(tabelas: TabelaTAFCarreira[]): TabelaTAFCarreira[] {
  return tabelas.map((tabela) => {
    const taf = TAF_DOS_EDITAIS[tabela.concursoId];
    const edital = EDITAIS_REFERENCIA[tabela.concursoId] ?? REFERENCIAS_POLICIAIS[tabela.concursoId] ?? REFERENCIAS_IMPERATRIZ[tabela.concursoId];
    if (!taf || !edital) return tabela;
    const resumo = [taf.regra, taf.outros && `O edital também cobra ${taf.outros}.`].filter(Boolean).join(' ');
    return {
      concursoId: tabela.concursoId,
      tituloEdital: `Índices do teste físico: ${edital.edital}`,
      resumoBanca: resumo,
      fonte: { nome: edital.edital, url: edital.fonteUrl },
      exercicios: taf.testes.map((teste) => montarExercicio(tabela.concursoId, teste)),
    };
  });
}
