import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import test from 'node:test';
import { PERFIS_BANCAS, resolverPerfilBanca } from '../data/bancasPerfil';
import { CONCURSOS_DATA } from '../data/concursos';
import type { RefLei } from '../data/leis/leisPorAula';
import { REFERENCIAS_POLICIAIS } from '../data/editaisPoliciais';
import { QUESTOES_DATA } from '../data/questoes';
import { TEORIA_COMPLETA_DATA } from '../data/teoriaCompleta';
import type { TentativaRegistro } from '../types';
import type { MapaEditalVerticalizado } from '../types/autonomy';
import { BANCO_PROVAS } from './bancoProvasTeste';
import {
  calcularDominioDisciplinasEdital,
  calcularProximosPassosEdital,
  calcularRaioXBanca,
  questaoPertenceABanca,
} from './bancaEditalIntelligence';
import { conceitosParecidos } from './didaticaDiscursivaEngine';
import {
  calcularEstatisticasEditalVerticalizado,
  gerarChaveSubitemEdital,
  indexarTreinoEdital,
  resolverLinksTopicoEdital,
  resolverTreinoEdital,
  topicosTeoriaDoEdital,
} from './editalLinks';
import { leiDoAcervo } from './leiSecaAcervo';
import { enriquecerTopicoTeoria } from './teoriaEnrichment';

// Medicina legal, direito civil e outras do delegado só têm questões oficiais.
const TREINO = [...QUESTOES_DATA, ...BANCO_PROVAS.questoes];

const conferirLeis = ({ leis }: { leis: RefLei[] }) => {
  for (const ref of leis) assert.ok(leiDoAcervo(ref.id), ref.id);
};

test('cada filtro do edital encontra treino na carreira e o primeiro erro entra no domínio e na prioridade', () => {
  for (const concurso of CONCURSOS_DATA) {
    const indice = indexarTreinoEdital(concurso.id, TREINO);
    const aulas = topicosTeoriaDoEdital(concurso);
    assert.ok(aulas.size > 0, concurso.id);
    for (const disciplina of concurso.disciplinas) {
      for (const topico of disciplina.topicos) {
        const links = resolverLinksTopicoEdital(concurso.id, disciplina.id, topico);
        assert.ok(aulas.get(links.teoriaModuloId)?.has(links.teoriaTopicoId!), topico.id);
        conferirLeis(links);
        const treino = resolverTreinoEdital(indice, topico.id, links.questoesDisciplinaId, links.teoriaTopicoId);
        assert.ok(treino, `${concurso.id}/${topico.id}`);
        const questao = TREINO.find((q) => q.concursoAlvo.includes(concurso.id)
          && (treino.topicosIds ? treino.topicosIds.includes(q.topicoId) : q.disciplinaId === treino.disciplinaId));
        assert.ok(questao, topico.id);
        if (topico.id === 'prf-geo-fronteiras') {
          assert.equal(questao.topicoId, 'prf-geopolitica-direitos-rodovias');
        }
        if (topico !== disciplina.topicos[0]) continue;
        const tentativa = { questaoId: questao.id, acertou: false } as TentativaRegistro;
        const dominio = calcularDominioDisciplinasEdital(concurso, [questao], [tentativa]);
        assert.equal(dominio[disciplina.id].resolvidas, 1, disciplina.id);
        assert.equal(dominio[disciplina.id].taxaAcerto, 0, disciplina.id);
        const passos = calcularProximosPassosEdital(concurso, {}, dominio, Infinity);
        assert.equal(passos.find((p) => p.topicoId === topico.id)?.taxaAcertoDisciplina, 0, topico.id);
      }
    }
  }
  assert.equal(resolverTreinoEdital(new Map(), 'sem-topico', 'sem-disciplina'), undefined);
});

test('PCMA com teoria e questões praticadas mostra 40% no checklist e nos próximos passos', () => {
  const pcma = CONCURSOS_DATA.find((c) => c.id === 'pcma-investigador')!;
  const mapa: MapaEditalVerticalizado = {};
  for (const disciplina of pcma.disciplinas) {
    for (const topico of disciplina.topicos) {
      topico.subitens.forEach((_, i) => {
        mapa[gerarChaveSubitemEdital(pcma.id, topico.id, i)] = {
          teoria: true, questoes: true, leiSeca: false, revisao1: false, revisao2: false,
        };
      });
    }
  }
  const stats = calcularEstatisticasEditalVerticalizado(pcma, mapa);
  assert.equal(stats.subitensCompletos, stats.totalSubitens);
  assert.equal(stats.percentualGeral, 40);
  const passos = calcularProximosPassosEdital(pcma, mapa, {}, Infinity);
  assert.ok(passos.length);
  for (const passo of passos) {
    assert.equal(passo.percentualChecklist, 40);
    assert.equal(passo.acaoRecomendada, passo.leis.length ? 'leiSeca' : 'teoria');
  }
});

