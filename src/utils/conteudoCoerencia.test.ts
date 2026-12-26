import assert from 'node:assert/strict';
import test from 'node:test';
import { QUESTOES_DATA } from '../data/questoes';
import { CASOS_DISCURSIVOS } from '../data/discursivas';
import { TEORIA_COMPLETA_DATA } from '../data/teoriaCompleta';
import { enriquecerTopicoTeoria } from './teoriaEnrichment';
import { semAcento } from './buscaTexto';
import { CONCURSOS_DATA } from '../data/concursos';
import INDICE_PROVAS from '../data/provasReais/indice.json';
import { BANCO_PROVAS } from './bancoProvasTeste';

const AULAS = TEORIA_COMPLETA_DATA.flatMap((m) => m.topicos.map((t) => enriquecerTopicoTeoria(m, t)));

test('na regressão linear, a inclinação da reta tem o sinal da correlação', () => {
  let conferidas = 0;
  for (const q of QUESTOES_DATA) {
    const texto = `${q.enunciado}`;
    const reta = texto.match(/Ŷ = [\d.,]+ ([+−-]) [\d.,]+ ?X/);
    const r = texto.match(/\br = ([-−+]?)\d/);
    if (!reta || !r) continue;
    conferidas += 1;
    assert.equal(reta[1] === '+', !/[-−]/.test(r[1]), `${q.id}: ${texto}`);
  }
  assert.ok(conferidas > 10, `só ${conferidas} questões conferidas`);
});

test('aula e questão de treino não atribuem hábito à banca sem fonte', () => {
  const habito = /aten[çc][ãa]o ao (cebraspe|cespe|fgv|fcc)\b|pegadinha t[íi]pica|em provas (da|do) [^.]{0,40}\bmistura\b|padr[ãa]o da pf\b|\bbancas? (trocam?|invertem?|misturam?|confundem?|exploram?|tentam?|testam?|afirmam?|embaralham?|narram?|descrevem?|chamam?|dizem|diz|cobram?|descontam?|corrigem?|corrige|querem?|quer|pontuam?|procuram?|esperam?|valorizam?|costumam?)\b|\bpadr[ãa]o (cebraspe|fgv|fcc|fsadu|uema)[^:]{0,25}: *(cobra|usa|troca)|\balternativas?\b[^.;]{0,60}\bcostumam? (ser|estar) (a |as )?(errad|cert|corret)|\bresposta\b[^.;]{0,40}\bcostuma estar (entre|depois)|\bcostumam? (tornar o item|indicar) err|\b(a prova|as provas|o examinador|o cebraspe|os editais[^.]{0,25}) (cobram?|querem?|pedem? conta|avalia|procura|trocam)\b|\bbancas (usam|fabricam|marcam)\b|\ba banca (entrega|flexiona|contextualiza|corta|copia|pega|altera|sabe|monta|compara|prop[õo]e|invoca|alega|informa|passa)(?![a-zà-ú])|aten[çc][ãa]o da banca|as provas unem|\bcobrad[ao]s (em concursos recentes|pelas bancas)|as provas recentes cobram|centro da prova|jeito cl[áa]ssico|\bno (cebraspe|cespe), sempre|(cl[áa]ssic[oa]|erro t[íi]pico) do (cebraspe|cespe|fgv|fcc)|\bcobrad[ao]s de forma direta|candidatos? (leigo|marcarem)/i;
  const textos = [
    ...AULAS.map((a) => [a.id, JSON.stringify(a)]),
    ...QUESTOES_DATA.filter((q) => q.tipo !== 'REAL').map((q) => [q.id, JSON.stringify(q)]),
    ...CASOS_DISCURSIVOS.map((d) => [d.id, JSON.stringify(d)]),
  ];
  const achados = textos.flatMap(([id, t]) => { const m = t.match(habito); return m ? [`${id}: ${m[0]}`] : []; });
  assert.deepEqual(achados, []);
});

test('explicação não lista as alternativas pela letra, que muda quando o app as redistribui', () => {
  const lista = /(^|\n)\s*[-•*]\s*[A-E]\s*[:)]|\bassertivas? [A-E]\b/;
  const achados = QUESTOES_DATA.filter((q) => q.tipo !== 'REAL' && (q.alternativas?.length ?? 0) > 2 && lista.test(q.explicacao)).map((q) => q.id);
  assert.deepEqual(achados, []);
});

test('a mesma pegadinha não aparece duas vezes na aula', () => {
  const palavras = (s: string) => new Set(semAcento(s).match(/[a-z0-9]{4,}/g) ?? []);
  const repetidas = AULAS.flatMap((aula) => {
    const lista = (aula.pegadinhasComparadas ?? []).map((p) => palavras(`${p.certo} ${p.pegadinha}`));
    return lista.flatMap((a, i) => lista.slice(i + 1).flatMap((b) => {
      if (Math.min(a.size, b.size) < 6) return [];
      const comuns = [...a].filter((x) => b.has(x)).length;
      return comuns / Math.min(a.size, b.size) >= 0.7 ? [aula.id] : [];
    }));
  });
  assert.deepEqual(repetidas, []);
});

test('Súmula 269 do STJ só aparece para reincidente com reclusão de até 4 anos', () => {
  const regime = QUESTOES_DATA.filter((q) => q.id.startsWith('ppl-reg-'));
  assert.ok(regime.length >= 50);
  for (const q of regime) {
    const anos = Number(q.enunciado.match(/(\d+) anos? de (?:reclusão|detenção)/)?.[1]);
    const cabe = /reincidente/.test(q.enunciado) && /de reclusão/.test(q.enunciado) && anos <= 4;
    assert.equal(/Súmula 269/.test(q.enunciado), cabe, `${q.id}: ${q.enunciado}`);
  }
});

