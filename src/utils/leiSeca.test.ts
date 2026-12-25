import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { CONCURSOS_DATA } from '../data/concursos';
import { CATALOGO_LEIS } from '../data/leis/catalogo';
import INDICE_AULAS from '../data/indiceTeoria.json';
import { LEIS_POR_AULA, leisDaAula } from '../data/leis/leisPorAula';
import type { LeiIntegral } from '../data/leis/tipos';
import { ACERVO_LEIS, ESTADO_DA_LEI, leiDoAcervo, separarLeisDoEdital } from './leiSecaAcervo';
import {
  artigosCitados,
  buscarNaLei,
  dicasPorArtigo,
  ehArtigo,
  esconderTermos,
  indiceDoArtigo,
  lerNumeroArtigo,
  notaDe,
  textoDe,
} from './leiSecaTexto';

const textos = new Map(CATALOGO_LEIS.map(({ id }) => [
  id, JSON.parse(readFileSync(new URL(`../data/leis/${id}.json`, import.meta.url), 'utf8')) as LeiIntegral,
]));
function artigo(lei: string, numero: string) {
  const bloco = textos.get(lei)!.blocos[indiceDoArtigo(textos.get(lei)!, numero)];
  assert.ok(bloco && ehArtigo(bloco), `${lei} ${numero}`);
  return bloco;
}
const corpo = (lei: string, numero: string) => artigo(lei, numero).p.map(textoDe).join('\n');

test('todas as leis têm texto, sem anotação da consolidação perdida no meio do artigo', () => {
  for (const [id, lei] of textos) {
    assert.equal(lei.id, id);
    // A Lei nº 10.446/2002 tem só dois artigos.
    assert.ok(lei.blocos.filter(ehArtigo).length >= 2, id);
    const numeros = lei.blocos.filter(ehArtigo).filter((a) => a.n !== 'Anexo I').map((a) => a.n);
    // Número repetido é erro de leitura da página.
    assert.deepEqual(numeros.filter((n, i) => numeros.indexOf(n) !== i), [], id);
    for (const a of lei.blocos.filter(ehArtigo)) {
      assert.ok(a.p.length, `${id} ${a.n}`);
      for (const p of a.p) assert.doesNotMatch(textoDe(p), /\((?:Artigo|Parágrafo|Inciso|Alínea)[^)]*(?:acrescid|redação dada)|&[a-z]+;/i, `${id} ${a.n}`);
    }
  }
});

test('nenhum dispositivo aparece vazio: o aluno lê o texto ou o motivo de ele não existir', () => {
  const soMarcador = /^\s*(?:(?:§ ?\d+º?(?:-[A-Z])?|Parágrafo único|[IVXLC]+(?:-[A-Z])? ?[-–]?|[a-z]\))\.?|\.)?\s*$/;
  for (const [id, lei] of textos) {
    for (const a of lei.blocos.filter(ehArtigo)) for (const p of a.p) assert.doesNotMatch(textoDe(p), soMarcador, `${id} ${a.n}`);
  }
  assert.match(corpo('ctb', '147'), /§ 6º \(Revogado\)/);
  assert.match(corpo('cpm', '236'), /III - \(Não recepcionado pela Constituição, segundo o STF\)/);
});

test('o texto traz as mudanças de 2025 e 2026', () => {
  assert.match(corpo('cf', '144'), /VII - polícias municipais/);
  assert.match(corpo('cf', '144'), /policiamento ostensivo das rodovias, ferrovias e hidrovias federais/);
  assert.match(corpo('lep', '112'), /V - 70% \(setenta por cento\)/);
  assert.match(corpo('cp', '121-A'), /20 \(vinte\) a 40 \(quarenta\) anos/);
  assert.match(corpo('cp', '155'), /reclusão, de 1 \(um\) a 6 \(seis\) anos/);
  assert.equal(notaDe(artigo('cp', '155').p[1]), 'Redação da Lei 15.397/2026');
  assert.match(corpo('crime-organizado-2026', '2'), /domínio|controle/);
  assert.ok(textos.get('ctb')!.blocos.some((b) => ehArtigo(b) && b.r === 'PISCA-ALERTA'));
});

