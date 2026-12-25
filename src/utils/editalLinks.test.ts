import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { CONCURSOS_DATA } from '../data/concursos';
import { TEORIA_COMPLETA_DATA } from '../data/teoriaCompleta';
import { QUESTOES_DATA } from '../data/questoes';
import { leiDoAcervo } from './leiSecaAcervo';
import {
  alternarCampoSubitem,
  calcularEstatisticasEditalVerticalizado,
  gerarChaveSubitemEdital,
  resolverLinksTopicoEdital,
} from './editalLinks';
import { BANCO_PROVAS } from './bancoProvasTeste';
import { topicosDaAula } from './indiceTeoria';
import { resolverTreinoDaDisciplina } from './treinoAula';
import { enriquecerTopicoTeoria } from './teoriaEnrichment';
import { sanitizarEditalVerticalizadoImportado } from './urlSecurity';

describe('Integridade do Edital Verticalizado, Links Profundos e Manual Teórico', () => {
  it('mantém 231 carreiras nacionais e subitens verticalizados detalhados em cada uma', () => {
    assert.equal(CONCURSOS_DATA.length, 231);

    for (const concurso of CONCURSOS_DATA) {
      // Estas provas cobram só duas matérias.
      const minDisc = ['cfn-fuzileiro', 'cbmrj-soldado', 'itz-semed-psicologo', 'itz-semed-assistente-social'].includes(concurso.id) ? 2 : 4;
      assert.ok(concurso.disciplinas.length >= minDisc, `${concurso.id} deve ter >= ${minDisc} disciplinas detalhadas`);
      let totalSubitensCarreira = 0;
      for (const disc of concurso.disciplinas) {
        assert.ok(disc.topicos.reduce((n, t) => n + t.subitens.length, 0) >= 3, `${concurso.id}/${disc.id} deve ter tópicos detalhados`);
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

  it('resolve links válidos para Teoria, Questões e Lei Seca em todos os tópicos dos 231 editais', () => {
    const modulosIds = new Set(TEORIA_COMPLETA_DATA.map((m) => m.id));
    const topicosPorModulo = new Map(
      TEORIA_COMPLETA_DATA.map((m) => [m.id, new Set(m.topicos.map((t) => t.id))])
    );
    const disciplinasQuestoesIds = new Set([...BANCO_PROVAS.questoes, ...QUESTOES_DATA].map((q) => q.disciplinaId));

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

          for (const ref of links.leis) assert.ok(leiDoAcervo(ref.id), `${ref.id} em ${concurso.id}/${topico.id}`);
        }
      }
    }
  });

  it('enriquece 100% dos tópicos nos 87 módulos com seções doutrinárias, caso aplicado e mini-quiz', () => {
    assert.equal(TEORIA_COMPLETA_DATA.length, 87);
    const disciplinasQuestoesIds = new Set([...BANCO_PROVAS.questoes, ...QUESTOES_DATA].map((q) => q.disciplinaId));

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
      }
    }

    assert.ok(totalTopicos >= 140);
    assert.ok(totalAprofundadosManual >= 25);
  });

  it('o edital e a aula apontam para a matéria em que estão as questões do assunto', () => {
    const questoes = [...BANCO_PROVAS.questoes, ...QUESTOES_DATA];
    const porTopico = new Map<string, Map<string, number>>();
    for (const q of questoes) {
      const materias = porTopico.get(q.topicoId) ?? new Map<string, number>();
      porTopico.set(q.topicoId, materias.set(q.disciplinaId, (materias.get(q.disciplinaId) ?? 0) + 1));
    }
    const parte = (topicos: string[], materia: string) => {
      let total = 0;
      let daMateria = 0;
      for (const t of new Set(topicos)) {
        for (const [id, n] of porTopico.get(t) ?? []) {
          total += n;
          if (id === materia) daMateria += n;
        }
      }
      return total ? daMateria / total : 1;
    };
    for (const concurso of CONCURSOS_DATA) {
      for (const disc of concurso.disciplinas) {
        for (const topico of disc.topicos) {
          const { teoriaTopicoId, questoesDisciplinaId } = resolverLinksTopicoEdital(concurso.id, disc.id, topico);
          const topicos = [topico.id, ...(teoriaTopicoId ? topicosDaAula(teoriaTopicoId) : [])];
          assert.ok(parte(topicos, questoesDisciplinaId) >= 0.1, `${concurso.id}/${topico.id} → ${questoesDisciplinaId}`);
        }
      }
    }
    for (const modulo of TEORIA_COMPLETA_DATA) {
      for (const topico of modulo.topicos) {
        const { questoesDisciplinaId } = enriquecerTopicoTeoria(modulo, topico);
        assert.ok(parte(topicosDaAula(topico.id), questoesDisciplinaId) >= 0.1, `aula ${topico.id} → ${questoesDisciplinaId}`);
      }
    }
    // O bloco do cronograma "Questões de Inglês" abria Português.
    const esa = CONCURSOS_DATA.find((c) => c.id === 'esa-sargento')!;
    const ingles = resolverTreinoDaDisciplina(questoes, esa, esa.disciplinas.find((d) => d.id === 'lingua-estrangeira')!)!;
    assert.ok(ingles.total >= 10);
    const abertas = questoes.filter((q) => ingles.topicosIds.includes(q.topicoId));
    assert.equal(abertas.some((q) => q.disciplinaId === 'portugues'), false);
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
