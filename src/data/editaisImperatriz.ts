import type { Concurso } from '../types';
import { montarConcurso, type Identidade } from './carreirasMilitares';
import type { EditalReferencia } from './editaisReferencia';

const EDITAL_SEMED = 'https://novo.imperatriz.ma.gov.br/media/site/uploads/2026/10/29/edital-004-2026-assinado001.pdf';
const PORTAL = 'https://novo.imperatriz.ma.gov.br';
const PORTUGUES = 'port-interp port-tipos port-ortog port-form port-morf port-conc port-reg port-gram';

const base = { uf: 'MA', regiao: 'Nordeste', categoria: 'IMPERATRIZ', semTaf: true } as const;

const REF_SEMED: Omit<EditalReferencia, 'quadro' | 'escolaridade'> = {
  banca: 'Comissão da Semed de Imperatriz', bancaId: 'semed-itz', ano: '2026', edital: 'Edital nº 004/2026 da Semed de Imperatriz', fonteUrl: EDITAL_SEMED,
  formato: 'ME5', pontos: 40, minimo: 24, regraMinima: 'pelo menos 60% da prova objetiva', duracao: '3 horas',
  vagas: '10',
  observacao: 'Contrato temporário, com cadastro de reserva além das 10 vagas. Depois da objetiva há prova de títulos. O trabalho é institucional, com a escola e a rede; não é atendimento clínico individual.',
};

const semed = (cargo: string, remuneracao: string): Identidade => ({
  ...base,
  nome: `Semed de Imperatriz: ${cargo}`, sigla: `Semed ITZ ${cargo}`, orgao: 'Secretaria Municipal de Educação de Imperatriz (Semed)', cargo,
  linkPaginaOficial: PORTAL, subcategoria: 'Semed', destaque: true, remuneracao,
  situacao: {
    rotulo: 'Seleção já realizada',
    texto: 'A prova estava marcada para 22/11/2026. O programa serve de guia para as próximas seleções de Psicologia e Serviço Social na educação.',
    fonteNome: 'Edital 004/2026', fonteUrl: EDITAL_SEMED,
  },
});

const PORTUGUES_PADRAO = 'port-tipos port-form port-morf port-sint port-pont port-conc port-reg port-sem';

const INFORMATICA = 'inf-hw inf-so inf-off inf-plan inf-net inf-seg';
const MATEMATICA_2019 = 'rlm-logica rlm-neg rlm-arg mat-basica rlm-mat mat-fin mat-eq mat-func rlm-comb mat-matriz mat-geo estat';
const FSADU = { banca: 'FSADU (Fundação Sousândrade)', bancaId: 'fsadu', formato: 'ME5', duracao: '4 horas' } as const;

