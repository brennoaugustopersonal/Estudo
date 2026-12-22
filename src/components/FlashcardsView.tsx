import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { BookOpen, ChevronLeft, ChevronRight, Scale } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { FLASHCARDS_BANCO, type CategoriaFlashcard, type FlashcardEstudo } from '../data/flashcardsBanco';
import {
  avaliarCartao,
  cartoesDoEdital,
  montarFila,
  novosRestantesHoje,
  NOVOS_POR_DIA,
  proximoIntervalo,
  resumirBaralho,
  type AvaliacaoCard,
  type RegistrosFlashcards,
} from '../utils/flashcards';
import { obterDataChaveLocal } from '../utils/engagementEngine';
import { rotuloRefLei } from '../utils/leiSecaAcervo';
import { chaveAluno } from '../utils/studentStorage';

const CATEGORIAS: Record<CategoriaFlashcard, string> = {
  QUESTAO: 'Perguntas',
  PEGADINHA: 'Pegadinhas',
  MNEMONICO: 'Macetes',
  LEI_SECA: 'Lei seca',
};

const NOTAS: { nota: AvaliacaoCard; rotulo: string; classe: string }[] = [
  { nota: 'ERREI', rotulo: 'Errei', classe: 'bg-rose-50 hover:bg-rose-100 border-rose-200 text-rose-800' },
  { nota: 'DIFICIL', rotulo: 'Difícil', classe: 'bg-amber-50 hover:bg-amber-100 border-amber-200 text-amber-800' },
  { nota: 'BOM', rotulo: 'Bom', classe: 'bg-emerald-50 hover:bg-emerald-100 border-emerald-200 text-emerald-800' },
  { nota: 'FACIL', rotulo: 'Fácil', classe: 'bg-indigo-50 hover:bg-indigo-100 border-indigo-200 text-indigo-800' },
];

type Modo = 'HOJE' | 'DIFICEIS' | 'TODOS';

const seletor = 'w-full min-h-11 px-3 rounded-lg border border-slate-300 bg-white text-sm text-slate-900';
const botaoLeve =
  'min-h-11 px-3 text-sm font-semibold text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 inline-flex items-center gap-1.5 cursor-pointer';

const dias = (n: number) => (n === 0 ? 'ainda hoje' : n === 1 ? 'em 1 dia' : `em ${n} dias`);
const cartoes = (n: number) => `${n.toLocaleString('pt-BR')} ${n === 1 ? 'cartão' : 'cartões'}`;

function carregarRegistros(chave: string): RegistrosFlashcards {
  try {
    const salvo = JSON.parse(localStorage.getItem(chave) ?? 'null');
    if (!salvo || typeof salvo !== 'object' || Array.isArray(salvo)) return {};
    return Object.fromEntries(
      Object.entries(salvo as RegistrosFlashcards).filter(([, r]) => NOTAS.some(({ nota }) => nota === r?.avaliacao))
    );
  } catch {
    return {};
  }
}

