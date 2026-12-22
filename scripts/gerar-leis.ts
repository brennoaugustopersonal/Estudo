/**
 * Baixa a legislação consolidada da Câmara dos Deputados e grava o texto integral
 * em src/data/leis/<id>.json, mais o índice com data da última alteração.
 *
 *   npm run gerar:leis            todas as leis do catálogo
 *   npm run gerar:leis -- cp lep  só as informadas
 *   LEIS_CACHE=/pasta             reaproveita os HTML já baixados
 */
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { CATALOGO_LEIS, FONTE_LEIS } from '../src/data/leis/catalogo';
import type { ArtigoIntegral, IndiceLei, LeiIntegral, ParagrafoLei } from '../src/data/leis/tipos';

const DESTINO = join(import.meta.dirname, '../src/data/leis');
const CACHE = process.env.LEIS_CACHE;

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

const limpar = (html: string) =>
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
  /(Lei Complementar|Lei|Emenda Constitucional|Decreto-Lei|Decreto|Medida Provisória|Resolução[^,]*?)\s+n[ºo°]s?\s*([\d.]+)(?:\/(\d{4}))?(?:,\s*de\s*(?:\d{1,2}[ºo°]?\/\d{1,2}\/)?(\d{4}))?/g;
const SIGLA: Record<string, string> = { 'Lei Complementar': 'LC', Lei: 'Lei', 'Emenda Constitucional': 'EC', 'Decreto-Lei': 'DL', Decreto: 'Decreto', 'Medida Provisória': 'MP' };