/** Edital de cada concurso da Prefeitura. O teste físico (tafEditais.ts) usa o mesmo documento. */
export const REFERENCIAS_IMPERATRIZ: Record<string, EditalReferencia> = {
  'gmi-imperatriz': {
    ...FSADU, ano: '2018', edital: 'Edital nº 001/2018 da Prefeitura de Imperatriz (Guarda Municipal), de 03/10/2018',
    fonteUrl: 'https://novo.imperatriz.ma.gov.br/media/site/download/edital/1254_edital_concurso_IMPERATRIZ_GUARDA_MUNICIPAL_001_abertura_03_10.pdf',
    pontos: 70, minimo: 35, regraMinima: 'pelo menos 50% da prova objetiva',
    escolaridade: 'Ensino médio completo', vagas: '50',
    divisaoEstimada: 'dentro dos Conhecimentos Específicos. O edital fixa só o total de 40',
    observacao: 'Depois da objetiva vêm investigação social, teste físico, exames médicos, avaliação psicológica e curso de formação, que vale 30 pontos. A lei de abuso de autoridade citada no edital foi substituída pela Lei nº 13.869/2019, e é a nova que a trilha ensina. Lei Maria da Penha, SUSP, uso da força e a decisão do STF sobre as guardas entram como reforço: não estavam no programa de 2018.',
    quadro: [
      'portugues|Língua Portuguesa|15|1|port-interp=interpretacao-coesao port-tipos port-ortog=gramatica-normativa port-morf port-sint port-pont port-gram=crase-fsadu port-conc port-reg port-sem',
      'raciocinio-logico|Raciocínio Lógico|5|1|rlm-logica=gmi-rlm-top1 rlm-neg rlm-arg rlm-conj rlm-mat=gmi-rlm-mat-efetivo rlm-comb mat-geo',
      'informatica|Noções de Informática|10|1|inf-hw inf-so=windows-office inf-off inf-plan inf-net inf-seg=seguranca-redes',
      'especifica-gmi|Específicos · Legislação da Guarda|11|1|gm-13022=lei-13022 gm-criacao gm-1694 gm-carreira gm-instal gm-porte gm-stf=gmi-porte-susp-stf susp=gmi-susp-13675 dh-forca=gmi-uso-forca-dh',
      'constitucional|Específicos · Constituição e Administração Pública|8|1|const-5 const-adm const-144=direitos-individuais adm-atos=adm-principios-atos adm-org adm-pod',
      'legislacao-especial|Específicos · Direito Penal e Leis Especiais|10|1|penal-geral penal-ilic penal-patr penal-adm cpp-prisao leg-abuso leg-armas leg-drogas leg-eca leg-idoso leg-penha',
      'legislacao-imperatriz|Específicos · Estatuto e Posturas de Imperatriz|3|1|itz-estat=lei-municipal-844 itz-prov itz-disc=itz-lei-organica-pad itz-post=gmi-posturas-urbanismo',
      'geohistoria-imperatriz|Específicos · História e Geografia de Imperatriz|2|1|itz-hist=imperatriz-formacao itz-geo itz-simb',
      'ctb-especifica|Específicos · Trânsito|2|1|ctb-mun ctb-pen ctb-autu ctb',
      'administracao-geral|Específicos · Relações Humanas, Meio Ambiente e Primeiros Socorros|4|1|relint atend ambiental amb-resid cbm-aph',
    ],
  },
  'transito-imperatriz': {
    ...FSADU, ano: '2019', edital: 'Edital nº 002/2019 da Prefeitura de Imperatriz, de 31/10/2019, retificado em 06/12/2019 (Agente Municipal de Trânsito)',
    fonteUrl: 'https://oimparcial.com.br/app/uploads/2019/12/1283_edital_002_abertura_geral_final.pdf',
    pontos: 60, minimo: 24, regraMinima: 'pelo menos 40% da prova objetiva',
    escolaridade: 'Curso superior em qualquer área e CNH nas categorias A e D, no mínimo', vagas: '11',
    divisaoEstimada: 'dentro dos Conhecimentos Específicos. O edital fixa só o total de 30',
    observacao: 'O programa também pede atualidades de Imperatriz e do Maranhão, que mudam até a data da prova. A lei de abuso de autoridade citada no edital foi substituída pela Lei nº 13.869/2019, e é a nova que a trilha ensina. Crimes de trânsito, direção defensiva e mobilidade urbana entram como reforço: não estavam no programa de 2019.',
    quadro: [
      `portugues|Língua Portuguesa|15|1|port-interp=interpretacao-coesao port-ortog port-gram=crase-transito ${PORTUGUES_PADRAO}`,
      'informatica|Noções de Informática|9|1|inf-hw inf-so inf-off inf-plan=setran-info-top inf-net inf-seg',
      'geohistoria-imperatriz|História e Geografia do Município|6|1|itz-hist itz-geo itz-simb',
      'ctb-especifica|Específicos · Legislação de Trânsito|15|1|ctb-snt=ctb-snv-competencias ctb-mun ctb-normas=normas-circulacao-conduta ctb-sin=setran-sinalizacao-engenharia ctb-hab ctb-reg ctb-pen=penalidades-medidas ctb-susp=ctb-sinalizacao-processo ctb-alcool=infracoes-crime-transito ctb ctb-996=setran-resolucoes-contran ctb-mbft ctb-autu=res-918-985-mbft ctb-proc ctb-dd=direcao-defensiva-socorros ctb-mob=malha-urbana-itz',
      'dir-administrativo|Específicos · Direito Constitucional e Administrativo|8|1|const-5 const-144 const-org const-ordsoc const-adm ma-const adm-atos=setran-adm-policia adm-org adm-pod',
      'legislacao-especial|Específicos · Direito Penal|3|1|penal-geral penal-ilic penal-adm leg-abuso',
      'legislacao-imperatriz|Específicos · Estatuto do Servidor de Imperatriz|2|1|itz-agente=setran-carreira-agente itz-estat=lei-municipal-844 itz-prov itz-disc=setran-itz-1593',
      'administracao-geral|Específicos · Situações-Problema e Relações no Trabalho|2|1|relint atend',
    ],
  },
  'tec-enfermagem-imperatriz': {
    ...FSADU, ano: '2019', edital: 'Edital nº 001/2019 da Prefeitura de Imperatriz, de 31/10/2019, retificado em 26/11/2019 (Técnico de Enfermagem)',
    fonteUrl: 'https://dhg1h5j42swfq.cloudfront.net/2025/10/07193433/imperatriz-1-saude.pdf',
    pontos: 60, minimo: 24, regraMinima: 'pelo menos 40% da prova objetiva',
    escolaridade: 'Ensino médio, curso técnico em Enfermagem e registro no conselho', vagas: '66',
    divisaoEstimada: 'dentro dos Conhecimentos Específicos. O edital fixa só o total de 30',
    observacao: 'O programa pede “Saúde Pública” sem detalhar. A trilha cobre com SUS, atenção primária, vacinas e doenças transmissíveis.',
    quadro: [
      `portugues|Língua Portuguesa|10|1|port-interp=interpretacao-enf port-ortog port-gram=gramatica-enf ${PORTUGUES_PADRAO}`,
      `raciocinio-logico|Matemática|9|1|${MATEMATICA_2019}`,
      'informatica|Noções de Informática|5|1|inf-hw inf-so inf-off inf-plan inf-net inf-seg=informatica-saude-enf',
      'geohistoria-imperatriz|História e Geografia do Município|6|1|itz-hist=geohist-itz-enf itz-geo itz-simb',
      'enfermagem-clinica|Específicos · Enfermagem|24|1|enf-anat enf-patol enf-clin enf-sv=sinais-vitais-curativos enf-hig enf-farm enf-calc=calculo-medicacao-gotejamento enf-obst enf-ciclos=saude-mulher-crianca-idoso enf-cc enf-biosseg=biosseguranca-nr32-esterilizacao enf-uti enf-urg=urgencia-aph-rcp-enf enf-proc',
      'enfermagem-sus|Específicos · Saúde Pública e Ética Profissional|6|1|enf-lei=etica-cofen-7498 enf-sus=sus-leis-8080-8142 enf-aps=pnab-esf-vigilancia enf-pni=pni-vacinas-rede-frio enf-transm',
    ],
  },
};

