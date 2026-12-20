import React, { useEffect, useMemo, useState } from 'react';
import { useApp } from '../context/AppContext';
import { MATRIZ_COMPARTILHADA, CARREIRAS_COLUNAS_MATRIZ } from '../data/matrizCompartilhada';
import {
  MAPA_MODULO_TEORIA_PARA_ESTUDO,
  SUBITEM_PADRAO,
  calcularEstatisticasEditalVerticalizado,
  gerarChaveSubitemEdital,
  resolverLinksTopicoEdital,
} from '../utils/editalLinks';
import {
  calcularDominioDisciplinasEdital,
  calcularProximosPassosEdital,
  calcularTrilhaProgressaoEdital,
} from '../utils/bancaEditalIntelligence';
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
  Compass,
  Flame,
  ArrowRight,
} from 'lucide-react';

type FiltroEdital = 'TODOS' | 'PENDENTES' | 'ALTA_PRIORIDADE' | 'CONCLUIDOS';

const COLUNAS_CHECKLIST: { campo: CampoChecklistEdital; sigla: string; titulo: string }[] = [
  { campo: 'teoria', sigla: 'Teoria', titulo: 'Estudo teórico completo do subitem' },
  { campo: 'leiSeca', sigla: 'Lei Seca', titulo: 'Leitura da letra da lei correspondente' },
  { campo: 'questoes', sigla: 'Questões', titulo: 'Bateria de questões comentadas' },
  { campo: 'revisao1', sigla: 'R1', titulo: '1ª Revisão espaçada' },
  { campo: 'revisao2', sigla: 'R2', titulo: '2ª Revisão consolidada' },
];

