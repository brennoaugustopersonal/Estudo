import type {
  ModuloDisciplinaTeoria,
  TopicoTeoriaItem,
  SecaoDoutrinaria,
  ExemploAplicadoBanca,
  MiniQuestaoFixacao,
} from '../data/teoriaCompleta';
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

function extrairSiglaMnemonica(topico: TopicoTeoriaItem, modulo: ModuloDisciplinaTeoria): string {
  const palavras = topico.titulo
    .replace(/[^A-Za-zÀ-ÿ0-9\s]/g, ' ')
    .split(/\s+/)
    .filter((p) => p.length > 3)
    .slice(0, 3);
  if (palavras.length >= 2) {
    return `${palavras.map((p) => p[0].toUpperCase()).join('-')} (${modulo.sigla})`;
  }
  return `NÚCLEO ${modulo.sigla}`;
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
  const certoSecundario =
    topico.artigosOuFundamentos[1] || exemplo.conclusaoBanca;

  const pegadinhaPrincipal = topico.armadilhaBanca
    ? topico.armadilhaBanca
    : `Generalizar ou inverter os prazos/requisitos legais aplicáveis a ${topico.titulo}.`;

  const lista: { certo: string; pegadinha: string }[] = [
    {
      certo: certoPrincipal,
      pegadinha: pegadinhaPrincipal,
    },
  ];

  if (certoSecundario && certoSecundario !== certoPrincipal) {
    lista.push({
      certo: certoSecundario,
      pegadinha: `Restringir ou dispensar injustificadamente a regra complementar de "${topico.titulo}" por analogia indevida.`,
    });
  }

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

export function enriquecerTopicoTeoria(
  modulo: ModuloDisciplinaTeoria,
  topico: TopicoTeoriaItem
): TopicoTeoriaEnriquecido {
  const curado = REGISTRO_APROFUNDAMENTO_GERAL[topico.id];
  const defaultsModulo = MAPA_MODULO_TEORIA_PARA_ESTUDO[modulo.id];

  const secoesDoutrina =
    topico.secoesDoutrina && topico.secoesDoutrina.length > 0
      ? topico.secoesDoutrina
      : curado?.secoesDoutrina && curado.secoesDoutrina.length > 0
      ? curado.secoesDoutrina
      : dividirSentencasParaSecoes(topico.resumoDoutrinario, topico.artigosOuFundamentos);

  const exemploAplicado =
    topico.exemploAplicado ||
    curado?.exemploAplicado ||
    construirExemploPadrao(modulo, topico);

  const jurisprudenciaVinculada =
    topico.jurisprudenciaVinculada && topico.jurisprudenciaVinculada.length > 0
      ? topico.jurisprudenciaVinculada
      : curado?.jurisprudenciaVinculada && curado.jurisprudenciaVinculada.length > 0
      ? curado.jurisprudenciaVinculada
      : topico.artigosOuFundamentos.length > 0
      ? topico.artigosOuFundamentos.slice(0, 2)
      : [];

  const miniQuizFixacao =
    topico.miniQuizFixacao && topico.miniQuizFixacao.length > 0
      ? topico.miniQuizFixacao
      : curado?.miniQuizFixacao && curado.miniQuizFixacao.length > 0
      ? curado.miniQuizFixacao
      : construirMiniQuizEstruturado(modulo, topico);

  const mnemonicos =
    topico.mnemonicos && topico.mnemonicos.length > 0
      ? topico.mnemonicos
      : curado?.mnemonicos && curado.mnemonicos.length > 0
      ? curado.mnemonicos
      : [
          {
            sigla: extrairSiglaMnemonica(topico, modulo),
            significado: topico.artigosOuFundamentos[0] || topico.subtitulo,
            aplicacao: `Regra-base de memorização para neutralizar pegadinhas em "${topico.titulo}".`,
          },
        ];

  const dicasProva =
    topico.dicasProva && topico.dicasProva.length > 0
      ? topico.dicasProva
      : curado?.dicasProva && curado.dicasProva.length > 0
      ? curado.dicasProva
      : sintetizarDicasProva(topico, exemploAplicado, jurisprudenciaVinculada);

  const pegadinhasComparadas =
    topico.pegadinhasComparadas && topico.pegadinhasComparadas.length > 0
      ? topico.pegadinhasComparadas
      : curado?.pegadinhasComparadas && curado.pegadinhasComparadas.length > 0
      ? curado.pegadinhasComparadas
      : sintetizarPegadinhasComparadas(topico, exemploAplicado);

  const questoesDisciplinaId =
    topico.questoesDisciplinaId || defaultsModulo?.questoesDisciplinaId || 'portugues';
  const leiSecaDiplomaId = normalizarLeiSecaDiplomaId(
    topico.leiSecaDiplomaId || curado?.leiSecaDiplomaId || defaultsModulo?.leiSecaDiplomaId,
    modulo.id
  );
  const leiSecaBusca = topico.leiSecaBusca || curado?.leiSecaBusca || defaultsModulo?.leiSecaBusca;

  const totalPalavras =
    secoesDoutrina.reduce((acc, s) => acc + s.conteudo.split(/\s+/).length, 0) +
    topico.artigosOuFundamentos.join(' ').split(/\s+/).length +
    exemploAplicado.cenario.split(/\s+/).length;

  const tempoLeituraMin = Math.max(4, Math.min(20, Math.round(totalPalavras / 145) + 2));

  return {
    ...topico,
    secoesDoutrina,
    exemploAplicado,
    jurisprudenciaVinculada,
    miniQuizFixacao,
    mnemonicos,
    dicasProva,
    pegadinhasComparadas,
    questoesDisciplinaId,
    leiSecaDiplomaId,
    leiSecaBusca,
    tempoLeituraMin,
    isAprofundamentoManual: Boolean(
      curado || (topico.secoesDoutrina && topico.secoesDoutrina.length > 0)
    ),
  };
}

