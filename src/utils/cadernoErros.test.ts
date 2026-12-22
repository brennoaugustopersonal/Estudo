import assert from 'node:assert/strict';
import test from 'node:test';
import { JSDOM } from 'jsdom';
import { act, createElement } from 'react';
import { chaveAluno } from './studentStorage';

test('desfazer restaura a nota aberta e pagehide grava a edição mesmo sem blur', async t => {
  const { window } = new JSDOM('<main></main>', { url: 'http://localhost/' });
  const uid = 'aluno-teste';
  const antiga = 'mil-dm-02';
  const chave = chaveAluno(uid, 'dados');
  const { localStorage, document } = window;
  Object.assign(globalThis, {
    window, document, localStorage, IS_REACT_ACT_ENVIRONMENT: true,
    __VERSOES_QUESTOES__: { [antiga]: `${antiga}-v2` },
  });
  window.confirm = () => true;
  const { createRoot } = await import('react-dom/client');
  const { AppProvider, useApp } = await import('../context/AppContext');
  const { CadernoErrosView } = await import('../components/CadernoErrosView');
  let app!: ReturnType<typeof useApp>;
  function Caderno() {
    app = useApp();
    return createElement(CadernoErrosView, { key: app.geracao });
  }
  localStorage.setItem(chave, JSON.stringify({ anotacoesQuestoes: { [antiga]: 'Original' } }));
  const root = createRoot(document.querySelector('main')!);
  t.after(() => {
    act(() => root.unmount());
    window.close();
  });
  await act(async () => {
    root.render(createElement(AppProvider, { uid, children: createElement(Caderno) }));
  });
  const campo = () => document.querySelector('details label textarea') as HTMLTextAreaElement;
  let json!: string;
  act(() => { json = app.exportarDadosJson(); });
  const backup = JSON.parse(json);
  backup.anotacoesQuestoes[antiga] = 'Importada';
  act(() => { assert.ok(app.importarDadosJson(JSON.stringify(backup))); });
  assert.equal(campo().value, 'Importada');
  act(() => { assert.ok(app.recuperarBackupAnterior()); });
  assert.equal(campo().value, 'Original');
  act(() => campo().focus());
  act(() => campo().blur());
  assert.equal(app.anotacoesQuestoes[antiga], 'Original');

  const editor = campo();
  act(() => editor.focus());
  const mudar = (texto: string) => act(() => {
    const setter = Object.getOwnPropertyDescriptor(window.HTMLTextAreaElement.prototype, 'value')!.set!;
    setter.call(editor, texto);
    editor.dispatchEvent(new window.Event('input', { bubbles: true }));
  });
  mudar('');
  assert.equal(document.activeElement, editor);
  mudar('\n  ');
  assert.equal(editor.value, '\n  ');
  mudar(`${editor.value}Reescrita`);
  act(() => { window.dispatchEvent(new window.Event('pagehide')); });
  assert.equal(document.activeElement, editor);
  assert.equal(JSON.parse(localStorage.getItem(chave)!).anotacoesQuestoes[antiga], '\n  Reescrita');
});
