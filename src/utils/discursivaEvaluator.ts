import { ProvaDiscursivaCaso } from '../data/discursivas';
import { gerarEsqueletoDiscursivaGuiado } from './didaticaDiscursivaEngine';
import { hashStr } from './questionEngineHelpers';
import {
  AvaliacaoDiscursivaIA,
  AvaliacaoDiscursivaOffline,
  DiagnosticoCriterioOffline,
  RegistroDiscursivaSalva,
  StatusCriterioDiscursiva,
} from '../types/autonomy';

const CONECTIVOS_DISCURSIVOS = [
  'portanto',
  'ademais',
  'outrossim',
  'contudo',
  'entretanto',
  'todavia',
  'no entanto',
  'nesse sentido',
  'nessa perspectiva',
  'sob essa otica',
  'diante disso',
  'por conseguinte',
  'logo',
  'dessa forma',
  'desse modo',
  'alem disso',
  'conforme',
  'nos termos',
  'a luz de',
  'em suma',
  'por fim',
  'primeiramente',
  'inicialmente',
  'quanto ao',
  'no que tange',
  'em relacao',
  'conquanto',
  'embora',
  'visto que',
  'uma vez que',
];

const COLOQUIALISMOS_ALERTA = [
  'a gente',
  'tipo assim',
  'meio que',
  'pra',
  'ta ',
  'tava',
  'coisa',
  'negocio',
  'com certeza',
  'na verdade',
  'hoje em dia',
];

const STOPWORDS_PT = new Set([
  'para', 'como', 'pelo', 'pela', 'pelos', 'pelas', 'com', 'sem', 'dos', 'das',
  'nos', 'nas', 'uma', 'uns', 'umas', 'que', 'por', 'mais', 'menos', 'muito',
  'sobre', 'entre', 'apos', 'antes', 'deve', 'devem', 'pode', 'podem', 'sendo',
  'seja', 'sejam', 'isso', 'este', 'esta', 'estes', 'estas', 'esse', 'essa',
  'aquele', 'aquela', 'quando', 'onde', 'qual', 'quais', 'caso', 'forma',
  'meio', 'parte', 'ainda', 'tambem', 'apenas', 'somente', 'assim', 'mesmo',
  'mesma', 'outro', 'outra', 'todos', 'todas', 'cada', 'seus', 'suas', 'seu',
  'sua', 'nao', 'sim', 'mas', 'porque', 'pois', 'como', 'segundo', 'conforme',
  'termos', 'artigo', 'art', 'lei', 'codigo', 'direito', 'processo', 'penal',
  'crime', 'crimes', 'texto', 'resposta', 'esperado', 'padrao', 'quesito',
  'demonstrar', 'identificar', 'explicar', 'citar', 'apontar', 'definir',
  'diferenciar', 'aplicar', 'indicar', 'estruturada', 'redacao', 'clareza',
  'depois', 'durante', 'desde', 'sempre', 'pontos', 'argumentos',
]);

function normalizar(texto: string): string {
  return texto
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();
}

export function faixaLinhasDiscursiva(caso: ProvaDiscursivaCaso) {
  const faixa = caso.perguntaComando.match(/(?:(\d+)\s+a|até)\s+(\d+)\s+linhas/i);
  const min = faixa ? Number(faixa[1] || 0) : 20;
  const max = faixa ? Number(faixa[2]) : 30;
  const descricao = min ? `${min} a ${max} linhas` : `até ${max} linhas`;
  return { min, max, descricao };
}

function palavras(texto: string): string[] {
  return normalizar(texto).match(/[a-z0-9]+/g) ?? [];
}

// Remove sequências literais mesmo após mudanças de pontuação, caixa ou
// quebras de linha. Termos técnicos isolados continuam valendo.
function excluirTrechos(texto: string[], fontes: string[], tamanho: number) {
  const sequencias = new Set<string>();
  for (const fonte of fontes) {
    const tokens = palavras(fonte);
    for (let i = 0; i <= tokens.length - tamanho; i++) {
      sequencias.add(tokens.slice(i, i + tamanho).join(' '));
    }
  }
  const copiados = new Set<number>();
  for (let i = 0; i <= texto.length - tamanho; i++) {
    if (sequencias.has(texto.slice(i, i + tamanho).join(' '))) {
      for (let j = i; j < i + tamanho; j++) copiados.add(j);
    }
  }
  return texto.filter((_, i) => !copiados.has(i));
}

