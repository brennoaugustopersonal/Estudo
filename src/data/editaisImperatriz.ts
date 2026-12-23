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
      { banca: 'FSADU (Fundação Sousândrade)', bancaId: 'fsadu', ano: '', edital: '', fonteUrl: PORTAL, formato, pontos, minimo: pontos / 2, escolaridade, quadro },
      prefixo
    ),
    anoReferencia: undefined,
    edital: undefined,
    modeloReferencia: aviso,
  };
}

const TRILHAS_MODELO: Concurso[] = [
  trilhaModelo({
    id: 'gmi-imperatriz', prefixo: 'gmi', formato: 'ME4', escolaridade: 'Nível médio completo (Lei 13.022/2014, art. 10)',
    identidade: {
      nome: 'Guarda Municipal de Imperatriz', sigla: 'GMI', orgao: 'Guarda Municipal de Imperatriz', cargo: 'Guarda Municipal', subcategoria: 'Guarda Municipal', semTaf: false,
      situacao: {
        rotulo: 'Sem edital aberto',
        texto: 'A imprensa registra o último concurso em outubro de 2018 (Edital 001/2018, banca Fundação Sousândrade), com prova objetiva, investigação social, teste físico, exames, avaliação psicológica e curso de formação.',
        fonteNome: 'O Imparcial, outubro de 2018', fonteUrl: 'https://oimparcial.com.br/concursos-e-emprego/2018/10/prefeitura-divulga-edital-para-concurso-de-guarda-municipal/',
      },
    },
    aviso: 'Não tivemos acesso ao edital de 2018 da Guarda. As matérias, o número de questões e a nota mínima são um modelo do app, montado com a lei das guardas municipais e com o que a Prefeitura costuma cobrar.',
    quadro: [
      `portugues|Língua Portuguesa e Redação Oficial|10|1|port-interp=interpretacao-coesao port-ortog=gramatica-normativa port-gram=crase-fsadu ${PORTUGUES_PADRAO} red-manual=gmi-red-oficio`,
      'especifica-gmi|Legislação da Guarda Municipal|10|1|gm-13022=lei-13022 gm-criacao gm-porte gm-stf=gmi-porte-susp-stf susp=gmi-susp-13675 dh-forca=gmi-uso-forca-dh ctb-mun',
      'legislacao-imperatriz|Legislação Municipal de Imperatriz|5|1|itz-estat=lei-municipal-844 itz-prov itz-disc=itz-lei-organica-pad itz-lom=gmi-lei-organica itz-post=gmi-posturas-urbanismo',
      'geohistoria-imperatriz|História e Geografia de Imperatriz e do Maranhão|4|1|itz-hist=imperatriz-formacao itz-geo ma-hist-adesao=ma-historia-geografia ma-hist-rep ma-geo-fis ma-geo-eco',
      'constitucional|Direito Constitucional e Administrativo|3|1|const-princ const-5 const-144=direitos-individuais const-adm adm-atos=adm-principios-atos adm-pod adm-improb adm-resp',
      'legislacao-especial|Direito Penal, Leis Especiais e Direitos Humanos|3|1|penal-geral penal-ilic penal-vida penal-patr penal-adm cpp-prisao leg-abuso leg-armas leg-drogas leg-penha leg-eca leg-amb dh-trat',
      'raciocinio-logico|Raciocínio Lógico e Matemática|3|1|rlm-logica=gmi-rlm-top1 rlm-neg rlm-arg rlm-conj rlm-mat=gmi-rlm-mat-efetivo rlm-comb',
      'informatica|Noções de Informática|2|1|inf-so=windows-office inf-off inf-plan inf-net inf-seg=seguranca-redes',
    ],
  }),
  trilhaModelo({
    id: 'transito-imperatriz', prefixo: 'setran', formato: 'ME4', escolaridade: 'Nível médio completo; confira no edital a categoria de CNH exigida',
    identidade: {
      nome: 'Agente Municipal de Trânsito de Imperatriz', sigla: 'SETRAN-ITZ', orgao: 'Prefeitura Municipal de Imperatriz (trânsito)', cargo: 'Agente de Trânsito', subcategoria: 'Trânsito', semTaf: false,
      situacao: {
        rotulo: 'Sem edital aberto', texto: 'Até 23/12/2026 não localizamos edital para este cargo. A carreira de agente está na Lei Municipal 1.593/2015, que a trilha cobra.',
        fonteNome: 'Portal da Prefeitura', fonteUrl: PORTAL,
      },
    },
    aviso: 'Não localizamos edital deste cargo. As matérias, o número de questões e a nota mínima são um modelo do app, montado com o Código de Trânsito, as resoluções do Contran e a lei municipal da carreira.',
    quadro: [
      'ctb-especifica|Legislação de Trânsito|16|1|ctb-snt=ctb-snv-competencias ctb-mun ctb-normas=normas-circulacao-conduta ctb-sin=setran-sinalizacao-engenharia ctb-hab ctb-reg ctb-pen=penalidades-medidas ctb-susp=ctb-sinalizacao-processo ctb ctb-alcool=infracoes-crime-transito ctb-996=setran-resolucoes-contran ctb-mbft ctb-autu=res-918-985-mbft ctb-proc ctb-dd=direcao-defensiva-socorros ctb-mob=malha-urbana-itz',
      `portugues|Língua Portuguesa e Redação Oficial|8|1|port-interp=interpretacao-coesao port-ortog port-gram=crase-transito ${PORTUGUES_PADRAO} red-manual=setran-redacao-top`,
      'legislacao-imperatriz|Legislação Municipal de Imperatriz|5|1|itz-agente=setran-carreira-agente itz-estat=lei-municipal-844 itz-prov itz-disc=setran-itz-1593 itz-lom=setran-lei-organica itz-post',
      'geohistoria-imperatriz|História e Geografia de Imperatriz e do Maranhão|3|1|itz-hist itz-geo ma-hist-adesao ma-geo-eco',
      'dir-administrativo|Direito Constitucional e Administrativo|3|1|const-5 const-adm const-144 adm-atos=setran-adm-policia adm-pod adm-improb adm-resp',
      'raciocinio-logico|Raciocínio Lógico e Matemática|3|1|rlm-logica rlm-neg rlm-arg rlm-conj rlm-mat=setran-rlm-mobilidade',
      'informatica|Noções de Informática|2|1|inf-so inf-off inf-plan=setran-info-top inf-net inf-seg',
    ],
  }),
  trilhaModelo({
    id: 'tec-enfermagem-imperatriz', prefixo: 'itz-enf', formato: 'ME5', escolaridade: 'Ensino médio, curso técnico em Enfermagem e registro no Coren',
    identidade: {
      nome: 'Técnico de Enfermagem da Prefeitura de Imperatriz', sigla: 'TÉC-ENF ITZ', orgao: 'Secretaria Municipal de Saúde de Imperatriz', cargo: 'Técnico de Enfermagem', subcategoria: 'Saúde',
      situacao: {
        rotulo: 'Sem edital aberto',
        texto: 'A imprensa registra vagas de Técnico de Enfermagem no concurso de 2019 da Prefeitura, com banca Fundação Sousândrade. Até 23/12/2026 não localizamos novo edital.',
        fonteNome: 'Estratégia Concursos, 2019', fonteUrl: 'https://www.estrategiaconcursos.com.br/blog/edital-prefeitura-de-imperatriz/',
      },
    },
    aviso: 'Não tivemos acesso ao programa oficial de 2019 deste cargo. As matérias, o número de questões e a nota mínima são um modelo do app, montado com o que os concursos municipais de enfermagem costumam cobrar.',
    quadro: [
      'enfermagem-clinica|Conhecimentos Específicos de Enfermagem|26|1|enf-sv=sinais-vitais-curativos enf-biosseg=biosseguranca-nr32-esterilizacao enf-pni=pni-vacinas-rede-frio enf-calc=calculo-medicacao-gotejamento enf-urg=urgencia-aph-rcp-enf enf-ciclos=saude-mulher-crianca-idoso enf-proc enf-adol enf-trab',
      'enfermagem-sus|SUS, Vigilância e Ética Profissional|12|1|enf-sus=sus-leis-8080-8142 enf-aps=pnab-esf-vigilancia enf-lei=etica-cofen-7498',
      `portugues|Língua Portuguesa|12|1|port-interp=interpretacao-enf port-ortog port-gram=gramatica-enf ${PORTUGUES_PADRAO}`,
      'geohistoria-imperatriz|História, Geografia e Legislação de Imperatriz|6|1|itz-hist=geohist-itz-enf itz-geo itz-estat itz-disc itz-lom',
      'informatica|Noções de Informática|4|1|inf-so inf-off inf-plan inf-net inf-seg=informatica-saude-enf',
    ],
  }),
  trilhaModelo({
    id: 'itz-concurso-geral', prefixo: 'itz-geral', formato: 'ME4', escolaridade: 'Conforme o cargo',
    identidade: {
      nome: 'Prefeitura de Imperatriz: matérias comuns do concurso geral', sigla: 'Concurso ITZ', orgao: 'Prefeitura Municipal de Imperatriz',
      cargo: 'Matérias comuns (nível médio e superior)', subcategoria: 'Prefeitura',
      situacao: {
        rotulo: 'Edital ainda não publicado',
        texto: 'Até 22/12/2026 não localizamos edital do novo concurso geral. Esta trilha adianta as matérias comuns. Quando o edital sair, confira cargos, banca e pesos.',
        fonteNome: 'Portal da Prefeitura', fonteUrl: PORTAL,
      },
    },
    aviso: 'O novo concurso geral de Imperatriz ainda não tem edital localizado. As matérias, os números, a banca e a nota mínima são um modelo do app, montado a partir do concurso de 2019 da Prefeitura.',
    quadro: [
      'portugues|Língua Portuguesa|12|1|port-interp port-tipos port-ortog port-form port-morf port-sint port-pont port-gram port-conc port-reg port-sem port-redof',
      'raciocinio-logico|Raciocínio Lógico e Matemática|6|1|rlm-logica rlm-neg rlm-arg rlm-assoc rlm-mat mat-basica',
      'informatica|Noções de Informática|5|1|inf-so inf-off inf-plan inf-net inf-seg',
      'legislacao-imperatriz|Legislação Municipal de Imperatriz|6|1|itz-estat itz-prov itz-disc itz-lom itz-post',
      'geohistoria-imperatriz|História e Geografia de Imperatriz e do Maranhão|5|1|itz-hist itz-geo ma-hist-adesao ma-hist-rep ma-geo-eco',
      'dir-administrativo|Noções de Direito Constitucional e Administrativo|6|1|const-5 const-org const-adm adm-atos adm-pod adm-lic adm-improb',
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
  ...TRILHAS_MODELO,
];
