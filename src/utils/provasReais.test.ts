import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { CONCURSOS_DATA } from '../data/concursos';
import { TEORIA_COMPLETA_DATA } from '../data/teoriaCompleta';
import { QUESTOES_DATA } from '../data/questoes';
import { AULAS_IRMAS, TOPICOS_DE_TREINO_POR_AULA } from '../data/aulasPorTopico';
import INDICE_TEORIA from '../data/indiceTeoria.json';
import { avisarMudancaLegislativa } from './atualizacaoLegislativa';
import { BANCO_PROVAS, INDICE_PROVAS, PACOTES_PROVAS } from './bancoProvasTeste';
import { aulaDoTopico, indexarTeoria, topicosDaAula } from './indiceTeoria';
import { ordenarPorRelevancia } from './ordemQuestoes';
import { minutosSugeridos, penalidadeDaProva, questoesDaProva } from './provasReais';
import { resolverTreinoDaAula, rotuloTreino } from './treinoAula';

const { questoes, provas, apelidos } = BANCO_PROVAS;
const porId = new Map(questoes.map((q) => [q.id, q]));
const aulas = TEORIA_COMPLETA_DATA.flatMap((m) => m.topicos.map((t) => ({ modulo: m.id, id: t.id })));

test('cadernos oficiais: índice e pacotes contam a mesma história', () => {
  assert.ok(INDICE_PROVAS.length >= 85, `${INDICE_PROVAS.length} provas`);
  assert.ok(questoes.length >= 6424, `${questoes.length} questões`);
  assert.equal(porId.size, questoes.length, 'IDs repetidos');
  const pacotes = new Set(PACOTES_PROVAS.map((p) => p.nome));
  const materiaDa = new Map(PACOTES_PROVAS.flatMap((p) => p.pacote.questoes.map((q) => [q.id, q.d] as const)));
  for (const prova of INDICE_PROVAS) {
    const itens = provas.get(prova.id) ?? [];
    assert.ok(pacotes.has(prova.pacote), prova.id);
    assert.equal(itens.length, prova.questoes, prova.id);
    assert.ok(itens.every(([, id]) => porId.has(id)), `${prova.id}: questão ausente`);
    assert.equal(new Set(itens.map(([n]) => n)).size, itens.length, `${prova.id}: número repetido`);
    assert.equal(Math.max(...itens.map(([n]) => n)), prova.ultimaNumerada, prova.id);
    const porMateria: Record<string, number> = {};
    for (const [, id] of itens) porMateria[materiaDa.get(id)!] = (porMateria[materiaDa.get(id)!] ?? 0) + 1;
    assert.deepEqual(prova.disciplinas, porMateria, prova.id);
    assert.match(prova.fonteUrl, /^https:\/\//, prova.id);
  }
});

test('cadernos oficiais: toda questão tem gabarito válido, prova de origem e tópico existente', () => {
  const idsAulas = new Set(aulas.map((a) => a.id));
  const carreiras = new Set(CONCURSOS_DATA.map((c) => c.id));
  for (const { pacote } of PACOTES_PROVAS) {
    for (const q of pacote.questoes) if (q.t) assert.ok(idsAulas.has(q.t), `${q.id}: aula ${q.t}`);
  }
  for (const q of questoes) {
    assert.ok(q.alternativas!.some((a) => a.letra === q.gabaritoOficial), `${q.id}: gabarito ${q.gabaritoOficial}`);
    assert.ok(q.alternativas!.every((a) => a.texto.trim()), `${q.id}: alternativa vazia`);
    assert.ok(q.enunciado.trim().length > 5, q.id);
    assert.ok(q.provas?.length && q.fonteOficialUrl && q.numeroOriginal, q.id);
    assert.ok(q.concursoAlvo.every((c) => carreiras.has(c)), q.id);
    if (q.imagemBaseUrl) {
      assert.ok(existsSync(new URL(`../../public${q.imagemBaseUrl}`, import.meta.url)), `${q.id}: ${q.imagemBaseUrl}`);
      assert.ok(q.imagemBaseAlt, `${q.id}: imagem sem descrição`);
    }
  }
});

test('IDs antigos continuam levando a uma questão que existe', () => {
  for (const [antigo, atual] of apelidos) {
    assert.ok(porId.has(atual), `${antigo} -> ${atual}`);
    assert.ok(!porId.has(antigo), antigo);
  }
});

test('questoesDaProva segue o caderno e usa o número daquela aplicação', () => {
  const prova = INDICE_PROVAS.find((p) => p.id === 'pcma2026delegado')!;
  const lista = questoesDaProva(prova, provas.get(prova.id), porId);
  assert.equal(lista.length, prova.questoes);
  assert.deepEqual(lista.map((q) => q.numeroOriginal), [...lista.map((q) => q.numeroOriginal!)].sort((a, b) => a - b));
  assert.equal(minutosSugeridos(prova) % 5, 0);
  assert.equal(penalidadeDaProva({ formato: 'CERTO_ERRADO', banca: 'CEBRASPE / CESPE' }), 1);
  assert.equal(penalidadeDaProva({ formato: 'MULTIPLA_ESCOLHA', banca: 'CEBRASPE / CESPE' }), 0);
});

test('índice leve da teoria está em dia com as aulas (npm run gerar:indice-teoria)', () => {
  assert.deepEqual(INDICE_TEORIA, indexarTeoria(TEORIA_COMPLETA_DATA));
});

test('tópicos do banco de treino apontam para aulas que existem', () => {
  const ids = new Set(aulas.map((a) => a.id));
  const treino = new Set(QUESTOES_DATA.map((q) => q.topicoId));
  const vistos = new Set<string>();
  for (const [aula, topicos] of Object.entries(TOPICOS_DE_TREINO_POR_AULA)) {
    assert.ok(ids.has(aula), aula);
    for (const t of topicos) {
      assert.ok(!vistos.has(t), `${t} em duas aulas`);
      assert.ok(treino.has(t), `${t} não existe no banco`);
      vistos.add(t);
      assert.equal(aulaDoTopico(t)?.topicoId, aula);
    }
  }
  for (const id of AULAS_IRMAS.flat()) assert.ok(ids.has(id), id);
  const semAula = [...treino].filter((t) => !aulaDoTopico(t));
  assert.deepEqual(semAula, [], 'tópicos de treino sem aula');
});

/** Aulas de redação: o treino é escrever, na aba Discursivas. */
const SEM_OBJETIVA = new Set(['red-dissertacao-policial-cebraspe', 'red-estudo-caso-policial-espelho']);

test('cada aula tem questões para praticar', () => {
  const banco = [...questoes, ...QUESTOES_DATA];
  const sem = aulas.filter((a) => !SEM_OBJETIVA.has(a.id) && !resolverTreinoDaAula(banco, a.id, 'pcma-investigador'));
  assert.deepEqual(sem.map((a) => a.id), []);
});

test('treino da aula reúne aulas irmãs e conta as oficiais da carreira', () => {
  assert.ok(topicosDaAula('crimes-contra-patrimonio').includes('crimes-patrimonio'));
  assert.ok(topicosDaAula('leg-drogas-11343-tema506').includes('lei-drogas-porte-trafico'));
  const treino = resolverTreinoDaAula(questoes, 'crimes-contra-patrimonio', 'pcma-investigador')!;
  assert.ok(treino.daCarreira);
  assert.equal(treino.oficiais, treino.total);
  assert.equal(rotuloTreino({ total: 1, oficiais: 0 }), '1 questão de treino');
  assert.equal(rotuloTreino({ total: 1200, oficiais: 200 }), '1.200 questões, 200 de prova oficial');
  assert.equal(resolverTreinoDaAula(questoes, 'inexistente', 'pcma-investigador'), undefined);
});

test('treino da aula completa com as demais carreiras quando a ativa tem menos de dez questões', () => {
  const banco = [...questoes, ...QUESTOES_DATA];
  for (const aula of aulas) {
    const treino = resolverTreinoDaAula(banco, aula.id, 'pcma-investigador');
    if (!treino) continue;
    const ids = new Set(treino.topicosIds);
    const todas = banco.filter((q) => ids.has(q.topicoId)).length;
    assert.ok(treino.total >= Math.min(10, todas), `${aula.id}: ${treino.total} de ${todas}`);
    if (!treino.daCarreira) assert.equal(treino.total, todas, aula.id);
  }
});

test('ordenarPorRelevancia: prova do cargo, mesma banca, outras provas e só então treino', () => {
  const concurso = CONCURSOS_DATA.find((c) => c.id === 'pcma-investigador')!;
  const lista = ordenarPorRelevancia([...QUESTOES_DATA.slice(0, 50), ...questoes], concurso);
  const primeira = lista[0];
  assert.ok(primeira.provaDoCargo?.includes(concurso.id), primeira.id);
  const ultimaReal = lista.findLastIndex((q) => q.tipo === 'REAL');
  const primeiroTreino = lista.findIndex((q) => q.tipo !== 'REAL');
  assert.ok(ultimaReal < primeiroTreino);
  const prf = CONCURSOS_DATA.find((c) => c.id === 'prf-policial')!;
  assert.equal(ordenarPorRelevancia(questoes, prf)[0].disciplinaId, 'ctb-especifica', 'maior peso do edital primeiro');
});

test('avisos de mudança legislativa só aparecem quando a questão trata do ponto alterado', () => {
  const comAviso = questoes.filter((q) => q.notaAdaptacao);
  assert.ok(comAviso.length > 0 && comAviso.length < questoes.length * 0.1, `${comAviso.length} avisos`);
  const semRelacao = questoes.filter((q) => ['raciocinio-logico', 'biologia'].includes(q.disciplinaId));
  assert.ok(semRelacao.every((q) => !avisarMudancaLegislativa(q)));
});

test('questão de Direito Tributário fala de tributo, orçamento ou finanças (e não de "atributo" do ato administrativo)', () => {
  const vocabulario = /(?<!a)tribut|impost|\btaxa|fisc|contribui|orçament|\bLRF\b|responsabilidade fiscal|receita|despesa|isenç|imunidade|ICMS|IPVA|\bLOA\b|\bLDO\b|\bPPA\b|\bCND\b|dívida ativa/i;
  const fora = questoes.filter(
    (q) =>
      q.disciplinaId === 'dir-tributario' &&
      !vocabulario.test([q.enunciado, ...(q.alternativas ?? []).map((a) => a.texto)].join(' ')),
  );
  assert.deepEqual(fora.map((q) => q.id), []);
});

test('curso de formação não conta como prova do cargo', () => {
  const curso = questoes.filter((q) => q.id.startsWith('real-prf2021cfp2-'));
  assert.ok(curso.length > 0);
  assert.ok(curso.every((q) => !q.provaDoCargo?.length));
  const prf = CONCURSOS_DATA.find((c) => c.id === 'prf-policial')!;
  const primeiras = ordenarPorRelevancia(questoes.filter((q) => q.concursoAlvo.includes(prf.id)), prf).slice(0, 100);
  assert.ok(primeiras.length === 100 && primeiras.every((q) => q.provaDoCargo?.includes(prf.id) && !q.id.includes('cfp')));
});

test('questões oficiais trazem o texto que citam, sem sobras de conversão nem comentário de molde', () => {
  const codigo = /\b(?:texto|text) ((?:CG|CB|CE|LP-)?\d*[A-Z]+\d+[A-Z-]*\w*(?:-[IVX]+)?)\b/;
  const sobra = /painel de leitura|painel do caderno|Espaço livre|\|\||[\uE000-\uF8FF\uFFFD]/;
  const molde = /implementado\.|sustentado pela alternativa correta/;
  for (const { pacote } of PACOTES_PROVAS) {
    for (const texto of pacote.textos) {
      assert.doesNotMatch(texto, sobra, texto.slice(0, 80));
      assert.doesNotMatch(texto, /^Caderno oficial/, texto.slice(0, 80));
    }
    for (const q of pacote.questoes) {
      const conteudo = [q.e, ...(q.o ?? [])].join(' ');
      assert.doesNotMatch(conteudo, sobra, q.id);
      if (q.x) assert.doesNotMatch(q.x, molde, q.id);
      const citado = conteudo.match(codigo)?.[1];
      if (citado) {
        assert.ok(q.b !== undefined, `${q.id} cita o texto ${citado} e não tem texto de apoio`);
        assert.ok(pacote.textos[q.b!].includes(citado), `${q.id} cita ${citado}, mas o texto ligado é outro`);
      }
    }
  }
});

test('questões oficiais mostram um item por linha, como no caderno', () => {
  const coladas = /(?:^|[.;:”"?] |[a-zà-ú] )I(?:\.| —| –)? (?=\S)[^\n]*[.;:”"?),] II(?:\.| —| –)? (?=\S)[^\n]*[.;:”"?),] III(?:\.| —| –)? (?=[\S])/m;
  const citaDeclaracoes = /declarações? I/;
  const ruins = BANCO_PROVAS.questoes.filter((q) => coladas.test(q.enunciado) && !citaDeclaracoes.test(q.enunciado));
  assert.deepEqual(ruins.map((q) => q.id), []);
});

test('dicas das questões oficiais são da própria questão, não uma frase repetida', () => {
  const normaliza = (t: string) => t.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
  for (const campo of ['er', 'ar', 'es'] as const) {
    const donos = new Map<string, string>();
    for (const { pacote } of PACOTES_PROVAS) {
      for (const q of pacote.questoes) {
        if (q[campo] === undefined) continue;
        const chave = normaliza(q[campo]);
        assert.ok(chave, `${q.id} tem ${campo} vazio`);
        assert.ok(!donos.has(chave), `${q.id} e ${donos.get(chave)} repetem "${q[campo]}"`);
        donos.set(chave, q.id);
      }
    }
  }
});

test('comentário de prova oficial explica a resposta e não traz nota de bastidor nem frase cortada', () => {
  const bastidor = /chave oficial|preserv\w* (o|a) (gabarito|chave|linha)|deve ser preservad|gabarito definitiva|a correta é a d|tensão (técnica|doutrinária|didática|textual)|documentad[ao]\.$/i;
  const cortada = /( d[aeo]| a| e| que| com)\.$/;
  const ruins = BANCO_PROVAS.questoes
    .filter((q) => bastidor.test(q.explicacao) || cortada.test(q.explicacao.trim()))
    .map((q) => q.id);
  assert.deepEqual(ruins, []);
});

test('todo complemento de aula nascido de prova oficial aponta para uma aula que existe', async () => {
  const { COMPLEMENTOS_PROVAS } = await import('../data/teoriaComplementosProvas');
  const { TEORIA_COMPLETA_DATA } = await import('../data/teoriaCompleta');
  const aulas = new Set(TEORIA_COMPLETA_DATA.flatMap((m) => m.topicos.map((t) => t.id)));
  assert.deepEqual(Object.keys(COMPLEMENTOS_PROVAS).filter((id) => !aulas.has(id)), []);
});
