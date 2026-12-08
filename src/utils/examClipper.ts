import { ConcursoId, Questao, QuestaoAlternativa } from '../types';

export interface FiltroSimuladoPersonalizado {
  banca: string; // 'TODAS' ou substring normalizada da banca
  provaOrigem: string; // 'TODAS' ou substring do concursoOrigem
  ano: string; // 'TODOS' ou string numérica ex: '2019'
  formato: 'TODOS' | 'MULTIPLA_ESCOLHA' | 'CERTO_ERRADO';
  disciplinasIds: string[]; // vazio = todas
  tipos: ('REAL' | 'ADAPTADA' | 'INEDITA')[]; // vazio = todos
  quantidadeMaxima: number;
  ordem: 'ORIGINAL' | 'ALEATORIA';
  somenteIdsSelecionados?: string[];
}

export interface MetadadosRecorte {
  banca: string;
  concursoOrigem: string;
  cargoOrigem: string;
  ano: number;
  disciplinaNome: string;
  concursoAlvo: ConcursoId;
  fonteNome?: string;
  fonteOficialUrl?: string;
  gabaritoTexto?: string; // Ex: "1-A, 2-C, 3-E" ou "1: C; 2: E"
}

export const EXEMPLO_CADERNO_ORIGINAL = `TEXTO DE APOIO:
No exercício das atividades de polícia judiciária e de fiscalização viária, a atuação dos agentes públicos submete-se estritamente ao princípio da legalidade administrativa e às garantias fundamentais previstas na Constituição Federal de 1988.

QUESTÃO 1
Acerca do inquérito policial e das disposições do Código de Processo Penal, assinale a alternativa correta:
A) A autoridade policial pode arquivar diretamente o inquérito quando verificar atipicidade evidente da conduta.
B) O inquérito policial é dispensável para o oferecimento da denúncia quando o titular da ação penal já dispuser de elementos suficientes de autoria e materialidade.
C) O defensor constituído pelo investigado não pode consultar provas já documentadas nos autos antes do recebimento da denúncia.
D) Do despacho que indeferir o requerimento de abertura de inquérito não cabe qualquer recurso administrativo.
E) O prazo legal para conclusão do inquérito policial com investigado preso, na regra geral do CPP, é de 30 dias prorrogáveis.

QUESTÃO 2
Segundo o Código de Trânsito Brasileiro (Lei nº 9.503/1997), constitui medida administrativa aplicável pelo agente da autoridade de trânsito no momento da abordagem:
A) Aplicação definitiva de penalidade de multa pecuniária.
B) Cassação da Carteira Nacional de Habilitação.
C) Retenção do veículo para regularização imediata no local.
D) Frequência obrigatória em curso de reciclagem.
E) Suspensão do direito de dirigir pelo prazo de doze meses.

QUESTÃO 3
(CEBRASPE - Julgue o item) Conforme o Estatuto Geral das Guardas Municipais (Lei nº 13.022/2014), o uso progressivo da força e o patrulhamento preventivo constituem princípios mínimos de atuação das guardas municipais.
( ) Certo
( ) Errado`;

export const EXEMPLO_GABARITO_ORIGINAL = '1-B, 2-C, 3-C';

