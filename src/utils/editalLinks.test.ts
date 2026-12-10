import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { CONCURSOS_DATA } from '../data/concursos';
import { TEORIA_COMPLETA_DATA } from '../data/teoriaCompleta';
import { QUESTOES_DATA } from '../data/questoes';
import { DIPLOMAS_LEI_SECA } from '../data/leiSecaData';
import { MATRIZ_COMPARTILHADA, CARREIRAS_COLUNAS_MATRIZ } from '../data/matrizCompartilhada';
import {
  alternarCampoSubitem,
  calcularEstatisticasEditalVerticalizado,
  gerarChaveSubitemEdital,
  resolverLinksTopicoEdital,
} from './editalLinks';
import { enriquecerTopicoTeoria } from './teoriaEnrichment';
import { sanitizarEditalVerticalizadoImportado } from './urlSecurity';

describe('Integridade do Edital Verticalizado, Links Profundos e Manual Teórico', () => {
  it('mantém exatamente 7 carreiras e subitens verticalizados detalhados em cada uma', () => {
    assert.equal(CONCURSOS_DATA.length, 7);
    assert.equal(CARREIRAS_COLUNAS_MATRIZ.length, 7);

    for (const concurso of CONCURSOS_DATA) {
      assert.ok(concurso.disciplinas.length >= 2, `${concurso.id} deve ter disciplinas/blocos oficiais detalhados`);
      let totalSubitensCarreira = 0;
      for (const disc of concurso.disciplinas) {
        assert.ok(disc.topicos.length >= 2, `${concurso.id}/${disc.id} deve ter tópicos detalhados`);
        for (const topico of disc.topicos) {
          assert.ok(
            topico.subitens.length >= 2,
            `${concurso.id}/${disc.id}/${topico.id} deve possuir múltiplos subitens verticalizados`
          );
          totalSubitensCarreira += topico.subitens.length;
        }
      }
      assert.ok(
        totalSubitensCarreira >= 24,
        `${concurso.id} tem apenas ${totalSubitensCarreira} subitens (mínimo 24)`
      );
    }
  });

  it('resolve links válidos para Teoria, Questões e Lei Seca em todos os tópicos dos 7 editais', () => {
    const modulosIds = new Set(TEORIA_COMPLETA_DATA.map((m) => m.id));
    const topicosPorModulo = new Map(
      TEORIA_COMPLETA_DATA.map((m) => [m.id, new Set(m.topicos.map((t) => t.id))])
    );
    const disciplinasQuestoesIds = new Set(QUESTOES_DATA.map((q) => q.disciplinaId));
    const diplomasLeiSecaIds = new Set(DIPLOMAS_LEI_SECA.map((d) => d.id));

    for (const concurso of CONCURSOS_DATA) {
      for (const disc of concurso.disciplinas) {
        for (const topico of disc.topicos) {
          const links = resolverLinksTopicoEdital(concurso.id, disc.id, topico);

          assert.ok(
            modulosIds.has(links.teoriaModuloId),
            `Módulo de teoria inválido (${links.teoriaModuloId}) para ${concurso.id}/${topico.id}`
          );

          if (links.teoriaTopicoId) {
            const topicosMod = topicosPorModulo.get(links.teoriaModuloId);
            assert.ok(
              topicosMod?.has(links.teoriaTopicoId),
              `Tópico de teoria inválido (${links.teoriaTopicoId}) no módulo ${links.teoriaModuloId}`
            );
          }

          assert.ok(
            disciplinasQuestoesIds.has(links.questoesDisciplinaId),
            `disciplinaId de questões inexistente (${links.questoesDisciplinaId}) para ${concurso.id}/${topico.id}`
          );

          if (links.leiSecaDiplomaId) {
            assert.ok(
              diplomasLeiSecaIds.has(links.leiSecaDiplomaId),
              `Diploma Lei Seca inválido (${links.leiSecaDiplomaId}) para ${concurso.id}/${topico.id}`
            );
          }
        }
      }
    }
  });

  it('enriquece 100% dos tópicos nos 24 módulos com seções doutrinárias, caso aplicado e mini-quiz', () => {
    assert.equal(TEORIA_COMPLETA_DATA.length, 24);
    const disciplinasQuestoesIds = new Set(QUESTOES_DATA.map((q) => q.disciplinaId));
    const diplomasLeiSecaIds = new Set(DIPLOMAS_LEI_SECA.map((d) => d.id));

    let totalTopicos = 0;
    let totalAprofundadosManual = 0;

    for (const modulo of TEORIA_COMPLETA_DATA) {
      for (const topico of modulo.topicos) {
        totalTopicos++;
        const rico = enriquecerTopicoTeoria(modulo, topico);
        if (rico.isAprofundamentoManual) totalAprofundadosManual++;

        assert.ok(rico.secoesDoutrina.length >= 2, `${modulo.id}/${topico.id} precisa de >= 2 seções`);
        assert.ok(rico.exemploAplicado.analisePassoAPasso.length >= 2);
        assert.ok(rico.miniQuizFixacao.length >= 2);
        assert.ok(disciplinasQuestoesIds.has(rico.questoesDisciplinaId));
        if (rico.leiSecaDiplomaId) {
          assert.ok(diplomasLeiSecaIds.has(rico.leiSecaDiplomaId));
        }
      }
    }

    assert.ok(totalTopicos >= 140);
    assert.ok(totalAprofundadosManual >= 25);
  });

  it('cobre todas as 7 carreiras na Matriz Compartilhada de Sinergia com links válidos', () => {
    const modulosIds = new Set(TEORIA_COMPLETA_DATA.map((m) => m.id));
    const carreirasCobertas = new Set<string>();

    for (const item of MATRIZ_COMPARTILHADA) {
      assert.ok(item.carreirasPresentes.length >= 1);
      item.carreirasPresentes.forEach((c) => carreirasCobertas.add(c));
      if (item.moduloTeoriaId) {
        assert.ok(modulosIds.has(item.moduloTeoriaId));
      }
    }

    for (const col of CARREIRAS_COLUNAS_MATRIZ) {
      assert.ok(carreirasCobertas.has(col.id), `Carreira ${col.id} ausente na matriz de sinergia`);
    }
  });

  it('alterna checklist verticalizado, calcula estatísticas e sanitiza backup contra prototype pollution', () => {
    const pcma = CONCURSOS_DATA[0];
    const topico0 = pcma.disciplinas[0].topicos[0];
    const chave0 = gerarChaveSubitemEdital(pcma.id, topico0.id, 0);

    let mapa = {};
    mapa = alternarCampoSubitem(mapa, chave0, 'teoria');
    mapa = alternarCampoSubitem(mapa, chave0, 'questoes');

    const stats = calcularEstatisticasEditalVerticalizado(pcma, mapa);
    assert.equal(stats.subitensComTeoria, 1);
    assert.equal(stats.subitensComQuestoes, 1);
    assert.equal(stats.subitensCompletos, 1);
    assert.ok(stats.totalSubitens > 0);

    // Desmarcar tudo remove a chave limpa
    mapa = alternarCampoSubitem(mapa, chave0, 'teoria');
    mapa = alternarCampoSubitem(mapa, chave0, 'questoes');
    assert.equal(Object.keys(mapa).length, 0);

    const payloadMalicioso = JSON.parse(
      `{"__proto__":{"teoria":true},"constructor":{"questoes":true},"${chave0}":{"teoria":true,"leiSeca":1,"nota":"Revisar prazo"}}`
    );
    const sanitizado = sanitizarEditalVerticalizadoImportado(payloadMalicioso);
    assert.equal(Object.prototype.hasOwnProperty.call(sanitizado, '__proto__'), false);
    assert.equal(Object.prototype.hasOwnProperty.call(sanitizado, 'constructor'), false);
    assert.deepEqual(sanitizado[chave0], {
      teoria: true,
      leiSeca: true,
      questoes: false,
      revisao1: false,
      revisao2: false,
      nota: 'Revisar prazo',
    });
  });
});

