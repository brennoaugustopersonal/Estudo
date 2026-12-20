import type { DiplomaLegal } from '../types/autonomy';
import type { ConcursoId, RegiaoBrasil } from '../types';
import { ESTADOS_BRASIL_META } from './brasilEstados';

const TODOS_PM: ConcursoId[] = ESTADOS_BRASIL_META.map(
  (e) => (e.pmExistenteId || `pm${e.ufLower}-soldado`) as ConcursoId
);
const TODOS_CBM: ConcursoId[] = ESTADOS_BRASIL_META.map(
  (e) => (e.cbmExistenteId || `cbm${e.ufLower}-soldado`) as ConcursoId
);
const TODOS_CFO_PM: ConcursoId[] = ESTADOS_BRASIL_META.map(
  (e) => (e.cfoPmExistenteId || `cfo-pm${e.ufLower}`) as ConcursoId
);
const TODOS_CFO_CBM: ConcursoId[] = ESTADOS_BRASIL_META.map(
  (e) => `cfo-cbm${e.ufLower}` as ConcursoId
);
const TODOS_PP: ConcursoId[] = [
  'policia-penal',
  ...ESTADOS_BRASIL_META.map((e) => `pp-${e.ufLower}` as ConcursoId),
];
const TODOS_FFAA: ConcursoId[] = [
  'esa-sargento',
  'eear-sargento',
  'espcex-cadete',
  'cfn-fuzileiro',
];

function carreirasPorRegiao(regiao: Exclude<RegiaoBrasil, 'Nacional'>): ConcursoId[] {
  return ESTADOS_BRASIL_META.filter((e) => e.regiao === regiao).flatMap((e) => [
    (e.pmExistenteId || `pm${e.ufLower}-soldado`) as ConcursoId,
    (e.cbmExistenteId || `cbm${e.ufLower}-soldado`) as ConcursoId,
    (e.cfoPmExistenteId || `cfo-pm${e.ufLower}`) as ConcursoId,
    `cfo-cbm${e.ufLower}` as ConcursoId,
    `pp-${e.ufLower}` as ConcursoId,
  ]);
}