test('cada aula aponta para uma lei e um artigo que existem', () => {
  for (const aula of Object.keys(LEIS_POR_AULA)) {
    assert.ok(Object.hasOwn(INDICE_AULAS, aula), aula);
    for (const ref of leisDaAula(aula)) {
      assert.ok(leiDoAcervo(ref.id), `${aula} → ${ref.id}`);
      if (ref.artigo) artigo(ref.id, ref.artigo);
    }
  }
  assert.deepEqual(leisDaAula('improbidade-administrativa-14230'), [{ id: 'improbidade', artigo: '1' }]);
  assert.deepEqual(leisDaAula('crase-regras-ouro'), []);
});

test('a carreira só vê como do edital as leis que as aulas dela usam', () => {
  // Editais de língua, matemática e ciências, sem nenhuma lei no programa.
  const semLeis = ['esa-sargento', 'eear-sargento', 'espcex-cadete', 'cfn-fuzileiro', 'cfo-pmma', 'cfo-cbmma', 'cfo-pmpb', 'cfo-cbmpb',
    'pmes-soldado', 'cbmes-soldado', 'cfo-cbmes', 'cbmrj-soldado', 'cfo-cbmrj'];
  const usadas = new Set<string>();
  for (const concurso of CONCURSOS_DATA) {
    const { doEdital, outras } = separarLeisDoEdital(concurso);
    assert.equal(doEdital.length === 0, semLeis.includes(concurso.id), concurso.id);
    assert.equal(doEdital.length + outras.length, ACERVO_LEIS.length);
    for (const lei of doEdital) {
      usadas.add(lei.id);
      if (ESTADO_DA_LEI[lei.id]) assert.equal(concurso.uf, ESTADO_DA_LEI[lei.id], `${lei.id} em ${concurso.id}`);
    }
  }
  for (const id of Object.keys(ESTADO_DA_LEI)) assert.ok(usadas.has(id), `${id} não aparece em nenhum edital`);
  const gmi = separarLeisDoEdital(CONCURSOS_DATA.find((c) => c.id === 'gmi-imperatriz')!).doEdital.map((l) => l.id);
  assert.ok(gmi.includes('guarda-imperatriz') && gmi.includes('guardas-municipais'));
  for (const id of ['policias-militares', 'policias-civis', 'sus', 'enfermagem']) assert.ok(!gmi.includes(id), id);
});

test('leis estaduais e municipais mostram a redação em vigor', () => {
  assert.equal(textos.get('guarda-imperatriz')!.blocos.filter(ehArtigo).length, 43);
  assert.match(corpo('guarda-imperatriz', '21'), /18 \(dezoito\) anos/);
  assert.match(corpo('estatuto-militares-to', '11'), /de 32 anos/);
  assert.doesNotMatch(corpo('estatuto-militares-to', '11'), /de 30 anos/);
  assert.match(corpo('estatuto-militares-df', '11'), /\S/);
  for (const id of ['estatuto-militares-to', 'estatuto-militares-pi', 'estatuto-pm-ba', 'estatuto-militares-df', 'estatuto-militares-ms', 'estatuto-militares-mg', 'estatuto-militares-rr', 'disciplina-pm-sp', 'guarda-imperatriz',
    'estatuto-militares-al', 'estatuto-militares-go', 'estatuto-militares-es', 'estatuto-militares-pr', 'estatuto-militares-ce', 'lei-organica-imperatriz', 'estatuto-servidor-imperatriz', 'posturas-imperatriz']) {
    const numeros = textos.get(id)!.blocos.filter(ehArtigo).map((a) => parseInt(a.n, 10));
    const faltam = Array.from({ length: Math.max(...numeros) }, (_, i) => i + 1).filter((n) => !numeros.includes(n));
    assert.deepEqual(faltam, [], id);
  }
});

