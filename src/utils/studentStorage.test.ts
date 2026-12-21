import test from 'node:test';
import assert from 'node:assert/strict';
import { chaveAluno } from './studentStorage';
import { montarPayloadLgpd } from './lgpdExport';
import { calcularStatusAcesso } from './subscription';
import type { User } from 'firebase/auth';

test('a exportação offline sem consulta da assinatura não declara ausência de plano', () => {
  const { assinatura } = montarPayloadLgpd({
    user: { uid: 'offline' } as User, assinatura: null, statusAcesso: calcularStatusAcesso(null),
  });
  assert.equal(assinatura.plano, null);
  assert.equal(assinatura.status, 'Não verificada');
  assert.equal(assinatura.acessoLiberado, null);
});

test('exportação com acesso expirado não herda dados de outro aluno nem do legado', () => {
  const dados = new Map([
    ['concursos_plataforma_dados_v2', '{"xpTotal":321}'],
    [chaveAluno('A', 'dados'), '{"xpTotal":42}'],
    [chaveAluno('B', 'notas'), '{"notasTopicos":{"x":"privado"}}'],
  ]);
  const antigo = Object.getOwnPropertyDescriptor(globalThis, 'localStorage');
  Object.defineProperty(globalThis, 'localStorage', {
    configurable: true, value: { getItem: (k: string) => dados.get(k) },
  });
  try {
    const exportar = (uid: string, historicoEstudosJson?: string) =>
      JSON.stringify(montarPayloadLgpd({
        user: { uid } as User, assinatura: null, statusAcesso: calcularStatusAcesso(null),
        historicoEstudosJson,
      }).historicoEstudos);
    assert.match(exportar('A'), /"xpTotal":42/);
    assert.doesNotMatch(exportar('A'), /privado|321/);
    assert.match(exportar('B'), /privado/);
    assert.doesNotMatch(exportar('B', '{"uid":"A","xpTotal":42}'), /xpTotal/);
    assert.throws(() => chaveAluno('', 'dados'));
  } finally {
    if (antigo) Object.defineProperty(globalThis, 'localStorage', antigo);
    else Reflect.deleteProperty(globalThis, 'localStorage');
  }
});
