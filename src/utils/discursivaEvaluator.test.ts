import { strict as assert } from 'node:assert';
import { test } from 'node:test';
import { CASOS_DISCURSIVOS } from '../data/discursivas';
import { CONCURSOS_DATA } from '../data/concursos';
import type { RegistroDiscursivaSalva } from '../types/autonomy';
import { gerarEsqueletoDiscursivaGuiado } from './didaticaDiscursivaEngine';
import {
  avaliarDiscursivaOffline,
  correcaoAtual,
  notaDaCorrecao,
  recompensaDiscursiva,
  restaurarCorrecao,
} from './discursivaEvaluator';

const resposta = [
  'A denúncia anônima isolada não autoriza a entrada policial em domicílio sem mandado. O Tema 280 do STF exige fundadas razões anteriores à diligência.',
  'Além disso, a falta de lacre impede verificar a integridade do material e fragiliza a cadeia de custódia.',
  'Portanto, a autoridade deve documentar o ocorrido, comunicar o flagrante ao juiz e garantir a defesa do preso.',
].join('\n');

test('todos os casos: roteiro, comando e rubrica copiados não rendem pontos nem conclusão', () => {
  assert.equal(new Set(CASOS_DISCURSIVOS.map(c => c.id)).size, CASOS_DISCURSIVOS.length);
  // Nenhum caso pode repetir o texto de outro com a sigla trocada.
  const semSiglas = (t: string) => t.replace(/\b[A-Z]{2,}(?:[-/][A-Z]{2})?\b/g, '').replace(/\s+/g, ' ').slice(0, 200);
  assert.equal(new Set(CASOS_DISCURSIVOS.map(c => semSiglas(c.padraoRespostaOficial))).size, CASOS_DISCURSIVOS.length);
  for (const caso of CASOS_DISCURSIVOS) {
    assert.ok(CONCURSOS_DATA.some(c => c.id === caso.concursoId), caso.id);
    const guia = gerarEsqueletoDiscursivaGuiado(caso);
    const roteiro = guia.rascunhoBase;
    const criterios = caso.criteriosAvaliacao;
    for (const texto of [
      '  \n ',
      roteiro,
      guia.conectivos.flatMap(g => g.conectivos).join('\n'),
      roteiro.toUpperCase().replace(/\s+/g, ' ') + ' Assim concluo.',
      criterios.map(c => c.criterio).join('\n'),
      criterios.map(c => c.descricao).join('\n'),
      criterios.map(c => c.criterio + ' ' + c.descricao).join('\n'),
      caso.contextoCasoPratico + ' ' + caso.perguntaComando,
      'portanto '.repeat(200),
      [
        'Inicialmente, observamos as montanhas pela janela enquanto preparávamos o café da manhã e nos organizávamos para caminhar até a praia.',
        'Ademais, compramos pão, ovos e manteiga para a viagem, além de frutas frescas e dois litros de suco de laranja.',
        'Portanto, voltaremos ao hotel à tarde para descansar e depois sair para jantar no restaurante da esquina.',
      ].join('\n').repeat(4),
    ]) {
      const resultado = avaliarDiscursivaOffline(texto, caso);
      assert.equal(resultado.notaConteudoEstimada, 0, caso.id);
      assert.equal(resultado.aprovadoEstimado, false, caso.id);
      assert.ok(resultado.impedimento, caso.id);
      assert.ok(resultado.diagnosticoCriterios.every(d => d.status === 'AUSENTE'), caso.id);
    }
  }
});

test('edição, exclusão, troca de caso ou de rubrica e IA cancelada invalidam a correção', () => {
  const caso = CASOS_DISCURSIVOS[0];
  const offline = avaliarDiscursivaOffline(resposta, caso);
  const controle = new AbortController();
  assert.ok(correcaoAtual(caso, resposta, offline, controle.signal));
  assert.equal(correcaoAtual(caso, resposta, null), false);
  assert.equal(correcaoAtual(caso, '', offline), false);
  assert.equal(correcaoAtual(caso, resposta + ' Portanto,', offline), false);
  assert.equal(correcaoAtual(CASOS_DISCURSIVOS[1], resposta, offline), false);
  assert.equal(correcaoAtual({ ...caso, criteriosAvaliacao: [] }, resposta, offline), false);
  controle.abort();
  assert.equal(correcaoAtual(caso, resposta, offline, controle.signal), false);
});

