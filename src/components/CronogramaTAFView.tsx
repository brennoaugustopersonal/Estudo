import React, { useState, useMemo } from 'react';
import { useApp } from '../context/AppContext';
import {
  gerarCronogramaSemanalAdaptativo,
  NOMES_DIAS_SEMANA,
} from '../utils/cronogramaEngine';
import {
  avaliarDesempenhoTAF,
  formatarValorTAF,
  gerarPlanoCondicionamento8Semanas,
} from '../utils/tafEngine';
import {
  CalendarDays,
  CheckCircle2,
  Circle,
  Clock,
  Dumbbell,
  ArrowRight,
  SlidersHorizontal,
  AlertTriangle,
  Check,
  Plus,
  Trash2,
  TrendingUp,
} from 'lucide-react';

export const CronogramaTAFView: React.FC = () => {
  const {
    concursoAtivo,
    tentativas,
    todasQuestoes,
    itensRevisao,
    progressoLeiSeca,
    estadoCronograma,
    atualizarConfigCronograma,
    alternarBlocoCronogramaConcluido,
    estadoTAF,
    definirSexoTAF,
    registrarTesteTAF,
    removerTesteTAF,
    setAbaAtiva,
  } = useApp();

  const [subAba, setSubAba] = useState<'CRONOGRAMA' | 'TAF'>('CRONOGRAMA');
  const hoje = new Date();
  const hojeIso = hoje.toISOString().split('T')[0];
  const [diaSelecionado, setDiaSelecionado] = useState<number>(
    estadoCronograma.config.diasSemanaAtivos.includes(hoje.getDay())
      ? hoje.getDay()
      : estadoCronograma.config.diasSemanaAtivos[0] ?? 1
  );

  // Inputs do formulário inline de registro TAF
  const [valoresInputTAF, setValoresInputTAF] = useState<Record<string, string>>({});
  const [erroInputTAF, setErroInputTAF] = useState<string | null>(null);
  const [mostrarPlano8Semanas, setMostrarPlano8Semanas] = useState(false);

  const cronograma = useMemo(
    () =>
      gerarCronogramaSemanalAdaptativo({
        concurso: concursoAtivo,
        config: estadoCronograma.config,
        tentativas,
        todasQuestoes,
        itensRevisao,
        progressoLeiSeca,
      }),
    [concursoAtivo, estadoCronograma.config, tentativas, todasQuestoes, itensRevisao, progressoLeiSeca]
  );

  const avaliacaoTAF = useMemo(
    () =>
      avaliarDesempenhoTAF({
        concursoId: concursoAtivo.id,
        sexo: estadoTAF.sexo,
        registros: estadoTAF.registros,
      }),
    [concursoAtivo.id, estadoTAF.sexo, estadoTAF.registros]
  );

  const plano8Semanas = useMemo(
    () => gerarPlanoCondicionamento8Semanas(avaliacaoTAF.tabela),
    [avaliacaoTAF.tabela]
  );

  const blocosDiaAtivo = cronograma.blocosPorDia[diaSelecionado] || [];
  const concluidosHoje = estadoCronograma.blocosConcluidosPorData[hojeIso] || [];
  const totalConcluidosDia = blocosDiaAtivo.filter((b) => concluidosHoje.includes(b.id)).length;

  const alternarDiaSemana = (dia: number) => {
    const atuais = estadoCronograma.config.diasSemanaAtivos;
    const existe = atuais.includes(dia);
    const proximos = existe
      ? atuais.filter((d) => d !== dia)
      : [...atuais, dia].sort((a, b) => a - b);
    if (proximos.length === 0) return;
    atualizarConfigCronograma({ diasSemanaAtivos: proximos });
    if (!proximos.includes(diaSelecionado)) {
      setDiaSelecionado(proximos[0]);
    }
  };

  const handleSalvarTesteTAF = (exercicioId: string) => {
    const raw = (valoresInputTAF[exercicioId] || '').replace(',', '.').trim();
    const num = Number(raw);
    if (!raw || !Number.isFinite(num) || num <= 0) {
      setErroInputTAF('Informe um valor numérico válido maior que zero para registrar o teste.');
      return;
    }
    setErroInputTAF(null);
    registrarTesteTAF({
      concursoId: concursoAtivo.id,
      exercicioId,
      valor: num,
      dataIso: hojeIso,
    });
    setValoresInputTAF((prev) => ({ ...prev, [exercicioId]: '' }));
  };

  const registrosCarreiraTAF = estadoTAF.registros.filter(
    (r) => r.concursoId === concursoAtivo.id
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="border-b border-slate-200 pb-4 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 mb-1">
            <span>Rotina Guiada & Preparação Física</span>
            <span aria-hidden="true">·</span>
            <span className="font-semibold text-slate-700">{concursoAtivo.sigla} · {concursoAtivo.cargo}</span>
            {cronograma.diasRestantesProva !== null && (
              <>
                <span aria-hidden="true">·</span>
                <span className="font-mono font-bold text-indigo-700 tabular-nums">
                  {cronograma.diasRestantesProva} dias até a prova
                </span>
              </>
            )}
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Cronograma Diário Adaptativo & Módulo TAF
          </h1>
        </div>

        {/* Sub-abas */}
        <div
          role="tablist"
          aria-label="Alternar entre Cronograma e Módulo TAF"
          className="inline-flex p-1 bg-slate-100 border border-slate-200 rounded-xl"
        >
          <button
            type="button"
            role="tab"
            aria-selected={subAba === 'CRONOGRAMA'}
            onClick={() => setSubAba('CRONOGRAMA')}
            className={`px-4 py-2 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
              subAba === 'CRONOGRAMA'
                ? 'bg-indigo-600 text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <CalendarDays className="w-3.5 h-3.5" />
            <span>Cronograma Adaptativo</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={subAba === 'TAF'}
            onClick={() => setSubAba('TAF')}
            className={`px-4 py-2 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
              subAba === 'TAF'
                ? 'bg-indigo-600 text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Dumbbell className="w-3.5 h-3.5" />
            <span>Módulo TAF ({avaliacaoTAF.totalAptos}/{avaliacaoTAF.totalExercicios} Aptos)</span>
          </button>
        </div>
      </div>

      {subAba === 'CRONOGRAMA' ? (
        <div className="space-y-6">
          {/* Painel de Configuração do Ciclo */}
          <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h2 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <SlidersHorizontal className="w-4 h-4 text-slate-700" />
                Parâmetros da Sua Rotina
              </h2>
              <span className="text-xs text-slate-500">
                Recalcula automaticamente com base nos seus erros reais e fila SM-2
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-xs">
              <div className="space-y-1">
                <label htmlFor="crono-horas" className="font-semibold text-slate-700 block">
                  Carga Horária Diária ({estadoCronograma.config.horasPorDia}h/dia)
                </label>
                <input
                  id="crono-horas"
                  type="range"
                  min={1}
                  max={8}
                  step={0.5}
                  value={estadoCronograma.config.horasPorDia}
                  onChange={(e) => atualizarConfigCronograma({ horasPorDia: Number(e.target.value) })}
                  className="w-full accent-slate-900 cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                  <span>1h</span>
                  <span>4h</span>
                  <span>8h</span>
                </div>
              </div>

              <div className="space-y-1">
                <label htmlFor="crono-data-prova" className="font-semibold text-slate-700 block">
                  Data-Alvo da Prova (Opcional)
                </label>
                <input
                  id="crono-data-prova"
                  type="date"
                  value={estadoCronograma.config.dataProvaAlvo}
                  onChange={(e) => atualizarConfigCronograma({ dataProvaAlvo: e.target.value })}
                  className="w-full px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-slate-900 font-mono"
                />
              </div>

              <div className="space-y-1.5">
                <span className="font-semibold text-slate-700 block">Dias de Estudo na Semana</span>
                <div className="grid grid-cols-7 gap-1">
                  {NOMES_DIAS_SEMANA.map((nome, idx) => {
                    const ativo = estadoCronograma.config.diasSemanaAtivos.includes(idx);
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => alternarDiaSemana(idx)}
                        className={`px-1 py-1.5 rounded text-[11px] font-semibold border text-center transition-colors cursor-pointer ${
                          ativo
                            ? 'bg-indigo-600 text-white border-indigo-600'
                            : 'bg-white text-slate-500 border-slate-200 hover:bg-slate-50'
                        }`}
                      >
                        {nome.slice(0, 3)}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-2 pt-1">
                <label className="flex items-center gap-2 cursor-pointer text-slate-700 font-medium">
                  <input
                    type="checkbox"
                    checked={estadoCronograma.config.incluirDiscursiva}
                    onChange={(e) => atualizarConfigCronograma({ incluirDiscursiva: e.target.checked })}
                    className="rounded border-slate-300 text-slate-900"
                  />
                  <span>Incluir Discursiva semanal</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer text-slate-700 font-medium">
                  <input
                    type="checkbox"
                    checked={estadoCronograma.config.incluirTAF}
                    onChange={(e) => atualizarConfigCronograma({ incluirTAF: e.target.checked })}
                    className="rounded border-slate-300 text-slate-900"
                  />
                  <span>Incluir sessões de TAF (3x/sem)</span>
                </label>
              </div>
            </div>
          </div>

          {/* Grid Principal: Missão do Dia (65%) + Radar de Prioridades por Disciplina (35%) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Missão do Dia */}
            <div className="lg:col-span-8 bg-white border border-slate-200 rounded-xl p-5 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3">
                <div>
                  <h2 className="text-base font-bold text-slate-900">
                    Blocos de Estudo — {NOMES_DIAS_SEMANA[diaSelecionado]}
                  </h2>
                  <p className="text-xs text-slate-500">
                    Concluídos hoje: <strong className="font-mono tabular-nums text-slate-900">{totalConcluidosDia}/{blocosDiaAtivo.length}</strong> blocos (+25 XP por bloco concluído)
                  </p>
                </div>

                <div className="flex flex-wrap gap-1">
                  {estadoCronograma.config.diasSemanaAtivos.map((d) => (
                    <button
                      key={d}
                      type="button"
                      onClick={() => setDiaSelecionado(d)}
                      className={`px-2.5 py-1 rounded-md text-xs font-semibold border transition-colors cursor-pointer ${
                        d === diaSelecionado
                          ? 'bg-indigo-700 text-white border-indigo-700'
                          : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                      }`}
                    >
                      {NOMES_DIAS_SEMANA[d].slice(0, 3)}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-3">
                {blocosDiaAtivo.map((bloco) => {
                  const concluido = concluidosHoje.includes(bloco.id);
                  return (
                    <div
                      key={bloco.id}
                      className={`p-4 rounded-xl border transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                        concluido
                          ? 'bg-emerald-50/60 border-emerald-300'
                          : 'bg-slate-50/70 border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <button
                          type="button"
                          onClick={() =>
                            alternarBlocoCronogramaConcluido(hojeIso, bloco.id, bloco.titulo)
                          }
                          aria-label={concluido ? 'Desmarcar bloco concluído' : 'Marcar bloco como concluído'}
                          className={`mt-0.5 cursor-pointer transition-colors ${
                            concluido ? 'text-emerald-700' : 'text-slate-500 hover:text-slate-900'
                          }`}
                        >
                          {concluido ? (
                            <CheckCircle2 className="w-5 h-5" />
                          ) : (
                            <Circle className="w-5 h-5" />
                          )}
                        </button>

                        <div className="space-y-1">
                          <div className="flex flex-wrap items-center gap-2 text-[11px]">
                            <span className="font-mono font-bold text-slate-700 inline-flex items-center gap-1">
                              <Clock className="w-3 h-3" /> {bloco.duracaoMinutos} min
                            </span>
                            <span className="text-slate-300">·</span>
                            <span
                              className={`font-semibold ${
                                bloco.prioridade === 'CRITICA'
                                  ? 'text-rose-700'
                                  : bloco.prioridade === 'ALTA'
                                  ? 'text-indigo-700'
                                  : 'text-slate-600'
                              }`}
                            >
                              {bloco.prioridade === 'CRITICA'
                                ? '▲ PRIORIDADE CRÍTICA'
                                : bloco.prioridade === 'ALTA'
                                ? '● ALTA PRIORIDADE'
                                : '● MANUTENÇÃO'}
                            </span>
                          </div>

                          <h3
                            className={`text-sm font-bold ${
                              concluido ? 'line-through text-slate-500' : 'text-slate-900'
                            }`}
                          >
                            {bloco.titulo}
                          </h3>
                          <p className="text-xs text-slate-600 leading-relaxed">
                            {bloco.motivoAdaptativo}
                          </p>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => {
                          if (bloco.tipo === 'TAF') {
                            setSubAba('TAF');
                          } else {
                            setAbaAtiva(bloco.abaDestino);
                          }
                        }}
                        className="px-3.5 py-2 rounded-lg text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-700 inline-flex items-center justify-center gap-1.5 shrink-0 cursor-pointer"
                      >
                        <span>{bloco.tipo === 'TAF' ? 'Abrir TAF' : 'Iniciar Bloco'}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Coluna Direita: Matriz de Prioridade Adaptativa das Disciplinas */}
            <aside className="lg:col-span-4 bg-white border border-slate-200 rounded-xl p-5 space-y-4">
              <div className="border-b border-slate-100 pb-3">
                <h2 className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
                  <TrendingUp className="w-4 h-4 text-indigo-700" />
                  Ranking de Prioridade ({concursoAtivo.sigla})
                </h2>
                <p className="text-[11px] text-slate-500 mt-0.5">
                  Combina peso do edital com sua taxa real de acertos.
                </p>
              </div>

              <div className="divide-y divide-slate-100 text-xs">
                {cronograma.prioridades.slice(0, 8).map((p, idx) => (
                  <div key={p.disciplinaId} className="py-2.5 flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <span className="font-semibold text-slate-900 block truncate">
                        {idx + 1}. {p.disciplinaNome}
                      </span>
                      <span className="text-[11px] text-slate-500 block">
                        Peso {p.pesoEdital} ·{' '}
                        {p.taxaAcerto !== null
                          ? `${p.taxaAcerto}% acerto (${p.totalTentativas}q)`
                          : 'Sem questões ainda'}
                      </span>
                    </div>
                    <span
                      className={`font-mono font-bold tabular-nums shrink-0 ${
                        p.taxaAcerto !== null && p.taxaAcerto < 60
                          ? 'text-rose-700'
                          : p.taxaAcerto !== null && p.taxaAcerto >= 75
                          ? 'text-emerald-700'
                          : 'text-indigo-700'
                      }`}
                    >
                      {p.scorePrioridade} pts
                    </span>
                  </div>
                ))}
              </div>
            </aside>
          </div>
        </div>
      ) : (
        /* SUB-ABA: MÓDULO TAF COMPLETO */
        <div className="space-y-6">
          {/* Resumo & Seletor de Sexo */}
          <div className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1">
              <span className="text-xs font-semibold text-slate-500 block">
                {avaliacaoTAF.tabela.resumoBanca}
              </span>
              <h2 className="text-base font-bold text-slate-900">
                {avaliacaoTAF.tabela.tituloEdital}
              </h2>
              <div className="text-xs pt-1">
                {avaliacaoTAF.statusGeral === 'APTO_GERAL' && (
                  <span className="font-bold text-emerald-700 inline-flex items-center gap-1.5">
                    <Check className="w-4 h-4" /> ● APTO EM TODOS OS ÍNDICES MÍNIMOS ({avaliacaoTAF.totalAptos}/{avaliacaoTAF.totalExercicios})
                  </span>
                )}
                {avaliacaoTAF.statusGeral === 'EM_EVOLUCAO' && (
                  <span className="font-bold text-amber-700 inline-flex items-center gap-1.5">
                    <AlertTriangle className="w-4 h-4" /> ▲ EM EVOLUÇÃO ({avaliacaoTAF.totalAptos}/{avaliacaoTAF.totalExercicios} aptos — continue progredindo)
                  </span>
                )}
                {avaliacaoTAF.statusGeral === 'INAPTO_PARCIAL' && (
                  <span className="font-bold text-rose-700 inline-flex items-center gap-1.5">
                    <AlertTriangle className="w-4 h-4" /> ■ ATENÇÃO: HÁ TESTE(S) ABAIXO DO MÍNIMO ELIMINATÓRIO ({avaliacaoTAF.totalAptos}/{avaliacaoTAF.totalExercicios} aptos)
                  </span>
                )}
                {avaliacaoTAF.statusGeral === 'SEM_DADOS' && (
                  <span className="text-slate-600">
                    Registre seu primeiro simulado físico abaixo para calcular automaticamente sua aptidão no edital.
                  </span>
                )}
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <span className="text-xs font-semibold text-slate-600">Tabela:</span>
              <div className="inline-flex rounded-lg border border-slate-200 p-0.5 bg-slate-50 text-xs">
                <button
                  type="button"
                  onClick={() => definirSexoTAF('MASCULINO')}
                  className={`px-3 py-1.5 rounded-md font-semibold transition-colors cursor-pointer ${
                    estadoTAF.sexo === 'MASCULINO'
                      ? 'bg-indigo-600 text-white'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Masculino
                </button>
                <button
                  type="button"
                  onClick={() => definirSexoTAF('FEMININO')}
                  className={`px-3 py-1.5 rounded-md font-semibold transition-colors cursor-pointer ${
                    estadoTAF.sexo === 'FEMININO'
                      ? 'bg-indigo-600 text-white'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Feminino
                </button>
              </div>
            </div>
          </div>

          {erroInputTAF && (
            <div role="alert" className="bg-rose-50 border border-rose-200 text-rose-800 px-4 py-2.5 rounded-lg text-xs font-medium">
              {erroInputTAF}
            </div>
          )}

          {/* Grid de Exercícios Oficiais da Carreira */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {avaliacaoTAF.resultados.map((res) => {
              const barraWidth = Math.min(100, Math.max(0, res.percentualMeta));
              const corBarra =
                res.status === 'APTO'
                  ? 'bg-emerald-600'
                  : res.status === 'QUASE_LA'
                  ? 'bg-amber-500'
                  : res.status === 'ABAIXO_MINIMO'
                  ? 'bg-rose-600'
                  : 'bg-slate-300';

              return (
                <div
                  key={res.exercicio.id}
                  className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between gap-4"
                >
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="text-sm font-bold text-slate-900">{res.exercicio.nome}</h3>
                        <p className="text-[11px] text-slate-500 mt-0.5 leading-relaxed">
                          {res.exercicio.observacaoEdital}
                        </p>
                      </div>
                      <span
                        className={`text-[11px] font-bold shrink-0 ${
                          res.status === 'APTO'
                            ? 'text-emerald-700'
                            : res.status === 'QUASE_LA'
                            ? 'text-amber-700'
                            : res.status === 'ABAIXO_MINIMO'
                            ? 'text-rose-700'
                            : 'text-slate-500'
                        }`}
                      >
                        {res.status === 'APTO'
                          ? '● APTO'
                          : res.status === 'QUASE_LA'
                          ? '▲ QUASE LÁ'
                          : res.status === 'ABAIXO_MINIMO'
                          ? '■ ABAIXO'
                          : '○ SEM REGISTRO'}
                      </span>
                    </div>

                    <div className="grid grid-cols-3 gap-2 bg-slate-50 border border-slate-100 rounded-lg p-3 text-xs">
                      <div>
                        <span className="text-[10px] text-slate-500 block">Mínimo Edital</span>
                        <strong className="font-mono tabular-nums text-slate-900">
                          {formatarValorTAF(res.minimoExigido, res.exercicio)}
                        </strong>
                      </div>
                      <div>
                        <span className="text-[10px] text-slate-500 block">Nota Máxima</span>
                        <strong className="font-mono tabular-nums text-indigo-700">
                          {formatarValorTAF(res.referenciaMaxima, res.exercicio)}
                        </strong>
                      </div>
                      <div>
                        <span className="text-[10px] text-slate-500 block">Sua Marca</span>
                        <strong className="font-mono tabular-nums text-slate-900">
                          {res.ultimoValor !== null
                            ? formatarValorTAF(res.ultimoValor, res.exercicio)
                            : '—'}
                        </strong>
                      </div>
                    </div>

                    <div className="space-y-1">
                      <div className="flex items-center justify-between text-[11px]">
                        <span className="text-slate-600">{res.mensagemDiferenca}</span>
                        <span className="font-mono tabular-nums font-semibold text-slate-800">
                          {res.percentualMeta}%
                        </span>
                      </div>
                      <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden border border-slate-200">
                        <div
                          className={`h-full rounded-full transition-all ${corBarra}`}
                          style={{ width: `${barraWidth}%` }}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Form rápido de registro */}
                  <div className="pt-3 border-t border-slate-100 flex items-center gap-2">
                    <input
                      type="number"
                      step="any"
                      min="0"
                      value={valoresInputTAF[res.exercicio.id] || ''}
                      onChange={(e) =>
                        setValoresInputTAF((prev) => ({
                          ...prev,
                          [res.exercicio.id]: e.target.value,
                        }))
                      }
                      placeholder={`Registrar marca em ${res.exercicio.unidadeLabel}`}
                      aria-label={`Registrar resultado de ${res.exercicio.nome}`}
                      className="flex-1 px-3 py-1.5 text-xs font-mono border border-slate-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-indigo-600"
                    />
                    <button
                      type="button"
                      onClick={() => handleSalvarTesteTAF(res.exercicio.id)}
                      className="px-3 py-1.5 text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg inline-flex items-center gap-1 cursor-pointer shrink-0"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Salvar</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Plano Progressivo de 8 Semanas + Histórico */}
          <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="text-sm font-bold text-slate-900">
                  Plano Progressivo de Condicionamento (8 Semanas — {concursoAtivo.sigla})
                </h3>
                <p className="text-xs text-slate-500">
                  Periodização orientada para atingir +15% de margem acima do índice eliminatório.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setMostrarPlano8Semanas((prev) => !prev)}
                className="px-3.5 py-1.5 text-xs font-semibold text-slate-800 bg-slate-100 hover:bg-slate-200 rounded-lg cursor-pointer"
              >
                {mostrarPlano8Semanas ? 'Recolher Plano' : 'Ver Plano Completo de 8 Semanas'}
              </button>
            </div>

            {mostrarPlano8Semanas && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2">
                {plano8Semanas.map((sem) => (
                  <div
                    key={sem.semana}
                    className="p-3.5 rounded-lg bg-slate-50 border border-slate-200 space-y-1.5 text-xs"
                  >
                    <div className="flex items-center justify-between">
                      <strong className="text-slate-900 font-mono">Semana {sem.semana}</strong>
                      <span className="text-[11px] font-semibold text-indigo-700">{sem.fase}</span>
                    </div>
                    <p className="text-[11px] text-slate-600">{sem.foco}</p>
                    <ul className="list-disc pl-4 space-y-0.5 text-[11px] text-slate-700">
                      {sem.sessoes.map((s, idx) => (
                        <li key={idx}>{s}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            )}

            {/* Histórico de Testes Registrados */}
            {registrosCarreiraTAF.length > 0 && (
              <div className="pt-4 border-t border-slate-100 space-y-2">
                <h4 className="text-xs font-bold text-slate-800">
                  Histórico de Medições ({registrosCarreiraTAF.length})
                </h4>
                <div className="divide-y divide-slate-100 text-xs max-h-56 overflow-y-auto">
                  {registrosCarreiraTAF.slice(0, 15).map((reg) => {
                    const ex = avaliacaoTAF.tabela.exercicios.find((e) => e.id === reg.exercicioId);
                    if (!ex) return null;
                    return (
                      <div key={reg.id} className="py-2 flex items-center justify-between gap-2">
                        <div>
                          <span className="font-semibold text-slate-800">{ex.nome}</span>
                          <span className="text-slate-500 ml-2 font-mono text-[11px]">
                            {new Date(`${reg.dataIso}T12:00:00`).toLocaleDateString('pt-BR')}
                          </span>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="font-mono font-bold tabular-nums text-slate-900">
                            {formatarValorTAF(reg.valor, ex)}
                          </span>
                          <button
                            type="button"
                            onClick={() => removerTesteTAF(reg.id)}
                            aria-label="Excluir registro TAF"
                            className="text-slate-500 hover:text-rose-600 p-1 cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
