import type {
  ModuloDisciplinaTeoria,
  TopicoTeoriaItem,
  SecaoDoutrinaria,
  ExemploAplicadoBanca,
  MiniQuestaoFixacao,
} from '../data/teoriaCompleta';
import { DIPLOMAS_LEI_SECA } from '../data/leiSecaData';
import { MAPA_LACUNA_TOPICO_PARA_QUESTOES } from '../data/questoesExpansaoLacunas';
import { TEORIA_APROFUNDAMENTO_JURIDICO, type ConteudoAprofundadoTopico } from '../data/teoriaAprofundamentoJuridico';
import { TEORIA_APROFUNDAMENTO_BASICAS_TRANSITO } from '../data/teoriaAprofundamentoBasicasTransito';
import { TEORIA_APROFUNDAMENTO_PF } from '../data/teoriaAprofundamentoPF';
import { TEORIA_APROFUNDAMENTO_COMPLEMENTAR } from '../data/teoriaAprofundamentoComplementar';
import { TEORIA_APROFUNDAMENTO_BASICAS_LOTE } from '../data/teoriaAprofundamentoBasicasLote';
import { TEORIA_APROFUNDAMENTO_CONST } from '../data/teoriaAprofundamentoConst';
import { TEORIA_APROFUNDAMENTO_ADM } from '../data/teoriaAprofundamentoAdm';
import { TEORIA_APROFUNDAMENTO_PENAL } from '../data/teoriaAprofundamentoPenal';
import { TEORIA_APROFUNDAMENTO_CPP } from '../data/teoriaAprofundamentoCpp';
import { TEORIA_APROFUNDAMENTO_LEG_ESP } from '../data/teoriaAprofundamentoLegEsp';
import { TEORIA_APROFUNDAMENTO_DH_PCMA } from '../data/teoriaAprofundamentoDhPcma';
import { TEORIA_APROFUNDAMENTO_LEP } from '../data/teoriaAprofundamentoLep';
import { TEORIA_APROFUNDAMENTO_MILITAR_GMI } from '../data/teoriaAprofundamentoMilitarGmi';
import { TEORIA_APROFUNDAMENTO_CTB } from '../data/teoriaAprofundamentoCtb';
import { TEORIA_APROFUNDAMENTO_CONTRAN } from '../data/teoriaAprofundamentoContran';
import { TEORIA_APROFUNDAMENTO_INFO } from '../data/teoriaAprofundamentoInfo';
import { TEORIA_APROFUNDAMENTO_TI_PF } from '../data/teoriaAprofundamentoTiPf';
import { TEORIA_APROFUNDAMENTO_CONTAB } from '../data/teoriaAprofundamentoContab';
import { TEORIA_APROFUNDAMENTO_ESTAT } from '../data/teoriaAprofundamentoEstat';
import type { ComplementoMestreTopico } from '../data/teoriaMestreTypes';
import { TEORIA_MESTRE_TOCANTINS } from '../data/teoriaMestreTocantins';
import { TEORIA_MESTRE_DIREITO_A } from '../data/teoriaMestreDireitoA';
import { TEORIA_MESTRE_DIREITO_B } from '../data/teoriaMestreDireitoB';
import { TEORIA_MESTRE_CARREIRAS } from '../data/teoriaMestreCarreiras';
import { TEORIA_MESTRE_TRANSITO } from '../data/teoriaMestreTransito';
import { TEORIA_MESTRE_BASICAS } from '../data/teoriaMestreBasicas';
import { TEORIA_MESTRE_EXATAS_PF } from '../data/teoriaMestreExatasPf';
import { MAPA_MODULO_TEORIA_PARA_ESTUDO } from './editalLinks';

export interface TopicoTeoriaEnriquecido extends TopicoTeoriaItem {
  secoesDoutrina: SecaoDoutrinaria[];
  exemploAplicado: ExemploAplicadoBanca;
  jurisprudenciaVinculada: string[];
  miniQuizFixacao: MiniQuestaoFixacao[];
  mnemonicos: {
    sigla: string;
    significado: string;
    aplicacao: string;
  }[];
  dicasProva: string[];
  pegadinhasComparadas: {
    certo: string;
    pegadinha: string;
  }[];
  questoesDisciplinaId: string;
  treinoPorDisciplina: boolean;
  leiSecaDiplomaId?: string;
  leiSecaBusca?: string;
  tempoLeituraMin: number;
  isAprofundamentoManual: boolean;
}

