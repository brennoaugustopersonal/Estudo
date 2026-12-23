import React, { useEffect, useMemo, useState } from 'react';
import { AvisoSituacao } from './AvisoSituacao';
import { useApp } from '../context/AppContext';
import { resolverPerfilBanca } from '../data/bancasPerfil';
import {
  SUBITEM_PADRAO,
  calcularEstatisticasEditalVerticalizado,
  gerarChaveSubitemEdital,
  indexarTreinoEdital,
  resolverTreinoEdital,
  resolverLinksTopicoEdital,
} from '../utils/editalLinks';
import {
  calcularDominioDisciplinasEdital,
  calcularProximosPassosEdital,
  calcularTrilhaProgressaoEdital,
} from '../utils/bancaEditalIntelligence';
import { CompararEditais } from './edital/CompararEditais';
import { useProgressoEdital } from '../hooks/useProgressoEdital';
import type { NivelTopico } from '../utils/progressoEdital';
import { calcularIncidenciaEdital } from '../utils/incidenciaEdital';
import { rotuloRefLei } from '../utils/leiSecaAcervo';
import { rotuloTreino } from '../utils/treinoAula';
import type { CampoChecklistEdital } from '../types/autonomy';
import {
  ExternalLink,
  CheckCircle2,
  BookOpen,
  Scale,
  HelpCircle,
  Search,
  ChevronDown,
  ChevronUp,
  StickyNote,
  X,
  ArrowRight,
} from 'lucide-react';

type FiltroEdital = 'TODOS' | 'PENDENTES' | 'MAIS_COBRADOS' | 'CONCLUIDOS';

const COLUNAS_CHECKLIST: { campo: CampoChecklistEdital; sigla: string; titulo: string }[] = [
  { campo: 'teoria', sigla: 'Teoria', titulo: 'Aula ou teoria estudada' },
  { campo: 'leiSeca', sigla: 'Lei', titulo: 'Artigos lidos' },
  { campo: 'questoes', sigla: 'Questões', titulo: 'Questões do assunto resolvidas' },
  { campo: 'revisao1', sigla: '1ª rev.', titulo: 'Primeira revisão' },
  { campo: 'revisao2', sigla: '2ª rev.', titulo: 'Segunda revisão' },
];

const ROTULO_NIVEL: Record<NivelTopico, string> = {
  LIDO: 'Aula concluída',
  PRATICADO: 'Praticado',
  REVISADO: 'Revisado',
  DOMINADO: 'Dominado: 80% ou mais de acerto',
};

/** Sites que guardam o PDF do edital, mas não são do órgão nem da banca. */
const COPIAS_DE_EDITAL = /qconcursos|cloudfront|direcaoconcursos|jcconcursos|vestibulandoweb|agrobase/;