test('o que o STF derrubou, ou a lei mudou, aparece no texto', () => {
  const notas = (id: string, n: string) => artigo(id, n).p.map(notaDe).join(' | ');
  assert.match(notas('desarmamento', '21'), /Inconstitucional, segundo o STF \(ADI 3\.112\)/);
  assert.match(notas('cpp', '157'), /Inconstitucional, segundo o STF/);
  assert.match(corpo('estatuto-militares-to', '92'), /ADI 6\.600/);
  assert.match(corpo('estatuto-militares-to', '94'), /Artigo declarado inconstitucional: ADI 6\.600/);
  assert.doesNotMatch(corpo('estatuto-militares-pi', '91'), /^[\s.]+$/m);
  assert.match(corpo('lei-organica-imperatriz', '15'), /reelei/);
  assert.match(corpo('estatuto-militares-ce', '30'), /Segundo-Tenente/);
  assert.match(corpo('estatuto-militares-ce', '62'), /20 \(vinte\) dias|vinte dias/);
  assert.match(corpo('estatuto-militares-ce', '182'), /redação anterior/);
  for (const lei of CATALOGO_LEIS) {
    for (const b of textos.get(lei.id)!.blocos.filter(ehArtigo)) {
      assert.doesNotMatch(b.p.map(textoDe).join('\n'), /^[\s.…]*$/m, `${lei.id} ${b.n}`);
    }
  }
});

test('comentários de prova ficam no artigo que comentam', () => {
  assert.deepEqual(artigosCitados('Arts. 33, § 4º e 51 (Lei 11.343/06)'), ['33', '51']);
  assert.deepEqual(artigosCitados('Art. 144, §§ 2º, 4º, 5º-A, 8º, 8º-A e 10'), ['144']);
  assert.deepEqual(artigosCitados('Lei 8.429/92, Art. 1º, §§ 1º e 2º'), ['1']);
  for (const lei of ACERVO_LEIS) {
    if (!lei.integral || lei.comentados.every((c) => !artigosCitados(c.numero).length)) continue;
    assert.ok(dicasPorArtigo(textos.get(lei.id)!, lei.comentados).size, lei.id);
  }
});

test('busca aceita número de artigo e palavra sem acento', () => {
  assert.equal(lerNumeroArtigo('art. 121-a'), '121-A');
  assert.equal(lerNumeroArtigo('1.228'), '1228');
  assert.equal(lerNumeroArtigo('prazo de 5 dias'), null);
  assert.ok(indiceDoArtigo(textos.get('codigo-civil')!, '1228') > 0);
  const cp = textos.get('cp')!;
  assert.ok(buscarNaLei(cp, 'feminicidio').includes(indiceDoArtigo(cp, '121-A')));
});

test('treino de memória esconde prazos e penas e preserva referências', () => {
  const ocultos = (t: string) => esconderTermos(t).filter((x) => x.oculto).map((x) => x.texto);
  assert.deepEqual(ocultos('Pena - reclusão, de 6 (seis) a 20 (vinte) anos.'), ['reclusão', '6 (seis)', '20 (vinte) anos']);
  assert.deepEqual(ocultos('§ 4º nos termos do art. 28 da Lei nº 11.343, de 23 de agosto de 2006'), []);
  assert.deepEqual(ocultos('deverão ser cumpridos ao menos 25% (vinte e cinco por cento) da pena'), ['25% (vinte e cinco por cento)']);
  const frase = 'O prazo é de 10 dias, salvo motivo justo.';
  assert.equal(esconderTermos(frase).map((x) => x.texto).join(''), frase);
});

test('o texto das leis não tem letra quebrada por codificação errada', () => {
  assert.deepEqual([...textos].filter(([, lei]) => /[\u0080-\u009f\ufffd]/.test(JSON.stringify(lei))).map(([id]) => id), []);
});
