import assert from 'node:assert/strict';
import test from 'node:test';
import { CADERNOS_COMPLETOS_DATA } from '../data/cadernosLongosData';
import { CONCURSOS_DATA } from '../data/concursos';
import { CASOS_DISCURSIVOS_MILITARES } from '../data/discursivasMilitares';
import { DIPLOMAS_LEI_SECA_MILITARES } from '../data/leiSecaMilitares';
import { QUESTOES_DATA, QUESTOES_REPETIDAS } from '../data/questoes';
import { criarFiltroPerfilProva, montarSimuladoAdaptativo } from './adaptiveSimulado';
import { BANCO_PROVAS } from './bancoProvasTeste';
import { calcularRaioXPosSimulado } from './simuladoQuestoesIntelligence';
import { avaliarSimulado, calcularCorteProporcional, calcularResultadoSimulado } from './scoring';

const pcma = CADERNOS_COMPLETOS_DATA.find(c => c.concursoId === 'pcma-investigador')!;
const pf = CONCURSOS_DATA.find(c => c.id === 'pf-agente')!;

test('CFO-PMMA: a conclusão do Texto I sustenta o gabarito de interpretação', () => {
  const caderno = CADERNOS_COMPLETOS_DATA.find(c => c.concursoId === 'cfo-pmma')!;
  const item = caderno.questoes.find(q => q.id === 'cad-cfo-q1')!;
  const texto = caderno.textosBase.find(t => t.id === item.textoBaseId)!;
  const resposta = item.alternativas!.find(a => a.letra === item.gabaritoOficial)!;
  for (const termo of ['exemplo', 'legalidade', 'devido processo legal', 'compreensão']) {
    assert.ok(resposta.texto.includes(termo));
    assert.ok(texto.paragrafos.at(-1)!.includes(termo));
  }
});

test('questões reescritas não herdam as tentativas das versões anteriores', () => {
  const ids = new Set(QUESTOES_DATA.map(q => q.id));
  for (const caderno of CADERNOS_COMPLETOS_DATA) {
    for (const q of caderno.questoes) {
      ids.add(q.id);
      if (q.id.endsWith('-v2')) assert.ok(caderno.blocos.some(b => b.questoesIds.includes(q.id)));
    }
  }
  for (const anterior of ['mil-dm-02', 'mil-dm-04', 'nac-pm-14751-01', 'cad-cfo-q4', 'cad-pmto-q6', 'cad-pmpi-q5', 'cad-pmce-q5']) {
    assert.ok(!ids.has(anterior), anterior);
    assert.ok(ids.has(`${anterior}-v2`), anterior);
  }
  const geradas = QUESTOES_DATA.filter(q => q.topicoId === 'menagem-prisoes-cppm');
  assert.ok(geradas.length > 0 && geradas.every(q => q.id.endsWith('-v2')));
});

test('ADI 6.595: questão, lei seca e espelhos distinguem a lei histórica do julgamento', () => {
  const item = QUESTOES_DATA.find(q => q.id === 'mil-dm-02-v2')!;
  assert.match(item.enunciado, /improcedente/);
  assert.equal(item.gabaritoOficial, 'E');
  const artigo = DIPLOMAS_LEI_SECA_MILITARES.flatMap(d => d.artigos).find(a => a.id === 'l13967-art18-dl667')!;
  for (const texto of [
    item.explicacao, artigo.texto,
    ...['cfo-pmma', 'pmce-soldado'].map(id => CASOS_DISCURSIVOS_MILITARES.find(c => c.concursoId === id)!.padraoRespostaOficial),
  ]) {
    assert.match(texto, /ADI 6\.595/);
    assert.match(texto, /inconstitucional/);
    assert.doesNotMatch(texto, /improcedente|confirmada pelo STF|declarada constitucional/i);
  }
  for (const trecho of [...artigo.lacunas, ...artigo.grifos.map(g => g.trecho)]) {
    assert.ok(artigo.texto.includes(trecho), trecho);
  }
});

test('PMCE: o prazo de prescrição do art. 74 varia conforme a sanção', () => {
  const advertencia = QUESTOES_DATA.find(q => q.id === 'mil-dm-04-v2')!;
  const permanencia = CADERNOS_COMPLETOS_DATA.flatMap(c => c.questoes).find(q => q.id === 'cad-pmce-q5-v2')!;
  for (const [item, sancao, prazo] of [
    [advertencia, /advertência/, /2 anos/],
    [permanencia, /permanência/, /3 anos/],
  ] as const) {
    assert.match(item.enunciado, sancao);
    assert.match(item.alternativas!.find(a => a.letra === item.gabaritoOficial)!.texto, prazo);
    assert.match(item.explicacao, /74, § 1º/);
  }
});