test('teoria abre destinos válidos e a aula de banco relacional compara SQL', () => {
  const modulo = TEORIA_COMPLETA_DATA.find((m) => m.id === 'ti-avancada-pf')!;
  const sql = modulo.topicos.find((t) => t.id === 'ti-pf-bd-sql-acid')!;
  assert.deepEqual(conceitosParecidos(sql.titulo).map((q) => [q.conceitoA, q.conceitoB]),
    [['WHERE', 'HAVING'], ['INNER JOIN', 'LEFT JOIN']]);
  for (const materia of TEORIA_COMPLETA_DATA) {
    for (const topico of materia.topicos) conferirLeis(enriquecerTopicoTeoria(materia, topico));
  }
  const semTreino = enriquecerTopicoTeoria({ ...modulo, id: 'sem-modulo' }, {
    ...sql, id: 'sem-aula', questoesDisciplinaId: undefined, questoesRelacionadasIds: [],
  });
  assert.deepEqual(semTreino.questoesRelacionadasIds, []);
  assert.notEqual(semTreino.questoesDisciplinaId, 'portugues');
});

test('banco ativo preserva o treino e separa atribuições contestadas do inventário', () => {
  assert.ok(QUESTOES_DATA.length >= 4500, `banco de treino encolheu: ${QUESTOES_DATA.length}`);
  assert.equal(QUESTOES_DATA.filter((q) => q.tipo === 'REAL').length, 0);
  for (const [id, numero] of [['01', '92'], ['02', '94']]) {
    const q = QUESTOES_DATA.find((item) => item.id === 'cebraspe-pcdf-custodia-' + id)!;
    assert.equal(q.tipo, 'ADAPTADA');
    assert.ok(q.notaAdaptacao?.includes(numero));
    assert.doesNotMatch(q.concursoOrigem, /PCDF/);
    assert.notEqual(q.numeroOriginal, Number(numero));
  }
  const pix = QUESTOES_DATA.find((q) => q.id === 'fgv-pcma-penal-01')!;
  assert.equal(pix.tipo, 'ADAPTADA');
  assert.match(pix.notaAdaptacao!, /Pix/);
  const lep = QUESTOES_DATA.find((q) => q.id === 'lac-lep-org-02')!;
  const patronato = lep.alternativas!.find((a) => /Patronato/.test(a.texto))!.letra;
  assert.match(lep.justificativaAlternativas![patronato], /incisos VI e VII. Não são a exceção/);
  assert.ok(!QUESTOES_DATA.some((q) => /MRPR/.test(q.fonteNome) && /academia.org/.test(q.fonteOficialUrl)));
});

test('bancas têm filtros sem sobreposição e distinguem treino, recortes e ausência de amostra', () => {
  assert.equal(resolverPerfilBanca('fab'), 'depens');
  assert.equal(resolverPerfilBanca('exercito'), 'decex');
  assert.equal(resolverPerfilBanca('ibade'), undefined);
  const bancas = Object.keys(PERFIS_BANCAS);
  for (const nome of new Set(QUESTOES_DATA.map((q) => q.banca))) {
    const q = QUESTOES_DATA.find((item) => item.banca === nome)!;
    assert.equal(bancas.filter((id) => questaoPertenceABanca(q, id)).length, 1, nome);
  }
  const base = { ...QUESTOES_DATA[0], banca: 'CEBRASPE' };
  const raio = calcularRaioXBanca('cebraspe', [
    { ...base, id: 'real-adaptada', tipo: 'ADAPTADA' },
    { ...base, id: 'recorte-importado', tipo: 'REAL' },
  ], []);
  assert.equal(raio.questoesReaisOficiais, 0);
  assert.equal(raio.amostra, 'TREINO');
  assert.equal(raio.percentualGabaritoCerto, null);
  const provas = calcularRaioXBanca('cebraspe', [...BANCO_PROVAS.questoes, ...QUESTOES_DATA], []);
  assert.equal(provas.amostra, 'OFICIAL');
  assert.equal(provas.percentualCertoErrado + provas.percentualMultiplaEscolha, 100);
  assert.equal(provas.topTopicos.length, 8);
  assert.ok(provas.totalQuestoesBanco > provas.questoesReaisOficiais);
  assert.match(calcularRaioXBanca('marinha', [], []).vereditoTatico, /Sem questões/);
});

