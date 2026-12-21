import React, { useState, useMemo, useEffect, useRef } from 'react';
import { TEORIA_COMPLETA_DATA, ModuloDisciplinaTeoria } from '../data/teoriaCompleta';
import { useApp } from '../context/AppContext';
import { buscarTopicosTeoriaGlobal } from '../utils/studyAnalytics';
import { topicosTeoriaDoEdital } from '../utils/editalLinks';
import { enriquecerTopicoTeoria } from '../utils/teoriaEnrichment';
import {
  gerarCamadasDidaticasTopico,
  type CamadaDidaticaId,
} from '../utils/didaticaDiscursivaEngine';
import { obterEsquemasModulo } from '../data/esquemasMnemonicos';
import { EsquemasMnemonicosPanel } from './EsquemasMnemonicosPanel';
import {
  Search,
  CheckCircle2,
  FileText,
  AlertTriangle,
  Lightbulb,
  ArrowRight,
  Layers,
  BookmarkCheck,
  X,
  Scale,
  Clock,
  Gavel,
  BookOpenCheck,
  HelpCircle,
  Highlighter,
  StickyNote,
} from 'lucide-react';
import {
  useTheoryAnnotations,
  ESTILOS_GRIFO,
  type CorMarcaTexto,
} from '../hooks/useTheoryAnnotations';