function normalizarTexto(texto: string): string {
  return texto
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

export function normalizarNomeBanca(banca: string): string {
  const norm = normalizarTexto(banca);
  if (norm.includes('cebraspe') || norm.includes('cespe')) return 'CEBRASPE / CESPE';
  if (norm.includes('fsadu') || norm.includes('sousandrade')) return 'FSADU';
  if (norm.includes('fgv')) return 'FGV';
  if (norm.includes('fcc') || norm.includes('carlos chagas')) return 'FCC';
  if (norm.includes('vunesp')) return 'VUNESP';
  if (norm.includes('ibfc')) return 'IBFC';
  if (norm.includes('idecan')) return 'IDECAN';
  if (norm.includes('aocp')) return 'Instituto AOCP';
  if (norm.includes('iades')) return 'IADES';
  if (norm.includes('quadrix')) return 'QUADRIX';
  return banca.trim() || 'Outra Banca';
}

/**
 * Agrupa o rótulo de origem da prova para exibição limpa no filtro de simulados:
 * - Provas REAIS, ADAPTADAS e recortes importados preservam exatamente o nome original do caderno.
 * - Questões INÉDITAS calibradas por motor são consolidadas em cadernos temáticos por disciplina,
 *   evitando centenas de variações repetitivas no seletor.
 */
export function obterGrupoProvaOrigem(q: Pick<Questao, 'tipo' | 'concursoOrigem' | 'disciplinaNome'>): string {
  if (q.tipo !== 'INEDITA') {
    return q.concursoOrigem;
  }
  return `Caderno Calibrado · ${q.disciplinaNome}`;
}

export function extrairGabaritoMapa(gabaritoTexto?: string): Record<number, string> {
  const mapa: Record<number, string> = {};
  if (!gabaritoTexto || !gabaritoTexto.trim()) return mapa;

  // Aceita padrões como "1-A, 2-B", "1: C; 2: E", "Q1 A", "01) D"
  const regex = /(?:q(?:uest[aã]o)?\s*)?(\d{1,3})\s*[-:.)= ]\s*(certo|errado|[a-eA-E])\b/gi;
  let match: RegExpExecArray | null;
  while ((match = regex.exec(gabaritoTexto)) !== null) {
    const num = parseInt(match[1], 10);
    const val = match[2].toUpperCase();
    if (val === 'CERTO') mapa[num] = 'C';
    else if (val === 'ERRADO') mapa[num] = 'E';
    else mapa[num] = val;
  }
  return mapa;
}

function slugify(str: string): string {
  return normalizarTexto(str)
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '') || 'geral';
}

/**
 * Recorta texto colado de um caderno de prova original (PDF ou site) em questões estruturadas
 * preservando texto-base, numeração original, enunciado, alternativas e gabarito.
 */
