import React, { useState, useEffect, useMemo } from 'react';
import { useApp } from '../context/AppContext';
import { calcularProntidaoPreparacao, contarTopicosCumulativosEdital } from '../utils/readiness';
import {
  ROTULOS_TIPO_ERRO,
  calcularMetricasReaisProntidao,
} from '../utils/studyAnalytics';
import {
  Award,
  ArrowRight,
  BookOpenText,
  CalendarClock,
  ChevronDown,
  ListChecks,
  PenTool,
  Scale,
} from 'lucide-react';
import { useProgressoEdital } from '../hooks/useProgressoEdital';
import { PlanoDeHoje } from './painel/PlanoDeHoje';
import { SeusDados } from './painel/SeusDados';
import { MedalIcon } from './MedalIcon';
import { MetasSemanaisCard } from './MetasSemanaisCard';
import { ResumoSemanalCard } from './ResumoSemanalCard';
import { obterDataChaveLocal } from '../utils/engagementEngine';
import type { resumoPainel } from '../utils/resumoPainel';
import { avaliarDesempenhoTAF } from '../utils/tafEngine';
import { calcularEstatisticasEditalVerticalizado } from '../utils/editalLinks';
import { NIVEIS_DEFINICAO } from '../utils/gamification';

declare const __RESUMO_PAINEL__: typeof resumoPainel;

const PerformanceChartsSection = React.lazy(() =>
  import('./PerformanceChartsSection').then(({ PerformanceChartsSection }) => ({ default: PerformanceChartsSection }))
);

function GraficosAoRolar(props: React.ComponentProps<typeof PerformanceChartsSection>) {
  const secao = React.useRef<HTMLDivElement>(null);
  const [visivel, setVisivel] = useState(false);
  useEffect(() => {
    if (!secao.current || typeof IntersectionObserver === 'undefined') {
      setVisivel(true);
      return;
    }
    const observador = new IntersectionObserver(([entrada]) => {
      if (entrada.isIntersecting) {
        setVisivel(true);
        observador.disconnect();
      }
    }, { rootMargin: '200px' });
    observador.observe(secao.current);
    return () => observador.disconnect();
  }, []);

  return (
    <div ref={secao} className="min-h-52">
      {visivel && (
        <React.Suspense fallback={<p role="status">Carregando gráficos…</p>}>
          <PerformanceChartsSection {...props} />
        </React.Suspense>
      )}
    </div>
  );
}