export const DIPLOMAS_LEI_SECA_NACIONAIS: DiplomaLegal[] = [
  {
    id: 'estatuto-militares-6880',
    sigla: 'EST-MIL',
    titulo: 'Estatuto dos Militares — Forças Armadas (Lei nº 6.880/1980)',
    numeroNorma: 'Lei Federal nº 6.880/1980',
    esfera: 'MILITAR_FEDERAL',
    ultimaAtualizacao: 'Atualizado até a Lei nº 13.954/2019',
    resumoEstrategico:
      'Espinha dorsal da carreira no Exército (ESA, EsPCEx), Aeronáutica (EEAR) e Marinha (CFN). Domine hierarquia, disciplina, deveres, ética militar, postos/graduações e precedência.',
    concursosAlvo: [...TODOS_FFAA],
    artigos: [
      {
        id: 'em-art14',
        numero: 'Art. 14',
        epigrafe: 'Hierarquia e Disciplina',
        texto:
          'A hierarquia e a disciplina são a base institucional das Forças Armadas. A autoridade e a responsabilidade crescem com o grau hierárquico. A hierarquia militar é a ordenação da autoridade, em níveis diferentes, dentro da estrutura das Forças Armadas. Disciplina é a rigorosa observância e o acatamento integral das leis, regulamentos, normas e disposições.',
        grifos: [
          {
            trecho: 'crescem com o grau hierárquico',
            tipo: 'PEGADINHA',
            nota: 'Bancas adoram inverter dizendo que "decrescem" ou que são iguais para todos os graus.',
          },
        ],
        lacunas: ['ordenação da autoridade', 'rigorosa observância', 'crescem com o grau hierárquico'],
        disciplinaId: 'direito-militar',
        topicoRelacionado: 'Hierarquia e Disciplina',
        incidencia: 'ALTISSIMA',
      },
      {
        id: 'em-art16-17',
        numero: 'Arts. 16 e 17',
        epigrafe: 'Posto, Graduação e Precedência',
        texto:
          'Posto é o grau hierárquico do oficial, conferido por ato do Presidente da República ou do Ministro competente. Graduação é o grau hierárquico da praça, conferido pela autoridade militar competente. A precedência entre militares da ativa do mesmo grau hierárquico é assegurada pela antiguidade no posto ou graduação.',
        grifos: [
          {
            trecho: 'Posto é o grau hierárquico do oficial',
            tipo: 'PEGADINHA',
            nota: 'Oficial = POSTO (carta patente); Praça = GRADUAÇÃO. Nunca troque esses termos!',
          },
        ],
        lacunas: ['oficial', 'praça', 'antiguidade no posto ou graduação'],
        disciplinaId: 'direito-militar',
        topicoRelacionado: 'Postos e Graduações',
        incidencia: 'ALTISSIMA',
      },
      {
        id: 'em-art28-31',
        numero: 'Arts. 28 e 31',
        epigrafe: 'Ética Militar e Deveres Básicos',
        texto:
          'O sentimento do dever, o pundonor militar e o decoro da classe impõem, a cada um dos integrantes das Forças Armadas, conduta moral e profissional irrepreensíveis. São deveres dos militares: a dedicação e a fidelidade à Pátria, o culto aos Símbolos Nacionais, a probidade e a lealdade em todas as circunstâncias, a disciplina e o respeito à hierarquia.',
        grifos: [
          {
            trecho: 'pundonor militar e o decoro da classe',
            tipo: 'PEGADINHA',
            nota: 'Tríade clássica de prova: sentimento do dever, pundonor militar (dignidade pessoal) e decoro da classe (reputação coletiva).',
          },
        ],
        lacunas: ['pundonor militar', 'decoro da classe', 'dedicação e a fidelidade à Pátria'],
        disciplinaId: 'direito-militar',
        topicoRelacionado: 'Ética e Dever Militar',
        incidencia: 'ALTA',
      },
    ],
  },
  {
    id: 'rde-decreto-4346',
    sigla: 'RDE',
    titulo: 'Regulamento Disciplinar do Exército (Decreto nº 4.346/2002)',
    numeroNorma: 'Decreto Federal nº 4.346/2002',
    esfera: 'MILITAR_FEDERAL',
    ultimaAtualizacao: 'Vigente nas Forças Armadas (distinção face à Lei 13.967/19)',
    resumoEstrategico:
      'Disciplina transgressões (leves, médias e graves) e punições no Exército Brasileiro. Atenção: a Lei 13.967/19 NÃO revogou a prisão/detenção disciplinar das Forças Armadas.',
    concursosAlvo: ['esa-sargento', 'espcex-cadete'],
    artigos: [
      {
        id: 'rde-art21-24',
        numero: 'Arts. 21 e 24',
        epigrafe: 'Classificação das Transgressões e Punições',
        texto:
          'A transgressão disciplinar será classificada, desde que não haja causa de justificação, em: leve, média e grave. As punições disciplinares a que estão sujeitos os militares são: advertência, impedimento disciplinar, repreensão, detenção disciplinar, prisão disciplinar e licenciamento e exclusão a bem da disciplina.',
        grifos: [
          {
            trecho: 'detenção disciplinar, prisão disciplinar',
            tipo: 'EXCECAO',
            nota: 'Permitidas nas Forças Armadas (art. 5º, LXI, CF). Proibidas apenas nas PMs/CBMs estaduais (Lei 13.967/2019).',
          },
        ],
        lacunas: ['leve, média e grave', 'impedimento disciplinar', 'exclusão a bem da disciplina'],
        disciplinaId: 'direito-militar',
        topicoRelacionado: 'Transgressões e Punições RDE',
        incidencia: 'ALTISSIMA',
      },
    ],
  },
  {
    id: 'defesa-civil-12608',
    sigla: 'DEF-CIV',
    titulo: 'Política Nacional de Proteção e Defesa Civil (Lei nº 12.608/2012)',
    numeroNorma: 'Lei Federal nº 12.608/2012',
    esfera: 'FEDERAL',
    ultimaAtualizacao: 'Base de Defesa Civil para todos os CBMs do Brasil',
    resumoEstrategico:
      'Referência obrigatória nos editais de Corpo de Bombeiros Militar (Praças e Oficiais). Abrange prevenção, mitigação, preparação, resposta e recuperação de desastres.',
    concursosAlvo: [...TODOS_CBM, ...TODOS_CFO_CBM],
    artigos: [
      {
        id: 'dc-art3-5',
        numero: 'Arts. 3º e 5º',
        epigrafe: 'Ações Integradas de Defesa Civil',
        texto:
          'A Política Nacional de Proteção e Defesa Civil (PNPDEC) abrange as ações de prevenção, mitigação, preparação, resposta e recuperação voltadas à proteção e defesa civil. A incerteza quanto ao risco de desastre não constituirá óbice para a adoção das medidas preventivas e mitigadoras.',
        grifos: [
          {
            trecho: 'prevenção, mitigação, preparação, resposta e recuperação',
            tipo: 'PEGADINHA',
            nota: 'Memorize as 5 fases cíclicas da PNPDEC (PMPRR) cobradas literalmente nas provas de CBM.',
          },
          {
            trecho: 'não constituirá óbice',
            tipo: 'SUMULA',
            nota: 'Princípio da precaução aplicado à proteção e defesa civil.',
          },
        ],
        lacunas: ['prevenção, mitigação, preparação, resposta e recuperação', 'não constituirá óbice'],
        disciplinaId: 'aph-incendio',
        topicoRelacionado: 'PNPDEC — Defesa Civil',
        incidencia: 'ALTISSIMA',
      },
    ],
  },
  // 5 Fichas Regionais de Estatutos PM/CBM/PP
  ...([
    {
      id: 'estatutos-regionais-norte',
      sigla: 'EST-NORTE',
      regiao: 'Norte' as const,
      titulo: 'Estatutos Militares e Penais — Região Norte (AC, AM, AP, PA, RO, RR, TO)',
      normas: 'PMPA 5.251/85 · PMAM 1.154/75 · PMTO 2.578/12 · PMAC LC 164/06 · PMAP LC 84/14 · PMRO DL 09-A/82 · PMRR LC 194/12',
      resumo: 'Síntese comparativa das leis estatutárias estaduais do Norte articuladas com a Lei Orgânica Nacional 14.751/2023 e o SUSP em região de fronteira amazônica.',
    },
    {
      id: 'estatutos-regionais-nordeste',
      sigla: 'EST-NE',
      regiao: 'Nordeste' as const,
      titulo: 'Estatutos Militares e Penais — Região Nordeste (AL, BA, CE, MA, PB, PE, PI, RN, SE)',
      normas: 'PMBA 7.990/01 · PMPE 6.783/74 · PMCE 13.729/06 · PMMA 6.513/95 · PMPI 3.808/81 · PMPB 3.909/77 · PMRN 4.630/76 · PMAL 5.346/92 · PMSE 2.066/76',
      resumo: 'Guia comparado de ingresso, garantias, perda de posto/patente (TJ estadual), conselhos de disciplina e vedação à prisão administrativa nos 9 estados do Nordeste.',
    },
    {
      id: 'estatutos-regionais-centro-oeste',
      sigla: 'EST-CO',
      regiao: 'Centro-Oeste' as const,
      titulo: 'Estatutos Militares e Penais — Região Centro-Oeste (DF, GO, MS, MT)',
      normas: 'PMDF 7.289/84 · CBMDF 7.479/86 · PMGO 8.033/75 · CBMGO 11.416/91 · PMMS LC 53/90 · PMMT LC 555/14',
      resumo: 'Destaca o regime constitucional peculiar da PMDF/CBMDF (organização e custeio pela União, subordinação ao Governador do DF) e estatutos de GO, MS e MT.',
    },
    {
      id: 'estatutos-regionais-sudeste',
      sigla: 'EST-SE',
      regiao: 'Sudeste' as const,
      titulo: 'Estatutos Militares e Penais — Região Sudeste (ES, MG, RJ, SP)',
      normas: 'PMESP LC 893/01 · PMMG 5.301/69 e CEDM 14.310/02 · PMERJ 443/81 · CBMRJ 880/85 · PMES 3.196/78',
      resumo: 'Comparativo essencial dos maiores efetivos do país, destacando TJM em SP e MG (efetivo > 20 mil), EMEMG/CEDM e RDPM-SP.',
    },
    {
      id: 'estatutos-regionais-sul',
      sigla: 'EST-SUL',
      regiao: 'Sul' as const,
      titulo: 'Estatutos Militares e Penais — Região Sul (PR, RS, SC)',
      normas: 'PMPR 1.943/54 · BMRS LC 10.990/97 · CBMRS LC 14.376/13 (Lei Kiss) · PMSC 6.218/83',
      resumo: 'Síntese das legislações militares do Sul, destacando o TJM-RS, a autonomia do CBMPR (EC 52/22) e normas técnicas de prevenção contra incêndio (Lei Kiss).',
    },
  ]).map((r): DiplomaLegal => ({
    id: r.id,
    sigla: r.sigla,
    titulo: r.titulo,
    numeroNorma: r.normas,
    esfera: 'ESTADUAL_REGIONAL',
    ultimaAtualizacao: 'Referência comparada com a Lei nº 14.751/2023 e Lei nº 13.967/2019',
    resumoEstrategico: r.resumo,
    concursosAlvo: carreirasPorRegiao(r.regiao),
    artigos: [
      {
        id: `${r.id}-art-base`,
        numero: 'Referência Unificada',
        epigrafe: `Diretrizes Comuns dos Estatutos — Região ${r.regiao}`,
        texto:
          'Aplicam-se cumulativamente às corporações desta região a Lei Orgânica Nacional das PMs e CBMs (Lei nº 14.751/2023), a proibição de prisão administrativa disciplinar (Lei nº 13.967/2019), a competência do Tribunal competente (TJ ou TJM) para perda do posto/patente de oficial e o estatuto específico do estado de interesse. Confira sempre o texto consolidado no Diário Oficial do Estado antes da prova.',
        grifos: [
          {
            trecho: 'proibição de prisão administrativa disciplinar',
            tipo: 'EXCECAO',
            nota: 'Dispositivos estaduais antigos que previam "prisão ou detenção disciplinar" não podem mais ser aplicados após a Lei nº 13.967/2019.',
          },
          {
            trecho: 'competência do Tribunal competente (TJ ou TJM)',
            tipo: 'SUMULA',
            nota: 'Apenas SP, MG e RS possuem TJM próprio em 2º grau; nos demais estados, julga o Tribunal de Justiça.',
          },
        ],
        lacunas: ['Lei nº 14.751/2023', 'Lei nº 13.967/2019', 'perda do posto/patente'],
        disciplinaId: 'direito-militar-estadual',
        topicoRelacionado: `Estatutos Regionais — ${r.regiao}`,
        incidencia: 'ALTISSIMA',
      },
    ],
  })),
];