function analisarAutoria(texto: string, caso: ProvaDiscursivaCaso) {
  const guia = gerarEsqueletoDiscursivaGuiado(caso);
  const tokens = palavras(texto);
  const semGuia = excluirTrechos(tokens, [
    guia.rascunhoBase, caso.contextoCasoPratico, caso.perguntaComando,
    guia.conectivos.flatMap(grupo => grupo.conectivos).join(' '),
    ...caso.criteriosAvaliacao.map(c => c.criterio + ' ' + c.descricao),
    caso.criteriosAvaliacao.map(c => c.criterio).join(' '),
    caso.criteriosAvaliacao.map(c => c.descricao).join(' '),
  ], 7);
  const semEspelho = excluirTrechos(semGuia, [caso.padraoRespostaOficial], 10);
  const copiaEspelho = semEspelho.length < semGuia.length * 0.5;
  const autorais = semGuia.filter(p => /^[a-z]{2,}$/.test(p));
  const insuficiente = autorais.length < 25 || new Set(autorais).size < 15;
  let impedimento: string | null = null;
  if (copiaEspelho) {
    impedimento = 'O texto reproduz o espelho. Use a cobertura apenas para comparação e escreva uma resposta própria para concluir.';
  } else if (insuficiente) {
    impedimento = 'Desenvolva ao menos 25 palavras próprias e variadas. Explique a regra, aplique-a aos fatos e indique a consequência.';
  }
  return { semGuia, impedimento, insuficiente, temTrechosGuiados: semGuia.length < tokens.length };
}

function extrairTermosTecnicos(fonte: string): string[] {
  const norm = normalizar(fonte);
  const normas = norm.match(/\b(?:(?:art(?:igo)?\.?|sumula(?: vinculante)?|sv|tema|adpf|adi|adc)\s*\d+(?:-[a-z])?|\d{1,2}\.\d{3}(?:\/\d{2,4})?|\d+\/\d+|\d+\s*(?:h(?:oras)?|dias|anos))\b/g) ?? [];
  const conceitos = (norm.match(/[a-z]{5,}/g) ?? []).filter(p => !STOPWORDS_PT.has(p));
  const siglas = (fonte.match(/\b[A-Z]{2,5}\b/g) ?? []).map(normalizar);
  return [...new Set([...normas, ...siglas, ...conceitos])].slice(0, 14);
}

function chaveTermo(termo: string) {
  return termo.replace(/\bartigo\b/g, 'art').replace(/\bhoras\b/g, 'h')
    .replace(/(\d \d{3} )(?:19|20)(\d\d)\b/g, '$1$2');
}

function verificarTermoPresente(texto: string, termo: string): boolean {
  const chave = chaveTermo(palavras(termo).join(' '));
  if (texto.includes(' ' + chave + ' ')) return true;
  if (!/^[a-z]{5,}$/.test(chave)) return false;
  const singular = chave.replace(/oes$/, 'ao').replace(/s$/, '');
  const plural = singular.endsWith('ao') ? singular.slice(0, -2) + 'oes' : singular + 's';
  return texto.includes(' ' + singular + ' ') || texto.includes(' ' + plural + ' ');
}

export interface DiagnosticoDiscursiva extends AvaliacaoDiscursivaOffline {
  impedimento: string | null;
  versao: number;
  notasManuais?: number[];
}

function versaoDaResposta(caso: ProvaDiscursivaCaso, texto: string) {
  return hashStr(JSON.stringify([
    caso.id, caso.criteriosAvaliacao, caso.perguntaComando, caso.padraoRespostaOficial, texto,
  ]));
}

export function correcaoAtual(
  caso: ProvaDiscursivaCaso,
  texto: string,
  offline: DiagnosticoDiscursiva | null,
  sinal?: AbortSignal
) {
  return !!offline && !offline.impedimento && !!texto.trim() && !sinal?.aborted &&
    offline.versao === versaoDaResposta(caso, texto);
}

