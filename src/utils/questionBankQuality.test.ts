import test from 'node:test';
import assert from 'node:assert/strict';
import { QUESTOES_DATA } from '../data/questoes';
import { CADERNOS_COMPLETOS_DATA } from '../data/cadernosLongosData';
import { comandoCurtoQuestao, comandoRevisaoCurtoQuestao } from './cadernoTexto';

function numeroSequencial(id: string): number {
  return Number(id.split('-').pop());
}

test('questionBankQuality: julgamentos de lógica usam 10 assertivas distintas por proposição', () => {
  const logicas = QUESTOES_DATA
    .filter((q) => q.id.startsWith('ci-log-ce-'))
    .sort((a, b) => numeroSequencial(a.id) - numeroSequencial(b.id));

  assert.equal(logicas.length % 10, 0);
  assert.equal(logicas.length, 200);

  for (let inicio = 0; inicio < logicas.length; inicio += 10) {
    const grupo = logicas.slice(inicio, inicio + 10);
    const enunciados = new Set(grupo.map((q) => q.enunciado));
    const explicacoes = new Set(grupo.map((q) => q.explicacao));
    const gabaritos = grupo.map((q) => q.gabaritoOficial);

    assert.equal(enunciados.size, 10, `assertivas repetidas no bloco ${inicio / 10 + 1}`);
    assert.equal(explicacoes.size, 10, `explicações repetidas no bloco ${inicio / 10 + 1}`);
    assert.deepEqual(
      gabaritos.reduce<Record<string, number>>((acc, gabarito) => {
        acc[gabarito] = (acc[gabarito] || 0) + 1;
        return acc;
      }, {}),
      { C: 5, E: 5 },
      `gabaritos desequilibrados no bloco ${inicio / 10 + 1}`
    );
  }
});

test('questionBankQuality: núcleos LEP/militar decompõem teses compostas em recortes pedagógicos', () => {
  const porTopico = new Map<string, Set<string>>();

  for (const questao of QUESTOES_DATA.filter((q) => q.id.startsWith('lm-nuc-'))) {
    const explicacoes = porTopico.get(questao.topicoId) || new Set<string>();
    explicacoes.add(questao.explicacao);
    porTopico.set(questao.topicoId, explicacoes);
  }

  assert.equal(porTopico.size, 16);
  for (const [topicoId, explicacoes] of porTopico) {
    assert.ok(
      explicacoes.size >= 4,
      `${topicoId} continua com explicação excessivamente repetida (${explicacoes.size} variações)`
    );
  }
});


test('questionBankQuality: núcleos de trânsito e TI decompõem teses compostas em recortes pedagógicos', () => {
  for (const [prefixo, quantidadeTopicos] of [
    ['trm-nuc-', 19],
    ['ex-ti-', 8],
  ] as const) {
    const porTopico = new Map<string, Set<string>>();

    for (const questao of QUESTOES_DATA.filter((q) => q.id.startsWith(prefixo))) {
      const explicacoes = porTopico.get(questao.topicoId) || new Set<string>();
      explicacoes.add(questao.explicacao);
      porTopico.set(questao.topicoId, explicacoes);
    }

    assert.equal(porTopico.size, quantidadeTopicos);
    for (const [topicoId, explicacoes] of porTopico) {
      assert.ok(
        explicacoes.size >= 6,
        `${prefixo}${topicoId} continua com explicação excessivamente repetida (${explicacoes.size} variações)`
      );
    }
  }
});

test('questionBankQuality: nenhuma explicação idêntica é replicada em massa dentro do mesmo tópico', () => {
  const ocorrencias = new Map<string, number>();

  for (const questao of QUESTOES_DATA) {
    const chave = `${questao.disciplinaId}|${questao.topicoId}|${questao.explicacao.trim().toLowerCase()}`;
    ocorrencias.set(chave, (ocorrencias.get(chave) || 0) + 1);
  }

  const piores = [...ocorrencias.entries()]
    .map(([chave, quantidade]) => ({ chave, quantidade }))
    .sort((a, b) => b.quantidade - a.quantidade);

  assert.ok(
    piores[0].quantidade <= 10,
    `explicação replicada ${piores[0].quantidade}x no mesmo tópico: ${piores[0].chave.slice(0, 180)}`
  );
});

test('questionBankQuality: questões curadas PCMA 2026 comentam cada distrator sem texto genérico repetido', () => {
  const pcmaMc = QUESTOES_DATA.filter(
    (q) => q.id.startsWith('pcma26-') && q.id.includes('-mc-') && q.formato === 'MULTIPLA_ESCOLHA'
  );

  assert.ok(pcmaMc.length >= 20, `banco curado PCMA26 muito pequeno (${pcmaMc.length})`);

  for (const questao of pcmaMc) {
    const incorretas = (questao.alternativas || []).filter((a) => a.letra !== questao.gabaritoOficial);
    const justificativas = incorretas.map((a) => questao.justificativaAlternativas?.[a.letra] || '');
    assert.equal(
      new Set(justificativas).size,
      incorretas.length,
      `${questao.id} repete a mesma análise para distratores diferentes`
    );
    assert.ok(
      justificativas.every((j) => j.includes('A alternativa erra ao afirmar')),
      `${questao.id} possui distrator sem análise específica`
    );
  }
});

test('caderno: revisão preserva comando curto mesmo quando ele já consta no texto-base da sala', () => {
  const comando = 'Jorge determinou tratamento respeitoso, mas Bruno insultou Fernanda em serviço.';
  const questao = { textoBase: comando } as any;
  const textoVinculado = { paragrafos: [comando] } as any;

  assert.equal(comandoCurtoQuestao(questao, textoVinculado), null);
  assert.equal(comandoRevisaoCurtoQuestao(questao), comando);
});

test('caderno: texto-base oficial longo não é ocultado da questão', () => {
  const textoLongo = `Texto oficial ${'muito extenso '.repeat(140)}final.`;
  const questao = { textoBase: textoLongo } as any;
  const textoVinculado = { paragrafos: ['metadados do recorte'] } as any;

  assert.equal(comandoRevisaoCurtoQuestao(questao), textoLongo);
  assert.equal(comandoCurtoQuestao(questao, textoVinculado), textoLongo);
});


test('caderno: blocos oficiais pontuam exatamente as questões vinculadas', () => {
  for (const caderno of CADERNOS_COMPLETOS_DATA) {
    const idsQuestoes = new Set(caderno.questoes.map((q) => q.id));
    for (const bloco of caderno.blocos || []) {
      const idsBloco = bloco.questoesIds || [];
      const ausentes = idsBloco.filter((id) => !idsQuestoes.has(id));
      const foraDoBloco = caderno.questoes
        .filter((q) => q.blocoId === bloco.id && !idsBloco.includes(q.id))
        .map((q) => q.id);

      assert.deepEqual(ausentes, [], `${caderno.id}/${bloco.id} referencia questões inexistentes`);
      assert.deepEqual(foraDoBloco, [], `${caderno.id}/${bloco.id} deixa questões fora da pontuação`);
    }
  }
});
