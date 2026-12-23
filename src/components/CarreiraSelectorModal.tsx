import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Search,
  Star,
  X,
  Check,
  MapPin,
  Shield,
  RotateCcw,
} from 'lucide-react';
import { CONCURSOS_DATA } from '../data/concursos';
import type { CategoriaCarreira, Concurso, ConcursoId, RegiaoBrasil } from '../types';

import { useApp } from '../context/AppContext';
import { grupoDaCarreira } from '../utils/gruposCarreira';
import { chaveAluno } from '../utils/studentStorage';

interface CarreiraSelectorModalProps {
  aberto: boolean;
  concursoAtivoId: ConcursoId;
  aoFechar: () => void;
  aoSelecionar: (id: ConcursoId) => void;
}

const REGIOES_FILTRO: { id: 'TODAS' | RegiaoBrasil; label: string }[] = [
  { id: 'TODAS', label: 'Todas' },
  { id: 'Nacional', label: 'Nacional / FFAA' },
  { id: 'Norte', label: 'Norte' },
  { id: 'Nordeste', label: 'Nordeste' },
  { id: 'Centro-Oeste', label: 'Centro-Oeste' },
  { id: 'Sudeste', label: 'Sudeste' },
  { id: 'Sul', label: 'Sul' },
];

const CATEGORIAS_FILTRO: { id: 'TODAS' | CategoriaCarreira; label: string }[] = [
  { id: 'TODAS', label: 'Todas' },
  { id: 'FORCAS_ARMADAS', label: 'Forças Armadas' },
  { id: 'PM', label: 'PM' },
  { id: 'CBM', label: 'CBM' },
  { id: 'CFO', label: 'CFO / Oficiais' },
  { id: 'PF_PRF', label: 'PF / PRF' },
  { id: 'POLICIA_PENAL', label: 'Polícia Penal' },
  { id: 'GOVERNO_MA', label: 'Governo do Maranhão' },
  { id: 'IMPERATRIZ', label: 'Prefeitura de Imperatriz' },
  { id: 'OUTRAS', label: 'Outras' },
];

const ORGAOS_MA = [
  ...new Set(CONCURSOS_DATA.filter((c) => c.categoria === 'GOVERNO_MA').map((c) => c.subcategoria ?? '')),
].sort((a, b) => a.localeCompare(b, 'pt-BR'));

