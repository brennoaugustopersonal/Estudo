import type { Concurso } from '../types';
import { montarConcurso, type Identidade } from './carreirasMilitares';
import type { EditalReferencia } from './editaisReferencia';

const EDITAL_SEMED = 'https://novo.imperatriz.ma.gov.br/media/site/uploads/2026/10/29/edital-004-2026-assinado001.pdf';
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
  linkPaginaOficial: 'https://novo.imperatriz.ma.gov.br', subcategoria: 'Semed', destaque: true, remuneracao,
  situacao: {
    rotulo: 'Seleção já realizada',
    texto: 'A prova estava marcada para 22/11/2026. O programa serve de guia para as próximas seleções de Psicologia e Serviço Social na educação.',
    fonteNome: 'Edital 004/2026', fonteUrl: EDITAL_SEMED,
  },
});

/** Concurso geral anunciado, sem edital: matérias comuns aos cargos, no formato do concurso de 2019. */
const TRILHA_GERAL: Concurso = {
  ...montarConcurso(
    'itz-concurso-geral',
    {
      ...base,
      nome: 'Prefeitura de Imperatriz: matérias comuns do concurso geral', sigla: 'Concurso ITZ', orgao: 'Prefeitura Municipal de Imperatriz',
      cargo: 'Matérias comuns (nível médio e superior)', linkPaginaOficial: 'https://novo.imperatriz.ma.gov.br', subcategoria: 'Prefeitura', destaque: true,
      situacao: {
        rotulo: 'Edital ainda não publicado',
        texto: 'Até 22/12/2026 não localizamos edital do novo concurso geral. Esta trilha adianta as matérias comuns. Quando o edital sair, confira cargos, banca e pesos.',
        fonteNome: 'Portal da Prefeitura', fonteUrl: 'https://novo.imperatriz.ma.gov.br',
      },
    },
    {
      banca: 'FSADU (banca de 2019)', bancaId: 'fsadu', ano: '2019', edital: 'Concurso de 2019 da Prefeitura de Imperatriz',
      fonteUrl: 'https://novo.imperatriz.ma.gov.br', formato: 'ME4', pontos: 40, minimo: 20, escolaridade: 'Conforme o cargo',
      quadro: [
        'portugues|Língua Portuguesa|12|1|port-interp port-tipos port-ortog port-form port-morf port-sint port-pont port-gram port-conc port-reg port-sem port-redof',
        'raciocinio-logico|Raciocínio Lógico e Matemática|6|1|rlm-logica rlm-neg rlm-arg rlm-assoc rlm-mat mat-basica',
        'informatica|Noções de Informática|5|1|inf-so inf-off inf-plan inf-net inf-seg',
        'legislacao-imperatriz|Legislação Municipal de Imperatriz|6|1|itz-estat itz-prov itz-disc itz-lom itz-post',
        'geohistoria-imperatriz|História e Geografia de Imperatriz e do Maranhão|5|1|itz-hist itz-geo ma-hist-adesao ma-hist-rep ma-geo-eco',
        'dir-administrativo|Noções de Direito Constitucional e Administrativo|6|1|const-5 const-org const-adm adm-atos adm-pod adm-lic adm-improb',
      ],
    },
    'itz-geral'
  ),
  anoReferencia: undefined,
  edital: undefined,
  modeloReferencia:
    'O novo concurso geral de Imperatriz ainda não tem edital localizado. As matérias, os números, a banca e a nota mínima são um modelo do app, montado a partir do concurso de 2019 da Prefeitura.',
};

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
  TRILHA_GERAL,
];