export const FlashcardsView: React.FC = () => {
  const { uid, concursoAtivo } = useApp();
  const chave = chaveAluno(uid, 'flashcards');
  const [registros, setRegistros] = useState(() => carregarRegistros(chave));
  const registrosRef = useRef(registros);
  const [escopo, setEscopo] = useState<'EDITAL' | 'TODOS'>('EDITAL');
  const [disciplina, setDisciplina] = useState('');
  const [categoria, setCategoria] = useState<CategoriaFlashcard | ''>('');
  const [modo, setModo] = useState<Modo>('HOJE');
  const [extras, setExtras] = useState(0);
  const [rodada, setRodada] = useState(0);
  const hoje = obterDataChaveLocal();

  const doEdital = useMemo(() => cartoesDoEdital(concursoAtivo, FLASHCARDS_BANCO), [concursoAtivo]);
  const base = escopo === 'EDITAL' ? doEdital : FLASHCARDS_BANCO;
  const disciplinas = useMemo(() => {
    const mapa = new Map<string, { nome: string; total: number }>();
    for (const c of base) {
      const atual = mapa.get(c.disciplinaId);
      if (atual) atual.total++;
      else mapa.set(c.disciplinaId, { nome: c.disciplinaNome, total: 1 });
    }
    return [...mapa].sort((a, b) => a[1].nome.localeCompare(b[1].nome, 'pt-BR'));
  }, [base]);
  const disciplinaAtiva = disciplinas.some(([id]) => id === disciplina) ? disciplina : '';
  const baralho = useMemo(
    () => base.filter((c) => (!disciplinaAtiva || c.disciplinaId === disciplinaAtiva) && (!categoria || c.categoria === categoria)),
    [base, disciplinaAtiva, categoria]
  );
  const resumo = useMemo(() => resumirBaralho(baralho, registros, hoje), [baralho, registros, hoje]);
  const novosHoje = Math.min(resumo.novos, novosRestantesHoje(registros, hoje) + extras);

  // A fila é montada no começo da rodada; as respostas não mudam a ordem no meio dela.
  const fila = useMemo(() => {
    const atuais = registrosRef.current;
    if (modo === 'TODOS') return baralho;
    if (modo === 'DIFICEIS') return baralho.filter((c) => ['ERREI', 'DIFICIL'].includes(atuais[c.id]?.avaliacao));
    return montarFila(baralho, atuais, hoje, novosRestantesHoje(atuais, hoje) + extras);
  }, [baralho, modo, hoje, extras, rodada]);

  const avaliar = useCallback((id: string, nota: AvaliacaoCard) => {
    const novos = { ...registrosRef.current, [id]: avaliarCartao(registrosRef.current[id], nota, obterDataChaveLocal()) };
    registrosRef.current = novos;
    setRegistros(novos);
    try {
      localStorage.setItem(chave, JSON.stringify(novos));
    } catch {
      // Sem espaço no aparelho: a rodada segue, só não fica salva.
    }
  }, [chave]);

  const abas: { id: Modo; rotulo: string; total: number }[] = [
    { id: 'HOJE', rotulo: 'Para hoje', total: resumo.vencidos + novosHoje },
    { id: 'DIFICEIS', rotulo: 'Difíceis', total: resumo.dificeis },
    { id: 'TODOS', rotulo: 'Todos', total: resumo.total },
  ];

  return (
    <div className="space-y-5 max-w-3xl mx-auto">
      <div className="space-y-1">
        <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Flashcards</h1>
        <p className="text-sm text-slate-600">
          Tente responder antes de virar. O que você errar volta logo; o que souber volta mais tarde.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <label className="space-y-1">
          <span className="text-xs font-semibold text-slate-700">Baralho</span>
          <select value={escopo} onChange={(e) => setEscopo(e.target.value as 'EDITAL' | 'TODOS')} className={seletor}>
            <option value="EDITAL">{concursoAtivo.sigla}: {cartoes(doEdital.length)}</option>
            <option value="TODOS">Todas as carreiras: {cartoes(FLASHCARDS_BANCO.length)}</option>
          </select>
        </label>
        <label className="space-y-1">
          <span className="text-xs font-semibold text-slate-700">Disciplina</span>
          <select value={disciplinaAtiva} onChange={(e) => setDisciplina(e.target.value)} className={seletor}>
            <option value="">Todas</option>
            {disciplinas.map(([id, d]) => <option key={id} value={id}>{d.nome} ({d.total})</option>)}
          </select>
        </label>
        <label className="space-y-1">
          <span className="text-xs font-semibold text-slate-700">Tipo</span>
          <select value={categoria} onChange={(e) => setCategoria(e.target.value as CategoriaFlashcard | '')} className={seletor}>
            <option value="">Todos</option>
            {Object.entries(CATEGORIAS).map(([id, nome]) => <option key={id} value={id}>{nome}</option>)}
          </select>
        </label>
      </div>

      <div className="flex border-b border-slate-200" role="group" aria-label="Cartões exibidos">
        {abas.map((aba) => (
          <button
            key={aba.id}
            type="button"
            aria-pressed={modo === aba.id}
            onClick={() => {
              setModo(aba.id);
              setRodada((r) => r + 1);
            }}
            className={`min-h-11 px-3 sm:px-4 -mb-px border-b-2 text-sm font-semibold cursor-pointer ${
              modo === aba.id ? 'border-orange-600 text-slate-900' : 'border-transparent text-slate-600 hover:text-slate-900'
            }`}
          >
            {aba.rotulo} <span className="tabular-nums font-normal">{aba.total.toLocaleString('pt-BR')}</span>
          </button>
        ))}
      </div>

      <Rodada
        key={`${concursoAtivo.id}|${escopo}|${disciplinaAtiva}|${categoria}|${modo}|${extras}|${rodada}`}
        cartoesDaRodada={fila}
        registros={registros}
        modo={modo}
        resumo={resumo}
        onAvaliar={avaliar}
        onMaisNovos={() => setExtras((n) => n + NOVOS_POR_DIA)}
        onVerTodos={() => setModo('TODOS')}
      />
    </div>
  );
};

