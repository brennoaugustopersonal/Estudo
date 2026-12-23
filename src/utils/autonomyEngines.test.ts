import test from 'node:test';
import assert from 'node:assert/strict';
import { CONCURSOS_DATA } from '../data/concursos';
import { QUESTOES_DATA } from '../data/questoes';
import { CASOS_DISCURSIVOS } from '../data/discursivas';
import { DIPLOMAS_LEI_SECA } from '../data/leiSecaData';
import { CADERNOS_COMPLETOS_DATA } from '../data/cadernosLongosData';
import { TABELAS_TAF_CARREIRAS } from '../data/tafData';
import { avaliarDiscursivaOffline } from './discursivaEvaluator';
import { CONFIG_CRONOGRAMA_PADRAO } from '../config/cronograma';
import {
  calcularPrioridadesDisciplinas,
  gerarCronogramaSemanalAdaptativo,
} from './cronogramaEngine';
import {
  avaliarDesempenhoTAF,
  formatarValorTAF,
  gerarPlanoCondicionamento8Semanas,
  obterTabelaTAF,
} from './tafEngine';
import { ConcursoId, TentativaRegistro } from '../types';
import {
  sanitizarEstadoCronogramaImportado,
  sanitizarHistoricoDiscursivasImportado,
  sanitizarEstadoTAFImportado,
} from './urlSecurity';

const TODAS_CARREIRAS: ConcursoId[] = [
  'pcma-investigador',
  'gmi-imperatriz',
  'transito-imperatriz',
  'transito-nacional',
  'pmma-soldado',
  'policia-penal',
  'pf-agente',
  'pcto-investigador',
  'cfo-pmma',
  'cbmma-soldado',
  'pmto-soldado',
  'pmpi-soldado',
  'pmce-soldado',
  'detran-sutran',
  'tec-enfermagem-imperatriz',
];

test('Vade Mecum Lei Seca cobre todas as 15 carreiras com integridade exata de grifos e lacunas', () => {
  assert.ok(DIPLOMAS_LEI_SECA.length >= 10, 'Deve possuir ao menos 10 diplomas legais');

  for (const carreira of TODAS_CARREIRAS) {
    const diplomas = DIPLOMAS_LEI_SECA.filter((d) => d.concursosAlvo.includes(carreira));
    assert.ok(
      diplomas.length >= 2,
      `Carreira ${carreira} deve ter ao menos 2 diplomas legais no Vade Mecum`
    );
  }

  for (const diploma of DIPLOMAS_LEI_SECA) {
    assert.ok(diploma.artigos.length > 0, `Diploma ${diploma.id} sem artigos`);
    for (const art of diploma.artigos) {
      for (const grifo of art.grifos) {
        assert.ok(
          art.texto.toLowerCase().includes(grifo.trecho.toLowerCase()),
          `Grifo "${grifo.trecho}" não encontrado no texto do artigo ${art.id}`
        );
      }
      for (const lacuna of art.lacunas) {
        assert.ok(
          art.texto.toLowerCase().includes(lacuna.toLowerCase()),
          `Lacuna "${lacuna}" não encontrada no texto do artigo ${art.id}`
        );
      }
    }
  }
});

test('Cadernos Completos com Textos Longos cobrem todas as 15 carreiras sem alternativas duplicadas ou gabaritos inválidos', () => {
  for (const carreira of TODAS_CARREIRAS) {
    const caderno = CADERNOS_COMPLETOS_DATA.find((c) => c.concursoId === carreira);
    assert.ok(caderno, `Falta caderno completo para carreira ${carreira}`);
    assert.ok(caderno.textosBase.length >= 1, `Caderno ${caderno.id} deve ter textos-base longos`);
    assert.ok(caderno.questoes.length >= 4, `Caderno ${caderno.id} deve ter ao menos 4 questões`);

    const textoIds = new Set(caderno.textosBase.map((t) => t.id));
    const blocoIds = new Set(caderno.blocos.map((b) => b.id));

    for (const q of caderno.questoes) {
      if (q.textoBaseId) {
        assert.ok(
          textoIds.has(q.textoBaseId),
          `Questão ${q.id} referencia textoBaseId inexistente: ${q.textoBaseId}`
        );
      }
      if (q.blocoId) {
        assert.ok(
          blocoIds.has(q.blocoId),
          `Questão ${q.id} referencia blocoId inexistente: ${q.blocoId}`
        );
      }

      const alternativas = q.alternativas || [];
      assert.ok(alternativas.length >= 2, `Questão ${q.id} sem alternativas`);
      const letras = alternativas.map((a) => a.letra);
      assert.ok(
        letras.includes(q.gabaritoOficial),
        `Gabarito ${q.gabaritoOficial} inválido na questão ${q.id}`
      );

      const textosNorm = alternativas.map((a) => a.texto.trim().toLowerCase());
      assert.equal(
        new Set(textosNorm).size,
        textosNorm.length,
        `Alternativas duplicadas detectadas na questão ${q.id}`
      );
    }
  }
});

