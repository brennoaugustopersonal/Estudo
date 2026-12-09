import test from 'node:test';
import assert from 'node:assert/strict';
import { QUESTOES_DATA } from './questoes';
import { TEORIA_COMPLETA_DATA } from './teoriaCompleta';
import { normalizarNomeBanca } from '../utils/examClipper';
import { enriquecerTopicoTeoria } from '../utils/teoriaEnrichment';
import { sanitizarUrlExterna } from '../utils/urlSecurity';

test('QUESTOES_DATA tem IDs únicos, explicações completas (>= 80 chars), URLs válidas e cobre múltiplas bancas', () => {
  assert.ok(
    QUESTOES_DATA.length >= 15935,
    `Esperado >= 15935 questões, encontrado ${QUESTOES_DATA.length}`
  );

  const ids = new Set<string>();
  const bancas = new Set<string>();

  for (const q of QUESTOES_DATA) {
    assert.ok(!ids.has(q.id), `ID duplicado em QUESTOES_DATA: ${q.id}`);
    ids.add(q.id);
    bancas.add(normalizarNomeBanca(q.banca));

    assert.ok(q.alternativas && q.alternativas.length >= 2, `Questão ${q.id} sem alternativas suficientes`);
    const letras = q.alternativas.map((a) => a.letra.toUpperCase());
    assert.ok(
      letras.includes(q.gabaritoOficial.toUpperCase()),
      `Gabarito ${q.gabaritoOficial} não encontrado nas alternativas de ${q.id}`
    );

    assert.ok(
      q.explicacao && q.explicacao.trim().length >= 80,
      `Explicação curta (< 80 chars) em ${q.id}: ${q.explicacao?.length ?? 0}`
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
  assert.ok(ids.has('pfprf-fisica-03'), 'Deve incluir Física Aplicada PRF');
  assert.ok(ids.has('pfprf-forense-03'), 'Deve incluir Forense/COBIT PF');
});

test('TEORIA_COMPLETA_DATA tem 23 módulos, 163 tópicos 100% curados e questoesRelacionadasIds válidos', () => {
  assert.equal(
    TEORIA_COMPLETA_DATA.length,
    23,
    `Esperado exatamente 23 módulos, encontrado ${TEORIA_COMPLETA_DATA.length}`
  );

  const idsValidos = new Set(QUESTOES_DATA.map((q) => q.id));
  let totalTopicos = 0;

  for (const modulo of TEORIA_COMPLETA_DATA) {
    for (const topico of modulo.topicos) {
      totalTopicos += 1;

      for (const qId of topico.questoesRelacionadasIds) {
        assert.ok(
          idsValidos.has(qId),
          `Referência quebrada em teoriaCompleta (${modulo.id} -> ${topico.id}): ${qId}`
        );
      }

      const enriquecido = enriquecerTopicoTeoria(modulo, topico);
      assert.equal(
        enriquecido.isAprofundamentoManual,
        true,
        `Tópico sem curadoria manual: ${modulo.id} -> ${topico.id}`
      );
      assert.ok(
        enriquecido.secoesDoutrina.length >= 2,
        `Menos de 2 seções doutrinárias em ${topico.id}`
      );
      for (const mnemonico of enriquecido.mnemonicos) {
        assert.ok(
          mnemonico.significado.trim().length >= 20,
          `Mnemônico sem conteúdo memorizável em ${topico.id}`
        );
      }
      assert.ok(
        enriquecido.dicasProva.length >= 1,
        `Sem dicas de prova em ${topico.id}`
      );
      assert.ok(
        enriquecido.pegadinhasComparadas.length >= 1,
        `Sem pegadinhas comparadas em ${topico.id}`
      );
      assert.ok(
        enriquecido.pegadinhasComparadas.every(
          (item) => !item.pegadinha.includes('Restringir ou dispensar injustificadamente')
        ),
        `Pegadinha genérica sem valor pedagógico em ${topico.id}`
      );
      assert.ok(
        enriquecido.miniQuizFixacao.length >= 1,
        `Sem mini-quiz em ${topico.id}`
      );
    }
  }

  assert.equal(totalTopicos, 163, `Esperado 163 tópicos teóricos, encontrado ${totalTopicos}`);
});