interface RodadaProps {
  cartoesDaRodada: FlashcardEstudo[];
  registros: RegistrosFlashcards;
  modo: Modo;
  resumo: ReturnType<typeof resumirBaralho>;
  onAvaliar: (id: string, nota: AvaliacaoCard) => void;
  onMaisNovos: () => void;
  onVerTodos: () => void;
}

const Rodada: React.FC<RodadaProps> = ({ cartoesDaRodada, registros, modo, resumo, onAvaliar, onMaisNovos, onVerTodos }) => {
  const { abrirTeoriaTopico, abrirLeiSecaComFiltro, adicionarXP } = useApp();
  const [fila, setFila] = useState(cartoesDaRodada);
  const [posicao, setPosicao] = useState(0);
  const [virado, setVirado] = useState(false);
  const [vistos, setVistos] = useState<ReadonlySet<string>>(new Set());
  const cartao = fila[posicao];

  const mover = useCallback((passo: number) => {
    setVirado(false);
    setPosicao((p) => Math.min(fila.length, Math.max(0, p + passo)));
  }, [fila.length]);

  const responder = useCallback((nota: AvaliacaoCard) => {
    if (!cartao) return;
    onAvaliar(cartao.id, nota);
    // O cartão errado volta no fim da rodada, uma vez por erro.
    if (nota === 'ERREI') setFila((f) => [...f, cartao]);
    if (!vistos.has(cartao.id)) {
      if (vistos.size < 10) adicionarXP(5, 'Revisão de flashcard', 'REVISAO');
      setVistos(new Set(vistos).add(cartao.id));
    }
    setVirado(false);
    setPosicao((p) => p + 1);
  }, [cartao, vistos, onAvaliar, adicionarXP]);

  useEffect(() => {
    const aoTeclar = (e: KeyboardEvent) => {
      const alvo = e.target as HTMLElement | null;
      if (!cartao || e.ctrlKey || e.metaKey || e.altKey || alvo?.closest('input, textarea, select, [role="dialog"]')) return;
      if (e.code === 'Space' && !alvo?.closest('button, a')) {
        e.preventDefault();
        setVirado((v) => !v);
      } else if (e.key === 'ArrowRight') mover(1);
      else if (e.key === 'ArrowLeft') mover(-1);
      else if (virado && /^[1-4]$/.test(e.key)) responder(NOTAS[Number(e.key) - 1].nota);
    };
    window.addEventListener('keydown', aoTeclar);
    return () => window.removeEventListener('keydown', aoTeclar);
  }, [cartao, virado, mover, responder]);

  if (!cartao) {
    const vazio = vistos.size === 0;
    return (
      <div className="bg-white border border-slate-200 rounded-xl p-8 text-center space-y-4">
        <div className="space-y-1">
          <h2 className="text-lg font-bold text-slate-900">
            {!vazio ? `Pronto: ${cartoes(vistos.size)} nesta rodada`
              : modo === 'HOJE' ? 'Nada para revisar hoje'
              : modo === 'DIFICEIS' ? 'Nenhum cartão difícil' : 'Fim do baralho'}
          </h2>
          <p className="text-sm text-slate-600">
            {resumo.amanha > 0 ? `Amanhã ${resumo.amanha === 1 ? 'volta' : 'voltam'} ${cartoes(resumo.amanha)}.`
              : modo === 'DIFICEIS' && vazio ? 'Aqui ficam os que você marcar como "Errei" ou "Difícil".'
              : 'Os cartões voltam no dia certo para você não esquecer.'}
          </p>
        </div>
        <div className="flex flex-wrap justify-center gap-2">
          {modo === 'HOJE' && resumo.novos > 0 && (
            <button type="button" onClick={onMaisNovos} className="min-h-11 px-4 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold cursor-pointer">
              Estudar mais {Math.min(NOVOS_POR_DIA, resumo.novos)} novos
            </button>
          )}
          {modo === 'TODOS'
            ? fila.length > 0 && <button type="button" onClick={() => setPosicao(0)} className={botaoLeve}>Voltar ao começo</button>
            : resumo.total > 0 && <button type="button" onClick={onVerTodos} className={botaoLeve}>Ver todos os cartões</button>}
        </div>
      </div>
    );
  }

  const registro = registros[cartao.id];

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between text-xs text-slate-600">
        <span className="tabular-nums">{posicao + 1} de {fila.length}</span>
        <span>{registro ? 'Revisão' : 'Novo'}</span>
      </div>

      <article
        onClick={() => {
          if (!window.getSelection()?.toString()) setVirado((v) => !v);
        }}
        className="min-h-72 bg-white border border-slate-200 rounded-xl p-5 sm:p-8 cursor-pointer flex flex-col"
      >
        <p className="text-xs text-slate-600">{cartao.disciplinaNome} · {cartao.assunto}</p>
        <div className="flex-1 flex flex-col justify-center py-5 space-y-3">
          <p className="text-sm font-semibold text-orange-700">{cartao.comando}</p>
          <p className={`leading-relaxed whitespace-pre-line text-slate-900 ${virado ? 'text-base' : 'text-lg sm:text-xl font-semibold'}`}>
            {cartao.frente}
          </p>
          <div aria-live="polite">
            {virado && (
              <div className="border-t border-slate-200 pt-4 space-y-2">
                <p className="text-lg sm:text-xl font-semibold leading-relaxed text-slate-900">{cartao.verso}</p>
                {cartao.detalhe && <p className="text-sm text-slate-600 leading-relaxed">{cartao.detalhe}</p>}
              </div>
            )}
          </div>
        </div>
      </article>

      {virado ? (
        <div className="grid grid-cols-4 gap-2">
          {NOTAS.map(({ nota, rotulo, classe }, i) => (
            <button
              key={nota}
              type="button"
              title={`Tecla ${i + 1}`}
              onClick={() => responder(nota)}
              className={`min-h-14 px-1 rounded-lg border cursor-pointer ${classe}`}
            >
              <span className="block text-sm font-bold">{rotulo}</span>
              <span className="block text-xs">{dias(proximoIntervalo(registro?.intervalo ?? 0, nota))}</span>
            </button>
          ))}
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setVirado(true)}
          className="w-full min-h-14 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-sm font-bold cursor-pointer"
        >
          Mostrar resposta
        </button>
      )}

      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex gap-2">
          <button type="button" onClick={() => mover(-1)} disabled={posicao === 0} className={`${botaoLeve} disabled:opacity-50`}>
            <ChevronLeft className="w-4 h-4" /> Anterior
          </button>
          <button type="button" onClick={() => mover(1)} className={botaoLeve}>
            Pular <ChevronRight className="w-4 h-4" />
          </button>
        </div>
        {cartao.lei ? (
          <button
            type="button"
            onClick={() => abrirLeiSecaComFiltro({ leiId: cartao.lei!.id, artigo: cartao.lei!.artigo })}
            className={botaoLeve}
          >
            <Scale className="w-4 h-4" /> Ler {rotuloRefLei(cartao.lei)}
          </button>
        ) : cartao.moduloId && (
          <button type="button" onClick={() => abrirTeoriaTopico(cartao.moduloId!, cartao.topicoId)} className={botaoLeve}>
            <BookOpen className="w-4 h-4" /> Abrir a aula
          </button>
        )}
      </div>
      <p className="hidden sm:block text-xs text-slate-500">Teclado: espaço vira, 1 a 4 avaliam, setas mudam de cartão.</p>
    </div>
  );
};
