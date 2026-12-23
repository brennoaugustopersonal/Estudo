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

/** "(Parágrafo acrescentado pelo art. 3º da LC nº 95, de 17/1/2007.)" → forma única. */
function padronizar(nota: string): string {
  const acao = ACAO.find(([re]) => re.test(nota))?.[1];
  const norma = NORMA_MES.exec(nota);
  if (!acao || !norma) return '';
  const tipo = /complementar/i.test(norma[1]) ? 'Lei Complementar' : /emenda/i.test(norma[1]) ? 'Emenda Constitucional' : 'Lei';
  return ` (Dispositivo ${acao} pela ${tipo} nº ${norma[2].replace(/\.$/, '')}, de 1/1/${norma[3]})`;
}

const RE_TITULO = /^(LIVRO|T[ÍI]TULO|CAP[ÍI]TULO|SE[ÇC][ÃA]O|SUBSE[ÇC][ÃA]O)\s+(?:[IVXLC]+(?:-[A-Z])?|[ÚU]NIC[OA])(?=\s*(?:[-–—]|$))/i;
const RE_ARTIGO = /^Art(?:igo|\.)\s*\d/i;
const RE_DISPOSITIVO = /^(§|Par[áa]grafo [úu]nico|[IVXLC]+(?:-[A-Z])?\s?[-–.)]|[a-z]{1,2}\s?\)|\d{1,2}(?:\.\d+)*\s?[-–.)])/i;

const ajeitar = (t: string) =>
  t
    .replace(/^Artigo\s*(?=\d)/i, 'Art. ')
    .replace(/^Art\.?\s*(\d+)\s*([º°o])?\s*(?:[-–‒]?\s*([A-Z])(?=\s*[-–‒.]\s))?\s*[-–‒.]*\s*/, (_, n: string, o: string, l: string) => `Art. ${n}${o ? 'º' : ''}${l ? `-${l}` : ''}${o && !l ? ' ' : '. '}`)
    .replace(/^§\s*(\d+)\s*([º°o]|\.)?\s*(-[A-Z])?\s*[-–.]*\s*/, (_, n: string, o: string, l: string) => `§ ${n}${Number(n) < 10 && o ? 'º' : ''}${l ?? ''} `)
    .replace(/^Par[áa]grafo\s+[úu]nico\s*[-–.:]*\s*/i, 'Parágrafo único. ')
    .replace(/^([IVXLC]+(?:-[A-Z])?)\s*[-–‒.)]\s*/, '$1 - ')
    .replace(/^((?:T[ÍI]TULO|CAP[ÍI]TULO|SE[ÇC][ÃA]O|SUBSE[ÇC][ÃA]O) [IVXLC]+)\s*[-–]\s*(?:— )?/i, '$1 — ')
    .replace(/\s+/g, ' ')
    .trim();