test('PMGO: compartilha crimes do CPM sem incluir a hierarquia da PMMA', () => {
  const go = QUESTOES_DATA.filter(q => q.concursoAlvo.includes('pmgo-soldado'));
  assert.ok(go.some(q => q.id.startsWith('eng-mil-') && q.id.includes('desercao')));
  assert.ok(!go.some(q => q.id.endsWith('hierarquia-pmma')));
  assert.ok(QUESTOES_DATA.some(q => q.id.endsWith('hierarquia-pmma') && q.concursoAlvo.includes('pmma-soldado')));
});

test('as carreiras de CE e PI recebem apenas a geohistória do próprio estado', () => {
  for (const [uf, topico] of [['ce', 'historia-geo-ceara'], ['pi', 'historia-geo-piaui']]) {
    const locais = QUESTOES_DATA.filter(q => q.topicoId === topico);
    assert.ok(locais.length >= 6, `${topico}: ${locais.length}`);
    for (const q of locais) {
      assert.ok(q.concursoAlvo.length > 0 && q.concursoAlvo.every(id => new RegExp(`^(cfo-)?(pm|cbm)${uf}(-soldado)?$`).test(id)), `${q.id}: ${q.concursoAlvo}`);
    }
  }
});

test('PMTO: a matriz preserva o alcance das leis estaduais e questões regionais', () => {
  const concurso = CONCURSOS_DATA.find(c => c.id === 'pmto-soldado')!;
  const elegiveis = QUESTOES_DATA.filter(q => q.concursoAlvo.includes(concurso.id));
  assert.ok(elegiveis.some(q => q.id === 'mil-dm-05'));
  assert.ok(elegiveis.some(q => q.id === 'mil-dm-01'));
  assert.ok(!elegiveis.some(q => /PMMA|MA\/TO\/PI\/CE/.test(q.disciplinaNome)));
  assert.ok(!elegiveis.some(q => ['mil-dm-03', 'mil-dm-04-v2', 'mil-dm-06'].includes(q.id)));
  assert.ok(!elegiveis.some(q => /PMMA|PMCE|Estatuto Militar do Maranhão|Estatuto da PMPI/.test(q.topicoNome)));
  assert.ok(!elegiveis.some(q => ['nac-reg-nordeste-01', 'nac-reg-sudeste-01'].includes(q.id)));
  for (const multibancas of [false, true]) {
    const treino = montarSimuladoAdaptativo({
      concurso, questoes: QUESTOES_DATA, tentativas: [], totalDesejado: 30, multibancas,
    });
    assert.ok(!treino.questoes.some(q => ['mil-dm-03', 'mil-dm-04-v2', 'mil-dm-06'].includes(q.id)));
  }
});

test('PP-RS não usa inquérito militar como matéria do edital nem mistura bancas por padrão', () => {
  const concurso = CONCURSOS_DATA.find(c => c.id === 'pp-rs')!;
  const params = { concurso, questoes: QUESTOES_DATA, tentativas: [], totalDesejado: 30 };
  const treino = montarSimuladoAdaptativo({ ...params, multibancas: true });
  assert.ok(treino.questoes.every(q => q.disciplinaId !== 'dir-processual-penal'));
  const estrito = montarSimuladoAdaptativo(params);
  assert.ok(estrito.questoes.every(q => criarFiltroPerfilProva(concurso)(q) && q.disciplinaId !== 'dir-processual-penal'));
});

test('treino multibancas oferece 30 itens distintos por edital sem alterar o formato ou concurso', () => {
  for (const concurso of CONCURSOS_DATA) {
    const treino = montarSimuladoAdaptativo({
      concurso, questoes: QUESTOES_DATA, tentativas: [], totalDesejado: 30, multibancas: true,
    });
    assert.equal(new Set(treino.questoes.map(q => q.id)).size, 30, concurso.id);
    assert.equal(treino.distribuicao.reduce((n, d) => n + d.cotaQuestoes, 0), 30, concurso.id);
    for (const q of treino.questoes) {
      assert.ok(criarFiltroPerfilProva({ ...concurso, banca: q.banca })(q), `${concurso.id}: ${q.id}`);
      const letras = q.formato === 'CERTO_ERRADO' ? 2 : concurso.formatoProva.endsWith('E)') ? 5 : 4;
      assert.equal(q.alternativas?.length ?? 2, letras, `${concurso.id}: ${q.id}`);
    }
  }
});