export const PerformanceDashboard: React.FC = () => {
  const {
    concursoAtivo,
    tentativas,
    todasQuestoes,
    estatisticas,
    setAbaAtiva,
    xpTotal,
    nivelUsuario,
    medalhas,
    idsMedalhasRecemDesbloqueadas,
    marcarMedalhasVistas,
    historicoXP,
    progressoLeiSeca,
    historicoDiscursivas,
    estadoTAF,
    itensRevisao,
    setSimuladoPreset,
  } = useApp();

  useEffect(() => {
    if (!idsMedalhasRecemDesbloqueadas.length) return;
    const timer = window.setTimeout(marcarMedalhasVistas, 8500);
    return () => window.clearTimeout(timer);
  }, [idsMedalhasRecemDesbloqueadas, marcarMedalhasVistas]);

  const progresso = useProgressoEdital();

  // Contagem cumulativa restrita aos tópicos do edital ativo (corrige teto de 30% e vazamento entre carreiras)
  const {
    totalTopicosEdital,
    topicosLidos,
    topicosPraticados,
    topicosRevisados,
    topicosDominados,
  } = useMemo(() => {
    const idsTopicosEdital = concursoAtivo.disciplinas.flatMap((d) =>
      d.topicos.map((t) => t.id)
    );
    return contarTopicosCumulativosEdital(idsTopicosEdital, progresso.niveis);
  }, [concursoAtivo, progresso]);

  const metricasReais = useMemo(
    () =>
      calcularMetricasReaisProntidao({
        tentativas,
        todasQuestoes,
        historicoXP,
      }),
    [tentativas, todasQuestoes, historicoXP]
  );

  const prontidao = calcularProntidaoPreparacao({
    totalTopicosEdital,
    topicosLidos,
    topicosPraticados,
    topicosRevisados,
    topicosDominados,
    questoesTotaisResolvidas: estatisticas.totalResolvidas,
    questoesAcertadas: estatisticas.totalAcertos,
    questoesDificeisResolvidas: metricasReais.questoesDificeisResolvidas,
    questoesDificeisAcertadas: metricasReais.questoesDificeisAcertadas,
    simuladosCompletados: metricasReais.simuladosCompletados,
  });

  const resumoAutonomia = useMemo(() => {
    const { cadernos } = __RESUMO_PAINEL__;
    const cadernoCarreira = cadernos.find((c) => c.concursoId === concursoAtivo.id);

    const discursivasCarreira = historicoDiscursivas.filter(
      (h) => h.concursoId === concursoAtivo.id
    );
    const ultimaDiscursiva = discursivasCarreira[0] || historicoDiscursivas[0] || null;

    const resumoTAF = avaliarDesempenhoTAF({
      concursoId: concursoAtivo.id,
      sexo: estadoTAF.sexo,
      registros: estadoTAF.registros,
    });
    const percentualTAF = Math.round(
      (resumoTAF.totalAptos / Math.max(1, resumoTAF.totalExercicios)) * 100
    );

    const statsEdital = calcularEstatisticasEditalVerticalizado(concursoAtivo, progresso.mapa);

    return {
      cadernoCarreira,
      totalDiscursivas: historicoDiscursivas.length,
      ultimaDiscursiva,
      percentualTAF,
      statsEdital,
    };
  }, [concursoAtivo, historicoDiscursivas, estadoTAF, progresso]);

  const { cadernoCarreira, statsEdital, percentualTAF, totalDiscursivas, ultimaDiscursiva } = resumoAutonomia;
  const artigosLidos = progressoLeiSeca.artigosLidos.length;
  const acerto = estatisticas.totalResolvidas > 0
    ? Math.round((estatisticas.totalAcertos / estatisticas.totalResolvidas) * 100)
    : 0;
  const indicadores = [
    {
      rotulo: 'Edital estudado',
      valor: `${prontidao.coberturaEditalPercentual}%`,
      detalhe: `${topicosLidos} de ${totalTopicosEdital} tópicos lidos`,
      percentual: prontidao.coberturaEditalPercentual,
      cor: 'bg-slate-900',
    },
    {
      rotulo: 'Acerto',
      valor: `${acerto}%`,
      detalhe: `${estatisticas.totalAcertos} de ${estatisticas.totalResolvidas} questões`,
      percentual: acerto,
      cor: 'bg-emerald-600',
    },
    {
      rotulo: 'Revisão',
      valor: `${prontidao.estabilidadeRetencao}%`,
      detalhe: 'dos tópicos revisados',
      percentual: prontidao.estabilidadeRetencao,
      cor: 'bg-orange-600',
    },
    {
      rotulo: 'Tempo por questão',
      valor: `${estatisticas.tempoMedioSegundos}s`,
      detalhe: 'mire em até 120s',
      percentual: (estatisticas.tempoMedioSegundos / 180) * 100,
      cor: estatisticas.tempoMedioSegundos <= 120 ? 'bg-emerald-600' : 'bg-amber-600',
    },
  ];
  const atalhos = [
    {
      rotulo: 'Edital verticalizado',
      detalhe: `${statsEdital.percentualGeral}% de ${statsEdital.totalSubitens} itens`,
      Icone: ListChecks,
      abrir: () => setAbaAtiva('edital'),
    },
    {
      rotulo: 'Lei Seca',
      detalhe: artigosLidos === 1 ? '1 artigo lido' : `${artigosLidos} artigos lidos`,
      Icone: Scale,
      abrir: () => setAbaAtiva('lei-seca'),
    },
    {
      rotulo: cadernoCarreira ? 'Caso com texto longo' : 'Simulado do edital',
      detalhe: cadernoCarreira
        ? `${cadernoCarreira.totalItens} questões do mesmo caso`
        : `${concursoAtivo.regrasPontuacao.totalQuestoes} questões, ${concursoAtivo.banca}`,
      Icone: BookOpenText,
      abrir: () => {
        if (cadernoCarreira) setSimuladoPreset({ cadernoCompletoId: cadernoCarreira.id });
        setAbaAtiva('simulado');
      },
    },
    {
      rotulo: 'Discursivas',
      detalhe: ultimaDiscursiva
        ? `Última nota: ${ultimaDiscursiva.notaFinal}/${ultimaDiscursiva.pesoMaximo}`
        : `${totalDiscursivas} salvas`,
      Icone: PenTool,
      abrir: () => setAbaAtiva('discursiva'),
    },
    concursoAtivo.semTaf
      ? { rotulo: 'Cronograma', detalhe: 'O que estudar em cada dia', Icone: CalendarClock, abrir: () => setAbaAtiva('cronograma') }
      : { rotulo: 'TAF', detalhe: `${percentualTAF}% das marcas mínimas`, Icone: CalendarClock, abrir: () => setAbaAtiva('cronograma') },
  ];

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs text-slate-600">
          {concursoAtivo.nome} · {concursoAtivo.cargo}
        </p>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 mt-0.5">Painel</h1>
      </div>

      <PlanoDeHoje />

      <nav aria-label="Acesso rápido" className="grid grid-cols-2 lg:grid-cols-5 gap-3">
        {atalhos.map(({ rotulo, detalhe, Icone, abrir }) => (
          <button
            key={rotulo}
            type="button"
            onClick={abrir}
            className="text-left bg-white border border-slate-200 hover:border-slate-400 rounded-xl p-4 transition-colors cursor-pointer"
          >
            <Icone className="w-4 h-4 text-slate-700" />
            <span className="block text-sm font-semibold text-slate-900 mt-2">{rotulo}</span>
            <span className="block text-xs text-slate-600 mt-0.5 tabular-nums">{detalhe}</span>
          </button>
        ))}
      </nav>

      <section className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-5">
        <div>
          <h2 className="text-lg font-bold text-slate-900">Prontidão para a prova</h2>
          <p className="mt-1 flex flex-wrap items-baseline gap-x-3">
            <span className="text-4xl font-extrabold text-slate-900 tabular-nums">{prontidao.indiceGeralProntidao.toLocaleString('pt-BR')}%</span>
            <span className="text-sm font-semibold text-orange-700 dark:text-[#facc15]">{prontidao.nivelClassificacao}</span>
          </p>
          <p className="text-sm text-slate-600 mt-2 max-w-[72ch]">
            {estatisticas.totalResolvidas < 20
              ? 'O índice começa a dizer algo depois das primeiras 20 questões. Até lá, siga o plano de hoje.'
              : prontidao.diagnosticoPedagogico}
          </p>
        </div>

        <dl className="grid grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
          {indicadores.map(({ rotulo, valor, detalhe, percentual, cor }) => (
            <div key={rotulo} className="bg-slate-50 p-3.5 rounded-lg border border-slate-200">
              <dt className="text-slate-600">{rotulo}</dt>
              <dd>
                <span className="block text-lg font-bold text-slate-900 tabular-nums">{valor}</span>
                <span className="block w-full bg-slate-200 h-1.5 rounded-full overflow-hidden my-1.5">
                  <span className={`block h-full rounded-full ${cor}`} style={{ width: `${Math.min(100, percentual)}%` }} />
                </span>
                <span className="text-slate-600 tabular-nums">{detalhe}</span>
              </dd>
            </div>
          ))}
        </dl>

        <p className="text-xs text-slate-600 tabular-nums">
          {estatisticas.horasEstudoEstimadas.toLocaleString('pt-BR')} h de estudo · {topicosDominados} de {totalTopicosEdital} tópicos dominados ·{' '}
          {estatisticas.pontosLiquidosEstimados} pontos líquidos
          {concursoAtivo.regrasPontuacao.temPenalizacaoErro && ' (cada erro anula um acerto)'}. O índice mede seu estudo no app
          e não garante aprovação.
        </p>
      </section>

      <MetasSemanaisCard />

      {tentativas.length > 0 && (
        <ResumoSemanalCard
          tentativas={tentativas}
          historicoXP={historicoXP}
          revisoesPendentes={itensRevisao.filter((i) => i.proximaRevisaoData <= obterDataChaveLocal()).length}
          onIrParaAba={(aba) => setAbaAtiva(aba)}
        />
      )}

      {estatisticas.totalErros > 0 && (
        <section className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-lg font-bold text-slate-900">Por que você erra</h2>
            <button
              type="button"
              onClick={() => setAbaAtiva('caderno-erros')}
              className="px-3 py-2 text-xs font-semibold text-slate-800 border border-slate-300 rounded-lg hover:bg-slate-50 inline-flex items-center gap-1.5 cursor-pointer"
            >
              Abrir caderno de erros <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
          <div className="space-y-2.5 text-xs">
            {(() => {
              const entradas = Object.entries(estatisticas.distribuicaoErros).sort(
                (a, b) => b[1] - a[1]
              );
              const maxOcorrencia = Math.max(1, ...entradas.map(([, q]) => q));
              const totalOcorrencias = entradas.reduce((acc, [, q]) => acc + q, 0);
              return entradas.map(([tipo, qtd]) => {
                const pct = totalOcorrencias > 0 ? Math.round((qtd / totalOcorrencias) * 100) : 0;
                const largura = qtd > 0 ? Math.max(6, Math.round((qtd / maxOcorrencia) * 100)) : 0;
                return (
                  <div key={tipo} className="space-y-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className={qtd > 0 ? 'text-slate-800 dark:text-[#e6e6eb] font-medium' : 'text-slate-400 dark:text-[#848494]'}>
                        {ROTULOS_TIPO_ERRO[tipo as keyof typeof ROTULOS_TIPO_ERRO] || tipo}
                      </span>
                      <span className="font-bold font-mono text-slate-900 dark:text-[#e6e6eb] tabular-nums whitespace-nowrap">
                        {qtd} {totalOcorrencias > 0 && qtd > 0 ? `(${pct}%)` : ''}
                      </span>
                    </div>
                    <div className="w-full h-1.5 rounded-full bg-slate-100 dark:bg-[#1a1a22] overflow-hidden">
                      {largura > 0 && (
                        <div
                          className="h-full rounded-full bg-orange-500"
                          style={{ width: `${largura}%` }}
                        />
                      )}
                    </div>
                  </div>
                );
              });
            })()}
          </div>
        </section>
      )}

      {tentativas.length > 0 && (
        <GraficosAoRolar
          tentativas={tentativas}
          todasQuestoes={todasQuestoes}
          onIrParaQuestoes={() => setAbaAtiva('questoes')}
          onIrParaCadernoErros={() => setAbaAtiva('caderno-erros')}
        />
      )}

      <div className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 pb-5">
          <div className="flex items-start gap-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-slate-900 to-orange-950 dark:from-orange-600 dark:to-amber-500 text-white dark:text-zinc-950 flex flex-col items-center justify-center font-extrabold shadow-sm shrink-0">
              <span className="text-[11px] uppercase font-semibold text-orange-200 dark:text-zinc-900 tracking-wider">Nível</span>
              <span className="text-xl tabular-nums leading-none">{nivelUsuario.nivel}</span>
            </div>
            <div>
              <div className="flex flex-wrap items-baseline gap-2">
                <h2 className="text-lg font-bold text-slate-900">{nivelUsuario.titulo}</h2>
                <span
                  key={xpTotal}
                  className="text-xs font-semibold font-mono text-emerald-700 dark:text-emerald-400 tabular-nums inline-block animate-xp-bump"
                >
                  · {xpTotal.toLocaleString('pt-BR')} XP
                </span>
              </div>
            </div>
          </div>

        </div>

        {/* Trilha de Patentes Militares & Progresso */}
        {(() => {
          const proxNivel = NIVEIS_DEFINICAO.find((n) => n.nivel === nivelUsuario.nivel + 1);
          const faltaXP = Math.max(0, nivelUsuario.xpProximoNivel - nivelUsuario.xpAtual);
          return (
            <div className="space-y-4">
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs font-semibold text-slate-700">
                  <span>
                    {proxNivel
                      ? `Promoção para ${proxNivel.titulo} (Patente ${proxNivel.nivel}/12)`
                      : 'Patente Máxima: Coronel'}
                  </span>
                  <span className="tabular-nums font-mono text-orange-700 dark:text-[#facc15]">
                    {nivelUsuario.progressoNivelPercentual}%
                  </span>
                </div>
                <div className="w-full bg-slate-100 dark:bg-[#1b1b22] h-2.5 rounded-full overflow-hidden border border-slate-200 dark:border-[#23232c]">
                  <div
                    className="bg-gradient-to-r from-orange-600 via-amber-500 to-yellow-400 h-full rounded-full progress-fill"
                    style={{ width: `${Math.min(100, Math.max(0, nivelUsuario.progressoNivelPercentual))}%` }}
                  />
                </div>
                <div className="flex justify-between text-[11px] text-slate-500 dark:text-[#9898a6] tabular-nums">
                  <span>{nivelUsuario.titulo} ({nivelUsuario.xpMinimoNivelAtual.toLocaleString('pt-BR')} XP)</span>
                  <span>
                    {proxNivel
                      ? `${proxNivel.titulo} (${proxNivel.xpMin.toLocaleString('pt-BR')} XP · faltam ${faltaXP.toLocaleString('pt-BR')} XP)`
                      : `${nivelUsuario.xpProximoNivel.toLocaleString('pt-BR')} XP`}
                  </span>
                </div>
              </div>
            </div>
          );
        })()}

        <details className="group" open={idsMedalhasRecemDesbloqueadas.length > 0 || undefined}>
          <summary className="list-none [&::-webkit-details-marker]:hidden flex items-center justify-between gap-3 py-1 cursor-pointer">
            <span className="text-sm font-semibold text-slate-900 flex items-center gap-2">
              <Award className="w-4 h-4 text-amber-600" />
              Patentes e medalhas ({medalhas.filter((m) => m.desbloqueada).length} de {medalhas.length})
            </span>
            <ChevronDown className="w-4 h-4 text-slate-600 group-open:rotate-180 transition-transform" />
          </summary>
          <div className="pt-3 space-y-4">
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-1.5">
            {NIVEIS_DEFINICAO.map((patente) => {
              const alcancada = nivelUsuario.nivel > patente.nivel;
              const atual = nivelUsuario.nivel === patente.nivel;
              return (
                <div
                  key={patente.nivel}
                  className={`px-2 py-1.5 rounded-lg border text-[11px] leading-tight transition-colors ${
                    atual
                      ? 'bg-slate-900 dark:bg-orange-600 text-white border-slate-900 dark:border-orange-500 font-bold shadow-xs animate-badge-pop'
                      : alcancada
                      ? 'bg-emerald-50 dark:bg-emerald-950/35 text-emerald-900 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800/50 font-semibold'
                      : 'bg-slate-50 dark:bg-[#101016] text-slate-500 dark:text-[#848494] border-slate-200 dark:border-[#1e1e28]'
                  }`}
                >
                  <div className="font-mono tabular-nums">#{patente.nivel}</div>
                  <div className="truncate">{patente.titulo}</div>
                </div>
              );
            })}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {medalhas.map((medalha, idx) => {
              const progresso = Math.min(
                100,
                Math.round((medalha.progressoAtual / Math.max(1, medalha.metaProgresso)) * 100)
              );
              const recemDesbloqueada = idsMedalhasRecemDesbloqueadas.includes(medalha.id);

              return (
                <div
                  key={medalha.id}
                  style={
                    recemDesbloqueada
                      ? { animationDelay: `${Math.min(idx * 45, 220)}ms` }
                      : undefined
                  }
                  className={`p-4 rounded-xl border transition-all text-xs flex flex-col justify-between card-interactive ${
                    medalha.desbloqueada
                      ? `bg-gradient-to-br from-emerald-50/70 to-white dark:from-orange-950/35 dark:to-[#111115] border-emerald-300 dark:border-amber-500/50 shadow-xs ring-1 ring-emerald-200/50 dark:ring-orange-500/30 ${
                          recemDesbloqueada ? 'medal-sheen-layer animate-medal-unlock ring-2 ring-amber-400/70 dark:ring-amber-400/60' : ''
                        }`
                      : 'bg-slate-50/70 dark:bg-[#0e0e14] border-slate-200 dark:border-[#1e1e28] hover:border-slate-300 dark:hover:border-[#2e2e3d]'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-transform duration-200 ${
                        medalha.desbloqueada
                          ? `bg-amber-50 dark:bg-amber-950/60 text-amber-600 dark:text-[#facc15] border border-amber-300 dark:border-amber-500/60 ${
                              recemDesbloqueada ? 'animate-badge-pop' : ''
                            }`
                          : 'bg-slate-200 dark:bg-[#191922] text-slate-400 dark:text-[#5c5c6c] border border-slate-300 dark:border-[#252532] opacity-70'
                      }`}
                    >
                      <MedalIcon nomeIcone={medalha.icone} desbloqueada={medalha.desbloqueada} />
                    </div>
                    <div className="space-y-0.5 flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <span className={`font-bold truncate ${medalha.desbloqueada ? 'text-slate-900 dark:text-[#f4f4f6]' : 'text-slate-600 dark:text-[#a7a7b5]'}`}>
                          {medalha.titulo}
                        </span>
                        <span className="text-[11px] font-bold font-mono tabular-nums text-orange-700 dark:text-[#facc15] shrink-0">
                          +{medalha.xpRecompensa} XP
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-500 dark:text-[#9898a6] leading-snug line-clamp-2">
                        {medalha.descricao}
                      </p>
                    </div>
                  </div>

                  <div className="mt-3 pt-2.5 border-t border-slate-100 dark:border-[#1e1e28] flex flex-col gap-1.5">
                    {medalha.desbloqueada ? (
                      <div className="flex items-center justify-between text-[11px] text-emerald-800 dark:text-emerald-400 font-semibold">
                        <span className="inline-flex items-center gap-1.5">
                          <span>✓ Desbloqueada</span>
                          {recemDesbloqueada && (
                            <span className="text-amber-700 dark:text-[#facc15] font-bold">· Nova</span>
                          )}
                        </span>
                        {medalha.dataDesbloqueio && (
                          <span className="text-slate-400 dark:text-[#848494] font-normal tabular-nums">
                            {new Date(medalha.dataDesbloqueio).toLocaleDateString('pt-BR')}
                          </span>
                        )}
                      </div>
                    ) : (
                      <>
                        <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-[#9898a6]">
                          <span className="tabular-nums">Progresso: {medalha.progressoAtual}/{medalha.metaProgresso}</span>
                          <span className="font-mono tabular-nums text-slate-700 dark:text-[#dcdce4] font-semibold">{progresso}%</span>
                        </div>
                        <div className="w-full bg-slate-200 dark:bg-[#1a1a24] h-1.5 rounded-full overflow-hidden">
                          <div
                            className="bg-orange-600 dark:bg-orange-500 h-full rounded-full progress-fill"
                            style={{ width: `${progresso}%` }}
                          />
                        </div>
                      </>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
          </div>
        </details>

        {/* Histórico Recente de XP */}
        {historicoXP.length > 0 && (
          <div className="pt-3 border-t border-slate-100 dark:border-[#1e1e28] space-y-2">
            <span className="font-bold text-slate-900 dark:text-[#e6e6eb] text-xs block">XP recente</span>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
              {historicoXP.slice(0, 6).map((item, idx) => (
                <div
                  key={item.id}
                  style={{ animationDelay: `${Math.min(idx * 35, 175)}ms` }}
                  className="p-2.5 bg-slate-50 dark:bg-[#101016] rounded-lg border border-slate-100 dark:border-[#1e1e28] text-xs flex items-center justify-between gap-2 animate-fade-slide-up transition-colors hover:border-amber-300/70 dark:hover:border-amber-500/40"
                >
                  <div className="truncate min-w-0">
                    <span className="font-medium text-slate-800 dark:text-[#e6e6eb] block truncate">{item.descricao}</span>
                    <span className="text-[11px] text-slate-400 dark:text-[#848494] tabular-nums">
                      {new Date(item.data).toLocaleDateString('pt-BR')}
                    </span>
                  </div>
                  <span className="font-bold text-emerald-700 dark:text-[#facc15] font-mono tabular-nums text-xs shrink-0">
                    +{item.pontosXP} XP
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <SeusDados />
    </div>
  );
};