/** Texto corrido em PDF: junta as linhas quebradas e tira cabeçalho, rodapé e número de página. */
function lerPdf(texto: string, { inicio, fim, lixo, nota }: { inicio: RegExp; fim: RegExp; lixo?: RegExp; nota?: RegExp }): Linha[] {
  const comeco = texto.search(inicio);
  const resto = texto.slice(comeco);
  const final = resto.search(fim);
  const linhas: Linha[] = [];
  let vazia = true;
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
    const novo = RE_TITULO.test(t) || RE_ARTIGO.test(t) || RE_DISPOSITIVO.test(t);
    const depoisDeTitulo = anterior && RE_TITULO.test(anterior.texto) && !/ — /.test(anterior.texto);
    if (!anterior || (novo && (vazia || (RE_ARTIGO.test(t) || /^(?:§|Par)/i.test(t) ? /(?:[.;:)”"]|VETADO|\b[eo]u?)$/i.test(anterior.texto) || RE_TITULO.test(anterior.texto) : !/ (?:o|os|no|nos|do|dos|ao|aos|e|a|ou|c\/c)$/i.test(anterior.texto))))) linhas.push({ centro: false, texto: t });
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
  let iniciou = false;
  for (const parte of partes) {
    const rotulo = ajuda.limpar(/<a class="dpt-link"[^>]*>([\s\S]*?)<\/a>/.exec(parte)?.[1] ?? '');
    const texto = ajuda.limpar(/<div class="dtxt"[^>]*>([\s\S]*?)<\/div>/.exec(parte)?.[1] ?? '');
    const nota = ajuda.limpar(/<a class="nota-alteracao"[^>]*>([\s\S]*?)<\/a>/.exec(parte)?.[1] ?? '');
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

const NOTA_ENTRE_PARENTESES = /\(\s*(?:[^()]|\([^()]*\))*(?:reda[çc][ãa]o dada|acrescentad|acrescid|revogad|inclu[íi]d)(?:[^()]|\([^()]*\))*\)\.?/gi;

export const LEITORES: Record<string, (bruto: string, ajuda: Ajudantes) => Linha[]> = {
  'estatuto-militares-pi': lerPiaui,
  'estatuto-militares-to': (t) => lerTocantins(lerPdf(t, { inicio: /^\s*CAP[ÍI]TULO I\s*$/m, fim: /^\s*Palácio Araguaia/m, nota: NOTA_TOCANTINS })),
  'guarda-imperatriz': (t) =>
    lerPdf(t, { inicio: /^\s*CAP[ÍI]TULO I\s*$/m, fim: /^\s*(?:GABINETE DO PREFEITO MUNICIPAL|ANEXO I\s*$)/m, lixo: /^(?:ESTADO DO MARANH[ÃA]O|PREFEITURA MUNICIPAL DE IMPERATRIZ|GABINETE DO PREFEITO|Rua Rui Barbosa.*|www\.imperatriz.*)$/i }),
  'estatuto-militares-rr': (t) => lerPdf(t, { inicio: /^\s*T[ÍI]TULO I\s*$/im, fim: /^\s*Palácio Senador Hélio Campos/m }),
  'estatuto-militares-mg': (h, ajuda) => lerHtml(h.replace(/\s+/g, ' ').replace(/^[\s\S]*?(?=<p[^>]*>(?:<[^>]+>| )*T[ÍI]TULO I ?<)/, ''), ajuda, /^\((?:.*(?:redação dada|acrescentad|revogad|Vide|regulament|suspens|declarad|expressão).*)\)\.?$/i, /^Mando, portanto/),
  'disciplina-pm-sp': (h, ajuda) => lerHtml(h.slice(h.search(/CAP&Iacute;TULO I</)), ajuda, /^-\s.*(?:reda|acrescentad|revogad|acrescid)/i, /^Palácio dos Bandeirantes/),
  'estatuto-pm-ba': (h, ajuda) =>
    lerHtml(h.slice(h.search(/class="[^"]*"[^>]*>\s*(?:<[^>]+>\s*)*T[ÍI]TULO I\b/)).replace(/&lt;\s*revogad[oa]\s*&gt;([\s\S]*?)<\/p>/gi, '$1 [revogado]</p>').replace(/&lt;\s*inconstitucional\s*&gt;|INCONSTITUCIONAL(?=(?:\s|<[^>]+>)*V)/g, '').replace(/<div style="border[\s\S]*?<\/div>/g, (caixa) => `<p>[nota] ${caixa.replace(/Reda[çc][ãa]o original[\s\S]*/i, '').replace(/<[^>]+>/g, ' ')}</p>`), ajuda, /^\[nota\]/, /^PAL[ÁA]CIO DO GOVERNO/i),
  'estatuto-militares-ms': (h, ajuda) => {
    // O quadro do art. 15 é uma tabela com uma letra por célula: não se lê fora da página.
    const corpo = h.slice(h.search(/T[ÍI]TULO I</)).replace(/(quadro e parágrafos seguintes:)[\s\S]*?(?=§ 1° Posto|§ 1º Posto)/, '$1 (quadro disponível na página oficial)<br>');
    return lerHtml(corpo, ajuda, /^\((?:[^()]|\([^()]*\))*\)\.?$/, /^Campo Grande, 30/).flatMap((l) => {
      const notas = l.texto.match(NOTA_ENTRE_PARENTESES);
      if (!notas) return [l];
      const limpo = l.texto.replace(NOTA_ENTRE_PARENTESES, '').replace(/\s+/g, ' ').trim();
      return limpo ? [{ ...l, texto: semTextoRevogado(limpo + padronizar(notas.at(-1)!)) }] : [];
    });
  },
};
