import React, { useState, useEffect, useMemo, useRef } from 'react';
import { useApp } from '../context/AppContext';
import { CONCURSOS_DATA } from '../data/concursos';
import { useTopoDaQuestao } from '../hooks/useTopoDaQuestao';
import { normalizarNomeBanca } from '../utils/examClipper';
import type { ConcursoId, Questao, GrauConfiancaUsuario, TipoErroClassificacao } from '../types';
import { criarBuscaQuestoes, filtrarEstadoDaSessao } from '../utils/filtrosQuestoes';
import { ignorarAtalhoQuestao } from '../utils/atalhosQuestoes';
import {
  CheckCircle2,
  XCircle,
  HelpCircle,
  Bookmark,
  ChevronRight,
  ChevronLeft,
  Search,
  Shuffle,
  SlidersHorizontal,
  Strikethrough,
  Maximize2,
  Clock,
  Pause,
  Play,
  Timer,
  X,
} from 'lucide-react';
import { ImmersiveQuestionMode } from './ImmersiveQuestionMode';
import { EnunciadoQuestao, ProcedenciaQuestao, TextoProva } from './QuestaoConteudo';
import { QuestionExplanation } from './QuestionExplanation';
import {
  META_SEGUNDOS_POR_QUESTAO,
  calcularEstatisticasTempoSessao,
  classificarRitmoItem,
  formatarCronometro,
  obterMetaRitmo,
  type RegistroTempoItem,
} from '../utils/tempoQuestoes';
import type { FiltroEstadoQuestao } from '../utils/simuladoQuestoesIntelligence';

