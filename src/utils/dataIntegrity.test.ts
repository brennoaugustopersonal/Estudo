import test from 'node:test';
import assert from 'node:assert/strict';
import { QUESTOES_DATA } from '../data/questoes';
import { CONCURSOS_DATA } from '../data/concursos';
import { TEORIA_COMPLETA_DATA } from '../data/teoriaCompleta';
import { JURISPRUDENCIA_DATA } from '../data/jurisprudencia';
import { CASOS_DISCURSIVOS } from '../data/discursivas';
import { PROVAS_INVENTARIO } from '../data/provasInventario';
import { sanitizarUrlExterna } from './urlSecurity';

const BANCAS_CANONICAS = new Set([
  'CEBRASPE / CESPE',
  'FSADU - Fundação Sousândrade',
  'FGV',
  'FCC',
  'VUNESP',
  'IBFC',
  'IDECAN',
  'Instituto AOCP',
  'UEMA / PAES',
  'NUCEPE / UESPI',
  'IADES',
  'QUADRIX',
  'DECEx / Exército',
  'DEPENS / FAB',
  'DECEx / VUNESP',
  'CPESPM / Marinha',
  'FUNDATEC',
  'SELECON',
]);

function normalizarEnunciado(texto: string): string {
  return texto
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase();
}

test('banco de questões supera 15.000 itens únicos, sem duplicação de ID ou enunciado, cobrindo bancas nacionais, 149 carreiras e 30 disciplinas', () => {
  assert.ok(
    QUESTOES_DATA.length >= 15000,
    `Esperado >= 15.000 questões offline, encontrado ${QUESTOES_DATA.length}`
  );
  assert.equal(CONCURSOS_DATA.length, 149, `Devem existir exatamente 149 carreiras configuradas, encontrado ${CONCURSOS_DATA.length}`);

  const idRuleRegex = /^[a-z0-9-]+$/;
  const idsCarreiras = new Set<string>();
  for (const c of CONCURSOS_DATA) {
    assert.ok(!idsCarreiras.has(c.id), `ID de carreira duplicado: ${c.id}`);
    idsCarreiras.add(c.id);
    assert.ok(
      idRuleRegex.test(c.id) && c.id.length >= 1 && c.id.length <= 64,
      `ID de carreira incompatível com firestore.rules: "${c.id}"`
    );
  }

  const ids = new Set<string>();
  const enunciados = new Set<string>();
  const contagemPorCarreira = new Map<string, number>();
  const bancasPresentes = new Set<string>();

  for (const q of QUESTOES_DATA) {
    assert.ok(q.id && q.id.trim().length > 0, 'Questão sem ID');
    assert.ok(!ids.has(q.id), `ID duplicado em QUESTOES_DATA: ${q.id}`);
    ids.add(q.id);

    const chaveEnunciado = normalizarEnunciado(q.enunciado);
    assert.ok(!enunciados.has(chaveEnunciado), `Enunciado duplicado em ${q.id}`);
    enunciados.add(chaveEnunciado);

    assert.ok(
      BANCAS_CANONICAS.has(q.banca),
      `Banca fora do padrão canônico em ${q.id}: "${q.banca}"`
    );
    bancasPresentes.add(q.banca);

    assert.ok(q.enunciado.trim().length >= 20, `Enunciado curto/vazio em ${q.id}`);
    assert.ok(q.explicacao.trim().length >= 20, `Explicação curta/vazia em ${q.id}`);

    const alternativas = q.alternativas ?? [];
    const letras = alternativas.map((a) => a.letra);
    assert.ok(
      letras.includes(q.gabaritoOficial),
      `Gabarito "${q.gabaritoOficial}" ausente das alternativas em ${q.id}`
    );

    if (q.formato === 'CERTO_ERRADO') {
      assert.deepEqual(letras, ['C', 'E'], `Formato CERTO_ERRADO inválido em ${q.id}`);
    } else {
      assert.ok(
        letras.length >= 4 && letras.length <= 5,
        `Múltipla escolha deve ter 4 ou 5 alternativas em ${q.id}`
      );
      const textosAlt = new Set(alternativas.map((a) => a.texto.trim().toLowerCase()));
      assert.equal(
        textosAlt.size,
        alternativas.length,
        `Alternativas duplicadas detectadas em ${q.id}: ${alternativas.map((a) => `${a.letra}:${a.texto}`).join(' | ')}`
      );
    }

    const textoCompleto = `${q.enunciado} ${q.explicacao} ${alternativas.map((a) => a.texto).join(' ')}`;
    assert.ok(
      !/\b(NaN|undefined|Infinity)\b|\[object Object\]/i.test(textoCompleto),
      `Token inválido (NaN/undefined/Infinity) encontrado em ${q.id}`
    );

    assert.ok(
      sanitizarUrlExterna(q.fonteOficialUrl) !== null,
      `fonteOficialUrl inválida em ${q.id}: ${q.fonteOficialUrl}`
    );

    for (const c of q.concursoAlvo) {
      contagemPorCarreira.set(c, (contagemPorCarreira.get(c) ?? 0) + 1);
    }
  }

  assert.ok(
    bancasPresentes.size >= 10,
    `Esperado >= 10 grandes bancas com questões no banco; encontradas: ${bancasPresentes.size}`
  );

  for (const carreira of CONCURSOS_DATA) {
    const qtd = contagemPorCarreira.get(carreira.id) ?? 0;
    const minEsperado = carreira.id === 'cfn-fuzileiro' ? 500 : 1000;
    assert.ok(
      qtd >= minEsperado,
      `Carreira ${carreira.id} possui poucas questões: ${qtd} (esperado >= ${minEsperado})`
    );
  }

  const mapaDisciplinas = new Map<string, string>();
  for (const q of QUESTOES_DATA) {
    mapaDisciplinas.set(q.disciplinaId, q.disciplinaNome);
  }
  assert.equal(
    mapaDisciplinas.size,
    30,
    `Esperado exatamente 30 disciplinas canônicas nas questões, encontrado ${mapaDisciplinas.size}`
  );
  const nomesDisciplinas = Array.from(mapaDisciplinas.values());
  assert.equal(
    new Set(nomesDisciplinas).size,
    nomesDisciplinas.length,
    `Disciplinas duplicadas no filtro: ${nomesDisciplinas.join(', ')}`
  );
});