/**
 * Garante que diplomas federais universais priorizem também as novas carreiras
 * (PM, CBM, CFO, Polícia Penal, PRF e Forças Armadas) ao ordenar o Vade Mecum.
 */
export function vincularDiplomasNacionais(diplomas: DiplomaLegal[]): DiplomaLegal[] {
  const mapaExtras: Record<string, ConcursoId[]> = {
    'cf88-seguranca': ['prf-policial', ...TODOS_FFAA, ...TODOS_PM, ...TODOS_CBM, ...TODOS_CFO_PM, ...TODOS_CFO_CBM, ...TODOS_PP],
    'codigo-penal': ['prf-policial', ...TODOS_PM, ...TODOS_CFO_PM, ...TODOS_PP],
    'codigo-processo-penal': ['prf-policial', ...TODOS_PM, ...TODOS_CFO_PM, ...TODOS_PP],
    'ctb-lei-9503': ['prf-policial'],
    'resolucoes-contran': ['prf-policial'],
    'lep-lei-7210': [...TODOS_PP],
    'abuso-autoridade-13869': ['prf-policial', ...TODOS_PM, ...TODOS_CFO_PM, ...TODOS_PP],
    'drogas-lavagem': ['prf-policial', ...TODOS_PM, ...TODOS_CFO_PM, ...TODOS_PP],
    'cpm-cppm': [...TODOS_FFAA, ...TODOS_PM, ...TODOS_CBM, ...TODOS_CFO_PM, ...TODOS_CFO_CBM],
    'licitacoes-improbidade': ['prf-policial', ...TODOS_PM, ...TODOS_CFO_PM, ...TODOS_PP],
    'lei-14751-militares': [...TODOS_PM, ...TODOS_CBM, ...TODOS_CFO_PM, ...TODOS_CFO_CBM],
  };

  const atualizados = diplomas.map((dip) => {
    const extras = mapaExtras[dip.id];
    if (!extras) return dip;
    const set = new Set<ConcursoId>(dip.concursosAlvo);
    for (const id of extras) set.add(id);
    return {
      ...dip,
      concursosAlvo: Array.from(set),
    };
  });

  return [...atualizados, ...DIPLOMAS_LEI_SECA_NACIONAIS];
}