const daPrefeitura = (id: string, prefixo: string, identidade: Omit<Identidade, keyof typeof base | 'linkPaginaOficial' | 'destaque'> & { semTaf?: boolean }): Concurso =>
  montarConcurso(id, { ...base, linkPaginaOficial: PORTAL, destaque: true, ...identidade }, REFERENCIAS_IMPERATRIZ[id], prefixo);

const TRILHAS_PREFEITURA: Concurso[] = [
  daPrefeitura('gmi-imperatriz', 'gmi', {
    nome: 'Guarda Municipal de Imperatriz', sigla: 'GMI', orgao: 'Guarda Municipal de Imperatriz', cargo: 'Guarda Municipal', subcategoria: 'Guarda Municipal', semTaf: false,
    remuneracao: 'R$ 1.335,83 de salário-base no edital de 2018 (44 horas)',
    situacao: {
      rotulo: 'Sem edital aberto',
      texto: 'O último concurso é o de 2018. Em julho de 2025, a Prefeitura ainda regulamentava o segundo curso de formação dos aprovados. Até 23/12/2026 não localizamos novo edital.',
      fonteNome: 'Decreto nº 62/2025', fonteUrl: 'https://novo.imperatriz.ma.gov.br/media/site/download/legislacao/062_-_DECRETO.pdf',
    },
  }),
  daPrefeitura('transito-imperatriz', 'setran', {
    nome: 'Agente Municipal de Trânsito de Imperatriz', sigla: 'SETRAN-ITZ', orgao: 'Prefeitura Municipal de Imperatriz (trânsito)', cargo: 'Agente Municipal de Trânsito', subcategoria: 'Trânsito', semTaf: false,
    remuneracao: 'R$ 1.986,85 no edital de 2019 (30 horas)',
    situacao: {
      rotulo: 'Sem edital aberto', texto: 'O último edital localizado para o cargo é o de 2019. Até 23/12/2026 não localizamos novo edital.',
      fonteNome: 'O Imparcial: retificação de 2019', fonteUrl: 'https://oimparcial.com.br/concursos-e-emprego/2019/11/editais-do-concurso-da-prefeitura-de-imperatriz-sao-retificados/',
    },
  }),
  daPrefeitura('tec-enfermagem-imperatriz', 'itz-enf', {
    nome: 'Técnico de Enfermagem da Prefeitura de Imperatriz', sigla: 'TÉC-ENF ITZ', orgao: 'Secretaria Municipal de Saúde de Imperatriz', cargo: 'Técnico de Enfermagem', subcategoria: 'Saúde',
    remuneracao: 'R$ 1.150,00 no edital de 2019 (40 horas)',
    situacao: {
      rotulo: 'Sem edital aberto', texto: 'O último edital localizado para o cargo é o de 2019. Até 23/12/2026 não localizamos novo edital.',
      fonteNome: 'O Imparcial: retificação de 2019', fonteUrl: 'https://oimparcial.com.br/concursos-e-emprego/2019/11/editais-do-concurso-da-prefeitura-de-imperatriz-sao-retificados/',
    },
  }),
];

