/**
 * Leitura dos textos consolidados que estados e o Município de Imperatriz publicam.
 * Cada fonte marca a redação antiga de um jeito; aqui só passa o texto em vigor, com a
 * anotação de mudança na forma da Câmara, que o resto do gerador entende.
 */
export interface Linha {
  centro: boolean;
  texto: string;
}
interface Ajudantes {
  limpar: (html: string) => string;
  semRiscado: (html: string) => string;
}

const ACAO: [RegExp, string][] = [
  [/revogad/i, 'revogado'],
  [/acrescid|acrescentad|inclu[íi]d|acréscimo/i, 'acrescido'],
  [/reda[çc][ãa]o|alterad/i, 'com redação dada'],
];
const NORMA_MES = /(Lei Complementar|Lei Ordinária|Lei|Emenda Constitucional)(?: Estadual)?\s*(?:n[ºo°.]*\s*)?([\d.]+)[^\d]{1,6}(?:de\s*)?(?:\d{1,2}[ºo°]?[^\d]{1,4}(?:de\s*)?(?:[a-zç]+|\d{1,2})[^\d]{1,4})?(?:de\s*)?((?:19|20)\d{2})/i;

/** Dispositivo revogado fica só com o rótulo: o texto antigo não pode parecer em vigor. */
const semTextoRevogado = (t: string) =>
  / ?\[revogado\]/.test(t) ? t.replace(/^(\S+(?: \d+[º°]?(?:-[A-Z])?\.?| único\.| -)?)[\s\S]*?\[revogado\][\s\S]*$/, '$1 (Revogado)') :
  / \(Dispositivo revogado /.test(t)
    ? t.replace(/^(Art\. ?\d+(?:-[A-Z])?[º°]?\.?|§ ?\d+[º°]?(?:-[A-Z])?|Parágrafo único\.|[IVXLC]+(?:-[A-Z])? -|[a-z]{1,2}\)|\d{1,2}[-–.)])[\s\S]*?( \(Dispositivo revogado [^)]*\))$/, '$1$2')
    : t;

const milhar = (n: string) => n.replace(/\D/g, '').replace(/(?<=\d)(?=(?:\d{3})+$)/g, '.');

/** "(Parágrafo acrescentado pelo art. 3º da LC nº 95, de 17/1/2007.)" → forma única. */
function padronizar(original: string): string {
  // "20.12.23" → "20.12.2023".
  const nota = original.replace(/(\d{1,2}[./-]\d{1,2}[./-])(\d{2})(?!\d)/g, (_, dia: string, ano: string) => `${dia}${Number(ano) > 30 ? 19 : 20}${ano}`);
  const acao = ACAO.find(([re]) => re.test(nota))?.[1];
  const norma = NORMA_MES.exec(nota);
  if (!acao || !norma) return '';
  const tipo = /complementar/i.test(norma[1]) ? 'Lei Complementar' : /emenda/i.test(norma[1]) ? 'Emenda Constitucional' : 'Lei';
  return ` (Dispositivo ${acao} pela ${tipo} nº ${milhar(norma[2])}, de 1/1/${norma[3]})`;
}

const RE_TITULO = /^(LIVRO|T[ÍI]TULO|CAP[ÍI]TULO|SEC?[ÇC][ÃA]O|SUBSE[ÇC][ÃA]O)\s+(?:[IVXLC]+(?:-[A-Z])?|[ÚU]NIC[OA])(?=\s*(?:[-–—]|$))/i;
const RE_ARTIGO = /^Art(?:igo|\.)?\s*\d/i;
const RE_DISPOSITIVO = /^(§|Par[áa]grafo [úu]nico|[IVXLC]+(?:-[A-Z])?\s?[-–.)]|[a-z]{1,2}\s?\)|\d{1,2}(?:\.\d+)*\s?[-–.)])/i;

const ajeitar = (t: string) =>
  t
    .replace(/^Artigo\s*(?=\d)/i, 'Art. ')
    .replace(/^Art\.?\s*(\d+)\s*([º°o])?\s*(?:[-–‒]?\s*([A-Z])(?=\s*[-–‒.]\s))?\s*[-–‒.]*\s*/, (_, n: string, o: string, l: string) => `Art. ${n}${o ? 'º' : ''}${l ? `-${l}` : ''}${o && !l ? ' ' : '. '}`)
    .replace(/^§\s*(\d+)\s*([º°o]|\.)?\s*(-[A-Z])?\s*[-–.]*\s*/, (_, n: string, o: string, l: string) => `§ ${n}${Number(n) < 10 && o ? 'º' : ''}${l ?? ''} `)
    .replace(/^Par[áa]grafo\s+[úu]nico\s*[-–.:]*\s*/i, 'Parágrafo único. ')
    .replace(/^([IVXLC]+(?:-[A-Z])?)\s*[-–‒.)]\s*/, '$1 - ')
    .replace(/^((?:T[ÍI]TULO|CAP[ÍI]TULO|SE[ÇC][ÃA]O|SUBSE[ÇC][ÃA]O) [IVXLC]+)\s*[-–]\s*(?:— )?/i, '$1 — ')
    .replace(/^([a-z]\))(?=[^\s;.,)])/, '$1 ')
    .replace(/^(§ \d+º?) º /, '$1 ')
    .replace(/\s+/g, ' ')
    .trim();

/** Transcrição revisada de lei publicada só em imagem: um dispositivo por linha. */
const lerTranscricao = (texto: string): Linha[] => texto.split('\n').filter((t) => t.trim()).map((t) => ({ centro: false, texto: ajeitar(t) }));

