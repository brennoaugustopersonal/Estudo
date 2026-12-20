import test from 'node:test';
import assert from 'node:assert/strict';
import {
  recortarTextoDeProvaOriginal,
  extrairGabaritoMapa,
  filtrarQuestoesParaSimulado,
  mesclarQuestoesComRecortes,
  normalizarNomeBanca,
  EXEMPLO_CADERNO_ORIGINAL,
  EXEMPLO_GABARITO_ORIGINAL,
} from './examClipper';
import { QUESTOES_DATA } from '../data/questoes';
import { sanitizarQuestoesRecortadasImportadas } from './urlSecurity';

test('recorte sem gabarito não assume a primeira letra nem certifica procedência', () => {
  const itens = recortarTextoDeProvaOriginal(EXEMPLO_CADERNO_ORIGINAL, {
    banca: 'FGV', concursoOrigem: 'Exemplo', cargoOrigem: 'Teste', ano: 2024,
    disciplinaNome: 'Português', concursoAlvo: 'pcma-investigador',
  });
  assert.equal(itens[0].gabaritoOficial, '');
  assert.equal(itens[0].tipo, 'ADAPTADA');
  assert.equal(itens[0].fonteOficialUrl, '');
  assert.equal(sanitizarQuestoesRecortadasImportadas([itens[0]]).length, 0);
  const [importada] = sanitizarQuestoesRecortadasImportadas([{ ...itens[0], tipo: 'REAL', gabaritoOficial: 'B' }]);
  assert.equal(importada.tipo, 'ADAPTADA');
});

test('extrairGabaritoMapa: interpreta múltiplos formatos de chave de gabarito', () => {
  const mapa = extrairGabaritoMapa('1-B, 2: C; 3) Errado, Q4 = D');
  assert.equal(mapa[1], 'B');
  assert.equal(mapa[2], 'C');
  assert.equal(mapa[3], 'E');
  assert.equal(mapa[4], 'D');
});

test('recortarTextoDeProvaOriginal: recorta caderno misto (múltipla escolha + certo/errado) com texto de apoio', () => {
  const recortadas = recortarTextoDeProvaOriginal(EXEMPLO_CADERNO_ORIGINAL, {
    banca: 'CEBRASPE / CESPE',
    concursoOrigem: 'Polícia Civil do Maranhão (PCMA)',
    cargoOrigem: 'Oficial Investigador',
    ano: 2018,
    disciplinaNome: 'Direito Processual Penal',
    concursoAlvo: 'pcma-investigador',
    gabaritoTexto: EXEMPLO_GABARITO_ORIGINAL,
  });

  assert.equal(recortadas.length, 3);
  assert.ok(recortadas[0].textoBase && recortadas[0].textoBase.includes('princípio da legalidade'));
  assert.equal(recortadas[0].formato, 'MULTIPLA_ESCOLHA');
  assert.equal(recortadas[0].alternativas?.length, 5);
  assert.equal(recortadas[0].gabaritoOficial, 'B');

  assert.equal(recortadas[1].numeroOriginal, 2);
  assert.equal(recortadas[1].alternativas?.length, 5);
  assert.equal(recortadas[1].gabaritoOficial, 'C');

  assert.equal(recortadas[2].numeroOriginal, 3);
  assert.equal(recortadas[2].formato, 'CERTO_ERRADO');
  assert.equal(recortadas[2].alternativas?.length, 2);
  assert.equal(recortadas[2].gabaritoOficial, 'C');
});

test('recortarTextoDeProvaOriginal: respeita gabarito inline no final de cada questão', () => {
  const texto = `QUESTÃO 10
Qual o prazo para posse no Estatuto de Imperatriz?
A) 15 dias
B) 30 dias
C) 45 dias
D) 60 dias
Gabarito: B`;

  const recortadas = recortarTextoDeProvaOriginal(texto, {
    banca: 'FSADU',
    concursoOrigem: 'Prefeitura de Imperatriz',
    cargoOrigem: 'Guarda Municipal',
    ano: 2019,
    disciplinaNome: 'Legislação Municipal',
    concursoAlvo: 'gmi-imperatriz',
  });

  assert.equal(recortadas.length, 1);
  assert.equal(recortadas[0].numeroOriginal, 10);
  assert.equal(recortadas[0].gabaritoOficial, 'B');
  assert.equal(recortadas[0].alternativas?.length, 4);
});

test('filtrarQuestoesParaSimulado: filtra corretamente por banca, formato e limite máximo', () => {
  const fsaduOnly = filtrarQuestoesParaSimulado(QUESTOES_DATA, {
    banca: 'FSADU',
    provaOrigem: 'TODAS',
    ano: 'TODOS',
    formato: 'MULTIPLA_ESCOLHA',
    disciplinasIds: [],
    tipos: [],
    quantidadeMaxima: 5,
    ordem: 'ORIGINAL',
  });

  assert.ok(fsaduOnly.length > 0 && fsaduOnly.length <= 5);
  for (const q of fsaduOnly) {
    assert.equal(normalizarNomeBanca(q.banca), 'FSADU');
    assert.equal(q.formato, 'MULTIPLA_ESCOLHA');
  }
});

test('mesclarQuestoesComRecortes: prioriza recortes do usuário e evita duplicatas por ID', () => {
  const clone = { ...QUESTOES_DATA[0], enunciado: 'Enunciado atualizado' };
  const mescladas = mesclarQuestoesComRecortes(QUESTOES_DATA, [clone]);
  assert.equal(mescladas.length, QUESTOES_DATA.length);
  assert.equal(mescladas[0].enunciado, 'Enunciado atualizado');
});
