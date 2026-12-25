import test from 'node:test';
import assert from 'node:assert/strict';
import { QUESTOES_DATA } from './questoes';
import { TEORIA_COMPLETA_DATA } from './teoriaCompleta';
import { CONCURSOS_DATA } from './concursos';
import { DIPLOMAS_LEI_SECA } from './leiSecaData';
import { JURISPRUDENCIA_DATA } from './jurisprudencia';
import { CASOS_DISCURSIVOS } from './discursivas';
import { CADERNOS_COMPLETOS_DATA } from './cadernosLongosData';
import { TABELAS_TAF_CARREIRAS } from './tafData';
import { normalizarNomeBanca } from '../utils/examClipper';
import { BANCO_PROVAS } from '../utils/bancoProvasTeste';
import { topicosDaAula } from '../utils/indiceTeoria';
import { enriquecerTopicoTeoria } from '../utils/teoriaEnrichment';
import { sanitizarUrlExterna } from '../utils/urlSecurity';

test('CONCURSOS_DATA tem 231 carreiras nacionais incluindo 27 UFs, FFAA, PRF, PF, PM, CBM, CFO e PP', () => {
  assert.equal(CONCURSOS_DATA.length, 231, `Esperado 231 carreiras, encontrado ${CONCURSOS_DATA.length}`);
  const pcto = CONCURSOS_DATA.find((c) => c.id === 'pcto-investigador');
  assert.ok(pcto, 'Carreira pcto-investigador ausente');
  assert.equal(pcto.regrasPontuacao.totalQuestoes, 80);
  assert.equal(pcto.regrasPontuacao.temPenalizacaoErro, false);
  assert.equal(pcto.regrasPontuacao.notaMinimaAprovacao, 40);
  assert.equal(pcto.formatoProva, 'Múltipla Escolha (A, B, C, D, E)');
  const somaQuestoes = pcto.disciplinas.reduce((acc, d) => acc + d.questoesQtd, 0);
  assert.equal(somaQuestoes, 80, `Soma das questões do edital PC-TO deve ser 80, encontrado ${somaQuestoes}`);
  for (const idExtra of [
    'cfo-pmma',
    'cbmma-soldado',
    'pmto-soldado',
    'pmpi-soldado',
    'pmce-soldado',
    'detran-sutran',
    'tec-enfermagem-imperatriz',
    'esa-sargento',
    'eear-sargento',
    'espcex-cadete',
    'cfn-fuzileiro',
    'prf-policial',
  ]) {
    assert.ok(CONCURSOS_DATA.some((c) => c.id === idExtra), `Carreira ${idExtra} ausente`);
  }
});

/** Aulas de redação: o treino é escrever, na aba Discursivas. */
const AULAS_SEM_OBJETIVA = new Set(['red-dissertacao-policial-cebraspe', 'red-estudo-caso-policial-espelho']);

test('QUESTOES_DATA tem >= 4.500 questões distintas e comentadas, IDs únicos, URLs válidas e pack PC-TO', () => {
  assert.ok(
    QUESTOES_DATA.length >= 4500,
    `Esperado >= 4500 questões, encontrado ${QUESTOES_DATA.length}`
  );

  const ids = new Set<string>();
  const bancas = new Set<string>();
  let pctoCount = 0;

  for (const q of QUESTOES_DATA) {
    assert.ok(!ids.has(q.id), `ID duplicado em QUESTOES_DATA: ${q.id}`);
    ids.add(q.id);
    bancas.add(normalizarNomeBanca(q.banca));

    if (q.concursoAlvo.includes('pcto-investigador')) {
      pctoCount += 1;
    }

    assert.ok(q.alternativas && q.alternativas.length >= 2, `Questão ${q.id} sem alternativas suficientes`);
    const letras = q.alternativas.map((a) => a.letra.toUpperCase());
    assert.ok(
      letras.includes(q.gabaritoOficial.toUpperCase()),
      `Gabarito ${q.gabaritoOficial} não encontrado nas alternativas de ${q.id}`
    );

    assert.ok(
      q.explicacao && q.explicacao.trim().length >= 40,
      `Explicação curta (< 40 chars) em ${q.id}: ${q.explicacao?.length ?? 0}`
    );

    if (q.fonteOficialUrl) {
      assert.ok(
        sanitizarUrlExterna(q.fonteOficialUrl),
        `URL oficial inválida ou insegura em ${q.id}: ${q.fonteOficialUrl}`
      );
    }
  }

  assert.ok(bancas.has('CEBRASPE / CESPE'), 'Deve conter questões CEBRASPE');
  assert.ok(bancas.has('FSADU'), 'Deve conter questões FSADU');
  assert.ok(bancas.has('FGV'), 'Deve conter questões FGV');
  assert.ok(ids.has('pfprf-const-109-01'), 'Deve incluir pack expandido PF/PRF');
  assert.ok(ids.has('pcto-to-01'), 'Deve incluir pack curado PC-TO');
  assert.ok(pctoCount >= 65, `Esperado >= 65 questões vinculadas a PC-TO, encontrado ${pctoCount}`);
});

