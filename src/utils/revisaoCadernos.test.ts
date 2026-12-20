import test from 'node:test';
import assert from 'node:assert/strict';
import { CADERNOS_COMPLETOS_DATA } from '../data/cadernosLongosData';
import { buscarQuestaoCaderno, revisoesDisponiveis } from './revisaoCadernos';

test('recorte ausente não impede a próxima revisão e não é apagado', () => {
  const proxima = { questaoId: CADERNOS_COMPLETOS_DATA[0].questoes[0].id };
  const fila = [{ questaoId: 'recorte-removido' }, proxima];
  assert.deepEqual(revisoesDisponiveis(fila, new Map()), [proxima]);
  assert.equal(fila.length, 2);
});

test('cada item de caderno longo pode ser revisto por ID com seu texto-base', () => {
  for (const caderno of CADERNOS_COMPLETOS_DATA) {
    for (const item of caderno.questoes) {
      const salvo = buscarQuestaoCaderno(item.id);
      assert.equal(salvo?.gabaritoOficial, item.gabaritoOficial);
      if (item.textoBaseId) assert.ok(salvo?.textoBase, item.id);
    }
  }
});
