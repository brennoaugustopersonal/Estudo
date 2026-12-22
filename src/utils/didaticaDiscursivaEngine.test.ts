import test from 'node:test';
import assert from 'node:assert/strict';
import {
  BANCO_CONECTIVOS_DISCURSIVA,
  conceitosParecidos,
  gerarEsqueletoDiscursivaGuiado,
} from './didaticaDiscursivaEngine';
import { TEORIA_COMPLETA_DATA } from '../data/teoriaCompleta';
import { CASOS_DISCURSIVOS } from '../data/discursivas';

test('conceitosParecidos só compara temas que estão no título da aula', () => {
  const aulas = TEORIA_COMPLETA_DATA.flatMap((m) => m.topicos);
  assert.ok(aulas.length >= 200);
  assert.ok(aulas.some((a) => conceitosParecidos(a.titulo).length > 0));
  assert.deepEqual(conceitosParecidos('Emprego da crase').map((p) => p.conceitoA), ['Crase Obrigatória']);
  assert.deepEqual(conceitosParecidos('História do Maranhão'), []);
});

test('gerarEsqueletoDiscursivaGuiado gera um parágrafo por item cobrado em todos os casos', () => {
  assert.ok(CASOS_DISCURSIVOS.length >= 18, 'Esperado >= 18 casos discursivos');
  assert.ok(BANCO_CONECTIVOS_DISCURSIVA.length >= 4, 'Esperado >= 4 grupos de conectivos');

  for (const caso of CASOS_DISCURSIVOS) {
    const esqueleto = gerarEsqueletoDiscursivaGuiado(caso);
    assert.equal(esqueleto.casoId, caso.id);
    assert.ok(esqueleto.paragrafos.length >= 2 && esqueleto.paragrafos.length <= caso.criteriosAvaliacao.length, caso.id);
    assert.ok(esqueleto.paragrafos.every((p) => caso.criteriosAvaliacao.some((c) => p.titulo.endsWith(c.criterio))), caso.id);
    assert.ok(esqueleto.rascunhoBase.includes('\n\n'));
  }
});