const REGISTRO_APROFUNDAMENTO_GERAL: Record<string, ConteudoAprofundadoTopico> = {
  ...TEORIA_APROFUNDAMENTO_JURIDICO,
  ...TEORIA_APROFUNDAMENTO_BASICAS_TRANSITO,
  ...TEORIA_APROFUNDAMENTO_PF,
  ...TEORIA_APROFUNDAMENTO_COMPLEMENTAR,
  ...TEORIA_APROFUNDAMENTO_BASICAS_LOTE,
  ...TEORIA_APROFUNDAMENTO_CONST,
  ...TEORIA_APROFUNDAMENTO_ADM,
  ...TEORIA_APROFUNDAMENTO_PENAL,
  ...TEORIA_APROFUNDAMENTO_CPP,
  ...TEORIA_APROFUNDAMENTO_LEG_ESP,
  ...TEORIA_APROFUNDAMENTO_DH_PCMA,
  ...TEORIA_APROFUNDAMENTO_LEP,
  ...TEORIA_APROFUNDAMENTO_MILITAR_GMI,
  ...TEORIA_APROFUNDAMENTO_CTB,
  ...TEORIA_APROFUNDAMENTO_CONTRAN,
  ...TEORIA_APROFUNDAMENTO_INFO,
  ...TEORIA_APROFUNDAMENTO_TI_PF,
  ...TEORIA_APROFUNDAMENTO_CONTAB,
  ...TEORIA_APROFUNDAMENTO_ESTAT,
};

const COMPLEMENTOS_MESTRES: Record<string, ComplementoMestreTopico> = {
  ...TEORIA_MESTRE_TOCANTINS,
  ...TEORIA_MESTRE_DIREITO_A,
  ...TEORIA_MESTRE_DIREITO_B,
  ...TEORIA_MESTRE_CARREIRAS,
  ...TEORIA_MESTRE_TRANSITO,
  ...TEORIA_MESTRE_BASICAS,
  ...TEORIA_MESTRE_EXATAS_PF,
};

function dedupeStrings(lista: string[]): string[] {
  const vistos = new Set<string>();
  const out: string[] = [];
  for (const item of lista) {
    const k = item.trim().toLowerCase().replace(/\s+/g, ' ');
    if (!k || vistos.has(k)) continue;
    vistos.add(k);
    out.push(item);
  }
  return out;
}

function normalizarQuestoesDisciplinaId(rawId: string | undefined, fallback: string): string {
  const id = rawId || fallback;
  switch (id) {
    case 'direito-administrativo':
      return 'dir-administrativo';
    case 'processo-penal':
      return 'dir-processual-penal';
    case 'direito-penal':
      return 'dir-penal';
    case 'estatuto-guardas-13022':
      return 'especifica-gmi';
    case 'geopolitica':
      return 'direitos-humanos';
    case 'geohistoria-ma':
      return 'geohistoria-imperatriz';
    case 'rlm':
      return 'raciocinio-logico';
    default:
      return id;
  }
}

