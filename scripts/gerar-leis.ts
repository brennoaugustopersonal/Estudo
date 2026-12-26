/**
 * Baixa a legislação consolidada da Câmara dos Deputados e grava o texto integral
 * em src/data/leis/<id>.json, mais o índice com data da última alteração.
 * Fonte com endereço completo é do Planalto, usado quando a lei não está na coleção da Câmara.
 * Fonte em PDF é a consolidação da Assembleia Legislativa do Tocantins (precisa do pdftotext).
 *
 *   npm run gerar:leis            todas as leis do catálogo
 *   npm run gerar:leis -- cp lep  só as informadas
 *   LEIS_CACHE=/pasta             reaproveita os HTML já baixados
 */
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { CATALOGO_LEIS, enderecoDaLei } from '../src/data/leis/catalogo';
import type { ArtigoIntegral, IndiceLei, LeiIntegral, ParagrafoLei } from '../src/data/leis/tipos';
import { LEITORES, type Linha } from './leis-estaduais';

const DESTINO = join(import.meta.dirname, '../src/data/leis');
const CACHE = process.env.LEIS_CACHE;
/** Leis que o município só publica em imagem: a transcrição foi conferida com o documento oficial. */
const TRANSCRITAS = join(import.meta.dirname, 'leis-digitalizadas');

const ENTIDADES: Record<string, string> = { nbsp: ' ', amp: '&', lt: '<', gt: '>', quot: '"', ordm: 'º', ordf: 'ª', sect: '§', ndash: '–', mdash: '—', ldquo: '“', rdquo: '”', lsquo: '‘', rsquo: '’', deg: '°' };
const decodificar = (t: string) =>
  t
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
    .replace(/&([a-z]+);/gi, (tudo, nome) => {
      if (ENTIDADES[nome]) return ENTIDADES[nome];
      const acento = /^([a-z])(acute|grave|circ|tilde|cedil|uml)$/i.exec(nome);
      if (!acento) return tudo;
      const marca = { acute: '\u0301', grave: '\u0300', circ: '\u0302', tilde: '\u0303', cedil: '\u0327', uml: '\u0308' }[acento[2].toLowerCase()]!;
      return (acento[1] + marca).normalize('NFC');
    });

export const limpar = (html: string) =>
  decodificar(html.replace(/<br\s*\/?>/gi, ' ').replace(/<[^>]+>/g, ''))
    .replace(/[\u00a0\s]+/g, ' ')
    .replace(/ ([,;.:])(?=\s|$)/g, '$1')
    .trim();

/** Anotações da consolidação: "(Inciso acrescido pela Lei nº …, de d/m/aaaa)". */
const INICIO_NOTA =
  '(?:[“"]?Caput[”"]?|Artigo|Parágrafo|Inciso|Alínea|Item|Pena|Express[ãõ]|Rubrica|Nome jurídico|Nomen|Título|Capítulo|Seção|Subseção|Livro|Parte|Vide|Primitivo|Dispositivo|Redação|Número|Denominação|Epígrafe|Ementa|Norma|Com |Em vigor|Regulamentad|Retificad|Artigos|Parágrafos|Incisos|Alíneas|Penas|Anexo|Tabela|Nova redação|Acrescid|Texto|Valor|Valores|Revogad[oa]s? (?:pel|a partir|tacit)|Suspens|Declarad|Lei (?:nº|publicada)|Prazo|Ver |Unidade|Item|Subitem|Quadro|Transformad|Renumerad|Eficácia|Execução suspensa)';
const DENTRO = '(?:[^()]|\\([^()]*\\))*';
const NOTA = new RegExp(`\\(\\s*(?:${INICIO_NOTA}${DENTRO}|[A-ZÀ-Ú]${DENTRO}(?:acrescid|redação dada|renumerad)${DENTRO})\\)`, 'g');
const NORMA =
  /(Lei Complementar|Lei|Emenda Constitucional|Emenda à Lei Orgânica|Decreto-Lei|Decreto|Medida Provisória|Resolução[^,]*?)\s+n[ºo°]s?\s*([\d.]+)(?:\/(\d{4}))?(?:,\s*de\s*(?:\d{1,2}[ºo°]?\/\d{1,2}\/)?(\d{4}))?/g;
const SIGLA: Record<string, string> = { 'Lei Complementar': 'LC', Lei: 'Lei', 'Emenda Constitucional': 'EC', 'Emenda à Lei Orgânica': 'ELO', 'Decreto-Lei': 'DL', Decreto: 'Decreto', 'Medida Provisória': 'MP' };

const RE_DERRUBADO = /declarad[oa]s? (?:\S+ )?inconstituciona(?:l|is)|execu[çc][ãa]o suspensa/i;
const semVirgulaFinal = (t: string) => t.replace(/[\s,;.]+$/, '');