export function recompensaDiscursiva(caso: ProvaDiscursivaCaso, historico: { descricao: string }[]) {
  const marca = `Discursiva concluída [${caso.id}]`;
  const legado = `Discursiva Concluída: "${caso.titulo.slice(0, 35)}..."`;
  const recebeu = historico.some(item => item.descricao.startsWith(marca) || item.descricao.startsWith(legado));
  return recebeu ? null : `${marca} ${caso.titulo}`;
}

export function avaliarDiscursivaOffline(
  textoOriginal: string,
  caso: ProvaDiscursivaCaso
): DiagnosticoDiscursiva {
  const textoLimpo = textoOriginal.trim();
  const { semGuia, impedimento: avisoAutoria, insuficiente, temTrechosGuiados } = analisarAutoria(textoLimpo, caso);
  const textoNorm = chaveTermo(' ' + semGuia.join(' ') + ' ');
  const contagemPalavras = textoLimpo ? textoLimpo.split(/\s+/).length : 0;
  const contagemLinhasEstimada = contagemPalavras === 0 ? 0 : Math.max(1, Math.round(contagemPalavras / 9));
  const contagemParagrafos = textoLimpo.split(/\n+/).filter(p => p.trim()).length;
  const faixa = faixaLinhasDiscursiva(caso);
  const adequacaoExtensao =
    contagemLinhasEstimada < faixa.min ? 'ABAIXO' : contagemLinhasEstimada > faixa.max ? 'ACIMA' : 'IDEAL';
  const conectivosEncontrados = CONECTIVOS_DISCURSIVOS.filter(c => textoNorm.includes(' ' + c + ' '));

  // Repetições lexicais excessivas (>= 4 vezes para palavras relevantes >= 5 letras)
  const freqPalavras = new Map<string, number>();
  (textoNorm.match(/[a-z]{5,}/g) || []).forEach((p) => {
    if (!STOPWORDS_PT.has(p)) {
      freqPalavras.set(p, (freqPalavras.get(p) || 0) + 1);
    }
  });
  const palavrasRepetidas = Array.from(freqPalavras.entries())
    .filter(([, count]) => count >= 4)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6)
    .map(([palavra, ocorrencias]) => ({ palavra, ocorrencias }));

  // Alertas linguísticos e estruturais
  const alertasLinguisticos: string[] = [];
  let desviosEstruturaisEstimados = 0;
  if (temTrechosGuiados) {
    alertasLinguisticos.push('Trechos do roteiro, do enunciado ou da grade foram descontados da busca de termos. Substitua-os pela sua análise.');
  }
  if (adequacaoExtensao !== 'IDEAL') {
    alertasLinguisticos.push(`Extensão estimada em ${contagemLinhasEstimada} linhas. Ajuste o texto à referência de ${faixa.descricao}.`);
    desviosEstruturaisEstimados += 1;
  }

  if (contagemParagrafos < 3 && contagemPalavras >= 60) {
    alertasLinguisticos.push('Pouca divisão paragrafal: separe o texto em pelo menos 3 parágrafos (um por quesito ou introdução/desenvolvimento/conclusão).');
    desviosEstruturaisEstimados += 1;
  }

  if (conectivosEncontrados.length < 2 && contagemPalavras >= 60) {
    alertasLinguisticos.push('Baixa diversidade de conectivos coesivos. Use marcadores como "nesse sentido", "ademais", "contudo" e "portanto".');
    desviosEstruturaisEstimados += 1;
  }

  const coloquialismosDetectados = COLOQUIALISMOS_ALERTA.filter((col) =>
    new RegExp(`\\b${col.trim()}\\b`, 'i').test(textoNorm)
  );
  if (coloquialismosDetectados.length > 0) {
    alertasLinguisticos.push(
      `Expressões informais detectadas (${coloquialismosDetectados.join(', ')}): prefira registro técnico-jurídico impessoal.`
    );
    desviosEstruturaisEstimados += coloquialismosDetectados.length;
  }

  const frasesLongas = textoLimpo
    .split(/[.!?]+/)
    .map((f) => f.trim())
    .filter((f) => f.split(/\s+/).length > 48);
  if (frasesLongas.length > 0) {
    alertasLinguisticos.push(
      `${frasesLongas.length} período(s) muito longo(s) (>48 palavras). Quebre períodos extensos para evitar perda de clareza.`
    );
    desviosEstruturaisEstimados += 1;
  }

  if (palavrasRepetidas.length >= 3) {
    alertasLinguisticos.push(
      `Repetições frequentes detectadas (${palavrasRepetidas
        .slice(0, 3)
        .map((r) => `"${r.palavra}" (${r.ocorrencias}x)`)
        .join(', ')}). Utilize sinônimos ou pronomes referenciais.`
    );
    desviosEstruturaisEstimados += 1;
  }

  const pesoTotalMaximo = caso.criteriosAvaliacao.reduce((acc, c) => acc + c.pesoMaximo, 0);
  const espelho = chaveTermo(' ' + palavras(caso.padraoRespostaOficial).join(' ') + ' ');
  const termosTema = extrairTermosTecnicos(caso.padraoRespostaOficial);
  const conceitosDoTema = extrairTermosTecnicos(
    `${caso.titulo.replace(/^Redação[^:]*:/, '')} ${caso.padraoRespostaOficial.replace(/^[^:\n]{0,30}:/, '')}`
  );
  const temIndicioTematico = termosTema.filter(t => verificarTermoPresente(textoNorm, t)).length >= 2;
  if (!insuficiente && !temIndicioTematico) {
    alertasLinguisticos.push('Pouca correspondência com o espelho. Retome um fato do enunciado e justifique a solução proposta.');
  }
  const diagnosticoCriterios: DiagnosticoCriterioOffline[] = caso.criteriosAvaliacao.map(
    (crit, idx) => {
      const formal = /estrutura|coesao|progressao|clareza|gramat|^norma\b|dominio da norma|linguagem|vernacula/.test(
        normalizar(crit.criterio)
      );
      let encontrados: string[];
      let faltantes: string[];
      let ratio: number;
      if (formal) {
        const sinais = [
          { nome: 'divisão em parágrafos', presente: contagemParagrafos >= 3 },
          { nome: 'conectivos variados', presente: conectivosEncontrados.length >= 2 },
          { nome: faixa.descricao, presente: adequacaoExtensao === 'IDEAL' },
          { nome: 'registro impessoal', presente: coloquialismosDetectados.length === 0 && semGuia.length >= 50 },
        ];
        encontrados = sinais.filter(s => s.presente).map(s => s.nome);
        faltantes = sinais.filter(s => !s.presente).map(s => s.nome);
        ratio = temIndicioTematico ? encontrados.length / sinais.length : 0;
      } else {
        let termos = extrairTermosTecnicos(crit.criterio + ' ' + crit.descricao);
        // Quesito de redação ("tema e tese", "recorte") descreve a qualidade do texto, e não o
        // conteúdo: nenhum aluno escreveria aquelas palavras. Valem os conceitos do próprio tema.
        if (termos.filter((t) => verificarTermoPresente(espelho, t)).length < 2) termos = conceitosDoTema;
        encontrados = termos.filter(t => verificarTermoPresente(textoNorm, t));
        faltantes = termos.filter(t => !encontrados.includes(t));
        // Dê mais peso aos conceitos que a própria resposta de referência usa.
        // Uma ocorrência isolada não basta para considerar um quesito coberto.
        const peso = (t: string) => verificarTermoPresente(espelho, t) ? 2 : 1;
        const total = termos.reduce((s, t) => s + peso(t), 0);
        const acertos = encontrados.reduce((s, t) => s + peso(t), 0);
        ratio = Math.min(0.9, encontrados.length * 0.35, acertos / Math.max(1, total * 0.75));
      }
      if (insuficiente) ratio = 0;
      const status: StatusCriterioDiscursiva =
        ratio >= 0.7 ? 'COBERTO' : ratio > 0 ? 'PARCIAL' : 'AUSENTE';
      return {
        criterioIndex: idx,
        criterio: crit.criterio,
        pesoMaximo: crit.pesoMaximo,
        notaSugerida: Math.round(crit.pesoMaximo * ratio * 10) / 10,
        status,
        termosEncontrados: encontrados.slice(0, 6),
        termosFaltantes: faltantes.slice(0, 5),
        feedback: formal
          ? `Revise a organização, a pontuação e a concordância. ${crit.descricao}`
          : status === 'COBERTO'
          ? `Confira se os termos aparecem em uma justificativa correta. ${crit.descricao}`
          : `Responda em suas palavras e relacione a conclusão aos fatos. ${crit.descricao}`,
      };
    }
  );

  const notaConteudoEstimada =
    Math.round(diagnosticoCriterios.reduce((acc, d) => acc + d.notaSugerida, 0) * 10) / 10;

  const impedimento = avisoAutoria ?? (notaConteudoEstimada === 0 && !temIndicioTematico
    ? 'Nenhum termo do tema reconhecido. Relacione um conceito do caso a um fato concreto antes de concluir.'
    : null);

  // Ajuste de treino inspirado no Cebraspe. Alertas de estrutura não medem erros gramaticais.
  const tlEfetivo = Math.max(15, contagemLinhasEstimada);
  const penalidadeMicro = contagemPalavras === 0 ? 0 : (2 * desviosEstruturaisEstimados) / tlEfetivo;
  const notaLiquidaCebraspeEstimada = Math.max(
    0,
    Math.round((notaConteudoEstimada - penalidadeMicro) * 10) / 10
  );

  // Indicador legado para os consumidores que comparam a cobertura a 50%.
  const aprovadoEstimado = notaLiquidaCebraspeEstimada >= pesoTotalMaximo * 0.5;
  const cobertos = diagnosticoCriterios.filter(d => d.status === 'COBERTO').length;
  const resumoGeral = impedimento ??
    `Indícios de cobertura em ${cobertos} de ${diagnosticoCriterios.length} quesitos. Compare cada argumento com o espelho e confira fatos, regras e exceções.`;

  return {
    versao: versaoDaResposta(caso, textoOriginal),
    impedimento,
    contagemPalavras,
    contagemLinhasEstimada,
    contagemParagrafos,
    adequacaoExtensao,
    conectivosEncontrados,
    palavrasRepetidas,
    alertasLinguisticos,
    diagnosticoCriterios,
    notaConteudoEstimada,
    pesoTotalMaximo,
    desviosEstruturaisEstimados,
    notaLiquidaCebraspeEstimada,
    aprovadoEstimado,
    resumoGeral,
  };
}

