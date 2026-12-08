import { ProvaDiscursivaCaso } from '../data/discursivas';
import {
  AvaliacaoDiscursivaOffline,
  DiagnosticoCriterioOffline,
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
]);

function normalizar(texto: string): string {
  return texto
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();
}

function extrairTermosTecnicos(fonte: string): string[] {
  const norm = normalizar(fonte);
  const termos = new Set<string>();

  // 1. Dispositivos legais, súmulas, números de leis e artigos (altíssimo valor)
  const regexNormas =
    /\b(?:art\.?\s*\d+(?:-[a-z])?|sumula(?:\s+vinculante)?\s*\d+|sv\s*\d+|tema\s*\d+|adpf\s*\d+|adi\s*\d+|adc\s*\d+|\d{1,2}\.\d{3}\/?\d{0,4}|res\.?\s*\d+\/?\d{0,4}|24\s*h(?:oras)?|30\s*dias|40%|1\/3|20\s*a\s*40)\b/g;
  const normas = norm.match(regexNormas) || [];
  normas.forEach((n) => {
    const limpo = n.replace(/\s+/g, ' ').trim();
    if (limpo.length >= 3) termos.add(limpo);
  });

  // 2. Palavras conceituais relevantes (>= 5 letras, fora de stopwords)
  const palavras = norm.match(/[a-z0-9-]{5,}/g) || [];
  for (const p of palavras) {
    if (!STOPWORDS_PT.has(p) && !/^\d+$/.test(p)) {
      termos.add(p);
    }
  }

  return Array.from(termos).slice(0, 14);
}

function verificarTermoPresente(textoNorm: string, termo: string): boolean {
  if (textoNorm.includes(termo)) return true;
  // Trata variações de "art. 121-a" vs "artigo 121-a" ou "121-a"
  const numMatch = termo.match(/(\d+(?:-[a-z])?)/);
  if (termo.startsWith('art') && numMatch) {
    const num = numMatch[1];
    const re = new RegExp(`(?:art\\.?|artigo)\\s*${num}\\b`, 'i');
    return re.test(textoNorm);
  }
  if (termo.startsWith('sumula') && numMatch) {
    const num = numMatch[1];
    return new RegExp(`(?:sumula|sv)[^0-9]{0,16}${num}\\b`, 'i').test(textoNorm);
  }
  // Radical aproximado para plural/conjugação (palavras >= 7 letras)
  if (termo.length >= 7 && !termo.includes(' ')) {
    const radical = termo.slice(0, Math.min(termo.length - 2, 7));
    return textoNorm.includes(radical);
  }
  return false;
}