test('Corretor Offline de Discursiva pontua texto vazio como zero e diferencia redação aderente ao espelho', () => {
  const caso = CASOS_DISCURSIVOS[0];
  assert.ok(caso, 'Deve existir ao menos um caso discursivo');

  const vazia = avaliarDiscursivaOffline('', caso);
  assert.equal(vazia.contagemPalavras, 0);
  assert.equal(vazia.notaConteudoEstimada, 0);
  assert.equal(vazia.aprovadoEstimado, false);

  const coloquialCurta = avaliarDiscursivaOffline(
    'Hoje em dia a gente sabe que o negocio ta errado pra resolver essa coisa.',
    caso
  );
  assert.ok(
    coloquialCurta.alertasLinguisticos.some((a) => a.toLowerCase().includes('informais')),
    'Deve alertar sobre expressões informais'
  );

  // Redação estruturada incorporando termos do espelho e conectivos formais
  const paragrafosModelo = [
    `Inicialmente, cumpre analisar o caso concreto à luz da legislação aplicável e da jurisprudência dos Tribunais Superiores. ${caso.criteriosAvaliacao[0]?.descricao || ''}`,
    `Ademais, no que tange ao segundo eixo do espelho de correção, verifica-se que ${caso.criteriosAvaliacao[1]?.descricao || ''}`,
    `Outrossim, conforme o entendimento consolidado, ${caso.criteriosAvaliacao[2]?.descricao || ''}`,
    `Portanto, diante disso, conclui-se pela estrita observância da legalidade, da fundamentação jurídica e dos limites constitucionais aplicáveis à atuação estatal. ${caso.padraoRespostaOficial}`,
  ].join('\n\n');

  const forte = avaliarDiscursivaOffline(paragrafosModelo, caso);
  assert.ok(
    forte.notaConteudoEstimada > vazia.notaConteudoEstimada,
    'Redação alinhada ao espelho deve superar texto vazio'
  );
  assert.ok(
    forte.conectivosEncontrados.length >= 3,
    'Deve reconhecer conectivos formais utilizados'
  );
  assert.ok(
    forte.notaConteudoEstimada >= forte.pesoTotalMaximo * 0.6,
    `Redação fortemente aderente ao espelho deve atingir >= 60% da nota (obtido: ${forte.notaConteudoEstimada}/${forte.pesoTotalMaximo})`
  );
  assert.equal(forte.aprovadoEstimado, true);
});

