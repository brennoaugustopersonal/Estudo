import assert from 'node:assert/strict';
import test from 'node:test';
import { CONFIG_CRONOGRAMA_PADRAO } from '../config/cronograma';
import { CONCURSOS_DATA } from '../data/concursos';
import { FLASHCARDS_BANCO } from '../data/flashcardsBanco';
import { calcularProximosPassosEdital } from './bancaEditalIntelligence';
import { BANCO_PROVAS } from './bancoProvasTeste';
import { gerarCronogramaSemanalAdaptativo } from './cronogramaEngine';
import { materiasDoEdital } from './editalLinks';
import { cartoesDoEdital } from './flashcards';
import { topicosDaAula } from './indiceTeoria';
import { separarLeisDoEdital } from './leiSecaAcervo';

const semana = (concurso: (typeof CONCURSOS_DATA)[number], horasPorDia: number) =>
  Object.values(gerarCronogramaSemanalAdaptativo({
    concurso, tentativas: [], todasQuestoes: [], itensRevisao: [],
    progressoLeiSeca: { artigosLidos: [], artigosFavoritos: [], notasArtigos: {}, acertosLacunasTotal: 0 },
    config: { ...CONFIG_CRONOGRAMA_PADRAO, horasPorDia },
  }).blocosPorDia);

test('interpretação e significado das palavras têm questões oficiais próprias', () => {
  const sentido = topicosDaAula('port-interpretacao-semantica-provas');
  const interpretacao = topicosDaAula('interpretacao-reescrita-coesao');
  assert.deepEqual(sentido.filter((t) => interpretacao.includes(t)), []);
  for (const topicos of [sentido, interpretacao]) {
    assert.ok(BANCO_PROVAS.questoes.filter((q) => topicos.includes(q.topicoId)).length >= 40, topicos[0]);
  }
});

test('assunto sem prova no acervo não vai para o fim da fila de estudo', () => {
  const gmi = CONCURSOS_DATA.find((c) => c.id === 'gmi-imperatriz')!;
  const disciplina = gmi.disciplinas.find((d) => d.topicos.length > 2)!;
  const [semProva, poucoCobrado, muitoCobrado] = disciplina.topicos;
  const passos = calcularProximosPassosEdital({ ...gmi, disciplinas: [disciplina] }, {}, {}, Infinity,
    { [poucoCobrado.id]: 1, [muitoCobrado.id]: 100 });
  const ordem = passos.map((p) => p.topicoId);
  assert.equal(ordem[0], muitoCobrado.id);
  assert.ok(ordem.indexOf(semProva.id) < ordem.indexOf(poucoCobrado.id));
});

test('o cronograma só reserva discursiva e lei para quem tem isso no edital', () => {
  for (const concurso of CONCURSOS_DATA) {
    const comLei = separarLeisDoEdital(concurso).doEdital.length > 0;
    for (const horas of [1, 3]) {
      const dias = semana(concurso, horas);
      const tipos = new Set(dias.flat().map((b) => b.tipo));
      assert.equal(tipos.has('LEI_SECA'), comLei, `${concurso.id}: lei em ${horas} h`);
      if (horas === 3) assert.equal(tipos.has('DISCURSIVA'), concurso.regrasPontuacao.temDiscursiva, `${concurso.id}: discursiva`);
      for (const blocos of dias.filter((d) => d.length)) {
        assert.equal(blocos.reduce((soma, b) => soma + b.duracaoMinutos, 0), horas * 60, concurso.id);
      }
    }
  }
});

test('teoria e flashcards usam as matérias com o nome do edital', () => {
  for (const concurso of CONCURSOS_DATA) {
    const materias = materiasDoEdital(concurso);
    const nomes = new Set(concurso.disciplinas.map((d) => d.nome));
    assert.ok(materias.length > 0 && materias.every((m) => nomes.has(m.nome) && m.aulas.length > 0), concurso.id);
    const estranhas = new Set(cartoesDoEdital(concurso, FLASHCARDS_BANCO).map((c) => c.disciplinaNome));
    for (const nome of [...nomes, 'Lei seca']) estranhas.delete(nome);
    assert.deepEqual([...estranhas], [], concurso.id);
  }
});