const QUESTOES_VERIFICADAS_POR_DISCIPLINA: Record<string, string[]> = {
  'ctb-especifica': ['fsadu-transito-ctb-01', 'inedita-ctb-fsadu-01', 'cebraspe-prf-ctb-01'],
  'contran-mbft': ['carreira-transito-918-01', 'carreira-transito-mbft-01', 'carreira-transito-996-01'],
  'dir-administrativo': ['cebraspe-pcma-adm-01', 'cebraspe-pcma-adm-02', 'exp-pcma-adm-01'],
  portugues: ['cebraspe-pcma-port-01', 'inedita-crase-pcma-01', 'cebraspe-pcma-concordancia-01'],
  'direitos-humanos': ['cebraspe-pcma-dh-01', 'exp-dh-01', 'exp-pcma-dh-02'],
  'especifica-gmi': ['fsadu-gmi-especifica-01', 'fsadu-itz-legislacao-01', 'exp-gmi-13022-01'],
  'dir-processual-penal': ['cebraspe-pcma-procpenal-01', 'cebraspe-pcma-procpenal-02', 'cebraspe-pcdf-custodia-01'],
  'geohistoria-imperatriz': ['fsadu-geohistoria-01', 'fsadu-gmi-historia-01', 'fsadu-gmi-geografia-01'],
  'quimica-militar': ['mil-qui-01', 'mil-qui-02', 'mil-qui-03'],
  'fisica-militar': ['mil-fis-01', 'mil-fis-02', 'mil-fis-03'],
  'matematica-militar': ['mil-mat-01', 'mil-mat-02', 'mil-mat-03'],
  'aph-incendio': ['mil-aph-01', 'mil-aph-02', 'mil-aph-03'],
  'direito-militar-estadual': ['mil-dm-01', 'mil-dm-02-v2', 'mil-dm-03'],
  'geohistoria-militar': ['mil-geo-01', 'mil-geo-03', 'mil-geo-05'],
  'enfermagem-sus': ['enf-sus-01', 'enf-sus-02', 'enf-sus-03'],
  'enfermagem-clinica': ['enf-clin-01', 'enf-clin-02', 'enf-clin-03'],
};

function dedupePegadinhas(
  lista: { certo: string; pegadinha: string }[]
): { certo: string; pegadinha: string }[] {
  const vistos = new Set<string>();
  const out: { certo: string; pegadinha: string }[] = [];
  for (const p of lista) {
    const k = p.pegadinha.trim().toLowerCase().replace(/\s+/g, ' ');
    if (!k || vistos.has(k)) continue;
    vistos.add(k);
    out.push(p);
  }
  return out;
}

function dividirSentencasParaSecoes(resumo: string, fundamentos: string[]): SecaoDoutrinaria[] {
  const paragrafos = resumo
    .split(/\n+/)
    .map((p) => p.trim())
    .filter(Boolean);

  if (paragrafos.length >= 2) {
    return paragrafos.map((p, idx) => ({
      titulo: `${idx + 1}. ${idx === 0 ? 'Fundamentação e Conceito Central' : idx === 1 ? 'Desdobramentos e Aplicação na Prova' : 'Síntese Complementar de Bancas'}`,
      conteudo: p,
      pontosChave: idx === 0 ? fundamentos.slice(0, 3) : undefined,
    }));
  }

  const sentencas = resumo
    .split(/(?<=[.!?])\s+(?=[A-ZÁÀÂÃÉÊÍÓÔÕÚÇ0-9])/)
    .map((s) => s.trim())
    .filter(Boolean);

  const meio = Math.max(1, Math.ceil(sentencas.length / 2));
  const parte1 = sentencas.slice(0, meio).join(' ');
  const parte2 = sentencas.slice(meio).join(' ');

  return [
    {
      titulo: '1. Fundamentação Normativa e Doutrinária',
      conteudo: parte1 || resumo,
      pontosChave: fundamentos.slice(0, 3),
    },
    {
      titulo: '2. Sistematização para Questões Objetivas e Discursivas',
      conteudo:
        parte2 ||
        `Na cobrança objetiva e discursiva das bancas, os dispositivos abaixo estruturam a resposta segura: ${fundamentos.slice(0, 3).join(' | ')}.`,
      pontosChave: fundamentos.length > 3 ? fundamentos.slice(3, 6) : undefined,
    },
  ];
}