/** O que o STF derrubou (ou o Senado suspendeu) continua no texto da consolidação: a nota tem de dizer. */
function resumirDecisao(notas: string[]): string | undefined {
  const partes = notas.filter((n) => RE_DERRUBADO.test(n)).map((n) => {
    const acoes = [...n.matchAll(/\b(ADI|ADC|ADPF|ADO)[Nn]?s?\b[ \-]*(?:n[ºo°]s?\.? ?)?(\d[\d.]*)/gi)].map((m) => `${m[1].toUpperCase()} ${semVirgulaFinal(m[2]).replace(/^(\d)(\d{3})$/, '$1.$2')}`);
    const senado = /execu[çc][ãa]o suspensa/i.test(n) ? /Resolu[çc][ãa]o (?:do Senado Federal )?(?:n\S* )?(\d+),? de (?:\S+\/ ?)?(\d{4})/i.exec(n) : null;
    const outras = new Set(acoes).size > 1 || /pelas ADI/.test(n) ? ' e outras' : '';
    const base = senado ? `Resolução do Senado ${senado[1]}/${senado[2]}` : acoes[0] ? acoes[0] + outras : '';
    const trechos = /express[õã]|locu[çc]/i.test(n) ? [...n.matchAll(/[“"]([^“”"]{4,})[”"]/g)].map((m) => `“${semVirgulaFinal(m[1])}”`).filter((t) => !/^“caput”$/i.test(t)) : [];
    const quem = senado ? 'Execução suspensa pelo Senado' : 'Inconstitucional, segundo o STF';
    const trecho = trechos.length ? `, só no trecho ${trechos.join(' e ')}` : '';
    return `${quem}${trecho}${base ? ` (${base})` : ''}`;
  });
  return partes.length ? [...new Set(partes)].join('; ') : undefined;
}

function resumirNota(notas: string[]): string | undefined {
  const decisao = resumirDecisao(notas);
  // A nota do que foi incluído e depois derrubado traz as duas informações.
  const norma = resumirNorma(notas.map((n) => (RE_DERRUBADO.test(n) ? n.replace(/(?:,? e )?(?:,? com )?(?:declarad|execu[çc][ãa]o suspensa)[\s\S]*$/i, ')') : n)));
  // A mesma ação não aparece duas vezes na nota.
  const acao = /\((A\w+) ([\d.]+)/.exec(decisao ?? '')?.[2];
  const resto = norma?.split(' · ').filter((n) => !(acao && n.startsWith('Ver ') && n.includes(acao))).join(' · ');
  return [decisao, resto].filter(Boolean).join(' · ') || undefined;
}

function resumirNorma(notas: string[]): string | undefined {
  const texto = notas.join(' ');
  const vides = [...texto.matchAll(/V ?ide ((?:ADI[Nn]?s?|ADC|ADPF|ADO|Súmula)\b[^()]*)/g)].map((m) => m[1]);
  // "ADI 6050", "ADIn nº 4.277/2009, publicada…": só a ação e o número.
  const acoes = vides.flatMap((v) => {
    let tipo = 'ADI';
    return [...v.replace(/,? cujas? .*|,? publicad.*|,? p\. .*/i, '').matchAll(/(ADI|ADC|ADPF|ADO|Súmula(?: Vinculante)?)|(\d[\d.]*(?:-\d)?)(?:\/\d{4})?/gi)].flatMap((m) => {
      if (m[1]) tipo = m[1].replace(/^ad\w+$/i, (x) => x.toUpperCase());
      return m[1] ? [] : [`${tipo} ${semVirgulaFinal(m[2]).replace(/^(\d)(\d{3})$/, '$1.$2')}`];
    });
  });
  const unicas = [...new Set(acoes)];
  const ver = unicas.length ? `Ver ${unicas.join(', ').replace(/, ([^,]*)$/, ' e $1')}` : undefined;
  const norma = resumirAlteracao(notas);
  return [ver, norma].filter(Boolean).join(' · ') || undefined;
}

function resumirAlteracao(notas: string[]): string | undefined {
  const texto = notas.join(' ');
  const citadas = [...texto.matchAll(NORMA)]
    .map((m) => ({ nome: `${SIGLA[m[1]] ?? m[1]} ${m[2]}`, ano: Number(m[3] ?? m[4] ?? 0), fim: m.index! }))
    .filter((n) => n.ano > 1900 && n.ano < 2100);
  // A medida provisória só é citada quando ela mesma mudou o texto, sem lei de conversão.
  const convertidas = citadas.filter((n) => !n.nome.startsWith('MP'));
  const normas = convertidas.length ? convertidas : citadas;
  if (!normas.length) return undefined;
  // As normas vêm em ordem cronológica: a última é a que deu o texto atual.
  const ultima = normas.reduce((a, b) => (b.ano >= a.ano ? b : a));
  // "revogado pela Medida Provisória X, convertida na Lei Y": o verbo está antes da medida provisória.
  const ateNorma = texto.slice(0, ultima.fim);
  const medida = /convertida[^,;()]*$/i.test(ateNorma) ? ateNorma.lastIndexOf('pela Medida Provisória') : -1;
  const antes = medida > 0 ? ateNorma.slice(0, medida).replace(/a partir de [\d/]+ $/, '') : ateNorma;
  const acao = /revogad[^,;]*$/i.test(antes) ? 'Revogado pela' : /acrescid[^,;]*$/i.test(antes) ? 'Incluído pela' : /redação[^,;]*$/i.test(antes) ? 'Redação da' : /vetad/i.test(antes) ? 'Veto derrubado: texto da' : 'Alterado pela';
  const masculino = /^(DL|Decreto)/.test(ultima.nome);
  return `${masculino ? acao.replace(/pela$/, 'pelo').replace(/da$/, 'do').replace(/na$/, 'no') : acao} ${ultima.nome}/${ultima.ano}`;
}

/** Dispositivo que ficou sem texto na consolidação: diz ao aluno o motivo. */
function situacaoSemTexto(notas: string[]): string {
  const texto = notas.join(' ');
  if (/não recepcionad/i.test(texto)) return '(Não recepcionado pela Constituição, segundo o STF)';
  if (/inconstitucional/i.test(texto)) return '(Declarado inconstitucional pelo STF)';
  if (/não mantid/i.test(texto)) return '(Não mantido na conversão da medida provisória em lei)';
  if (/^\(Vide (?:Lei|Emenda)/i.test(texto) && !/revogad|acrescid|redação/i.test(texto)) return '(Acréscimo com vigência própria: confira na norma indicada)';
  return '(Revogado)';
}

const ARTIGO = /^Arts?\s?\.?\s*(\d[\d.]*(?:[ºo°]? [ae] \d(?:[\d.]*\d)?)?)\s*([ºo°])?\s*((?:-(?:[A-Z]{1,2}|\s[A-Z]{1,2}(?=\s*(?:[.\-–(]|$)))(?![a-zà-ú]))+)?\s*[.\-–]?\s*/;
const TITULO = /^(PARTE|LIVRO|T[ÍI]TULO|CAP[ÍI]TULO|SE[ÇC][ÃA]O|SUBSE[ÇC][ÃA]O|DISPOSI[ÇC][ÕO]ES|ANEXO|P\s?A\s?R\s?T\s?E)\b/i;
const NIVEL: [RegExp, number][] = [[/^PARTE/i, 0], [/^LIVRO/i, 1], [/^T[ÍI]TULO/i, 2], [/^CAP/i, 3], [/^SE[ÇC]/i, 4], [/^SUBSE/i, 5]];
const DISPOSITIVO = /^(§|Par[áa]grafo [úu]nico|[IVXLCDM]+\s?(-\s?[A-Z]{1,2}\s?)?[-–—.)]|[a-z]{1,2}(-[A-Z])?\s?[)\-–]|\d{1,2}(\.\d+)*\s?[-–).]|Penas?\b)/;

const lerConsolidada = (corpo: string) =>
  [...corpo.matchAll(/<(p|h\d)\b([^>]*)>([\s\S]*?)<\/\1>/gi)].map((m) => ({ centro: /center/i.test(m[2]), texto: limpar(m[3]) }));

/** Lei nunca alterada só tem a publicação original, com quebras no lugar de parágrafos. */
function lerPublicacaoOriginal(corpo: string) {
  const texto = /<div class="texto">([\s\S]*?)<\/div>/i.exec(corpo)?.[1] ?? '';
  let citando = false;
  return texto
    .split(/<br\s*\/?>|<\/?p\b[^>]*>|<\/center>/i)
    .map((trecho) => ({ centro: /<center/i.test(trecho), texto: limpar(trecho) }))
    .filter(({ texto: t }) => {
      // Redação nova de outra lei: já está no texto atualizado dela.
      const abre = /^[“"]/.test(t);
      const pular = citando || abre;
      if (abre) citando = true;
      if (/[”"](\s*\(NR\))?[.;]?$/.test(t)) citando = false;
      return !pular;
    });
}

/** Tira o texto riscado, que é a redação sem vigência, por tag própria ou por estilo. */
export function semRiscado(html: string) {
  const abertas = new Map<string, boolean[]>();
  let saida = '';
  for (const parte of html.split(/(<[^>]+>)/)) {
    const tag = /^<(\/?)([a-z]\w*)([^>]*)>$/i.exec(parte);
    if (!tag) {
      if (![...abertas.values()].some((pilha) => pilha.includes(true))) saida += parte;
      continue;
    }
    saida += parte;
    const nome = tag[2].toLowerCase();
    if (/^(br|hr|img|meta|link|input)$/.test(nome)) continue;
    const pilha = abertas.get(nome) ?? [];
    if (tag[1]) pilha.pop();
    else {
      // Parágrafo aberto fecha o anterior, mesmo sem a tag de fim.
      if (nome === 'p') pilha.length = 0;
      pilha.push(/^(strike|s|del)$/.test(nome) || /line-through/i.test(tag[3]));
    }
    abertas.set(nome, pilha);
  }
  return saida;
}

/**
 * No Planalto a redação antiga vem riscada e a quebra de linha cai no meio da frase.
 * As anotações são levadas para a forma da Câmara, que o resto do gerador entende.
 */
function lerPlanalto(corpo: string) {
  const linhas: { centro: boolean; texto: string }[] = [];
  let citando = false;
  for (const trecho of semRiscado(corpo).split(/<\/?(?:p|h\d|div|td|tr|table|blockquote|li|ul|ol)\b[^>]*>|<br\s*\/?>/i)) {
    const texto = limpar(trecho)
      // Travessão da codificação antiga que a página publica como caractere de controle.
      .replace(/\u0096|\u0097/g, '–')
      .replace(/ ?\bVig[êe]ncia(?: encerrada)?$|\(?Sem eficácia\)?/g, '')
      .replace(/\bV ide\b/g, 'Vide')
      .replace(/\bADI[Nn]\b/g, 'ADI')
      .replace(/\(\s*(?:Vide\b(?! (?:ADI|ADC|ADPF|ADO)\b)|Vig[êe]ncia|Vig[êe]ncia encerrada|Regulament|Produ[çc][ãa]o de efeitos?|NR|Promulga[çc][ãa]o|Convers[ãa]o|Vig[êe]ncia pr)[^()]*(?:\([^()]*\)[^()]*)*\)/gi, '')
      .replace(/\(\s*Inclu[íi]d[oa]\b/gi, '(Dispositivo acrescido')
      .replace(/\(\s*(?:Reda[çc][ãa]o dada|Renumerad[oa])\b/gi, (m) => `(Dispositivo com ${/renum/i.test(m) ? 'número renumerado' : 'redação dada'}`)
      .replace(/\(\s*Revogad[oa]\b(?: pel[oa])?(?= \S)/gi, '(Dispositivo revogado pela')
      .replace(/((?:§§?|[Aa]rts?\.) ?\d+) ?o\b/g, '$1º')
      .replace(/(§§ [^§]{0,40}?\d)o\b/g, '$1º')
      .replace(/\(?com vigência suspensa pelo Decreto-lei nº 8\.987-A, de 1946\)?/g, '')
      .replace(/^(§ ?\d+)(?= [A-ZÀ-Ú])/, '$1º')
      .replace(/^Artigo (?=\d)/, 'Art. ')
      // "Art. 11 - A receita": o traço separa o texto, não é o artigo 11-A.
      .replace(/^Art\.{0,2} ?(\d+[º°]?) - (?=[A-ZÀ-Ú])/, 'Art. $1. ')
      .replace(/\s+/g, ' ')
      .trim();
    // Só a anotação: o dispositivo revogado já saiu com o texto riscado.
    if (!texto || /^[§º]$/.test(texto) || /^\((?:Dispositivo revogado|Revogado)[^()]*\)\.?$/i.test(texto)) continue;
    // Redação nova de outra lei: já está no texto atualizado dela.
    const pular = citando || /^[“"]/.test(texto);
    if (pular) {
      citando = !/[”"](\s*\(NR\))?\s*[.;]?$/.test(texto) || /^[“"][^”"]*$/.test(texto);
      continue;
    }
    const anterior = linhas.at(-1);
    const continua = anterior && !DISPOSITIVO.test(texto) && !ARTIGO.test(texto) && !TITULO.test(texto) && !/[.;:)]$/.test(anterior.texto) && !TITULO.test(anterior.texto);
    if (continua) anterior.texto += ` ${texto}`;
    else linhas.push({ centro: false, texto });
  }
  return linhas;
}

/**
 * A Assembleia do Tocantins publica a redação nova com "*" e, logo abaixo, a nota e o texto antigo.
 * Fica o texto novo com a nota na forma da Câmara; o antigo, que repete o mesmo rótulo, sai.
 */
function lerPdfTocantins(texto: string) {
  const numeroDeTitulo = /^(?:T[ÍI]TULO|CAP[ÍI]TULO|SE[ÇC][ÃA]O|SUBSE[ÇC][ÃA]O) [IVXL]+$/i;
  const linhas: string[] = [];
  const corpo = texto.slice(texto.search(/^\s*T[ÍI]TULO\s+I\b/m)).split(/^\s*Palácio Araguaia/m)[0];
  for (const bruta of corpo.replace(/\f/g, '\n').split('\n')) {
    // "V-     idade" e "§6o" são variações da mesma marca de inciso e de parágrafo.
    const linha = bruta.replace(/\s+/g, ' ').trim().replace(/^(\*?[IVXL]+) ?[-–] ?/, '$1 - ').replace(/^(\*?§ ?\d+)[ºo]? ?(?=[^\dºo.])/, '$1º ');
    if (!linha || /^\d+$/.test(linha)) continue;
    const semMarca = linha.replace(/^\*/, '');
    const anterior = linhas.at(-1) ?? '';
    if (numeroDeTitulo.test(linha) || linha.startsWith('*') || DISPOSITIVO.test(semMarca) || ARTIGO.test(semMarca)) linhas.push(linha);
    else linhas[linhas.length - 1] += numeroDeTitulo.test(anterior) ? ` — ${linha}` : ` ${linha}`;
  }
  const rotulo = (t: string) => /^\*?(Art\. ?\d+|§ ?\d+|[IVXL]+(?= -))/.exec(t)?.[1].replace(/ /g, '') ?? '';
  const saida: string[] = [];
  const novos = new Set<string>();
  let artigo = '';
  let antigo = false;
  for (const lida of linhas) {
    // Texto vetado que a página risca, e parágrafo revogado que ela ainda transcreve.
    if (/^§ ?3º A remoção do Delegado de Polícia dar-se-á de ofício/.test(lida)) continue;
    const t = lida.replace(/^(§ ?4º) Para fins de pagamento das vantagens.*(\(Revogado pela Lei nº 3\.789)/, '$1 $2');
    const nota = /^\*(?:Art\. ?\d+|In[cx]i[sx]o \S+|§ ?\d+\S*) (?:com redação determinada|acrescentado) pela Lei nº ([\d.]+), de (\d+\/\d+\/\d{4})/.exec(t);
    if (nota) {
      saida[saida.length - 1] += ` (Dispositivo com redação dada pela Lei nº ${nota[1]}, de ${nota[2]})`;
      novos.add(`${artigo}|${rotulo(saida.at(-1)!)}`);
      continue;
    }
    const novo = /^\*?Art\./.test(t) ? rotulo(t) : '';
    if (/^\*Extinto/.test(t)) antigo = true;
    else if (novo && novo !== artigo) {
      artigo = novo;
      antigo = false;
      saida.push(t.replace(/^\*/, ''));
    } else if (!antigo && !novo && (t.startsWith('*') || !novos.has(`${artigo}|${rotulo(t)}`)))
      saida.push(t.replace(/^\*/, '').replace(/\(Revogado pela Lei nº ([\d.]+), de (\S+?)\)\.?$/, '(Dispositivo revogado pela Lei nº $1, de $2)'));
  }
  return saida.map((t) => ({
    centro: false,
    // A consolidação esqueceu a nova redação do art. 3º, dada pelo art. 1º da Lei nº 4.653/2025.
    texto: /^Art\. 3º O exercício de cargo de natureza policial civil/.test(t) ? `${t.replace('incisos de I a VI', 'incisos de I a V')} (Dispositivo com redação dada pela Lei nº 4.653, de 09/04/2025)` : t,
  }));
}

export function converterLei(id: string, html: string, lido?: Linha[]): { lei: LeiIntegral; sobras: string[] } {
  let corpo = html.replace(/<(script|style|head)[\s\S]*?<\/\1>/gi, '');
  // Os dois artigos do decreto-lei que aprova a CLT vêm antes dela e recomeçam a numeração.
  if (id === 'clt') corpo = corpo.slice(corpo.search(/T[ÍI]TULO\s+I\b/));
  const fonte = CATALOGO_LEIS.find((l) => l.id === id)?.fonte ?? '';
  const emPdf = /\.pdf$/i.test(fonte);
  const doPlanalto = !lido && fonte.startsWith('https://') && !emPdf;
  const paragrafos = lido ?? (emPdf ? lerPdfTocantins(html) : doPlanalto ? lerPlanalto(corpo) : /class="textoNorma"/.test(corpo) ? lerPublicacaoOriginal(corpo) : lerConsolidada(corpo));

  const blocos: LeiIntegral['blocos'] = [];
  const sobras: string[] = [];
  let artigo: ArtigoIntegral | undefined;
  let rubrica: ParagrafoLei | undefined;
  let tituloAberto = false;
  let iniciou = false;
  let principal = 0;
  const numeros = paragrafos.map(({ texto }) => Number(ARTIGO.exec(texto)?.[1].split(' ')[0].replace(/\D/g, '') ?? 0));

  for (const [posicao, { centro, texto: lido }] of paragrafos.entries()) {
    const bruto = lido
      .replace(/^(Art\. )l(?=\d)/, '$11')
      .replace(/^Art(?:\.\.)? ?(?=\d)/, 'Art. ')
      .replace(/^(Art\. \d+)([A-Z])(?=\.)/, '$1-$2')
      // Nota sem o parêntese final na página de origem.
      .replace(/ \((?:Parágrafo|Inciso|Artigo|Alínea|Dispositivo)[^()]*(?:acrescid|redação dada)[^()]*$/, '$&)');
    if (!bruto || /^[*_\-–\s.]+$/.test(bruto)) continue;
    const comeco = TITULO.test(bruto) || ARTIGO.test(bruto);
    if (!iniciou && !comeco) continue;
    if (!iniciou && /^PRE[ÂA]MBULO/i.test(bruto)) continue;
    if (/^(Bras[íi]lia|Rio de Janeiro|Congresso Nacional)[,;]/.test(bruto) && artigo) break;
    iniciou = true;

    const notas = bruto.match(NOTA) ?? [];
    const nota = notas.length ? resumirNota(notas) : undefined;
    let texto = bruto.replace(NOTA, '').replace(/ \(\s*\)/g, '').replace(/\s+/g, ' ').replace(/ ([,;.:])(?=\s|$)/g, '$1').replace(/,,+/g, ',').trim().replace(/^\.$/, '');
    for (const m of texto.matchAll(/\([^()]*(?:redação dada|acrescid|revogad)[^()]*\)/gi)) sobras.push(m[0]);

    if (TITULO.test(texto) && texto.length < 200 && !ARTIGO.test(texto)) {
      texto = texto.replace(/\s*\([^()]*(?:\([^()]*\))?[^()]*\)$/, '') || texto;
      // No código do Paraná, "parte" é divisão da seção.
      const nivel = id === 'estatuto-militares-pr' && /^PARTE/.test(texto) ? 5 : NIVEL.find(([re]) => re.test(texto.replace(/^P\s?A\s?R\s?T\s?E/i, 'PARTE')))?.[1] ?? 3;
      blocos.push(nota ? { t: texto, l: nivel, o: nota } : { t: texto, l: nivel });
      tituloAberto = true;
      artigo = undefined;
      rubrica = undefined;
      continue;
    }
    let art = ARTIGO.exec(texto);
    const inicial = art ? Number(art[1].split(' ')[0].replace(/\D/g, '')) : 0;
    // Artigo de outra lei transcrito no texto: a numeração salta e depois volta.
    if (art && artigo && (inicial < principal || (inicial > principal + 1 && numeros.indexOf(principal + 1, posicao) > 0))) art = null;
    if (art) {
      principal = art[1].includes(' ') ? Number(art[1].split(' ')[2]) : inicial;
      const numero = `${art[1].replace(/\.$|[ºo°]/g, '')}${Number(art[1].replace(/[^\d ]/g, '')) < 10 ? 'º' : ''}${art[3]?.replace(/\s/g, '') ?? ''}`;
      const conteudo = texto.slice(art[0].length).replace(/^\.$/, '').replace(/^\s*\)\s*/, '').trim() || (notas.length ? situacaoSemTexto(notas) : '');
      artigo = { n: numero, p: [nota ? [conteudo, nota] : conteudo] };
      if (rubrica) artigo.r = typeof rubrica === 'string' ? rubrica : rubrica[0];
      rubrica = undefined;
      tituloAberto = false;
      // Artigo vetado que outra lei reescreveu com o mesmo número: fica o texto em vigor.
      const vetado = blocos.findIndex((b) => 'n' in b && b.n === numero && b.p.length === 1 && b.p[0] === '(VETADO).');
      if (vetado >= 0) blocos.splice(vetado, 1);
      blocos.push(artigo);
      continue;
    }
    if (!texto && nota) texto = nota.startsWith('Revogad') ? '(Revogado)' : '';
    // Numeral solto, resto de inciso riscado na página de origem.
    if (!texto || (!notas.length && /^[IVXLC]+ ?[-–]?$/.test(texto))) continue;
    const ultimo = blocos.at(-1);
    if (tituloAberto && ultimo && 't' in ultimo && !DISPOSITIVO.test(texto)) {
      // O nome do título vem na linha seguinte ao número.
      const caixaAlta = texto === texto.toUpperCase();
      if (centro || caixaAlta || !/ — /.test(ultimo.t)) {
        ultimo.t = / — /.test(ultimo.t) ? `${ultimo.t} ${texto}` : `${ultimo.t} — ${texto}`;
        ultimo.t = ultimo.t.replace(/( — )?\([^()]{60,}\)$/, '');
        if (nota) ultimo.o = nota;
        continue;
      }
    }
    const ehRubrica = !DISPOSITIVO.test(texto) && texto.length < 160 && !/[.;:]$/.test(texto);
    if (ehRubrica) {
      if (rubrica && artigo) artigo.p.push(rubrica);
      rubrica = nota ? [texto, nota] : texto;
      continue;
    }
    if (!artigo) {
      sobras.push(`[sem artigo] ${texto.slice(0, 90)}`);
      const anterior = blocos.findLast((b): b is ArtigoIntegral => 'n' in b);
      if (!anterior) continue;
      artigo = anterior;
    }
    if (notas.length && /^(?:§ ?\d+º?(?:-[A-Z])?|Parágrafo único|[IVXLC]+(?:-[A-Z])? ?[-–]?|[a-z]\))\.?$/.test(texto)) texto += ` ${situacaoSemTexto(notas)}`;
    else if (nota?.startsWith('Revogad') && /^.{1,24}[-–).º]$/.test(texto)) texto += ' (Revogado)';
    if (rubrica) {
      artigo.p.push([typeof rubrica === 'string' ? rubrica : rubrica[0], 'rubrica']);
      rubrica = undefined;
    }
    artigo.p.push(nota ? [texto, nota] : texto);
  }
  if (id === 'ctb') {
    // O Anexo I traz as definições cobradas em prova (acostamento, via, veículo…).
    const inicio = paragrafos.findIndex(({ texto }) => /^ANEXO I$/.test(texto));
    const fim = paragrafos.findIndex(({ texto }, i) => i > inicio && /^ANEXO II\b/.test(texto));
    const definicoes = paragrafos.slice(inicio + 1, fim).filter(({ texto }) => /^[A-ZÀ-Ú][A-ZÀ-Ú ,/()\-]+ ?[-–:] ?\S/.test(texto));
    if (inicio > 0 && definicoes.length > 50) {
      blocos.push({ t: 'ANEXO I — Conceitos e definições', l: 2 });
      for (const { texto } of definicoes) {
        const notas = texto.match(NOTA) ?? [];
        const nota = resumirNota(notas);
        const limpo = texto.replace(NOTA, '').trim();
        const termo = /^[A-ZÀ-Ú ,/()-]+?(?= ?[-–:] ?(?![A-ZÀ-Ú]{2}))/.exec(limpo)?.[0] ?? limpo.split(' - ')[0];
        const definicao = limpo.slice(termo.length).replace(/^ ?[-–:] ?/, '');
        blocos.push({ n: 'Anexo I', r: termo, p: [nota ? [definicao, nota] : definicao] });
      }
    }
  }
  if (doPlanalto || lido) {
    // O número do artigo revogado também vem riscado: a sequência não pode saltar sem explicação.
    const vivo = limpar(semRiscado(corpo).replace(/<\/?(?:p|br|div|td|tr|li)\b[^>]*>/gi, ' '));
    const numero = (b: LeiIntegral['blocos'][number]) => ('n' in b ? Number(b.n.replace(/\D/g, '')) : 0);
    for (let i = blocos.length - 1; i > 0; i--) {
      const atual = numero(blocos[i]);
      const anterior = Math.max(...blocos.slice(0, i).map(numero));
      if (!atual || atual <= anterior + 1) continue;
      for (let n = atual - 1; n > anterior; n--) {
        if (!new RegExp(`Art(?:\\.|igo)?\\s*${n}(?!\\d)`).test(limpar(corpo))) throw new Error(`${id}: o art. ${n} sumiu na leitura`);
        // Ausente aqui, mas com texto em vigor na fonte: é falha de leitura, não revogação.
        const emVigor = new RegExp(`(?:^|\\s)Art(?:\\.|igo)?\\s*${n}\\s*[º°o]?\\s*[-–—.)]*\\s+(?!Revogad)["“]?[A-ZÀ-Ú].{0,160}`).exec(vivo)?.[0];
        if (emVigor && !/revogad/i.test(emVigor)) throw new Error(`${id}: o art. ${n} está em vigor na fonte e sumiu na leitura: ${emVigor.slice(0, 120)}`);
        blocos.splice(i, 0, { n: `${n}${n < 10 ? 'º' : ''}`, p: ['(Revogado)'] });
      }
    }
  }
  return { lei: arrumar({ id, blocos }), sobras };
}

const textoDe = (p: ParagrafoLei) => (typeof p === 'string' ? p : p[0]);
const notaDe = (p: ParagrafoLei) => (typeof p === 'string' ? '' : p[1]);
const VETADO = /vetad|revogad|suprimid/i;
const RE_MARCA = /^(?:§ ?\d+[º°]?(?:-[A-Z]+)?|Parágrafo único|[IVXLC]+(?:-[A-Z]+)?(?= ?[-–.])|[a-z]{1,2}(?=\)))/;

/** Letra ou palavra que a página oficial perdeu na digitação. */
const DIGITACAO: Record<string, [RegExp, string][]> = {
  clt: [[/^0s pisos/, 'Os pisos'], [/escrutínio,secreto/, 'escrutínio secreto'], [/\)\.Incluído pelo Decreto-lei nº 229, de 28\.2\.1967\)$/, ').']],
  'codigo-civil': [[/^condomínio edilício poderá adotar o regime/, 'O condomínio edilício poderá adotar o regime']],
  'parcelamento-solo': [[/^l art\. 108 da Lei nº 10\.406.*$/, '']],
  'servico-social': [[/^([12])º (?=[A-ZÀ-Ú])/, '§ $1º ']],
  'codigo-eleitoral': [[/^§(?=\d)/, '§ ']],
};

/** Defeitos da própria página: itens na mesma linha e versão antiga que ficou ao lado da nova. */
export function arrumar(lei: LeiIntegral): LeiIntegral {
  const ano = (p: ParagrafoLei) => Number(/\/(\d{4})$/.exec(notaDe(p))?.[1] ?? 0);
  const blocos = lei.blocos.map((bloco) => {
    if ('t' in bloco) return bloco;
    const separados = bloco.p.flatMap((p) => {
      let texto = (DIGITACAO[lei.id] ?? []).reduce((t, [de, para]) => t.replace(de, para), textoDe(p))
        .replace(/ \(\s*\)/g, '')
        .replace(/(\(Revogado\)) \(Revogado\)/g, '$1')
        .replace(/^Revogado$/, '(Revogado)')
        .replace(/º ?º/g, 'º')
        .replace(/((?:§§?|[Aa]rts?\.) ?\d[\d.]*)o\b/g, '$1º')
        .replace(/^((?:§ ?\d+|Parágrafo único)\.)\. /, '$1 ')
        .replace(/([^.])\.\.$/, '$1.')
        .replace(/ \($/, '')
        .replace(/^([a-z]) \)/, '$1)')
        // Rótulo sem texto de dispositivo revogado: "II –;", "a);", "§ 10.. (Revogado)".
        .replace(/^(§ ?\d+[º°]?(?:-[A-Z]+)?|[IVXLC]+(?:-[A-Z]+)?|[a-z]\)|\dª\))\s*[-–]?\s*[.;:]* ?(?:\(Revogado\))?$/, (t, marca: string) => (/Revogado/.test(notaDe(p) + t) ? `${marca}${/^[IVXLC]/.test(marca) ? ' -' : ''} (Revogado)` : t))
        .replace(/ ([,;])(e|ou)?(?= )/g, (_, sinal: string, e?: string) => sinal + (e ? ` ${e}` : ''))
        .replace(/^([IVXLC]+-[A-Z]+)\. ?[-–]? ?/, '$1 - ');
      // "a) x; b) y; e c) z" na mesma linha; só separa quando as letras seguem a ordem.
      let letra = /^([a-z])\) /.exec(texto)?.[1];
      while (letra) {
        letra = String.fromCharCode(letra.charCodeAt(0) + 1);
        const junto = new RegExp(`([;.](?: e| ou)?) (?=${letra}\\) )`);
        if (!junto.test(texto)) break;
        texto = texto.replace(junto, '$1\n');
      }
      // Parágrafo ou inciso colado no fim do anterior.
      const inciso = /^XXI - /.test(texto) ? /; (?=XXII - )/ : null;
      const paragrafo = Number(/^§ (\d+)º /.exec(texto)?.[1] ?? 0);
      if (inciso) texto = texto.replace(inciso, ';\n');
      if (paragrafo) texto = texto.replace(new RegExp(`\\. (?=§ ${paragrafo + 1}º [A-Z])`), '.\n');
      if (!RE_MARCA.test(texto)) texto = texto.replace(/\. (?=Parágrafo único\. [A-Z])/, '.\n');
      // Sem o texto, a própria frase já diz que o STF derrubou.
      const nota = /\(Declarado inconstitucional pelo STF\)$/.test(texto) ? notaDe(p).split(' · ').filter((n) => !n.startsWith('Inconstitucional')).join(' · ') : notaDe(p);
      return texto.split('\n').map((t): ParagrafoLei => (nota ? [t.trim(), nota] : t.trim()));
    });
    const juntos: ParagrafoLei[] = [];
    for (const atual of separados) {
      const texto = textoDe(atual);
      // Pontilhado de lei alteradora, sobra de trecho riscado e rótulo sem texto.
      if (/^[^A-Za-zÀ-ú]*(?:\(NR\))?[^A-Za-zÀ-ú]*$/.test(texto) && !/\d%?$/.test(texto) && !VETADO.test(texto)) continue;
      if (/^(?:[a-z]{1,2}\)|[a-z]\.|[IVXLC]+(?:-[A-Z]+)? ?[-–]?|§ ?\d+[º°]?(?:-[A-Z]+)? ?[-–]?|Parágrafo único\.? ?[-–]?|\dª\))[;:.]?$/.test(texto)) continue;
      const anterior = juntos.at(-1);
      // A página quebrou a frase no meio.
      if (anterior && notaDe(anterior) !== 'rubrica' && /^[a-zà-ú]{2}/.test(texto) && /[a-zà-ú,]$/.test(textoDe(anterior)) && notaDe(atual) !== 'rubrica') {
        const nota = notaDe(atual) || notaDe(anterior);
        juntos[juntos.length - 1] = nota ? [`${textoDe(anterior)} ${texto}`, nota] : `${textoDe(anterior)} ${texto}`;
      } else juntos.push(atual);
    }
    const p = juntos.filter((atual, i) => {
      const seguinte = juntos[i + 1];
      const marca = RE_MARCA.exec(textoDe(atual))?.[0];
      if (!seguinte || !marca || RE_MARCA.exec(textoDe(seguinte))?.[0] !== marca) return true;
      if (textoDe(atual) === textoDe(seguinte)) return false;
      // Mesmo rótulo com redação posterior: a de cima deixou de valer.
      return !(/^Redação/.test(notaDe(seguinte)) ? ano(seguinte) > ano(atual) : /^Incluíd/.test(notaDe(seguinte)) && !notaDe(atual));
    });
    return { ...bloco, p };
  });
  return { ...lei, blocos };
}