test('o conteúdo não inventa frequência de cobrança nem taxa de acerto', () => {
  const invencao = /descarte primeiro as alternativas|elimine qualquer opção com termos absolutos|(pegadinha|troca) comum|erro comum(:| é| no item|')|é o erro comum|questões de nível difícil|erros? cl[áa]ssicos?|(enunciado|prova|questão|pergunta|armadilha|banca) quase sempre |quase sempre decide|(maior|boa) parte das questões|(resolvem?|eliminam?) (a )?metade d|cobrad[ao]s em provas?\b|cl[áa]ssic[ao] (em|de) provas?|nas provas, o (miolo|ponto)|alto retorno em prova|que mais (separa|gera anula|escapa)|divisor de águas nas provas|pontos certeiros|campe(ã|ão|on[íi]ssim[oa]) (de|em) (prova|concurso|cobran)|tema #\d|mais importantes? (em|nas?|para) (as? |os? )?(prova|concurso|banca|pmma|prf\b|pf\b)|resolve (múltiplas|várias|muitas) questões|pegadinhas? (\S+ )?clássicas?|(que|assuntos?|pontos?|crimes?|prazos?) mais (caem|caíram|aparecem?)\b|maior (pegadinha|armadilha) d|nomes? mais trocados?|presença forte (em|nas) |costumam? ser [^.]{0,30}pela banca|(decide|resolve|vale)m? (cerca de )?metade da prova|(resolve|acerto imediato|chave|ouro)[^.]{0,25}(qualquer|toda) questão|quase toda questão|maiores (pegadinhas|armadilhas)|cobrad[ao]s? literalmente|costuma ser testad|(pegadinha|erro|armadilha|troca)s? (é |são )?(a |o )?mais (comum|comuns|frequentes?)|(erro|erros|pegadinha|armadilha|troca) mais (comum|comuns|frequentes?)|entre os (tópicos |temas )?mais frequentes|cobrança (crescente|certa|frequente|tradicional)|(temas?|tópicos?) (obrigatórios? (em|para)|centrais nas provas)|costumam? (cobrar|ser cobrad|cair)|(item|questão) clássic[ao]|reiteradamente (em prova|por \w)|cobrad\S+ reiteradamente|muito cobrad|sempre cobrad|(que|a|o) mais cai\b|(bancas?|provas?|cebraspe|fcc|fgv) costumam? |alt[ií]ssima incidência|(pegadinha|questão|item|cobrança)s? (mais )?recorrentes?|frequentemente cobrad|recorrentes? em provas?|cobrad\S+ pel[ao] (cebraspe|fgv|fcc|ibfc|fsadu|banca)|cai todo ano|cai em toda prova|despencam? (em|na)|campe(ã|ão|ões|ãs)\b|bancas? ador\w+|\bcai muito|\b(caem|cai|aparecem?|cobrad\S+) (muito em|com (muita |enorme |altíssima )?frequência|constantemente|incessantemente|frequentemente|em (quase )?tod[ao]s?( [ao]s)? (provas?|bancas?|edita(l|is)|concursos?))|favorit\S+ (d[aeo]s? |em )?(banca|prova|cebraspe|fgv|fcc|pf|prf)|despenca\b|derrubam? (metade|muita gente|(os )?candidatos)|ador(a|am) (cobrar|trocar|afirmar|propor|contextualizar|associar|substituir)|(pegadinha|erro) nº 1|maioria das questões|100% de rigor|(mais da metade|\d{2} ?%) d[ao]s (itens|questões) d[aeo] (prova|banca|cebraspe|fgv|fcc)|acerte? \d{2} ?%|(?<!(chuvas|folhas) )\bque caem\b|(frequentes?|comuns) em (prova|rlm|concurso)|(armadilha|pegadinha)s? frequentes?|bancas? frequentemente|(teste|dica|método|fórmula|macete|resumo|tabela|regra|template|passos) infal[ií]ve|testa (frequentemente|sistematicamente|sempre)|cobram? (com frequência|categoricamente|literalmente)|alvos? (constantes?|frequentes?|certo) (d[aeo]s? |em )|cobrança (obrigatória|garantida) (em|na|nas|para)|enorme cobrança|cobrad[ií]ssim|questão obrigatória|clássico absoluto|mais quente para|quentíssimo|cai repetidamente|cai dema+is|cebraspe ama|ama testar|decidem provas|centenas de questões|(coluna vertebral|base) d(as|e toda) provas?|tema mais importante|marca registrada da prova|dominam as (assertivas|questões)|mais calculado em|pergunta sempre|predilet[oa]s? d|com insist[êe]ncia nas|penalizam? severamente|núcleo absoluto|acerto instantâneo|para nunca errar|a questão sempre|para gabaritar provas|garante (nota cheia|o ponto)|rendem pontos seguros|em \d+ segundos sem|aparecem (periodicamente|todos os anos)|apatrídia|(armadilha|pegadinha|erro) (número|n[º°.]) ?1\b/i;
  const textos = [
    ...TEORIA_COMPLETA_DATA.map((m) => [m.id, JSON.stringify(m)]),
    ...QUESTOES_DATA.filter((q) => q.tipo !== 'REAL').map((q) => [q.id, `${q.explicacao} ${q.armadilhaIdentificada} ${q.estrategiaResolucao}`]),
    ...Object.entries(PERFIS_BANCAS).map(([id, p]) => [id, JSON.stringify(p)]),
  ];
  // Comentários das questões oficiais (o enunciado é texto da banca e fica fora).
  for (const nome of readdirSync(new URL('../data/provasReais/', import.meta.url))) {
    if (!nome.endsWith('.json') || nome === 'indice.json') continue;
    const { questoes } = JSON.parse(readFileSync(new URL(`../data/provasReais/${nome}`, import.meta.url), 'utf8'));
    for (const q of questoes) textos.push([q.id, [q.x, q.er, q.ar, q.es].filter(Boolean).join(' ')]);
  }
  // Discursivas, lei seca, macetes e jurisprudência não passam pelas listas acima: vão pelo arquivo-fonte.
  const pasta = new URL('../data/', import.meta.url);
  for (const nome of readdirSync(pasta, { recursive: true, encoding: 'utf8' })) {
    if (nome.endsWith('.ts') && !/^(leis|provasReais)[\\/]/.test(nome)) textos.push([nome, readFileSync(new URL(nome, pasta), 'utf8')]);
  }
  const achados = textos.flatMap(([id, t]) => { const m = t.match(invencao); return m ? [`${id}: ${m[0]}`] : []; });
  assert.deepEqual(achados, []);
});

test('toda alternativa errada do treino traz o seu motivo, sem frase genérica', () => {
  const generica = /^(INCORRETA\. )?(Incorret[ao]\b|O certo:|Não corresponde à norma|Incompatível com os parâmetros|Contraria (o|a) (Art|Lei)[^.]*\.$)/;
  const falhas = QUESTOES_DATA.filter((q) => q.formato === 'MULTIPLA_ESCOLHA').flatMap((q) =>
    q.alternativas!
      .filter((a) => a.letra !== q.gabaritoOficial)
      .filter((a) => {
        const motivo = q.justificativaAlternativas?.[a.letra]?.trim() ?? '';
        return motivo.length < 6 || generica.test(motivo) || motivo === q.explicacao;
      })
      .map((a) => `${q.id}/${a.letra}`)
  );
  assert.deepEqual(falhas, []);
});

test('o conteúdo não tem letra quebrada por codificação errada', () => {
  const quebrada = /[\u0080-\u009f\ufffd]|Ã[\u0080-\u00bf]|â€/;
  const itens = [...TEORIA_COMPLETA_DATA, ...QUESTOES_DATA, ...BANCO_PROVAS.questoes, ...Object.values(PERFIS_BANCAS)];
  assert.deepEqual(itens.filter((item) => quebrada.test(JSON.stringify(item))).map((item) => item.id), []);
});

// Conferido nos editais do CEBRASPE: PF 2025, PRF 2021, PC-MA 2026 e PC-TO 2026 descontam 4 × NE ÷ TL; SEAP-MA 2026, 2 ×.
test('o fator de desconto da discursiva segue o edital de cada concurso', () => {
  for (const id of ['pf-agente', 'prf-policial', 'pcma-investigador', 'pcto-investigador']) {
    assert.match(REFERENCIAS_POLICIAIS[id].discursiva ?? '', /4 × NE ÷ TL/, id);
  }
  for (const id of ['pp-ma', 'ma-monitor-ressocializacao']) {
    assert.match(REFERENCIAS_POLICIAIS[id].discursiva ?? '', /2 × NE ÷ TL/, id);
  }
  const aula = JSON.stringify(TEORIA_COMPLETA_DATA.flatMap((m) => m.topicos).find((t) => t.id === 'red-dissertacao-policial-cebraspe'));
  assert.match(aula, /4 × \(NE ÷ TL\)/);
  assert.doesNotMatch(aula, /2 ?× ?\((NE|6|5) ?[÷/]/);
});

test('exemplo autoral de aula não leva nome de banca no título, para não parecer questão real', () => {
  for (const [modulo, topico] of TEORIA_COMPLETA_DATA.flatMap((m) => m.topicos.map((t) => [m, t] as const))) {
    const titulo = enriquecerTopicoTeoria(modulo, topico).exemploAplicado?.titulo ?? '';
    assert.doesNotMatch(titulo, /CEBRASPE|FSADU|FGV|FCC|IBFC|VUNESP/i, `${topico.id}: ${titulo}`);
  }
});
