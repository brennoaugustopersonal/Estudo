import test from 'node:test';
import assert from 'node:assert/strict';
import { QUESTOES_DATA } from '../data/questoes';
import { TEORIA_COMPLETA_DATA } from '../data/teoriaCompleta';
import { distribuirExercicio, embaralharAlternativas } from './ordemEstavel';
import { enriquecerTopicoTeoria } from './teoriaEnrichment';

/** Maior fatia que uma única letra ocupa entre as respostas certas. */
function maiorFatia(letras: string[]) {
  const total = new Map<string, number>();
  for (const l of letras) total.set(l, (total.get(l) ?? 0) + 1);
  return Math.max(...total.values()) / letras.length;
}

test('a resposta certa não fica sempre na mesma letra', () => {
  const grupos = new Map<string, string[]>();
  for (const q of QUESTOES_DATA) {
    const chave = `${q.id.split('-')[0]}/${q.alternativas!.length}`;
    grupos.set(chave, [...(grupos.get(chave) ?? []), q.gabaritoOficial]);
  }
  for (const [chave, letras] of grupos) {
    if (letras.length < 8) continue;
    const limite = letras.length < 40 ? (chave.endsWith('/2') ? 0.85 : 0.65) : chave.endsWith('/2') ? 0.8 : 0.45;
    assert.ok(maiorFatia(letras) <= limite, `${chave}: ${maiorFatia(letras).toFixed(2)}`);
  }

  const aulas = new Map<number, string[]>();
  for (const modulo of TEORIA_COMPLETA_DATA) {
    for (const topico of modulo.topicos) {
      for (const ex of enriquecerTopicoTeoria(modulo, topico).miniQuizFixacao) {
        assert.ok(ex.corretaIndex >= 0 && ex.corretaIndex < ex.opcoes.length, topico.id);
        aulas.set(ex.opcoes.length, [...(aulas.get(ex.opcoes.length) ?? []), String(ex.corretaIndex)]);
        assert.doesNotMatch(
          ex.explicacao,
          /\b(op[çc][ãa]o|alternativa|letra) \(?[A-E]\)?(?=[\s,.:;])|\b[Ee]m \([A-E]\)|(primeira|segunda|terceira|quarta) (op[çc][ãa]o|alternativa)/,
          `${topico.id}: a explicação cita a posição da alternativa`
        );
      }
    }
  }
  for (const [n, letras] of aulas) assert.ok(maiorFatia(letras) <= 1.4 / n, `exercícios com ${n} opções`);
});

test('a letra citada no comentário é a da resposta certa', () => {
  for (const q of QUESTOES_DATA) {
    const texto = `${q.explicacao} ${q.estrategiaResolucao}`;
    for (const [, letra] of texto.matchAll(/(?:correta é a (?:letra )?|Gabarito: (?:letra )?|resposta é a (?:letra )?)([A-E])(?![\wÀ-ú])/g)) {
      assert.equal(letra, q.gabaritoOficial, q.id);
    }
  }
});

test('embaralhar mantém a resposta certa e a justificativa de cada alternativa', () => {
  const opcoes = ['certa', 'errada 1', 'errada 2', 'errada 3'];
  for (const id of ['q-1', 'q-2', 'q-3', 'q-4']) {
    const q = embaralharAlternativas(id, opcoes, 'A', { A: 'por que certa', C: 'por que errada 2' });
    assert.equal(q.alternativas.find((a) => a.letra === q.gabaritoOficial)?.texto, 'certa');
    assert.equal(q.justificativaAlternativas?.[q.gabaritoOficial], 'por que certa');
    const outra = q.alternativas.find((a) => a.texto === 'errada 2')!.letra;
    assert.equal(q.justificativaAlternativas?.[outra], 'por que errada 2');
    assert.deepEqual(embaralharAlternativas(id, opcoes, 'A').alternativas, q.alternativas);
  }
  const ex = distribuirExercicio({ pergunta: 'Quanto?', opcoes: ['5 anos', '10 anos', '15 anos'], corretaIndex: 1 });
  assert.deepEqual(ex.opcoes, ['5 anos', '10 anos', '15 anos'], 'números em ordem crescente não mudam');
});