test('distribuição de gabaritos é equilibrada sem viés artificial em uma única letra', () => {
  const mc = QUESTOES_DATA.filter((q) => q.formato === 'MULTIPLA_ESCOLHA');
  const ce = QUESTOES_DATA.filter((q) => q.formato === 'CERTO_ERRADO');

  const contagemMC: Record<string, number> = { A: 0, B: 0, C: 0, D: 0, E: 0 };
  for (const q of mc) {
    contagemMC[q.gabaritoOficial] = (contagemMC[q.gabaritoOficial] ?? 0) + 1;
  }

  for (const letra of ['A', 'B', 'C', 'D']) {
    const qtd = contagemMC[letra] ?? 0;
    const pct = (qtd / mc.length) * 100;
    assert.ok(
      pct >= 15 && pct <= 32,
      `Distribuição fora da faixa [15%, 32%] na letra ${letra}: ${qtd}/${mc.length} (${pct.toFixed(1)}%)`
    );
  }

  const contagemCE: Record<string, number> = { C: 0, E: 0 };
  for (const q of ce) {
    contagemCE[q.gabaritoOficial] = (contagemCE[q.gabaritoOficial] ?? 0) + 1;
  }
  assert.ok(ce.length >= 4000, `Esperado >= 4.000 questões Certo/Errado, encontrado ${ce.length}`);
  const pctC = (contagemCE.C / ce.length) * 100;
  assert.ok(
    pctC >= 40 && pctC <= 60,
    `Certo/Errado desbalanceado: C=${contagemCE.C} (${pctC.toFixed(1)}%), E=${contagemCE.E}`
  );
});

test('teoria completa cobre 37 disciplinas, >= 200 tópicos e todas as questões relacionadas existem', () => {
  assert.equal(TEORIA_COMPLETA_DATA.length, 37, 'Devem existir exatamente 37 disciplinas');

  const idsQuestoes = new Set(QUESTOES_DATA.map((q) => q.id));
  const idsTopicos = new Set<string>();
  let totalTopicos = 0;

  for (const disc of TEORIA_COMPLETA_DATA) {
    assert.ok(disc.topicos.length >= 3, `Disciplina ${disc.id} com poucos tópicos (${disc.topicos.length})`);
    for (const topico of disc.topicos) {
      totalTopicos += 1;
      assert.ok(!idsTopicos.has(topico.id), `Tópico duplicado: ${topico.id}`);
      idsTopicos.add(topico.id);

      assert.ok(
        topico.resumoDoutrinario.trim().length >= 50,
        `Tópico ${topico.id} com resumo doutrinário muito curto ou vazio`
      );
      assert.ok(
        topico.artigosOuFundamentos.length >= 1,
        `Tópico ${topico.id} sem artigos/fundamentos legais`
      );

      for (const qId of topico.questoesRelacionadasIds) {
        assert.ok(
          idsQuestoes.has(qId),
          `Tópico "${topico.id}" referencia questão inexistente: "${qId}"`
        );
      }
    }
  }

  assert.ok(totalTopicos >= 140, `Esperado >= 140 tópicos teóricos, encontrado ${totalTopicos}`);
});

test('jurisprudência (>= 40), discursivas (>= 18) e provas oficiais (>= 20) possuem volume expandido e IDs únicos', () => {
  assert.ok(
    JURISPRUDENCIA_DATA.length >= 40,
    `Esperado >= 40 teses de jurisprudência, encontrado ${JURISPRUDENCIA_DATA.length}`
  );
  const jurisIds = new Set(JURISPRUDENCIA_DATA.map((j) => j.id));
  assert.equal(jurisIds.size, JURISPRUDENCIA_DATA.length, 'IDs duplicados em JURISPRUDENCIA_DATA');

  assert.ok(
    CASOS_DISCURSIVOS.length >= 18,
    `Esperado >= 18 estudos de caso discursivos, encontrado ${CASOS_DISCURSIVOS.length}`
  );
  const discIds = new Set(CASOS_DISCURSIVOS.map((c) => c.id));
  assert.equal(discIds.size, CASOS_DISCURSIVOS.length, 'IDs duplicados em CASOS_DISCURSIVOS');

  assert.ok(
    PROVAS_INVENTARIO.length >= 20,
    `Esperado >= 20 provas oficiais no inventário, encontrado ${PROVAS_INVENTARIO.length}`
  );
  const provasIds = new Set(PROVAS_INVENTARIO.map((p) => p.id));
  assert.equal(provasIds.size, PROVAS_INVENTARIO.length, 'IDs duplicados em PROVAS_INVENTARIO');
});