test('PM-PI: aceita as disciplinas vinculadas no edital mesmo com nomes diferentes', () => {
  const concurso = CONCURSOS_DATA.find(c => c.id === 'pmpi-soldado')!;
  const questoes = QUESTOES_DATA.filter(criarFiltroPerfilProva(concurso, true, true)).filter(q =>
    ['estatuto-militares-pi', 'historia-geo-piaui'].includes(q.topicoId));
  assert.ok(questoes.length >= 4);
  const resultado = montarSimuladoAdaptativo({ concurso, questoes, tentativas: [], totalDesejado: questoes.length, multibancas: true });
  assert.deepEqual(new Set(resultado.questoes.map(q => q.id)), new Set(questoes.map(q => q.id)));
});

test('PF: vínculos compartilhados alimentam as cotas específicas e não inflam Português', () => {
  const resultado = montarSimuladoAdaptativo({
    concurso: pf, tentativas: [], questoes: QUESTOES_DATA, totalDesejado: 30,
  });
  for (const id of ['pf-direito-publico-bloco1', 'pf-rlm-bloco1', 'portugues']) {
    assert.ok(resultado.distribuicao.some(d => d.disciplinaId === id && d.cotaQuestoes > 0), id);
  }
  assert.ok(resultado.questoes.some(q => ['constitucional', 'dir-administrativo'].includes(q.disciplinaId)));
  assert.equal(new Set(resultado.questoes.map(q => q.id)).size, 30);
});

test('o adaptativo da PF restringe banca, formato, concurso e disciplina, inclusive na reposição', () => {
  const q = {
    ...pcma.questoes[0],
    id: 'ce',
    banca: 'CESPE',
    concursoAlvo: [pf.id],
    disciplinaId: pf.disciplinas[0].id,
    disciplinaNome: pf.disciplinas[0].nome,
    formato: 'CERTO_ERRADO' as const,
    alternativas: ['C', 'E'].map(letra => ({ letra, texto: letra })),
    gabaritoOficial: 'E',
  };
  const resultado = montarSimuladoAdaptativo({
    concurso: pf,
    tentativas: [],
    totalDesejado: 3,
    questoes: [
      q, q,
      { ...q, id: 'outro', concursoAlvo: [pcma.concursoId] },
      { ...q, id: 'formato', formato: 'MULTIPLA_ESCOLHA' },
      { ...q, id: 'banca', banca: 'FGV' },
      { ...q, id: 'fora', disciplinaId: 'fora', disciplinaNome: 'Outro edital' },
      { ...q, id: 'anulada', foiAnulada: true },
    ],
  });
  assert.deepEqual(resultado.questoes, [q]);
  assert.match(resultado.aviso!, /1 de 3/);
  assert.equal(resultado.distribuicao.reduce((n, d) => n + d.cotaQuestoes, 0), 1);
  assert.equal(resultado.fatorPenalidadeSugerido, 1);
});

test('o adaptativo não volta ao banco geral quando o perfil não tem itens', () => {
  const resultado = montarSimuladoAdaptativo({
    concurso: pf,
    questoes: pcma.questoes,
    tentativas: [],
    totalDesejado: 30,
  });
  assert.deepEqual(resultado.questoes, []);
  assert.match(resultado.aviso!, /0 de 30/);
  assert.ok(resultado.distribuicao.every(d => d.cotaQuestoes === 0));
});

test('o perfil diferencia A–E de A–D mesmo sob a mesma banca e sem penalidade', () => {
  const pcto = CONCURSOS_DATA.find(c => c.id === 'pcto-investigador')!;
  const item = {
    ...pcma.questoes[0],
    concursoAlvo: [pcto.id],
    banca: pcto.banca,
    formato: 'MULTIPLA_ESCOLHA' as const,
    alternativas: [...'ABCDE'].map(letra => ({ letra, texto: letra })),
    gabaritoOficial: 'A',
  };
  const quatro = { ...item, alternativas: item.alternativas.slice(0, 4) };
  const aceitaQuatro = criarFiltroPerfilProva({ ...pcto, formatoProva: 'Múltipla Escolha (A, B, C, D)' });
  assert.ok(criarFiltroPerfilProva(pcto)(item));
  assert.ok(!criarFiltroPerfilProva(pcto)(quatro));
  assert.ok(!aceitaQuatro({ ...item, tipo: 'REAL' }), 'questão oficial não perde alternativa');
  assert.ok(aceitaQuatro({ ...item, tipo: 'INEDITA' }), 'autoral entra sem a quinta alternativa');
  assert.ok(!aceitaQuatro({ ...item, tipo: 'INEDITA', gabaritoOficial: 'E' }));
  assert.ok(aceitaQuatro(quatro));
  assert.ok(!aceitaQuatro({ ...quatro, gabaritoOficial: 'E' }));
});