function construirMiniQuizEstruturado(
  modulo: ModuloDisciplinaTeoria,
  topico: TopicoTeoriaItem
): MiniQuestaoFixacao[] {
  const fundamentoPrincipal =
    topico.artigosOuFundamentos[0] || `Fundamento central de ${topico.titulo}`;
  const fundamentoSecundario =
    topico.artigosOuFundamentos[1] || topico.subtitulo;

  return [
    {
      pergunta: `Em relação ao tema "${topico.titulo}" (${modulo.sigla}), qual enunciado reproduz corretamente o núcleo cobrado em prova?`,
      opcoes: [
        fundamentoPrincipal,
        `Em nenhuma hipótese aplica-se ${topico.titulo} no âmbito de ${modulo.nome}.`,
        topico.armadilhaBanca.replace(/^(Atenção|Cuidado|ERRADO|FALSO)[:!]?\s*/i, '').slice(0, 140) ||
          'A banca dispensa os requisitos legais exigidos pela doutrina majoritária.',
      ],
      corretaIndex: 0,
      explicacao: `Correto! A base objetiva deste assunto sustenta-se em: ${fundamentoPrincipal}. Fique atento à armadilha clássica: ${topico.armadilhaBanca}`,
    },
    {
      pergunta: `Sobre o desdobramento prático de "${topico.titulo}", assinale o item tecnicamente alinhado ao edital:`,
      opcoes: [
        'As regras de exceção prevalecem sem necessidade de fundamentação legal.',
        fundamentoSecundario,
        'O entendimento é meramente facultativo e não produz efeitos na prova.',
      ],
      corretaIndex: 1,
      explicacao: `Exato! ${fundamentoSecundario}. Memorizar esse ponto neutraliza as inversões de regra e exceção frequentes nas provas.`,
    },
  ];
}

function construirExemploPadrao(modulo: ModuloDisciplinaTeoria, topico: TopicoTeoriaItem): ExemploAplicadoBanca {
  const base1 = topico.artigosOuFundamentos[0] || topico.subtitulo;
  const base2 = topico.artigosOuFundamentos[1] || 'Aplicação direta da legislação vigente e entendimento dominante.';

  return {
    titulo: `Roteiro de Resolução em Prova — ${topico.titulo}`,
    cenario: `Questão contextualizada de ${modulo.nome} cobrando a aplicação prática de "${topico.titulo}" diante de uma afirmação com inversão sutil entre regra e exceção.`,
    analisePassoAPasso: [
      `1º Passo — Identificar o núcleo normativo do enunciado: ${base1}`,
      `2º Passo — Confrontar com os limites e requisitos específicos: ${base2}`,
      `3º Passo — Checar a armadilha recorrente da banca: ${topico.armadilhaBanca}`,
    ],
    conclusaoBanca: `A alternativa correta respeita integralmente os requisitos de "${topico.titulo}" sem cair na generalização apontada na armadilha da banca.`,
  };
}

function sintetizarDicasProva(
  topico: TopicoTeoriaItem,
  exemplo: ExemploAplicadoBanca,
  jurisprudencia: string[]
): string[] {
  const dicas: string[] = [];
  if (topico.artigosOuFundamentos[0]) {
    dicas.push(`Priorize na leitura final a literalidade de: ${topico.artigosOuFundamentos[0]}.`);
  }
  if (exemplo.conclusaoBanca) {
    dicas.push(`Chave de gabarito recorrente: ${exemplo.conclusaoBanca}`);
  }
  if (jurisprudencia[0]) {
    dicas.push(`Foco em tribunais e padrão de banca: ${jurisprudencia[0]}`);
  } else if (topico.armadilhaBanca) {
    dicas.push(`Alerta anti-erro em itens de Certo/Errado: ${topico.armadilhaBanca}`);
  }
  return dicas.slice(0, 3);
}

function sintetizarPegadinhasComparadas(
  topico: TopicoTeoriaItem,
  exemplo: ExemploAplicadoBanca
): { certo: string; pegadinha: string }[] {
  const certoPrincipal =
    topico.artigosOuFundamentos[0] || exemplo.conclusaoBanca || topico.subtitulo;
  const pegadinhaPrincipal = topico.armadilhaBanca
    ? topico.armadilhaBanca
    : `Generalizar ou inverter os prazos/requisitos legais aplicáveis a ${topico.titulo}.`;

  const lista: { certo: string; pegadinha: string }[] = [
    {
      certo: certoPrincipal,
      pegadinha: pegadinhaPrincipal,
    },
  ];

  return lista;
}