export const QuestionSolverView: React.FC = () => {
  const {
    concursoAtivoId,
    registrarTentativa,
    questoesFavoritas,
    alternarFavorito,
    questaoFocadaId,
    setQuestaoFocadaId,
    questoesPreset,
    setQuestoesPreset,
    todasQuestoes,
    tentativas,
    atualizarTipoErroTentativa,
    bancoQuestoesCarregando,
  } = useApp();

  // Filtros
  const [filtroConcurso, setFiltroConcurso] = useState<string>(questoesPreset?.concursoId || concursoAtivoId);
  const [filtroBanca, setFiltroBanca] = useState<string>('TODAS');
  // Recorte vindo de uma prova, aula ou tópico do edital.
  const [recorte, setRecorte] = useState<{ provaId?: string; topicosIds?: string[]; nome: string } | null>(null);
  const [filtrosAbertos, setFiltrosAbertos] = useState(false);
  const [filtroTipo, setFiltroTipo] = useState<string>('TODOS');
  const [filtroEstado, setFiltroEstado] = useState<FiltroEstadoQuestao>('TODOS');
  const [idsMantidosNoFiltroEstado, setIdsMantidosNoFiltroEstado] = useState<string[]>([]);
  const [alternativasRiscadas, setAlternativasRiscadas] = useState<Record<string, boolean>>({});
  const [filtroDisciplina, setFiltroDisciplina] = useState<string>(questoesPreset?.disciplinaId || 'TODAS');
  const [termoBusca, setTermoBusca] = useState<string>(questoesPreset?.busca || '');
  const [sementeEmbaralhar, setSementeEmbaralhar] = useState<number>(0);
  const [irParaInput, setIrParaInput] = useState<string>('');

  // Questão ativa
  const [indiceQuestao, setIndiceQuestao] = useState(0);
  const [respostaSelecionada, setRespostaSelecionada] = useState<string>('');
  const [confianca, setConfianca] = useState<GrauConfiancaUsuario>('ALTA');
  const [tipoErro, setTipoErro] = useState<TipoErroClassificacao | undefined>(undefined);
  const [respondida, setRespondida] = useState(false);
  const [segundosDecorridos, setSegundosDecorridos] = useState(0);
  const [cronometroPausado, setCronometroPausado] = useState(false);
  const [modoImersivo, setModoImersivo] = useState(false);
  const [abrirStatsAoEntrar, setAbrirStatsAoEntrar] = useState(false);
  const [registrosTempoSessao, setRegistrosTempoSessao] = useState<RegistroTempoItem[]>([]);

  // Foco direto a partir do Edital Verticalizado ou Manual Teórico (preset)
  useEffect(() => {
    if (questoesPreset) {
      setFiltroConcurso(questoesPreset.concursoId || 'TODOS');
      setFiltroBanca(questoesPreset.banca ? normalizarNomeBanca(questoesPreset.banca) : 'TODAS');
      setFiltroTipo(questoesPreset.tipo || 'TODOS');
      setRecorte(
        questoesPreset.provaId || questoesPreset.topicosIds?.length
          ? {
              provaId: questoesPreset.provaId,
              topicosIds: questoesPreset.topicosIds,
              nome: questoesPreset.topicoNome || 'Recorte selecionado',
            }
          : null
      );
      setFiltroEstado('TODOS');
      setIdsMantidosNoFiltroEstado([]);
      setFiltroDisciplina(questoesPreset.disciplinaId || 'TODAS');
      setTermoBusca(questoesPreset.busca || '');
      setSementeEmbaralhar(0);
      setIndiceQuestao(0);
      setQuestoesPreset(null);
    }
  }, [questoesPreset, setQuestoesPreset]);

  // Foco direto a partir da Central Teórica
  useEffect(() => {
    if (questaoFocadaId) {
      const qAlvo = todasQuestoes.find((q) => q.id === questaoFocadaId);
      if (qAlvo) {
        setFiltroEstado('TODOS');
        setIdsMantidosNoFiltroEstado([]);
        setFiltroConcurso('TODOS');
        setFiltroBanca('TODAS');
        setFiltroTipo('TODOS');
        setRecorte(null);
        setTermoBusca('');
        setSementeEmbaralhar(0);
        setFiltroDisciplina(qAlvo.disciplinaId);
        const idx = todasQuestoes.filter((q) => q.disciplinaId === qAlvo.disciplinaId).findIndex(
          (q) => q.id === questaoFocadaId
        );
        setIndiceQuestao(idx >= 0 ? idx : 0);
        setQuestaoFocadaId(null);
      }
    }
  }, [questaoFocadaId, setQuestaoFocadaId, todasQuestoes]);

  // Atualizar filtro quando o concurso ativo mudar manualmente
  useEffect(() => {
    if (!questaoFocadaId && !questoesPreset) {
      setFiltroConcurso(concursoAtivoId);
      setIndiceQuestao(0);
    }
  }, [concursoAtivoId]); // eslint-disable-line react-hooks/exhaustive-deps

  const temProvas = useMemo(() => todasQuestoes.some((q) => q.tipo === 'REAL'), [todasQuestoes]);
  // As opções acompanham a carreira escolhida: não oferecer disciplina que ela não cobra.
  const disciplinasDisponiveis = useMemo(() => {
    const mapa = new Map<string, { id: string; nome: string; total: number }>();
    for (const q of todasQuestoes) {
      if (filtroConcurso !== 'TODOS' && !q.concursoAlvo.includes(filtroConcurso as ConcursoId)) continue;
      const item = mapa.get(q.disciplinaId);
      if (item) item.total++;
      else mapa.set(q.disciplinaId, { id: q.disciplinaId, nome: q.disciplinaNome, total: 1 });
    }
    return [...mapa.values()].sort((a, b) => a.nome.localeCompare(b.nome));
  }, [todasQuestoes, filtroConcurso]);

  const bancasDisponiveis = useMemo(
    () => Array.from(new Set(todasQuestoes.map((q) => normalizarNomeBanca(q.banca)))).sort(),
    [todasQuestoes]
  );

  const buscar = useMemo(criarBuscaQuestoes, []);
  const questoesPorEstado = useMemo(
    () => filtrarEstadoDaSessao(todasQuestoes, tentativas, filtroEstado, idsMantidosNoFiltroEstado, questoesFavoritas),
    [todasQuestoes, tentativas, filtroEstado, idsMantidosNoFiltroEstado, questoesFavoritas]
  );
  const baseBusca = useMemo(
    () => questoesPorEstado.filter((q) =>
      (filtroConcurso === 'TODOS' || q.concursoAlvo.includes(filtroConcurso as ConcursoId)) &&
      (filtroTipo === 'TODOS' || (filtroTipo === 'TREINO' ? q.tipo !== 'REAL' : q.tipo === filtroTipo)) &&
      (!recorte?.provaId || Boolean(q.provas?.includes(recorte.provaId))) &&
      (!recorte?.topicosIds || recorte.topicosIds.includes(q.topicoId)) &&
      (filtroDisciplina === 'TODAS' || q.disciplinaId === filtroDisciplina) &&
      (filtroBanca === 'TODAS' || normalizarNomeBanca(q.banca) === filtroBanca)
    ),
    [questoesPorEstado, filtroConcurso, filtroTipo, filtroDisciplina, filtroBanca, recorte]
  );
  const questoesFiltradas = useMemo(() => {
    const filtradasComSessao = buscar(baseBusca, termoBusca);
    if (sementeEmbaralhar === 0) return filtradasComSessao;

    const copia = [...filtradasComSessao];
    let state = (sementeEmbaralhar * 2654435761) >>> 0;
    for (let i = copia.length - 1; i > 0; i--) {
      state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
      const j = state % (i + 1);
      const tmp = copia[i];
      copia[i] = copia[j];
      copia[j] = tmp;
    }
    return copia;
  }, [buscar, baseBusca, termoBusca, sementeEmbaralhar]);

  // Busca sem resultado na carreira: mostra quantas questões há no app inteiro, mantendo os outros filtros.
  const totalForaDaCarreira = useMemo(() => {
    if (questoesFiltradas.length || filtroConcurso === 'TODOS' || !termoBusca.trim() || recorte || filtroEstado !== 'TODOS') return 0;
    const todas = questoesPorEstado.filter((q) =>
      (filtroTipo === 'TODOS' || (filtroTipo === 'TREINO' ? q.tipo !== 'REAL' : q.tipo === filtroTipo)) &&
      (filtroBanca === 'TODAS' || normalizarNomeBanca(q.banca) === filtroBanca)
    );
    return buscar(todas, termoBusca).length;
  }, [questoesFiltradas.length, filtroConcurso, termoBusca, recorte, filtroEstado, questoesPorEstado, filtroTipo, filtroBanca, buscar]);

  const buscarEmTodasAsCarreiras = () => {
    setFiltroConcurso('TODOS');
    setFiltroDisciplina('TODAS');
    setIndiceQuestao(0);
  };

  const indiceSeguro = Math.min(indiceQuestao, Math.max(0, questoesFiltradas.length - 1));
  const questaoAtual: Questao | undefined = questoesFiltradas[indiceSeguro];
  const cartaoQuestaoRef = useTopoDaQuestao<HTMLElement>(questaoAtual?.id);

  // Se o banco crescer durante o estudo, a questão aberta continua sendo a mesma.
  const questaoAberta = useRef<{ banco: Questao[]; id?: string }>({ banco: todasQuestoes });
  useEffect(() => {
    const anterior = questaoAberta.current;
    if (anterior.banco !== todasQuestoes && anterior.id && anterior.id !== questaoAtual?.id) {
      const indice = questoesFiltradas.findIndex((q) => q.id === anterior.id);
      if (indice >= 0) setIndiceQuestao(indice);
    }
    questaoAberta.current = { banco: todasQuestoes, id: questaoAtual?.id };
  }, [todasQuestoes, questoesFiltradas, questaoAtual?.id]);

  // Restaurar estado se a questão já foi respondida nesta sessão; caso contrário zerar cronômetro
  useEffect(() => {
    const q = questoesFiltradas[indiceSeguro];
    const jaRespondida = q ? registrosTempoSessao.find((r) => r.questaoId === q.id) : undefined;
    if (jaRespondida) {
      setRespostaSelecionada(jaRespondida.respostaUsuario);
      setConfianca(jaRespondida.confianca);
      setRespondida(true);
      setSegundosDecorridos(jaRespondida.tempoSegundos);
      setCronometroPausado(true);
      setTipoErro(undefined);
    } else {
      setSegundosDecorridos(0);
      setCronometroPausado(false);
      setRespostaSelecionada('');
      setRespondida(false);
      setTipoErro(undefined);
    }
    setAlternativasRiscadas({});
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [questaoAtual?.id, indiceSeguro, filtroConcurso, filtroBanca, filtroTipo, filtroEstado, filtroDisciplina, termoBusca, sementeEmbaralhar]);

  // Cronômetro pausável por item (ticks a cada 1s)
  useEffect(() => {
    if (!questaoAtual || respondida || cronometroPausado) return;
    const id = window.setInterval(() => {
      setSegundosDecorridos((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(id);
  }, [questaoAtual, respondida, cronometroPausado]);

  // Atalho global "F" para entrar no Modo Imersivo quando não estiver digitando
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (modoImersivo || !questaoAtual || e.key.toLowerCase() !== 'f' || ignorarAtalhoQuestao(e)) return;
      e.preventDefault();
      setAbrirStatsAoEntrar(false);
      setModoImersivo(true);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [modoImersivo, questaoAtual]);

  const limparFiltros = () => {
    setFiltroConcurso('TODOS');
    setFiltroBanca('TODAS');
    setFiltroTipo('TODOS');
    setFiltroEstado('TODOS');
    setIdsMantidosNoFiltroEstado([]);
    setFiltroDisciplina('TODAS');
    setRecorte(null);
    setTermoBusca('');
    setIndiceQuestao(0);
    setSementeEmbaralhar(0);
  };

  const ehFavorita = !!questaoAtual && questoesFavoritas.includes(questaoAtual.id);
  const acertou = respondida && respostaSelecionada.toUpperCase() === questaoAtual?.gabaritoOficial.toUpperCase();
  const ritmoAtual = classificarRitmoItem(segundosDecorridos, META_SEGUNDOS_POR_QUESTAO);
  const metaRitmoAtual = obterMetaRitmo(ritmoAtual);
  const statsSessao = calcularEstatisticasTempoSessao(registrosTempoSessao, META_SEGUNDOS_POR_QUESTAO);

  const handleConfirmarResposta = () => {
    if (!questaoAtual || !respostaSelecionada || respondida) return;
    const duracaoSegundos = Math.max(1, segundosDecorridos);
    const acertouAgora = respostaSelecionada.toUpperCase() === questaoAtual.gabaritoOficial.toUpperCase();
    setRespondida(true);
    setCronometroPausado(true);
    if (filtroEstado === 'NAO_RESOLVIDAS' || filtroEstado === 'ERRADAS_RECENTES') {
      setIdsMantidosNoFiltroEstado((prev) =>
        prev.includes(questaoAtual.id) ? prev : [...prev, questaoAtual.id]
      );
    }
    const causa = tipoErro ?? (confianca === 'BAIXA' ? 'CHUTE' : undefined);
    setTipoErro(causa);
    registrarTentativa(questaoAtual, respostaSelecionada, duracaoSegundos, confianca, causa);
    setRegistrosTempoSessao((prev) => {
      const novo: RegistroTempoItem = {
        questaoId: questaoAtual.id,
        numeroOrdem: indiceSeguro + 1,
        disciplinaNome: questaoAtual.disciplinaNome,
        topicoNome: questaoAtual.topicoNome,
        respostaUsuario: respostaSelecionada,
        gabaritoOficial: questaoAtual.gabaritoOficial,
        acertou: acertouAgora,
        confianca,
        tempoSegundos: duracaoSegundos,
        respondidaEmIso: new Date().toISOString(),
      };
      const existeIdx = prev.findIndex((r) => r.questaoId === questaoAtual.id);
      if (existeIdx >= 0) {
        const copia = [...prev];
        copia[existeIdx] = novo;
        return copia;
      }
      return [...prev, novo];
    });
  };

  const handleIrParaQuestao = (e: React.FormEvent) => {
    e.preventDefault();
    const num = parseInt(irParaInput, 10);
    if (!Number.isNaN(num) && num >= 1 && num <= questoesFiltradas.length) {
      setIndiceQuestao(num - 1);
      setIrParaInput('');
    }
  };

  // A causa muda a data da próxima revisão, por isso é gravada na tentativa.
  const handleCausaDoErro = (causa: TipoErroClassificacao) => {
    setTipoErro(causa);
    if (questaoAtual && respondida) atualizarTipoErroTentativa(questaoAtual.id, causa);
  };

  const filtrosAtivos = [
    filtroConcurso !== concursoAtivoId,
    filtroBanca !== 'TODAS',
    filtroDisciplina !== 'TODAS',
  ].filter(Boolean).length;

  const handleReiniciarSessao = () => {
    setRegistrosTempoSessao([]);
    setIdsMantidosNoFiltroEstado([]);
    setRespostaSelecionada('');
    setRespondida(false);
    setSegundosDecorridos(0);
    setCronometroPausado(false);
    setTipoErro(undefined);
  };

  const seletor =
    'min-h-11 w-full px-3 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 dark:bg-[#0b0b0f] dark:border-[#2e2e3a] dark:text-[#e6e6eb]';
  const rotuloSeletor = 'text-xs font-medium text-slate-600 dark:text-[#b4b4c2] space-y-1';

  return (
    <div className="space-y-5">
      {modoImersivo && questaoAtual && (
        <ImmersiveQuestionMode
          questoes={questoesFiltradas}
          indiceAtual={indiceSeguro}
          onIrParaIndice={setIndiceQuestao}
          respostaSelecionada={respostaSelecionada}
          onSelecionarResposta={setRespostaSelecionada}
          confianca={confianca}
          onAlterarConfianca={setConfianca}
          tipoErro={tipoErro}
          onAlterarTipoErro={handleCausaDoErro}
          respondida={respondida}
          onConfirmarResposta={handleConfirmarResposta}
          segundosDecorridos={segundosDecorridos}
          cronometroPausado={cronometroPausado}
          onAlternarPausa={() => setCronometroPausado((p) => !p)}
          ehFavorita={ehFavorita}
          onAlternarFavorito={alternarFavorito}
          registrosSessao={registrosTempoSessao}
          onReiniciarSessao={handleReiniciarSessao}
          onSair={() => {
            setModoImersivo(false);
            setAbrirStatsAoEntrar(false);
          }}
          abrirEstatisticasInicial={abrirStatsAoEntrar}
        />
      )}

      <header className="space-y-4 border-b border-slate-200 pb-4 dark:border-[#1b1b22]">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-[#e6e6eb]">Questões</h1>
            <p className="text-sm text-slate-600 mt-0.5 tabular-nums dark:text-[#b4b4c2]" role="status">
              {bancoQuestoesCarregando
                ? 'Carregando o banco de questões…'
                : `${questoesFiltradas.length.toLocaleString('pt-BR')} ${questoesFiltradas.length === 1 ? 'questão' : 'questões'} nesta seleção`}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setSementeEmbaralhar((prev) => (prev ? 0 : Date.now() % 100000 + 1));
                setIndiceQuestao(0);
              }}
              aria-pressed={sementeEmbaralhar !== 0}
              disabled={!questaoAtual}
              className={`inline-flex items-center gap-1.5 min-h-10 px-3 text-xs font-semibold border rounded-lg transition-colors cursor-pointer disabled:opacity-50 ${
                sementeEmbaralhar
                  ? 'bg-slate-900 text-white border-slate-900 dark:bg-[#e6e6eb] dark:text-[#050506]'
                  : 'text-slate-700 bg-white border-slate-300 hover:border-slate-400 dark:bg-[#0b0b0f] dark:border-[#2e2e3a] dark:text-[#cfcfd8]'
              }`}
            >
              <Shuffle className="w-3.5 h-3.5" aria-hidden="true" />
              Embaralhar
            </button>
            <button
              type="button"
              onClick={() => {
                setAbrirStatsAoEntrar(false);
                setModoImersivo(true);
              }}
              title="Tela cheia, sem distrações (tecla F)"
              disabled={!questaoAtual}
              className="inline-flex items-center gap-1.5 min-h-10 px-3 text-xs font-semibold text-slate-700 bg-white border border-slate-300 hover:border-slate-400 rounded-lg transition-colors cursor-pointer disabled:opacity-50 dark:bg-[#0b0b0f] dark:border-[#2e2e3a] dark:text-[#cfcfd8]"
            >
              <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
              Tela cheia
            </button>
          </div>
        </div>

        <div className="flex gap-2">
          <label className="relative flex-1 min-w-0">
            <span className="sr-only">Buscar questões por palavra, lei, artigo ou assunto</span>
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true" />
            <input
              type="search"
              value={termoBusca}
              onChange={(e) => {
                setTermoBusca(e.target.value);
                setIndiceQuestao(0);
              }}
              placeholder="Palavra, lei, artigo ou assunto"
              className="w-full min-h-11 pl-9 pr-3 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-500 dark:bg-[#0b0b0f] dark:border-[#2e2e3a] dark:text-[#e6e6eb] dark:placeholder:text-[#9898a6]"
            />
          </label>
          <button
            type="button"
            onClick={() => setFiltrosAbertos((v) => !v)}
            aria-expanded={filtrosAbertos}
            aria-controls="filtros-questoes"
            className="md:hidden inline-flex items-center gap-1.5 min-h-11 px-3.5 text-sm font-semibold text-slate-800 bg-white border border-slate-300 rounded-lg cursor-pointer dark:bg-[#0b0b0f] dark:border-[#2e2e3a] dark:text-[#e6e6eb]"
          >
            <SlidersHorizontal className="w-4 h-4" aria-hidden="true" />
            Filtros{filtrosAtivos > 0 && ` (${filtrosAtivos})`}
          </button>
        </div>

        <div id="filtros-questoes" className={`${filtrosAbertos ? 'grid' : 'hidden'} md:grid gap-3 sm:grid-cols-2 lg:grid-cols-4`}>
          <label className={rotuloSeletor}>
            <span className="block">Carreira</span>
            <select
              aria-label="Filtrar por carreira"
              value={filtroConcurso}
              onChange={(e) => {
                setFiltroConcurso(e.target.value);
                setFiltroDisciplina('TODAS');
                setIndiceQuestao(0);
              }}
              className={seletor}
            >
              <option value="TODOS">Todas as carreiras</option>
              {(['Nacional', 'Norte', 'Nordeste', 'Centro-Oeste', 'Sudeste', 'Sul'] as const).map((reg) => {
                const grupo = CONCURSOS_DATA.filter((c) => (c.regiao || 'Nacional') === reg);
                return grupo.length === 0 ? null : (
                  <optgroup key={reg} label={reg}>
                    {grupo.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.sigla} — {c.cargo}
                      </option>
                    ))}
                  </optgroup>
                );
              })}
            </select>
          </label>
          <label className={rotuloSeletor}>
            <span className="block">Disciplina</span>
            <select
              aria-label="Filtrar por disciplina"
              value={filtroDisciplina}
              onChange={(e) => {
                setFiltroDisciplina(e.target.value);
                setIndiceQuestao(0);
              }}
              className={seletor}
            >
              <option value="TODAS">Todas as disciplinas</option>
              {disciplinasDisponiveis.map((disc) => (
                <option key={disc.id} value={disc.id}>
                  {disc.nome} ({disc.total.toLocaleString('pt-BR')})
                </option>
              ))}
            </select>
          </label>
          <label className={rotuloSeletor}>
            <span className="block">Origem</span>
            <select
              aria-label="Filtrar por origem da questão"
              value={filtroTipo}
              onChange={(e) => {
                setFiltroTipo(e.target.value);
                setIndiceQuestao(0);
              }}
              className={seletor}
            >
              <option value="TODOS">Provas oficiais e treino</option>
              <option value="REAL" disabled={!temProvas}>Só provas oficiais</option>
              <option value="TREINO">Só treino inédito</option>
            </select>
          </label>
          <label className={rotuloSeletor}>
            <span className="block">Banca</span>
            <select
              aria-label="Filtrar por banca"
              value={filtroBanca}
              onChange={(e) => {
                setFiltroBanca(e.target.value);
                setIndiceQuestao(0);
              }}
              className={seletor}
            >
              <option value="TODAS">Todas as bancas</option>
              {bancasDisponiveis.map((b) => (
                <option key={b} value={b}>
                  {b}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filtrar pelo seu histórico">
          {(
            [
              { id: 'TODOS', label: 'Todas' },
              { id: 'NAO_RESOLVIDAS', label: 'Não resolvidas' },
              { id: 'ERRADAS_RECENTES', label: 'Que errei' },
              { id: 'FAVORITAS', label: `Favoritas${questoesFavoritas.length ? ` (${questoesFavoritas.length})` : ''}` },
            ] as const
          ).map((chip) => (
            <button
              key={chip.id}
              type="button"
              aria-pressed={filtroEstado === chip.id}
              onClick={() => {
                setFiltroEstado(chip.id);
                setIdsMantidosNoFiltroEstado([]);
                setIndiceQuestao(0);
              }}
              className={`min-h-10 px-3.5 text-xs font-semibold rounded-full border transition-colors cursor-pointer ${
                filtroEstado === chip.id
                  ? 'bg-slate-900 text-white border-slate-900 dark:bg-[#e6e6eb] dark:text-[#050506] dark:border-[#e6e6eb]'
                  : 'bg-white text-slate-700 border-slate-300 hover:border-slate-400 dark:bg-[#0b0b0f] dark:text-[#cfcfd8] dark:border-[#2e2e3a]'
              }`}
            >
              {chip.label}
            </button>
          ))}
          {recorte && (
            <button
              type="button"
              onClick={() => {
                setRecorte(null);
                setIndiceQuestao(0);
              }}
              aria-label={`Remover o recorte ${recorte.nome}`}
              className="inline-flex items-center gap-1.5 min-h-10 px-3.5 text-xs font-semibold rounded-full border border-orange-300 bg-orange-50 text-orange-900 cursor-pointer text-left dark:bg-orange-500/12 dark:border-orange-500/35 dark:text-orange-200"
            >
              {recorte.provaId ? 'Prova' : 'Tema'}: {recorte.nome}
              <X className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            </button>
          )}
        </div>
      </header>

      {bancoQuestoesCarregando && !questaoAtual ? (
        <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4 animate-pulse dark:bg-[#0b0b0f] dark:border-[#1b1b22]" aria-hidden="true">
          <div className="h-4 w-1/3 bg-slate-200 rounded dark:bg-[#1b1b22]" />
          <div className="h-20 bg-slate-100 rounded dark:bg-[#14141c]" />
          {[0, 1, 2, 3].map((i) => <div key={i} className="h-12 bg-slate-100 rounded dark:bg-[#14141c]" />)}
        </div>
      ) : !questaoAtual ? (
        <div role="status" className="bg-white border border-slate-200 rounded-xl p-8 text-center space-y-3 dark:bg-[#0b0b0f] dark:border-[#1b1b22]">
          <HelpCircle className="w-8 h-8 text-slate-400 mx-auto" aria-hidden="true" />
          <h2 className="font-bold text-slate-900 text-base dark:text-[#e6e6eb]">
            {filtroEstado === 'FAVORITAS' && !questoesFavoritas.length
              ? 'Você ainda não favoritou questões'
              : filtroEstado === 'ERRADAS_RECENTES'
              ? 'Nenhum erro pendente aqui'
              : 'Nenhuma questão com esses filtros'}
          </h2>
          <p className="text-sm text-slate-600 dark:text-[#b4b4c2]">
            {filtroEstado === 'FAVORITAS' && !questoesFavoritas.length
              ? 'Toque no marcador de uma questão para guardá-la nesta lista.'
              : totalForaDaCarreira
              ? `A carreira escolhida não tem questões sobre esse termo. ${totalForaDaCarreira === 1 ? 'Há 1 questão' : `Há ${totalForaDaCarreira.toLocaleString('pt-BR')} questões`} em outras carreiras.`
              : 'Remova um filtro ou busque por outro termo.'}
          </p>
          <div className="flex flex-wrap justify-center gap-2">
            {totalForaDaCarreira > 0 && (
              <button
                type="button"
                onClick={buscarEmTodasAsCarreiras}
                className="min-h-10 px-4 text-xs font-semibold text-white bg-orange-600 hover:bg-orange-700 rounded-lg cursor-pointer"
              >
                Buscar em todas as carreiras
              </button>
            )}
            <button
              type="button"
              onClick={limparFiltros}
              className={`min-h-10 px-4 text-xs font-semibold rounded-lg cursor-pointer ${
                totalForaDaCarreira
                  ? 'text-slate-700 border border-slate-300 hover:bg-slate-50 dark:text-[#dcdce4] dark:border-[#2a2a35] dark:hover:bg-[#14141c]'
                  : 'text-white bg-orange-600 hover:bg-orange-700'
              }`}
            >
              Limpar filtros
            </button>
          </div>
        </div>
      ) : (
        <article
          ref={cartaoQuestaoRef}
          className="bg-white border border-slate-200 rounded-xl p-4 sm:p-6 space-y-5 scroll-mt-20 dark:bg-[#0b0b0f] dark:border-[#1b1b22]"
        >
          <div className="flex flex-wrap items-start justify-between gap-3 pb-4 border-b border-slate-100 dark:border-[#1b1b22]">
            <div className="space-y-1.5 min-w-0">
              <ProcedenciaQuestao questao={questaoAtual} />
              <p className="text-xs text-slate-600 dark:text-[#b4b4c2]">
                <span className="font-semibold text-slate-800 dark:text-[#dcdce4]">{questaoAtual.disciplinaNome}</span>
                {' / '}
                {questaoAtual.topicoNome}
              </p>
            </div>
            <div className="flex items-center gap-1">
              <div
                className={`inline-flex items-center gap-1.5 h-10 pl-2.5 pr-1 rounded-lg border text-xs tabular-nums font-semibold ${metaRitmoAtual.corBadge}`}
                title="Tempo nesta questão (meta: 2 minutos)"
              >
                <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{formatarCronometro(segundosDecorridos)}</span>
                {!respondida && (
                  <button
                    type="button"
                    onClick={() => setCronometroPausado((p) => !p)}
                    className="w-8 h-8 grid place-items-center rounded hover:bg-black/10 dark:hover:bg-white/10 cursor-pointer"
                    aria-label={cronometroPausado ? 'Retomar cronômetro' : 'Pausar cronômetro'}
                  >
                    {cronometroPausado ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
                  </button>
                )}
              </div>
              {statsSessao.totalRespondidas > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    setAbrirStatsAoEntrar(true);
                    setModoImersivo(true);
                  }}
                  aria-label="Abrir estatísticas da sessão"
                  title="Estatísticas da sessão"
                  className="w-10 h-10 grid place-items-center rounded-lg text-slate-600 hover:bg-slate-100 dark:text-[#b4b4c2] dark:hover:bg-[#14141c] cursor-pointer"
                >
                  <Timer className="w-4 h-4" aria-hidden="true" />
                </button>
              )}
              <button
                type="button"
                onClick={() => alternarFavorito(questaoAtual.id)}
                aria-pressed={ehFavorita}
                aria-label={ehFavorita ? 'Remover dos favoritos' : 'Favoritar questão'}
                title={ehFavorita ? 'Remover dos favoritos' : 'Favoritar questão'}
                className={`w-10 h-10 grid place-items-center rounded-lg hover:bg-slate-100 dark:hover:bg-[#14141c] transition-colors cursor-pointer ${
                  ehFavorita ? 'text-amber-600 dark:text-yellow-400' : 'text-slate-500 dark:text-[#9898a6]'
                }`}
              >
                <Bookmark className={`w-4 h-4 ${ehFavorita ? 'fill-current' : ''}`} />
              </button>
            </div>
          </div>

          <EnunciadoQuestao questao={questaoAtual} />

          <div className="space-y-2.5" role="group" aria-label="Alternativas">
            {questaoAtual.alternativas?.map((alt) => {
              const selecionada = respostaSelecionada === alt.letra;
              const riscada = Boolean(alternativasRiscadas[`${questaoAtual.id}:${alt.letra}`]);
              const ehCorreta = alt.letra.toUpperCase() === questaoAtual.gabaritoOficial.toUpperCase();
              const estilo = respondida
                ? ehCorreta
                  ? 'border-emerald-500 bg-emerald-50 text-emerald-950 dark:bg-emerald-500/12 dark:text-emerald-100'
                  : selecionada
                  ? 'border-rose-500 bg-rose-50 text-rose-950 dark:bg-rose-500/12 dark:text-rose-100'
                  : 'border-slate-200 text-slate-600 dark:border-[#1b1b22] dark:text-[#9898a6]'
                : selecionada
                ? 'border-orange-600 bg-orange-50 text-slate-900 ring-1 ring-orange-600 dark:bg-orange-500/12 dark:text-[#e6e6eb]'
                : 'border-slate-200 bg-white text-slate-800 hover:border-slate-400 dark:border-[#2e2e3a] dark:bg-[#0b0b0f] dark:text-[#dcdce4] dark:hover:border-[#4a4a5a]';
              return (
                <div key={alt.letra} className="flex items-stretch gap-1.5">
                  <button
                    type="button"
                    disabled={respondida}
                    aria-pressed={selecionada}
                    onClick={() => setRespostaSelecionada(alt.letra)}
                    className={`flex-1 min-h-12 text-left p-3 sm:p-3.5 rounded-lg border transition-colors text-sm sm:text-[15px] flex items-start gap-3 cursor-pointer disabled:cursor-default ${estilo} ${
                      riscada && !respondida ? 'opacity-60 line-through' : ''
                    }`}
                  >
                    <span
                      className={`w-6 h-6 rounded-md grid place-items-center font-bold text-xs shrink-0 ${
                        selecionada && !respondida
                          ? 'bg-orange-600 text-white'
                          : 'bg-slate-100 text-slate-700 dark:bg-[#1b1b22] dark:text-[#cfcfd8]'
                      }`}
                    >
                      {alt.letra}
                    </span>
                    <span className="min-w-0 leading-relaxed wrap-anywhere"><TextoProva texto={alt.textoMarcado ?? alt.texto} /></span>
                    {respondida && ehCorreta && <span className="sr-only">(gabarito)</span>}
                    {respondida && selecionada && !ehCorreta && <span className="sr-only">(sua resposta)</span>}
                  </button>
                  {!respondida && questaoAtual.formato === 'MULTIPLA_ESCOLHA' && (
                    <button
                      type="button"
                      title={riscada ? 'Desfazer risco' : 'Riscar alternativa'}
                      aria-label={riscada ? `Desfazer risco da alternativa ${alt.letra}` : `Riscar alternativa ${alt.letra}`}
                      aria-pressed={riscada}
                      onClick={() =>
                        setAlternativasRiscadas((prev) => ({
                          ...prev,
                          [`${questaoAtual.id}:${alt.letra}`]: !prev[`${questaoAtual.id}:${alt.letra}`],
                        }))
                      }
                      className={`w-11 grid place-items-center rounded-lg border transition-colors cursor-pointer shrink-0 ${
                        riscada
                          ? 'bg-rose-50 border-rose-300 text-rose-700 dark:bg-rose-500/12 dark:border-rose-500/35 dark:text-rose-300'
                          : 'bg-white border-slate-200 text-slate-500 hover:text-slate-800 hover:border-slate-400 dark:bg-[#0b0b0f] dark:border-[#2e2e3a] dark:text-[#9898a6]'
                      }`}
                    >
                      <Strikethrough className="w-4 h-4" aria-hidden="true" />
                    </button>
                  )}
                </div>
              );
            })}
          </div>

          {!respondida ? (
            <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4 dark:border-[#1b1b22]">
              <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Grau de certeza">
                <span className="text-xs text-slate-600 mr-1 dark:text-[#b4b4c2]">Sua certeza:</span>
                {(['ALTA', 'MEDIA', 'BAIXA'] as GrauConfiancaUsuario[]).map((nivel) => (
                  <button
                    key={nivel}
                    type="button"
                    aria-pressed={confianca === nivel}
                    onClick={() => setConfianca(nivel)}
                    className={`min-h-10 px-3 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                      confianca === nivel
                        ? 'bg-slate-900 text-white dark:bg-[#e6e6eb] dark:text-[#050506]'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-[#14141c] dark:text-[#cfcfd8] dark:hover:bg-[#23232c]'
                    }`}
                  >
                    {nivel === 'ALTA' ? 'Tenho certeza' : nivel === 'MEDIA' ? 'Estou em dúvida' : 'Chute'}
                  </button>
                ))}
              </div>
              <button
                type="button"
                disabled={!respostaSelecionada}
                onClick={handleConfirmarResposta}
                className="min-h-11 px-6 text-sm font-bold text-white bg-orange-600 hover:bg-orange-700 disabled:opacity-45 rounded-lg transition-colors cursor-pointer disabled:cursor-not-allowed"
              >
                Responder
              </button>
            </div>
          ) : (
            <div className="space-y-4 pt-4 border-t border-slate-200 dark:border-[#1b1b22]">
              <div
                role="status"
                className={`p-4 rounded-xl border flex flex-wrap items-center justify-between gap-3 ${
                  acertou
                    ? 'bg-emerald-50 text-emerald-950 border-emerald-200 dark:bg-emerald-500/12 dark:text-emerald-100 dark:border-emerald-500/35'
                    : 'bg-rose-50 text-rose-950 border-rose-200 dark:bg-rose-500/12 dark:text-rose-100 dark:border-rose-500/35'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  {acertou ? (
                    <CheckCircle2 className="w-5 h-5 shrink-0" aria-hidden="true" />
                  ) : (
                    <XCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
                  )}
                  <div>
                    <p className="font-bold text-base">{acertou ? 'Você acertou' : 'Você errou'}</p>
                    <p className="text-xs tabular-nums">
                      Gabarito {questaoAtual.gabaritoOficial}, sua resposta {respostaSelecionada}, em{' '}
                      {formatarCronometro(segundosDecorridos)}
                    </p>
                  </div>
                </div>
                {(!acertou || confianca === 'BAIXA') && (
                  <label className="flex flex-wrap items-center gap-2 text-xs font-semibold">
                    {acertou ? 'Como foi' : 'Por que errei'}
                    <select
                      value={tipoErro || (confianca === 'BAIXA' ? 'CHUTE' : 'FALTA_CONHECIMENTO')}
                      onChange={(e) => handleCausaDoErro(e.target.value as TipoErroClassificacao)}
                      className="min-h-10 text-sm font-medium px-2 rounded-lg bg-white border border-slate-300 text-slate-900 dark:bg-[#0b0b0f] dark:border-[#2e2e3a] dark:text-[#e6e6eb]"
                    >
                      <option value="FALTA_CONHECIMENTO">Não sabia o conteúdo</option>
                      <option value="ESQUECIMENTO">Esqueci</option>
                      <option value="INTERPRETACAO">Interpretei mal</option>
                      <option value="DESATENCAO">Falta de atenção</option>
                      <option value="CONFUSAO_CONCEITUAL">Confundi conceitos</option>
                      <option value="APLICACAO_INADEQUADA">Apliquei a regra errada</option>
                      <option value="ERRO_CALCULO">Errei a conta</option>
                      <option value="FALTA_TEMPO">Faltou tempo</option>
                      <option value="CHUTE">Chutei</option>
                    </select>
                  </label>
                )}
              </div>
              <QuestionExplanation key={questaoAtual.id} questao={questaoAtual} />
            </div>
          )}

          <nav aria-label="Navegar entre as questões" className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3 dark:border-[#1b1b22]">
            <button
              type="button"
              disabled={indiceSeguro === 0}
              onClick={() => setIndiceQuestao(Math.max(0, indiceSeguro - 1))}
              className="min-h-11 px-4 text-sm font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg disabled:opacity-40 transition-colors inline-flex items-center gap-1 cursor-pointer disabled:cursor-not-allowed dark:bg-[#14141c] dark:text-[#cfcfd8] dark:hover:bg-[#23232c]"
            >
              <ChevronLeft className="w-4 h-4" aria-hidden="true" /> Anterior
            </button>
            <form onSubmit={handleIrParaQuestao} className="order-last sm:order-none w-full sm:w-auto flex items-center justify-center gap-2 text-sm text-slate-600 tabular-nums dark:text-[#b4b4c2]">
              <label className="flex items-center gap-2">
                Questão
                <input
                  type="number"
                  inputMode="numeric"
                  min={1}
                  max={questoesFiltradas.length}
                  value={irParaInput}
                  onChange={(e) => setIrParaInput(e.target.value)}
                  placeholder={String(indiceSeguro + 1)}
                  aria-label={`Questão ${indiceSeguro + 1} de ${questoesFiltradas.length}. Digite outro número e tecle Enter`}
                  className="w-20 min-h-10 px-2 text-center border border-slate-300 rounded-lg bg-white text-slate-900 placeholder:text-slate-700 dark:bg-[#0b0b0f] dark:border-[#2e2e3a] dark:text-[#e6e6eb] dark:placeholder:text-[#cfcfd8]"
                />
              </label>
              <span>de {questoesFiltradas.length.toLocaleString('pt-BR')}</span>
              <button type="submit" className="sr-only focus:not-sr-only">Ir</button>
            </form>
            <button
              type="button"
              disabled={indiceSeguro >= questoesFiltradas.length - 1}
              onClick={() => setIndiceQuestao(Math.min(questoesFiltradas.length - 1, indiceSeguro + 1))}
              className={`min-h-11 px-4 text-sm font-semibold rounded-lg disabled:opacity-40 transition-colors inline-flex items-center gap-1 cursor-pointer disabled:cursor-not-allowed ${
                respondida
                  ? 'text-white bg-orange-600 hover:bg-orange-700'
                  : 'text-slate-700 bg-slate-100 hover:bg-slate-200 dark:bg-[#14141c] dark:text-[#cfcfd8] dark:hover:bg-[#23232c]'
              }`}
            >
              {respondida ? 'Próxima' : 'Pular'} <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </nav>
        </article>
      )}
    </div>
  );
};