interface Modelo {
  id: string;
  prefixo: string;
  identidade: Partial<Identidade> & Pick<Identidade, 'nome' | 'sigla' | 'orgao' | 'cargo' | 'subcategoria' | 'situacao'>;
  escolaridade: string;
  formato: EditalReferencia['formato'];
  aviso: string;
  quadro: string[];
}

/** Cargo sem edital localizado: as matérias são do app, e a tela diz isso no lugar dos dados de edital. */
function trilhaModelo({ id, prefixo, identidade, escolaridade, formato, aviso, quadro }: Modelo): Concurso {
  const pontos = quadro.reduce((total, linha) => total + Number(linha.split('|')[2]), 0);
  return {
    ...montarConcurso(
      id,
      { ...base, linkPaginaOficial: PORTAL, destaque: true, ...identidade },
      { banca: 'FSADU (Fundação Sousândrade)', bancaId: 'fsadu', ano: '', edital: '', fonteUrl: PORTAL, formato, pontos, minimo: pontos * 0.4, escolaridade, quadro },
      prefixo
    ),
    anoReferencia: undefined,
    edital: undefined,
    modeloReferencia: aviso,
  };
}

const TRILHAS_MODELO: Concurso[] = [
  trilhaModelo({
    id: 'itz-concurso-geral', prefixo: 'itz-geral', formato: 'ME5', escolaridade: 'Conforme o cargo',
    identidade: {
      nome: 'Prefeitura de Imperatriz: matérias comuns do concurso geral', sigla: 'Concurso ITZ', orgao: 'Prefeitura Municipal de Imperatriz',
      cargo: 'Matérias comuns (nível médio e superior)', subcategoria: 'Prefeitura',
      situacao: {
        rotulo: 'Edital ainda não publicado',
        texto: 'Até 22/12/2026 não localizamos edital do novo concurso geral. Esta trilha adianta as matérias comuns. Quando o edital sair, confira cargos, banca e pesos.',
        fonteNome: 'Portal da Prefeitura', fonteUrl: PORTAL,
      },
    },
    aviso: 'O novo concurso geral de Imperatriz ainda não tem edital localizado. No concurso de 2019, a prova teve 60 questões de cinco alternativas: 30 de matérias comuns e 30 específicas, com mínimo de 40%. Os números abaixo são um modelo do app: as matérias comuns daquele edital e 10 questões de legislação e administração, que apareciam nos programas específicos.',
    quadro: [
      `portugues|Língua Portuguesa|10|1|port-interp port-ortog port-gram ${PORTUGUES_PADRAO}`,
      `raciocinio-logico|Matemática e Raciocínio Lógico|9|1|${MATEMATICA_2019}`,
      `informatica|Noções de Informática|5|1|${INFORMATICA}`,
      'geohistoria-imperatriz|História e Geografia do Município|6|1|itz-hist itz-geo itz-simb',
      'legislacao-imperatriz|Legislação Municipal de Imperatriz|5|1|itz-estat itz-prov itz-disc itz-lom itz-post',
      'dir-administrativo|Noções de Direito Constitucional e Administrativo|5|1|const-5 const-org const-adm adm-atos adm-pod adm-org adm-improb',
    ],
  }),
];

export const CARREIRAS_IMPERATRIZ_DATA: Concurso[] = [
  montarConcurso(
    'itz-semed-psicologo', semed('Psicólogo', 'R$ 3.904,71 (30 horas)'),
    {
      ...REF_SEMED, escolaridade: 'Graduação em Psicologia e registro ativo no CRP',
      quadro: [`portugues|Língua Portuguesa|10|2|${PORTUGUES}`, 'psicologia|Conhecimentos Específicos|10|2|psi-inst psi-etica psi-aval edu-ldb edu-ppp edu-incl edu-viol edu-rede'],
    },
    'itz-psi'
  ),
  montarConcurso(
    'itz-semed-assistente-social', semed('Assistente Social', 'R$ 3.796,24 (30 horas)'),
    {
      ...REF_SEMED, escolaridade: 'Graduação em Serviço Social e registro ativo no CRESS',
      quadro: [`portugues|Língua Portuguesa|10|2|${PORTUGUES}`, 'servico-social|Conhecimentos Específicos|10|2|ss-8662 ss-etico ss-edu edu-ldb edu-ppp edu-viol edu-rede'],
    },
    'itz-ss'
  ),
  ...TRILHAS_PREFEITURA,
  ...TRILHAS_MODELO,
];