test('a escala do simulado usa a pontuação máxima do edital e arredonda para cima', () => {
  const prf = CONCURSOS_DATA.find(c => c.id === 'prf-policial')!;
  const transito = CONCURSOS_DATA.find(c => c.id === 'transito-nacional')!;
  assert.equal(calcularCorteProporcional(30, pf.regrasPontuacao), 12);
  assert.equal(calcularCorteProporcional(30, prf.regrasPontuacao), 13);
  assert.equal(calcularCorteProporcional(30, transito.regrasPontuacao), 18);
});

test('PCMA exige o mínimo do primeiro bloco mesmo com 17 acertos no segundo', () => {
  const primeiro = pcma.blocos[0];
  const respostas = Object.fromEntries(pcma.questoes
    .filter(q => !primeiro.questoesIds.includes(q.id))
    .map(q => [q.id, q.gabaritoOficial]));
  const regras = {
    temPenalizacaoErro: pcma.fatorPenalidade > 0,
    fatorPenalizacao: pcma.fatorPenalidade,
    notaMinimaAprovacao: Math.ceil(pcma.notaCortePercentual * pcma.questoes.length / 100),
    pontuacaoMaxima: pcma.questoes.length,
    blocos: pcma.blocos,
  };
  const { resultado, entradas } = avaliarSimulado(pcma.questoes, respostas, {}, regras);
  assert.equal(resultado.pontosLiquidos, 17);
  assert.equal(resultado.totalEmBranco, 5);
  assert.equal(entradas.length, 17);
  assert.equal(resultado.blocos[0].atingiuMinimo, false);
  assert.equal(resultado.aprovado, false);
  assert.ok(resultado.mensagemCriterio.includes(primeiro.nome));

  for (const q of pcma.questoes.filter(q => primeiro.questoesIds.includes(q.id)).slice(0, 2)) {
    respostas[q.id] = q.gabaritoOficial;
  }
  assert.equal(avaliarSimulado(pcma.questoes, respostas, {}, regras).resultado.aprovado, true);
});

test('o lote mantém as dez respostas e tempos reais, sem registrar brancos ou anuladas', () => {
  const questoes = pcma.questoes.slice(0, 12);
  questoes[10] = { ...questoes[10], foiAnulada: true };
  const respostas = Object.fromEntries(questoes.slice(0, 11).map(q => [q.id, q.gabaritoOficial]));
  respostas[questoes[11].id] = '  ';
  const tempos = Object.fromEntries(questoes.map((q, i) => [q.id, i + 3]));
  const { entradas } = avaliarSimulado(questoes, respostas, tempos, pf.regrasPontuacao);
  assert.equal(entradas.length, 10);
  entradas.forEach((entrada, i) => {
    assert.equal(entrada.questao, questoes[i]);
    assert.equal(entrada.respostaUsuario, questoes[i].gabaritoOficial);
    assert.equal(entrada.tempoSegundos, i + 3);
    assert.equal(entrada.confianca, 'MEDIA');
  });
  assert.deepEqual(avaliarSimulado(questoes, {}, {}, pf.regrasPontuacao).entradas, []);
});

test('o Raio-X usa somente as respondidas na taxa de acerto e ignora anulações', () => {
  const q = pcma.questoes[0];
  const itens = [q, { ...q, id: 'erro' }, { ...q, id: 'branco' }, { ...q, id: 'nula', foiAnulada: true }];
  const respostas = { [q.id]: q.gabaritoOficial, erro: 'X', nula: 'X' };
  const raio = calcularRaioXPosSimulado(itens, respostas, {});
  assert.equal(raio.disciplinasCriticas[0].taxaAcerto, 50);
  assert.equal(raio.disciplinasCriticas[0].erros, 1);
  assert.equal(raio.disciplinasCriticas[0].emBranco, 1);
  const { entradas } = avaliarSimulado(itens, respostas, {}, pf.regrasPontuacao);
  assert.deepEqual(entradas.map(e => e.respostaUsuario), [q.gabaritoOficial, 'X']);
});