test('Motor de Cronograma Adaptativo prioriza disciplinas com menor acerto e respeita dias ativos', () => {
  const concurso = CONCURSOS_DATA[0];
  const questoesCarreira = QUESTOES_DATA.filter((q) =>
    concurso.disciplinas.some((d) => d.id === q.disciplinaId)
  );
  assert.ok(questoesCarreira.length >= 2);

  const discCritica = concurso.disciplinas[0];
  const questaoDiscCritica = questoesCarreira.find((q) => q.disciplinaId === discCritica.id);
  const discForte = concurso.disciplinas[1];
  const questaoDiscForte = questoesCarreira.find((q) => q.disciplinaId === discForte.id);

  if (questaoDiscCritica && questaoDiscForte) {
    const tentativas: TentativaRegistro[] = [
      ...Array.from({ length: 5 }, (_, i) => ({
        id: `err-${i}`,
        questaoId: questaoDiscCritica.id,
        respostaUsuario: 'X',
        acertou: false,
        dataTentativa: new Date().toISOString(),
        tempoSegundos: 30,
        confianca: 'BAIXA' as const,
      })),
      ...Array.from({ length: 5 }, (_, i) => ({
        id: `ok-${i}`,
        questaoId: questaoDiscForte.id,
        respostaUsuario: questaoDiscForte.gabaritoOficial,
        acertou: true,
        dataTentativa: new Date().toISOString(),
        tempoSegundos: 25,
        confianca: 'ALTA' as const,
      })),
    ];

    const prioridades = calcularPrioridadesDisciplinas({
      concurso,
      tentativas,
      todasQuestoes: QUESTOES_DATA,
    });
    const prioCritica = prioridades.find((p) => p.disciplinaId === discCritica.id)!;
    const prioForte = prioridades.find((p) => p.disciplinaId === discForte.id)!;
    assert.equal(prioCritica.taxaAcerto, 0);
    assert.equal(prioForte.taxaAcerto, 100);
    assert.ok(
      prioCritica.scorePrioridade > prioForte.scorePrioridade ||
        prioCritica.motivo.includes('Ponto crítico'),
      'Disciplina com 0% de acerto deve ser marcada como ponto crítico'
    );
  }

  const plano = gerarCronogramaSemanalAdaptativo({
    concurso,
    config: {
      ...CONFIG_CRONOGRAMA_PADRAO,
      diasSemanaAtivos: [1, 3, 5],
      horasPorDia: 4,
    },
    tentativas: [],
    todasQuestoes: QUESTOES_DATA,
    itensRevisao: [],
    progressoLeiSeca: {
      artigosLidos: [],
      artigosFavoritos: [],
      notasArtigos: {},
      acertosLacunasTotal: 0,
    },
  });

  assert.equal(plano.blocosPorDia[0].length, 0, 'Domingo inativo não deve ter blocos');
  assert.ok(plano.blocosPorDia[1].length >= 2, 'Segunda ativa deve ter blocos planejados');
  assert.equal(plano.blocosPorDia[2].length, 0, 'Terça inativa não deve ter blocos');
  assert.ok(plano.blocosPorDia[3].length >= 2, 'Quarta ativa deve ter blocos planejados');
});

test('Motor TAF cobre todas as carreiras com teste físico (Masculino/Feminino) e avalia exercícios menorMelhor e maiorMelhor', () => {
  const comTabela = new Set(TABELAS_TAF_CARREIRAS.map((t) => t.concursoId));
  for (const c of CONCURSOS_DATA) if (!c.semTaf) assert.ok(comTabela.has(c.id), `Falta tabela TAF de ${c.id}`);

  for (const carreira of TODAS_CARREIRAS) {
    const tabela = obterTabelaTAF(carreira);
    assert.equal(tabela.concursoId, carreira);
    assert.ok(tabela.exercicios.length >= 3, `Tabela TAF de ${carreira} deve ter >= 3 exercícios`);
  }

  // Testar PF Agente (contém Natação 50m menorMelhor=true e Corrida 12 min menorMelhor=false)
  const tabelaPF = obterTabelaTAF('pf-agente');
  const natacao = tabelaPF.exercicios.find((e) => e.menorMelhor);
  const corrida = tabelaPF.exercicios.find((e) => e.id === 'pf-corrida-12');
  assert.ok(natacao && corrida, 'PF deve conter exercício menorMelhor e exercício maiorMelhor');

  const avaliacaoApto = avaliarDesempenhoTAF({
    concursoId: 'pf-agente',
    sexo: 'MASCULINO',
    registros: [
      {
        id: 't1',
        sexo: 'MASCULINO', modalidade: 'TEMPO', unidade: 'SEGUNDOS',
        concursoId: 'pf-agente',
        exercicioId: natacao.id,
        valor: natacao.minimoMasculino - 4, // Mais rápido = melhor
        dataIso: '2026-05-01',
      },
      {
        id: 't2',
        sexo: 'MASCULINO', modalidade: 'DISTANCIA', unidade: 'METROS',
        concursoId: 'pf-agente',
        exercicioId: corrida.id,
        valor: corrida.minimoMasculino + 200, // Mais metros = melhor
        dataIso: '2026-05-01',
      },
    ],
  });

  const resNatacao = avaliacaoApto.resultados.find((r) => r.exercicio.id === natacao.id)!;
  const resCorrida = avaliacaoApto.resultados.find((r) => r.exercicio.id === corrida.id)!;
  assert.equal(resNatacao.status, 'APTO');
  assert.equal(resCorrida.status, 'APTO');

  const avaliacaoAbaixo = avaliarDesempenhoTAF({
    concursoId: 'pf-agente',
    sexo: 'FEMININO',
    registros: [
      {
        id: 't3',
        sexo: 'FEMININO', modalidade: 'TEMPO', unidade: 'SEGUNDOS',
        concursoId: 'pf-agente',
        exercicioId: natacao.id,
        valor: natacao.minimoFeminino + 15, // Mais lento = reprovado
        dataIso: '2026-05-01',
      },
    ],
  });
  const resNatacaoFem = avaliacaoAbaixo.resultados.find((r) => r.exercicio.id === natacao.id)!;
  assert.equal(resNatacaoFem.status, 'ABAIXO_MINIMO');

  assert.ok(formatarValorTAF(natacao.minimoMasculino, natacao).length > 0);
  const plano8 = gerarPlanoCondicionamento8Semanas(tabelaPF);
  assert.equal(plano8.length, 8);
});