export function recortarTextoDeProvaOriginal(
  textoBruto: string,
  meta: MetadadosRecorte
): Questao[] {
  const limpo = textoBruto.replace(/\r\n/g, '\n').trim();
  if (!limpo) return [];

  const gabaritoMapa = extrairGabaritoMapa(meta.gabaritoTexto);

  // Detecta eventual TEXTO DE APOIO / TEXTO BASE compartilhado no início antes da primeira questão
  let textoBaseCompartilhado: string | undefined;
  let corpoQuestoes = limpo;

  const marcadorPrimeiraQuestao = /(?:^|\n)\s*(?:QUEST[ÃA]O|ITEM|Q\.?)\s*0?(\d{1,3})\b/i;
  const matchPrimeira = marcadorPrimeiraQuestao.exec(limpo);

  if (matchPrimeira && matchPrimeira.index > 0) {
    const prefixo = limpo.slice(0, matchPrimeira.index).trim();
    if (prefixo.length >= 25) {
      textoBaseCompartilhado = prefixo
        .replace(/^(?:TEXTO\s+(?:DE\s+APOIO|BASE|I|1)\s*[:.-]?\s*)/i, '')
        .trim();
      corpoQuestoes = limpo.slice(matchPrimeira.index).trim();
    }
  }

  // Divide em blocos por "QUESTÃO N", "ITEM N", "Q. N" ou linhas iniciadas por "1." / "01)" quando não há cabeçalho
  const regexSplitCabecalho = /(?=(?:^|\n)\s*(?:QUEST[ÃA]O|ITEM|Q\.?)\s*0?\d{1,3}\b)/gi;
  let blocos = corpoQuestoes
    .split(regexSplitCabecalho)
    .map((b) => b.trim())
    .filter(Boolean);

  if (blocos.length <= 1 && !/^(?:QUEST[ÃA]O|ITEM|Q\.?)\s*\d+/i.test(blocos[0] || '')) {
    const regexNumerado = /(?=(?:^|\n)\s*(?:0?[1-9]|[1-9]\d)\s*[.)-]\s+(?=[A-ZÁÉÍÓÚÂÊÔÃÕÇ(]))/g;
    const tentativa = corpoQuestoes
      .split(regexNumerado)
      .map((b) => b.trim())
      .filter(Boolean);
    if (tentativa.length >= 1) {
      blocos = tentativa;
    }
  }

  const questoes: Questao[] = [];
  const disciplinaId = slugify(meta.disciplinaNome || 'conhecimentos-gerais');
  const timestamp = Date.now();

  blocos.forEach((bloco, idx) => {
    let numeroOriginal = idx + 1;
    let conteudo = bloco;

    const matchNumCabecalho = conteudo.match(/^(?:QUEST[ÃA]O|ITEM|Q\.?)\s*0?(\d{1,3})\s*[:.)-]*\s*/i);
    if (matchNumCabecalho) {
      numeroOriginal = parseInt(matchNumCabecalho[1], 10);
      conteudo = conteudo.slice(matchNumCabecalho[0].length).trim();
    } else {
      const matchNumSimples = conteudo.match(/^0?(\d{1,3})\s*[.)-]\s+/);
      if (matchNumSimples) {
        numeroOriginal = parseInt(matchNumSimples[1], 10);
        conteudo = conteudo.slice(matchNumSimples[0].length).trim();
      }
    }

    // Extrai gabarito inline se existir no final do bloco (ex.: "Gabarito: C" ou "Resposta: Certo")
    let gabaritoInline: string | undefined;
    const matchGabInline = conteudo.match(
      /(?:^|\n)\s*(?:gabarito(?:\s+oficial)?|resposta)\s*[:=-]\s*(certo|errado|[a-e])\b.*$/im
    );
    if (matchGabInline) {
      const val = matchGabInline[1].toUpperCase();
      gabaritoInline = val === 'CERTO' ? 'C' : val === 'ERRADO' ? 'E' : val;
      conteudo = conteudo.replace(matchGabInline[0], '').trim();
    }

    // Tenta extrair alternativas A..E
    const regexAlt = /(?:^|\n)\s*(?:\(([A-E])\)|([A-E])\s*[).:-])\s+([\s\S]*?)(?=(?:\n\s*(?:\([A-E]\)|[A-E]\s*[).:-])\s+)|$)/g;
    const alternativas: QuestaoAlternativa[] = [];
    let primeiroIndiceAlt = -1;
    let mAlt: RegExpExecArray | null;

    while ((mAlt = regexAlt.exec(conteudo)) !== null) {
      if (primeiroIndiceAlt === -1) primeiroIndiceAlt = mAlt.index;
      const letra = (mAlt[1] || mAlt[2]).toUpperCase();
      const texto = mAlt[3].replace(/\s+/g, ' ').trim();
      if (texto) {
        alternativas.push({ letra, texto });
      }
    }

    const ehCertoErradoExplicito =
      alternativas.length < 2 &&
      (/\(\s*\)\s*certo/i.test(conteudo) ||
        /\bjulgue\s+o\s+item\b/i.test(conteudo) ||
        /\bcerto\s*(?:\/|ou|\n)\s*errado\b/i.test(conteudo));

    let enunciado = conteudo;
    let formato: 'MULTIPLA_ESCOLHA' | 'CERTO_ERRADO' = 'MULTIPLA_ESCOLHA';
    let alternativasFinais: QuestaoAlternativa[] = alternativas;

    if (alternativas.length >= 2) {
      enunciado = conteudo.slice(0, primeiroIndiceAlt).trim();
      formato = 'MULTIPLA_ESCOLHA';
    } else if (ehCertoErradoExplicito) {
      formato = 'CERTO_ERRADO';
      enunciado = conteudo
        .replace(/(?:^|\n)\s*\(\s*\)\s*(?:certo|errado)\s*/gi, '')
        .trim();
      alternativasFinais = [
        { letra: 'C', texto: 'CERTO' },
        { letra: 'E', texto: 'ERRADO' },
      ];
    } else {
      // Fallback para item sem alternativas detectadas -> trata como Certo/Errado se for sentença declarativa
      formato = 'CERTO_ERRADO';
      alternativasFinais = [
        { letra: 'C', texto: 'CERTO' },
        { letra: 'E', texto: 'ERRADO' },
      ];
    }

    if (!enunciado || enunciado.length < 10) return;

    const gabaritoFinal =
      gabaritoInline ||
      gabaritoMapa[numeroOriginal] ||
      gabaritoMapa[idx + 1] ||
      alternativasFinais[0].letra;

    questoes.push({
      id: `recorte-${slugify(meta.banca)}-${meta.ano}-${numeroOriginal}-${timestamp}-${idx}`,
      tipo: 'REAL',
      concursoAlvo: [meta.concursoAlvo],
      formato,
      banca: meta.banca.trim() || 'Banca Original',
      concursoOrigem: meta.concursoOrigem.trim() || 'Caderno de Prova Recortado',
      cargoOrigem: meta.cargoOrigem.trim() || 'Cargo Oficial',
      ano: meta.ano || new Date().getFullYear(),
      numeroOriginal,
      disciplinaId,
      disciplinaNome: meta.disciplinaNome.trim() || 'Conhecimentos Gerais',
      topicoId: `recorte-${disciplinaId}`,
      topicoNome: `Recorte Original · ${meta.concursoOrigem || 'Caderno'}`,
      textoBase: idx === 0 ? textoBaseCompartilhado : undefined,
      enunciado,
      alternativas: alternativasFinais,
      gabaritoOficial: gabaritoFinal,
      explicacao: `Questão recortada diretamente do caderno original (${meta.concursoOrigem} - ${meta.banca}, ${meta.ano}, item nº ${numeroOriginal}). Gabarito registrado: ${gabaritoFinal}.`,
      conceitoChave: `Recorte fiel de prova oficial (${meta.banca} · ${meta.ano}).`,
      padraoCobranca: `Estrutura original do caderno ${meta.banca}.`,
      padraoErroExplorado: 'Análise direta dos distratores do caderno oficial.',
      armadilhaIdentificada: 'Verifique a literalidade e os comandos do enunciado original.',
      estrategiaResolucao: 'Use a ferramenta de riscar alternativas para eliminar distratores antes de marcar.',
      nivelDificuldade: 'Médio',
      statusLegislacao: 'VIGENTE',
      fonteOficialUrl: meta.fonteOficialUrl || 'https://www.cebraspe.org.br',
      fonteNome: meta.fonteNome || `Recorte Original · ${meta.concursoOrigem} (${meta.ano})`,
    });
  });

  return questoes;
}