it('PCMA 2026 segue distribuição objetiva oficial e cobre disciplinas novas com conteúdo próprio', () => {
  const pcma = CONCURSOS_DATA.find((c) => c.id === 'pcma-investigador');
  assert.ok(pcma, 'PCMA ausente');
  assert.equal(pcma.regrasPontuacao.totalQuestoes, 100);
  assert.equal(pcma.regrasPontuacao.pontuacaoMaxima, 100);
  assert.equal(pcma.regrasPontuacao.notaMinimaAprovacao, 50);
  assert.equal(pcma.regrasPontuacao.pesoDiscursiva, 20);

  const distribuicao = Object.fromEntries(pcma.disciplinas.map((d) => [d.id, d.questoesQtd]));
  assert.deepEqual(distribuicao, {
    portugues: 10,
    informatica: 12,
    rlm: 6,
    contabilidade: 6,
    estatistica: 4,
    'administracao-geral': 4,
    'geohistoria-maranhao': 3,
    'dir-penal': 10,
    'dir-processual-penal': 8,
    'dir-administrativo': 8,
    'dir-constitucional': 8,
    'legislacao-especial': 8,
    'direitos-humanos': 5,
    'medicina-legal': 5,
    criminologia: 3,
  });
  assert.equal(pcma.disciplinas.reduce((acc, d) => acc + d.questoesQtd, 0), 100);

  for (const disciplinaId of ['administracao-geral', 'medicina-legal', 'criminologia']) {
    const questoes = QUESTOES_DATA.filter((q) => q.disciplinaId === disciplinaId && q.id.startsWith('pcma26-'));
    assert.ok(questoes.length >= 8, `${disciplinaId} precisa de núcleo próprio de questões PCMA 2026`);
    assert.ok(
      questoes.every((q) => q.tipo === 'INEDITA'),
      `${disciplinaId} não deve rotular conteúdo curado novo como questão REAL`
    );
  }

  const moduloAdm = TEORIA_COMPLETA_DATA.find((m) => m.id === 'administracao-geral-orcamento');
  const moduloMed = TEORIA_COMPLETA_DATA.find((m) => m.id === 'medicina-legal-pcma');
  const moduloCrim = TEORIA_COMPLETA_DATA.find((m) => m.id === 'criminologia-pcma');
  assert.ok(moduloAdm && moduloMed && moduloCrim, 'Módulos próprios das disciplinas novas ausentes');
});