export function avaliarDiscursivaOffline(
  textoOriginal: string,
  caso: ProvaDiscursivaCaso
): AvaliacaoDiscursivaOffline {
  const textoLimpo = textoOriginal.trim();
  const textoNorm = normalizar(textoLimpo);

  const palavrasRaw = textoLimpo === '' ? [] : textoLimpo.split(/\s+/).filter(Boolean);
  const contagemPalavras = palavrasRaw.length;
  const contagemLinhasEstimada = contagemPalavras === 0 ? 0 : Math.max(1, Math.round(contagemPalavras / 9));
  const paragrafos = textoLimpo
    ? textoLimpo
        .split(/\n+/)
        .map((p) => p.trim())
        .filter((p) => p.length > 0)
    : [];
  const contagemParagrafos = paragrafos.length;

  const adequacaoExtensao: 'ABAIXO' | 'IDEAL' | 'ACIMA' =
    contagemLinhasEstimada < 20 ? 'ABAIXO' : contagemLinhasEstimada > 30 ? 'ACIMA' : 'IDEAL';

  // Conectivos encontrados
  const conectivosEncontrados = CONECTIVOS_DISCURSIVOS.filter((c) => textoNorm.includes(c));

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

  if (contagemPalavras < 80) {
    alertasLinguisticos.push('Texto muito curto: desenvolva todos os quesitos com fundamentação legal (meta: 180 a 270 palavras / 20 a 30 linhas).');
    desviosEstruturaisEstimados += 2;
  } else if (adequacaoExtensao === 'ABAIXO') {
    alertasLinguisticos.push(`Extensão abaixo da faixa ideal (~${contagemLinhasEstimada} linhas). Busque atingir entre 20 e 30 linhas.`);
    desviosEstruturaisEstimados += 1;
  } else if (adequacaoExtensao === 'ACIMA') {
    alertasLinguisticos.push(`Extensão acima do limite padrão da folha de 30 linhas (~${contagemLinhasEstimada} linhas). Seja mais conciso.`);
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

  // Avaliação por critério do espelho oficial
  const pesoTotalMaximo = caso.criteriosAvaliacao.reduce((acc, c) => acc + c.pesoMaximo, 0);

  const diagnosticoCriterios: DiagnosticoCriterioOffline[] = caso.criteriosAvaliacao.map(
    (crit, idx) => {
      const ehCriterioFormal = /estrutura|coesao|clareza|gramat|norma|linguagem/i.test(
        normalizar(crit.criterio)
      );

      if (ehCriterioFormal) {
        let ratioFormal = 0;
        if (contagemPalavras >= 140 && contagemParagrafos >= 3 && conectivosEncontrados.length >= 3 && coloquialismosDetectados.length === 0) {
          ratioFormal = 1;
        } else if (contagemPalavras >= 80 && contagemParagrafos >= 2) {
          ratioFormal = 0.65;
        } else if (contagemPalavras >= 30) {
          ratioFormal = 0.35;
        }
        const notaSugerida = Math.round(crit.pesoMaximo * ratioFormal * 10) / 10;
        const status: StatusCriterioDiscursiva =
          ratioFormal >= 0.8 ? 'COBERTO' : ratioFormal >= 0.4 ? 'PARCIAL' : 'AUSENTE';
        return {
          criterioIndex: idx,
          criterio: crit.criterio,
          pesoMaximo: crit.pesoMaximo,
          notaSugerida,
          status,
          termosEncontrados: conectivosEncontrados.slice(0, 5),
          termosFaltantes:
            status === 'COBERTO' ? [] : ['3+ parágrafos equilibrados', 'conectivos técnicos', '20–30 linhas'],
          feedback:
            status === 'COBERTO'
              ? 'Estrutura paragrafal, coesão e registro formal adequados ao padrão de banca.'
              : 'Amplie a divisão por parágrafos, diversidade de conectivos e mantenha entre 20 e 30 linhas.',
        };
      }

      // Critério de conteúdo: extrai termos do próprio critério + descrição
      const termosCrit = extrairTermosTecnicos(`${crit.criterio} ${crit.descricao}`);
      const encontrados = termosCrit.filter((t) => verificarTermoPresente(textoNorm, t));
      const faltantes = termosCrit.filter((t) => !verificarTermoPresente(textoNorm, t));

      const cobertura = termosCrit.length > 0 ? encontrados.length / termosCrit.length : 0;

      let ratio = 0;
      let status: StatusCriterioDiscursiva = 'AUSENTE';
      if (contagemPalavras < 25) {
        ratio = 0;
        status = 'AUSENTE';
      } else if (cobertura >= 0.52) {
        ratio = 1;
        status = 'COBERTO';
      } else if (cobertura >= 0.24) {
        ratio = 0.55;
        status = 'PARCIAL';
      } else {
        ratio = cobertura > 0 ? 0.2 : 0;
        status = 'AUSENTE';
      }

      const notaSugerida = Math.round(crit.pesoMaximo * ratio * 10) / 10;

      return {
        criterioIndex: idx,
        criterio: crit.criterio,
        pesoMaximo: crit.pesoMaximo,
        notaSugerida,
        status,
        termosEncontrados: encontrados.slice(0, 6),
        termosFaltantes: faltantes.slice(0, 5),
        feedback:
          status === 'COBERTO'
            ? 'Quesito abordado com boa aderência conceitual e fundamentação prevista no espelho.'
            : status === 'PARCIAL'
            ? 'Quesito respondido parcialmente. Faltou aprofundar dispositivos ou conceitos-chave do espelho.'
            : 'Quesito não identificado ou muito superficial. Revise o espelho oficial e inclua a base legal.',
      };
    }
  );

  const notaConteudoEstimada =
    Math.round(diagnosticoCriterios.reduce((acc, d) => acc + d.notaSugerida, 0) * 10) / 10;

  // Fórmula CEBRASPE: NPD = NC - 2 * (NE / TL)
  const tlEfetivo = Math.max(15, contagemLinhasEstimada);
  const penalidadeMicro = contagemPalavras === 0 ? 0 : (2 * desviosEstruturaisEstimados) / tlEfetivo;
  const notaLiquidaCebraspeEstimada = Math.max(
    0,
    Math.round((notaConteudoEstimada - penalidadeMicro) * 10) / 10
  );

  const notaCorte = pesoTotalMaximo * 0.5;
  const aprovadoEstimado = notaLiquidaCebraspeEstimada >= notaCorte;

  const cobertos = diagnosticoCriterios.filter((d) => d.status === 'COBERTO').length;
  const resumoGeral =
    contagemPalavras === 0
      ? 'Escreva seu rascunho na folha ao lado para receber o diagnóstico completo.'
      : aprovadoEstimado
      ? `Bom desempenho offline: ${cobertos}/${diagnosticoCriterios.length} quesitos plenamente cobertos. Revise os termos faltantes para buscar nota máxima.`
      : `Abaixo da nota de corte estimada (${notaCorte.toFixed(1)} pts). Reforce os quesitos marcados como Ausentes ou Parciais e cite os artigos/súmulas do espelho.`;

  return {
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
