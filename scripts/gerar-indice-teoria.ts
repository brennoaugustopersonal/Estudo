/**
 * Gera `src/data/indiceTeoria.json`: tópico da teoria → [módulo, título].
 * Permite ligar questões e editais à teoria sem baixar o conteúdo das aulas.
 * Uso: npm run gerar:indice-teoria
 */
import { writeFileSync } from 'node:fs';
import { TEORIA_COMPLETA_DATA } from '../src/data/teoriaCompleta';
import { indexarTeoria } from '../src/utils/indiceTeoria';

const linhas = Object.entries(indexarTeoria(TEORIA_COMPLETA_DATA)).map(
  ([id, item]) => `  ${JSON.stringify(id)}: ${JSON.stringify(item)}`
);
writeFileSync(new URL('../src/data/indiceTeoria.json', import.meta.url), `{\n${linhas.join(',\n')}\n}\n`);
console.log(`${linhas.length} tópicos indexados`);
