import test from 'node:test';
import assert from 'node:assert/strict';
import {
  GerenciadorCotaDiariaIA,
  chamarGroqFallback,
  gerarRespostaIAComFallback,
  obterDiaChaveBrasilia,
} from './aiProvider.ts';

test('GerenciadorCotaDiariaIA aplica limites distintos para trial (15) e paid (80)', () => {
  const cota = new GerenciadorCotaDiariaIA({ trial: 2, paid: 5, admin: 50 });
  const dia1 = new Date('2026-06-15T15:00:00.000Z');

  const r1 = cota.consumir('uid_trial', 'trial', dia1);
  assert.equal(r1.permitido, true);
  assert.equal(r1.usado, 1);
  assert.equal(r1.restante, 1);

  const r2 = cota.consumir('uid_trial', 'trial', dia1);
  assert.equal(r2.permitido, true);
  assert.equal(r2.restante, 0);

  const r3 = cota.consumir('uid_trial', 'trial', dia1);
  assert.equal(r3.permitido, false);
  assert.equal(r3.usado, 2);
  assert.equal(r3.limite, 2);

  // Estorno devolve 1 crédito
  cota.estornar('uid_trial', dia1);
  const r4 = cota.consultar('uid_trial', 'trial', dia1);
  assert.equal(r4.permitido, true);
  assert.equal(r4.usado, 1);

  // Virada de dia zera a cota
  const dia2 = new Date('2026-06-16T15:00:00.000Z');
  const r5 = cota.consultar('uid_trial', 'trial', dia2);
  assert.equal(r5.usado, 0);
  assert.equal(r5.permitido, true);

  // Usuário pago tem limite maior
  assert.equal(cota.obterLimite('paid'), 5);
});

test('obterDiaChaveBrasilia usa fuso UTC-3', () => {
  // 2026-06-15 01:30 UTC == 2026-06-14 22:30 em Brasília
  assert.equal(obterDiaChaveBrasilia(new Date('2026-06-15T01:30:00.000Z')), '2026-06-14');
  // 2026-06-15 03:30 UTC == 2026-06-15 00:30 em Brasília
  assert.equal(obterDiaChaveBrasilia(new Date('2026-06-15T03:30:00.000Z')), '2026-06-15');
});

test('chamarGroqFallback percorre a cadeia de modelos quando o primeiro falha com 429', async () => {
  const chamadas: string[] = [];
  const fakeFetch: typeof fetch = async (_url, init) => {
    const body = JSON.parse(String(init?.body || '{}'));
    chamadas.push(body.model);
    if (body.model === 'openai/gpt-oss-120b') {
      return new Response('rate limited', { status: 429 });
    }
    return new Response(
      JSON.stringify({
        choices: [{ message: { content: 'Resposta via modelo fallback' } }],
      }),
      { status: 200, headers: { 'Content-Type': 'application/json' } }
    );
  };

  const res = await chamarGroqFallback(
    'gsk_test_key',
    {
      systemInstruction: 'Seja direto.',
      messages: [{ role: 'user', content: 'Explique crase.' }],
    },
    ['openai/gpt-oss-120b', 'openai/gpt-oss-20b'],
    fakeFetch
  );

  assert.deepEqual(chamadas, ['openai/gpt-oss-120b', 'openai/gpt-oss-20b']);
  assert.equal(res.provider, 'groq');
  assert.equal(res.model, 'openai/gpt-oss-20b');
  assert.equal(res.text, 'Resposta via modelo fallback');
});

test('chamarGroqFallback interrompe imediatamente em 401 sem tentar outros modelos', async () => {
  const chamadas: string[] = [];
  const fakeFetch: typeof fetch = async (_url, init) => {
    const body = JSON.parse(String(init?.body || '{}'));
    chamadas.push(body.model);
    return new Response('invalid api key', { status: 401 });
  };

  await assert.rejects(
    () =>
      chamarGroqFallback(
        'gsk_invalid',
        {
          systemInstruction: 'Teste',
          messages: [{ role: 'user', content: 'Oi' }],
        },
        ['openai/gpt-oss-120b', 'openai/gpt-oss-20b'],
        fakeFetch
      ),
    /HTTP 401/
  );
  assert.deepEqual(chamadas, ['openai/gpt-oss-120b']);
});

test('gerarRespostaIAComFallback usa Groq quando Gemini não está configurado e falha quando ambos faltam', async () => {
  await assert.rejects(
    () =>
      gerarRespostaIAComFallback(
        {},
        {
          systemInstruction: 'Teste',
          messages: [{ role: 'user', content: 'Oi' }],
        }
      ),
    /NO_AI_PROVIDER_CONFIGURED/
  );

  const fakeFetch: typeof fetch = async () =>
    new Response(
      JSON.stringify({
        choices: [{ message: { content: '{"notaFinalSugerida": 18}' } }],
      }),
      { status: 200, headers: { 'Content-Type': 'application/json' } }
    );

  const res = await gerarRespostaIAComFallback(
    { groqApiKey: 'gsk_ok', fetchImpl: fakeFetch },
    {
      systemInstruction: 'Retorne JSON.',
      messages: [{ role: 'user', content: 'Corrija.' }],
      jsonMode: true,
    }
  );
  assert.equal(res.provider, 'groq');
  assert.equal(res.text, '{"notaFinalSugerida": 18}');
});
