import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { registerHooks } from 'node:module';
import test from 'node:test';
import { createElement, type KeyboardEvent, type MouseEvent } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { acionadorDialogo, navegarNoDialogo } from '../components/DialogoUI';
import { LandingSalesPage } from '../components/LandingSalesPage';
import { ACERVO, numero } from '../config/numeros';
import { PLANOS_ASSINATURA, TRIAL_DIAS, formatarBRL } from '../config/planos';
import { CONCURSOS_DATA } from '../data/concursos';

const css = readFileSync(new URL('../index.css', import.meta.url), 'utf8');

test('acesso, cadastro e recuperação têm diálogo rolável e rótulos associados aos campos', async () => {
  // Renderizar só a interface, sem inicializar o Firebase.
  const hooks = registerHooks({
    resolve(specifier, context, nextResolve) {
      if (specifier === '../context/AuthContext') {
        return { shortCircuit: true, url: 'data:text/javascript,export const useAuth = () => ({})' };
      }
      return nextResolve(specifier, context);
    },
  });
  try {
    const { AuthModal } = await import('../components/AuthModal');
    const campos = {
      entrar: ['email', 'senha'],
      cadastro: ['nome', 'email', 'senha'],
      recuperar: ['email'],
    };
    for (const modoInicial of ['entrar', 'cadastro', 'recuperar'] as const) {
      const html = renderToStaticMarkup(createElement(AuthModal, {
        aberto: true, modoInicial, aoFechar() {},
      }));
      assert.match(html, /<dialog [^>]*aria-labelledby="auth-modal-titulo"/);
      assert.match(html, /max-h-full overflow-y-auto/);
      const inputs = html.match(/<input [^>]+>/g) ?? [];
      assert.equal(inputs.length, campos[modoInicial].length);
      for (const campo of campos[modoInicial]) {
        const input = inputs.find((tag) => tag.includes(`id="auth-${campo}"`));
        assert.ok(input?.includes('text-base'), campo);
        assert.ok(html.includes(`for="auth-${campo}"`), campo);
      }
    }
  } finally {
    hooks.deregister();
  }
});

test('o botão que abre o diálogo recebe foco antes da abertura mesmo em um toque', () => {
  const acoes: string[] = [];
  const botao = acionadorDialogo(() => acoes.push('abrir'));
  botao.onClick({
    currentTarget: { focus: () => acoes.push('foco') },
  } as unknown as MouseEvent<HTMLButtonElement>);
  assert.deepEqual(acoes, ['foco', 'abrir']);
});

test('Tab e Shift+Tab circulam nos extremos visíveis e preservam a digitação', () => {
  const foco: string[] = [];
  const controle = (id: string) => ({
    focus: () => foco.push(id),
    getClientRects: () => id === 'oculto' ? [] : [{}],
  });
  const controles = ['fechar', 'email', 'enviar', 'oculto'].map(controle);
  function tecla(indice: number, key: string, shiftKey = false) {
    let bloqueada = false;
    let propagou = true;
    navegarNoDialogo({
      target: controles[indice],
      currentTarget: { querySelectorAll: () => controles },
      key, shiftKey,
      stopPropagation() { propagou = false; },
      preventDefault() { bloqueada = true; },
    } as unknown as KeyboardEvent<HTMLDialogElement>);
    assert.equal(propagou, false);
    return bloqueada;
  }
  assert.equal(tecla(2, 'Tab'), true);
  assert.equal(tecla(0, 'Tab', true), true);
  assert.equal(tecla(1, 'Tab'), false);
  assert.equal(tecla(1, 'Enter'), false);
  assert.equal(tecla(1, 'Escape'), false);
  assert.deepEqual(foco, ['fechar', 'enviar']);
});

test('oferta pública mostra totais e limites de sincronização sem prometer aprovação', () => {
  const html = renderToStaticMarkup(createElement(LandingSalesPage, {
    darkMode: false, aoAlternarTema() {}, aoAbrirAuth() {},
  }));
  assert.ok(html.includes(`${TRIAL_DIAS} dias grátis`));
  assert.ok(html.includes(`${CONCURSOS_DATA.length} carreiras`));
  for (const plano of PLANOS_ASSINATURA) {
    assert.ok(html.includes(formatarBRL(plano.precoTotalReais)));
    assert.ok(html.includes(formatarBRL(plano.precoMensalEquivalente)));
  }
  assert.match(html, /Pix é avulso/);
  assert.match(html, /renovação é automática/);
  assert.match(html, /caderno de erros, discursivas e anotações acompanham sua conta/);
  // A política de privacidade precisa citar o que a sincronização realmente envia.
  const politica = readFileSync(new URL('../components/LandingSalesPage.tsx', import.meta.url), 'utf8');
  assert.match(politica, /guarda na nuvem o que você estuda e escreve[^<]*discursivas[^<]*anotações[^<]*cronograma[^<]*TAF/);
  assert.doesNotMatch(politica, /navegador de origem/);
  assert.doesNotMatch(html, /aprovação|Mais escolhido|100% offline|16\.200\+|16 mil/i);
  // O total citado é o de `ACERVO`, que numeros.test.ts confere com o banco de provas.
  assert.deepEqual([...new Set(html.match(/[\d.]+(?= questões de provas oficiais)/g))], [numero(ACERVO.questoesOficiais)]);
  assert.match(html, /aria-pressed="true"[^>]*>Nacional/);
  assert.doesNotMatch(html.split('</header>')[0], /whitespace-nowrap|shrink-0[^>]*>Testar/);
});

test('controles de acesso e navegação reservam 44 px e o branco sobre laranja atinge contraste AA', () => {
  assert.match(css, /\.dialogo-ui, \.barra-estudo, \.pagina-publica[^{}]*\{\s*min-height: 44px;\s*min-width: 44px;/);
  const cor = css.match(/button\.bg-orange-600\.text-white\s*\{\s*background-color: #([a-f0-9]{6})/i);
  assert.ok(cor);
  const [r, g, b] = cor[1].match(/../g)!.map((canal) => {
    const valor = parseInt(canal, 16) / 255;
    return valor <= 0.04045 ? valor / 12.92 : ((valor + 0.055) / 1.055) ** 2.4;
  });
  const luminancia = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  assert.ok(1.05 / (luminancia + 0.05) >= 4.5);
});
