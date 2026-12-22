/**
 * Gera `src/data/vitrineCarreiras.json`, o resumo do catálogo da página de vendas.
 * Uso: npm run gerar:vitrine
 */
import { writeFileSync } from 'node:fs';
import { CONCURSOS_DATA } from '../src/data/concursos';
import { montarVitrine } from '../src/utils/vitrine';

writeFileSync(
  new URL('../src/data/vitrineCarreiras.json', import.meta.url),
  `${JSON.stringify(montarVitrine(CONCURSOS_DATA), null, 1)}\n`
);