test('Sanitizadores de backup v3 bloqueiam poluição de protótipo e descartam registros malformados', () => {
  const cronoMalicioso = JSON.parse(
    '{"config":{"horasPorDia":999,"diasSemanaAtivos":[1,99,"x"],"dataProvaAlvo":"javascript:alert(1)"},"blocosConcluidosPorData":{"__proto__":["evil"],"2026-11-29":["ok-1"],"bad-entry":123}}'
  );
  const cronoLimpo = sanitizarEstadoCronogramaImportado(cronoMalicioso, CONFIG_CRONOGRAMA_PADRAO);
  assert.equal(cronoLimpo.config.horasPorDia, 8);
  assert.deepEqual(cronoLimpo.config.diasSemanaAtivos, [1]);
  assert.equal(cronoLimpo.config.dataProvaAlvo, '');
  assert.equal(Object.prototype.hasOwnProperty.call(cronoLimpo.blocosConcluidosPorData, '__proto__'), false);
  assert.deepEqual(cronoLimpo.blocosConcluidosPorData['2026-11-29'], ['ok-1']);
  assert.equal('bad-entry' in cronoLimpo.blocosConcluidosPorData, false);

  const discursivasLimpas = sanitizarHistoricoDiscursivasImportado([
    { id: 'invalida-sem-avaliacao', casoId: 'c1', concursoId: 'pcma-investigador', texto: 'abc' },
    { id: 'invalida-concurso', casoId: 'c1', concursoId: 'fake', texto: 'abc', avaliacaoOffline: {} },
    {
      id: 'valida-1',
      casoId: 'c1',
      casoTitulo: 'Caso PCMA',
      concursoId: 'pcma-investigador',
      dataIso: '2026-11-29T00:00:00.000Z',
      texto: 'Texto estruturado válido.',
      notaOffline: 999,
      notaFinal: -10,
      pesoMaximo: 20,
      contagemLinhas: 12,
      avaliacaoOffline: {},
    },
  ]);
  assert.equal(discursivasLimpas.length, 1);
  assert.equal(discursivasLimpas[0].notaOffline, 20);
  assert.equal(discursivasLimpas[0].notaFinal, 0);

  const tafLimpo = sanitizarEstadoTAFImportado({
    sexo: 'INVALIDO',
    registros: [
      { id: 'bad-1', concursoId: 'pf-agente', exercicioId: 'corrida', valor: -5, dataIso: '2026-11-29' },
      { id: 'ok-1', concursoId: 'pf-agente', exercicioId: 'corrida', valor: 2450, dataIso: '2026-11-29' },
    ],
  });
  assert.equal(tafLimpo.sexo, 'MASCULINO');
  assert.equal(tafLimpo.registros.length, 1);
  assert.equal(tafLimpo.registros[0].valor, 2450);
});