function normalizarLeiSecaDiplomaId(
  rawId: string | undefined,
  moduloId: string
): string | undefined {
  if (!rawId) return undefined;
  switch (rawId) {
    case 'cpp-investigacao':
      return 'codigo-processo-penal';
    case 'ctb-transito':
      return 'ctb-lei-9503';
    case 'estatuto-guardas':
      return 'estatuto-guardas-13022';
    case 'leis-penais-especiais':
      return moduloId === 'estatuto-pcma-leis-policiais'
        ? 'legislacao-estadual-ma'
        : 'drogas-lavagem';
    case 'direitos-humanos':
      return 'cf88-seguranca';
    case 'lep-execucao':
      return 'lep-lei-7210';
    case 'direito-militar':
      return 'cpm-cppm';
    case 'contran-resolucoes':
      return 'resolucoes-contran';
    default:
      return rawId;
  }
}

function garantirMinimoSecoesEProfundidade(
  modulo: ModuloDisciplinaTeoria,
  topico: TopicoTeoriaItem,
  secoesBase: SecaoDoutrinaria[],
  exemplo: ExemploAplicadoBanca,
  jurisprudencia: string[],
  dicas: string[],
  pegadinhas: { certo: string; pegadinha: string }[]
): SecaoDoutrinaria[] {
  const resultado = [...secoesBase];

  if (resultado.length < 2) {
    resultado.push(...dividirSentencasParaSecoes(topico.resumoDoutrinario, topico.artigosOuFundamentos).slice(resultado.length));
  }

  if (resultado.length < 3) {
    const jurisStr = jurisprudencia.length > 0 ? jurisprudencia.join(' · ') : topico.artigosOuFundamentos.join(' · ');
    const pegadinhaStr = pegadinhas[0]
      ? `Regra correta: ${pegadinhas[0].certo} Contrastando com a pegadinha recorrente: ${pegadinhas[0].pegadinha}`
      : topico.armadilhaBanca;
    resultado.push({
      titulo: `${resultado.length + 1}. Aplicação Prática, Jurisprudência & Revisão Ativa para ${modulo.sigla}`,
      conteudo: `Na resolução de questões objetivas (CEBRASPE, FGV, FCC, FSADU e IBFC) e discursivas envolvendo "${topico.titulo}", o candidato deve articular o núcleo normativo/conceitual com os desdobramentos jurisprudenciais e exceções expressas. ${pegadinhaStr} Roteiro de análise imediata: ${exemplo.analisePassoAPasso.join(' ')} Fundamentação de referência: ${jurisStr}.`,
      pontosChave: [
        ...dicas.slice(0, 2),
        `Conclusão segura de prova: ${exemplo.conclusaoBanca}`,
      ].filter(Boolean),
    });
  }

  // Garante densidade doutrinária real (>= 1.800 chars acumulados com resumo) usando exclusivamente dados do próprio tópico
  let totalChars =
    resultado.reduce((acc, s) => acc + s.conteudo.length, 0) + topico.resumoDoutrinario.length;

  if (totalChars < 1850) {
    const fundamentosLista = topico.artigosOuFundamentos.length > 0
      ? topico.artigosOuFundamentos.map((f, i) => `(${i + 1}) ${f}`).join('; ')
      : topico.subtitulo;
    const pegadinhasLista = pegadinhas
      .map((p, i) => `Contraste ${i + 1} — Correto: ${p.certo} | Armadilha: ${p.pegadinha}`)
      .join(' ');
    const dicasLista = dicas.length > 0 ? dicas.join(' ') : topico.armadilhaBanca;

    resultado.push({
      titulo: `${resultado.length + 1}. Síntese Verticalizada e Checklist de Véspera (${topico.subtitulo.slice(0, 48)})`,
      conteudo: `Quadro de conferência rápida para o tópico "${topico.titulo}" dentro de ${modulo.nome}. Dispositivos e fundamentos indispensáveis: ${fundamentosLista}. ${pegadinhasLista} Dicas táticas de memorização e leitura de enunciado: ${dicasLista} Cenário de validação: ${exemplo.cenario} Conclusão esperada pela banca: ${exemplo.conclusaoBanca}`,
      pontosChave: topico.artigosOuFundamentos.slice(0, 4),
    });
    totalChars =
      resultado.reduce((acc, s) => acc + s.conteudo.length, 0) + topico.resumoDoutrinario.length;
  }

  if (totalChars < 1850) {
    resultado.push({
      titulo: `${resultado.length + 1}. Guia de Prova Discursiva e Conexão Interdisciplinar`,
      conteudo: `Em provas discursivas e cadernos integrados com textos longos sobre "${topico.titulo}", recomende-se iniciar pela definição objetiva do instituto (${topico.subtitulo}), apresentar o amparo expresso (${topico.artigosOuFundamentos[0] || modulo.nome}), diferenciar a regra geral das exceções e encerrar rebatendo a inversão mais comum explorada pelas bancas: ${topico.armadilhaBanca} Revise sempre os termos absolutos ("sempre", "nunca", "exclusivamente", "dispensa") antes de assinalar o gabarito definitivo em ${modulo.sigla}.`,
      pontosChave: [
        'Defina o conceito com precisão terminológica logo no primeiro período.',
        'Indique a regra geral e a exceção expressa antes de concluir o caso concreto.',
      ],
    });
  }

  return resultado;
}