function resumirNota(notas: string[]): string | undefined {
  const texto = notas.join(' ');
  const citadas = [...texto.matchAll(NORMA)]
    .map((m) => ({ nome: `${SIGLA[m[1]] ?? m[1]} ${m[2]}`, ano: Number(m[3] ?? m[4] ?? 0), fim: m.index! }))
    .filter((n) => n.ano > 1900 && n.ano < 2100);
  // A medida provisória só é citada quando ela mesma mudou o texto, sem lei de conversão.
  const convertidas = citadas.filter((n) => !n.nome.startsWith('MP'));
  const normas = convertidas.length ? convertidas : citadas;
  if (!normas.length) {
    const vide = /Vide ((?:ADIs?|ADC|ADPF|ADO|Súmula)[^()]*)/.exec(texto);
    return vide ? `Ver ${vide[1].trim().replace(/\s+/g, ' ')}` : undefined;
  }
  // As normas vêm em ordem cronológica: a última é a que deu o texto atual.
  const ultima = normas.reduce((a, b) => (b.ano >= a.ano ? b : a));
  // "revogado pela Medida Provisória X, convertida na Lei Y": o verbo está antes da medida provisória.
  const ateNorma = texto.slice(0, ultima.fim);
  const medida = /convertida[^,;()]*$/i.test(ateNorma) ? ateNorma.lastIndexOf('pela Medida Provisória') : -1;
  const antes = medida > 0 ? ateNorma.slice(0, medida).replace(/a partir de [\d/]+ $/, '') : ateNorma;
  const acao = /revogad[^,;]*$/i.test(antes) ? 'Revogado pela' : /acrescid[^,;]*$/i.test(antes) ? 'Incluído pela' : /redação[^,;]*$/i.test(antes) ? 'Redação da' : /vetad/i.test(antes) ? 'Vetado na' : 'Alterado pela';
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

const ARTIGO = /^Arts?\s?\.?\s*(\d[\d.]*(?:[ºo°]? [ae] \d+)?)\s*([ºo°])?\s*((?:-\s?[A-Z]{1,2}(?![a-zà-ú]))+)?\s*[.\-–]?\s*/;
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

export function converterLei(id: string, html: string): { lei: LeiIntegral; sobras: string[] } {
  const corpo = html.replace(/<(script|style|head)[\s\S]*?<\/\1>/gi, '');
  const paragrafos = /class="textoNorma"/.test(corpo) ? lerPublicacaoOriginal(corpo) : lerConsolidada(corpo);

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
      // Nota sem o parêntese final na página de origem.
      .replace(/ \((?:Parágrafo|Inciso|Artigo|Alínea)[^()]*(?:acrescid|redação dada)[^()]*$/, '$&)');
    if (!bruto || /^[*_\-–\s.]+$/.test(bruto)) continue;
    const comeco = TITULO.test(bruto) || ARTIGO.test(bruto);
    if (!iniciou && !comeco) continue;
    if (!iniciou && /^PRE[ÂA]MBULO/i.test(bruto)) continue;
    if (/^(Bras[íi]lia|Rio de Janeiro)[,;]/.test(bruto) && artigo) break;
    iniciou = true;

    const notas = bruto.match(NOTA) ?? [];
    const nota = notas.length ? resumirNota(notas) : undefined;
    let texto = bruto.replace(NOTA, '').replace(/\s+/g, ' ').replace(/ ([,;.:])(?=\s|$)/g, '$1').trim();
    for (const m of texto.matchAll(/\([^()]*(?:redação dada|acrescid|revogad)[^()]*\)/gi)) sobras.push(m[0]);

    if (TITULO.test(texto) && texto.length < 200 && !ARTIGO.test(texto)) {
      texto = texto.replace(/\s*\([^()]*(?:\([^()]*\))?[^()]*\)$/, '') || texto;
      const nivel = NIVEL.find(([re]) => re.test(texto.replace(/^P\s?A\s?R\s?T\s?E/i, 'PARTE')))?.[1] ?? 3;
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
      const conteudo = texto.slice(art[0].length).replace(/^\.$/, '').trim() || (notas.length ? situacaoSemTexto(notas) : '');
      artigo = { n: numero, p: [nota ? [conteudo, nota] : conteudo] };
      if (rubrica) artigo.r = typeof rubrica === 'string' ? rubrica : rubrica[0];
      rubrica = undefined;
      tituloAberto = false;
      blocos.push(artigo);
      continue;
    }
    if (!texto && nota) texto = nota.startsWith('Revogad') ? '(Revogado)' : '';
    if (!texto) continue;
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
  return { lei: { id, blocos }, sobras };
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
      const m = typeof p === 'string' ? null : /((?:Lei|EC|LC|DL|Decreto) [\d.]+\/(\d{4}))$/.exec(p[1]);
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
    if (cache && existsSync(cache)) html = readFileSync(cache, 'utf8');
    else {
      // O site recusa o cliente HTTP do Node, mas atende o curl.
      html = execFileSync('curl', ['-fsS', '--retry', '2', '-m', '90', FONTE_LEIS + item.fonte], { encoding: 'utf8', maxBuffer: 32 * 1024 * 1024 });
      if (cache) writeFileSync(cache, html);
    }
    const { lei, sobras } = converterLei(item.id, html);
    const resumo = indexar(lei);
    if (resumo.artigos < 4) throw new Error(`${item.id}: só ${resumo.artigos} artigos lidos, confira a página`);
    writeFileSync(join(DESTINO, `${item.id}.json`), `${JSON.stringify(lei)}\n`);
    indice[item.id] = resumo;
    console.log(`${item.id}: ${resumo.artigos} artigos, ${resumo.mudancas} mudaram desde 2025, última ${resumo.ultima ?? 'original'}${sobras.length ? `, ${sobras.length} trechos a conferir` : ''}`);
    if (process.env.LEIS_SOBRAS) sobras.slice(0, 12).forEach((s) => console.log('   ', s.slice(0, 200)));
  }
  const ordenado = Object.fromEntries(CATALOGO_LEIS.filter((l) => indice[l.id]).map((l) => [l.id, indice[l.id]]));
  writeFileSync(arquivoIndice, `${JSON.stringify(ordenado, null, 1)}\n`);
}

if (process.argv[1]?.endsWith('gerar-leis.ts')) principal();
