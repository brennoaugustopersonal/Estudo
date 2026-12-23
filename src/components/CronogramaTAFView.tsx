import React, { useState, useMemo } from 'react';
import { formatarDataIsoLocal, hojeEmBrasilia } from '../utils/goals';
import { useCronograma } from '../hooks/useCronograma';
import { BlocoPlano } from './painel/BlocoPlano';
import { useApp } from '../context/AppContext';
import { NOMES_DIAS_SEMANA } from '../utils/cronogramaEngine';
import {
  avaliarDesempenhoTAF,
  exerciciosDoHistorico,
  type ExercicioTAFResolvido,
  formatarValorTAF,
  gerarPlanoCondicionamento8Semanas,
  marcaTAFCompativel,
  resolverExercicioTAF,
  valorTAFValido,
} from '../utils/tafEngine';
import {
  CalendarDays,
  Dumbbell,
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
    estadoCronograma,
    atualizarConfigCronograma,
    estadoTAF,
    definirSexoTAF,
    registrarTesteTAF,
    removerTesteTAF,
  } = useApp();

  const [abaEscolhida, setSubAba] = useState<'CRONOGRAMA' | 'TAF'>('CRONOGRAMA');
  const subAba = concursoAtivo.semTaf ? 'CRONOGRAMA' : abaEscolhida;
  const hoje = hojeEmBrasilia();
  const hojeIso = formatarDataIsoLocal(hoje);
  const [diaSelecionado, setDiaSelecionado] = useState<number>(
    estadoCronograma.config.diasSemanaAtivos.includes(hoje.getDay())
      ? hoje.getDay()
      : estadoCronograma.config.diasSemanaAtivos[0] ?? 1
  );

  // Inputs do formulário inline de registro TAF
  const [valoresInputTAF, setValoresInputTAF] = useState<Record<string, string>>({});
  const [erroInputTAF, setErroInputTAF] = useState<string | null>(null);
  const [mostrarPlano8Semanas, setMostrarPlano8Semanas] = useState(false);

  const { cronograma, concluido, feitoNoApp } = useCronograma();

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
  const dataSelecionada = cronograma.datasPorDia[diaSelecionado];
  const totalConcluidosDia = blocosDiaAtivo.filter(concluido).length;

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

  const chaveInputTAF = (ex: ExercicioTAFResolvido) => `${concursoAtivo.id}:${ex.sexo}:${ex.id}`;

  const handleSalvarTesteTAF = (ex: ExercicioTAFResolvido) => {
    const chave = chaveInputTAF(ex);
    const raw = (valoresInputTAF[chave] || '').replace(',', '.').trim();
    const num = Number(raw);
    if (!/^\d+(?:\.\d{1,2})?$/.test(raw) || !valorTAFValido(num, ex)) {
      setErroInputTAF(ex.unidade === 'REPETICOES'
        ? 'Informe um número inteiro de repetições entre 1 e 100.000.'
        : `Informe uma marca positiva em ${ex.unidadeLabel}, até 100.000, com até duas casas decimais.`);
      return;
    }
    setErroInputTAF(null);
    registrarTesteTAF({
      concursoId: concursoAtivo.id,
      exercicioId: ex.id,
      sexo: ex.sexo,
      modalidade: ex.modalidade,
      unidade: ex.unidade,
      valor: num,
      dataIso: hojeIso,
    });
    setValoresInputTAF((prev) => ({ ...prev, [chave]: '' }));
  };

  const registrosCarreiraTAF = estadoTAF.registros.filter(
    (r) => r.concursoId === concursoAtivo.id
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="border-b border-slate-200 pb-4 flex flex-col md:flex-row md:items-end justify-between gap-4 dark:border-[#1b1b22]">
        <div>
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 mb-1 dark:text-[#9898a6]">
            <span>{concursoAtivo.sigla} · {concursoAtivo.cargo}</span>
            {cronograma.diasRestantesProva !== null && (
              <>
                <span aria-hidden="true">·</span>
                <span className="font-mono font-bold text-orange-700 tabular-nums dark:text-[#f97316]">
                  {cronograma.diasRestantesProva} dias até a prova
                </span>
              </>
            )}
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-[#e6e6eb]">
            {concursoAtivo.semTaf ? 'Cronograma' : 'Cronograma e TAF'}
          </h1>
        </div>

        {/* Sub-abas */}
        <div
          role="tablist"
          aria-label="Cronograma ou TAF"
          className="inline-flex p-1 bg-slate-100 border border-slate-200 rounded-xl dark:bg-[#14141c] dark:border-[#1b1b22]"
        >
          <button
            type="button"
            role="tab"
            aria-selected={subAba === 'CRONOGRAMA'}
            onClick={() => setSubAba('CRONOGRAMA')}
            className={`px-4 py-2 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
              subAba === 'CRONOGRAMA'
                ? 'bg-orange-600 text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900 dark:text-[#b4b4c2] dark:hover:text-[#e6e6eb]'
            }`}
          >
            <CalendarDays className="w-3.5 h-3.5" />
            <span>Cronograma</span>
          </button>
          {!concursoAtivo.semTaf && <button
            type="button"
            role="tab"
            aria-selected={subAba === 'TAF'}
            onClick={() => setSubAba('TAF')}
            className={`px-4 py-2 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
              subAba === 'TAF'
                ? 'bg-orange-600 text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900 dark:text-[#b4b4c2] dark:hover:text-[#e6e6eb]'
            }`}
          >
            <Dumbbell className="w-3.5 h-3.5" />
            <span>TAF ({avaliacaoTAF.totalAptos}/{avaliacaoTAF.totalExercicios} aptos)</span>
          </button>}
        </div>
      </div>

      {subAba === 'CRONOGRAMA' ? (
        <div className="space-y-6">
          {/* Painel de Configuração do Ciclo */}
          <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-4 dark:bg-[#0b0b0f] dark:border-[#1b1b22]">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3 dark:border-[#1b1b22]">
              <h2 className="text-sm font-bold text-slate-900 flex items-center gap-2 dark:text-[#e6e6eb]">
                <SlidersHorizontal className="w-4 h-4 text-slate-700 dark:text-[#cfcfd8]" />
                Sua rotina
              </h2>
              <span className="text-xs text-slate-500 dark:text-[#9898a6]">
                O plano muda com seus acertos e com as aulas que você conclui
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-xs">
              <div className="space-y-1">
                <label htmlFor="crono-horas" className="font-semibold text-slate-700 block dark:text-[#cfcfd8]">
                  Horas por dia ({estadoCronograma.config.horasPorDia}h)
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
                <div className="flex justify-between text-[11px] text-slate-500 font-mono dark:text-[#9898a6]">
                  <span>1h</span>
                  <span>4h</span>
                  <span>8h</span>
                </div>
              </div>

              <div className="space-y-1">
                <label htmlFor="crono-data-prova" className="font-semibold text-slate-700 block dark:text-[#cfcfd8]">
                  Data da prova (opcional)
                </label>
                <input
                  id="crono-data-prova"
                  type="date"
                  value={estadoCronograma.config.dataProvaAlvo}
                  onChange={(e) => atualizarConfigCronograma({ dataProvaAlvo: e.target.value })}
                  className="w-full px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-slate-900 font-mono dark:border-[#23232c] dark:bg-[#0b0b0f] dark:text-[#e6e6eb]"
                />
              </div>

              <div className="space-y-1.5">
                <span className="font-semibold text-slate-700 block dark:text-[#cfcfd8]">Dias de estudo</span>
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
                            ? 'bg-orange-600 text-white border-orange-600 dark:bg-orange-600 dark:border-orange-500'
                            : 'bg-white text-slate-500 border-slate-200 hover:bg-slate-50 dark:bg-[#0b0b0f] dark:text-[#9898a6] dark:border-[#1b1b22] dark:hover:bg-[#15151d]'
                        }`}
                      >
                        {nome.slice(0, 3)}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-2 pt-1">
                {concursoAtivo.regrasPontuacao.temDiscursiva && <label className="flex items-center gap-2 cursor-pointer text-slate-700 font-medium dark:text-[#cfcfd8]">
                  <input
                    type="checkbox"
                    checked={estadoCronograma.config.incluirDiscursiva}
                    onChange={(e) => atualizarConfigCronograma({ incluirDiscursiva: e.target.checked })}
                    className="rounded border-slate-300 text-slate-900 dark:border-[#23232c] dark:text-[#e6e6eb]"
                  />
                  <span>Incluir discursiva semanal</span>
                </label>}
                {!concursoAtivo.semTaf && <label className="flex items-center gap-2 cursor-pointer text-slate-700 font-medium dark:text-[#cfcfd8]">
                  <input
                    type="checkbox"
                    checked={estadoCronograma.config.incluirTAF}
                    onChange={(e) => atualizarConfigCronograma({ incluirTAF: e.target.checked })}
                    className="rounded border-slate-300 text-slate-900 dark:border-[#23232c] dark:text-[#e6e6eb]"
                  />
                  <span>Incluir sessões de TAF (até 3 por semana)</span>
                </label>}
              </div>
            </div>
          </div>

          {/* Grid Principal: Missão do Dia (65%) + Radar de Prioridades por Disciplina (35%) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Missão do Dia */}
            <div className="lg:col-span-8 bg-white border border-slate-200 rounded-xl p-5 space-y-5 dark:bg-[#0b0b0f] dark:border-[#1b1b22]">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3 dark:border-[#1b1b22]">
                <div>
                  <h2 className="text-base font-bold text-slate-900 dark:text-[#e6e6eb]">
                    {NOMES_DIAS_SEMANA[diaSelecionado]}, {dataSelecionada.split('-').reverse().join('/')}
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-[#9898a6]">
                    Concluídos: <strong className="font-mono tabular-nums text-slate-900 dark:text-[#e6e6eb]">{totalConcluidosDia}/{blocosDiaAtivo.length}</strong> (+25 XP cada)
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
                          ? 'bg-orange-700 text-white border-orange-700'
                          : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50 dark:bg-[#0b0b0f] dark:text-[#b4b4c2] dark:border-[#1b1b22] dark:hover:bg-[#15151d]'
                      }`}
                    >
                      {NOMES_DIAS_SEMANA[d].slice(0, 3)}
                    </button>
                  ))}
                </div>
              </div>

              {cronograma.avisosPorDia[diaSelecionado] && (
                <p className="text-xs text-slate-600 dark:text-[#b4b4c2]">{cronograma.avisosPorDia[diaSelecionado]}</p>
              )}
              <ul className="divide-y divide-slate-100 dark:divide-[#1b1b22]">
                {blocosDiaAtivo.map((bloco) => (
                  <BlocoPlano
                    key={bloco.id}
                    bloco={bloco}
                    dataIso={dataSelecionada}
                    concluido={concluido(bloco)}
                    feitoNoApp={feitoNoApp(bloco)}
                    onAbrirTAF={() => setSubAba('TAF')}
                  />
                ))}
              </ul>
            </div>

            {/* Coluna Direita: Matriz de Prioridade Adaptativa das Disciplinas */}
            <aside className="lg:col-span-4 bg-white border border-slate-200 rounded-xl p-5 space-y-4 dark:bg-[#0b0b0f] dark:border-[#1b1b22]">
              <div className="border-b border-slate-100 pb-3 dark:border-[#1b1b22]">
                <h2 className="text-sm font-bold text-slate-900 flex items-center gap-1.5 dark:text-[#e6e6eb]">
                  <TrendingUp className="w-4 h-4 text-orange-700 dark:text-[#f97316]" />
                  Onde você ganha mais pontos
                </h2>
                <p className="text-[11px] text-slate-500 mt-0.5 dark:text-[#9898a6]">
                  Peso da disciplina no edital e o que você ainda erra.
                </p>
              </div>

              <div className="divide-y divide-slate-100 text-xs dark:divide-[#1b1b22]">
                {cronograma.prioridades.slice(0, 8).map((p, idx) => (
                  <div key={p.disciplinaId} className="py-2.5 flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <span className="font-semibold text-slate-900 block truncate dark:text-[#e6e6eb]">
                        {idx + 1}. {p.disciplinaNome}
                      </span>
                      <span className="text-[11px] text-slate-500 block dark:text-[#9898a6]">
                        Peso {p.pesoEdital} ·{' '}
                        {p.taxaAcerto !== null
                          ? `${p.taxaAcerto}% acerto (${p.totalTentativas}q)`
                          : 'Sem questões ainda'}
                      </span>
                    </div>
                    <span
                      className={`font-mono font-bold tabular-nums shrink-0 ${
                        p.taxaAcerto !== null && p.taxaAcerto < 60
                          ? 'text-rose-700 dark:text-rose-300'
                          : p.taxaAcerto !== null && p.taxaAcerto >= 75
                          ? 'text-emerald-700 dark:text-emerald-300'
                          : 'text-orange-700 dark:text-[#f97316]'
                      }`}
                    >
                      {p.scorePrioridade.toLocaleString('pt-BR')} pts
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
          <div className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 dark:bg-[#0b0b0f] dark:border-[#1b1b22]">
            <div className="space-y-1">
              <h2 className="text-base font-bold text-slate-900 dark:text-[#e6e6eb]">
                {avaliacaoTAF.tabela.tituloEdital}
              </h2>
              {avaliacaoTAF.tabela.resumoBanca && (
                <p className="text-xs font-semibold text-slate-600 dark:text-[#b4b4c2]">{avaliacaoTAF.tabela.resumoBanca}</p>
              )}
              {avaliacaoTAF.tabela.fonte ? (
                <p className="text-xs text-slate-600 dark:text-[#b4b4c2]">
                  Índices copiados do{' '}
                  <a href={avaliacaoTAF.tabela.fonte.url} target="_blank" rel="noopener noreferrer" className="font-semibold text-orange-700 underline dark:text-[#f97316]">
                    edital desta carreira
                  </a>
                  . Um edital novo pode mudar os testes: confira antes da prova.
                </p>
              ) : (
                <p className="text-xs text-slate-600 dark:text-[#b4b4c2]">
                  Tabela de treino do app, sem edital desta carreira por trás. Confira no edital os exercícios, a pontuação e a média exigida.
                </p>
              )}
              <div className="text-xs pt-1">
                {avaliacaoTAF.statusGeral === 'APTO_GERAL' && (
                  <span className="font-bold text-emerald-700 inline-flex items-center gap-1.5 dark:text-emerald-300">
                    <Check className="w-4 h-4" /> METAS DE TREINO ATINGIDAS ({avaliacaoTAF.totalAptos}/{avaliacaoTAF.totalExercicios})
                  </span>
                )}
                {avaliacaoTAF.statusGeral === 'EM_EVOLUCAO' && (
                  <span className="font-bold text-amber-700 inline-flex items-center gap-1.5 dark:text-[#facc15]">
                    <AlertTriangle className="w-4 h-4" /> EM EVOLUÇÃO ({avaliacaoTAF.totalAptos}/{avaliacaoTAF.totalExercicios} metas atingidas)
                  </span>
                )}
                {avaliacaoTAF.statusGeral === 'INAPTO_PARCIAL' && (
                  <span className="font-bold text-rose-700 inline-flex items-center gap-1.5 dark:text-rose-300">
                    <AlertTriangle className="w-4 h-4" /> ABAIXO DA REFERÊNCIA ({avaliacaoTAF.totalAptos}/{avaliacaoTAF.totalExercicios} metas atingidas)
                  </span>
                )}
                {avaliacaoTAF.statusGeral === 'SEM_DADOS' && (
                  <span className="text-slate-600 dark:text-[#b4b4c2]">
                    Registre suas marcas para acompanhar as metas desta tabela.
                  </span>
                )}
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <span className="text-xs font-semibold text-slate-600 dark:text-[#b4b4c2]">Tabela:</span>
              <div className="inline-flex rounded-lg border border-slate-200 p-0.5 bg-slate-50 text-xs dark:border-[#1b1b22] dark:bg-[#101016]">
                <button
                  type="button"
                  aria-pressed={estadoTAF.sexo === 'MASCULINO'}
                  onClick={() => { setErroInputTAF(null); definirSexoTAF('MASCULINO'); }}
                  className={`px-3 py-1.5 rounded-md font-semibold transition-colors cursor-pointer ${
                    estadoTAF.sexo === 'MASCULINO'
                      ? 'bg-orange-600 text-white'
                      : 'text-slate-600 hover:text-slate-900 dark:text-[#b4b4c2] dark:hover:text-[#e6e6eb]'
                  }`}
                >
                  Masculino
                </button>
                <button
                  type="button"
                  aria-pressed={estadoTAF.sexo === 'FEMININO'}
                  onClick={() => { setErroInputTAF(null); definirSexoTAF('FEMININO'); }}
                  className={`px-3 py-1.5 rounded-md font-semibold transition-colors cursor-pointer ${
                    estadoTAF.sexo === 'FEMININO'
                      ? 'bg-orange-600 text-white'
                      : 'text-slate-600 hover:text-slate-900 dark:text-[#b4b4c2] dark:hover:text-[#e6e6eb]'
                  }`}
                >
                  Feminino
                </button>
              </div>
            </div>
          </div>

          {erroInputTAF && (
            <div role="alert" className="bg-rose-50 border border-rose-200 text-rose-800 px-4 py-2.5 rounded-lg text-xs font-medium dark:bg-rose-500/12 dark:border-rose-500/35 dark:text-rose-300">
              {erroInputTAF}
            </div>
          )}

          {/* Exercícios de referência */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {avaliacaoTAF.resultados.map((res) => {
              const chave = chaveInputTAF(res.exercicio);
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
                  key={chave}
                  className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between gap-4 dark:bg-[#0b0b0f] dark:border-[#1b1b22]"
                >
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="text-sm font-bold text-slate-900 dark:text-[#e6e6eb]">{res.exercicio.nome}</h3>
                        <p className="text-[11px] text-slate-500 mt-0.5 leading-relaxed dark:text-[#9898a6]">
                          {res.exercicio.observacaoEdital}
                        </p>
                      </div>
                      <span
                        className={`text-[11px] font-bold shrink-0 ${
                          res.status === 'APTO'
                            ? 'text-emerald-700 dark:text-emerald-300'
                            : res.status === 'QUASE_LA'
                            ? 'text-amber-700 dark:text-[#facc15]'
                            : res.status === 'ABAIXO_MINIMO'
                            ? 'text-rose-700 dark:text-rose-300'
                            : 'text-slate-500 dark:text-[#9898a6]'
                        }`}
                      >
                        {res.status === 'APTO'
                          ? 'META ATINGIDA'
                          : res.status === 'QUASE_LA'
                          ? '▲ QUASE LÁ'
                          : res.status === 'ABAIXO_MINIMO'
                          ? '■ ABAIXO'
                          : '○ SEM REGISTRO'}
                      </span>
                    </div>

                    <div className="grid grid-cols-3 gap-2 bg-slate-50 border border-slate-100 rounded-lg p-3 text-xs dark:bg-[#101016] dark:border-[#1b1b22]">
                      <div>
                        <span className="text-[11px] text-slate-500 block dark:text-[#9898a6]">{res.exercicio.menorMelhor ? 'Tempo máximo' : 'Meta mínima'}</span>
                        <strong className="font-mono tabular-nums text-slate-900 dark:text-[#e6e6eb]">
                          {formatarValorTAF(res.minimoExigido, res.exercicio)}
                        </strong>
                      </div>
                      <div>
                        <span className="text-[11px] text-slate-500 block dark:text-[#9898a6]">
                          {res.exercicio.maximoDoEdital ? 'Nota máxima' : avaliacaoTAF.tabela.fonte ? 'Meta com folga' : 'Meta avançada'}
                        </span>
                        <strong className="font-mono tabular-nums text-orange-700 dark:text-[#f97316]">
                          {formatarValorTAF(res.referenciaMaxima, res.exercicio)}
                        </strong>
                      </div>
                      <div>
                        <span className="text-[11px] text-slate-500 block dark:text-[#9898a6]">Sua Marca</span>
                        <strong className="font-mono tabular-nums text-slate-900 dark:text-[#e6e6eb]">
                          {res.ultimoValor !== null
                            ? formatarValorTAF(res.ultimoValor, res.exercicio)
                            : '—'}
                        </strong>
                      </div>
                    </div>

                    <div className="space-y-1">
                      <div className="flex items-center justify-between text-[11px]">
                        <span className="text-slate-600 dark:text-[#b4b4c2]">{res.mensagemDiferenca}</span>
                        <span className="font-mono tabular-nums font-semibold text-slate-800 dark:text-[#dcdce4]">
                          {res.percentualMeta}%
                        </span>
                      </div>
                      <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden border border-slate-200 dark:bg-[#14141c] dark:border-[#1b1b22]">
                        <div
                          className={`h-full rounded-full transition-all ${corBarra}`}
                          style={{ width: `${barraWidth}%` }}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Form rápido de registro */}
                  <div className="pt-3 border-t border-slate-100 flex items-center gap-2 dark:border-[#1b1b22]">
                    <input
                      type="text"
                      inputMode={res.exercicio.unidade === 'REPETICOES' ? 'numeric' : 'decimal'}
                      value={valoresInputTAF[chave] || ''}
                      onChange={(e) =>
                        setValoresInputTAF((prev) => ({
                          ...prev,
                          [chave]: e.target.value,
                        }))
                      }
                      placeholder={`Registrar marca em ${res.exercicio.unidadeLabel}`}
                      aria-label={`Registrar resultado de ${res.exercicio.nome} em ${res.exercicio.unidadeLabel}`}
                      className="min-w-0 min-h-11 flex-1 px-3 py-1.5 text-base sm:text-sm font-mono border border-slate-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-orange-600 dark:border-[#23232c]"
                    />
                    <button
                      type="button"
                      onClick={() => handleSalvarTesteTAF(res.exercicio)}
                      className="min-h-11 px-3 py-1.5 text-xs font-semibold text-white bg-orange-600 hover:bg-orange-700 rounded-lg inline-flex items-center gap-1 cursor-pointer shrink-0"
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
          <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-4 dark:bg-[#0b0b0f] dark:border-[#1b1b22]">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-[#e6e6eb]">
                  Plano Progressivo de Condicionamento (8 Semanas — {concursoAtivo.sigla})
                </h3>
                <p className="text-xs text-slate-500 dark:text-[#9898a6]">
                  Sugestão de treino para ganhar margem sobre as referências da tabela.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setMostrarPlano8Semanas((prev) => !prev)}
                className="px-3.5 py-1.5 text-xs font-semibold text-slate-800 bg-slate-100 hover:bg-slate-200 rounded-lg cursor-pointer dark:text-[#dcdce4] dark:bg-[#14141c] dark:hover:bg-[#23232c]"
              >
                {mostrarPlano8Semanas ? 'Recolher Plano' : 'Ver Plano Completo de 8 Semanas'}
              </button>
            </div>

            {mostrarPlano8Semanas && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2">
                {plano8Semanas.map((sem) => (
                  <div
                    key={sem.semana}
                    className="p-3.5 rounded-lg bg-slate-50 border border-slate-200 space-y-1.5 text-xs dark:bg-[#101016] dark:border-[#1b1b22]"
                  >
                    <div className="flex items-center justify-between">
                      <strong className="text-slate-900 font-mono dark:text-[#e6e6eb]">Semana {sem.semana}</strong>
                      <span className="text-[11px] font-semibold text-orange-700 dark:text-[#f97316]">{sem.fase}</span>
                    </div>
                    <p className="text-[11px] text-slate-600 dark:text-[#b4b4c2]">{sem.foco}</p>
                    <ul className="list-disc pl-4 space-y-0.5 text-[11px] text-slate-700 dark:text-[#cfcfd8]">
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
              <div className="pt-4 border-t border-slate-100 space-y-2 dark:border-[#1b1b22]">
                <h4 className="text-xs font-bold text-slate-800 dark:text-[#dcdce4]">
                  Histórico de Medições ({registrosCarreiraTAF.length})
                </h4>
                <div className="divide-y divide-slate-100 text-xs max-h-56 overflow-y-auto dark:divide-[#1b1b22]">
                  {registrosCarreiraTAF.map((reg) => {
                    const opcoes = exerciciosDoHistorico(concursoAtivo.id, reg.exercicioId);
                    const original = opcoes[0];
                    const { sexo } = reg;
                    const ex = sexo
                      ? opcoes.map((e) => resolverExercicioTAF(e, sexo)).find((e) => marcaTAFCompativel(reg, e)) ?? null
                      : null;
                    return (
                      <div key={reg.id} className="py-2 flex items-center justify-between gap-2">
                        <div>
                          <span className="font-semibold text-slate-800 dark:text-[#dcdce4]">
                            {ex?.nome ?? original?.nome ?? reg.exercicioId}
                          </span>
                          <span className="block text-slate-600 dark:text-[#b4b4c2]">
                            {ex ? (ex.sexo === 'FEMININO' ? 'Feminino' : 'Masculino') : 'Registro antigo sem referência • fora da avaliação'}
                          </span>
                          <span className="text-slate-500 ml-2 font-mono text-[11px] dark:text-[#9898a6]">
                            {new Date(`${reg.dataIso}T12:00:00`).toLocaleDateString('pt-BR')}
                          </span>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="font-mono font-bold tabular-nums text-slate-900 dark:text-[#e6e6eb]">
                            {ex ? formatarValorTAF(reg.valor, ex) : String(reg.valor)}
                          </span>
                          <button
                            type="button"
                            onClick={() => removerTesteTAF(reg.id)}
                            aria-label="Excluir registro TAF"
                            className="text-slate-500 hover:text-rose-600 p-1 cursor-pointer dark:text-[#9898a6]"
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