export const EditalMatrixView: React.FC = () => {
  const {
    concursoAtivo,
    todasQuestoes,
    bancoQuestoesCarregando,
    tentativas,
    editalVerticalizado,
    alternarCheckEditalSubitem,
    salvarNotaEditalSubitem,
    abrirTeoriaTopico,
    abrirQuestoesComFiltro,
    abrirLeiSecaComFiltro,
    setAbaAtiva,
  } = useApp();

  const [visao, setVisao] = useState<'edital' | 'compartilhada'>('edital');
  const [termoBusca, setTermoBusca] = useState('');
  const [filtro, setFiltro] = useState<FiltroEdital>('TODOS');
  const [disciplinasRecolhidas, setDisciplinasRecolhidas] = useState<Record<string, boolean>>({});
  const [notaAbertaChave, setNotaAbertaChave] = useState<string | null>(null);
  const [rascunhoNota, setRascunhoNota] = useState('');

  const indiceTreino = useMemo(
    () => indexarTreinoEdital(concursoAtivo.id, todasQuestoes),
    [concursoAtivo.id, todasQuestoes]
  );

  const totalTreino = concursoAtivo.disciplinas.reduce((soma, disc) => soma + disc.questoesQtd, 0);

  const botaoTreino = (topicoId: string, topicoTitulo: string, disciplinaId: string, teoriaTopicoId?: string) => {
    const treino = resolverTreinoEdital(indiceTreino, topicoId, disciplinaId, teoriaTopicoId);
    if (!treino) {
      return <span className="text-xs">{bancoQuestoesCarregando ? 'Carregando questões…' : 'Sem questões para esta disciplina na carreira.'}</span>;
    }
    return (
      <button
        type="button"
        onClick={() =>
          abrirQuestoesComFiltro({
            concursoId: concursoAtivo.id,
            disciplinaId: treino.topicosIds ? undefined : disciplinaId,
            topicosIds: treino.topicosIds,
            topicoNome: topicoTitulo,
          })
        }
        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border text-xs font-semibold cursor-pointer max-w-xs text-left"
      >
        <HelpCircle className="w-3.5 h-3.5 shrink-0" />
        {treino.topicosIds ? `Praticar · ${rotuloTreino(treino)}` : `Treino geral · ${treino.nome}`}
      </button>
    );
  };

  const progresso = useProgressoEdital();

  const statsEdital = useMemo(
    () => calcularEstatisticasEditalVerticalizado(concursoAtivo, progresso.mapa),
    [concursoAtivo, progresso.mapa]
  );

  const dominioDisciplinas = useMemo(
    () => calcularDominioDisciplinasEdital(concursoAtivo, todasQuestoes, tentativas),
    [concursoAtivo, todasQuestoes, tentativas]
  );

  const incidencia = useMemo(
    () => calcularIncidenciaEdital(concursoAtivo, todasQuestoes),
    [concursoAtivo, todasQuestoes]
  );
  const provasContadas = incidencia.banca ? `provas oficiais ${incidencia.banca}` : 'provas oficiais do acervo';
  const maisCobrado = (topicoId: string) => incidencia.porTopico[topicoId] >= incidencia.corteMaisCobrados;

  const proximosPassos = useMemo(
    () => calcularProximosPassosEdital(concursoAtivo, progresso.mapa, dominioDisciplinas, 3, incidencia.porTopico),
    [concursoAtivo, progresso.mapa, dominioDisciplinas, incidencia]
  );

  const trilhaProgressao = useMemo(
    () =>
      calcularTrilhaProgressaoEdital(
        concursoAtivo,
        progresso.mapa,
        dominioDisciplinas,
        todasQuestoes,
        tentativas
      ),
    [concursoAtivo, progresso.mapa, dominioDisciplinas, todasQuestoes, tentativas]
  );

  const disciplinasFiltradas = useMemo(() => {
    const buscaNorm = termoBusca
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .trim()
      .toLowerCase();

    return concursoAtivo.disciplinas
      .map((disc) => {
        const topicos = disc.topicos.filter((topico) => {
          if (filtro === 'MAIS_COBRADOS' && !(incidencia.porTopico[topico.id] >= incidencia.corteMaisCobrados)) {
            return false;
          }

          if (filtro === 'CONCLUIDOS') {
            const todosCompletos = topico.subitens.every((_, idx) => {
              const p = progresso.mapa[gerarChaveSubitemEdital(concursoAtivo.id, topico.id, idx)];
              return Boolean(p?.teoria && p?.questoes);
            });
            if (!todosCompletos) return false;
          }

          if (filtro === 'PENDENTES') {
            const possuiPendencia = topico.subitens.some((_, idx) => {
              const p = progresso.mapa[gerarChaveSubitemEdital(concursoAtivo.id, topico.id, idx)];
              return !(p?.teoria && p?.questoes);
            });
            if (!possuiPendencia) return false;
          }

          if (buscaNorm) {
            const textoAlvo = `${disc.nome} ${topico.nome} ${topico.subitens.join(' ')}`
              .normalize('NFD')
              .replace(/[\u0300-\u036f]/g, '')
              .toLowerCase();
            if (!textoAlvo.includes(buscaNorm)) return false;
          }

          return true;
        });

        return { ...disc, topicos };
      })
      .filter((disc) => disc.topicos.length > 0);
  }, [concursoAtivo, termoBusca, filtro, progresso.mapa, incidencia]);

  useEffect(() => {
    const mapa: Record<string, boolean> = {};
    concursoAtivo.disciplinas.forEach((d) => {
      mapa[d.id] = true;
    });
    setDisciplinasRecolhidas(mapa);
    setTermoBusca('');
    setFiltro('TODOS');
    setNotaAbertaChave(null);
  }, [concursoAtivo.id]);

  const alternarDisciplina = (discId: string) => {
    setDisciplinasRecolhidas((prev) => ({
      ...prev,
      [discId]: !prev[discId],
    }));
  };

  const expandirTodas = () => setDisciplinasRecolhidas({});
  const recolherTodas = () => {
    const mapa: Record<string, boolean> = {};
    concursoAtivo.disciplinas.forEach((d) => {
      mapa[d.id] = true;
    });
    setDisciplinasRecolhidas(mapa);
  };

  const abrirEditorNota = (chave: string) => {
    if (notaAbertaChave === chave) {
      setNotaAbertaChave(null);
      return;
    }
    setNotaAbertaChave(chave);
    setRascunhoNota(editalVerticalizado[chave]?.nota || '');
  };

  return (
    <div className="space-y-6">
      {/* Cabeçalho & Alternância de Visão */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-200 dark:border-[#1b1b22]">
        <div>
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 mb-1 dark:text-[#9898a6]">
            <span>{concursoAtivo.orgao}</span>
            <span aria-hidden="true">·</span>
            <span>Banca {concursoAtivo.banca}</span>
            {concursoAtivo.anoReferencia && (
              <>
                <span aria-hidden="true">·</span>
                <span>Edital de {concursoAtivo.anoReferencia}</span>
              </>
            )}
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-[#e6e6eb]">
            {visao === 'edital'
              ? `Edital: ${concursoAtivo.cargo}`
              : `Outros concursos parecidos com ${concursoAtivo.sigla}`}
          </h1>
        </div>

        <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg shrink-0 self-start md:self-auto dark:bg-[#14141c]">
          <button
            type="button"
            aria-pressed={visao === 'edital'}
            onClick={() => setVisao('edital')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
              visao === 'edital' ? 'bg-white text-slate-900 shadow-xs font-semibold dark:bg-[#0b0b0f] dark:text-[#e6e6eb]' : 'text-slate-600 hover:text-slate-900 dark:text-[#b4b4c2] dark:hover:text-[#e6e6eb]'
            }`}
          >
            Meu edital
          </button>
          <button
            type="button"
            aria-pressed={visao === 'compartilhada'}
            onClick={() => setVisao('compartilhada')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
              visao === 'compartilhada'
                ? 'bg-white text-slate-900 shadow-xs font-semibold dark:bg-[#0b0b0f] dark:text-[#e6e6eb]'
                : 'text-slate-600 hover:text-slate-900 dark:text-[#b4b4c2] dark:hover:text-[#e6e6eb]'
            }`}
          >
            Comparar carreiras
          </button>
        </div>
      </div>

      {visao === 'edital' ? (
        <div className="space-y-6">
          {/* Painel de Metadados + Progresso Verticalizado */}
          <div className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 shadow-xs space-y-5 dark:bg-[#0b0b0f] dark:border-[#1b1b22]">
            {/* Linha 1: Barra de Progresso Horizontal e Contadores dos 5 Pilares */}
            <div className="space-y-2.5">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div className="flex items-baseline gap-2.5">
                  <span
                    data-testid="edital-percentual-total"
                    className="text-3xl font-extrabold text-slate-900 tabular-nums dark:text-[#e6e6eb]"
                  >
                    {statsEdital.percentualGeral}%
                  </span>
                  <span className="text-xs sm:text-sm font-semibold text-slate-600 dark:text-[#b4b4c2]">
                    do edital cumprido, em {statsEdital.totalSubitens} itens
                  </span>
                </div>
              </div>

              <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden border border-slate-200 dark:bg-[#14141c] dark:border-[#1b1b22]">
                <div
                  className="bg-orange-600 h-full rounded-full transition-all duration-300"
                  style={{ width: `${statsEdital.percentualGeral}%` }}
                />
              </div>

              <dl className="grid grid-cols-3 sm:grid-cols-5 gap-x-4 gap-y-3 pt-2 text-xs">
                {(
                  [
                    ['Teoria', statsEdital.subitensComTeoria],
                    ['Lei Seca', statsEdital.subitensComLeiSeca],
                    ['Questões', statsEdital.subitensComQuestoes],
                    ['1ª revisão', statsEdital.subitensComRev1],
                    ['2ª revisão', statsEdital.subitensComRev2],
                  ] as const
                ).map(([rotulo, feitos]) => (
                  <div key={rotulo}>
                    <dt className="text-slate-600">{rotulo}</dt>
                    <dd className="font-bold text-slate-900 tabular-nums">{feitos} de {statsEdital.totalSubitens}</dd>
                  </div>
                ))}
              </dl>
              <p className="text-xs text-slate-600 pt-1">
                Aula concluída, 5 questões do assunto e artigos lidos marcam os itens sozinhos. O que você estudou fora do app, marque à mão.
              </p>
            </div>

            {(concursoAtivo.situacao || concursoAtivo.modeloReferencia || concursoAtivo.observacaoEdital) && (
              <div className="-mx-5 -mb-5 sm:-mx-6 sm:-mb-6 rounded-b-xl overflow-hidden divide-y divide-amber-200 border-t border-amber-200 dark:divide-amber-400/25 dark:border-amber-400/25">
                <AvisoSituacao situacao={concursoAtivo.situacao} className="px-5 sm:px-6 py-4" />
                {concursoAtivo.modeloReferencia && (
                  <div role="note" className="bg-amber-50/70 px-5 sm:px-6 py-4 text-xs text-amber-900 leading-relaxed dark:bg-amber-400/10 dark:text-[#facc15]">
                    <strong className="font-semibold">Modelo de referência. </strong>
                    {concursoAtivo.modeloReferencia}
                  </div>
                )}
                {concursoAtivo.observacaoEdital && (
                  <div role="note" className="bg-amber-50/70 px-5 sm:px-6 py-4 text-xs text-amber-900 leading-relaxed dark:bg-amber-400/10 dark:text-[#facc15]">
                    <strong className="font-semibold">Sobre este edital: </strong>
                    {concursoAtivo.observacaoEdital}
                  </div>
                )}
              </div>
            )}
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs space-y-3.5 dark:bg-[#0b0b0f] dark:border-[#1b1b22]">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                                  <h2 className="text-lg font-bold text-slate-900 dark:text-[#e6e6eb]">
                  O que estudar agora
                </h2>
              </div>
            </div>

            {proximosPassos.length === 0 ? (
              <p className="text-xs text-emerald-700 dark:text-emerald-400">
                Nenhuma ação sugerida agora. Confira suas revisões e seu desempenho nas questões.
              </p>
            ) : (
              <ul className="divide-y divide-slate-100">
                {proximosPassos.map((passo) => (
                  <li
                    key={`${passo.disciplinaId}-${passo.topicoId}`}
                    className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-slate-900">{passo.topicoNome.replace(/^\d+\.\s*/, '')}</p>
                      <p className="text-slate-600 mt-0.5">
                        {passo.disciplinaNome} · {passo.motivo}
                        {passo.questoesOficiais > 0 && ` Caiu ${passo.questoesOficiais} ${passo.questoesOficiais === 1 ? 'vez' : 'vezes'} nas ${provasContadas}.`}
                      </p>
                    </div>

                    {passo.acaoRecomendada === 'questoes' ? (
                      botaoTreino(passo.topicoId, passo.topicoNome, passo.questoesDisciplinaId || passo.disciplinaId, passo.teoriaTopicoId)
                    ) : (
                      <button
                        type="button"
                        onClick={() => {
                          if (passo.acaoRecomendada === 'teoria' && passo.teoriaModuloId) {
                            abrirTeoriaTopico(passo.teoriaModuloId, passo.teoriaTopicoId);
                          } else if (passo.leis[0]) {
                            abrirLeiSecaComFiltro({ leiId: passo.leis[0].id, artigo: passo.leis[0].artigo });
                          }
                        }}
                        className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold bg-slate-900 text-white hover:bg-orange-700 dark:bg-orange-700 shrink-0 cursor-pointer"
                      >
                        {passo.acaoRecomendada === 'teoria' ? 'Estudar aula' : `Ler ${rotuloRefLei(passo.leis[0])}`}
                        <ArrowRight className="w-3 h-3" />
                      </button>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="space-y-2">
            <details className="group bg-white border border-slate-200 rounded-xl">
              <summary className="list-none [&::-webkit-details-marker]:hidden px-5 py-3.5 flex items-center justify-between gap-3 cursor-pointer text-sm font-semibold text-slate-900">
                Sobre a prova e como a banca cobra
                <ChevronDown className="w-4 h-4 text-slate-600 shrink-0 group-open:rotate-180 transition-transform" />
              </summary>
              <div className="px-5 pb-5 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs text-slate-600 dark:border-[#1b1b22] dark:text-[#b4b4c2]">
                  <div className="min-w-0">
                    <span className="text-slate-500 block mb-0.5 dark:text-[#9898a6]">Escolaridade e vagas</span>
                    <span className="font-semibold text-slate-900 block leading-snug">{concursoAtivo.escolaridade}</span>
                    {concursoAtivo.totalVagas && <span className="mt-0.5 block">{concursoAtivo.totalVagas}</span>}
                  </div>
                  {concursoAtivo.remuneracao && (
                    <div className="min-w-0">
                      <span className="text-slate-500 block mb-0.5">Remuneração</span>
                      <span className="font-semibold text-slate-900 block leading-snug">{concursoAtivo.remuneracao}</span>
                    </div>
                  )}
                  <div className="min-w-0">
                    <span className="text-slate-500 block mb-0.5 dark:text-[#9898a6]">Prova objetiva</span>
                    <span className="font-semibold text-slate-900 block leading-snug dark:text-[#e6e6eb]">
                      {concursoAtivo.regrasPontuacao.totalQuestoes} questões ({concursoAtivo.formatoProva})
                    </span>
                    {concursoAtivo.edital && (
                      <span className="mt-0.5 block">
                        {concursoAtivo.regrasPontuacao.pontuacaoMaxima.toLocaleString('pt-BR')} pontos
                        {concursoAtivo.edital.duracao && ` · ${concursoAtivo.edital.duracao}`}
                      </span>
                    )}
                  </div>
                  {concursoAtivo.edital?.regraMinima && (
                    <div className="min-w-0">
                      <span className="text-slate-500 block mb-0.5">Mínimo para passar</span>
                      <span className="font-semibold text-slate-900 block leading-snug">{concursoAtivo.edital.regraMinima}</span>
                    </div>
                  )}
                  {concursoAtivo.edital?.discursiva && (
                    <div className="min-w-0">
                      <span className="text-slate-500 block mb-0.5">Prova escrita</span>
                      <span className="font-semibold text-slate-900 block leading-snug">{concursoAtivo.edital.discursiva}</span>
                    </div>
                  )}
                  <div className="min-w-0">
                    <span className="text-slate-500 block mb-0.5 dark:text-[#9898a6]">{concursoAtivo.modeloReferencia ? 'Página oficial' : 'Edital de referência'}</span>
                    <a
                      href={concursoAtivo.linkEdital}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-semibold text-orange-700 hover:underline dark:text-[#f97316]"
                    >
                      {concursoAtivo.edital?.documento ?? (concursoAtivo.anoReferencia ? `${concursoAtivo.banca} (${concursoAtivo.anoReferencia})` : 'Site oficial')} <ExternalLink className="w-3 h-3 shrink-0" />
                    </a>
                    {COPIAS_DE_EDITAL.test(concursoAtivo.linkEdital) && (
                      <span className="mt-0.5 block">Cópia do edital oficial em outro site.</span>
                    )}
                  </div>
                </div>
                <div className="space-y-1 text-xs text-slate-600">
                  <p>
                    {concursoAtivo.anoReferencia
                      ? `A referência é o edital de ${concursoAtivo.anoReferencia}.`
                      : concursoAtivo.modeloReferencia
                      ? ''
                      : 'Banca e conteúdo seguem editais anteriores desta carreira.'}{' '}
                    Vagas, salário, pesos e conteúdo mudam a cada concurso: confira o edital do seu no site do órgão.
                  </p>
                  {concursoAtivo.edital?.divisaoEstimada && (
                    <p>
                      Divisão por matéria feita pelo app: {concursoAtivo.edital.divisaoEstimada}.
                    </p>
                  )}
                  {totalTreino !== concursoAtivo.regrasPontuacao.totalQuestoes && (
                    <p>
                      As disciplinas abaixo somam {totalTreino} questões porque incluem matérias de editais próximos. A prova de referência tem {concursoAtivo.regrasPontuacao.totalQuestoes}.
                    </p>
                  )}
                </div>
                <div className="text-xs text-slate-600 leading-relaxed dark:border-[#1b1b22] dark:text-[#b4b4c2]">
                  <strong className="text-slate-900 dark:text-[#e6e6eb]">Como a banca cobra: </strong>
                  {concursoAtivo.resumoBanca}
                  {!resolverPerfilBanca(concursoAtivo.bancaId) && (
                    <p className="mt-1">A {concursoAtivo.banca} ainda não tem perfil próprio no app.</p>
                  )}
                </div>
              </div>
            </details>
            <details className="group bg-white border border-slate-200 rounded-xl">
              <summary className="list-none [&::-webkit-details-marker]:hidden px-5 py-3.5 flex items-center justify-between gap-3 cursor-pointer text-sm font-semibold text-slate-900">
                <span>Etapas até a prova <span className="font-normal text-slate-600 tabular-nums">· {trilhaProgressao.progressoGeral}%</span></span>
                <ChevronDown className="w-4 h-4 text-slate-600 shrink-0 group-open:rotate-180 transition-transform" />
              </summary>
              <div className="px-5 pb-5 space-y-3">
                <div className="space-y-2.5">
                  {trilhaProgressao.etapas.map((etapa) => (
                    <div
                      key={etapa.id}
                      className={`p-3 rounded-lg border text-xs space-y-1.5 ${
                        etapa.concluida
                          ? 'bg-emerald-50/70 border-emerald-200 dark:bg-emerald-950/20 dark:border-emerald-800/50'
                          : etapa.atual
                            ? 'bg-orange-50/70 border-orange-300 dark:bg-orange-950/20 dark:border-[#f97316]/50'
                            : 'bg-slate-50 border-slate-200 dark:bg-[#101016] dark:border-[#1b1b22]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-bold text-slate-900 dark:text-[#e6e6eb] flex items-center gap-1.5">
                          {etapa.concluida && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />}
                          {etapa.titulo}
                        </span>
                        <span className="font-mono text-[11px] font-semibold text-slate-700 dark:text-[#cfcfd8]">
                          {etapa.progressoPercentual}%
                        </span>
                      </div>
                      <div className="w-full bg-slate-200/80 h-1.5 rounded-full overflow-hidden dark:bg-[#1b1b22]">
                        <div
                          className={`h-full rounded-full transition-all ${
                            etapa.concluida ? 'bg-emerald-600' : 'bg-orange-600'
                          }`}
                          style={{ width: `${etapa.progressoPercentual}%` }}
                        />
                      </div>
                      <p className="text-[11px] text-slate-600 dark:text-[#9898a6]">{etapa.criterioTexto}</p>
                    </div>
                  ))}
                </div>
  
                <p className="text-xs text-slate-700 dark:text-[#cfcfd8] bg-slate-50 dark:bg-[#101016] border border-slate-200 dark:border-[#1b1b22] rounded-lg p-3 leading-relaxed">
                  <strong className="text-slate-900 dark:text-[#e6e6eb]">Próximo marco: </strong>
                  {trilhaProgressao.proximaMeta}
                </p>
              </div>
            </details>
          </div>

          {/* Barra de Busca e Filtros do Edital Verticalizado */}
          <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-xs flex flex-col lg:flex-row lg:items-center justify-between gap-3 dark:bg-[#0b0b0f] dark:border-[#1b1b22]">
            <div className="relative flex-1 max-w-md">
              <Search className="w-3.5 h-3.5 absolute left-3 top-2.5 text-slate-500 dark:text-[#9898a6]" />
              <input
                type="text"
                value={termoBusca}
                onChange={(e) => setTermoBusca(e.target.value)}
                aria-label="Filtrar itens do edital verticalizado"
                placeholder="Buscar assunto no edital"
                className="w-full pl-9 pr-8 py-1.5 text-xs rounded-lg border border-slate-300 focus:outline-none focus:ring-1 focus:ring-orange-600 dark:border-[#23232c]"
              />
              {termoBusca && (
                <button
                  type="button"
                  onClick={() => setTermoBusca('')}
                  aria-label="Limpar filtro"
                  className="absolute right-2 top-2 text-slate-500 hover:text-slate-700 cursor-pointer dark:text-[#9898a6]"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2 text-xs">
              {(
                [
                  { id: 'TODOS', rotulo: 'Todos' },
                  { id: 'PENDENTES', rotulo: 'A estudar' },
                  { id: 'MAIS_COBRADOS', rotulo: 'Mais cobrados' },
                  { id: 'CONCLUIDOS', rotulo: 'Teoria e questões feitas' },
                ] as { id: FiltroEdital; rotulo: string }[]
              ).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setFiltro(item.id)}
                  className={`px-3 py-1.5 rounded-lg font-medium transition-colors cursor-pointer ${
                    filtro === item.id
                      ? 'bg-orange-600 text-white'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-[#14141c] dark:text-[#cfcfd8] dark:hover:bg-[#23232c]'
                  }`}
                >
                  {item.rotulo}
                </button>
              ))}

              <span className="text-slate-300 hidden sm:inline">|</span>
              <button
                type="button"
                onClick={expandirTodas}
                className="px-2.5 py-1.5 text-slate-600 hover:text-slate-900 font-medium cursor-pointer dark:text-[#b4b4c2] dark:hover:text-[#e6e6eb]"
              >
                Abrir todas
              </button>
              <button
                type="button"
                onClick={recolherTodas}
                className="px-2.5 py-1.5 text-slate-600 hover:text-slate-900 font-medium cursor-pointer dark:text-[#b4b4c2] dark:hover:text-[#e6e6eb]"
              >
                Fechar todas
              </button>
            </div>
          </div>

          {/* Lista Verticalizada por Disciplina */}
          {disciplinasFiltradas.length === 0 ? (
            <div className="bg-white border border-slate-200 rounded-xl p-8 text-center space-y-2 dark:bg-[#0b0b0f] dark:border-[#1b1b22]">
              <p className="text-sm font-semibold text-slate-800 dark:text-[#dcdce4]">
                Nenhum item do edital corresponde aos filtros selecionados.
              </p>
              <button
                type="button"
                onClick={() => {
                  setTermoBusca('');
                  setFiltro('TODOS');
                }}
                className="px-3 py-1.5 text-xs font-semibold text-white bg-orange-600 rounded-lg cursor-pointer"
              >
                Limpar filtros
              </button>
            </div>
          ) : (
            <div className="space-y-5">
              {disciplinasFiltradas.map((disc) => {
                const statsDisc = statsEdital.porDisciplina[disc.id];
                const domDisc = dominioDisciplinas[disc.id];
                const recolhida = Boolean(disciplinasRecolhidas[disc.id]) && !termoBusca.trim();

                return (
                  <section
                    key={disc.id}
                    className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-xs dark:bg-[#0b0b0f] dark:border-[#1b1b22]"
                  >
                    {/* Cabeçalho da Disciplina */}
                    <button
                      type="button"
                      onClick={() => alternarDisciplina(disc.id)}
                      aria-expanded={!recolhida}
                      className="w-full px-5 py-4 bg-slate-50/80 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-left hover:bg-slate-100/70 transition-colors cursor-pointer dark:bg-[#101016] dark:border-[#1b1b22]"
                    >
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <h2 className="font-bold text-slate-900 text-base dark:text-[#e6e6eb]">{disc.nome}</h2>
                          {domDisc && domDisc.taxaAcerto !== null && (
                            <span
                              className={`text-[11px] font-bold px-2 py-0.5 rounded-full tabular-nums ${
                                domDisc.nivel === 'CONSOLIDADO'
                                  ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300'
                                  : domDisc.nivel === 'EM_EVOLUCAO'
                                    ? 'bg-amber-100 text-amber-800 dark:bg-amber-950/50 dark:text-amber-300'
                                    : 'bg-rose-100 text-rose-800 dark:bg-rose-950/50 dark:text-rose-300'
                              }`}
                            >
                              {domDisc.nivel === 'CONSOLIDADO'
                                ? 'Consolidado'
                                : domDisc.nivel === 'EM_EVOLUCAO'
                                  ? 'Em evolução'
                                  : 'Crítico'}{' '}
                              · {domDisc.taxaAcerto}% ({domDisc.resolvidas}q)
                            </span>
                          )}
                        </div>
                        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 mt-0.5 tabular-nums dark:text-[#9898a6]">
                          <span>{disc.questoesQtd} questões na prova</span>
                          <span aria-hidden="true">·</span>
                          <span>peso {disc.peso}</span>
                          <span aria-hidden="true">·</span>
                          <span>{statsDisc?.totalSubitens || 0} itens</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 shrink-0 max-sm:w-full">
                        <div className="max-sm:flex-1 sm:w-40 space-y-1">
                          <div className="flex justify-between text-[11px] font-semibold text-slate-700 tabular-nums dark:text-[#cfcfd8]">
                            <span>Cumprido</span>
                            <span>{statsDisc?.percentual || 0}%</span>
                          </div>
                          <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden dark:bg-[#1b1b22]">
                            <div
                              className="bg-emerald-600 h-full rounded-full transition-all duration-300"
                              style={{ width: `${statsDisc?.percentual || 0}%` }}
                            />
                          </div>
                        </div>
                        {recolhida ? (
                          <ChevronDown className="w-4 h-4 text-slate-500 dark:text-[#9898a6]" />
                        ) : (
                          <ChevronUp className="w-4 h-4 text-slate-500 dark:text-[#9898a6]" />
                        )}
                      </div>
                    </button>

                    {/* Tópicos & Checklist Granular dos Subitens */}
                    {!recolhida && (
                      <div className="divide-y divide-slate-200 dark:divide-[#1b1b22]">
                        {disc.topicos.map((topico) => {
                          const nivel = progresso.niveis[topico.id];
                          const automaticos = progresso.automaticos[topico.id] ?? [];
                          const links = resolverLinksTopicoEdital(concursoAtivo.id, disc.id, topico);

                          return (
                            <div key={topico.id} className="p-5 space-y-4">
                              {/* Linha Superior do Tópico: Título + Ações Diretas + Status */}
                              <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
                                <div className="space-y-1.5 max-w-3xl">
                                  <h3 className="font-bold text-slate-900 text-sm dark:text-[#e6e6eb]">{topico.nome}</h3>
                                  {!bancoQuestoesCarregando && (
                                    <p className="text-xs text-slate-600 tabular-nums">
                                      {incidencia.porTopico[topico.id] > 0 ? (
                                        <>
                                          {maisCobrado(topico.id) && <strong className="text-orange-700">Mais cobrado. </strong>}
                                          {incidencia.porTopico[topico.id]} {incidencia.porTopico[topico.id] === 1 ? 'questão' : 'questões'} em {provasContadas}
                                        </>
                                      ) : (
                                        'Nenhuma questão oficial deste assunto no acervo'
                                      )}
                                    </p>
                                  )}
                                </div>

                                <div className="flex flex-col items-start lg:items-end gap-2 shrink-0">
                                  {nivel && (
                                    <span className={`text-xs font-semibold ${nivel === 'DOMINADO' ? 'text-emerald-700 dark:text-emerald-300' : 'text-slate-700 dark:text-[#cfcfd8]'}`}>
                                      {ROTULO_NIVEL[nivel]}
                                    </span>
                                  )}

                                  <div className="flex flex-wrap items-center gap-2">
                                    <button
                                      type="button"
                                      disabled={!links.teoriaModuloId}
                                      onClick={() => abrirTeoriaTopico(links.teoriaModuloId, links.teoriaTopicoId)}
                                      className="px-3 py-1.5 text-xs font-semibold text-white bg-orange-600 rounded-lg hover:bg-orange-700 transition-colors inline-flex items-center gap-1.5 cursor-pointer"
                                    >
                                      <BookOpen className="w-3.5 h-3.5" />
                                      <span>{links.teoriaModuloId ? 'Estudar aula' : 'Sem aula vinculada'}</span>
                                    </button>

                                    {links.leis.map((ref) => (
                                      <button
                                        key={`${ref.id}:${ref.artigo}`}
                                        type="button"
                                        onClick={() => abrirLeiSecaComFiltro({ leiId: ref.id, artigo: ref.artigo })}
                                        className="px-3 py-1.5 text-xs font-semibold text-orange-800 bg-orange-50 border border-orange-200 rounded-lg hover:bg-orange-100 transition-colors inline-flex items-center gap-1.5 cursor-pointer dark:text-[#f97316] dark:bg-orange-500/12 dark:border-orange-500/35 dark:hover:bg-orange-500/20"
                                      >
                                        <Scale className="w-3.5 h-3.5" />
                                        <span>{rotuloRefLei(ref)}</span>
                                      </button>
                                    ))}

                                    {links.teoriaModuloId === 'redacao-oficial-discursiva' && /discursiva|estudo de caso|dissertati/i.test(topico.nome) ? (
                                      <button
                                        type="button"
                                        onClick={() => setAbaAtiva('discursiva')}
                                        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border text-xs font-semibold cursor-pointer"
                                      >
                                        Treinar discursivas
                                      </button>
                                    ) : (
                                      botaoTreino(topico.id, topico.nome, links.questoesDisciplinaId, links.teoriaTopicoId)
                                    )}

                                    {links.temAulaEspecial && (
                                      <button
                                        type="button"
                                        onClick={() => setAbaAtiva('aulas')}
                                        className="px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:text-slate-900 underline cursor-pointer dark:text-[#b4b4c2] dark:hover:text-[#e6e6eb]"
                                      >
                                        Aula guiada
                                      </button>
                                    )}
                                  </div>
                                </div>
                              </div>

                              {/* Tabela Verticalizada de Subitens Oficiais */}
                              <div className="border border-slate-200 rounded-xl overflow-hidden bg-slate-50/40 dark:border-[#1b1b22] dark:bg-[#101016]">
                                <div className="overflow-x-auto">
                                  <table className="w-full text-left text-xs border-collapse max-sm:block">
                                    <thead className="max-sm:hidden">
                                      <tr className="bg-slate-100/90 border-b border-slate-200 text-slate-600 font-semibold dark:bg-[#14141c] dark:border-[#1b1b22] dark:text-[#b4b4c2]">
                                        <th className="py-2 px-3 min-w-[260px]">
                                          Item do edital
                                        </th>
                                        {COLUNAS_CHECKLIST.map((col) => (
                                          <th
                                            key={col.campo}
                                            title={col.titulo}
                                            className="py-2 px-2.5 text-center whitespace-nowrap w-16"
                                          >
                                            {col.sigla}
                                          </th>
                                        ))}
                                        <th className="py-2 px-2.5 text-center w-14">Nota</th>
                                      </tr>
                                    </thead>
                                    <tbody className="max-sm:block divide-y divide-slate-200 bg-white dark:divide-[#1b1b22] dark:bg-[#0b0b0f]">
                                      {topico.subitens.map((subitem, idx) => {
                                        const chave = gerarChaveSubitemEdital(concursoAtivo.id, topico.id, idx);
                                        const item = progresso.mapa[chave] || SUBITEM_PADRAO;
                                        const subConcluido = item.teoria && item.questoes;
                                        const temNota = Boolean(item.nota?.trim());
                                        const notaAberta = notaAbertaChave === chave;

                                        return (
                                          <React.Fragment key={chave}>
                                            <tr className={`max-sm:flex max-sm:flex-wrap max-sm:pb-1 ${subConcluido ? 'bg-emerald-50/40' : 'hover:bg-slate-50/70'}`}>
                                              <td className={`py-2.5 px-3 text-slate-800 leading-relaxed max-sm:w-full max-sm:pb-0`}>
                                                <div className="flex items-start gap-2">
                                                  <span className="font-mono text-[11px] text-slate-500 tabular-nums shrink-0 mt-0.5 dark:text-[#9898a6]">
                                                    {String(idx + 1).padStart(2, '0')}.
                                                  </span>
                                                  <span
                                                    className={
                                                      subConcluido
                                                        ? 'font-medium text-emerald-950'
                                                        : 'text-slate-800 dark:text-[#dcdce4]'
                                                    }
                                                  >
                                                    {subitem}
                                                  </span>
                                                </div>
                                              </td>

                                              {COLUNAS_CHECKLIST.map((col) => {
                                                const marcado = Boolean(item[col.campo]);
                                                const automatico = automaticos.includes(col.campo);
                                                return (
                                                  <td key={col.campo} className="py-1 px-1 text-center max-sm:flex-1">
                                                    <label
                                                      title={automatico ? 'Marcado pelo seu estudo no app' : col.titulo}
                                                      className="inline-flex max-sm:flex-col max-sm:gap-1 min-h-[44px] min-w-[44px] items-center justify-center cursor-pointer has-disabled:cursor-default"
                                                    >
                                                      <input
                                                        type="checkbox"
                                                        checked={marcado}
                                                        disabled={automatico}
                                                        onChange={() => alternarCheckEditalSubitem(chave, col.campo)}
                                                        aria-label={`${col.sigla} — ${subitem}${automatico ? ' (marcado pelo seu estudo)' : ''}`}
                                                        className="w-5 h-5 rounded border-slate-300 text-slate-900 focus:ring-orange-600 cursor-pointer accent-slate-900 dark:border-[#23232c] dark:text-[#e6e6eb]"
                                                      />
                                                      <span aria-hidden="true" className="sm:hidden text-[11px] text-slate-600">{col.sigla}</span>
                                                    </label>
                                                  </td>
                                                );
                                              })}

                                              <td className="py-2.5 px-2 text-center max-sm:flex-1">
                                                <button
                                                  type="button"
                                                  onClick={() => abrirEditorNota(chave)}
                                                  aria-label={`Anotação pessoal para ${subitem}`}
                                                  title={temNota ? 'Editar anotação' : 'Adicionar anotação'}
                                                  className={`p-1 rounded transition-colors cursor-pointer ${
                                                    temNota || notaAberta
                                                      ? 'text-orange-700 bg-orange-50 dark:text-[#f97316] dark:bg-orange-500/12'
                                                      : 'text-slate-500 hover:text-slate-700 dark:text-[#9898a6]'
                                                  }`}
                                                >
                                                  <StickyNote className="w-3.5 h-3.5" />
                                                </button>
                                              </td>
                                            </tr>

                                            {notaAberta && (
                                              <tr className="max-sm:block bg-orange-50/40 dark:bg-orange-500/12">
                                                <td colSpan={7} className="p-3 max-sm:block">
                                                  <div className="flex flex-col sm:flex-row gap-2">
                                                    <input
                                                      type="text"
                                                      value={rascunhoNota}
                                                      onChange={(e) => setRascunhoNota(e.target.value)}
                                                      placeholder="Prazo, súmula ou observação sobre este item"
                                                      className="flex-1 px-3 py-1.5 text-xs bg-white border border-orange-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-orange-700 dark:bg-[#0b0b0f] dark:border-orange-500/35"
                                                    />
                                                    <div className="flex items-center gap-2">
                                                      <button
                                                        type="button"
                                                        onClick={() => {
                                                          salvarNotaEditalSubitem(chave, rascunhoNota);
                                                          setNotaAbertaChave(null);
                                                        }}
                                                        className="px-3 py-1.5 text-xs font-semibold text-white bg-orange-600 rounded-lg cursor-pointer"
                                                      >
                                                        Salvar nota
                                                      </button>
                                                      <button
                                                        type="button"
                                                        onClick={() => setNotaAbertaChave(null)}
                                                        className="px-2.5 py-1.5 text-xs text-slate-600 hover:text-slate-900 cursor-pointer dark:text-[#b4b4c2] dark:hover:text-[#e6e6eb]"
                                                      >
                                                        Fechar
                                                      </button>
                                                    </div>
                                                  </div>
                                                </td>
                                              </tr>
                                            )}
                                          </React.Fragment>
                                        );
                                      })}
                                    </tbody>
                                  </table>
                                </div>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </section>
                );
              })}
            </div>
          )}
        </div>
      ) : (
        <CompararEditais />
      )}
    </div>
  );
};