test('TEORIA_COMPLETA_DATA tem 87 módulos, 680 tópicos aprofundados (nível apostila) e >= 3 pegadinhas por tópico', () => {
  assert.equal(
    TEORIA_COMPLETA_DATA.length,
    87,
    `Esperado exatamente 87 módulos, encontrado ${TEORIA_COMPLETA_DATA.length}`
  );

  const idsValidos = new Set(QUESTOES_DATA.map((q) => q.id));
  const banco = [...BANCO_PROVAS.questoes, ...QUESTOES_DATA];
  let totalTopicos = 0;

  for (const modulo of TEORIA_COMPLETA_DATA) {
    for (const topico of modulo.topicos) {
      totalTopicos += 1;

      for (const qId of topico.questoesRelacionadasIds) {
        assert.ok(
          idsValidos.has(qId),
          `Referência quebrada em teoriaCompleta (${modulo.id} → ${topico.id}): ${qId}`
        );
      }

      const enriquecido = enriquecerTopicoTeoria(modulo, topico);
      assert.equal(
        enriquecido.isAprofundamentoManual,
        true,
        `Tópico sem curadoria manual: ${modulo.id} → ${topico.id}`
      );
      // Quem mede a profundidade é o tamanho do texto, logo abaixo. Exigir mais seções premiava repetição.
      assert.ok(
        enriquecido.secoesDoutrina.length >= 2,
        `Menos de 2 seções doutrinárias em ${topico.id}: ${enriquecido.secoesDoutrina.length}`
      );
      const tamanhoTotal = enriquecido.secoesDoutrina.reduce(
        (acc, sec) =>
          acc + sec.titulo.length + sec.conteudo.length + (sec.pontosChave?.join(' ').length ?? 0),
        0
      );
      assert.ok(
        tamanhoTotal >= 2300,
        `Conteúdo doutrinário curto (< 2300 chars) em ${topico.id}: ${tamanhoTotal}`
      );
      assert.ok(
        enriquecido.tabelaComparativa && enriquecido.tabelaComparativa.linhas.length >= 2,
        `Sem tabela comparativa válida em ${topico.id}`
      );
      assert.ok(
        AULAS_SEM_OBJETIVA.has(topico.id) || banco.filter((q) => topicosDaAula(topico.id).includes(q.topicoId)).length >= 5,
        `Aula com menos de 5 questões para treinar: ${modulo.id} → ${topico.id}`
      );
      for (const qId of enriquecido.questoesRelacionadasIds) {
        assert.ok(
          idsValidos.has(qId),
          `Referência quebrada após enriquecimento (${modulo.id} → ${topico.id}): ${qId}`
        );
      }
      assert.ok(enriquecido.mnemonicos.length >= 1, `Sem mnemônicos em ${topico.id}`);
      assert.ok(enriquecido.dicasProva.length >= 1, `Sem dicas de prova em ${topico.id}`);
      assert.ok(
        enriquecido.pegadinhasComparadas.length >= 3,
        `Menos de 3 pegadinhas reais em ${topico.id}: ${enriquecido.pegadinhasComparadas.length}`
      );
      assert.ok(enriquecido.miniQuizFixacao.length >= 1, `Sem mini-quiz em ${topico.id}`);
    }
  }

  assert.equal(totalTopicos, 680, `Esperado 680 tópicos teóricos, encontrado ${totalTopicos}`);
});