test('histórico preserva nota manual e IA apenas na versão corrigida e recalcula registros antigos', () => {
  const caso = CASOS_DISCURSIVOS.find(c => c.id === 'discursiva-pcma-01')!;
  const avaliacaoOffline = avaliarDiscursivaOffline(resposta, caso);
  const avaliacaoIA = {
    parecerExaminador: 'Parecer de teste', notaFinalSugerida: 12, notaMacroestrutura: 10,
    notaMicroestrutura: 2, errosGramaticaisEstimados: 1, avaliadoEm: '2026-01-01',
    pontosFortes: [], lacunasConteudo: [], sugestoesReescrita: [],
  };
  assert.equal(notaDaCorrecao(avaliacaoOffline), avaliacaoOffline.notaLiquidaCebraspeEstimada);
  assert.equal(notaDaCorrecao(avaliacaoOffline, avaliacaoIA), 12);
  avaliacaoOffline.notasManuais = [4, 3, 0, 1];
  const registro: RegistroDiscursivaSalva = {
    id: 'teste', casoId: caso.id, casoTitulo: caso.titulo, concursoId: 'pcma-investigador',
    texto: resposta, avaliacaoOffline, avaliacaoIA, dataIso: '2026-01-01',
    notaOffline: avaliacaoOffline.notaLiquidaCebraspeEstimada, notaFinal: 8, pesoMaximo: 20, contagemLinhas: 7,
  };
  const salvo = restaurarCorrecao(caso, registro);
  assert.equal(salvo.ia, avaliacaoIA);
  assert.equal(notaDaCorrecao(salvo.offline, salvo.ia), 8);
  const { versao, ...legado } = avaliacaoOffline;
  for (const alterado of [
    { ...registro, texto: '' },
    { ...registro, texto: resposta + ' Conclusão.' },
    { ...registro, casoId: 'outro' },
    { ...registro, avaliacaoOffline: legado },
  ]) {
    const restaurado = restaurarCorrecao(caso, alterado);
    assert.equal(restaurado.ia, undefined);
    assert.equal(restaurado.offline.notasManuais, undefined);
  }
  const invalido = { ...registro, avaliacaoIA: { ...avaliacaoIA, notaFinalSugerida: NaN } };
  assert.equal(restaurarCorrecao(caso, invalido).ia, undefined);
});

test('XP concedido uma vez por caso, inclusive ao reabrir registros legados', () => {
  const caso = CASOS_DISCURSIVOS[0];
  const descricao = recompensaDiscursiva(caso, []);
  assert.ok(descricao);
  assert.equal(recompensaDiscursiva(caso, [{ descricao }]), null);
  assert.ok(recompensaDiscursiva(CASOS_DISCURSIVOS[1], [{ descricao }]));
  const antiga = `Discursiva Concluída: "${caso.titulo.slice(0, 35)}..." - Nota: 12/20`;
  assert.equal(recompensaDiscursiva(caso, [{ descricao: antiga }]), null);
});

test('extensão respeita o comando de 15 linhas e catálogo não conta como o conectivo logo', () => {
  const caso = CASOS_DISCURSIVOS.find(c => c.id === 'discursiva-pcto-01')!;
  const resultado = avaliarDiscursivaOffline(resposta + ' Catálogo de tecnologia.', caso);
  assert.equal(resultado.adequacaoExtensao, 'IDEAL');
  assert.ok(!resultado.conectivosEncontrados.includes('logo'));
  assert.equal(avaliarDiscursivaOffline(resposta.repeat(3), caso).adequacaoExtensao, 'ACIMA');
});

test('espelhos: indicar cobertura sem prometer aprovação nem liberar XP por cópia', () => {
  let comCobertura = 0;
  for (const caso of CASOS_DISCURSIVOS) {
    const resultado = avaliarDiscursivaOffline(caso.padraoRespostaOficial, caso);
    if (resultado.notaLiquidaCebraspeEstimada >= resultado.pesoTotalMaximo / 2) comCobertura++;
    assert.ok(resultado.impedimento?.includes('espelho'), caso.id);
    assert.doesNotMatch(resultado.resumoGeral, /aprovad|nota de corte/i);
    for (const d of resultado.diagnosticoCriterios) {
      assert.ok(d.notaSugerida >= 0 && d.notaSugerida <= d.pesoMaximo, caso.id);
      assert.ok(d.feedback.length > 0);
    }
  }
  assert.ok(comCobertura >= CASOS_DISCURSIVOS.length - 4, `Espelhos com pelo menos 50% de cobertura: ${comCobertura}`);
});

test('Polícia Penal 05: reconhecer frações, CLT e LEP em resposta própria', () => {
  const caso = CASOS_DISCURSIVOS.find(c => c.id === 'discursiva-pp-05')!;
  const texto = [
    'Pela LEP, o estudo durante 36 horas permite remir três dias. O acréscimo de 1/3 pela conclusão do ensino médio leva o total a quatro dias.',
    'O trabalho interno do condenado tem função social e fica fora da CLT, conforme o artigo 28 da LEP.',
    'Portanto, o piso é de 3/4 do salário mínimo, nos termos do artigo 29. O estabelecimento deve observar esse limite ao remunerar o preso.',
  ].join('\n');
  for (const resposta of [texto, caso.padraoRespostaOficial]) {
    const resultado = avaliarDiscursivaOffline(resposta, caso);
    assert.ok(resultado.notaLiquidaCebraspeEstimada >= 10, resultado.resumoGeral);
    assert.ok(resultado.diagnosticoCriterios[1].termosEncontrados.includes('clt'));
  }
  assert.equal(avaliarDiscursivaOffline(texto, caso).impedimento, null);
});