test('a PF penaliza erros em C/E, preserva brancos e atribui o ponto de anulação', () => {
  const resultado = calcularResultadoSimulado([
    { questaoId: '1', respostaUsuario: 'C', gabaritoOficial: 'C' },
    { questaoId: '2', respostaUsuario: 'C', gabaritoOficial: 'E' },
    { questaoId: '3', respostaUsuario: '', gabaritoOficial: 'C' },
    { questaoId: '4', respostaUsuario: 'E', gabaritoOficial: 'C', foiAnulada: true },
  ], pf.regrasPontuacao);
  assert.equal(resultado.pontosLiquidos, 1);
  assert.equal(resultado.totalEmBranco, 1);
  assert.equal(resultado.totalErros, 1);
  assert.equal(resultado.totalAnuladas, 1);
});

test('o Raio-X não sugere recuperação nem elogia uma entrega em branco', () => {
  const raio = calcularRaioXPosSimulado(pcma.questoes, {}, {});
  assert.deepEqual(raio.disciplinasCriticas, []);
  assert.match(raio.veredito, /branco/i);
  assert.equal(raio.tempoMedioErrosSeg, null);
});

test('simulado do edital traz provas oficiais antes do treino e varia os tópicos em todas as carreiras', () => {
  const questoes = [...BANCO_PROVAS.questoes, ...QUESTOES_DATA];
  let oficiais = 0;
  let evitaveis = 0;
  for (const concurso of CONCURSOS_DATA) {
    const simulado = montarSimuladoAdaptativo({ concurso, questoes, tentativas: [], totalDesejado: 40, multibancas: true });
    assert.equal(simulado.aviso, null, concurso.id);
    // Vários cargos têm tópicos sem prova anterior. A regra vale onde existe questão oficial do tópico.
    const cabeNaProva = criarFiltroPerfilProva(concurso, true, true);
    const comOficial = new Set(questoes.filter(q => q.tipo === 'REAL' && cabeNaProva(q)).map(q => q.topicoId));
    oficiais += simulado.questoes.filter(q => q.tipo === 'REAL').length;
    evitaveis += simulado.questoes.filter(q => q.tipo !== 'REAL' && comOficial.has(q.topicoId)).length;
    assert.ok(new Set(simulado.questoes.map(q => q.topicoId)).size >= 15, `${concurso.id}: tópicos repetidos`);
    const gabaritos = Object.values(Object.groupBy(simulado.questoes, q => q.gabaritoOficial)).map(g => g!.length);
    assert.ok(Math.max(...gabaritos) <= 40 * (gabaritos.length === 2 ? 0.75 : 0.5), `${concurso.id}: gabarito viciado`);
  }
  assert.ok(evitaveis / oficiais <= 0.05, `${evitaveis} de treino em tópico que tem prova oficial, para ${oficiais} oficiais`);
});

test('simulado do edital segue a ordem das disciplinas e mantém juntas as questões do mesmo texto', () => {
  const questoes = [...BANCO_PROVAS.questoes, ...QUESTOES_DATA];
  const simulado = montarSimuladoAdaptativo({ concurso: pf, questoes, tentativas: [], totalDesejado: 120, multibancas: true });
  const portugues = simulado.questoes.map(q => q.disciplinaId === 'portugues');
  assert.equal(portugues.lastIndexOf(true) - portugues.indexOf(true) + 1, portugues.filter(Boolean).length);
  // Um texto só reaparece se for usado por outra matéria.
  const chaves = simulado.questoes.map(q => q.textoBase && `${q.disciplinaId}|${q.textoBase}`)
    .filter((t, i, lista) => t && t !== lista[i - 1]);
  assert.equal(new Set(chaves).size, chaves.length);
});

test('itens dos cadernos fixos antigos apontam para a questão nacional que os originou', () => {
  const ids = new Set(QUESTOES_DATA.map(q => q.id));
  const antigos = [...QUESTOES_REPETIDAS].filter(([id]) => id.startsWith('caderno-completo-'));
  assert.ok(antigos.length > 882);
  for (const [antigo, atual] of antigos) assert.ok(ids.has(atual), `${antigo} → ${atual}`);
  assert.equal(QUESTOES_REPETIDAS.get('caderno-completo-prf-policial-q1'), 'nac-prf-ctb-01');
  assert.equal(QUESTOES_REPETIDAS.get('caderno-completo-pmac-soldado-q1-v2'), 'nac-pm-14751-01-v2');
});