export const EditalMatrixView: React.FC = () => {
  const {
    concursoAtivo,
    todasQuestoes,
    tentativas,
    topicosEstudados,
    marcarStatusTopico,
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

  const statsEdital = useMemo(
    () => calcularEstatisticasEditalVerticalizado(concursoAtivo, editalVerticalizado),
    [concursoAtivo, editalVerticalizado]
  );

  const dominioDisciplinas = useMemo(
    () => calcularDominioDisciplinasEdital(concursoAtivo, todasQuestoes, tentativas),
    [concursoAtivo, todasQuestoes, tentativas]
  );

  const proximosPassos = useMemo(
    () => calcularProximosPassosEdital(concursoAtivo, editalVerticalizado, dominioDisciplinas, 5),
    [concursoAtivo, editalVerticalizado, dominioDisciplinas]
  );

  const trilhaProgressao = useMemo(
    () =>
      calcularTrilhaProgressaoEdital(
        concursoAtivo,
        editalVerticalizado,
        dominioDisciplinas,
        todasQuestoes,
        tentativas
      ),
    [concursoAtivo, editalVerticalizado, dominioDisciplinas, todasQuestoes, tentativas]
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
          if (filtro === 'ALTA_PRIORIDADE' && topico.prioridadeEstudo !== 'Alta') {
            return false;
          }

          if (filtro === 'CONCLUIDOS') {
            const todosCompletos = topico.subitens.every((_, idx) => {
              const p = editalVerticalizado[gerarChaveSubitemEdital(concursoAtivo.id, topico.id, idx)];
              return Boolean(p?.teoria && p?.questoes);
            });
            if (!todosCompletos) return false;
          }

          if (filtro === 'PENDENTES') {
            const possuiPendencia = topico.subitens.some((_, idx) => {
              const p = editalVerticalizado[gerarChaveSubitemEdital(concursoAtivo.id, topico.id, idx)];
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
  }, [concursoAtivo, termoBusca, filtro, editalVerticalizado]);

  useEffect(() => {
    const mapa: Record<string, boolean> = {};
    concursoAtivo.disciplinas.forEach((d) => {
      mapa[d.id] = true;
    });
    setDisciplinasRecolhidas(mapa);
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
            <span aria-hidden="true">·</span>
            <span className="font-medium text-slate-700 dark:text-[#cfcfd8]">{concursoAtivo.statusEdital}</span>
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-[#e6e6eb]">
            {visao === 'edital'
              ? `Edital Verticalizado — ${concursoAtivo.cargo}`
              : `Matriz de Aproveitamento entre as ${CARREIRAS_COLUNAS_MATRIZ.length} Carreiras`}
          </h1>
        </div>

        <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg shrink-0 self-start md:self-auto dark:bg-[#14141c]">
          <button
            type="button"
            onClick={() => setVisao('edital')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
              visao === 'edital' ? 'bg-white text-slate-900 shadow-xs font-semibold dark:bg-[#0b0b0f] dark:text-[#e6e6eb]' : 'text-slate-600 hover:text-slate-900 dark:text-[#b4b4c2] dark:hover:text-[#e6e6eb]'
            }`}
          >
            Edital Verticalizado
          </button>
          <button
            type="button"
            onClick={() => setVisao('compartilhada')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
              visao === 'compartilhada'
                ? 'bg-white text-slate-900 shadow-xs font-semibold dark:bg-[#0b0b0f] dark:text-[#e6e6eb]'
                : 'text-slate-600 hover:text-slate-900 dark:text-[#b4b4c2] dark:hover:text-[#e6e6eb]'
            }`}
          >
            Matriz de Sinergia ({CARREIRAS_COLUNAS_MATRIZ.length} Carreiras)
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
                    do ciclo verticalizado concluído ({statsEdital.totalSubitens} subitens oficiais)
                  </span>
                </div>
                <span className="text-xs text-slate-500 tabular-nums dark:text-[#9898a6]">
                  Completos (Teoria + Questões):{' '}
                  <strong className="text-slate-900 dark:text-[#e6e6eb]">
                    {statsEdital.subitensCompletos}/{statsEdital.totalSubitens}
                  </strong>
                </span>
              </div>

              <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden border border-slate-200 dark:bg-[#14141c] dark:border-[#1b1b22]">
                <div
                  className="bg-orange-600 h-full rounded-full transition-all duration-300"
                  style={{ width: `${statsEdital.percentualGeral}%` }}
                />
              </div>

              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-600 pt-0.5 tabular-nums dark:text-[#b4b4c2]">
                <span>
                  Teoria:{' '}
                  <strong className="text-slate-900 dark:text-[#e6e6eb]">
                    {statsEdital.subitensComTeoria}/{statsEdital.totalSubitens}
                  </strong>
                </span>
                <span aria-hidden="true">·</span>
                <span>
                  Lei Seca:{' '}
                  <strong className="text-slate-900 dark:text-[#e6e6eb]">
                    {statsEdital.subitensComLeiSeca}/{statsEdital.totalSubitens}
                  </strong>
                </span>
                <span aria-hidden="true">·</span>
                <span>
                  Questões:{' '}
                  <strong className="text-slate-900 dark:text-[#e6e6eb]">
                    {statsEdital.subitensComQuestoes}/{statsEdital.totalSubitens}
                  </strong>
                </span>
                <span aria-hidden="true">·</span>
                <span>
                  Rev. 1:{' '}
                  <strong className="text-slate-900 dark:text-[#e6e6eb]">
                    {statsEdital.subitensComRev1}/{statsEdital.totalSubitens}
                  </strong>
                </span>
                <span aria-hidden="true">·</span>
                <span>
                  Rev. 2:{' '}
                  <strong className="text-slate-900 dark:text-[#e6e6eb]">
                    {statsEdital.subitensComRev2}/{statsEdital.totalSubitens}
                  </strong>
                </span>
              </div>
            </div>

            {/* Linha 2: Metadados Oficiais em Grid Equilibrado */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-4 border-t border-slate-100 text-xs text-slate-600 dark:border-[#1b1b22] dark:text-[#b4b4c2]">
              <div className="min-w-0">
                <span className="text-slate-500 block mb-0.5 dark:text-[#9898a6]">Vagas & Escolaridade</span>
                <span className="font-semibold text-slate-900 block leading-snug dark:text-[#e6e6eb]">{concursoAtivo.totalVagas}</span>
                <span className="text-[11px] text-slate-500 mt-0.5 block dark:text-[#9898a6]">{concursoAtivo.escolaridade}</span>
              </div>
              <div className="min-w-0">
                <span className="text-slate-500 block mb-0.5 dark:text-[#9898a6]">Remuneração Base</span>
                <span className="font-semibold text-slate-900 block leading-snug dark:text-[#e6e6eb]">{concursoAtivo.remuneracao}</span>
              </div>
              <div className="min-w-0">
                <span className="text-slate-500 block mb-0.5 dark:text-[#9898a6]">Prova Objetiva</span>
                <span className="font-semibold text-slate-900 block leading-snug dark:text-[#e6e6eb]">
                  {concursoAtivo.regrasPontuacao.totalQuestoes} questões ({concursoAtivo.formatoProva})
                </span>
              </div>
              <div className="min-w-0">
                <span className="text-slate-500 block mb-0.5 dark:text-[#9898a6]">Banca & Referência</span>
                <a
                  href={concursoAtivo.linkEdital}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-orange-700 hover:underline dark:text-[#f97316]"
                >
                  {concursoAtivo.banca} ({concursoAtivo.anoReferencia}) <ExternalLink className="w-3 h-3 shrink-0" />
                </a>
              </div>
            </div>

            {concursoAtivo.observacaoEdital && (
              <div className="pt-4 border-t border-amber-100 bg-amber-50/70 -mx-5 sm:-mx-6 px-5 sm:px-6 pb-1 text-xs text-amber-900 leading-relaxed dark:bg-amber-400/10 dark:text-[#facc15]">
                <strong className="font-semibold">Atenção à procedência do edital: </strong>
                {concursoAtivo.observacaoEdital}
              </div>
            )}

            <div className="pt-4 border-t border-slate-100 text-xs text-slate-600 leading-relaxed dark:border-[#1b1b22] dark:text-[#b4b4c2]">
              <strong className="text-slate-900 dark:text-[#e6e6eb]">Estratégia de Banca: </strong>
              {concursoAtivo.resumoBanca}
            </div>
          </div>

          {/* Trilha de Progressão Guiada + Próximos Passos de Maior Impacto */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-5 shadow-xs space-y-4 dark:bg-[#0b0b0f] dark:border-[#1b1b22]">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Compass className="w-4 h-4 text-orange-600 dark:text-[#f97316]" />
                  <h2 className="text-sm font-bold text-slate-900 dark:text-[#e6e6eb]">
                    Trilha de Progressão Guiada
                  </h2>
                </div>
                <span className="text-xs font-bold text-orange-700 dark:text-[#facc15] tabular-nums">
                  {trilhaProgressao.progressoGeral}% geral
                </span>
              </div>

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

            <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-5 shadow-xs space-y-3.5 dark:bg-[#0b0b0f] dark:border-[#1b1b22]">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Flame className="w-4 h-4 text-orange-600 dark:text-[#f97316]" />
                  <h2 className="text-sm font-bold text-slate-900 dark:text-[#e6e6eb]">
                    Próximo Passo do Edital (Maior Retorno de Pontos)
                  </h2>
                </div>
                <span className="text-[11px] text-slate-500 dark:text-[#9898a6]">
                  Peso × Prioridade × Lacuna real
                </span>
              </div>

              {proximosPassos.length === 0 ? (
                <p className="text-xs text-emerald-700 dark:text-emerald-400">
                  Parabéns! Todos os tópicos do edital estão concluídos com domínio elevado.
                </p>
              ) : (
                <div className="space-y-2">
                  {proximosPassos.map((passo, idx) => (
                    <div
                      key={`${passo.disciplinaId}-${passo.topicoId}`}
                      className="p-3 rounded-lg bg-slate-50 dark:bg-[#101016] border border-slate-200 dark:border-[#1b1b22] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
                    >
                      <div className="min-w-0 space-y-0.5">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-orange-600 text-white text-[10px] font-bold shrink-0">
                            {idx + 1}
                          </span>
                          <span className="font-bold text-slate-900 dark:text-[#e6e6eb] truncate">
                            {passo.topicoNome}
                          </span>
                          <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-slate-200/80 text-slate-700 dark:bg-[#1b1b22] dark:text-[#cfcfd8]">
                            {passo.disciplinaNome} · Peso {passo.pesoDisciplina}
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-600 dark:text-[#9898a6] pl-6">
                          {passo.motivo}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => {
                          if (passo.acaoRecomendada === 'teoria' && passo.teoriaModuloId) {
                            abrirTeoriaTopico(passo.teoriaModuloId, passo.teoriaTopicoId);
                          } else if (passo.acaoRecomendada === 'leiSeca' && passo.leiSecaDiplomaId) {
                            abrirLeiSecaComFiltro({
                              diplomaId: passo.leiSecaDiplomaId,
                              busca: passo.leiSecaBusca || passo.topicoNome,
                            });
                          } else {
                            abrirQuestoesComFiltro({
                              concursoId: concursoAtivo.id,
                              disciplinaId: passo.questoesDisciplinaId || passo.disciplinaId,
                            });
                          }
                        }}
                        className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-semibold bg-slate-900 text-white hover:bg-orange-600 dark:bg-orange-600 dark:hover:bg-orange-500 transition-colors shrink-0 cursor-pointer"
                      >
                        {passo.acaoRecomendada === 'teoria'
                          ? 'Estudar Teoria'
                          : passo.acaoRecomendada === 'leiSeca'
                            ? 'Ler Lei Seca'
                            : 'Praticar Questões'}
                        <ArrowRight className="w-3 h-3" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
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
                placeholder="Buscar disciplina, assunto ou subitem do edital..."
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
                  { id: 'TODOS', rotulo: 'Todos os Tópicos' },
                  { id: 'PENDENTES', rotulo: 'Pendentes' },
                  { id: 'ALTA_PRIORIDADE', rotulo: 'Alta Prioridade' },
                  { id: 'CONCLUIDOS', rotulo: 'Concluídos' },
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
                Expandir Tudo
              </button>
              <button
                type="button"
                onClick={recolherTodas}
                className="px-2.5 py-1.5 text-slate-600 hover:text-slate-900 font-medium cursor-pointer dark:text-[#b4b4c2] dark:hover:text-[#e6e6eb]"
              >
                Recolher Tudo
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
                Limpar Filtros
              </button>
            </div>
          ) : (
            <div className="space-y-5">
              {disciplinasFiltradas.map((disc) => {
                const statsDisc = statsEdital.porDisciplina[disc.id];
                const domDisc = dominioDisciplinas[disc.id];
                const recolhida = Boolean(disciplinasRecolhidas[disc.id]);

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
                              className={`text-[10px] font-bold px-2 py-0.5 rounded-full tabular-nums ${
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
                          <span>Peso {disc.peso}</span>
                          <span aria-hidden="true">·</span>
                          <span>{statsDisc?.totalSubitens || 0} subitens oficiais</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 shrink-0">
                        <div className="w-32 sm:w-40 space-y-1">
                          <div className="flex justify-between text-[11px] font-semibold text-slate-700 tabular-nums dark:text-[#cfcfd8]">
                            <span>Progresso</span>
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
                          const statusTopico = topicosEstudados[topico.id] || 'NAO_AVALIADO';
                          const links = resolverLinksTopicoEdital(concursoAtivo.id, disc.id, topico);

                          return (
                            <div key={topico.id} className="p-5 space-y-4">
                              {/* Linha Superior do Tópico: Título + Ações Diretas + Status */}
                              <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
                                <div className="space-y-1.5 max-w-3xl">
                                  <h3 className="font-bold text-slate-900 text-sm dark:text-[#e6e6eb]">{topico.nome}</h3>
                                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-slate-500 tabular-nums dark:text-[#9898a6]">
                                    <span>
                                      Incidência:{' '}
                                      <strong className="text-slate-800 dark:text-[#dcdce4]">{topico.incidenciaHistorica}%</strong>
                                    </span>
                                    <span aria-hidden="true">·</span>
                                    <span>
                                      Prioridade:{' '}
                                      <strong
                                        className={
                                          topico.prioridadeEstudo === 'Alta'
                                            ? 'text-amber-700 dark:text-[#facc15]'
                                            : 'text-slate-800 dark:text-[#dcdce4]'
                                        }
                                      >
                                        {topico.prioridadeEstudo}
                                      </strong>
                                    </span>
                                    <span aria-hidden="true">·</span>
                                    <span>
                                      Projeção: <strong className="text-slate-800 dark:text-[#dcdce4]">{topico.projecaoCobranca}</strong>
                                    </span>
                                    <span aria-hidden="true">·</span>
                                    <span className="text-slate-500 dark:text-[#9898a6]">{topico.grauConfianca}</span>
                                  </div>
                                  <p className="text-xs text-slate-600 leading-relaxed dark:text-[#b4b4c2]">
                                    {topico.justificativaPrioridade}
                                  </p>
                                </div>

                                <div className="flex flex-col items-start lg:items-end gap-2 shrink-0">
                                  <div className="flex items-center gap-2 text-xs">
                                    <label htmlFor={`status-${topico.id}`} className="text-slate-500 dark:text-[#9898a6]">
                                      Status do tópico:
                                    </label>
                                    <select
                                      id={`status-${topico.id}`}
                                      value={statusTopico}
                                      onChange={(e) =>
                                        marcarStatusTopico(
                                          topico.id,
                                          e.target.value as
                                            | 'LIDO'
                                            | 'PRATICADO'
                                            | 'REVISADO'
                                            | 'DOMINADO'
                                            | 'NAO_AVALIADO'
                                        )
                                      }
                                      className="text-xs font-semibold px-2.5 py-1 rounded-md bg-slate-100 border border-slate-200 text-slate-800 focus:outline-none dark:bg-[#14141c] dark:border-[#1b1b22] dark:text-[#dcdce4]"
                                    >
                                      <option value="NAO_AVALIADO">Não avaliado</option>
                                      <option value="LIDO">Lido</option>
                                      <option value="PRATICADO">Praticado</option>
                                      <option value="REVISADO">Revisado</option>
                                      <option value="DOMINADO">Dominado</option>
                                    </select>
                                  </div>

                                  <div className="flex flex-wrap items-center gap-2">
                                    <button
                                      type="button"
                                      onClick={() => abrirTeoriaTopico(links.teoriaModuloId, links.teoriaTopicoId)}
                                      className="px-3 py-1.5 text-xs font-semibold text-white bg-orange-600 rounded-lg hover:bg-orange-700 transition-colors inline-flex items-center gap-1.5 cursor-pointer"
                                    >
                                      <BookOpen className="w-3.5 h-3.5" />
                                      <span>Estudar Teoria</span>
                                    </button>

                                    {links.leiSecaDiplomaId && (
                                      <button
                                        type="button"
                                        onClick={() =>
                                          abrirLeiSecaComFiltro({
                                            diplomaId: links.leiSecaDiplomaId,
                                            busca: links.leiSecaBusca,
                                          })
                                        }
                                        className="px-3 py-1.5 text-xs font-semibold text-orange-800 bg-orange-50 border border-orange-200 rounded-lg hover:bg-orange-100 transition-colors inline-flex items-center gap-1.5 cursor-pointer dark:text-[#f97316] dark:bg-orange-500/12 dark:border-orange-500/35 dark:hover:bg-orange-500/20"
                                      >
                                        <Scale className="w-3.5 h-3.5" />
                                        <span>Lei Seca</span>
                                      </button>
                                    )}

                                    <button
                                      type="button"
                                      onClick={() =>
                                        abrirQuestoesComFiltro({
                                          concursoId: concursoAtivo.id,
                                          disciplinaId: links.questoesDisciplinaId,
                                        })
                                      }
                                      className="px-3 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors inline-flex items-center gap-1.5 cursor-pointer dark:text-[#cfcfd8] dark:bg-[#0b0b0f] dark:border-[#23232c] dark:hover:bg-[#15151d]"
                                    >
                                      <HelpCircle className="w-3.5 h-3.5" />
                                      <span>Praticar Questões</span>
                                    </button>

                                    {links.temAulaEspecial && (
                                      <button
                                        type="button"
                                        onClick={() => setAbaAtiva('aulas')}
                                        className="px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:text-slate-900 underline cursor-pointer dark:text-[#b4b4c2] dark:hover:text-[#e6e6eb]"
                                      >
                                        Aula Focada
                                      </button>
                                    )}
                                  </div>
                                </div>
                              </div>

                              {/* Tabela Verticalizada de Subitens Oficiais */}
                              <div className="border border-slate-200 rounded-xl overflow-hidden bg-slate-50/40 dark:border-[#1b1b22] dark:bg-[#101016]">
                                <p className="sm:hidden px-3 pt-2 text-[11px] text-slate-500 flex items-center gap-1 dark:text-[#9898a6]">
                                  <span aria-hidden="true">←→</span> Arraste a tabela para o lado para marcar Teoria, Questões, R1, R2 e Nota.
                                </p>
                                <div className="overflow-x-auto">
                                  <table className="w-full text-left text-xs border-collapse">
                                    <thead>
                                      <tr className="bg-slate-100/90 border-b border-slate-200 text-slate-600 font-semibold dark:bg-[#14141c] dark:border-[#1b1b22] dark:text-[#b4b4c2]">
                                        <th className="py-2 px-3 min-w-[150px] sm:min-w-[260px] sticky left-0 z-10 bg-slate-100 shadow-[2px_0_4px_-2px_rgba(15,23,42,0.15)] dark:bg-[#14141c]">
                                          Item / Subitem Oficial do Edital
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
                                    <tbody className="divide-y divide-slate-200 bg-white dark:divide-[#1b1b22] dark:bg-[#0b0b0f]">
                                      {topico.subitens.map((subitem, idx) => {
                                        const chave = gerarChaveSubitemEdital(concursoAtivo.id, topico.id, idx);
                                        const progresso = editalVerticalizado[chave] || SUBITEM_PADRAO;
                                        const subConcluido = progresso.teoria && progresso.questoes;
                                        const temNota = Boolean(progresso.nota?.trim());
                                        const notaAberta = notaAbertaChave === chave;

                                        return (
                                          <React.Fragment key={chave}>
                                            <tr className={subConcluido ? 'bg-emerald-50/40' : 'hover:bg-slate-50/70'}>
                                              <td className={`py-2.5 px-3 text-slate-800 leading-relaxed sticky left-0 z-10 shadow-[2px_0_4px_-2px_rgba(15,23,42,0.12)] ${subConcluido ? 'bg-emerald-50 dark:bg-emerald-500/12' : 'bg-white dark:bg-[#0b0b0f]'}`}>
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
                                                const marcado = Boolean(progresso[col.campo]);
                                                return (
                                                  <td key={col.campo} className="py-1 px-1 text-center">
                                                    <label className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center cursor-pointer">
                                                      <input
                                                        type="checkbox"
                                                        checked={marcado}
                                                        onChange={() => alternarCheckEditalSubitem(chave, col.campo)}
                                                        aria-label={`${col.sigla} — ${subitem}`}
                                                        className="w-5 h-5 rounded border-slate-300 text-slate-900 focus:ring-orange-600 cursor-pointer accent-slate-900 dark:border-[#23232c] dark:text-[#e6e6eb]"
                                                      />
                                                    </label>
                                                  </td>
                                                );
                                              })}

                                              <td className="py-2.5 px-2 text-center">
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
                                              <tr className="bg-orange-50/40 dark:bg-orange-500/12">
                                                <td colSpan={7} className="p-3">
                                                  <div className="flex flex-col sm:flex-row gap-2">
                                                    <input
                                                      type="text"
                                                      value={rascunhoNota}
                                                      onChange={(e) => setRascunhoNota(e.target.value)}
                                                      placeholder="Escreva prazo fatal, súmula ou observação sobre este subitem..."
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
                                                        Salvar Nota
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
        /* Matriz de Aproveitamento Integrada entre todas as 8 Carreiras */
        <div className="space-y-6">
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 text-xs text-slate-700 leading-relaxed dark:bg-[#101016] dark:border-[#1b1b22] dark:text-[#cfcfd8]">
            <strong className="text-slate-900 dark:text-[#e6e6eb]">Estratégia de Sinergia Multi-Edital: </strong>
            Esta matriz cruza os blocos comuns e específicos das <strong>{CARREIRAS_COLUNAS_MATRIZ.length} carreiras</strong> (PCMA, PC-TO,
            GMI, SETRAN-ITZ, Trânsito Nacional, Polícia Penal, PF, PMMA, CFO-PMMA, CBMMA, PMTO, PMPI e PMCE)
            com acesso direto à teoria completa e ao banco de questões de cada disciplina.
          </div>

          <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-xs dark:bg-[#0b0b0f] dark:border-[#1b1b22]">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="bg-slate-100 border-b border-slate-200 text-slate-700 font-semibold dark:bg-[#14141c] dark:border-[#1b1b22] dark:text-[#cfcfd8]">
                    <th className="py-3 px-4 min-w-[210px]">Disciplina & Núcleo</th>
                    {CARREIRAS_COLUNAS_MATRIZ.map((col) => (
                      <th key={col.id} className="py-3 px-2.5 text-center whitespace-nowrap">
                        {col.sigla}
                      </th>
                    ))}
                    <th className="py-3 px-3 whitespace-nowrap">Sinergia</th>
                    <th className="py-3 px-4 min-w-[230px]">Estratégia & Acesso</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-[#1b1b22]">
                  {MATRIZ_COMPARTILHADA.map((item, idx) => {
                    const mapaEstudo = item.moduloTeoriaId
                      ? MAPA_MODULO_TEORIA_PARA_ESTUDO[item.moduloTeoriaId]
                      : undefined;
                    const disciplinaQuestoes = item.questoesDisciplinaId || mapaEstudo?.questoesDisciplinaId;

                    return (
                      <tr key={idx} className="hover:bg-slate-50/80 transition-colors">
                        <td className="py-3 px-4 font-semibold text-slate-900 dark:text-[#e6e6eb]">
                          {item.disciplina}
                          <span className="block text-[11px] font-normal text-slate-500 mt-0.5 dark:text-[#9898a6]">
                            {item.topicoGeral}
                          </span>
                        </td>

                        {CARREIRAS_COLUNAS_MATRIZ.map((col) => {
                          const presente = item.carreirasPresentes.includes(col.id);
                          return (
                            <td key={col.id} className="py-3 px-2.5 text-center">
                              {presente ? (
                                <span
                                  title={`Cobrado no edital ${col.sigla}`}
                                  className="inline-flex items-center justify-center text-emerald-700 dark:text-emerald-300"
                                >
                                  <CheckCircle2 className="w-4 h-4" />
                                </span>
                              ) : (
                                <span className="text-slate-300" aria-label="Não consta">
                                  —
                                </span>
                              )}
                            </td>
                          );
                        })}

                        <td className="py-3 px-3 whitespace-nowrap">
                          <span
                            className={`font-semibold ${
                              item.potencialAproveitamento === '100% Idêntico'
                                ? 'text-emerald-700 dark:text-emerald-300'
                                : item.potencialAproveitamento === '80% Muito Alto'
                                ? 'text-orange-700 dark:text-[#f97316]'
                                : item.potencialAproveitamento === '50% Médio'
                                ? 'text-amber-700 dark:text-[#facc15]'
                                : 'text-slate-600 dark:text-[#b4b4c2]'
                            }`}
                          >
                            {item.potencialAproveitamento}
                          </span>
                        </td>

                        <td className="py-3 px-4 space-y-2">
                          <p className="text-slate-600 leading-relaxed dark:text-[#b4b4c2]">{item.estrategiaConciliacao}</p>
                          <div className="flex flex-wrap gap-2">
                            {item.moduloTeoriaId && (
                              <button
                                type="button"
                                onClick={() => abrirTeoriaTopico(item.moduloTeoriaId!)}
                                className="text-[11px] font-semibold text-orange-700 hover:underline cursor-pointer dark:text-[#f97316]"
                              >
                                Estudar Teoria →
                              </button>
                            )}
                            {disciplinaQuestoes && (
                              <button
                                type="button"
                                onClick={() =>
                                  abrirQuestoesComFiltro({
                                    concursoId: 'TODOS',
                                    disciplinaId: disciplinaQuestoes,
                                  })
                                }
                                className="text-[11px] font-semibold text-slate-700 hover:underline cursor-pointer dark:text-[#cfcfd8]"
                              >
                                Questões →
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
