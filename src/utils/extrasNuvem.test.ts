import test from 'node:test';
import assert from 'node:assert/strict';
import {
  aplicarExtras, carimbar, extrairExtras, FONTES_VAZIAS, montarExtras, planejarRecebimento,
  type Carimbos, type ExtrasRemotos, type FontesExtras,
} from './extrasNuvem';
import { juntar, lerLinhas, planejarEnvio, repartir, type Estudo, type Linha, type ParteRemota } from './nuvemEstudo';
import { sanitizarQuestoesRecortadasImportadas } from './urlSecurity';

const SEM_EXTRAS: Omit<Estudo, 'extras'> = { tentativas: [], itensRevisao: [], notas: {}, flashcards: {}, historicoXP: [], medalhas: {} };
const hora = (n: number) => new Date(Date.UTC(2026, 11, 20) + n * 60_000).toISOString();

const [recorte] = sanitizarQuestoesRecortadasImportadas([{
  id: 'rec-1', tipo: 'ADAPTADA', concursoAlvo: ['gmi-imperatriz'], formato: 'MULTIPLA_ESCOLHA', enunciado: 'Pergunta?',
  alternativas: [{ letra: 'A', texto: 'Sim' }, { letra: 'B', texto: 'Não' }], gabaritoOficial: 'A', banca: 'FCC', ano: 2024,
}]);

const cheias = (): FontesExtras => ({
  progressoLeiSeca: { artigosLidos: ['fora'], artigosFavoritos: ['cf-5'], notasArtigos: { 'cf-37': 'LIMPE' }, acertosLacunasTotal: 7 },
  historicoDiscursivas: [{
    id: 'disc-1', casoId: 'c1', casoTitulo: 'Caso', concursoId: 'gmi-imperatriz', dataIso: hora(0), texto: 'Minha "resposta"\ncom linhas',
    notaOffline: 10, notaFinal: 12, pesoMaximo: 20, contagemLinhas: 12, avaliacaoOffline: { ok: 1 } as never,
  }],
  estadoCronograma: {
    config: { ...FONTES_VAZIAS.estadoCronograma.config, horasPorDia: 5 },
    blocosConcluidosPorData: { '2026-12-20': ['b1', 'b2'] }, estudadosHoje: { data: '2026-12-20', ids: ['aula:x'] },
  },
  estadoTAF: { sexo: 'FEMININO', registros: [{ id: 'taf-1', concursoId: 'gmi-imperatriz', exercicioId: 'corrida', valor: 2400, dataIso: '2026-12-20' }] },
  editalVerticalizado: { 'gmi::crase': { teoria: true, leiSeca: false, questoes: false, revisao1: false, revisao2: false, nota: 'rever' } },
  questoesRecortadas: [recorte],
  areas: {
    notas: { grifosSecoes: { 'crase::0': 'verde' }, notasTopicos: { crase: 'à + a' } },
    rascunhos: { 'caso-1': 'Começo da resposta' }, carreiras: ['gmi-imperatriz'],
    aula: { 'gmi-imperatriz': { moduloId: 'm', aulaId: 'a' } },
  },
});

/** Aparelho com a mesma sequência do AppContext: carimba, recebe, aplica e envia. */
function aparelho(inicio: FontesExtras = FONTES_VAZIAS) {
  let fontes = inicio;
  let carimbos: Carimbos | null = null;
  const anotar = (agora: string, momento?: 'abertura') => {
    const valores = extrairExtras(fontes);
    carimbos = carimbar(carimbos ?? {}, valores, agora, carimbos ? momento : 'primeiraVez');
    return { valores, carimbos };
  };
  return {
    get fontes() { return fontes; },
    mudar(agora: string, f: (atual: FontesExtras) => FontesExtras) {
      anotar(agora);
      fontes = f(fontes);
      anotar(agora);
    },
    reabrir(agora: string, f: (atual: FontesExtras) => FontesExtras) {
      fontes = f(fontes);
      anotar(agora, 'abertura');
    },
    receber(remotos: ExtrasRemotos, agora: string) {
      const local = anotar(agora);
      const plano = planejarRecebimento(local.carimbos, local.valores, remotos, agora);
      carimbos = plano.carimbos;
      fontes = aplicarExtras(fontes, plano.mudancas);
    },
    enviar(agora: string) {
      const { valores, carimbos: horas } = anotar(agora);
      return montarExtras(horas, valores);
    },
  };
}
type Aparelho = ReturnType<typeof aparelho>;