test('Módulos complementares atingem metas de expansão (Lei Seca, Jurisprudência, Discursivas, Cadernos, TAF, Provas)', () => {
  assert.equal(DIPLOMAS_LEI_SECA.length, 25, `Esperado 25 diplomas, encontrado ${DIPLOMAS_LEI_SECA.length}`);
  const totalArtigos = DIPLOMAS_LEI_SECA.reduce((acc, d) => acc + d.artigos.length, 0);
  assert.ok(totalArtigos >= 80, `Esperado >= 80 artigos de Lei Seca, encontrado ${totalArtigos}`);
  assert.ok(
    DIPLOMAS_LEI_SECA.some((d) => d.id === 'legislacao-estadual-to' && d.esfera === 'ESTADUAL_TO'),
    'Diploma legislacao-estadual-to deve existir com esfera ESTADUAL_TO'
  );

  assert.ok(
    JURISPRUDENCIA_DATA.length >= 60,
    `Esperado >= 60 teses de jurisprudência, encontrado ${JURISPRUDENCIA_DATA.length}`
  );
  const enunciados = JURISPRUDENCIA_DATA.map((j) => `${j.tribunal} ${j.identificador.match(/(Súmula|Tema|HC|ADPF|ADC)\D*([\d.]+)/)?.slice(1).join(' ') ?? j.id}`);
  assert.deepEqual(enunciados.filter((e, i) => enunciados.indexOf(e) !== i), [], 'súmula ou tema repetido');
  assert.ok(
    CASOS_DISCURSIVOS.length >= 40,
    `Esperado >= 40 temas discursivos, encontrado ${CASOS_DISCURSIVOS.length}`
  );
  const discursivasPcto = CASOS_DISCURSIVOS.filter((d) => d.concursoId === 'pcto-investigador');
  assert.ok(discursivasPcto.length >= 4, `Esperado >= 4 discursivas PC-TO, encontrado ${discursivasPcto.length}`);

  assert.equal(CADERNOS_COMPLETOS_DATA.length, 15, `Esperado 15 cadernos autorais, encontrado ${CADERNOS_COMPLETOS_DATA.length}`);
  for (const caderno of CADERNOS_COMPLETOS_DATA) {
    assert.ok(
      caderno.questoes.length >= 6,
      `Caderno ${caderno.id} tem menos de 6 questões (${caderno.questoes.length})`
    );
    const idsLocal = new Set<string>();
    for (const q of caderno.questoes) {
      assert.ok(!idsLocal.has(q.id), `ID duplicado no caderno ${caderno.id}: ${q.id}`);
      idsLocal.add(q.id);
    }
  }
  const cadernoPcto = CADERNOS_COMPLETOS_DATA.find((c) => c.id === 'caderno-completo-pcto');
  assert.ok(cadernoPcto, 'Caderno completo PC-TO ausente');
  assert.equal(cadernoPcto.fatorPenalidade, 0);
  assert.equal(cadernoPcto.formato, 'MULTIPLA_ESCOLHA');

  for (const idExtra of [
    'cfo-pmma',
    'cbmma-soldado',
    'pmto-soldado',
    'pmpi-soldado',
    'pmce-soldado',
    'detran-sutran',
    'tec-enfermagem-imperatriz',
  ]) {
    assert.ok(TABELAS_TAF_CARREIRAS.some((t) => t.concursoId === idExtra), `Tabela TAF ${idExtra} ausente`);
    assert.ok(CASOS_DISCURSIVOS.some((d) => d.concursoId === idExtra), `Discursiva ${idExtra} ausente`);
    assert.ok(CADERNOS_COMPLETOS_DATA.some((c) => c.concursoId === idExtra), `Caderno ${idExtra} ausente`);
  }
  assert.ok(
    TABELAS_TAF_CARREIRAS.some((t) => t.concursoId === 'pcto-investigador'),
    'Tabela TAF PC-TO ausente'
  );
});

test('nenhuma questão repete alternativa', () => {
  for (const q of QUESTOES_DATA) {
    const textos = (q.alternativas ?? []).map((a) => a.texto.trim().toLowerCase().replace(/[.;]$/, ''));
    assert.equal(new Set(textos).size, textos.length, q.id);
  }
});