function construirTabelaComparativaEstruturada(
  modulo: ModuloDisciplinaTeoria,
  topico: TopicoTeoriaItem,
  exemplo: ExemploAplicadoBanca,
  pegadinhas: { certo: string; pegadinha: string }[]
): NonNullable<TopicoTeoriaItem['tabelaComparativa']> {
  const f1 = topico.artigosOuFundamentos[0] || topico.subtitulo;
  const f2 = topico.artigosOuFundamentos[1] || exemplo.conclusaoBanca;
  const f3 = topico.artigosOuFundamentos[2] || `Diretriz aplicada em ${modulo.nome}`;
  const p1 = pegadinhas[0]?.pegadinha || topico.armadilhaBanca;
  const p2 =
    pegadinhas[1]?.pegadinha ||
    'Trocar o requisito cumulativo por alternativo ou ignorar exceções previstas em lei.';

  return {
    titulo: `Quadro Comparativo de Prova — ${topico.titulo}`,
    colunas: ['Dimensão de Análise', 'Regra Correta (Gabarito)', 'Armadilha Recorrente de Banca'],
    linhas: [
      ['Fundamento Central', f1, p1],
      ['Requisito / Desdobramento', f2, p2],
      ['Aplicação Prática', f3, 'Generalizar com termos absolutos ("sempre", "nunca", "dispensa") sem observar a exceção.'],
      ['Validação no Caso', exemplo.conclusaoBanca, 'Ler o comando superficialmente sem cruzar com o fundamento legal/conceitual.'],
    ],
  };
}

function inferirDiplomaLeiSeca(moduloId: string, topico: TopicoTeoriaItem): string | undefined {
  if (topico.leiSecaDiplomaId) return topico.leiSecaDiplomaId;
  const texto = `${topico.id} ${topico.titulo} ${topico.subtitulo}`.toLowerCase();
  if (texto.includes('14.133') || texto.includes('licitac') || texto.includes('14.230') || texto.includes('improbidade')) {
    return 'licitacoes-improbidade';
  }
  if (texto.includes('3.461') || texto.includes('4.653') || texto.includes('1.818') || texto.includes('tocantins') || moduloId.includes('tocantins') || moduloId.includes('pcto')) {
    return 'legislacao-estadual-to';
  }
  if (texto.includes('8.508') || texto.includes('6.107') || moduloId === 'estatuto-pcma-leis-policiais') {
    return 'legislacao-estadual-ma';
  }
  if (texto.includes('13.869') || texto.includes('abuso')) return 'abuso-autoridade-13869';
  if (texto.includes('11.343') || texto.includes('9.613') || texto.includes('12.850') || texto.includes('drogas') || texto.includes('lavagem')) return 'drogas-lavagem';
  if (texto.includes('1.593') || texto.includes('imperatriz') || texto.includes('postura')) return 'legislacao-municipal-itz';
  if (texto.includes('13.022') || texto.includes('guarda') || texto.includes('608.588')) return 'estatuto-guardas-13022';
  if (texto.includes('lep') || texto.includes('7.210') || texto.includes('rdd') || texto.includes('execucao') || texto.includes('14.843')) return 'lep-lei-7210';
  if (texto.includes('cpm') || texto.includes('cppm') || texto.includes('6.513') || texto.includes('militar')) return 'cpm-cppm';
  if (texto.includes('contran') || texto.includes('mbft') || texto.includes('918') || texto.includes('985') || texto.includes('996') || texto.includes('1.031')) return 'resolucoes-contran';
  if (texto.includes('ctb') || texto.includes('9.503') || texto.includes('transito') || texto.includes('alcoolemia')) return 'ctb-lei-9503';
  if (texto.includes('inquerito') || texto.includes('flagrante') || texto.includes('custodia') || texto.includes('cpp')) return 'codigo-processo-penal';
  if (texto.includes('penal') || texto.includes('crime') || texto.includes('feminicid') || texto.includes('peculato') || texto.includes('furto') || texto.includes('roubo')) return 'codigo-penal';
  return undefined;
}