export const TeoriaCompletaView: React.FC = () => {
  const {
    concursoAtivo,
    setAbaAtiva,
    marcarStatusTopico,
    topicosEstudados,
    adicionarXP,
    setQuestaoFocadaId,
    todasQuestoes,
    bancoQuestoesCarregando,
    teoriaPreset,
    setTeoriaPreset,
    abrirQuestoesComFiltro,
    abrirLeiSecaComFiltro,
  } = useApp();

  const topicosEdital = useMemo(() => topicosTeoriaDoEdital(concursoAtivo), [concursoAtivo]);
  const disciplinasEdital = useMemo(() => {
    const porId = new Map(TEORIA_COMPLETA_DATA.map((modulo) => [modulo.id, modulo]));
    return Array.from(topicosEdital.keys()).flatMap((id) => porId.get(id) ?? []);
  }, [topicosEdital]);
  const primeiraDisciplinaDoConcurso = disciplinasEdital[0] ?? TEORIA_COMPLETA_DATA[0];
  const primeiroTopico = (modulo: ModuloDisciplinaTeoria) =>
    modulo.topicos.find((topico) => topicosEdital.get(modulo.id)?.has(topico.id)) ?? modulo.topicos[0];

  const [verTodas, setVerTodas] = useState(false);
  const [avisoAula, setAvisoAula] = useState('');
  const [disciplinaAtivaId, setDisciplinaAtivaId] = useState<string>(
    teoriaPreset?.moduloId || primeiraDisciplinaDoConcurso.id
  );
  const [topicoAtivoId, setTopicoAtivoId] = useState<string>(
    teoriaPreset?.topicoId || primeiroTopico(primeiraDisciplinaDoConcurso).id
  );
  const [termoBusca, setTermoBusca] = useState<string>('');
  const [camadaDidatica, setCamadaDidatica] = useState<CamadaDidaticaId>('COMPLETA');
  const [respostasMiniQuiz, setRespostasMiniQuiz] = useState<Record<string, number>>({});
  const [notaAberta, setNotaAberta] = useState<boolean>(false);
  const articleRef = useRef<HTMLElement>(null);
  const {
    definirGrifoSecao,
    obterGrifoSecao,
    salvarNotaTopico,
    obterNotaTopico,
    totalGrifos,
    totalNotas,
  } = useTheoryAnnotations();

  // Consome deep-link vindo do Edital Verticalizado ou da Matriz de Sinergia
  useEffect(() => {
    if (teoriaPreset) {
      const mod = TEORIA_COMPLETA_DATA.find((d) => d.id === teoriaPreset.moduloId);
      const destino = mod ?? primeiraDisciplinaDoConcurso;
      const top = destino.topicos.find((t) => t.id === teoriaPreset.topicoId);
      setDisciplinaAtivaId(destino.id);
      setTopicoAtivoId((top ?? primeiroTopico(destino)).id);
      setAvisoAula(!mod || (teoriaPreset.topicoId && !top)
        ? 'A aula solicitada está indisponível. Abrimos uma aula de referência.'
        : '');
      setTermoBusca('');
      setTeoriaPreset(null);
    }
  }, [teoriaPreset, setTeoriaPreset]);

  // Ao trocar de carreira manualmente, seleciona a primeira matéria prioritária
  useEffect(() => {
    setVerTodas(false);
    if (!teoriaPreset) {
      setTermoBusca('');
      setAvisoAula('');
      setDisciplinaAtivaId(primeiraDisciplinaDoConcurso.id);
      setTopicoAtivoId(primeiroTopico(primeiraDisciplinaDoConcurso).id);
    }
  }, [concursoAtivo.id]); // eslint-disable-line react-hooks/exhaustive-deps

  const disciplinaAtual: ModuloDisciplinaTeoria = useMemo(() => {
    return TEORIA_COMPLETA_DATA.find((d) => d.id === disciplinaAtivaId) || TEORIA_COMPLETA_DATA[0];
  }, [disciplinaAtivaId]);

  const disciplinasVisiveis = verTodas || !disciplinasEdital.length
    ? TEORIA_COMPLETA_DATA
    : topicosEdital.has(disciplinaAtual.id) ? disciplinasEdital : [disciplinaAtual, ...disciplinasEdital];

  const topicoBruto = useMemo(() => {
    const topico = disciplinaAtual.topicos.find((t) => t.id === topicoAtivoId);
    return topico || disciplinaAtual.topicos[0];
  }, [disciplinaAtual, topicoAtivoId]);

  const topicoAtual = useMemo(
    () => enriquecerTopicoTeoria(disciplinaAtual, topicoBruto),
    [disciplinaAtual, topicoBruto]
  );

  const esquemasModulo = useMemo(
    () => obterEsquemasModulo(disciplinaAtual.id),
    [disciplinaAtual.id]
  );

  // Limpa seleções visuais de mini-check ao mudar de tópico apenas para manter foco limpo
  useEffect(() => {
    setRespostasMiniQuiz({});
  }, [topicoAtual.id]);

  const buscandoGlobal = termoBusca.trim().length > 0;

  const resultadosBuscaGlobal = useMemo(() => {
    if (!buscandoGlobal) return [];
    return buscarTopicosTeoriaGlobal(TEORIA_COMPLETA_DATA, termoBusca);
  }, [buscandoGlobal, termoBusca]);

  const statusTopico = topicosEstudados[topicoAtual.id] || 'NAO_INICIADO';

  const handleMarcarComoEstudado = () => {
    marcarStatusTopico(topicoAtual.id, 'DOMINADO');
    adicionarXP(40, `Estudo Completo Dominado: ${topicoAtual.titulo}`, 'LICAO');
  };

  const handleResponderMiniQuiz = (idxQuestao: number, idxOpcao: number, corretaIndex: number) => {
    const chave = `${topicoAtual.id}-${idxQuestao}`;
    if (respostasMiniQuiz[chave] !== undefined) return;
    setRespostasMiniQuiz((prev) => ({ ...prev, [chave]: idxOpcao }));
    if (idxOpcao === corretaIndex) {
      adicionarXP(15, `Mini-Check Teórico (${topicoAtual.titulo})`, 'LICAO');
    }
  };

  const treino = useMemo(() => {
    const vinculadas = new Set(topicoAtual.treinoPorDisciplina ? [] : topicoAtual.questoesRelacionadasIds);
    const relacionadas = todasQuestoes.filter((q) => q.topicoId === topicoAtual.id || vinculadas.has(q.id));
    const questao = relacionadas.find((q) => q.concursoAlvo.includes(concursoAtivo.id)) ?? relacionadas[0];
    if (questao) {
      return {
        questaoId: questao.id,
        rotulo: questao.concursoAlvo.includes(concursoAtivo.id) ? 'Questão relacionada' : 'Questão relacionada de outra carreira',
      };
    }
    const disciplina = todasQuestoes.filter((q) => q.disciplinaId === topicoAtual.questoesDisciplinaId);
    if (!disciplina.length) return undefined;
    const daCarreira = disciplina.some((q) => q.concursoAlvo.includes(concursoAtivo.id));
    return {
      daCarreira,
      rotulo: `Treino geral · ${disciplina[0].disciplinaNome}${daCarreira ? '' : ' (todas as carreiras)'}`,
    };
  }, [topicoAtual, todasQuestoes, concursoAtivo.id]);

  const handleIrParaQuestoes = () => {
    if (!treino) return;
    if (treino.questaoId) {
      setQuestaoFocadaId(treino.questaoId);
      setAbaAtiva('questoes');
      return;
    }
    abrirQuestoesComFiltro({
      concursoId: treino.daCarreira ? concursoAtivo.id : 'TODOS',
      disciplinaId: topicoAtual.questoesDisciplinaId,
    });
  };

  const handleSelecionarTopico = (topicoId: string, novaDisciplinaId?: string) => {
    setAvisoAula('');
    if (novaDisciplinaId) {
      setDisciplinaAtivaId(novaDisciplinaId);
    }
    setTopicoAtivoId(topicoId);
    requestAnimationFrame(() => {
      articleRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  };

  const indiceTopicoAtual = useMemo(
    () => disciplinaAtual.topicos.findIndex((t) => t.id === topicoAtual.id),
    [disciplinaAtual.topicos, topicoAtual.id]
  );
  const proximoTopico =
    indiceTopicoAtual >= 0 && indiceTopicoAtual < disciplinaAtual.topicos.length - 1
      ? disciplinaAtual.topicos[indiceTopicoAtual + 1]
      : null;

  const handleIrParaLeiSeca = () => {
    if (!topicoAtual.leiSecaDiplomaId) return;
    abrirLeiSecaComFiltro({
      diplomaId: topicoAtual.leiSecaDiplomaId,
      busca: topicoAtual.leiSecaBusca,
    });
  };

  return (
    <div className="space-y-6">
      {/* Cabeçalho Editorial */}
      <div className="border-b border-slate-200 pb-4 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 mb-1">
            <span>Manual Completo de Estudo</span>
            <span aria-hidden="true">·</span>
            <span>{TEORIA_COMPLETA_DATA.length} Disciplinas Estruturadas</span>
            <span aria-hidden="true">·</span>
            <span className="font-semibold text-slate-700">{concursoAtivo.sigla}</span>
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Doutrina Completa, Jurisprudência & Casos de Prova
          </h1>
        </div>

        <button
          type="button"
          onClick={() => setAbaAtiva('edital')}
          className="text-xs font-semibold text-indigo-700 hover:underline self-start sm:self-auto cursor-pointer"
        >
          Voltar ao Edital Verticalizado →
        </button>
      </div>

      {/* Seletor Superior de Disciplinas */}
      <div className="bg-white border border-slate-200 rounded-xl p-3.5 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-2 mb-2.5 border-b border-slate-100 text-xs">
          <span className="font-semibold text-slate-800 flex items-center gap-1.5">
            <Layers className="w-3.5 h-3.5 text-slate-600" /> Selecione a Matéria para Estudo Completo:
          </span>
          <div className="flex items-center gap-2 text-[11px] text-slate-500">
            <span>{disciplinasEdital.length} matérias vinculadas a {concursoAtivo.sigla}</span>
            {disciplinasEdital.length > 0 && (
              <button
                type="button"
                aria-expanded={verTodas}
                onClick={() => setVerTodas((atual) => !atual)}
                className="font-semibold text-indigo-700 underline px-2 py-2 cursor-pointer"
              >
                {verTodas ? 'Priorizar edital' : 'Ver todas'}
              </button>
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {disciplinasVisiveis.map((disc) => {
            const ativa = disc.id === disciplinaAtual.id;
            const pertenceAoConcurso = topicosEdital.has(disc.id);
            return (
              <button
                key={disc.id}
                type="button"
                onClick={() => {
                  setDisciplinaAtivaId(disc.id);
                  setTopicoAtivoId(primeiroTopico(disc).id);
                  setAvisoAula('');
                  setTermoBusca('');
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer inline-flex items-center gap-1.5 ${
                  ativa
                    ? 'bg-slate-900 text-white font-semibold'
                    : 'bg-slate-50 border border-slate-200 text-slate-700 hover:bg-slate-100'
                }`}
              >
                {pertenceAoConcurso && (
                  <span
                    className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                      ativa ? 'bg-emerald-400' : 'bg-emerald-500'
                    }`}
                    aria-hidden="true"
                  />
                )}
                <span>{disc.nome}</span>
              </button>
            );
          })}
        </div>
      </div>

      {avisoAula && <p role="status" className="text-xs">{avisoAula}</p>}
      {!topicosEdital.get(disciplinaAtual.id)?.has(topicoAtual.id) && (
        <p className="text-xs">Aula complementar, sem vínculo direto com o edital selecionado.</p>
      )}
      {!topicosEdital.get(disciplinaAtual.id)?.has(topicoAtual.id) && (
        <p className="text-xs text-slate-600">Aula complementar sem vínculo direto com o edital de {concursoAtivo.sigla}.</p>
      )}

      {/* Layout Split: Navegação Lateral + Manual Escrito Completo */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Coluna Esquerda: Tópicos e Busca Global */}
        <aside className="lg:col-span-4 space-y-4">
          <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-xs space-y-3">
            <div className="relative">
              <Search className="w-3.5 h-3.5 absolute left-3 top-2.5 text-slate-400" />
              <input
                type="text"
                value={termoBusca}
                onChange={(e) => setTermoBusca(e.target.value)}
                aria-label="Buscar assunto em todas as disciplinas"
                placeholder={`Buscar nas ${TEORIA_COMPLETA_DATA.length} matérias...`}
                className="w-full pl-9 pr-8 py-1.5 text-xs rounded-lg border border-slate-300 focus:outline-none focus:ring-1 focus:ring-slate-900"
              />
              {buscandoGlobal && (
                <button
                  type="button"
                  onClick={() => setTermoBusca('')}
                  aria-label="Limpar busca"
                  className="absolute right-2 top-2 text-slate-400 hover:text-slate-700 p-0.5 cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {buscandoGlobal && (
              <div className="text-[11px] text-slate-500 flex items-center justify-between">
                <span>
                  {resultadosBuscaGlobal.length}{' '}
                  {resultadosBuscaGlobal.length === 1 ? 'assunto encontrado' : 'assuntos encontrados'}
                </span>
                <button
                  type="button"
                  onClick={() => setTermoBusca('')}
                  className="inline-block py-1 text-indigo-700 hover:underline font-medium cursor-pointer"
                >
                  Limpar
                </button>
              </div>
            )}

            <div className="space-y-1.5 max-h-[640px] overflow-y-auto pr-1">
              {buscandoGlobal ? (
                resultadosBuscaGlobal.length === 0 ? (
                  <div className="p-5 text-center border border-dashed border-slate-200 rounded-lg space-y-2">
                    <p className="text-xs font-semibold text-slate-700">
                      Nenhum assunto encontrado para &ldquo;{termoBusca}&rdquo;
                    </p>
                    <button
                      type="button"
                      onClick={() => setTermoBusca('')}
                      className="px-3 py-1 text-[11px] font-semibold text-slate-800 bg-slate-100 hover:bg-slate-200 rounded-md cursor-pointer"
                    >
                      Limpar busca
                    </button>
                  </div>
                ) : (
                  resultadosBuscaGlobal.map(({ disciplinaId, disciplinaSigla, topico }, idx) => {
                    const ativo = topico.id === topicoAtual.id && disciplinaId === disciplinaAtual.id;
                    const dominado = topicosEstudados[topico.id] === 'DOMINADO';

                    return (
                      <button
                        key={`${disciplinaId}-${topico.id}`}
                        type="button"
                        onClick={() => handleSelecionarTopico(topico.id, disciplinaId)}
                        className={`w-full text-left p-3 rounded-lg border text-xs transition-colors cursor-pointer ${
                          ativo
                            ? 'border-slate-900 bg-slate-50 ring-1 ring-slate-900 font-semibold text-slate-900'
                            : 'border-slate-200 hover:border-slate-300 bg-white text-slate-700'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-[10px] font-mono text-indigo-700 font-semibold tabular-nums">
                            {disciplinaSigla} · {String(idx + 1).padStart(2, '0')}
                          </span>
                          {dominado && <span className="text-[10px] text-emerald-700 font-bold">Dominado</span>}
                        </div>
                        <div className="font-bold leading-snug">{topico.titulo}</div>
                        <div className="text-[11px] text-slate-500 truncate mt-0.5 font-normal">
                          {topico.subtitulo}
                        </div>
                      </button>
                    );
                  })
                )
              ) : (
                disciplinaAtual.topicos.map((topico, idx) => {
                  const ativo = topico.id === topicoAtual.id;
                  const dominado = topicosEstudados[topico.id] === 'DOMINADO';

                  return (
                    <button
                      key={topico.id}
                      type="button"
                      onClick={() => handleSelecionarTopico(topico.id)}
                      className={`w-full text-left p-3 rounded-lg border text-xs transition-colors cursor-pointer ${
                        ativo
                          ? 'border-slate-900 bg-slate-50 ring-1 ring-slate-900 font-semibold text-slate-900'
                          : 'border-slate-200 hover:border-slate-300 bg-white text-slate-700'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-[11px] font-mono text-slate-400 tabular-nums">
                          {String(idx + 1).padStart(2, '0')}.
                        </span>
                        <div className="flex items-center gap-1.5">
                          {obterNotaTopico(topico.id) && (
                            <StickyNote className="w-3 h-3 text-amber-500" aria-label="Tópico com nota pessoal" />
                          )}
                          {dominado && <span className="text-[10px] text-emerald-700 font-bold">Dominado</span>}
                        </div>
                      </div>
                      <div className="font-bold leading-snug">{topico.titulo}</div>
                      <div className="text-[11px] text-slate-500 truncate mt-0.5 font-normal">
                        {topico.subtitulo}
                      </div>
                    </button>
                  );
                })
              )}
            </div>
          </div>
        </aside>

        {/* Coluna Direita: Aula Completa com Leitura Limpa (65-75ch) */}
        <article
          ref={articleRef}
          className="lg:col-span-8 bg-white border border-slate-200 rounded-xl p-6 sm:p-8 shadow-xs space-y-7 scroll-mt-20"
        >
          {/* Topo do Manual */}
          <header className="border-b border-slate-200 pb-5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 tabular-nums">
                <span className="font-semibold text-indigo-700">{disciplinaAtual.nome}</span>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  {topicoAtual.tempoLeituraMin} min de leitura
                </span>
                <span aria-hidden="true">·</span>
                <span>{topicoAtual.secoesDoutrina.length} seções de aula</span>
              </div>

              {statusTopico === 'DOMINADO' ? (
                <span className="inline-flex items-center gap-1.5 text-xs text-emerald-700 font-semibold">
                  <CheckCircle2 className="w-4 h-4" /> Tópico Dominado (+40 XP)
                </span>
              ) : (
                <button
                  type="button"
                  onClick={handleMarcarComoEstudado}
                  className="px-3 py-1.5 text-xs font-semibold text-slate-800 bg-slate-100 hover:bg-slate-200 border border-slate-300 rounded-lg transition-colors inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <BookmarkCheck className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Marcar como Dominado (+40 XP)</span>
                </button>
              )}
            </div>

            {/* Didática em 3 Camadas */}
            {(() => {
              const camadas = gerarCamadasDidaticasTopico(disciplinaAtual.id, topicoAtual);
              return (
                <div className="pt-3 border-t border-slate-100 space-y-3">
                  <div className="flex flex-wrap items-center gap-1.5">
                    {(
                      [
                        { id: 'COMPLETA', label: 'Aula Completa' },
                        { id: 'MODO_DIRETO', label: '1. Modo Direto (Do Zero)' },
                        { id: 'MODO_PROVA', label: '2. Modo Prova & Não Confunda' },
                        { id: 'APLICACAO_PRATICA', label: '3. Aplicação Prática Passo a Passo' },
                      ] as const
                    ).map((tab) => (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setCamadaDidatica(tab.id)}
                        className={`px-3 py-1.5 text-xs font-semibold rounded-lg border transition-colors cursor-pointer ${
                          camadaDidatica === tab.id
                            ? 'bg-slate-900 text-white border-slate-900'
                            : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-slate-300'
                        }`}
                      >
                        {tab.label}
                      </button>
                    ))}
                  </div>

                  {camadaDidatica === 'MODO_DIRETO' && (
                    <div className="p-4 rounded-xl bg-indigo-50/70 border border-indigo-200 space-y-2.5 text-xs text-slate-800">
                      <p className="font-bold text-indigo-900">Entenda em 1 frase:</p>
                      <p className="leading-relaxed">{camadas.resumoUmaFrase}</p>
                      <p className="font-bold text-indigo-900 pt-1">Analogia e Mapa Mental Prático:</p>
                      <p className="leading-relaxed text-slate-700">{camadas.analogiaCotidiano}</p>
                    </div>
                  )}

                  {camadaDidatica === 'MODO_PROVA' && (
                    <div className="p-4 rounded-xl bg-amber-50/70 border border-amber-200 space-y-3 text-xs text-slate-800">
                      <div>
                        <span className="font-bold text-amber-900 block mb-1">
                          Sinal de Alerta na Prova (Pegadinha Clássica):
                        </span>
                        <p className="leading-relaxed">{camadas.sinalAlertaProva}</p>
                      </div>
                      <div className="space-y-2">
                        <span className="font-bold text-amber-900 block">Quadro "Não Confunda X com Y":</span>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                          {camadas.quadroNaoConfunda.map((item, i) => (
                            <div
                              key={i}
                              className="p-3 rounded-lg bg-white border border-amber-200/80 space-y-1"
                            >
                              <div className="font-bold text-slate-900">
                                {item.conceitoA} <span className="text-amber-700">vs.</span> {item.conceitoB}
                              </div>
                              <p className="text-[11px] text-slate-600 leading-relaxed">
                                {item.diferencaChave}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}

                  {camadaDidatica === 'APLICACAO_PRATICA' && (
                    <div className="p-4 rounded-xl bg-emerald-50/70 border border-emerald-200 space-y-3 text-xs text-slate-800">
                      <span className="font-bold text-emerald-900 block">
                        Roteiro Passo a Passo para Resolver Questões deste Tema:
                      </span>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {camadas.passoAPassoAplicado.map((p) => (
                          <div
                            key={p.passo}
                            className="p-3 rounded-lg bg-white border border-emerald-200/80 space-y-1"
                          >
                            <div className="font-bold text-emerald-900">
                              Passo {p.passo}: {p.titulo}
                            </div>
                            <p className="text-[11px] text-slate-600 leading-relaxed">{p.acao}</p>
                          </div>
                        ))}
                      </div>
                      <div className="pt-1">
                        <span className="font-bold text-emerald-900 block mb-1">
                          Checklist Rápido de Memorização:
                        </span>
                        <ul className="list-disc pl-4 space-y-1 text-[11px] text-slate-700">
                          {camadas.checklistMemorizacao.map((c, idx) => (
                            <li key={idx}>{c}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  )}
                </div>
              );
            })()}

            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 leading-snug max-w-3xl">
              {topicoAtual.titulo}
            </h2>
            <p className="text-sm text-slate-600 max-w-3xl leading-relaxed">{topicoAtual.subtitulo}</p>

            {/* Sumário Rápido da Aula */}
            <nav aria-label="Índice da aula" className="pt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs">
              {topicoAtual.secoesDoutrina.map((sec, i) => (
                <a
                  key={i}
                  href={`#secao-aula-${i}`}
                  className="inline-block py-1 text-indigo-700 hover:underline font-medium"
                >
                  {sec.titulo}
                </a>
              ))}
              {esquemasModulo && (
                <a href="#esquemas-visuais" className="text-orange-700 dark:text-yellow-400 hover:underline font-semibold">
                  Esquemas & Mnemônicos
                </a>
              )}
              <a href="#caso-aplicado" className="inline-block py-1 text-indigo-700 hover:underline font-medium">
                Caso Aplicado
              </a>
              <a href="#dicas-taticas" className="inline-block py-1 text-indigo-700 hover:underline font-medium">
                Dicas & Pegadinhas
              </a>
              <a href="#mini-check" className="inline-block py-1 text-indigo-700 hover:underline font-medium">
                Mini-Check ({topicoAtual.miniQuizFixacao.length})
              </a>
              <button
                type="button"
                onClick={() => setNotaAberta((prev) => !prev)}
                className="inline-flex items-center gap-1 text-amber-700 dark:text-amber-400 hover:underline font-semibold cursor-pointer"
              >
                <StickyNote className="w-3.5 h-3.5" />
                <span>
                  {obterNotaTopico(topicoAtual.id) ? 'Ver Nota Pessoal' : 'Adicionar Nota'}
                </span>
              </button>
              {(totalGrifos > 0 || totalNotas > 0) && (
                <span className="text-slate-400">
                  · {totalGrifos} grifos · {totalNotas} notas salvas offline
                </span>
              )}
            </nav>

            {notaAberta && (
              <div className="mt-3 p-3.5 rounded-xl bg-amber-50/80 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/70 space-y-2 max-w-3xl">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-amber-900 dark:text-amber-200 flex items-center gap-1.5">
                    <StickyNote className="w-3.5 h-3.5" /> Suas Notas deste Tópico (Salvas Automaticamente)
                  </span>
                  <button
                    type="button"
                    onClick={() => setNotaAberta(false)}
                    className="text-xs text-amber-700 dark:text-amber-300 hover:underline cursor-pointer"
                  >
                    Fechar
                  </button>
                </div>
                <textarea
                  value={obterNotaTopico(topicoAtual.id)}
                  onChange={(e) => salvarNotaTopico(topicoAtual.id, e.target.value)}
                  rows={3}
                  placeholder="Anote macetes próprios, artigos que sempre esquece ou dúvidas para revisar antes da prova..."
                  className="w-full px-3 py-2 text-xs rounded-lg border border-amber-300 dark:border-yellow-500/40 bg-white dark:bg-[#0e0e11] text-slate-800 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-amber-400"
                />
              </div>
            )}
          </header>

          {/* 1. Base Normativa & Dispositivos */}
          <section className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-2 max-w-3xl">
            <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
              <FileText className="w-3.5 h-3.5 text-slate-700" /> Base Legal e Núcleo Obrigatório
            </h3>
            <ul className="list-disc pl-4 space-y-1.5 text-xs text-slate-700 leading-relaxed">
              {topicoAtual.artigosOuFundamentos.map((art, i) => (
                <li key={i}>{art}</li>
              ))}
            </ul>
          </section>

          {/* 1B. Central Interativa de Esquemas Esquematizados & Mnemônicos Avançados */}
          {esquemasModulo && <EsquemasMnemonicosPanel dados={esquemasModulo} />}

          {/* 2. Seções Doutrinárias Completas com Marca-Texto Persistente */}
          <section className="space-y-6 max-w-3xl">
            {topicoAtual.secoesDoutrina.map((secao, idx) => {
              const corAtual = obterGrifoSecao(topicoAtual.id, idx);
              const estiloCor = ESTILOS_GRIFO[corAtual];
              const cores: CorMarcaTexto[] = ['amarelo', 'verde', 'azul', 'rosa', 'nenhuma'];
              return (
                <div
                  key={idx}
                  id={`secao-aula-${idx}`}
                  className={`space-y-2.5 scroll-mt-24 transition-colors ${estiloCor.classeSecao}`}
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <h3 className="text-base font-bold text-slate-900 leading-snug">{secao.titulo}</h3>
                    <div
                      className="inline-flex items-center gap-1 bg-slate-100 dark:bg-zinc-900 px-1.5 py-1 rounded-lg border border-slate-200 dark:border-zinc-700 shrink-0"
                      aria-label="Marca-texto da seção"
                    >
                      <Highlighter className="w-3 h-3 text-slate-400 mr-0.5" />
                      {cores.map((cor) => (
                        <button
                          key={cor}
                          type="button"
                          onClick={() =>
                            definirGrifoSecao(
                              topicoAtual.id,
                              idx,
                              cor === corAtual ? 'nenhuma' : cor
                            )
                          }
                          title={ESTILOS_GRIFO[cor].label}
                          aria-label={`Grifar seção: ${ESTILOS_GRIFO[cor].label}`}
                          className="w-6 h-6 inline-flex items-center justify-center rounded-full cursor-pointer"
                        >
                          <span
                            aria-hidden="true"
                            className={`w-3.5 h-3.5 rounded-full transition-transform ${ESTILOS_GRIFO[cor].swatch} ${
                              cor === corAtual
                                ? 'ring-2 ring-offset-1 ring-slate-900 dark:ring-white scale-110'
                                : 'opacity-75 hover:opacity-100'
                            }`}
                          />
                        </button>
                      ))}
                    </div>
                  </div>
                  <p className="text-sm text-slate-700 leading-relaxed whitespace-pre-line">{secao.conteudo}</p>
                  {secao.pontosChave && secao.pontosChave.length > 0 && (
                    <div className="bg-slate-50 dark:bg-[#141418] border border-slate-200 dark:border-[#2a2a31] rounded-lg px-3.5 py-2.5 space-y-1">
                      {secao.pontosChave.map((ponto, j) => (
                        <p key={j} className="text-xs text-slate-800 dark:text-zinc-200 leading-relaxed">
                          <strong className="text-orange-700 dark:text-yellow-400">Ponto-chave:</strong> {ponto}
                        </p>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </section>

          {/* 3. Tabela Comparativa (quando existir) */}
          {topicoAtual.tabelaComparativa && (
            <section className="space-y-2 pt-1 max-w-3xl">
              <h3 className="text-sm font-bold text-slate-900">{topicoAtual.tabelaComparativa.titulo}</h3>
              <div className="overflow-x-auto border border-slate-200 rounded-xl">
                <table className="min-w-full divide-y divide-slate-200 text-xs">
                  <thead className="bg-slate-100 text-slate-700">
                    <tr>
                      {topicoAtual.tabelaComparativa.colunas.map((col, idx) => (
                        <th key={idx} className="px-3.5 py-2.5 text-left font-bold">
                          {col}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 bg-white">
                    {topicoAtual.tabelaComparativa.linhas.map((linha, i) => (
                      <tr key={i} className="hover:bg-slate-50/60">
                        {linha.map((celula, j) => (
                          <td key={j} className="px-3.5 py-2.5 text-slate-700 align-top leading-relaxed">
                            {celula}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}

          {/* 4. Caso Prático Aplicado Passo a Passo */}
          <section
            id="caso-aplicado"
            className="bg-indigo-50/50 border border-indigo-200 rounded-xl p-5 space-y-3 max-w-3xl scroll-mt-24"
          >
            <h3 className="text-sm font-bold text-indigo-950 flex items-center gap-2">
              <BookOpenCheck className="w-4 h-4 text-indigo-700" />
              <span>{topicoAtual.exemploAplicado.titulo}</span>
            </h3>
            <p className="text-xs text-slate-800 leading-relaxed">{topicoAtual.exemploAplicado.cenario}</p>
            <div className="space-y-1.5 border-t border-indigo-100 pt-2.5">
              {topicoAtual.exemploAplicado.analisePassoAPasso.map((passo, i) => (
                <p key={i} className="text-xs text-slate-700 leading-relaxed">
                  {passo}
                </p>
              ))}
            </div>
            <div className="bg-white border border-indigo-100 rounded-lg p-3 text-xs text-indigo-950">
              <strong>Conclusão de Prova: </strong>
              {topicoAtual.exemploAplicado.conclusaoBanca}
            </div>
          </section>

          {/* 5. Jurisprudência & Perfil das Bancas */}
          {topicoAtual.jurisprudenciaVinculada.length > 0 && (
            <section className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-2 max-w-3xl">
              <h3 className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                <Gavel className="w-3.5 h-3.5 text-slate-700" />
                <span>Jurisprudência Vinculada & Padrão de Cobrança</span>
              </h3>
              <ul className="space-y-1.5 text-xs text-slate-700 leading-relaxed">
                {topicoAtual.jurisprudenciaVinculada.map((jur, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-slate-400 font-mono">•</span>
                    <span>{jur}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* 6. Mnemônicos (se houver) */}
          {topicoAtual.mnemonicos && topicoAtual.mnemonicos.length > 0 && (
            <section className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-2 max-w-3xl">
              <h3 className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                <Lightbulb className="w-4 h-4 text-amber-600" />
                <span>Mnemônicos & Fórmulas de Memorização</span>
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                {topicoAtual.mnemonicos.map((mnem, i) => (
                  <div key={i} className="p-3 bg-white rounded-lg border border-slate-200">
                    <div className="font-bold text-slate-900 font-mono">{mnem.sigla}</div>
                    <div className="text-slate-700 mt-0.5">{mnem.significado}</div>
                    <div className="text-[11px] text-slate-500 mt-1">{mnem.aplicacao}</div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* 7. Dicas Táticas de Prova */}
          {topicoAtual.dicasProva.length > 0 && (
            <section
              id="dicas-taticas"
              className="bg-emerald-50/50 p-4 rounded-xl border border-emerald-200 text-xs space-y-2 max-w-3xl scroll-mt-24"
            >
              <h3 className="font-bold text-emerald-950 flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                <span>Dicas Táticas de Prova</span>
              </h3>
              <ul className="space-y-1.5 text-slate-800 leading-relaxed">
                {topicoAtual.dicasProva.map((dica, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="font-mono text-emerald-700 font-bold tabular-nums">
                      {String(idx + 1).padStart(2, '0')}.
                    </span>
                    <span>{dica}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* 8. Pegadinha Mapeada & Comparativo Certo vs Pegadinha */}
          {(topicoAtual.armadilhaBanca || topicoAtual.pegadinhasComparadas.length > 0) && (
            <section className="bg-amber-50 p-4 rounded-xl border border-amber-200 text-amber-950 text-xs space-y-3 max-w-3xl">
              <div className="space-y-1">
                <h3 className="font-bold text-amber-900 flex items-center gap-1.5">
                  <AlertTriangle className="w-4 h-4 text-amber-700" />
                  <span>Pegadinha Clássica da Banca Examinadora</span>
                </h3>
                {topicoAtual.armadilhaBanca && (
                  <p className="leading-relaxed text-amber-900">{topicoAtual.armadilhaBanca}</p>
                )}
              </div>

              {topicoAtual.pegadinhasComparadas.length > 0 && (
                <div className="space-y-2 pt-2 border-t border-amber-200/80">
                  <div className="font-semibold text-amber-950">
                    Regra Correta vs Pegadinha da Banca
                  </div>
                  <div className="space-y-2">
                    {topicoAtual.pegadinhasComparadas.map((item, idx) => (
                      <div
                        key={idx}
                        className="grid grid-cols-1 md:grid-cols-2 gap-2.5 bg-white p-3 rounded-lg border border-amber-200/70"
                      >
                        <div className="space-y-1">
                          <div className="text-[11px] font-bold uppercase tracking-wide text-emerald-800">
                            Assertiva Correta
                          </div>
                          <p className="text-slate-800 leading-relaxed">{item.certo}</p>
                        </div>
                        <div className="space-y-1 md:border-l md:border-slate-200 md:pl-3">
                          <div className="text-[11px] font-bold uppercase tracking-wide text-rose-800">
                            Armadilha / Pegadinha
                          </div>
                          <p className="text-slate-700 leading-relaxed">{item.pegadinha}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </section>
          )}

          {/* 8. Mini-Check Interativo de Fixação Imediata */}
          <section
            id="mini-check"
            className="border border-slate-200 rounded-xl p-5 bg-slate-50/70 space-y-4 max-w-3xl scroll-mt-24"
          >
            <div>
              <h3 className="text-sm font-bold text-slate-900">
                Mini-Check de Fixação Imediata (+15 XP por acerto)
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Valide o que você acabou de estudar antes de avançar para a bateria de questões.
              </p>
            </div>

            <div className="space-y-4">
              {topicoAtual.miniQuizFixacao.map((mq, qIdx) => {
                const chave = `${topicoAtual.id}-${qIdx}`;
                const escolhida = respostasMiniQuiz[chave];
                const respondida = escolhida !== undefined;
                const acertou = respondida && escolhida === mq.corretaIndex;

                return (
                  <div key={chave} className="bg-white border border-slate-200 rounded-lg p-4 space-y-3 text-xs">
                    <p className="font-semibold text-slate-900 leading-relaxed">
                      <span className="font-mono text-slate-400 mr-1.5 tabular-nums">{qIdx + 1}.</span>
                      {mq.pergunta}
                    </p>

                    <div className="space-y-1.5">
                      {mq.opcoes.map((opcao, opIdx) => {
                        const selecionada = escolhida === opIdx;
                        const ehCorreta = opIdx === mq.corretaIndex;

                        let estiloBtn = 'border-slate-200 bg-white text-slate-700 hover:border-slate-400';
                        if (respondida) {
                          if (ehCorreta) {
                            estiloBtn = 'border-emerald-500 bg-emerald-50 text-emerald-950 font-semibold';
                          } else if (selecionada) {
                            estiloBtn = 'border-rose-400 bg-rose-50 text-rose-950';
                          } else {
                            estiloBtn = 'border-slate-100 bg-slate-50 text-slate-400';
                          }
                        }

                        return (
                          <button
                            key={opIdx}
                            type="button"
                            disabled={respondida}
                            onClick={() => handleResponderMiniQuiz(qIdx, opIdx, mq.corretaIndex)}
                            className={`w-full text-left px-3 py-2 rounded-lg border transition-colors cursor-pointer disabled:cursor-default ${estiloBtn}`}
                          >
                            <span className="font-mono font-bold mr-2">
                              {String.fromCharCode(65 + opIdx)})
                            </span>
                            {opcao}
                          </button>
                        );
                      })}
                    </div>

                    {respondida && (
                      <div
                        className={`p-3 rounded-lg border text-xs leading-relaxed ${
                          acertou
                            ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                            : 'bg-amber-50 border-amber-200 text-amber-950'
                        }`}
                      >
                        <strong>{acertou ? 'Acertou (+15 XP): ' : 'Revisar ponto: '}</strong>
                        {mq.explicacao}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>

          {/* Rodapé: Conexão Direta com Lei Seca & Questões do Assunto */}
          <footer className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              {topicoAtual.leiSecaDiplomaId && (
                <button
                  type="button"
                  onClick={handleIrParaLeiSeca}
                  className="px-3.5 py-2 text-xs font-semibold text-indigo-800 bg-indigo-50 hover:bg-indigo-100 border border-indigo-200 rounded-lg transition-colors inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Scale className="w-3.5 h-3.5" />
                  <span>{topicoAtual.leiSecaBusca ? 'Buscar na Lei Seca' : 'Abrir diploma de referência'}</span>
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {proximoTopico && (
                <button
                  type="button"
                  onClick={() => handleSelecionarTopico(proximoTopico.id)}
                  className="px-3.5 py-2 text-xs font-semibold text-slate-800 bg-slate-100 hover:bg-slate-200 border border-slate-300 rounded-lg transition-colors inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <span>Próximo Assunto</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              )}
              <button
                type="button"
                disabled={!treino}
                onClick={handleIrParaQuestoes}
                className="px-4 py-2 text-xs font-bold text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors inline-flex items-center gap-2 cursor-pointer shadow-xs"
              >
                <HelpCircle className="w-3.5 h-3.5" />
                <span>{treino?.rotulo ?? (bancoQuestoesCarregando ? 'Carregando questões…' : 'Sem questões disponíveis')}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </footer>
        </article>
      </div>
    </div>
  );
};
