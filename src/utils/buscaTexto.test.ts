import test from 'node:test';
import assert from 'node:assert/strict';
import { CONCURSOS_DATA } from '../data/concursos';
import { TEORIA_COMPLETA_DATA } from '../data/teoriaCompleta';
import { buscarCarreiras, criarBusca } from './buscaTexto';
import { buscarTopicosTeoriaGlobal } from './studyAnalytics';

test('a busca ignora acento, ordem das palavras e ponto do número da lei', () => {
  const texto = 'Inquérito Policial e a Lei nº 11.343/2006';
  assert.ok(criarBusca('policial inquerito')(texto));
  assert.ok(criarBusca('lei 11343')(texto));
  assert.ok(criarBusca('11.343')(texto));
  assert.ok(criarBusca('')(texto));
  assert.equal(criarBusca('"policial inquerito"')(texto), false);
  assert.equal(criarBusca('inquerito civil')(texto), false);
});

test('a carreira procurada pela sigla vem primeiro, sem palavras que só contêm as letras', () => {
  const ids = (busca: string) => buscarCarreiras(CONCURSOS_DATA, busca).map((c) => c.id);
  assert.equal(ids('ESA')[0], 'esa-sargento');
  assert.equal(ids('esa').some((id) => id.startsWith('ma-aged')), false);
  assert.equal(ids('soldado bahia')[0], 'pmba-soldado');
  assert.equal(ids('goias policia penal')[0], 'pp-go');
  assert.equal(ids('pm sp')[0], 'pmsp-soldado');
  assert.equal(ids('prf')[0], 'prf-policial');
  assert.equal(ids('').length, CONCURSOS_DATA.length);
  assert.deepEqual(ids('carreira inexistente'), []);
});

test('a busca de aulas acha sem acento e põe na frente quem tem o assunto no título', () => {
  const aulas = buscarTopicosTeoriaGlobal(TEORIA_COMPLETA_DATA, 'inquerito policial');
  assert.ok(aulas.length > 1);
  assert.match(aulas[0].topico.titulo, /Inquérito/);
});

test('o nome da carreira usa a preposição do estado', () => {
  const errados = CONCURSOS_DATA.filter((c) =>
    /(?<![\p{L}])de (Acre|Amapá|Amazonas|Bahia|Ceará|Distrito Federal|Espírito Santo|Maranhão|Pará|Paraíba|Paraná|Piauí|Rio de Janeiro|Rio Grande|Tocantins)(?![\p{L}])/u.test(c.nome)
  );
  assert.deepEqual(errados.map((c) => c.nome), []);
});