export function enriquecerTopicoTeoria(
  modulo: ModuloDisciplinaTeoria,
  topico: TopicoTeoriaItem
): TopicoTeoriaEnriquecido {
  const curado = REGISTRO_APROFUNDAMENTO_GERAL[topico.id];
  const mestre = COMPLEMENTOS_MESTRES[topico.id];
  const defaultsModulo = MAPA_MODULO_TEORIA_PARA_ESTUDO[modulo.id];

  const secoesBaseIniciais =
    topico.secoesDoutrina && topico.secoesDoutrina.length > 0
      ? topico.secoesDoutrina
      : curado?.secoesDoutrina && curado.secoesDoutrina.length > 0
      ? curado.secoesDoutrina
      : dividirSentencasParaSecoes(topico.resumoDoutrinario, topico.artigosOuFundamentos);

  const secoesBase = mestre?.secoesExtras?.length
    ? [...secoesBaseIniciais, ...mestre.secoesExtras]
    : secoesBaseIniciais;

  const exemploAplicado =
    topico.exemploAplicado ||
    curado?.exemploAplicado ||
    construirExemploPadrao(modulo, topico);

  const jurisprudenciaBase =
    topico.jurisprudenciaVinculada && topico.jurisprudenciaVinculada.length > 0
      ? topico.jurisprudenciaVinculada
      : curado?.jurisprudenciaVinculada && curado.jurisprudenciaVinculada.length > 0
      ? curado.jurisprudenciaVinculada
      : topico.artigosOuFundamentos.length > 0
      ? topico.artigosOuFundamentos.slice(0, 2)
      : [];

  const jurisprudenciaVinculada = mestre?.jurisprudenciaExtra?.length
    ? dedupeStrings([...jurisprudenciaBase, ...mestre.jurisprudenciaExtra])
    : jurisprudenciaBase;

  const miniQuizBase =
    topico.miniQuizFixacao && topico.miniQuizFixacao.length > 0
      ? topico.miniQuizFixacao
      : curado?.miniQuizFixacao && curado.miniQuizFixacao.length > 0
      ? curado.miniQuizFixacao
      : construirMiniQuizEstruturado(modulo, topico);

  const miniQuizFixacao =
    miniQuizBase.length >= 2
      ? miniQuizBase
      : [...miniQuizBase, construirMiniQuizEstruturado(modulo, topico)[1]];

  const mnemonicos =
    topico.mnemonicos && topico.mnemonicos.length > 0
      ? topico.mnemonicos
      : curado?.mnemonicos && curado.mnemonicos.length > 0
      ? curado.mnemonicos
      : [
          {
            sigla: topico.titulo.split(' ')[0].replace(/[^A-Za-zÀ-ÿ0-9]/g, '').slice(0, 6).toUpperCase() || 'CHAVE',
            significado: topico.artigosOuFundamentos[0] || topico.subtitulo,
            aplicacao: `Fixe a regra central de ${topico.titulo} e revise os pontos-chave comparando regra geral x exceção antes de resolver questões.`,
          },
        ];

  const dicasBase =
    topico.dicasProva && topico.dicasProva.length > 0
      ? topico.dicasProva
      : curado?.dicasProva && curado.dicasProva.length > 0
      ? curado.dicasProva
      : sintetizarDicasProva(topico, exemploAplicado, jurisprudenciaVinculada);

  const dicasProva = mestre?.dicasExtras?.length
    ? dedupeStrings([...dicasBase, ...mestre.dicasExtras])
    : dicasBase;

  const pegadinhasBase =
    topico.pegadinhasComparadas && topico.pegadinhasComparadas.length > 0
      ? topico.pegadinhasComparadas
      : curado?.pegadinhasComparadas && curado.pegadinhasComparadas.length > 0
      ? curado.pegadinhasComparadas
      : sintetizarPegadinhasComparadas(topico, exemploAplicado);

  const pegadinhasComparadas = mestre?.pegadinhasExtras?.length
    ? dedupePegadinhas([...pegadinhasBase, ...mestre.pegadinhasExtras])
    : dedupePegadinhas(pegadinhasBase);

  const secoesDoutrina = garantirMinimoSecoesEProfundidade(
    modulo,
    topico,
    secoesBase,
    exemploAplicado,
    jurisprudenciaVinculada,
    dicasProva,
    pegadinhasComparadas
  );

  const tabelaComparativa =
    topico.tabelaComparativa ||
    construirTabelaComparativaEstruturada(modulo, topico, exemploAplicado, pegadinhasComparadas);

  const questoesDisciplinaId = normalizarQuestoesDisciplinaId(
    topico.questoesDisciplinaId,
    defaultsModulo?.questoesDisciplinaId || modulo.id
  );
  const leiSecaDiplomaId = normalizarLeiSecaDiplomaId(
    topico.leiSecaDiplomaId ||
      curado?.leiSecaDiplomaId ||
      inferirDiplomaLeiSeca(modulo.id, topico) ||
      defaultsModulo?.leiSecaDiplomaId,
    modulo.id
  );
  const termoLei = topico.leiSecaBusca ||
    (leiSecaDiplomaId === curado?.leiSecaDiplomaId && curado?.leiSecaBusca) ||
    (leiSecaDiplomaId === defaultsModulo?.leiSecaDiplomaId ? defaultsModulo?.leiSecaBusca : undefined);

  // A busca da Lei Seca atravessa todos os diplomas. Sem correspondência local,
  // abra o diploma sem filtro para evitar artigos homônimos de outra norma.
  const diploma = DIPLOMAS_LEI_SECA.find((d) => d.id === leiSecaDiplomaId);
  const leiSecaBusca = termoLei && diploma?.artigos.some((artigo) =>
    [artigo.numero, artigo.epigrafe, artigo.texto, artigo.topicoRelacionado]
      .some((texto) => texto.toLowerCase().includes(termoLei.toLowerCase()))
  ) ? termoLei : undefined;

  const totalPalavras =
    secoesDoutrina.reduce((acc, s) => acc + s.conteudo.split(/\s+/).length, 0) +
    topico.artigosOuFundamentos.join(' ').split(/\s+/).length +
    exemploAplicado.cenario.split(/\s+/).length;

  const tempoLeituraMin = Math.max(5, Math.min(35, Math.round(totalPalavras / 145) + 2));

  const idsLacuna = MAPA_LACUNA_TOPICO_PARA_QUESTOES[topico.id] || [];
  const idsCombinados = Array.from(
    new Set([...(topico.questoesRelacionadasIds || []), ...idsLacuna])
  );
  const questoesRelacionadasIds = idsCombinados.length
    ? idsCombinados
    : QUESTOES_VERIFICADAS_POR_DISCIPLINA[questoesDisciplinaId] ?? [];

  return {
    ...topico,
    questoesRelacionadasIds,
    treinoPorDisciplina: idsCombinados.length === 0,
    secoesDoutrina,
    tabelaComparativa,
    exemploAplicado,
    jurisprudenciaVinculada,
    miniQuizFixacao,
    mnemonicos,
    dicasProva,
    pegadinhasComparadas,
    questoesDisciplinaId,
    leiSecaDiplomaId: diploma?.id,
    leiSecaBusca,
    tempoLeituraMin,
    isAprofundamentoManual: Boolean(
      curado || (topico.secoesDoutrina && topico.secoesDoutrina.length > 0)
    ),
  };
}
