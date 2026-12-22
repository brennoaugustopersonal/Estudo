import test from 'node:test';
import assert from 'node:assert/strict';
import {
  BANCO_CONECTIVOS_DISCURSIVA,
  gerarCamadasDidaticasTopico,
  gerarEsqueletoDiscursivaGuiado,
} from './didaticaDiscursivaEngine';
import { TEORIA_COMPLETA_DATA } from '../data/teoriaCompleta';
import { CASOS_DISCURSIVOS } from '../data/discursivas';

test('gerarCamadasDidaticasTopico gera 3 camadas completas para todos os topicos da teoria', () => {
  let totalTopicos = 0;
  for (const modulo of TEORIA_COMPLETA_DATA) {
    for (const topico of modulo.topicos) {
      totalTopicos++;
      const camadas = gerarCamadasDidaticasTopico(modulo.id, topico);
      assert.ok(camadas.resumoUmaFrase.length > 10, `Resumo vazio em ${topico.id}`);
      assert.ok(camadas.analogiaCotidiano.length > 20, `Analogia vazia em ${topico.id}`);
      assert.ok(camadas.quadroNaoConfunda.length >= 2, `Quadro comparativo curto em ${topico.id}`);
      assert.equal(camadas.passoAPassoAplicado.length, 4, `Passo a passo incompleto em ${topico.id}`);
      assert.ok(camadas.checklistMemorizacao.length >= 1, `Checklist vazio em ${topico.id}`);
    }
  }
  assert.ok(totalTopicos >= 200, `Esperado >= 200 topicos, encontrado ${totalTopicos}`);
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
