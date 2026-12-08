import test from 'node:test';
import assert from 'node:assert/strict';
import {
  sanitizarUrlExterna,
  sanitizarMapaSeguro,
  sanitizarConcursoId,
  sanitizarQuestoesRecortadasImportadas,
} from './urlSecurity';

test('sanitizarUrlExterna aceita URLs http e https validas', () => {
  assert.equal(
    sanitizarUrlExterna('https://www.cebraspe.org.br/concursos/pc_ma_17'),
    'https://www.cebraspe.org.br/concursos/pc_ma_17'
  );
  assert.equal(
    sanitizarUrlExterna('  http://www.planalto.gov.br/ccivil_03/leis/l9503.htm  '),
    'http://www.planalto.gov.br/ccivil_03/leis/l9503.htm'
  );
});

test('sanitizarUrlExterna bloqueia esquemas javascript:, data:, vbscript: e file:', () => {
  assert.equal(sanitizarUrlExterna('javascript:alert(document.domain)'), null);
  assert.equal(sanitizarUrlExterna('JAVASCRIPT:alert(1)'), null);
  assert.equal(sanitizarUrlExterna('data:text/html,<script>alert(1)</script>'), null);
  assert.equal(sanitizarUrlExterna('vbscript:msgbox(1)'), null);
  assert.equal(sanitizarUrlExterna('file:///etc/passwd'), null);
  assert.equal(sanitizarUrlExterna('not-a-url'), null);
  assert.equal(sanitizarUrlExterna(null), null);
});

test('sanitizarMapaSeguro remove chaves __proto__, constructor e prototype', () => {
  const payloadMalicioso = JSON.parse(
    '{"q1":"Nota normal","__proto__":"poluido","constructor":"x","prototype":"y","q2":123}'
  );
  const limpo = sanitizarMapaSeguro(payloadMalicioso, (v): v is string => typeof v === 'string');

  assert.deepEqual(limpo, { q1: 'Nota normal' });
  assert.equal(Object.prototype.hasOwnProperty.call(limpo, '__proto__'), false);
  assert.equal(Object.prototype.hasOwnProperty.call(limpo, 'constructor'), false);
});

test('sanitizarConcursoId aceita apenas concursos conhecidos', () => {
  assert.equal(sanitizarConcursoId('pcma-investigador'), 'pcma-investigador');
  assert.equal(sanitizarConcursoId('gmi-imperatriz'), 'gmi-imperatriz');
  assert.equal(sanitizarConcursoId('transito-imperatriz'), 'transito-imperatriz');
  assert.equal(sanitizarConcursoId('invalido-123'), null);
  assert.equal(sanitizarConcursoId(null), null);
});

test('sanitizarQuestoesRecortadasImportadas neutraliza fonteOficialUrl com javascript:', () => {
  const importadas = sanitizarQuestoesRecortadasImportadas([
    {
      id: 'q-xss-1',
      enunciado: 'Questão importada via backup',
      alternativas: [
        { letra: 'A', texto: 'Opção A' },
        { letra: 'B', texto: 'Opção B' },
      ],
      gabaritoOficial: 'A',
      fonteOficialUrl: 'javascript:alert(1)',
    },
    {
      id: 'q-invalida',
      enunciado: '',
      alternativas: [],
    },
  ]);

  assert.equal(importadas.length, 1);
  assert.equal(importadas[0].id, 'q-xss-1');
  assert.equal(importadas[0].fonteOficialUrl, '');
});