function indexar(lei: LeiIntegral): IndiceLei {
  let artigos = 0;
  let mudancas = 0;
  const normas = new Map<string, number>();
  for (const bloco of lei.blocos) {
    if ('t' in bloco) continue;
    artigos++;
    const anos = bloco.p.map((p) => (typeof p === 'string' ? 0 : Number(/\/(\d{4})$/.exec(p[1])?.[1] ?? 0)));
    if (anos.some((a) => a >= 2025)) mudancas++;
    for (const p of bloco.p) {
      const m = typeof p === 'string' ? null : /((?:Lei|EC|ELO|LC|DL|Decreto) [\d.]+\/(\d{4}))$/.exec(p[1]);
      if (m) normas.set(m[1], Number(m[2]));
    }
  }
  const numero = (n: string) => Number(n.split('/')[0].replace(/\D/g, ''));
  const ultima = [...normas].sort((a, b) => b[1] - a[1] || numero(b[0]) - numero(a[0]))[0];
  return { artigos, mudancas, ...(ultima ? { ultima: ultima[0] } : {}) };
}

function principal() {
  const pedidos = process.argv.slice(2);
  const arquivoIndice = join(DESTINO, 'indice.json');
  const indice: Record<string, IndiceLei> = existsSync(arquivoIndice) ? JSON.parse(readFileSync(arquivoIndice, 'utf8')) : {};
  if (CACHE) mkdirSync(CACHE, { recursive: true });
  for (const item of CATALOGO_LEIS) {
    if (pedidos.length && !pedidos.includes(item.id)) continue;
    const cache = CACHE && join(CACHE, `${item.id}.html`);
    let html: string;
    const transcrita = join(TRANSCRITAS, `${item.id}.txt`);
    if (existsSync(transcrita)) html = readFileSync(transcrita, 'utf8');
    else if (cache && existsSync(cache)) html = readFileSync(cache, 'utf8');
    else {
      // O site recusa o cliente HTTP do Node, mas atende o curl.
      const pagina = execFileSync('curl', ['-fsS', '--http1.1', '--retry', '2', '-m', '90', '-A', 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36', enderecoDaLei(item.fonte)], { maxBuffer: 32 * 1024 * 1024 });
      // O Planalto usa a codificação antiga do Windows em boa parte das páginas.
      html = /\.pdf$/i.test(item.fonte)
        ? execFileSync('pdftotext', ['-layout', '-', '-'], { input: pagina, maxBuffer: 32 * 1024 * 1024 }).toString('utf8')
        : new TextDecoder(pagina.toString('utf8').includes('\ufffd') ? 'windows-1252' : 'utf-8').decode(pagina);
      if (cache) writeFileSync(cache, html);
    }
    const { lei, sobras } = converterLei(item.id, html, LEITORES[item.id]?.(html, { limpar, semRiscado }));
    const resumo = indexar(lei);
    if (resumo.artigos < 2) throw new Error(`${item.id}: só ${resumo.artigos} artigos lidos, confira a página`);
    writeFileSync(join(DESTINO, `${item.id}.json`), `${JSON.stringify(lei)}\n`);
    indice[item.id] = resumo;
    console.log(`${item.id}: ${resumo.artigos} artigos, ${resumo.mudancas} mudaram desde 2025, última ${resumo.ultima ?? 'original'}${sobras.length ? `, ${sobras.length} trechos a conferir` : ''}`);
    if (process.env.LEIS_SOBRAS) sobras.slice(0, 40).forEach((s) => console.log('   ', s.slice(0, 200)));
  }
  const ordenado = Object.fromEntries(CATALOGO_LEIS.filter((l) => indice[l.id]).map((l) => [l.id, indice[l.id]]));
  writeFileSync(arquivoIndice, `${JSON.stringify(ordenado, null, 1)}\n`);
}

if (process.argv[1]?.endsWith('gerar-leis.ts')) principal();
