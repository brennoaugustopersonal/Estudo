import assert from 'node:assert/strict';
import test from 'node:test';
import { TABELAS_TAF_CARREIRAS } from '../data/tafData';
import type { RegistroTesteTAF, SexoTAF } from '../types/autonomy';
import { avaliarDesempenhoTAF, formatarValorTAF, resolverExercicioTAF } from './tafEngine';
import { sanitizarEstadoTAFImportado } from './urlSecurity';

const barra: RegistroTesteTAF = {
  id: 'f1',
  concursoId: 'pf-agente',
  exercicioId: 'pf-barra',
  sexo: 'FEMININO',
  modalidade: 'ISOMETRIA',
  unidade: 'SEGUNDOS',
  valor: 15,
  dataIso: '2026-12-20',
};

function avaliarPF(sexo: SexoTAF, registros: RegistroTesteTAF[], exercicioId = barra.exercicioId) {
  const avaliacao = avaliarDesempenhoTAF({ concursoId: 'pf-agente', sexo, registros });
  return avaliacao.resultados.find(r => r.exercicio.id === exercicioId)!;
}

test('PF: 15 segundos de barra estática não viram 15 repetições na troca de tabela', () => {
  const feminino = avaliarPF('FEMININO', [barra]);
  const masculino = avaliarPF('MASCULINO', [barra]);
  assert.equal(feminino.status, 'APTO');
  assert.equal(formatarValorTAF(feminino.ultimoValor!, feminino.exercicio), '15s');
  assert.equal(masculino.status, 'SEM_REGISTRO');
  assert.equal(masculino.exercicio.unidade, 'REPETICOES');
  assert.equal(masculino.exercicio.modalidade, 'DINAMICA');
  assert.equal(formatarValorTAF(3, masculino.exercicio), '3 rep.');
  const dinamica: RegistroTesteTAF = {
    ...barra, id: 'm1', sexo: 'MASCULINO', modalidade: 'DINAMICA', unidade: 'REPETICOES', valor: 3,
  };
  const registros = sanitizarEstadoTAFImportado({ sexo: 'FEMININO', registros: [dinamica, barra] }).registros;
  assert.equal(avaliarPF('MASCULINO', registros).ultimoValor, 3);
  assert.equal(avaliarPF('FEMININO', registros).ultimoValor, 15);
  assert.equal(avaliarPF('MASCULINO', [{ ...dinamica, valor: 3.5 }]).status, 'SEM_REGISTRO');
});

test('o backup preserva o valor legado sem inferir referência nem substituir a última marca compatível', () => {
  const legado = {
    id: 'antigo', concursoId: barra.concursoId, exercicioId: barra.exercicioId, valor: 15.123, dataIso: barra.dataIso,
  };
  const antigo = { ...barra, dataIso: '2026-01-01', valor: 13 };
  const estado = sanitizarEstadoTAFImportado({ sexo: 'FEMININO', registros: [legado, antigo] });
  assert.deepEqual(JSON.parse(JSON.stringify(estado.registros[0])), legado);
  for (const sexo of ['FEMININO', 'MASCULINO'] as const) {
    assert.equal(avaliarPF(sexo, [estado.registros[0]]).status, 'SEM_REGISTRO');
  }
  assert.equal(avaliarPF('FEMININO', estado.registros).ultimoValor, 13);
  assert.equal(avaliarPF('FEMININO', [antigo, barra, { ...barra, valor: 19 }]).ultimoValor, 15);
});

test('marcas inválidas, parciais ou de outra modalidade não entram pela importação', () => {
  const registros = [
    { sexo: 'X' }, { sexo: 'MASCULINO' }, { modalidade: 'DINAMICA' }, { modalidade: 'TEMPO' },
    { unidade: 'REPETICOES' }, { unidade: undefined }, { exercicioId: 'pf-natacao' },
    { concursoId: 'gmi-imperatriz' }, { dataIso: '2026-02-31' },
    { valor: null }, { valor: true }, { valor: 0 }, { valor: Infinity }, { valor: 15.001 },
  ].map(erro => ({ ...barra, ...erro }));
  assert.deepEqual(sanitizarEstadoTAFImportado({ registros }).registros, []);
  assert.equal(avaliarPF('FEMININO', [{ ...barra, modalidade: 'TEMPO' }]).status, 'SEM_REGISTRO');
  assert.equal(avaliarPF('FEMININO', [{ ...barra, unidade: 'METROS' }]).status, 'SEM_REGISTRO');
});

test('PF: a natação preserva centésimos, compara pelo tempo máximo e respeita o sexo registrado', () => {
  const natacao: RegistroTesteTAF = { ...barra, exercicioId: 'pf-natacao', sexo: 'MASCULINO', modalidade: 'TEMPO', valor: 41.01 };
  const resultado = avaliarPF('MASCULINO', [natacao], natacao.exercicioId);
  assert.equal(resultado.status, 'QUASE_LA');
  assert.equal(resultado.percentualMeta, 99);
  assert.equal(resultado.diferencaParaMinimo, -0.01);
  assert.equal(formatarValorTAF(41.01, resultado.exercicio), '41,01s');
  assert.equal(avaliarPF('FEMININO', [natacao], natacao.exercicioId).status, 'SEM_REGISTRO');
  assert.equal(avaliarPF('MASCULINO', [{ ...natacao, valor: 0 }], natacao.exercicioId).status, 'SEM_REGISTRO');
});

test('151 tabelas: 3.906 fronteiras de treino, isolamento por sexo e unidades das 144 barras mistas', () => {
  let fronteiras = 0;
  let barrasMistas = 0;
  for (const { concursoId, exercicios } of TABELAS_TAF_CARREIRAS) {
    for (const original of exercicios) {
      const masculino = resolverExercicioTAF(original, 'MASCULINO');
      const feminino = resolverExercicioTAF(original, 'FEMININO');
      if (masculino.unidade !== feminino.unidade) {
        barrasMistas++;
        assert.match(original.id, /barra/);
        assert.equal(masculino.unidade, 'REPETICOES');
        assert.equal(feminino.unidade, 'SEGUNDOS');
        assert.equal(feminino.menorMelhor, false);
      }
      for (const ex of [masculino, feminino]) {
        const { id: exercicioId, sexo, unidade, modalidade } = ex;
        const minimo = sexo === 'MASCULINO' ? ex.minimoMasculino : ex.minimoFeminino;
        for (const delta of [-1, 0, 1]) {
          const valor = minimo + delta;
          const marca = { ...barra, concursoId, exercicioId, sexo, unidade, modalidade, valor };
          const registros = [marca];
          const resultado = avaliarDesempenhoTAF({ concursoId, sexo, registros }).resultados.find(r => r.exercicio.id === exercicioId)!;
          assert.equal(resultado.status === 'APTO', ex.menorMelhor ? delta <= 0 : delta >= 0, exercicioId);
          fronteiras++;
        }
        const marca = { ...barra, concursoId, exercicioId, sexo, unidade, modalidade, valor: minimo };
        const outroSexo = sexo === 'MASCULINO' ? 'FEMININO' : 'MASCULINO';
        const estado = sanitizarEstadoTAFImportado({ sexo: outroSexo, registros: [marca] });
        assert.equal(estado.registros.length, 1, exercicioId);
        assert.equal(avaliarDesempenhoTAF({ concursoId, ...estado }).statusGeral, 'SEM_DADOS', exercicioId);
      }
    }
  }
  assert.equal(barrasMistas, 144);
  assert.equal(fronteiras, 3906);
});