it('PMMA 2026, SEAP/MA 2026 e PF 2025 seguem formato e distribuição oficiais corrigidos', () => {
  const pmma = CONCURSOS_DATA.find((c) => c.id === 'pmma-soldado');
  const ppma = CONCURSOS_DATA.find((c) => c.id === 'policia-penal');
  const pf = CONCURSOS_DATA.find((c) => c.id === 'pf-agente');
  assert.ok(pmma && ppma && pf, 'carreiras atualizadas ausentes');

  assert.equal(pmma.anoReferencia, 2026);
  assert.equal(pmma.formatoProva, 'Certo / Errado com Penalidade');
  assert.deepEqual(
    pmma.disciplinas.map((d) => [d.id, d.questoesQtd]),
    [
      ['conhecimentos-gerais-pmma', 50],
      ['conhecimentos-especificos-pmma', 70],
    ]
  );
  assert.equal(pmma.regrasPontuacao.totalQuestoes, 120);
  assert.equal(pmma.regrasPontuacao.notaMinimaAprovacao, 36);
  assert.equal(pmma.regrasPontuacao.temPenalizacaoErro, true);
  assert.equal(pmma.regrasPontuacao.temDiscursiva, false);
  assert.ok(pmma.legislacaoPrincipal.some((l) => l.includes('14.751/2023')));
  assert.ok(pmma.legislacaoPrincipal.some((l) => l.includes('12.896/2026')));

  assert.equal(ppma.anoReferencia, 2026);
  assert.equal(ppma.formatoProva, 'Múltipla Escolha (A, B, C, D, E)');
  assert.deepEqual(
    ppma.disciplinas.map((d) => [d.id, d.questoesQtd]),
    [
      ['conhecimentos-gerais-ppma', 30],
      ['conhecimentos-especificos-ppma', 50],
    ]
  );
  assert.equal(ppma.regrasPontuacao.totalQuestoes, 80);
  assert.equal(ppma.regrasPontuacao.notaMinimaAprovacao, 40);
  assert.equal(ppma.regrasPontuacao.temPenalizacaoErro, false);
  assert.equal(ppma.regrasPontuacao.pesoDiscursiva, 10);
  assert.ok(ppma.legislacaoPrincipal.some((l) => l.includes('11.342/2020')));

  assert.equal(pf.anoReferencia, 2025);
  assert.equal(pf.formatoProva, 'Certo / Errado com Penalidade');
  assert.deepEqual(
    pf.disciplinas.map((d) => [d.id, d.questoesQtd]),
    [
      ['bloco1-pf', 60],
      ['ti-avancada-pf', 36],
      ['contabilidade-pf', 24],
    ]
  );
  assert.equal(pf.regrasPontuacao.totalQuestoes, 120);
  assert.equal(pf.regrasPontuacao.notaMinimaAprovacao, 48);
  assert.equal(pf.regrasPontuacao.temPenalizacaoErro, true);
  assert.equal(pf.regrasPontuacao.pesoDiscursiva, 20);
  assert.ok(pf.legislacaoPrincipal.some((l) => l.includes('14.967/2024')));

  for (const prefixo of ['pmma26-', 'seap26-', 'pf25-']) {
    const questoes = QUESTOES_DATA.filter((q) => q.id.startsWith(prefixo));
    assert.ok(questoes.length >= 10, `${prefixo} precisa de núcleo próprio de questões curadas`);
    assert.ok(questoes.every((q) => q.tipo === 'INEDITA'), `${prefixo} não deve rotular expansão curada como REAL`);
  }
});

