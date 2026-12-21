import React, { useState, useEffect, useMemo, useCallback, useRef } from 'react';
import { useApp } from '../context/AppContext';
import {
  FLASHCARDS_BANCO,
  DISCIPLINAS_FLASHCARDS,
  embaralharFlashcards,
  type CategoriaFlashcard,
} from '../data/flashcardsBanco';
import {
  Layers,
  Shuffle,
  RotateCcw,
  ChevronLeft,
  ChevronRight,
  BookOpen,
  Scale,
  CheckCircle2,
  AlertTriangle,
  Sparkles,
  Brain,
  Filter,
} from 'lucide-react';

type AvaliacaoCard = 'ERREI' | 'DIFICIL' | 'BOM' | 'FACIL';

interface RegistroFlashcard {
  avaliacao: AvaliacaoCard;
  atualizadoEm: string;
}

import { chaveAluno } from '../utils/studentStorage';

const ROTULO_CATEGORIA: Record<CategoriaFlashcard, string> = {
  MNEMONICO: 'Macete',
  PEGADINHA: 'Pegadinha',
  LEI_SECA: 'Lei Seca',
  FUNDAMENTO: 'Fundamento',
};

const COR_CATEGORIA: Record<CategoriaFlashcard, string> = {
  MNEMONICO: 'bg-amber-50 text-amber-800 border-amber-200',
  PEGADINHA: 'bg-rose-50 text-rose-800 border-rose-200',
  LEI_SECA: 'bg-indigo-50 text-indigo-800 border-indigo-200',
  FUNDAMENTO: 'bg-emerald-50 text-emerald-800 border-emerald-200',
};