test('comentário de prova oficial fala com o aluno, sem recado interno de produção', () => {
  const interno = /chave (oficial|da banca|definitiva)|justificativa preliminar do caderno|silenciosamente a|tensão documentada|foi preservada com/i;
  const achados = BANCO_PROVAS.questoes.flatMap((q) => {
    const texto = [q.explicacao, q.padraoErroExplorado, q.armadilhaIdentificada, q.estrategiaResolucao].join(' ');
    const m = texto.match(interno);
    return m ? [`${q.id}: ${m[0]}`] : [];
  });
  assert.deepEqual(achados, []);
});

test('questão oficial de tema nacional não fica na matéria do Maranhão, nem ciência na de trânsito', () => {
  const doBrasil = /^(hist-brasil|geo-brasil|geo-industria|hist-geral|geo-geral)/;
  const ciencia = /^(bio|fis|qui|prf-fisica)-/;
  const trocadas = BANCO_PROVAS.questoes.filter((q) =>
    (q.disciplinaId === 'geohistoria-imperatriz' && doBrasil.test(q.topicoId)) ||
    (/^(contran|ctb)/.test(q.disciplinaId) && ciencia.test(q.topicoId))
  );
  assert.deepEqual(trocadas.map((q) => `${q.id}: ${q.disciplinaId} × ${q.topicoId}`), []);
});

test('questão sobre lei de um estado não chega a carreira de outro', () => {
  const ufDaCarreira = new Map(CONCURSOS_DATA.map((c) => [c.id, c.uf ?? 'BR']));
  const ufDaProva = new Map((INDICE_PROVAS as { id: string; uf: string }[]).map((p) => [p.id, p.uf]));
  const deUmEstado = /(estatuto|lei org[aâ]nica|regulamento disciplinar|regime jur[ií]dico)[^.;]{0,90}\b(d[aeo]s? )(estado d|pol[ií]cia civil do (estado|distrito))|constitui[cç][aã]o do estado d[aeo] [A-Z]/i;
  const fora = BANCO_PROVAS.questoes.flatMap((q) => {
    const ufs = (q.provas ?? []).map((p) => ufDaProva.get(p) ?? 'BR');
    if (ufs.includes('BR') || /^(portugues|geohistoria)/.test(q.disciplinaId) || !deUmEstado.test(q.enunciado)) return [];
    // Estado fictício e item que cobra também a Constituição Federal servem a todos.
    if (/\bEstado (Alfa|Beta)\b|Tanto a CF/.test(q.enunciado)) return [];
    const intrusas = q.concursoAlvo.filter((c) => !q.provaDoCargo?.includes(c) && !ufs.includes(ufDaCarreira.get(c) ?? 'BR'));
    return intrusas.length ? [`${q.id}: ${intrusas.slice(0, 3).join(', ')}`] : [];
  });
  assert.deepEqual(fora, []);
  const treino = QUESTOES_DATA.filter((q) => /^pp-ma-|^to-|^itz-|imperatriz/.test(q.topicoId)).flatMap((q) =>
    q.concursoAlvo.filter((c) => !['MA', 'TO'].includes(ufDaCarreira.get(c) ?? 'BR')).map((c) => `${q.id}: ${c}`)
  );
  assert.deepEqual(treino, []);
  assert.deepEqual(QUESTOES_DATA.filter((q) => !q.concursoAlvo.length).map((q) => q.id), [], 'treino sem carreira');
});

test('toda matéria aparece com nome de gente, não com o código interno', () => {
  const codigos = new Set([...QUESTOES_DATA, ...BANCO_PROVAS.questoes].filter((q) => /^[a-z]+(-[a-z]+)*$/.test(q.disciplinaNome)).map((q) => q.disciplinaNome));
  assert.deepEqual([...codigos], []);
});

test('a dica da questão fala do mesmo assunto do caso', () => {
  const erros = QUESTOES_DATA.flatMap((q) => {
    const dica = `${q.armadilhaIdentificada ?? ''} ${q.estrategiaResolucao ?? ''}`;
    if (/^ca-rem-/.test(q.id) && /policiais (entram|cumprem)|repercussão interestadual/.test(q.enunciado) && /remédio|\bHC\b|ameaça à locomoção/.test(dica)) return [`${q.id}: remédio`];
    if (/^ex-cont-ce-/.test(q.id) && /retificadora/i.test(dica) && !/retificadora|dedução/i.test(q.enunciado)) return [`${q.id}: retificadora`];
    return [];
  });
  assert.deepEqual(erros, []);
});

test('enunciado não põe parênteses dentro de parênteses', () => {
  const codigo = /→|∧|∨|↔|~|\^|=|print|range|COUNT/;
  const dentro = /\([^()]*\([^()]*\)[^()]*\)/;
  assert.deepEqual(QUESTOES_DATA.filter((q) => dentro.test(q.enunciado) && !codigo.test(q.enunciado)).map((q) => q.id), []);
});

test('fração da pena é escrita em português correto', () => {
  const errado = /\bmais de a (metade|terça)|\bde a metade\b/i;
  assert.deepEqual(QUESTOES_DATA.filter((q) => errado.test(JSON.stringify(q))).map((q) => q.id), []);
});

test('motivos gerados não saem com "a a" nem com frase quebrada', () => {
  const ruins = QUESTOES_DATA.filter((q) => / a a (metade|terça|totalidade)|é o que decorre de:/.test(JSON.stringify(q.justificativaAlternativas ?? {}))).map((q) => q.id);
  assert.deepEqual(ruins, []);
});