function normalizar(texto: string): string {
  return texto
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

function carregarFavoritos(chave: string): ConcursoId[] {
  try {
    const raw = localStorage.getItem(chave);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x): x is ConcursoId => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

export const CarreiraSelectorModal: React.FC<CarreiraSelectorModalProps> = ({
  aberto,
  concursoAtivoId,
  aoFechar,
  aoSelecionar,
}) => {
  const [busca, setBusca] = useState('');
  const [regiao, setRegiao] = useState<'TODAS' | RegiaoBrasil>('TODAS');
  const [categoria, setCategoria] = useState<'TODAS' | CategoriaCarreira>('TODAS');
  const [orgao, setOrgao] = useState('TODOS');
  const [somenteFavoritos, setSomenteFavoritos] = useState(false);
  const STORAGE_FAVORITOS_KEY = chaveAluno(useApp().uid, 'carreiras');
  const [favoritos, setFavoritos] = useState<ConcursoId[]>(() => carregarFavoritos(STORAGE_FAVORITOS_KEY));
  const inputRef = useRef<HTMLInputElement>(null);

  const favoritosSet = useMemo(() => new Set<string>(favoritos), [favoritos]);

  useEffect(() => {
    if (!aberto) return;
    const timer = window.setTimeout(() => inputRef.current?.focus(), 60);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') aoFechar();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [aberto, aoFechar]);

  const alternarFavorito = (id: ConcursoId, e: React.MouseEvent) => {
    e.stopPropagation();
    setFavoritos((prev) => {
      const existe = prev.includes(id);
      const next = existe ? prev.filter((item) => item !== id) : [id, ...prev];
      try {
        localStorage.setItem(STORAGE_FAVORITOS_KEY, JSON.stringify(next));
      } catch {
        // Ignora erro de quota
      }
      return next;
    });
  };

  const limparFiltros = () => {
    setBusca('');
    setRegiao('TODAS');
    setCategoria('TODAS');
    setOrgao('TODOS');
    setSomenteFavoritos(false);
  };

  const filtrados = useMemo(() => {
    const termo = normalizar(busca);

    const match = CONCURSOS_DATA.filter((c) => {
      if (somenteFavoritos && !favoritosSet.has(c.id)) return false;
      if (regiao !== 'TODAS' && c.regiao !== regiao) return false;
      if (categoria !== 'TODAS' && c.categoria !== categoria && grupoDaCarreira(c) !== categoria) return false;
      if (categoria === 'GOVERNO_MA' && orgao !== 'TODOS' && c.subcategoria !== orgao) return false;
      if (!termo) return true;
      const haystack = normalizar(
        `${c.sigla} ${c.nome} ${c.cargo} ${c.orgao} ${c.banca} ${c.uf || ''} ${c.regiao || ''} ${c.subcategoria || ''}`
      );
      return haystack.includes(termo);
    });

    // Ordenação: Ativa → Favoritas → Destaque → Forças Armadas/PF_PRF → Sigla
    return match.sort((a, b) => {
      const aAtiva = a.id === concursoAtivoId ? 0 : 1;
      const bAtiva = b.id === concursoAtivoId ? 0 : 1;
      if (aAtiva !== bAtiva) return aAtiva - bAtiva;

      const aFav = favoritosSet.has(a.id) ? 0 : 1;
      const bFav = favoritosSet.has(b.id) ? 0 : 1;
      if (aFav !== bFav) return aFav - bFav;

      const aDest = a.destaque ? 0 : 1;
      const bDest = b.destaque ? 0 : 1;
      if (aDest !== bDest) return aDest - bDest;

      return a.sigla.localeCompare(b.sigla, 'pt-BR');
    });
  }, [busca, regiao, categoria, orgao, somenteFavoritos, favoritosSet, concursoAtivoId]);

  const contagensRegiao = useMemo(() => {
    const mapa: Record<string, number> = { TODAS: CONCURSOS_DATA.length };
    for (const c of CONCURSOS_DATA) {
      const r = c.regiao || 'Nacional';
      mapa[r] = (mapa[r] || 0) + 1;
    }
    return mapa;
  }, []);

  if (!aberto) return null;

  const renderCard = (c: Concurso) => {
    const ativo = c.id === concursoAtivoId;
    const fav = favoritosSet.has(c.id);
    return (
      <div
        key={c.id}
        role="button"
        tabIndex={0}
        onClick={() => {
          aoSelecionar(c.id);
          aoFechar();
        }}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            aoSelecionar(c.id);
            aoFechar();
          }
        }}
        className={`group text-left rounded-xl p-3.5 border transition-colors cursor-pointer flex items-start justify-between gap-2.5 min-h-[76px] ${
          ativo
            ? 'bg-orange-50/90 dark:bg-[#19120d] border-orange-400 dark:border-[#f97316]'
            : 'bg-slate-50/70 dark:bg-[#101016] border-slate-200 dark:border-[#1f1f27] hover:border-slate-400 dark:hover:border-[#343442]'
        }`}
      >
        <div className="min-w-0 flex-1 space-y-1">
          <div className="flex items-center gap-2 min-w-0">
            <span
              className={`text-sm font-bold truncate ${
                ativo ? 'text-orange-800 dark:text-[#fdba74]' : 'text-slate-900 dark:text-[#e6e6eb]'
              }`}
            >
              {c.sigla}
            </span>
            {ativo && (
              <span className="inline-flex items-center gap-0.5 text-[11px] font-bold text-orange-700 dark:text-[#f97316] shrink-0">
                <Check className="w-3 h-3" />
                Ativa
              </span>
            )}
          </div>
          <div className="text-xs text-slate-700 dark:text-[#cfcfd8] truncate">
            {c.cargo}
          </div>
          <div className="text-[11px] text-slate-500 dark:text-[#9898a6] truncate">
            {c.uf || 'BR'} · {c.banca} · {c.formatoProva.startsWith('Certo') ? 'C/E' : 'Múltipla'}
          </div>
          {c.situacao && (
            <div className="text-[11px] font-semibold text-amber-800 dark:text-[#facc15] truncate">{c.situacao.rotulo}</div>
          )}
        </div>

        <button
          type="button"
          onClick={(e) => alternarFavorito(c.id, e)}
          aria-label={fav ? `Remover ${c.sigla} dos favoritos` : `Favoritar ${c.sigla}`}
          title={fav ? 'Remover dos favoritos' : 'Fixar nos favoritos'}
          className={`p-2 rounded-lg shrink-0 transition-colors cursor-pointer ${
            fav
              ? 'text-amber-500 dark:text-[#facc15] bg-amber-50 dark:bg-amber-950/35'
              : 'text-slate-400 dark:text-[#6f6f7e] hover:text-amber-500 dark:hover:text-[#facc15] hover:bg-slate-200/70 dark:hover:bg-[#1a1a22]'
          }`}
        >
          <Star className={`w-4 h-4 ${fav ? 'fill-current' : ''}`} />
        </button>
      </div>
    );
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Seletor Nacional de Carreiras"
    >
      <div
        className="fixed inset-0 bg-black/75 backdrop-blur-xs"
        onClick={aoFechar}
      />

      <div className="relative z-10 w-full sm:max-w-4xl h-[92vh] sm:h-[85vh] bg-white dark:bg-[#0b0b0f] border-t sm:border border-slate-200 dark:border-[#23232c] rounded-t-2xl sm:rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-modal-enter">
        {/* Cabeçalho */}
        <div className="px-4 sm:px-6 py-4 border-b border-slate-200 dark:border-[#1b1b22] flex items-center justify-between gap-3 shrink-0">
          <div className="min-w-0">
            <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-[#9898a6]">
              <Shield className="w-3.5 h-3.5 text-orange-600 dark:text-[#f97316]" />
              <span>Catálogo Nacional</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">
                {CONCURSOS_DATA.length} carreiras
              </span>
              <span aria-hidden="true" className="hidden sm:inline">·</span>
              <span className="hidden sm:inline">26 estados + DF + FFAA</span>
            </div>
            <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-[#e6e6eb] truncate">
              Escolha sua carreira ou estado-alvo
            </h2>
          </div>

          <button
            type="button"
            onClick={aoFechar}
            aria-label="Fechar seletor de carreiras"
            className="p-2 rounded-xl text-slate-500 dark:text-[#9898a6] hover:bg-slate-100 dark:hover:bg-[#1a1a22] transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Busca & Filtros */}
        <div className="px-4 sm:px-6 py-3.5 border-b border-slate-200 dark:border-[#1b1b22] space-y-3 bg-slate-50/70 dark:bg-[#08080b] shrink-0">
          <div className="flex items-center gap-2">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 dark:text-[#6f6f7e] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                ref={inputRef}
                type="search"
                value={busca}
                onChange={(e) => setBusca(e.target.value)}
                placeholder="Buscar por estado, cargo, órgão, sigla ou banca (ex.: PMMG, Detran, professor, FCC)..."
                aria-label="Buscar carreira"
                className="w-full h-11 pl-10 pr-4 rounded-xl bg-white dark:bg-[#101016] border border-slate-200 dark:border-[#23232c] text-sm text-slate-900 dark:text-[#e6e6eb] placeholder:text-slate-400 dark:placeholder:text-[#6f6f7e] focus:outline-none focus:border-orange-500 dark:focus:border-[#f97316]"
              />
            </div>

            <button
              type="button"
              onClick={() => setSomenteFavoritos((v) => !v)}
              aria-pressed={somenteFavoritos}
              className={`h-11 px-3 sm:px-3.5 rounded-xl border text-xs font-semibold inline-flex items-center gap-1.5 transition-colors shrink-0 cursor-pointer ${
                somenteFavoritos
                  ? 'bg-amber-50 dark:bg-amber-950/40 border-amber-400 dark:border-[#facc15] text-amber-800 dark:text-[#facc15]'
                  : 'bg-white dark:bg-[#101016] border-slate-200 dark:border-[#23232c] text-slate-700 dark:text-[#cfcfd8] hover:border-slate-400 dark:hover:border-[#343442]'
              }`}
            >
              <Star className={`w-4 h-4 ${somenteFavoritos ? 'fill-current' : ''}`} />
              <span className="hidden sm:inline">Favoritas</span>
              <span className="font-mono tabular-nums">{favoritos.length}</span>
            </button>
          </div>

          {/* Filtro por Região */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5">
            {REGIOES_FILTRO.map((r) => {
              const ativo = regiao === r.id;
              return (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => setRegiao(r.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    ativo
                      ? 'bg-slate-900 dark:bg-orange-600 text-white'
                      : 'bg-white dark:bg-[#101016] text-slate-600 dark:text-[#9898a6] border border-slate-200 dark:border-[#1f1f27] hover:text-slate-900 dark:hover:text-[#e6e6eb]'
                  }`}
                >
                  {r.label}{' '}
                  <span className={`font-mono tabular-nums ${ativo ? 'text-amber-200 dark:text-orange-100' : 'text-slate-400 dark:text-[#6f6f7e]'}`}>
                    {contagensRegiao[r.id] || 0}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Filtro por Força / Categoria */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5">
            {CATEGORIAS_FILTRO.map((cat) => {
              const ativo = categoria === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  aria-pressed={ativo}
                  onClick={() => {
                    setCategoria(cat.id);
                    setOrgao('TODOS');
                  }}
                  className={`px-2.5 py-1 rounded-md text-[11px] font-semibold whitespace-nowrap shrink-0 border transition-colors cursor-pointer ${
                    ativo
                      ? 'border-orange-500 dark:border-[#f97316] text-orange-700 dark:text-[#fdba74] bg-orange-50 dark:bg-orange-950/35'
                      : 'border-transparent text-slate-500 dark:text-[#9898a6] hover:bg-slate-200/60 dark:hover:bg-[#15151d]'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          {categoria === 'GOVERNO_MA' && (
            <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5" role="group" aria-label="Órgão do Governo do Maranhão">
              {['TODOS', ...ORGAOS_MA].map((o) => (
                <button
                  key={o}
                  type="button"
                  aria-pressed={orgao === o}
                  onClick={() => setOrgao(o)}
                  className={`px-2.5 py-1 rounded-md text-[11px] font-semibold whitespace-nowrap shrink-0 border transition-colors cursor-pointer ${
                    orgao === o
                      ? 'border-slate-900 bg-slate-900 text-white dark:border-orange-600 dark:bg-orange-600'
                      : 'border-slate-200 text-slate-600 hover:border-slate-400 dark:border-[#1f1f27] dark:text-[#9898a6] dark:hover:border-[#343442]'
                  }`}
                >
                  {o === 'TODOS' ? 'Todos os órgãos' : o}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Lista de Resultados */}
        <div className="flex-1 overflow-y-auto px-4 sm:px-6 py-4">
          <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-[#9898a6] mb-3">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-orange-600 dark:text-[#f97316]" />
              <span>
                Exibindo <strong className="text-slate-800 dark:text-[#e6e6eb] font-mono tabular-nums">{filtrados.length}</strong>{' '}
                {filtrados.length === 1 ? 'carreira' : 'carreiras'}
              </span>
            </span>
            {(busca || regiao !== 'TODAS' || categoria !== 'TODAS' || somenteFavoritos) && (
              <button
                type="button"
                onClick={limparFiltros}
                className="inline-flex items-center gap-1 font-semibold text-orange-600 dark:text-[#f97316] hover:underline cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" />
                Limpar filtros
              </button>
            )}
          </div>

          {filtrados.length === 0 ? (
            <div className="py-14 text-center space-y-3">
              <p className="text-sm font-semibold text-slate-800 dark:text-[#e6e6eb]">
                Nenhuma carreira encontrada para esses filtros.
              </p>
              <p className="text-xs text-slate-500 dark:text-[#9898a6]">
                {somenteFavoritos
                  ? 'Toque na estrela ao lado de qualquer carreira para fixá-la nos favoritos.'
                  : 'Tente buscar pela sigla do estado (ex: BA, SP, RS) ou limpar os filtros.'}
              </p>
              <button
                type="button"
                onClick={limparFiltros}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-slate-900 dark:bg-orange-600 text-white text-xs font-semibold cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Mostrar todas as carreiras
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
              {filtrados.map(renderCard)}
            </div>
          )}
        </div>

        {/* Rodapé */}
        <div className="px-4 sm:px-6 py-2.5 border-t border-slate-200 dark:border-[#1b1b22] bg-slate-50/70 dark:bg-[#08080b] text-[11px] text-slate-500 dark:text-[#9898a6] flex items-center justify-between gap-2 shrink-0">
          <span className="truncate">
            Dados de editais anteriores como referência · confira sempre o edital vigente.
          </span>
          <span className="hidden sm:inline font-mono text-[11px] shrink-0">ESC para fechar</span>
        </div>
      </div>
    </div>
  );
};