it('GMI e Trânsito mantêm base histórica honesta e ganham núcleo atualizado de conteúdo', () => {
  const gmi = CONCURSOS_DATA.find((c) => c.id === 'gmi-imperatriz');
  const transitoItz = CONCURSOS_DATA.find((c) => c.id === 'transito-imperatriz');
  const transitoNac = CONCURSOS_DATA.find((c) => c.id === 'transito-nacional');
  assert.ok(gmi && transitoItz && transitoNac, 'carreiras municipais/trânsito ausentes');
  assert.equal(gmi.anoReferencia, 2019);
  assert.equal(transitoItz.anoReferencia, 2019);
  assert.ok(gmi.observacaoEdital?.includes('edital histórico municipal de 2019'));
  assert.ok(transitoItz.observacaoEdital?.includes('edital histórico municipal de 2019'));
  assert.ok(transitoNac.observacaoEdital?.includes('não representa um edital único vigente'));

  const gmiQuestoes = QUESTOES_DATA.filter((q) => q.id.startsWith('gmi19-'));
  const transitoQuestoes = QUESTOES_DATA.filter((q) => q.id.startsWith('trn19-'));
  assert.ok(gmiQuestoes.length >= 10, 'GMI precisa de núcleo próprio de questões curadas');
  assert.ok(transitoQuestoes.length >= 10, 'Trânsito precisa de núcleo próprio de questões curadas');
  assert.ok(gmiQuestoes.every((q) => q.tipo === 'INEDITA'));
  assert.ok(transitoQuestoes.every((q) => q.tipo === 'INEDITA'));

  const teoriaIds = new Set(TEORIA_COMPLETA_DATA.flatMap((m) => m.topicos.map((t) => t.id)));
  assert.ok(teoriaIds.has('estatuto-gm-natureza-controle-transito'));
  assert.ok(teoriaIds.has('ctb-velocidade-prevalencia-pontuacao'));
});
