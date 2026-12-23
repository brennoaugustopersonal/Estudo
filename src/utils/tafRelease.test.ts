import assert from 'node:assert/strict';
import test from 'node:test';
import { REFERENCIAS_POLICIAIS } from '../data/editaisPoliciais';
import { REFERENCIAS_IMPERATRIZ } from '../data/editaisImperatriz';
import { TABELAS_TAF_CARREIRAS, TABELAS_TAF_REFERENCIA } from '../data/tafData';
import { TAF_DOS_EDITAIS } from '../data/tafEditais';
import { IDS_CARREIRAS_MILITARES } from '../data/carreirasMilitares';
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
  const natacao: RegistroTesteTAF = { ...barra, exercicioId: 'pf-natacao', sexo: 'MASCULINO', modalidade: 'TEMPO', valor: 56.01 };
  const resultado = avaliarPF('MASCULINO', [natacao], natacao.exercicioId);
  assert.equal(resultado.status, 'QUASE_LA');
  assert.equal(resultado.percentualMeta, 99);
  assert.equal(resultado.diferencaParaMinimo, -0.01);
  assert.equal(formatarValorTAF(56.01, resultado.exercicio), '56,01s');
  assert.equal(avaliarPF('FEMININO', [natacao], natacao.exercicioId).status, 'SEM_REGISTRO');
  assert.equal(avaliarPF('MASCULINO', [{ ...natacao, valor: 0 }], natacao.exercicioId).status, 'SEM_REGISTRO');
});

test('todas as tabelas: fronteira do mínimo, isolamento por sexo e unidade das barras mistas', () => {
  assert.equal(TABELAS_TAF_CARREIRAS.length, 152);
  for (const { concursoId, exercicios } of TABELAS_TAF_CARREIRAS) {
    assert.equal(new Set(exercicios.map((e) => e.id)).size, exercicios.length, `ID repetido em ${concursoId}`);
    for (const original of exercicios) {
      const resolvidos = (['MASCULINO', 'FEMININO'] as const)
        .filter((sexo) => !original.apenas || original.apenas === sexo)
        .map((sexo) => resolverExercicioTAF(original, sexo));
      if (resolvidos.length === 2 && resolvidos[0].unidade !== resolvidos[1].unidade) {
        assert.match(original.id, /barra/);
        assert.equal(resolvidos[0].unidade, 'REPETICOES');
        assert.equal(resolvidos[1].unidade, 'SEGUNDOS');
        assert.equal(resolvidos[1].menorMelhor, false);
      }
      for (const ex of resolvidos) {
        const { id: exercicioId, sexo, unidade, modalidade } = ex;
        const [minimo, maximo] = sexo === 'MASCULINO' ? [ex.minimoMasculino, ex.maximoMasculino] : [ex.minimoFeminino, ex.maximoFeminino];
        assert.ok(ex.menorMelhor ? maximo < minimo : maximo > minimo, `${exercicioId} (${sexo}): meta ${maximo} não supera o mínimo ${minimo}`);
        for (const delta of [-1, 0, 1]) {
          const valor = Number((minimo + delta).toFixed(2));
          if (valor <= 0) continue;
          const marca = { ...barra, concursoId, exercicioId, sexo, unidade, modalidade, valor };
          const resultado = avaliarDesempenhoTAF({ concursoId, sexo, registros: [marca] }).resultados.find(r => r.exercicio.id === exercicioId)!;
          assert.equal(resultado.status === 'APTO', ex.menorMelhor ? delta <= 0 : delta >= 0, exercicioId);
        }
        const marca = { ...barra, concursoId, exercicioId, sexo, unidade, modalidade, valor: minimo };
        const outroSexo = sexo === 'MASCULINO' ? 'FEMININO' : 'MASCULINO';
        const estado = sanitizarEstadoTAFImportado({ sexo: outroSexo, registros: [marca] });
        assert.equal(estado.registros.length, 1, exercicioId);
        assert.equal(avaliarDesempenhoTAF({ concursoId, ...estado }).statusGeral, 'SEM_DADOS', exercicioId);
      }
    }
  }
});

test('índice de edital sempre traz o link do edital; o resto aparece como tabela de treino', () => {
  const porId = new Map<string, (typeof TABELAS_TAF_CARREIRAS)[number]>(TABELAS_TAF_CARREIRAS.map((t) => [t.concursoId, t]));
  for (const id of Object.keys(TAF_DOS_EDITAIS)) {
    assert.ok(IDS_CARREIRAS_MILITARES.has(id) || id in REFERENCIAS_POLICIAIS || id in REFERENCIAS_IMPERATRIZ, `${id} sem edital de referência`);
    assert.match(porId.get(id)?.fonte?.url ?? '', /^https:\/\//, `${id} sem link do edital`);
  }
  for (const id of IDS_CARREIRAS_MILITARES) {
    const tabela = porId.get(id)!;
    if (!tabela.fonte) assert.doesNotMatch(tabela.resumoBanca + tabela.tituloEdital, /(TAF|índice) oficial|editais anteriores/i, `${id} promete índice oficial sem edital`);
  }
});

test('marca antiga continua no histórico quando o edital troca o teste', () => {
  for (const { concursoId, exercicios } of TABELAS_TAF_REFERENCIA) {
    for (const original of exercicios) {
      for (const sexo of ['MASCULINO', 'FEMININO'] as const) {
        const { id: exercicioId, unidade, modalidade, minimoMasculino, minimoFeminino } = resolverExercicioTAF(original, sexo);
        const marca = { ...barra, concursoId, exercicioId, sexo, unidade, modalidade, valor: sexo === 'MASCULINO' ? minimoMasculino : minimoFeminino };
        assert.equal(sanitizarEstadoTAFImportado({ sexo, registros: [marca] }).registros.length, 1, `${exercicioId} (${sexo})`);
      }
    }
  }
});