export function mesclarQuestoesComRecortes(
  base: Questao[],
  recortes: Questao[]
): Questao[] {
  const mapa = new Map<string, Questao>();
  for (const q of recortes) {
    mapa.set(q.id, q);
  }
  for (const q of base) {
    if (!mapa.has(q.id)) {
      mapa.set(q.id, q);
    }
  }
  return Array.from(mapa.values());
}

export function filtrarQuestoesParaSimulado(
  todasQuestoes: Questao[],
  filtro: FiltroSimuladoPersonalizado
): Questao[] {
  let filtradas = todasQuestoes.filter((q) => {
    if (filtro.banca !== 'TODAS') {
      const bancaNorm = normalizarNomeBanca(q.banca);
      if (normalizarTexto(bancaNorm) !== normalizarTexto(filtro.banca) && !normalizarTexto(q.banca).includes(normalizarTexto(filtro.banca))) {
        return false;
      }
    }

    if (filtro.provaOrigem !== 'TODAS') {
      const filtroNorm = normalizarTexto(filtro.provaOrigem);
      const origemExata = normalizarTexto(q.concursoOrigem) === filtroNorm;
      const grupoOrigem = normalizarTexto(obterGrupoProvaOrigem(q)) === filtroNorm;
      if (!origemExata && !grupoOrigem) {
        return false;
      }
    }

    if (filtro.ano !== 'TODOS' && String(q.ano) !== filtro.ano) {
      return false;
    }

    if (filtro.formato !== 'TODOS' && q.formato !== filtro.formato) {
      return false;
    }

    if (filtro.disciplinasIds.length > 0 && !filtro.disciplinasIds.includes(q.disciplinaId)) {
      return false;
    }

    if (filtro.tipos.length > 0 && !filtro.tipos.includes(q.tipo)) {
      return false;
    }

    if (
      filtro.somenteIdsSelecionados &&
      filtro.somenteIdsSelecionados.length > 0 &&
      !filtro.somenteIdsSelecionados.includes(q.id)
    ) {
      return false;
    }

    return true;
  });

  if (filtro.ordem === 'ORIGINAL') {
    filtradas = [...filtradas].sort((a, b) => {
      if (a.ano !== b.ano) return b.ano - a.ano;
      if (a.concursoOrigem !== b.concursoOrigem) {
        return a.concursoOrigem.localeCompare(b.concursoOrigem);
      }
      return a.numeroOriginal - b.numeroOriginal;
    });
  } else {
    filtradas = [...filtradas].sort(() => Math.random() - 0.5);
  }

  if (filtro.quantidadeMaxima > 0 && filtradas.length > filtro.quantidadeMaxima) {
    return filtradas.slice(0, filtro.quantidadeMaxima);
  }

  return filtradas;
}