/** Texto corrido em PDF: junta as linhas quebradas e tira cabeçalho, rodapé e número de página. */
function lerPdf(texto: string, { inicio, fim, lixo, nota }: { inicio: RegExp; fim: RegExp; lixo?: RegExp; nota?: RegExp }): Linha[] {
  const comeco = texto.search(inicio);
  const resto = texto.slice(comeco);
  const final = resto.search(fim);
  const linhas: Linha[] = [];
  let vazia = true;
  let ultimoArtigo = 0;
  for (const bruta of (final > 0 ? resto.slice(0, final) : resto).replace(/\f/g, '\n').split('\n')) {
    const t = bruta.replace(/\s+/g, ' ').trim();
    if (!t) {
      vazia = true;
      continue;
    }
    if (/^(?:- ?)?\d{1,3}(?: ?-)?$/.test(t) || lixo?.test(t)) continue;
    const anterior = linhas.at(-1);
    const depoisDeNota = nota && anterior && nota.test(anterior.texto) && /\b(?:19|20)\d{2}\.?$/.test(anterior.texto);
    if (nota?.test(t) || depoisDeNota) {
      linhas.push({ centro: false, texto: t });
      vazia = false;
      continue;
    }
    // "18.09.1995)." ou "5.729, de" no começo da linha é o fim da anotação anterior, não um item.
    const novo = RE_TITULO.test(t) || RE_ARTIGO.test(t) || (RE_DISPOSITIVO.test(t) && !/^\d{1,2}(?:[./]\d{1,2}[./]\d{4}|\.\d{3}\b)/.test(t));
    const depoisDeTitulo = anterior && RE_TITULO.test(anterior.texto) && !/ — /.test(anterior.texto);
    // O artigo seguinte da sequência começa sempre linha nova, mesmo que falte o ponto final antes dele.
    const artigo = Number(/^\*?\s*Art(?:igo|\.)?\s*(\d+)[º°o]?\s*(?:[-–.]|(?=\s[A-ZÀ-Ú]))/i.exec(t)?.[1] ?? 0);
    const seguinte = artigo > 0 && artigo === ultimoArtigo + 1;
    if (artigo > ultimoArtigo && artigo <= ultimoArtigo + 5) ultimoArtigo = artigo;
    // "...a que se refere o / Art. 143., com os seguintes acréscimos": citação no meio da frase.
    const citado = /^art(?:igo|\.)?\s*\d+[º°o]?\.?,/i.test(t);
    if (!anterior || seguinte || (novo && !citado && (vazia || (RE_ARTIGO.test(t) || /^(?:§|Par)/i.test(t) ? /(?:[.;:)”"]|VETADO|\b[eo]u?)$/i.test(anterior.texto) || RE_TITULO.test(anterior.texto) : !/ (?:o|os|no|nos|do|dos|ao|aos|e|a|ou|c\/c)$/i.test(anterior.texto))))) linhas.push({ centro: false, texto: t });
    else if (depoisDeTitulo) anterior.texto += ` — ${t}`;
    else anterior.texto += ` ${t}`;
    vazia = false;
  }
  return linhas.map((l) => ({ ...l, texto: ajeitar(l.texto) }));
}

/** Páginas em HTML: cada bloco vira uma linha e a anotação solta vai para o dispositivo anterior. */
function lerHtml(html: string, ajuda: Ajudantes, ehNota: RegExp, fim: RegExp): Linha[] {
  const linhas: Linha[] = [];
  let transcrevendo = false;
  for (const trecho of ajuda.semRiscado(html).split(/<\/?(?:p|h\d|div|td|tr|table|blockquote|li|ul|ol|center)\b[^>]*>|<br\s*\/?>/i)) {
    const t = ajuda.limpar(trecho).replace(/\(NR\)/g, '').trim();
    if (!t) continue;
    if (fim.test(t)) break;
    // "Dispositivo revogado:" e, entre aspas, o texto que deixou de valer.
    if (/^Dispositivos? revogados?:$/i.test(t)) {
      transcrevendo = true;
      continue;
    }
    if (transcrevendo) {
      if (/[”"]\.?$/.test(t)) transcrevendo = false;
      continue;
    }
    const anterior = linhas.at(-1);
    if (ehNota.test(t)) {
      if (anterior && !/\(Dispositivo /.test(anterior.texto)) anterior.texto += padronizar(t);
      continue;
    }
    if (anterior && RE_TITULO.test(anterior.texto) && !/ — /.test(anterior.texto) && !RE_ARTIGO.test(t) && !RE_TITULO.test(t)) {
      anterior.texto += ` — ${t}`;
      continue;
    }
    // Rótulo sozinho na linha: "Art. 10." e o texto vem no bloco seguinte.
    if (anterior && /^(?:Art\. ?\d+(?:-[A-Z])?[º°]?\.?|§ ?\d+[º°]?(?:-[A-Z])?\.?|Parágrafo único\.?|[IVXLC]+ ?[-–]|[a-z]\))$/.test(anterior.texto)) {
      anterior.texto += ` ${t}`;
      continue;
    }
    linhas.push({ centro: false, texto: t });
  }
  return linhas.map((l) => ({ ...l, texto: semTextoRevogado(ajeitar(l.texto)) }));
}

/** Portal legislativo do Piauí: cada dispositivo tem rótulo, texto, nota e a marca "desativado". */
function lerPiaui(html: string, ajuda: Ajudantes): Linha[] {
  const partes = html.split(/<div class="dptt/).slice(1);
  const linhas: Linha[] = [];
  const anteriores = new Map<string, string>();
  let iniciou = false;
  for (const parte of partes) {
    const rotulo = ajuda.limpar(/<a class="dpt-link"[^>]*>([\s\S]*?)<\/a>/.exec(parte)?.[1] ?? '');
    const lido = ajuda.limpar((/<div class="dtxt"[^>]*>([\s\S]*?)<\/div>/.exec(parte)?.[1] ?? '').replace(/<\/p>/gi, ' '));
    // A lei nova só pontilhou o que não mudou: vale o texto da versão anterior.
    const texto = /^\.{5,}$/.test(lido) ? (anteriores.get(rotulo) ?? '') : lido.replace(/\s*\.{5,}\s*/g, ' … ').trim();
    if (rotulo && texto) anteriores.set(rotulo, texto);
    const nota = /^\.{5,}$/.test(lido) ? '' : ajuda.limpar(/<a class="nota-alteracao"[^>]*>([\s\S]*?)<\/a>/.exec(parte)?.[1] ?? '');
    if (!rotulo && !texto) continue;
    iniciou ||= /^(?:T[ÍI]TULO I|Art\. 1º\.?)$/i.test(rotulo);
    if (!iniciou) continue;
    const desativado = /^\s*desativado/.test(parte);
    if (RE_TITULO.test(rotulo)) linhas.push({ centro: false, texto: texto ? `${rotulo} — ${texto}` : rotulo });
    else if (!rotulo) linhas.push({ centro: false, texto });
    else {
      const comRotulo = ajeitar(/^(?:[IVXLC]+|\d+)$/.test(rotulo) ? `${rotulo} - ${texto}` : /^[a-z]$/.test(rotulo) ? `${rotulo}) ${texto}` : `${rotulo} ${texto}`);
      linhas.push({ centro: false, texto: desativado ? semTextoRevogado(`${comRotulo} [revogado]`) : comRotulo + padronizar(nota.replace(/Inclusão/i, 'incluído').replace(/Alteração/i, 'alterado')) });
    }
  }
  // O inciso incluído em 2021 aparece no portal depois da alínea "b", mas pertence à alínea "a".
  const temporarios = linhas.findIndex((l) => l.texto.startsWith('V - os temporários'));
  const inatividade = linhas.findIndex((l) => l.texto.startsWith('b) na inatividade'));
  if (inatividade >= 0 && temporarios > inatividade) linhas.splice(inatividade, 0, ...linhas.splice(temporarios, 1));
  // A versão revogada vem antes da atual, com o mesmo rótulo: fica só a atual.
  const rotulo = (t: string) => /^(?:Art\. \d+[º°]?(?:-[A-Z])?|§ \d+[º°]?(?:-[A-Z])?|Parágrafo único|[IVXLC]+(?:-[A-Z])? -|[a-z]\))/.exec(t)?.[0] ?? '';
  return linhas.filter((l, i) => !(/\(Revogado\)$/.test(l.texto) && l.texto.length < 40 && rotulo(l.texto) && linhas.slice(i + 1, i + 14).some((x) => rotulo(x.texto) === rotulo(l.texto) && (rotulo(l.texto).startsWith('Art') || !linhas.slice(i + 1, linhas.indexOf(x)).some((y) => /^Art\./.test(y.texto) || (!rotulo(l.texto).startsWith('§') && y.texto.startsWith('§')))))));
}

const NOTA_TOCANTINS = /^(?:(?:\*?[“”"]?§+ ?\d+\S*|Item \d+|Arts?\.? ?\d+\S*|Incisos? \S+|Al[íi]neas? \S+|Parágrafo único|Caput|Artigo|Parágrafo)(?:[^.;:]{0,40}?)? )(?:com redação|acrescentad|revogad|acrescid|renumerad)/i;

/** Assembleia do Tocantins: a redação antiga vem repetida depois da nova, com o mesmo rótulo. */
function lerTocantins(linhas: Linha[]): Linha[] {
  const saida: Linha[] = [];
  const vistos = [new Set<string>(), new Set<string>(), new Set<string>(), new Set<string>()];
  let pulando = -1;
  for (const l of linhas) {
    const t = l.texto.replace(/^\*\s*/, '');
    if (NOTA_TOCANTINS.test(t)) {
      const ultima = saida.at(-1);
      if (ultima && /revogad/i.test(t)) ultima.texto = semTextoRevogado(ultima.texto.replace(/ \(Dispositivo [^)]*\)$/, '') + padronizar(t));
      else if (ultima && !/\(Dispositivo /.test(ultima.texto)) ultima.texto += padronizar(t);
      continue;
    }
    if (RE_TITULO.test(t)) {
      pulando = -1;
      saida.push({ ...l, texto: t });
      continue;
    }
    const [nivel, rotulo] = /^Art\. ?\d/.test(t) ? [0, /^Art\. ?\d+[º°]?(?:-[A-Z])?/.exec(t)![0].replace(/\D*$/, '')]
      : /^(?:§|Parágrafo único)/.test(t) ? [1, /^(?:§ ?\d+|Parágrafo único)/.exec(t)![0]]
      : /^[IVXLC]+(?:-[A-Z])? -/.test(t) ? [2, t.split(' ')[0]]
      : /^[a-z]\)/.test(t) ? [3, t[0]] : [4, ''];
    if (nivel === 4) {
      if (pulando < 0) saida.push({ ...l, texto: t });
      continue;
    }
    if (pulando >= 0 && nivel > pulando) continue;
    if (vistos[nivel].has(rotulo)) {
      // Repetiu com os incisos já lidos: é o dispositivo antigo inteiro. Sem eles, só o caput mudou.
      if (vistos.slice(nivel + 1).some((v) => v.size)) pulando = nivel;
      continue;
    }
    pulando = -1;
    vistos[nivel].add(rotulo);
    for (let i = nivel + 1; i < 4; i++) vistos[i].clear();
    saida.push({ ...l, texto: t });
  }
  return saida;
}

/** Bloco da página com o texto em vigor separado do riscado. */
interface Bloco {
  vivo: string;
  riscado: string;
}

function lerBlocos(html: string, limpar: Ajudantes['limpar']): Bloco[] {
  const blocos: Bloco[] = [];
  const pilha: { tag: string; risca: boolean }[] = [];
  let vivo = '';
  let riscado = '';
  const fechar = () => {
    const bloco = { vivo: limpar(vivo).replace(/\u00ad/g, ''), riscado: limpar(riscado).replace(/\u00ad/g, '') };
    if (bloco.vivo || bloco.riscado) blocos.push(bloco);
    vivo = '';
    riscado = '';
  };
  const corpo = html.replace(/<!--[\s\S]*?-->|<!\[[^>]*>|<(script|style|head)\b[\s\S]*?<\/\1>/gi, '').replace(/\s+/g, ' ');
  for (const parte of corpo.split(/(<[^>]+>)/)) {
    const tag = /^<(\/?)([a-z][\w:]*)([^>]*)>$/i.exec(parte);
    if (!tag) {
      if (pilha.some((x) => x.risca)) riscado += parte;
      else vivo += parte;
      continue;
    }
    const nome = tag[2].toLowerCase();
    if (/^(p|br|div|tr|td|table|li|h[1-6])$/.test(nome)) fechar();
    if (/^(br|img|hr|input|meta|link)$/.test(nome) || tag[3].endsWith('/')) continue;
    if (!tag[1]) pilha.push({ tag: nome, risca: /^(strike|s|del)$/.test(nome) || /line-through/i.test(tag[3]) });
    else {
      const aberta = pilha.findLastIndex((x) => x.tag === nome);
      if (aberta >= 0) pilha.length = aberta;
    }
  }
  fechar();
  return blocos;
}

const RE_ROTULO = /^(?:Art\. \d+(?:\.\d+)?[º°]?(?:-[A-Z])?|§ \d+[º°]?(?:-[A-Z])?|Parágrafo único|[IVXLC]+(?:-[A-Z])? -|[a-z]{1,2}(?:\.\d+)?\))/;
const rotuloDe = (t: string) => RE_ROTULO.exec(t)?.[0].replace(/[º°]/g, '') ?? '';
const nivelDe = (rotulo: string) => (/^Art/.test(rotulo) ? 0 : /^(?:§|Par)/.test(rotulo) ? 1 : /^[IVXLC]+/.test(rotulo) ? 2 : /^[a-z]/.test(rotulo) ? 3 : 4);
const estaRevogado = (t: string) => (/ \(Dispositivo revogado [^)]*\)$/.test(t) && t.length < 110) || / \[Declarado inconstitucional\]$/.test(t);

/** Tira o que só repete: dispositivo revogado que voltou com outro texto e incisos de artigo revogado. */
function enxugar(linhas: Linha[]): Linha[] {
  const saida: Linha[] = [];
  const abertos: { rotulo: string; linha: Linha }[][] = [[], [], [], []];
  for (const l of linhas) {
    const rotulo = rotuloDe(l.texto);
    const nivel = nivelDe(rotulo);
    if (nivel < 4) {
      const antiga = abertos[nivel].find((x) => x.rotulo === rotulo);
      if (antiga && estaRevogado(l.texto)) continue;
      // A página esqueceu de riscar a versão anterior.
      if (antiga && antiga.linha === saida.at(-1) && /\(Dispositivo com reda/.test(l.texto) && !/\(Dispositivo /.test(antiga.linha.texto)) saida.pop();
      if (antiga && estaRevogado(antiga.linha.texto)) saida.splice(saida.indexOf(antiga.linha), 1);
      for (let i = nivel + 1; i < 4; i++) abertos[i] = [];
      // Filho de dispositivo revogado: basta dizer uma vez que tudo saiu.
      const pai = abertos.slice(0, nivel).findLast((x) => x.length)?.at(-1)?.linha;
      abertos[nivel].push({ rotulo, linha: l });
      if (pai && estaRevogado(pai.texto) && estaRevogado(l.texto)) continue;
    }
    if (RE_TITULO.test(l.texto)) abertos.forEach((_, i) => (abertos[i] = []));
    saida.push(l);
  }
  return saida;
}

interface OpcoesBlocos {
  inicio: RegExp;
  fim: RegExp;
  /** Bloco inteiro que é só anotação. */
  nota: RegExp;
  /** Anotação no fim do próprio dispositivo. */
  notaNoTexto?: RegExp;
  /** Bloco que não é texto da lei. */
  lixo?: RegExp;
  trocar?: [string | RegExp, string][];
  /** Trecho em tabela, que não se lê fora da página: de, até (sem incluir) e o que fica no lugar. */
  pular?: [RegExp, RegExp, string];
}

/** Página em que a redação antiga continua publicada, riscada, ao lado da atual. */
function lerComRiscado(html: string, { limpar }: Ajudantes, { inicio, fim, nota, notaNoTexto, lixo, trocar = [], pular }: OpcoesBlocos): Linha[] {
  const linhas: Linha[] = [];
  let riscado = '';
  let iniciou = false;
  const anotar = (texto: string) => {
    if (riscado) {
      const rotulo = RE_ROTULO.exec(ajeitar(riscado))?.[0];
      if (!rotulo) return;
      if (/revogad/i.test(texto)) linhas.push({ centro: false, texto: `${rotulo}${/^(?:Art|Par)/.test(rotulo) && !/º$/.test(rotulo) ? '.' : ''}${padronizar(texto)}` });
      else if (/inconstitucional/i.test(texto)) linhas.push({ centro: false, texto: `${rotulo}${/^(?:Art|Par)/.test(rotulo) && !/º$/.test(rotulo) ? '.' : ''} [Declarado inconstitucional]` });
      else return;
      riscado = '';
      return;
    }
    const anterior = linhas.at(-1);
    if (anterior && !/\(Dispositivo |\[Declarado /.test(anterior.texto)) anterior.texto += padronizar(texto);
  };
  const partes = lerBlocos(html, limpar).flatMap((b) => {
    let { vivo } = b;
    for (const [de, para] of trocar) vivo = vivo.replace(de, para);
    const pedacos = vivo.split(/(?<=[A-ZÀ-Ú]{3})(?=(?:CAPÍTULO|Seção) ?[IVXLÚ])|(?<=\)\.) (?=SE[CÇ][CÇ]?ÃO X\b)/);
    return pedacos.map((v, i) => ({ vivo: v.replace(/^((?:T[ÍI]TULO|CAP[ÍI]TULO|SUBSE[ÇC][ÃA]O|SE[ÇC]?[ÇC][ÃA]O) ?(?:[IVXL]+(?![IVXL])|ÚNICO))(?=[A-ZÀ-Ú])/i, '$1 — ').replace(/^((?:T[ÍI]TULO|CAP[ÍI]TULO|SUBSE[ÇC][ÃA]O|SE[ÇC]?[ÇC][ÃA]O) (?:[IVXL]+|ÚNICO)) (?=[Dd][aeo]s? [A-ZÀ-Ú]|[A-ZÀ-Ú][a-zà-ú]{2})/, '$1 — ').replace(/^(SE)C(ÇÃO)/i, '$1$2').replace(/^(Seção)(?=[IVX])/, '$1 '), riscado: i ? '' : b.riscado }));
  });
  let pulando = false;
  for (const { vivo, riscado: antigo } of partes) {
    if (pular && pulando && pular[1].test(vivo)) pulando = false;
    if (pular?.[0].test(vivo)) {
      pulando = true;
      linhas.at(-1)!.texto += ` ${pular[2]}`;
    }
    if (pulando) continue;
    iniciou ||= inicio.test(vivo);
    if (!iniciou) continue;
    if (fim.test(vivo)) break;
    if (antigo) riscado = antigo;
    if (!vivo || lixo?.test(vivo)) continue;
    if (nota.test(vivo)) {
      anotar(vivo);
      continue;
    }
    if (/^[;.,\s]*$/.test(vivo)) continue;
    riscado = '';
    let texto = vivo;
    const internas = notaNoTexto ? [...texto.matchAll(notaNoTexto)].map((m) => m[0]) : [];
    if (notaNoTexto) texto = texto.replace(notaNoTexto, '').replace(/[;:]? ?;$/, (m) => (m.startsWith(':') ? ':' : ';')).trim();
    const anterior = linhas.at(-1);
    texto = ajeitar(texto);
    const novo = RE_TITULO.test(texto) || RE_ROTULO.test(texto) || /^PARTE [IVX]+$/.test(texto) || /^\d{1,2} ?[-.] ?[a-zà-ú]/i.test(texto);
    if (!novo && anterior && (RE_TITULO.test(anterior.texto) || /^PARTE [IVX]+$/.test(anterior.texto)) && !/ — /.test(anterior.texto)) anterior.texto += ` — ${texto}`;
    else if (!novo && anterior && /^\d+ anos$/.test(texto)) anterior.texto += `: ${texto};`;
    else if (!novo && anterior) anterior.texto += ` ${texto}`;
    else linhas.push({ centro: false, texto });
    if (internas.length) linhas.at(-1)!.texto += padronizar(internas.at(-1)!);
  }
  return enxugar(linhas);
}

/** Aplica no texto as mudanças que a consolidação oficial ainda não traz. */
interface Mudanca {
  art: string;
  /** Rótulo do dispositivo; sem ele, a mudança é no caput. */
  em?: string;
  /** Texto novo, com o rótulo; sem ele, o dispositivo foi revogado. */
  texto?: string;
  /** Entra depois deste rótulo, quando o dispositivo é novo; "fim" é o fim do artigo. */
  depois?: string;
  /** O texto novo substitui também o que vinha abaixo do dispositivo. */
  inteiro?: boolean;
  norma: string;
}

function emendar(linhas: Linha[], mudancas: Mudanca[]): Linha[] {
  for (const { art, em, texto, depois, inteiro, norma } of mudancas) {
    const inicio = linhas.findIndex((l) => rotuloDe(l.texto) === `Art. ${art}`);
    if (inicio < 0) throw new Error(`mudança sem artigo: ${art}`);
    const seguinte = linhas.findIndex((l, i) => i > inicio && (/^Art\. /.test(l.texto) || RE_TITULO.test(l.texto)));
    const fim = seguinte < 0 ? linhas.length : seguinte;
    const achar = (rotulo: string) => linhas.findIndex((l, i) => i >= inicio && i < fim && rotuloDe(l.texto) === rotulo.replace(/[º°]/g, ''));
    const nova = (t: string, acao: string) => ({ centro: false, texto: `${t} (Dispositivo ${acao} pela ${norma})` });
    if (depois !== undefined) {
      const onde = depois === 'fim' ? fim : achar(depois) + 1;
      if (!onde) throw new Error(`mudança sem lugar: art. ${art}, ${depois}`);
      linhas.splice(onde, 0, nova(texto!, 'acrescido'));
      continue;
    }
    const onde = em ? achar(em) : inicio;
    if (inteiro || !texto) {
      const nivel = nivelDe(rotuloDe(linhas[onde]?.texto ?? ''));
      const depoisDele = linhas.findIndex((l, i) => i > onde && (i >= fim || (rotuloDe(l.texto) && nivelDe(rotuloDe(l.texto)) <= nivel)));
      linhas.splice(onde + 1, (depoisDele < 0 ? linhas.length : depoisDele) - onde - 1);
    }
    if (onde < 0) throw new Error(`mudança sem dispositivo: art. ${art}, ${em}`);
    linhas[onde] = texto ? nova(texto, 'com redação dada') : nova(RE_ROTULO.exec(linhas[onde].texto)![0], 'revogado');
  }
  return linhas;
}

/** Tira do fim do dispositivo a anotação entre parênteses e a devolve na forma única. */
function separarNota(l: Linha): Linha[] {
  const notas = l.texto.match(NOTA_ENTRE_PARENTESES);
  if (!notas) return [l];
  const limpo = l.texto.replace(NOTA_ENTRE_PARENTESES, '').replace(/\s+/g, ' ').trim();
  return limpo ? [{ ...l, texto: semTextoRevogado(limpo + padronizar(notas.at(-1)!)) }] : [];
}

/** Compilação que repete o dispositivo a cada mudança, da redação mais antiga para a atual: vale a última. */
function ficarComAUltima(linhas: Linha[]): Linha[] {
  const saida: Linha[] = [];
  const abertos: Map<string, Linha>[] = [new Map(), new Map(), new Map(), new Map()];
  let revogado = 9;
  // Parágrafo dividido em alíneas, cada uma com os próprios incisos.
  let alineaAcima = false;
  for (const l of linhas) {
    const rotulo = rotuloDe(l.texto);
    const nivel = nivelDe(rotulo);
    if (nivel < 2) alineaAcima = false;
    else if (nivel === 3 && (alineaAcima || !abertos[2].size)) {
      alineaAcima = true;
      abertos[2].clear();
    }
    if (RE_TITULO.test(l.texto)) revogado = 9;
    else if (nivel <= revogado) revogado = 9;
    else if (revogado < 9) continue;
    if (nivel < 4) {
      const antiga = abertos[nivel].get(rotulo);
      if (antiga) saida.splice(saida.indexOf(antiga));
      for (let i = nivel + 1; i < 4; i++) abertos[i].clear();
      abertos[nivel].set(rotulo, l);
      if (estaRevogado(l.texto)) revogado = nivel;
    }
    saida.push(l);
  }
  return saida;
}

const ELO = (numero: number, ano: number) => `Emenda à Lei Orgânica nº ${numero}, de 1/1/${ano}`;
/** Emendas publicadas no fim do arquivo oficial da Lei Orgânica, cada uma no artigo que mudou. */
const EMENDAS_IMPERATRIZ: Mudanca[] = [
  { art: '11', inteiro: true, texto: 'Art. 11. O número de Vereadores da Câmara Municipal de Imperatriz será de 19 (dezenove), em consonância com o Art. 29, Inciso IV, alínea “a”, da Constituição Federal e Art. 152, Inciso VI, da Constituição do Estado do Maranhão.', norma: ELO(19, 2004) },
  { art: '15', texto: 'Art. 15. A Câmara Municipal será dirigida por uma Mesa Diretora composta de 04 (quatro) Membros, eleitos para um mandato de 02 (dois) anos, permitida a reeleição.', norma: ELO(18, 2004) },
  { art: '15', em: '§ 4', texto: '§ 4º A Câmara reunir-se-á anualmente na sede do Município, de 11 de janeiro a 30 de junho e de 1º de agosto a 15 de dezembro.', norma: ELO(21, 2006) },
  { art: '20', em: 'I -', texto: 'I - investir-se no cargo de Secretário do Município ou licenciar-se pela Câmara Municipal para exercer cargo de provimento em comissão dos Governos Federal e Estadual.', norma: ELO(8, 1994) },
  { art: '20', em: '§ 3', texto: '§ 3º Na hipótese do inciso I, o Vereador poderá optar pela remuneração do mandato.', norma: ELO(8, 1994) },
  { art: '34', inteiro: true, texto: 'Art. 34. Os Conselhos Municipais serão criados por Leis Específicas e as suas formações atenderão as necessidades de cada área de atuação.', norma: ELO(13, 1998) },
  { art: '34', depois: 'fim', texto: '§ 1º Os Conselhos são órgãos de consulta dos Poderes Executivo e Legislativo.', norma: ELO(13, 1998) },
  { art: '34', depois: 'fim', texto: '§ 2º Cada Conselho elaborará seu Regimento Interno, obedecendo as seguintes diretrizes:', norma: ELO(13, 1998) },
  { art: '34', depois: 'fim', texto: 'a) A Lei Orgânica Municipal;', norma: ELO(13, 1998) },
  { art: '34', depois: 'fim', texto: 'b) Registro textual de suas deliberações;', norma: ELO(13, 1998) },
  { art: '34', depois: 'fim', texto: 'c) Intercâmbio de informações;', norma: ELO(13, 1998) },
  { art: '34', depois: 'fim', texto: 'd) Deliberação por maioria absoluta e por voto nominal;', norma: ELO(13, 1998) },
  { art: '34', depois: 'fim', texto: 'e) Co-responsabilidade e colaboração com os Poderes Executivo e Legislativo.', norma: ELO(13, 1998) },
  { art: '51', em: 'X -', texto: 'X - Celebrar convênios, acordos, termos de parcerias, contratos de gestão com organizações sociais e da sociedade civil, contratos e outros ajustes de interesse do Município, remetendo cópias à Câmara Municipal no mês subseqüente ao da assinatura.', norma: ELO(14, 2001) },
  { art: '55', texto: 'Art. 55. Os Secretários Municipais serão escolhidos dentre brasileiros, maiores de dezoito anos, no exercício dos direitos políticos.', norma: ELO(11, 1998) },
  { art: '55', em: '§ 1', norma: ELO(2, 1992) },
  { art: '58', em: 'III -', texto: 'III - Os cargos em comissão e as funções de confiança serão exercidas preferencialmente, por servidores municipais ocupantes de cargos de carreira técnica ou profissional.', norma: ELO(3, 1992) },
  { art: '58', em: 'IV -', texto: 'IV - As funções gratificadas serão exercidas preferencialmente por servidores municipais aptos e capacitados para tal, com mais de cinco anos de efetivo exercício funcional.', norma: ELO(3, 1992) },
  { art: '62', inteiro: true, texto: 'Art. 62. Os concursos públicos para preenchimento de cargos, empregos ou funções na administração municipal não poderão ser realizados antes de decorridos 15 (quinze) dias do encerramento das inscrições, as quais deverão estar abertas por pelo menos, 15 (quinze) dias.', norma: ELO(10, 1997) },
  { art: '74', inteiro: true, texto: 'Art. 74. A despesa com pessoal do Município observará os limites estabelecidos na Lei de Responsabilidade Fiscal.', norma: ELO(14, 2001) },
  { art: '98', em: 'Parágrafo único', norma: ELO(9, 1996) },
  { art: '113', em: 'III -', texto: 'III - Gratuidade dos transportes coletivos urbanos aos maiores de 65 anos e, na forma da Lei, às gestantes entre o 3º e o 9º mês de gestação.', norma: ELO(16, 2001) },
  { art: '170', texto: 'Art. 170. Os gestores das escolas municipais serão eleitos por voto direto e secreto da comunidade escolar constituída pelos professores, técnicos, servidores, alunos maiores de 15 (quinze) anos, pais de alunos ou responsáveis legais, para mandato de 02 (dois) anos, cujo processo eleitoral e posse serão regulamentados pelo Conselho Municipal de Educação.', norma: ELO(20, 2006) },
  { art: '170', em: '§ 4', norma: ELO(20, 2006) },
  { art: '173', inteiro: true, texto: 'Art. 173. O município poderá realizar convênio com escolas comunitárias, confessionais e filantrópicas.', norma: ELO(20, 2006) },
  { art: '191', em: 'Parágrafo único', texto: 'Parágrafo único. Cópias das licitações serão enviadas à Câmara Municipal, acompanhadas do Balanço Geral do Município.', norma: ELO(5, 1992) },
  { art: '193', texto: 'Art. 193. O uso de carro oficial de representação, sem restrição de uso, é exclusiva do Prefeito e do Presidente da Câmara.', norma: ELO(6, 1992) },
];

const LEI_AL = (numero: string, ano: number) => `Lei nº ${numero}, de 1/1/${ano}`;
/** Leis posteriores à consolidação oficial de Alagoas, que vai até 2014. */
const MUDANCAS_ALAGOAS: Mudanca[] = [
  { art: '7', depois: 'VIII -', texto: 'X - o exame toxicológico constituirá a última etapa do concurso, devendo ser exigido apenas aos candidatos aprovados em todas as etapas anteriores e classificados dentro do número de vagas, com requisito para a matrícula no respectivo curso de formação.', norma: LEI_AL('8.409', 2021) },
  { art: '7', depois: 'VIII -', texto: 'IX - atestar, por exame toxicológico de larga janela de detecção, que não utiliza droga ilícita; e', norma: LEI_AL('8.409', 2021) },
  { art: '7', depois: 'VIII -', texto: 'VIII - possuir aptidão psicológica para o preenchimento da vaga, aferida por meio de avaliação psicológica de caráter eliminatório;', norma: LEI_AL('8.409', 2021) },
  { art: '7', depois: 'fim', texto: '§ 4º Para os efeitos de aferição dos limites de idade constantes no § 1º deste artigo, serão consideradas as seguintes datas:', norma: LEI_AL('7.930', 2017) },
  { art: '7', depois: 'fim', texto: 'I - idade mínima, na data da matrícula no curso de formação para o cargo ao qual se inscreveu no concurso público; e', norma: LEI_AL('7.930', 2017) },
  { art: '7', depois: 'fim', texto: 'II - idade máxima, na data de inscrição no concurso público.', norma: LEI_AL('7.930', 2017) },
  { art: '51', em: 'I -', inteiro: true, texto: 'I - atingir a idade limite de 67 (sessenta e sete) anos;', norma: LEI_AL('9.381', 2024) },
  { art: '51', depois: 'II -', texto: 'II-B - fica transferido, imediatamente, ex-officio, o oficial no último posto do quadro QOEM que completar 35 (trinta e cinco) anos de efetivo serviço, contados o tempo averbado, e o oficial do quadro QOE (Quadro de Oficiais Especialista) que completar 42 (quarenta e dois) anos de efetivo serviço, contados o tempo averbado;', norma: LEI_AL('9.381', 2024) },
  { art: '51', depois: 'II -', texto: 'II-A - fica transferido, imediatamente, ex-officio, o Coronel QOEM (Quadro dos Oficiais do Estado Maior) que ocupar os cargos de Comandante Geral e Subcomandante Geral da Corporação quando exonerado dos referidos cargos para os quais foram nomeados e já possuírem o tempo mínimo de contribuição previdenciária;', norma: LEI_AL('9.381', 2024) },
  { art: '51', depois: 'fim', texto: '§ 5º Não se aplica o contido no inciso II-B deste artigo, nos casos em que os oficiais ocuparem os cargos de Comandante Geral, Subcomandante Geral, Chefe da Assessoria Militar do Governador, Chefe da Assessoria Militar da Assembleia Legislativa, Chefe da Assessoria Militar do Tribunal de Justiça e Chefe da Assessoria Militar do Tribunal de Contas, assim como não se aplica o contido no inciso II-A, nos casos de, se houver, renomeação subsequente ao ato de exoneração, em um dos cargos previstos neste parágrafo.', norma: LEI_AL('9.381', 2024) },
  { art: '54', em: 'I -', inteiro: true, texto: 'I - atingir a idade limite de 72 (setenta e dois) anos de idade;', norma: LEI_AL('9.381', 2024) },
  { art: '118', depois: 'II -', texto: 'III - ser sorteado para a função de Juiz Militar, pelo Auditor Militar, com o cumprimento dos requisitos do art. 399 do Código de Processo Penal Militar.', norma: LEI_AL('9.381', 2024) },
  { art: '134', depois: 'fim', texto: 'Art. 134-A. Aplica-se, supletiva e subsidiariamente, os dispositivos desta Lei ao Corpo de Bombeiros Militar de Alagoas.', norma: LEI_AL('8.409', 2021) },
];

const NOTA_ENTRE_PARENTESES = /\(\s*(?:[^()]|\([^()]*\))*(?:reda[çc][ãa]o dada|acrescentad|acrescid|revogad|inclu[íi]d)(?:[^()]|\([^()]*\))*\)\.?/gi;

/** A idade única veio depois, e a página oficial manteve logo abaixo as idades por posto da redação anterior. */
const avisarIdadeAntiga = (l: Linha): Linha => ({
  ...l,
  texto: l.texto.replace(/^(I [-–] atingir (?:a idade limite de )?6[05] (?:\([^)]*\) )?anos(?: de idade)?)[:;]/, '$1 [as idades por posto listadas abaixo são da redação anterior]:'),
});

export const LEITORES: Record<string, (bruto: string, ajuda: Ajudantes) => Linha[]> = {
  'estatuto-servidor-imperatriz': lerTranscricao,
  'posturas-imperatriz': lerTranscricao,
  'estatuto-militares-pi': lerPiaui,
  'estatuto-militares-to': (t) =>
    lerTocantins(lerPdf(t, { inicio: /^\s*CAP[ÍI]TULO I\s*$/m, fim: /^\s*Palácio Araguaia/m, nota: NOTA_TOCANTINS }))
      // Riscados na página oficial sem anotação que o leitor entenda.
      .filter((l) => !/^6\. cinquenta e seis anos, na graduação de Soldado 1a Classe|^Parágrafo único\. O valor de que trata o inciso I deste artigo pode ser modificado/.test(l.texto))
      .map((l) => ({
        ...l,
        texto: l.texto
          .replace(/^(§ 2º) Para fins do inciso II deste artigo, os militares ativos e inativos contribuem com 0,5%.*/, '$1 [Declarado inconstitucional: ADI 5.368]')
          .replace(/^(a\) cento e vinte dias), \*se a criança.*/, '$1; [O limite “se a criança tiver até um ano de idade” foi declarado inconstitucional: ADI 6.600]')
          .replace(/ Art\. 94, declarado inconstitucional pela ADI nº 6\.600, de 27 de abril de 2021\./, ' [Artigo declarado inconstitucional: ADI 6.600]')
          .replace(/^([bc]\)|II? -) .*declarad[oa] inconstitucional pela ADI nº 6\.600.*/i, '$1 [Declarado inconstitucional: ADI 6.600]'),
      })),
  'guarda-imperatriz': (t) =>
    lerPdf(t, { inicio: /^\s*CAP[ÍI]TULO I\s*$/m, fim: /^\s*(?:GABINETE DO PREFEITO MUNICIPAL|ANEXO I\s*$)/m, lixo: /^(?:ESTADO DO MARANH[ÃA]O|PREFEITURA MUNICIPAL DE IMPERATRIZ|GABINETE DO PREFEITO|Rua Rui Barbosa.*|www\.imperatriz.*)$/i }),
  'estatuto-militares-go': (h, ajuda) =>
    lerComRiscado(h.replace(/(\d)<sup>\s*(?:<[^>]+>\s*)*[oº]\s*(?:<[^>]+>\s*)*<\/sup>/gi, '$1º'), ajuda, {
      inicio: /^T[ÍI]TULO I$/,
      fim: /^PALÁCIO DO GOVERNO/,
      nota: /^- ?(?:Reda|Acresc|Revogad|Declarad|Identificad|Vide|Decreto|Lei|Promulgad)/i,
      trocar: [
        [/(\d)o\b/g, '$1º'],
        [/\b(Lei|Decreto|Decreto-Lei|ADI) [nN]o ?(?=\d)/g, '$1 nº '],
        [/^(- .*?\d{1,2}-\d{1,2}-)(\d{2})(?!\d)/, '$119$2'],
        [/^- Redação restabelecida.*/, ''],
      ],
    }),
  // A página risca parte da redação antiga; onde esqueceu, vale a última com o mesmo rótulo.
  'codigo-disciplinar-ce': (h, ajuda) =>
    ficarComAUltima(
      lerComRiscado(h, ajuda, {
        inicio: /^CAP[ÍI]TULO I\b/,
        fim: /^PALÁCIO DO GOVERNO/,
        nota: /^\((?:[^()]|\([^()]*\))*(?:revogad|reda[çc][ãa]o|acrescid|inclu[íi]d|acrescentad)(?:[^()]|\([^()]*\))*\)\.?;?$/i,
        notaNoTexto: /;? ?\((?:[^()]|\([^()]*\))*(?:revogad[oa]|reda[çc][ãa]o dada|acrescid[oa]|inclu[íi]d[oa]|acrescentad[oa]) (?:[^()]|\([^()]*\))*\)\.?/gi,
      }),
    ),
  'estatuto-militares-ce': (h, ajuda) =>
    lerComRiscado(h, ajuda, {
      inicio: /^T[ÍI]TULO I/,
      fim: /^PALÁCIO IRACEMA/,
      // Quadros do art. 30, em tabela, e a versão anterior do inciso II do art. 10, que a página esqueceu de riscar.
      lixo: /^II ?[-–] ?ter, na data de inscrição no curso de formação para o qual convocado/,
      pular: [/^Esquema I$/, /^§ ?1.{0,4}Posto/, '[Quadro em vigor, resumido] Oficiais Superiores: Coronel Comandante-Geral, Coronel, Tenente-Coronel e Major. Oficial Intermediário: Capitão. Oficiais Subalternos: Primeiro-Tenente e Segundo-Tenente. Subtenentes e Sargentos: Subtenente, Primeiro, Segundo e Terceiro-Sargento. Cabos e Soldados: Cabo e Soldado. Praças especiais: Cadete e Aluno-a-Oficial, com acesso excepcional ao círculo dos Oficiais Subalternos, e Aluno-Soldado, com acesso excepcional ao de Cabos e Soldados.'],
      nota: /^\((?:[^()]|\([^()]*\))*(?:revogad|reda[çc][ãa]o|acrescid|inclu[íi]d|acrescentad)(?:[^()]|\([^()]*\))*\)\.?;?$/i,
      notaNoTexto: /;? ?\((?:[^()]|\([^()]*\))*(?:revogad[oa]|reda[çc][ãa]o dada|acrescid[oa]|inclu[íi]d[oa]|acrescentad[oa]) (?:[^()]|\([^()]*\))*\)\.?/gi,
    }).map(avisarIdadeAntiga),
  'estatuto-militares-pr': (h, ajuda) =>
    lerComRiscado(h, ajuda, {
      inicio: /^T[ÍI]TULO I$/,
      fim: /^PALÁCIO DO GOV/i,
      nota: /^(?:\((?:Reda|Revogad|Inclu|vide)[^()]*\) ?)+$/i,
      notaNoTexto: /\((?:Reda[çc][ãa]o dada|Revogad|Inclu[íi]d|vide Lei)[^()]*\)/gi,
      // O título da seção vem colado ao fim do art. 145.
    }).flatMap((l) => l.texto.split(/ (?=SEÇÃO VI Do uso dos Uniformes)/).map((texto) => ({ ...l, texto: texto.replace(/^(SEÇÃO VI) Do uso dos Uniformes, Insignias/, '$1 — Do uso dos Uniformes, Insígnias') }))),
  'estatuto-militares-al': (t) =>
    emendar(
      lerPdf(t.replace(/^\s*REDAÇÃO (?:ORIGINAL|DADA|ACRESCENTADA)[^\n]*\n\s*“[\s\S]*?”[ \t]*$/gm, ''), { inicio: /^\s*TÍTULO I\s*$/m, fim: /^\s*PALÁCIO MARECHAL/m, lixo: /^(?:ESTADO DE ALAGOAS|GABINETE DO GOVERNADOR)$/ }).flatMap(separarNota),
      MUDANCAS_ALAGOAS,
    ),
  'estatuto-militares-es': (t) =>
    ficarComAUltima(
      lerPdf(
        t
          // Notas de rodapé: da chamada numerada até o número da página.
          .replace(/^\s*\d\s*\n+\s*(?:Nota:|A Lei n|\* Ver)[\s\S]*?(?=^\s*\d{1,2}\s*\n?\f)/gm, '')
          .replace(/(\/\d{4}\))\d\b|(serviço\.) \d(?=\(Nova)|(convocação)6/g, '$1$2$3')
          .replace(/Lei C\. n/g, 'Lei Complementar n')
          .replace(/\(Título IV acrescentado pela Lei Complementar\s+nº 845\/2016\)/, '')
          .replace(/”?\s*\(NR\)|”(?=\.?\s*\n\s*\n\s*(?:Art|§|\d))/g, '')
          .replace(/(permanecendo sem número) 3\./, '$1.')
          .replace(/^(\s+[a-f])\. (?=[a-zé])/gm, '$1) ')
          .replace(/^(\s+[a-z]\)) [-–] /gm, '$1 ')
          .replace(/(fixados no Quadro e parágrafos seguintes\.)[\s\S]*?(?=^\s*§ 1º - Posto é)/m, '$1 (quadro disponível na página oficial)\n\n'),
        { inicio: /^\s*Art\. 1º - O presente/m, fim: /^\s*Ordeno, portanto/m },
      )
        .map((l) => ({ ...l, texto: l.texto.replace(/ e Revogado(?= pela)/, ') (Revogado') }))
        .flatMap(separarNota)
        .map(avisarIdadeAntiga),
    ),
  'lei-organica-imperatriz': (t) => emendar(lerPdf(t, { inicio: /^\s*TÍTULO I\s*$/m, fim: /^\s*Imperatriz, 06 de abril/m }), EMENDAS_IMPERATRIZ),
  // O compilado risca a redação antiga, e a nova vem logo depois, com o mesmo rótulo.
  'estatuto-militares-rr': (t) =>
    ficarComAUltima(lerPdf(t, { inicio: /^\s*T[ÍI]TULO I\s*$/im, fim: /^\s*Palácio Senador Hélio Campos/m }))
      // O último inciso vem colado ao penúltimo: "...; e IV - trânsito".
      .flatMap((l) => l.texto.split(/(?<=[;.] e) (?=[IVX]+ ?[-–] )/).map((texto) => ({ ...l, texto: texto.replace(/^([IVX]+)[-–] /, '$1 - ') })))
      .map((l) => ({
      ...l,
      texto: l.texto.replace(/^(k\)|IX -) .*\(Vetado pela Lei Complementar n\.359, de 2025\)$/, '$1 (Vetado pela Lei Complementar nº 359/2025)'),
    })),
  'estatuto-militares-mg': (h, ajuda) => lerHtml(h.replace(/\s+/g, ' ').replace(/^[\s\S]*?(?=<p[^>]*>(?:<[^>]+>| )*T[ÍI]TULO I ?<)/, ''), ajuda, /^\((?:.*(?:redação dada|acrescentad|revogad|Vide|regulament|suspens|declarad|expressão).*)\)\.?$/i, /^Mando, portanto/),
  'disciplina-pm-sp': (h, ajuda) => lerHtml(h.slice(h.search(/CAP&Iacute;TULO I</)), ajuda, /^-\s.*(?:reda|acrescentad|revogad|acrescid)/i, /^Palácio dos Bandeirantes/),
  'estatuto-pm-ba': (h, ajuda) =>
    lerHtml(h.slice(h.search(/class="[^"]*"[^>]*>\s*(?:<[^>]+>\s*)*T[ÍI]TULO I\b/)).replace(/&lt;\s*revogad[oa]\s*&gt;([\s\S]*?)<\/p>/gi, '$1 [revogado]</p>').replace(/&lt;\s*inconstitucional\s*&gt;|INCONSTITUCIONAL(?=(?:\s|<[^>]+>)*V)/g, '').replace(/<div style="border[\s\S]*?<\/div>/g, (caixa) => `<p>[nota] ${caixa.replace(/Reda[çc][ãa]o original[\s\S]*/i, '').replace(/<[^>]+>/g, ' ')}</p>`), ajuda, /^\[nota\]/, /^PAL[ÁA]CIO DO GOVERNO/i),
  'estatuto-militares-ms': (h, ajuda) => {
    // O quadro do art. 15 é uma tabela com uma letra por célula: não se lê fora da página.
    const corpo = h.slice(h.search(/T[ÍI]TULO I</)).replace(/(quadro e parágrafos seguintes:)[\s\S]*?(?=§ 1° Posto|§ 1º Posto)/, '$1 (quadro disponível na página oficial)<br>');
    return lerHtml(corpo, ajuda, /^\((?:[^()]|\([^()]*\))*\)\.?$/, /^Campo Grande, 30/).flatMap(separarNota);
  },
};