function nuvem() {
  const partes = new Map<string, ParteRemota>();
  const baixar = () => juntar([...partes].map(([id, p]): [string, Linha[]] => [id, p.linhas])).extras;
  return {
    partes,
    baixar,
    sincronizar(a: Aparelho, agora: string) {
      a.receber(baixar(), agora);
      const envio = planejarEnvio(partes, repartir({ ...SEM_EXTRAS, extras: a.enviar(agora) }), '');
      for (const [id, linhas] of envio) partes.set(id, { geracao: '', linhas: lerLinhas(JSON.stringify(linhas)) });
      return envio.size;
    },
  };
}
const comoTexto = (f: FontesExtras) => JSON.parse(JSON.stringify(extrairExtras(f)));

test('aparelho novo recebe tudo e nada precisa ser gravado de novo', () => {
  const banco = nuvem();
  const a = aparelho(cheias());
  const b = aparelho();
  assert.ok(banco.sincronizar(a, hora(1)) > 0);
  assert.equal(banco.sincronizar(b, hora(2)), 0);
  assert.deepEqual(comoTexto(b.fontes), comoTexto(cheias()));
  assert.equal(b.fontes.historicoDiscursivas[0].texto, 'Minha "resposta"\ncom linhas');
  assert.deepEqual(b.fontes.progressoLeiSeca.artigosLidos, [], 'artigos lidos vão pelo resumo');
  assert.equal(banco.sincronizar(a, hora(3)), 0);
});

test('os documentos usam só identificadores que as regras publicadas aceitam', () => {
  const banco = nuvem();
  banco.sincronizar(aparelho(cheias()), hora(1));
  for (const id of banco.partes.keys()) assert.match(id, /^f-(1[0-9]|2[0-5])$/);
  // O app antigo, ainda aberto em outro aparelho, leria estas linhas como flashcards e as descartaria.
  assert.deepEqual(juntar([['f-1', [['l:cf-5', hora(0), '"nota"']]]]).flashcards, {});
});

test('apagar em um aparelho apaga no outro, e a edição mais nova vence', () => {
  const banco = nuvem();
  const a = aparelho(cheias());
  const b = aparelho();
  banco.sincronizar(a, hora(1));
  banco.sincronizar(b, hora(2));
  a.mudar(hora(3), (f) => ({
    ...f, questoesRecortadas: [], progressoLeiSeca: { ...f.progressoLeiSeca, notasArtigos: { 'cf-37': 'versão do A' }, artigosFavoritos: [] },
  }));
  b.mudar(hora(4), (f) => ({ ...f, progressoLeiSeca: { ...f.progressoLeiSeca, notasArtigos: { 'cf-37': 'versão do B' } } }));
  banco.sincronizar(b, hora(5));
  banco.sincronizar(a, hora(6));
  banco.sincronizar(b, hora(7));
  assert.deepEqual(comoTexto(a.fontes), comoTexto(b.fontes));
  assert.equal(b.fontes.progressoLeiSeca.notasArtigos['cf-37'], 'versão do B');
  assert.deepEqual(b.fontes.questoesRecortadas, []);
  assert.deepEqual(b.fontes.progressoLeiSeca.artigosFavoritos, []);
});

test('dados de antes da nuvem em dois aparelhos se somam sem perder texto', () => {
  const banco = nuvem();
  const com = (nota: string, blocos: string[], teoria: boolean): FontesExtras => ({
    ...FONTES_VAZIAS,
    progressoLeiSeca: { ...FONTES_VAZIAS.progressoLeiSeca, notasArtigos: { 'cf-5': nota } },
    estadoCronograma: { ...FONTES_VAZIAS.estadoCronograma, blocosConcluidosPorData: { '2026-12-01': blocos } },
    editalVerticalizado: { t: { teoria, leiSeca: !teoria, questoes: false, revisao1: false, revisao2: false } },
  });
  const a = aparelho(com('do celular', ['x'], true));
  const b = aparelho(com('do notebook', ['y'], false));
  banco.sincronizar(a, hora(1));
  banco.sincronizar(b, hora(2));
  banco.sincronizar(a, hora(3));
  assert.equal(banco.sincronizar(b, hora(4)), 0);
  for (const { fontes } of [a, b]) {
    assert.match(fontes.progressoLeiSeca.notasArtigos['cf-5'], /do celular[\s\S]*do notebook/);
    assert.deepEqual([...fontes.estadoCronograma.blocosConcluidosPorData['2026-12-01']].sort(), ['x', 'y']);
    assert.ok(fontes.editalVerticalizado.t.teoria && fontes.editalVerticalizado.t.leiSeca);
  }
});

