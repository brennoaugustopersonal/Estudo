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
    assert.ok(proprios.every((c) => c.concursoId === concurso.id));
  }
});

test('bombeiro vê caso de bombeiro e delegado vê as próprias peças', () => {
  const bombeiro = casosDaCarreira(CONCURSOS_DATA.find((c) => c.id === 'cbmsp-soldado')!);
  assert.ok(bombeiro.proximos.length >= 4);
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