export function parecerValido(ia: AvaliacaoDiscursivaIA | undefined, maximo: number): ia is AvaliacaoDiscursivaIA {
  return !!ia && Number.isFinite(ia.notaFinalSugerida) && ia.notaFinalSugerida >= 0 &&
    ia.notaFinalSugerida <= maximo && typeof ia.parecerExaminador === 'string' &&
    [ia.pontosFortes, ia.lacunasConteudo, ia.sugestoesReescrita].every(
      lista => Array.isArray(lista) && lista.every(item => typeof item === 'string')
    );
}

// O histórico antigo não garante que o parecer pertence à versão salva.
// Recalcule a cobertura e só recupere ajustes e IA com o vínculo confirmado.
export function restaurarCorrecao(caso: ProvaDiscursivaCaso, registro: RegistroDiscursivaSalva) {
  const offline = avaliarDiscursivaOffline(registro.texto, caso);
  const anterior = registro.avaliacaoOffline as Partial<DiagnosticoDiscursiva>;
  if (offline.impedimento || caso.id !== registro.casoId || anterior.versao !== offline.versao) {
    return { offline, ia: undefined };
  }
  const notas = anterior.notasManuais;
  if (Array.isArray(notas) && notas.length === caso.criteriosAvaliacao.length &&
      notas.every((n, i) => Number.isFinite(n) && n >= 0 && n <= caso.criteriosAvaliacao[i].pesoMaximo)) {
    offline.notasManuais = notas;
  }
  const ia = parecerValido(registro.avaliacaoIA, offline.pesoTotalMaximo) ? registro.avaliacaoIA : undefined;
  return { offline, ia };
}

export function notaDaCorrecao(offline: DiagnosticoDiscursiva, ia?: AvaliacaoDiscursivaIA) {
  if (offline.notasManuais) {
    return Math.round(offline.notasManuais.reduce((s, n) => s + n, 0) * 10) / 10;
  }
  return ia?.notaFinalSugerida ?? offline.notaLiquidaCebraspeEstimada;
}