test('dado que sumiu do navegador com o app fechado volta da nuvem em vez de ser apagado', () => {
  const banco = nuvem();
  const a = aparelho(cheias());
  banco.sincronizar(a, hora(1));
  a.reabrir(hora(5), (f) => ({ ...f, questoesRecortadas: [] }));
  banco.sincronizar(a, hora(6));
  assert.equal(a.fontes.questoesRecortadas.length, 1);
});

test('relógio atrasado não faz a edição nova perder para a antiga', () => {
  const banco = nuvem();
  const a = aparelho(cheias());
  const b = aparelho();
  a.mudar(hora(100), (f) => ({ ...f, areas: { ...f.areas, rascunhos: { 'caso-1': 'texto longo' } } }));
  banco.sincronizar(a, hora(101));
  banco.sincronizar(b, hora(1));
  b.mudar(hora(2), (f) => ({ ...f, areas: { ...f.areas, rascunhos: { 'caso-1': 'texto revisado' } } }));
  banco.sincronizar(b, hora(3));
  banco.sincronizar(a, hora(102));
  assert.equal(a.fontes.areas.rascunhos['caso-1'], 'texto revisado');
});

test('conteúdo inválido na nuvem é ignorado e não apaga o que está no aparelho', () => {
  const a = aparelho(cheias());
  const antes = comoTexto(a.fontes);
  a.receber({
    'e:gmi::crase': { em: hora(9), valor: '{{' }, 'd:disc-1': { em: hora(9), valor: '{"id":"outro"}' }, 'q:rec-1': { em: hora(9), valor: '3' },
    'l:__proto__': { em: hora(9), valor: '"x"' }, 'z:nada': { em: hora(9), valor: '1' }, 'y:carreira-que-nao-existe': { em: hora(9), valor: '1' },
    'u:gmi-imperatriz': { em: hora(9), valor: '{"moduloId":1}' }, 'g:crase::0': { em: hora(9), valor: '"roxo"' }, 'b:ontem': { em: hora(9), valor: '["x"]' },
  }, hora(10));
  assert.deepEqual(comoTexto(a.fontes), antes);
  assert.equal(Object.getPrototypeOf(a.fontes.progressoLeiSeca.notasArtigos), Object.prototype);
});

test('mudanças ao acaso em três aparelhos terminam iguais em todos', () => {
  let semente = 7;
  const sorteio = (n: number) => { semente = (semente * 48271) % 2147483647; return semente % n; };
  for (let rodada = 0; rodada < 60; rodada++) {
    const banco = nuvem();
    const todos = [aparelho(cheias()), aparelho(), aparelho(cheias())];
    let t = 0;
    for (let passo = 0; passo < 30; passo++) {
      const a = todos[sorteio(3)];
      const id = `k${sorteio(4)}`;
      const texto = `v${passo}`;
      t += sorteio(3);
      if (sorteio(3) === 0) banco.sincronizar(a, hora(t));
      else a.mudar(hora(t), (f) => aplicarExtras(f, {
        [`l:${id}`]: sorteio(3) ? JSON.stringify(texto) : null,
        [`w:${id}`]: sorteio(3) ? JSON.stringify(texto) : null,
        [`v:${id}`]: sorteio(2) ? '1' : null,
      }));
    }
    for (let i = 0; i < 3; i++) for (const a of todos) banco.sincronizar(a, hora(t + 10 + i));
    for (const a of todos) {
      assert.equal(banco.sincronizar(a, hora(t + 20)), 0);
      assert.deepEqual(comoTexto(a.fontes), comoTexto(todos[0].fontes), `rodada ${rodada}`);
    }
  }
});
