import assert from 'node:assert/strict';
import test from 'node:test';
import { CONCURSOS_DATA } from '../data/concursos';
import { CASOS_DISCURSIVOS } from '../data/discursivas';
import { FLASHCARDS_BANCO } from '../data/flashcardsBanco';
import { QUESTOES_DATA } from '../data/questoes';
import { TEORIA_COMPLETA_DATA } from '../data/teoriaCompleta';
import { BANCO_PROVAS } from '../utils/bancoProvasTeste';
import { ACERVO_LEIS } from '../utils/leiSecaAcervo';
import { montarVitrine } from '../utils/vitrine';
import VITRINE from '../data/vitrineCarreiras.json';
import { ACERVO } from './numeros';

test('os números da página de vendas batem com o acervo', () => {
  assert.deepEqual(
    { ...ACERVO },
    {
      questoesOficiais: BANCO_PROVAS.questoes.length,
      questoesTreino: QUESTOES_DATA.length,
      provasOficiais: BANCO_PROVAS.provas.size,
      aulas: TEORIA_COMPLETA_DATA.reduce((n, m) => n + m.topicos.length, 0),
      leisIntegrais: ACERVO_LEIS.filter((lei) => lei.integral).length,
      discursivas: CASOS_DISCURSIVOS.length,
      flashcards: FLASHCARDS_BANCO.length,
      carreiras: CONCURSOS_DATA.length,
    }
  );
});

test('a vitrine da página de vendas está em dia com o catálogo (npm run gerar:vitrine)', () => {
  assert.deepEqual(VITRINE, montarVitrine(CONCURSOS_DATA));
});
