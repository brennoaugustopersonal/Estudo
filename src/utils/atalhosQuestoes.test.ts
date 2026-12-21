import assert from 'node:assert/strict';
import test from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { AppContext, type useApp } from '../context/AppContext';
import { QuestionSolverView } from '../components/QuestionSolverView';
import { ignorarAtalhoQuestao } from './atalhosQuestoes';

test('resolução mantém controles de busca e filtros mesmo com zero resultados', () => {
  const value: Partial<ReturnType<typeof useApp>> = {
    uid: 'aluno-teste', concursoAtivoId: 'pcma-investigador', todasQuestoes: [], tentativas: [], questoesFavoritas: [],
  };
  const html = renderToStaticMarkup(createElement(AppContext.Provider, { value: value as ReturnType<typeof useApp> }, createElement(QuestionSolverView)));
  assert.match(html, /type="search"/);
  assert.equal(html.match(/<select /g)?.length, 4);
  assert.match(html, /limpar filtros/i);
  assert.doesNotMatch(html, /Confirmar Resposta/);
});

test('Enter e espaço respeitam botões, links, digitação e outros modais', (t) => {
  const dialogo = {} as HTMLElement;
  const modais = [dialogo];
  Object.defineProperty(globalThis, 'document', {
    configurable: true,
    value: { querySelectorAll: () => modais },
  });
  t.after(() => Reflect.deleteProperty(globalThis, 'document'));
  const evento = (tag: string, key: string) => ({
    key,
    code: key === ' ' ? 'Space' : key,
    target: { closest: (lista: string) => lista.split(', ').includes(tag) },
  } as unknown as KeyboardEvent);
  for (const tag of ['button', 'a[href]', 'input', 'select', 'textarea']) {
    assert.ok(ignorarAtalhoQuestao(evento(tag, 'Enter'), dialogo));
    assert.ok(ignorarAtalhoQuestao(evento(tag, ' '), dialogo));
  }
  const enter = evento('div', 'Enter');
  assert.equal(ignorarAtalhoQuestao(enter, dialogo), false);
  assert.ok(ignorarAtalhoQuestao({ ...enter, isComposing: true }, dialogo));
  assert.ok(ignorarAtalhoQuestao({ ...enter, repeat: true }, dialogo));
  assert.ok(ignorarAtalhoQuestao(evento('div', 'f')));
  modais.push({} as HTMLElement);
  assert.ok(ignorarAtalhoQuestao(enter, dialogo));
});
