import test from 'node:test';
import assert from 'node:assert/strict';
import { CONCURSOS_DATA } from '../data/concursos';
import { CASOS_DISCURSIVOS } from '../data/discursivas';
import { casoPorId, casosDaCarreira } from './casosDiscursivos';

test('toda carreira tem casos próprios ou de carreiras próximas, sem repetição', () => {
  for (const concurso of CONCURSOS_DATA) {
    const { proprios, proximos } = casosDaCarreira(concurso);
    const ids = [...proprios, ...proximos].map((c) => c.id);
    assert.ok(ids.length >= 1, concurso.id);
    assert.equal(new Set(ids).size, ids.length, concurso.id);
    assert.ok(proprios.every((c) => c.concursoId === concurso.id || c.para));
  }
});

test('toda carreira tem pelo menos três discursivas próprias', () => {
  for (const c of CONCURSOS_DATA) assert.ok(casosDaCarreira(c).proprios.length >= 3, c.id);
});

test('caso escrito só para a carreira vem antes dos compartilhados', () => {
  const primeiro = (id: string) => casosDaCarreira(CONCURSOS_DATA.find((c) => c.id === id)!).proprios[0].id;
  assert.match(primeiro('itz-semed-psicologo'), /itz-caso/);
  assert.match(primeiro('ma-stc-auditor-ti'), /stc/);
});

test('cargos do Maranhão e de Imperatriz têm redação e casos da própria área', () => {
  const novas = CONCURSOS_DATA.filter((c) => c.categoria === 'GOVERNO_MA' || c.categoria === 'IMPERATRIZ');
  assert.ok(novas.length >= 9);
  for (const c of novas) {
    const { proprios } = casosDaCarreira(c);
    assert.ok(proprios.length >= 3, c.id);
    // Os auditores da STC fazem dois estudos de caso, sem redação.
    if (c.subcategoria === 'STC') {
      assert.ok(proprios.filter((p) => p.id.startsWith('discursiva-stc-')).length >= 5, c.id);
      assert.ok(!proprios.some((p) => p.id.startsWith('discursiva-ma-redacao')), c.id);
    } else assert.ok(proprios.some((p) => p.id.startsWith('discursiva-ma-redacao')), c.id);
    // A redação da FCC e da Semed vale 10. Os estudos de caso da Guarda, do trânsito e da enfermagem valem 20.
    for (const p of proprios) {
      const total = /^discursiva-(gmi|transito|tec-enf)-/.test(p.id) ? 20 : 10;
      assert.equal(Number(p.criteriosAvaliacao.reduce((s, x) => s + x.pesoMaximo, 0).toFixed(2)), total, p.id);
    }
  }
});

test('bombeiro vê caso de bombeiro e delegado vê as próprias peças', () => {
  const bombeiro = casosDaCarreira(CONCURSOS_DATA.find((c) => c.id === 'cbmsp-soldado')!);
  assert.ok(bombeiro.proprios.length >= 4);
  assert.ok(bombeiro.proprios.every((c) => c.para?.includes('CBM')));
  assert.ok(bombeiro.proximos.every((c) => c.concursoId.includes('cbm')));
  const delegado = casosDaCarreira(CONCURSOS_DATA.find((c) => c.id === 'pc-delegado')!);
  assert.equal(delegado.proprios.length, 3);
});

test('correções antigas abrem o caso geral da mesma carreira', () => {
  for (const caso of CASOS_DISCURSIVOS) assert.equal(casoPorId(caso.id), caso);
  assert.equal(casoPorId('discursiva-cbmsp-soldado')?.id, 'discursiva-geral-cbm');
  assert.equal(casoPorId('discursiva-pmsp-soldado')?.id, 'discursiva-geral-pm');
  assert.equal(casoPorId('discursiva-pp-sp')?.id, 'discursiva-geral-pp');
  assert.equal(casoPorId('inexistente'), undefined);
});