function carregarAvaliacoes(chave: string): Record<string, RegistroFlashcard> {
  try {
    const raw = localStorage.getItem(chave);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

export const FlashcardsView: React.FC = () => {
  const {
    concursoAtivo,
    abrirTeoriaTopico,
    abrirLeiSecaComFiltro,
    adicionarXP,
  } = useApp();

  const STORAGE_KEY = chaveAluno(useApp().uid, 'flashcards');
  const [avaliacoes, setAvaliacoes] = useState<Record<string, RegistroFlashcard>>(() => carregarAvaliacoes(STORAGE_KEY));
  const [apenasConcursoAtivo, setApenasConcursoAtivo] = useState<boolean>(true);
  const [disciplinaFiltro, setDisciplinaFiltro] = useState<string>('TODAS');
  const [categoriaFiltro, setCategoriaFiltro] = useState<'TODAS' | CategoriaFlashcard>('TODAS');
  const [apenasRevisar, setApenasRevisar] = useState<boolean>(false);
  const [sementeShuffle, setSementeShuffle] = useState<number>(0);

  const [indiceAtual, setIndiceAtual] = useState<number>(0);
  const [virado, setVirado] = useState<boolean>(false);
  const cardsXpSessaoRef = useRef<Set<string>>(new Set());

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(avaliacoes));
    } catch {
      // ignora erro de quota
    }
  }, [avaliacoes]);

  const deckFiltrado = useMemo(() => {
    const base = FLASHCARDS_BANCO.filter((c) => {
      if (apenasConcursoAtivo && !c.concursosAlvo.includes(concursoAtivo.id)) return false;
      if (disciplinaFiltro !== 'TODAS' && c.disciplinaId !== disciplinaFiltro) return false;
      if (categoriaFiltro !== 'TODAS' && c.categoria !== categoriaFiltro) return false;
      if (apenasRevisar) {
        const reg = avaliacoes[c.id];
        if (!reg || (reg.avaliacao !== 'ERREI' && reg.avaliacao !== 'DIFICIL')) return false;
      }
      return true;
    });
    return sementeShuffle > 0 ? embaralharFlashcards(base) : base;
  }, [
    apenasConcursoAtivo,
    concursoAtivo.id,
    disciplinaFiltro,
    categoriaFiltro,
    apenasRevisar,
    avaliacoes,
    sementeShuffle,
  ]);

  useEffect(() => {
    setIndiceAtual(0);
    setVirado(false);
  }, [apenasConcursoAtivo, concursoAtivo.id, disciplinaFiltro, categoriaFiltro, apenasRevisar, sementeShuffle]);

  const cardAtual = deckFiltrado[indiceAtual] || null;

  // Estatísticas do escopo selecionado (antes do toggle "Só revisar")
  const resumoEscopo = useMemo(() => {
    const escopo = FLASHCARDS_BANCO.filter((c) => {
      if (apenasConcursoAtivo && !c.concursosAlvo.includes(concursoAtivo.id)) return false;
      if (disciplinaFiltro !== 'TODAS' && c.disciplinaId !== disciplinaFiltro) return false;
      if (categoriaFiltro !== 'TODAS' && c.categoria !== categoriaFiltro) return false;
      return true;
    });
    let errei = 0;
    let dificil = 0;
    let bom = 0;
    let facil = 0;
    for (const c of escopo) {
      const reg = avaliacoes[c.id];
      if (!reg) continue;
      if (reg.avaliacao === 'ERREI') errei += 1;
      else if (reg.avaliacao === 'DIFICIL') dificil += 1;
      else if (reg.avaliacao === 'BOM') bom += 1;
      else if (reg.avaliacao === 'FACIL') facil += 1;
    }
    return {
      total: escopo.length,
      errei,
      dificil,
      bom,
      facil,
      pendentes: Math.max(0, escopo.length - (errei + dificil + bom + facil)),
      paraRevisar: errei + dificil,
    };
  }, [apenasConcursoAtivo, concursoAtivo.id, disciplinaFiltro, categoriaFiltro, avaliacoes]);

  const irProximo = useCallback(() => {
    if (deckFiltrado.length === 0) return;
    setVirado(false);
    setIndiceAtual((prev) => (prev + 1) % deckFiltrado.length);
  }, [deckFiltrado.length]);

  const irAnterior = useCallback(() => {
    if (deckFiltrado.length === 0) return;
    setVirado(false);
    setIndiceAtual((prev) => (prev - 1 + deckFiltrado.length) % deckFiltrado.length);
  }, [deckFiltrado.length]);

  const registrarAvaliacao = useCallback(
    (nota: AvaliacaoCard) => {
      if (!cardAtual) return;
      setAvaliacoes((prev) => ({
        ...prev,
        [cardAtual.id]: {
          avaliacao: nota,
          atualizadoEm: new Date().toISOString(),
        },
      }));
      // XP gentil e limitado a 50 XP por sessão
      if (!cardsXpSessaoRef.current.has(cardAtual.id) && cardsXpSessaoRef.current.size < 10) {
        cardsXpSessaoRef.current.add(cardAtual.id);
        adicionarXP(5, 'Revisão de flashcard', 'REVISAO');
      }
      setVirado(false);
      setIndiceAtual((prev) => {
        if (deckFiltrado.length <= 1) return 0;
        return (prev + 1) % deckFiltrado.length;
      });
    },
    [cardAtual, adicionarXP, deckFiltrado.length]
  );

  // Atalhos de teclado: Espaço vira, setas navegam, 1-4 avaliam quando virado
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.tagName === 'SELECT')) {
        return;
      }
      if (e.code === 'Space') {
        e.preventDefault();
        setVirado((v) => !v);
      } else if (e.key === 'ArrowRight') {
        irProximo();
      } else if (e.key === 'ArrowLeft') {
        irAnterior();
      } else if (virado && e.key === '1') {
        registrarAvaliacao('ERREI');
      } else if (virado && e.key === '2') {
        registrarAvaliacao('DIFICIL');
      } else if (virado && e.key === '3') {
        registrarAvaliacao('BOM');
      } else if (virado && e.key === '4') {
        registrarAvaliacao('FACIL');
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [irProximo, irAnterior, virado, registrarAvaliacao]);

  const avaliacaoAtual = cardAtual ? avaliacoes[cardAtual.id]?.avaliacao : undefined;

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      {/* Cabeçalho */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200 pb-5">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-indigo-700">
            <Layers className="w-4 h-4" />
            <span>Estudo Ativo · Memorização Rápida</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
            Baralho de Flashcards
          </h1>
          <p className="text-sm text-slate-600">
            {FLASHCARDS_BANCO.length.toLocaleString('pt-BR')} flashcards ativos de macetes, pegadinhas comparadas, fundamentos e Lei Seca cobrindo todas as carreiras.
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setSementeShuffle((s) => s + 1)}
            className="px-3 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 inline-flex items-center gap-1.5 cursor-pointer"
          >
            <Shuffle className="w-3.5 h-3.5" />
            <span>Embaralhar</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setDisciplinaFiltro('TODAS');
              setCategoriaFiltro('TODAS');
              setApenasRevisar(false);
              setSementeShuffle(0);
            }}
            className="px-3 py-2 text-xs font-semibold text-slate-600 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 inline-flex items-center gap-1.5 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Resetar</span>
          </button>
        </div>
      </div>

      {/* Controles e Filtros */}
      <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-xs space-y-3">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="flex rounded-lg border border-slate-200 bg-slate-50 p-0.5">
            <button
              type="button"
              onClick={() => setApenasConcursoAtivo(true)}
              className={`flex-1 px-2.5 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                apenasConcursoAtivo ? 'bg-slate-900 text-white' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {concursoAtivo.sigla}
            </button>
            <button
              type="button"
              onClick={() => setApenasConcursoAtivo(false)}
              className={`flex-1 px-2.5 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                !apenasConcursoAtivo ? 'bg-slate-900 text-white' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Todas ({new Set(FLASHCARDS_BANCO.flatMap((c) => c.concursosAlvo)).size})
            </button>
          </div>

          <select
            aria-label="Filtrar flashcards por disciplina"
            value={disciplinaFiltro}
            onChange={(e) => setDisciplinaFiltro(e.target.value)}
            className="px-3 py-1.5 text-xs rounded-lg border border-slate-300 bg-white text-slate-900"
          >
            <option value="TODAS">Todas as Disciplinas ({DISCIPLINAS_FLASHCARDS.length})</option>
            {DISCIPLINAS_FLASHCARDS.map((d) => (
              <option key={d.id} value={d.id}>
                {d.nome} ({d.total})
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={() => setApenasRevisar((v) => !v)}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg border inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
              apenasRevisar
                ? 'bg-rose-700 text-white border-rose-700'
                : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
            }`}
          >
            <Filter className="w-3.5 h-3.5" />
            <span>Só Difíceis / Errei ({resumoEscopo.paraRevisar})</span>
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {(['TODAS', 'MNEMONICO', 'PEGADINHA', 'LEI_SECA', 'FUNDAMENTO'] as const).map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategoriaFiltro(cat)}
              className={`px-2.5 py-1 text-[11px] font-semibold rounded-md border transition-colors cursor-pointer ${
                categoriaFiltro === cat
                  ? 'bg-slate-900 text-white border-slate-900'
                  : 'bg-slate-50 text-slate-600 border-slate-200 hover:border-slate-400'
              }`}
            >
              {cat === 'TODAS' ? 'Todas as categorias' : ROTULO_CATEGORIA[cat]}
            </button>
          ))}
        </div>
      </div>

      {/* Barra de Domínio */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 text-center text-xs">
        <div className="bg-white border border-slate-200 rounded-lg py-2 px-3">
          <span className="text-[10px] uppercase tracking-wider text-slate-400 block">No Baralho</span>
          <strong className="text-slate-900 font-mono tabular-nums">{resumoEscopo.total}</strong>
        </div>
        <div className="bg-rose-50 border border-rose-200 rounded-lg py-2 px-3">
          <span className="text-[10px] uppercase tracking-wider text-rose-700 block">Errei</span>
          <strong className="text-rose-800 font-mono tabular-nums">{resumoEscopo.errei}</strong>
        </div>
        <div className="bg-amber-50 border border-amber-200 rounded-lg py-2 px-3">
          <span className="text-[10px] uppercase tracking-wider text-amber-700 block">Difícil</span>
          <strong className="text-amber-800 font-mono tabular-nums">{resumoEscopo.dificil}</strong>
        </div>
        <div className="bg-emerald-50 border border-emerald-200 rounded-lg py-2 px-3">
          <span className="text-[10px] uppercase tracking-wider text-emerald-700 block">Bom / Fácil</span>
          <strong className="text-emerald-800 font-mono tabular-nums">{resumoEscopo.bom + resumoEscopo.facil}</strong>
        </div>
        <div className="col-span-2 sm:col-span-1 bg-slate-50 border border-slate-200 rounded-lg py-2 px-3">
          <span className="text-[10px] uppercase tracking-wider text-slate-500 block">Pendentes</span>
          <strong className="text-slate-700 font-mono tabular-nums">{resumoEscopo.pendentes}</strong>
        </div>
      </div>

      {/* Carta Interativa */}
      {cardAtual ? (
        <div className="space-y-4">
          <div
            role="button"
            tabIndex={0}
            aria-pressed={virado}
            onClick={() => setVirado((v) => !v)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setVirado((v) => !v);
              }
            }}
            className={`min-h-[290px] sm:min-h-[320px] rounded-2xl border p-6 sm:p-8 shadow-sm transition-all cursor-pointer flex flex-col justify-between select-none ${
              virado
                ? 'bg-slate-900 dark:bg-[#141418] text-white border-slate-800 dark:border-orange-500/70'
                : 'bg-white text-slate-900 border-slate-200 hover:border-indigo-300'
            }`}
          >
            <span className="sr-only">
              {virado ? 'Mostrando a resposta. Ative para voltar à pergunta.' : 'Ative para ver a resposta.'}
            </span>
            {/* Topo da Carta */}
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`px-2 py-0.5 rounded border text-[11px] font-semibold ${
                    virado
                      ? 'bg-white/10 text-white border-white/20'
                      : COR_CATEGORIA[cardAtual.categoria]
                  }`}
                >
                  {ROTULO_CATEGORIA[cardAtual.categoria]}
                </span>
                <span className={virado ? 'text-slate-300 font-medium' : 'text-slate-600 font-medium'}>
                  {cardAtual.disciplinaNome}
                </span>
              </div>
              <div className="flex items-center gap-2">
                {avaliacaoAtual && (
                  <span
                    className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded ${
                      virado ? 'bg-white/15 text-slate-200' : 'bg-slate-100 text-slate-600'
                    }`}
                  >
                    Última: {avaliacaoAtual}
                  </span>
                )}
                <span className={`font-mono tabular-nums font-bold ${virado ? 'text-slate-300' : 'text-slate-500'}`}>
                  {indiceAtual + 1} / {deckFiltrado.length}
                </span>
              </div>
            </div>

            {/* Corpo da Carta */}
            <div className="py-6 sm:py-8 space-y-4">
              <span
                className={`text-[11px] font-semibold uppercase tracking-widest block ${
                  virado ? 'text-emerald-300' : 'text-indigo-600'
                }`}
              >
                {virado ? 'Resposta / Regra' : 'Pergunta / Estímulo'}
              </span>
              <p className="text-lg sm:text-xl font-semibold leading-relaxed">
                {virado ? cardAtual.verso : cardAtual.frente}
              </p>
              {virado && cardAtual.detalhe && (
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed border-t border-white/10 pt-3">
                  {cardAtual.detalhe}
                </p>
              )}
            </div>

            {/* Rodapé da Carta */}
            <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-slate-100/20 text-[11px]">
              <span className={virado ? 'text-slate-400' : 'text-slate-500'}>
                Fonte: {cardAtual.fonte}
              </span>
              <span className={`font-semibold ${virado ? 'text-slate-300' : 'text-indigo-700'}`}>
                {virado ? 'Clique ou Espaço para voltar' : 'Clique ou pressione Espaço para virar'}
              </span>
            </div>
          </div>

          {/* Botões de Avaliação (visíveis ao virar) */}
          {virado ? (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              <button
                type="button"
                onClick={() => registrarAvaliacao('ERREI')}
                className="px-4 py-3 rounded-xl bg-rose-50 hover:bg-rose-100 border border-rose-200 text-rose-800 text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <AlertTriangle className="w-4 h-4" />
                <span>1 · Errei</span>
              </button>
              <button
                type="button"
                onClick={() => registrarAvaliacao('DIFICIL')}
                className="px-4 py-3 rounded-xl bg-amber-50 hover:bg-amber-100 border border-amber-200 text-amber-800 text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Brain className="w-4 h-4" />
                <span>2 · Difícil</span>
              </button>
              <button
                type="button"
                onClick={() => registrarAvaliacao('BOM')}
                className="px-4 py-3 rounded-xl bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-emerald-800 text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>3 · Bom</span>
              </button>
              <button
                type="button"
                onClick={() => registrarAvaliacao('FACIL')}
                className="px-4 py-3 rounded-xl bg-indigo-50 hover:bg-indigo-100 border border-indigo-200 text-indigo-800 text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Sparkles className="w-4 h-4" />
                <span>4 · Fácil</span>
              </button>
            </div>
          ) : (
            <div className="flex items-center justify-center">
              <button
                type="button"
                onClick={() => setVirado(true)}
                className="px-6 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold cursor-pointer"
              >
                Mostrar Resposta
              </button>
            </div>
          )}

          {/* Navegação e Links Contextuais */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={irAnterior}
                className="px-3 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 inline-flex items-center gap-1 cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Anterior</span>
              </button>
              <button
                type="button"
                onClick={irProximo}
                className="px-3 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 inline-flex items-center gap-1 cursor-pointer"
              >
                <span>Próximo</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            <div className="flex items-center gap-2">
              {cardAtual.moduloId && (
                <button
                  type="button"
                  onClick={() => abrirTeoriaTopico(cardAtual.moduloId!, cardAtual.topicoId)}
                  className="px-3 py-2 text-xs font-semibold text-indigo-700 bg-indigo-50 border border-indigo-200 rounded-lg hover:bg-indigo-100 inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>Abrir na Teoria</span>
                </button>
              )}
              {cardAtual.leiSecaDiplomaId && (
                <button
                  type="button"
                  onClick={() =>
                    abrirLeiSecaComFiltro({
                      diplomaId: cardAtual.leiSecaDiplomaId,
                      busca: cardAtual.leiSecaBusca,
                    })
                  }
                  className="px-3 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Scale className="w-3.5 h-3.5" />
                  <span>Ver Lei Seca</span>
                </button>
              )}
            </div>
          </div>
        </div>
      ) : (
        <div className="bg-white border border-slate-200 rounded-2xl p-10 text-center space-y-3">
          <Layers className="w-8 h-8 text-slate-400 mx-auto" />
          <h2 className="text-base font-bold text-slate-900">Nenhum flashcard neste filtro</h2>
          <p className="text-xs text-slate-500 max-w-md mx-auto">
            {apenasRevisar
              ? 'Você ainda não marcou nenhum card como "Errei" ou "Difícil" neste recorte.'
              : 'Tente ampliar para todas as carreiras ou selecionar outra disciplina.'}
          </p>
          <button
            type="button"
            onClick={() => {
              setApenasRevisar(false);
              setDisciplinaFiltro('TODAS');
              setCategoriaFiltro('TODAS');
              setApenasConcursoAtivo(false);
            }}
            className="px-4 py-2 text-xs font-bold text-white bg-slate-900 rounded-lg hover:bg-slate-800 cursor-pointer"
          >
            Mostrar baralho completo
          </button>
        </div>
      )}
    </div>
  );
};
