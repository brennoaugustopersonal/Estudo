import React, { useState, useEffect, useMemo } from 'react';
import { useApp } from '../context/AppContext';
import { CONCURSOS_DATA } from '../data/concursos';
import { normalizarNomeBanca } from '../utils/examClipper';
import { sanitizarUrlExterna } from '../utils/urlSecurity';
import { Questao, GrauConfiancaUsuario, TipoErroClassificacao } from '../types';
import {
  ExternalLink,
  CheckCircle2,
  XCircle,
  HelpCircle,
  Bookmark,
  ChevronRight,
  ChevronLeft,
  Filter,
  Search,
  Shuffle,
  Maximize2,
  Clock,
  Pause,
  Play,
  Timer,
} from 'lucide-react';
import { ImmersiveQuestionMode } from './ImmersiveQuestionMode';
import {
  META_SEGUNDOS_POR_QUESTAO,
  calcularEstatisticasTempoSessao,
  classificarRitmoItem,
  formatarCronometro,
  obterMetaRitmo,
  type RegistroTempoItem,
} from '../utils/tempoQuestoes';
import {
  filtrarQuestoesPorEstadoEstudo,
  type FiltroEstadoQuestao,
} from '../utils/simuladoQuestoesIntelligence';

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
  } = useApp();

  // Filtros
  const [filtroConcurso, setFiltroConcurso] = useState<string>(questoesPreset?.concursoId || concursoAtivoId);
  const [filtroBanca, setFiltroBanca] = useState<string>('TODAS');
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
      setFiltroBanca(questoesPreset.banca || 'TODAS');
      setFiltroTipo('TODOS');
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
        setFiltroConcurso('TODOS');
        setFiltroBanca('TODAS');
        setFiltroTipo('TODOS');
        setTermoBusca('');
        setSementeEmbaralhar(0);
        setFiltroDisciplina(qAlvo.disciplinaId);
        const idx = todasQuestoes.filter((q) => q.disciplinaId === qAlvo.disciplinaId).findIndex(
          (q) => q.id === questaoFocadaId
        );
        setIndiceQuestao(idx >= 0 ? idx : 0);
      }
      setQuestaoFocadaId(null);
    }
  }, [questaoFocadaId, setQuestaoFocadaId, todasQuestoes]);

  // Atualizar filtro quando o concurso ativo mudar manualmente
  useEffect(() => {
    if (!questaoFocadaId && !questoesPreset) {
      setFiltroConcurso(concursoAtivoId);
      setIndiceQuestao(0);
    }
  }, [concursoAtivoId]); // eslint-disable-line react-hooks/exhaustive-deps

  const disciplinasDisponiveis = useMemo(
    () =>
      Array.from(new Map(todasQuestoes.map((q) => [q.disciplinaId, q.disciplinaNome])).entries())
        .map(([id, nome]) => ({ id, nome }))
        .sort((a, b) => a.nome.localeCompare(b.nome)),
    [todasQuestoes]
  );

  const bancasDisponiveis = useMemo(
    () => Array.from(new Set(todasQuestoes.map((q) => normalizarNomeBanca(q.banca)))).sort(),
    [todasQuestoes]
  );

  // Lista filtrada memoizada para suportar 5.000+ questões sem lag
  const questoesFiltradas = useMemo(() => {
    const termoNorm = termoBusca
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .trim()
      .toLowerCase();

    const base = todasQuestoes.filter((q) => {
      if (filtroConcurso !== 'TODOS' && !q.concursoAlvo.includes(filtroConcurso as any)) {
        return false;
      }
      if (filtroBanca !== 'TODAS' && normalizarNomeBanca(q.banca) !== filtroBanca) {
        return false;
      }
      if (filtroTipo !== 'TODOS' && q.tipo !== filtroTipo) {
        return false;
      }
      if (filtroDisciplina !== 'TODAS' && q.disciplinaId !== filtroDisciplina) {
        return false;
      }
      if (termoNorm) {
        const alvo = `${q.enunciado} ${q.topicoNome} ${q.conceitoChave} ${q.concursoOrigem}`
          .normalize('NFD')
          .replace(/[\u0300-\u036f]/g, '')
          .toLowerCase();
        if (!alvo.includes(termoNorm)) return false;
      }
      return true;
    });

    const idsMantidos = new Set(idsMantidosNoFiltroEstado);
    const filtradasPorEstado = filtrarQuestoesPorEstadoEstudo(base, tentativas, filtroEstado);
    const idsFiltradasEstado = new Set(filtradasPorEstado.map((f) => f.id));
    const filtradasComSessao =
      (filtroEstado === 'NAO_RESOLVIDAS' || filtroEstado === 'ERRADAS_RECENTES') && idsMantidos.size > 0
        ? base.filter((q) => idsMantidos.has(q.id) || idsFiltradasEstado.has(q.id))
        : filtradasPorEstado;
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
  }, [
    todasQuestoes,
    tentativas,
    idsMantidosNoFiltroEstado,
    filtroConcurso,
    filtroBanca,
    filtroTipo,
    filtroEstado,
    filtroDisciplina,
    termoBusca,
    sementeEmbaralhar,
  ]);

  const indiceSeguro = Math.min(indiceQuestao, Math.max(0, questoesFiltradas.length - 1));
  const questaoAtual: Questao | undefined = questoesFiltradas[indiceSeguro];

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
      if (modoImersivo) return;
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return;
      }
      if ((e.key === 'f' || e.key === 'F') && !e.metaKey && !e.ctrlKey && !e.altKey) {
        if (questaoAtual) {
          e.preventDefault();
          setAbrirStatsAoEntrar(false);
          setModoImersivo(true);
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [modoImersivo, questaoAtual]);

  if (!questaoAtual) {
    return (
      <div className="bg-white border border-slate-200 rounded-xl p-8 text-center space-y-3">
        <HelpCircle className="w-8 h-8 text-slate-400 mx-auto" />
        <h3 className="font-bold text-slate-900 text-base">Nenhuma questão encontrada com os filtros selecionados</h3>
        <p className="text-xs text-slate-500">Tente alterar os filtros de carreira, banca, disciplina ou busca.</p>
        <button
          onClick={() => {
            setFiltroConcurso('TODOS');
            setFiltroBanca('TODAS');
            setFiltroTipo('TODOS');
            setFiltroEstado('TODOS');
            setIdsMantidosNoFiltroEstado([]);
            setFiltroDisciplina('TODAS');
            setTermoBusca('');
            setIndiceQuestao(0);
          }}
          className="px-4 py-2 text-xs font-semibold text-white bg-slate-900 rounded-md cursor-pointer"
        >
          Limpar Filtros
        </button>
      </div>
    );
  }

  const ehFavorita = questoesFavoritas.includes(questaoAtual.id);
  const acertou = respondida && respostaSelecionada.toUpperCase() === questaoAtual.gabaritoOficial.toUpperCase();
  const ritmoAtual = classificarRitmoItem(segundosDecorridos, META_SEGUNDOS_POR_QUESTAO);
  const metaRitmoAtual = obterMetaRitmo(ritmoAtual);
  const statsSessao = calcularEstatisticasTempoSessao(registrosTempoSessao, META_SEGUNDOS_POR_QUESTAO);

  const handleConfirmarResposta = () => {
    if (!respostaSelecionada || respondida) return;
    const duracaoSegundos = Math.max(1, segundosDecorridos);
    const acertouAgora = respostaSelecionada.toUpperCase() === questaoAtual.gabaritoOficial.toUpperCase();
    setRespondida(true);
    setCronometroPausado(true);
    if (filtroEstado === 'NAO_RESOLVIDAS' || filtroEstado === 'ERRADAS_RECENTES') {
      setIdsMantidosNoFiltroEstado((prev) =>
        prev.includes(questaoAtual.id) ? prev : [...prev, questaoAtual.id]
      );
    }
    registrarTentativa(questaoAtual, respostaSelecionada, duracaoSegundos, confianca, tipoErro);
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

  const handleReiniciarSessao = () => {
    setRegistrosTempoSessao([]);
    setIdsMantidosNoFiltroEstado([]);
    setRespostaSelecionada('');
    setRespondida(false);
    setSegundosDecorridos(0);
    setCronometroPausado(false);
    setTipoErro(undefined);
  };

  return (
    <div className="space-y-6">
      {modoImersivo && (
        <ImmersiveQuestionMode
          questoes={questoesFiltradas}
          indiceAtual={indiceSeguro}
          onIrParaIndice={setIndiceQuestao}
          respostaSelecionada={respostaSelecionada}
          onSelecionarResposta={setRespostaSelecionada}
          confianca={confianca}
          onAlterarConfianca={setConfianca}
          tipoErro={tipoErro}
          onAlterarTipoErro={setTipoErro}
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

      {/* Header com Filtros */}
      <div className="space-y-3 border-b border-slate-200 dark:border-zinc-800 pb-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 text-xs text-slate-500 mb-1">
              <span>Banco Completo de Questões (Oficiais + Calibradas)</span>
              <span aria-hidden="true">·</span>
              <span className="font-semibold text-slate-800">
                {questoesFiltradas.length.toLocaleString('pt-BR')} itens disponíveis
              </span>
              <span aria-hidden="true">·</span>
              <span>Total no acervo: {todasQuestoes.length.toLocaleString('pt-BR')}</span>
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900">
              Resolução com Análise de Distratores
            </h1>
            <div className="flex flex-wrap items-center gap-1.5 mt-2">
              {(
                [
                  { id: 'TODOS', label: 'Todas' },
                  { id: 'NAO_RESOLVIDAS', label: 'Não Resolvidas' },
                  { id: 'ERRADAS_RECENTES', label: 'Erradas Recentes' },
                  { id: 'SO_PROVA_REAL', label: 'Só Provas Reais' },
                ] as const
              ).map((chip) => (
                <button
                  key={chip.id}
                  type="button"
                  onClick={() => {
                    setFiltroEstado(chip.id);
                    setIdsMantidosNoFiltroEstado([]);
                    setIndiceQuestao(0);
                  }}
                  className={`px-2.5 py-1 text-[11px] font-semibold rounded-full border transition-colors cursor-pointer ${
                    filtroEstado === chip.id
                      ? 'bg-orange-600 text-white border-orange-600'
                      : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300'
                  }`}
                >
                  {chip.label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="relative flex-1 min-w-[180px] sm:w-56">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                aria-label="Buscar questões por palavra-chave, artigo ou tópico"
                value={termoBusca}
                onChange={(e) => {
                  setTermoBusca(e.target.value);
                  setIndiceQuestao(0);
                }}
                placeholder="Buscar artigo, lei, tópico..."
                className="w-full pl-8 pr-3 py-1.5 text-xs bg-white border border-slate-200 rounded-lg text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-slate-400"
              />
            </div>

            <button
              type="button"
              onClick={() => {
                setSementeEmbaralhar((prev) => prev + 1);
                setIndiceQuestao(0);
              }}
              title="Embaralhar ordem das questões filtradas"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 border border-slate-200 rounded-lg transition-colors cursor-pointer shrink-0"
            >
              <Shuffle className="w-3.5 h-3.5" />
              Embaralhar
            </button>

            <button
              type="button"
              onClick={() => {
                setAbrirStatsAoEntrar(false);
                setModoImersivo(true);
              }}
              title="Abrir resolução em tela cheia sem distrações (tecla F)"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-bold text-white bg-slate-900 hover:bg-slate-800 dark:bg-orange-600 dark:hover:bg-orange-500 border border-slate-900 dark:border-orange-500 rounded-lg transition-colors cursor-pointer shrink-0 shadow-xs"
            >
              <Maximize2 className="w-3.5 h-3.5" />
              Modo Imersivo
            </button>
          </div>
        </div>

        {/* Barra de Filtros */}
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <div className="flex items-center gap-1.5 bg-slate-100 p-1 rounded-lg border border-slate-200">
            <Filter className="w-3.5 h-3.5 text-slate-500 ml-1" />
            <select
              aria-label="Filtrar por carreira"
              value={filtroConcurso}
              onChange={(e) => {
                setFiltroConcurso(e.target.value);
                setIndiceQuestao(0);
              }}
              className="bg-transparent font-medium text-slate-800 text-xs focus:outline-none pr-1 max-w-[260px] truncate"
            >
              <option value="TODOS">Todas as {CONCURSOS_DATA.length} Carreiras ({todasQuestoes.length.toLocaleString('pt-BR')})</option>
              {(['Nacional', 'Norte', 'Nordeste', 'Centro-Oeste', 'Sudeste', 'Sul'] as const).map((reg) => {
                const grupo = CONCURSOS_DATA.filter((c) => (c.regiao || 'Nacional') === reg);
                if (grupo.length === 0) return null;
                return (
                  <optgroup key={reg} label={`${reg} (${grupo.length})`}>
                    {grupo.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.sigla} — {c.cargo}
                      </option>
                    ))}
                  </optgroup>
                );
              })}
            </select>
          </div>

          <select
            aria-label="Filtrar por banca"
            value={filtroBanca}
            onChange={(e) => {
              setFiltroBanca(e.target.value);
              setIndiceQuestao(0);
            }}
            className="bg-slate-100 font-medium text-slate-800 text-xs px-2.5 py-1.5 rounded-lg border border-slate-200 focus:outline-none"
          >
            <option value="TODAS">Todas as Bancas ({bancasDisponiveis.length})</option>
            {bancasDisponiveis.map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </select>

          <select
            aria-label="Filtrar por disciplina"
            value={filtroDisciplina}
            onChange={(e) => {
              setFiltroDisciplina(e.target.value);
              setIndiceQuestao(0);
            }}
            className="bg-slate-100 font-medium text-slate-800 text-xs px-2.5 py-1.5 rounded-lg border border-slate-200 focus:outline-none max-w-xs"
          >
            <option value="TODAS">Todas as Disciplinas ({disciplinasDisponiveis.length})</option>
            {disciplinasDisponiveis.map((disc) => (
              <option key={disc.id} value={disc.id}>
                {disc.nome}
              </option>
            ))}
          </select>

          <select
            aria-label="Filtrar por tipo de questão"
            value={filtroTipo}
            onChange={(e) => {
              setFiltroTipo(e.target.value);
              setIndiceQuestao(0);
            }}
            className="bg-slate-100 font-medium text-slate-800 text-xs px-2.5 py-1.5 rounded-lg border border-slate-200 focus:outline-none"
          >
            <option value="TODOS">Todos os Tipos</option>
            <option value="REAL">Questões Reais (Oficiais)</option>
            <option value="ADAPTADA">Questões Adaptadas</option>
            <option value="INEDITA">Questões Inéditas Calibradas</option>
          </select>
        </div>
      </div>

      {/* Cartão Principal da Questão */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-xs space-y-6">
        {/* Metadados Verificáveis da Questão */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100 text-xs">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`font-semibold px-2 py-0.5 rounded text-[11px] ${
                questaoAtual.tipo === 'REAL'
                  ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                  : questaoAtual.tipo === 'ADAPTADA'
                  ? 'bg-amber-50 text-amber-800 border border-amber-200'
                  : 'bg-indigo-50 text-indigo-800 border border-indigo-200'
              }`}
            >
              QUESTÃO {questaoAtual.tipo}
            </span>

            <span className="font-semibold text-slate-900">{questaoAtual.banca}</span>
            <span aria-hidden="true" className="text-slate-300">·</span>
            <span className="text-slate-700">{questaoAtual.concursoOrigem}</span>
            <span aria-hidden="true" className="text-slate-300">·</span>
            <span className="text-slate-500">Ano {questaoAtual.ano}</span>
            <span aria-hidden="true" className="text-slate-300">·</span>
            <span className="text-slate-500">Q#{questaoAtual.numeroOriginal}</span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Cronômetro compacto por item */}
            <div
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-[11px] font-mono tabular-nums font-bold ${metaRitmoAtual.corBadge}`}
              title="Tempo decorrido nesta questão (meta: 2 minutos)"
            >
              <Clock className="w-3 h-3" />
              <span>{formatarCronometro(segundosDecorridos)}</span>
              {!respondida && (
                <button
                  type="button"
                  onClick={() => setCronometroPausado((p) => !p)}
                  className="ml-0.5 p-0.5 rounded hover:bg-black/10 dark:hover:bg-white/10 cursor-pointer"
                  aria-label={cronometroPausado ? 'Retomar cronômetro' : 'Pausar cronômetro'}
                  title={cronometroPausado ? 'Retomar cronômetro' : 'Pausar cronômetro'}
                >
                  {cronometroPausado ? <Play className="w-2.5 h-2.5" /> : <Pause className="w-2.5 h-2.5" />}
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
                className="inline-flex items-center gap-1 px-2 py-1 rounded-lg border border-slate-200 dark:border-zinc-700 bg-slate-100 dark:bg-zinc-900 text-[11px] font-semibold text-slate-700 dark:text-zinc-200 hover:bg-slate-200 dark:hover:bg-zinc-800 cursor-pointer"
                title="Abrir estatísticas de tempo por questão"
              >
                <Timer className="w-3 h-3 text-orange-500 dark:text-yellow-300" />
                <span className="font-mono tabular-nums">{formatarCronometro(statsSessao.tempoMedioSeg)}</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => alternarFavorito(questaoAtual.id)}
              className={`p-1.5 rounded hover:bg-slate-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer ${
                ehFavorita ? 'text-amber-600 dark:text-yellow-400' : 'text-slate-400'
              }`}
              title={ehFavorita ? 'Remover dos favoritos' : 'Favoritar questão'}
            >
              <Bookmark className="w-4 h-4 fill-current" />
            </button>
            {(() => {
              const urlFonteSegura = sanitizarUrlExterna(questaoAtual.fonteOficialUrl);
              if (!urlFonteSegura) return null;
              return (
                <a
                  href={urlFonteSegura}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[11px] font-semibold text-blue-600 hover:text-blue-800 dark:text-yellow-300 dark:hover:text-yellow-200 hover:underline"
                  title="Verificar prova original"
                >
                  Fonte Oficial <ExternalLink className="w-3 h-3" />
                </a>
              );
            })()}
          </div>
        </div>

        {/* Tag da Disciplina e Dificuldade */}
        <div className="flex items-center justify-between text-xs text-slate-500">
          <div>
            <span className="font-semibold text-slate-800">{questaoAtual.disciplinaNome}</span>
            <span aria-hidden="true" className="mx-1.5">/</span>
            <span>{questaoAtual.topicoNome}</span>
          </div>
          <span className="text-[11px] font-medium text-slate-500">
            Dificuldade: <strong className="text-slate-700">{questaoAtual.nivelDificuldade}</strong>
          </span>
        </div>

        {/* Texto Base se houver */}
        {questaoAtual.textoBase && (
          <div className="bg-slate-50 p-4 rounded-lg border border-slate-200 text-xs text-slate-700 leading-relaxed font-serif">
            <span className="text-[10px] font-sans font-semibold text-slate-400 uppercase tracking-wider block mb-1">
              Texto-Base Oficial
            </span>
            {questaoAtual.textoBase}
          </div>
        )}

        {/* Enunciado */}
        <div className="text-sm font-medium text-slate-900 leading-relaxed whitespace-pre-line">
          {questaoAtual.enunciado}
        </div>

        {/* Alternativas */}
        <div className="space-y-2.5">
          {questaoAtual.alternativas?.map((alt) => {
            const selecionada = respostaSelecionada === alt.letra;
            const riscada = Boolean(alternativasRiscadas[`${questaoAtual.id}:${alt.letra}`]);
            const ehCorreta = alt.letra.toUpperCase() === questaoAtual.gabaritoOficial.toUpperCase();

            let estiloBorda = 'border-slate-200 hover:border-slate-300 bg-white';
            if (respondida) {
              if (ehCorreta) {
                estiloBorda = 'border-emerald-500 bg-emerald-50/60 text-emerald-950 font-medium';
              } else if (selecionada && !ehCorreta) {
                estiloBorda = 'border-rose-500 bg-rose-50/60 text-rose-950';
              }
            } else if (selecionada) {
              estiloBorda =
                'border-slate-900 bg-slate-50 text-slate-900 font-medium ring-1 ring-slate-900 dark:border-orange-500 dark:bg-orange-950/25 dark:text-zinc-100 dark:ring-orange-500';
            }

            return (
              <div key={alt.letra} className="flex items-stretch gap-1.5">
                <button
                  type="button"
                  disabled={respondida}
                  onClick={() => setRespostaSelecionada(alt.letra)}
                  className={`flex-1 text-left p-3.5 rounded-lg border transition-all text-xs flex items-start gap-3 cursor-pointer disabled:cursor-default ${estiloBorda} ${
                    riscada && !respondida ? 'opacity-50 line-through' : ''
                  }`}
                >
                  <span
                    className={`w-6 h-6 rounded-md flex items-center justify-center font-bold text-xs shrink-0 ${
                      selecionada
                        ? 'bg-slate-900 text-white dark:bg-orange-500 dark:text-zinc-950'
                        : 'bg-slate-100 text-slate-700 dark:bg-zinc-800 dark:text-zinc-300'
                    }`}
                  >
                    {alt.letra}
                  </span>
                  <span className="pt-0.5 leading-relaxed">{alt.texto}</span>
                </button>
                {!respondida && (
                  <button
                    type="button"
                    title={riscada ? 'Desfazer risco' : 'Riscar alternativa eliminada'}
                    aria-label={riscada ? `Desfazer risco da alternativa ${alt.letra}` : `Riscar alternativa ${alt.letra}`}
                    onClick={() =>
                      setAlternativasRiscadas((prev) => ({
                        ...prev,
                        [`${questaoAtual.id}:${alt.letra}`]: !prev[`${questaoAtual.id}:${alt.letra}`],
                      }))
                    }
                    className={`px-2 rounded-lg border text-[11px] font-semibold transition-colors cursor-pointer ${
                      riscada
                        ? 'bg-rose-50 border-rose-300 text-rose-700'
                        : 'bg-white border-slate-200 text-slate-400 hover:text-slate-700 hover:border-slate-300'
                    }`}
                  >
                    ✕
                  </button>
                )}
              </div>
            );
          })}
        </div>

        {/* Barra de Ação e Confiança Antes de Responder */}
        {!respondida ? (
          <div className="pt-4 border-t border-slate-100 dark:border-zinc-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-3 text-xs">
              <span className="font-semibold text-slate-700 dark:text-zinc-300">Seu Grau de Certeza:</span>
              <div className="flex items-center gap-1">
                {(['ALTA', 'MEDIA', 'BAIXA'] as GrauConfiancaUsuario[]).map((nivel) => (
                  <button
                    key={nivel}
                    type="button"
                    onClick={() => setConfianca(nivel)}
                    className={`px-2.5 py-1 rounded text-[11px] font-semibold transition-colors cursor-pointer ${
                      confianca === nivel
                        ? 'bg-slate-900 text-white dark:bg-yellow-400 dark:text-zinc-950'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800'
                    }`}
                  >
                    {nivel === 'ALTA' ? 'Tenho Certeza' : nivel === 'MEDIA' ? 'Dúvida Razoável' : 'Chute'}
                  </button>
                ))}
              </div>
            </div>

            <button
              disabled={!respostaSelecionada}
              onClick={handleConfirmarResposta}
              className="px-5 py-2 text-xs font-bold text-white bg-slate-900 hover:bg-slate-800 dark:bg-orange-600 dark:hover:bg-orange-500 disabled:opacity-40 rounded-lg transition-colors shadow-xs cursor-pointer disabled:cursor-not-allowed"
            >
              Confirmar Resposta
            </button>
          </div>
        ) : (
          /* Feedback e Justificativa Detalhada da Resposta */
          <div className="space-y-4 pt-4 border-t border-slate-200 text-xs">
            {/* Status Acerto / Erro */}
            <div
              className={`p-4 rounded-xl flex items-center justify-between ${
                acertou ? 'bg-emerald-50 text-emerald-950 border border-emerald-200' : 'bg-rose-50 text-rose-950 border border-rose-200'
              }`}
            >
              <div className="flex items-center gap-2">
                {acertou ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                ) : (
                  <XCircle className="w-5 h-5 text-rose-600 shrink-0" />
                )}
                <div>
                  <span className="font-bold text-sm block">
                    {acertou ? 'Parabéns! Resposta Correta' : 'Resposta Incorreta'}
                  </span>
                  <span className="text-[11px]">
                    Gabarito Oficial: <strong>{questaoAtual.gabaritoOficial}</strong> · Sua resposta: <strong>{respostaSelecionada}</strong> · Tempo: <strong className="font-mono tabular-nums">{formatarCronometro(segundosDecorridos)}</strong> ({metaRitmoAtual.label})
                  </span>
                </div>
              </div>

              {/* Classificação do Erro se errou ou se foi chute */}
              {(!acertou || confianca === 'BAIXA') && (
                <div className="flex items-center gap-1.5 text-xs">
                  <span className="text-slate-600 font-semibold">Motivo do erro:</span>
                  <select
                    value={tipoErro || (confianca === 'BAIXA' ? 'CHUTE' : 'FALTA_CONHECIMENTO')}
                    onChange={(e) => setTipoErro(e.target.value as TipoErroClassificacao)}
                    className="text-xs font-medium px-2 py-1 rounded bg-white border border-slate-300 text-slate-800 focus:outline-none"
                  >
                    <option value="FALTA_CONHECIMENTO">Falta de Conhecimento</option>
                    <option value="DESATENCAO">Desatenção / Pegadinha</option>
                    <option value="INTERPRETACAO">Erro de Interpretação</option>
                    <option value="CONFUSAO_CONCEITUAL">Confusão entre Conceitos</option>
                    <option value="ESQUECIMENTO">Esquecimento</option>
                    <option value="CHUTE">Chute</option>
                  </select>
                </div>
              )}
            </div>

            {/* Fundamentação Completa */}
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-3">
              <div>
                <span className="font-bold text-slate-900 block mb-1">Fundamentação e Explicação Oficial:</span>
                <p className="text-slate-700 whitespace-pre-line leading-relaxed">{questaoAtual.explicacao}</p>
              </div>

              {/* Justificativa de Cada Distrator */}
              {questaoAtual.justificativaAlternativas && (
                <div className="pt-2 border-t border-slate-200">
                  <span className="font-bold text-slate-900 block mb-2">Análise de Todas as Alternativas:</span>
                  <div className="space-y-1.5">
                    {Object.entries(questaoAtual.justificativaAlternativas).map(([letra, just]) => (
                      <div key={letra} className="text-[11px] text-slate-700 bg-white p-2.5 rounded border border-slate-100">
                        <strong className="text-slate-900">Opção {letra}: </strong> {just}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Análise de Inteligência de Prova */}
              <div className="pt-2 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-2 gap-3 text-[11px]">
                <div className="bg-white p-3 rounded border border-slate-100">
                  <strong className="text-slate-900 block mb-0.5">Conceito Decisivo:</strong>
                  <span className="text-slate-600">{questaoAtual.conceitoChave}</span>
                </div>
                <div className="bg-white p-3 rounded border border-slate-100">
                  <strong className="text-slate-900 block mb-0.5">Armadilha Mapeada:</strong>
                  <span className="text-slate-600">{questaoAtual.armadilhaIdentificada}</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Rodapé de Navegação */}
        <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3 text-xs">
          <button
            disabled={indiceSeguro === 0}
            onClick={() => setIndiceQuestao(Math.max(0, indiceSeguro - 1))}
            className="px-3 py-1.5 font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded disabled:opacity-40 transition-colors inline-flex items-center gap-1 cursor-pointer"
          >
            <ChevronLeft className="w-3.5 h-3.5" /> Anterior
          </button>

          <div className="flex items-center gap-3">
            <span className="text-slate-500">
              Questão <strong className="text-slate-800">{(indiceSeguro + 1).toLocaleString('pt-BR')}</strong> de{' '}
              {questoesFiltradas.length.toLocaleString('pt-BR')}
            </span>

            <form onSubmit={handleIrParaQuestao} className="inline-flex items-center gap-1">
              <input
                type="number"
                min={1}
                max={questoesFiltradas.length}
                value={irParaInput}
                onChange={(e) => setIrParaInput(e.target.value)}
                placeholder="Ir para #"
                aria-label="Pular para número da questão"
                className="w-20 px-2 py-1 text-xs border border-slate-200 rounded bg-slate-50 text-slate-800 focus:outline-none focus:bg-white focus:border-slate-400"
              />
              <button
                type="submit"
                className="px-2 py-1 text-[11px] font-semibold bg-slate-200 hover:bg-slate-300 text-slate-800 rounded cursor-pointer"
              >
                Ir
              </button>
            </form>
          </div>

          <button
            disabled={indiceSeguro >= questoesFiltradas.length - 1}
            onClick={() => setIndiceQuestao(Math.min(questoesFiltradas.length - 1, indiceSeguro + 1))}
            className="px-3 py-1.5 font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded disabled:opacity-40 transition-colors inline-flex items-center gap-1 cursor-pointer"
          >
            Próxima <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
