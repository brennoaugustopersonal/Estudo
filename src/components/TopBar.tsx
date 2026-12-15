import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { CONCURSOS_DATA } from '../data/concursos';
import { ConcursoId } from '../types';
import { ChevronDown, BookOpen, Sparkles, Award } from 'lucide-react';

interface TopBarProps {
  aoAbrirTutor?: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({ aoAbrirTutor }) => {
  const { concursoAtivoId, setConcursoAtivoId, abaAtiva, setAbaAtiva, xpTotal, nivelUsuario } = useApp();
  const [menuAberto, setMenuAberto] = useState(false);
  const [menuMaisAberto, setMenuMaisAberto] = useState(false);

  const primaryNavItems: { id: typeof abaAtiva; rotulo: string }[] = [
    { id: 'dashboard', rotulo: 'Painel' },
    { id: 'edital', rotulo: 'Editais' },
    { id: 'teoria', rotulo: 'Teoria' },
    { id: 'lei-seca', rotulo: 'Lei Seca' },
    { id: 'questoes', rotulo: 'Questões' },
    { id: 'simulado', rotulo: 'Simulados' },
    { id: 'cronograma', rotulo: 'Cronograma' },
  ];

  const secondaryNavItems: { id: typeof abaAtiva; rotulo: string }[] = [
    { id: 'discursiva', rotulo: 'Discursiva & Corretor' },
    { id: 'caderno-erros', rotulo: 'Caderno de Erros' },
    { id: 'inventario', rotulo: 'Provas Oficiais' },
    { id: 'revisao', rotulo: 'Revisão SM-2' },
    { id: 'jurisprudencia', rotulo: 'Súmulas & STF' },
    { id: 'aulas', rotulo: 'Aulas & Leis' },
  ];

  const allNavItems = [...primaryNavItems, ...secondaryNavItems];
  const mobilePrimaryIds: (typeof abaAtiva)[] = ['dashboard', 'edital', 'teoria', 'questoes', 'simulado'];
  const mobilePrimaryItems = mobilePrimaryIds.map(
    (id) => allNavItems.find((item) => item.id === id)!
  );
  const mobileOverflowItems = allNavItems.filter((item) => !mobilePrimaryIds.includes(item.id));
  const secondaryActive = secondaryNavItems.find((item) => item.id === abaAtiva);

  const concursoAtual = CONCURSOS_DATA.find((c) => c.id === concursoAtivoId) || CONCURSOS_DATA[0];

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 safe-area-top">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-2 sm:gap-4">
        {/* Zone 1: Brand Wordmark */}
        <button
          type="button"
          onClick={() => setAbaAtiva('dashboard')}
          className="text-sm sm:text-base font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 text-left hover:text-slate-800 transition-colors cursor-pointer"
        >
          MetaConcursos
        </button>

        {/* Zone 2: Navigation Links (Zero overflow on 1024px, 1280px & 1440px) */}
        <nav data-nav="desktop" className="hidden lg:flex items-center gap-3.5 xl:gap-5 text-sm font-medium text-slate-600">
          {primaryNavItems.map((item) => {
            const isActive = abaAtiva === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setAbaAtiva(item.id);
                  setMenuMaisAberto(false);
                }}
                className={`py-1 transition-colors whitespace-nowrap shrink-0 border-b-2 cursor-pointer ${
                  isActive
                    ? 'border-indigo-600 text-slate-900 font-semibold'
                    : 'border-transparent hover:text-slate-900 hover:border-slate-300'
                }`}
              >
                {item.rotulo}
              </button>
            );
          })}

          <div className="relative">
            <button
              type="button"
              onClick={() => {
                setMenuMaisAberto((prev) => !prev);
                setMenuAberto(false);
              }}
              aria-expanded={menuMaisAberto}
              aria-label="Mais módulos de estudo"
              className={`py-1 inline-flex items-center gap-1 transition-colors whitespace-nowrap shrink-0 border-b-2 cursor-pointer ${
                secondaryActive
                  ? 'border-indigo-600 text-slate-900 font-semibold'
                  : 'border-transparent hover:text-slate-900 hover:border-slate-300'
              }`}
            >
              <span>{secondaryActive ? secondaryActive.rotulo : 'Mais'}</span>
              <ChevronDown className="w-3.5 h-3.5" />
            </button>

            {menuMaisAberto && (
              <div className="absolute left-0 top-full mt-2 w-52 bg-white border border-slate-200 rounded-xl shadow-lg p-1.5 z-50">
                {secondaryNavItems.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setAbaAtiva(item.id);
                      setMenuMaisAberto(false);
                    }}
                    className={`w-full text-left px-3 py-2 rounded-lg text-xs transition-colors cursor-pointer ${
                      abaAtiva === item.id
                        ? 'bg-indigo-600 text-white font-semibold'
                        : 'text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    {item.rotulo}
                  </button>
                ))}
              </div>
            )}
          </div>
        </nav>

        {/* Zone 3: Primary Action (XP + Tutor IA + Concurso Selector) */}
        <div className="relative shrink-0 flex items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={() => setAbaAtiva('dashboard')}
            title="Ver progresso de XP e medalhas no Painel"
            className="inline-flex items-center gap-1.5 px-2 sm:px-2.5 py-1.5 text-xs font-bold text-slate-800 bg-slate-100 hover:bg-slate-200 border border-slate-200 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
          >
            <Award className="w-3.5 h-3.5 text-amber-600" />
            <span className="hidden sm:inline">Nv.&nbsp;</span>{nivelUsuario.nivel}
            <span className="hidden xl:inline text-slate-300">·</span>
            <span className="hidden xl:inline text-indigo-700 font-mono tabular-nums">{xpTotal} XP</span>
          </button>

          {aoAbrirTutor && (
            <button
              type="button"
              onClick={aoAbrirTutor}
              className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg shadow-xs transition-colors whitespace-nowrap cursor-pointer"
              title="Abrir Tutor Inteligente IA"
            >
              <Sparkles className="w-3.5 h-3.5 text-indigo-300" />
              <span>Tutor IA</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => {
              setMenuAberto(!menuAberto);
              setMenuMaisAberto(false);
            }}
            className="flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3 py-1.5 text-xs font-semibold text-slate-800 bg-slate-100 hover:bg-slate-200 border border-slate-200 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
            aria-label="Selecionar Concurso Alvo"
            aria-expanded={menuAberto}
          >
            <BookOpen className="w-3.5 h-3.5 text-slate-600 shrink-0" />
            <span className="max-w-[72px] sm:max-w-[130px] truncate">
              {concursoAtual.sigla}
              <span className="hidden sm:inline"> · {concursoAtual.cargo}</span>
            </span>
            <ChevronDown className="w-3.5 h-3.5 text-slate-500 shrink-0" />
          </button>

          {menuAberto && (
            <div className="absolute right-0 top-full mt-2 w-[min(20rem,calc(100vw-1.5rem))] bg-white border border-slate-200 rounded-xl shadow-lg p-2 z-50">
              <div className="px-3 py-2 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                Concursos em Preparação
              </div>
              {CONCURSOS_DATA.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => {
                    setConcursoAtivoId(c.id as ConcursoId);
                    setMenuAberto(false);
                  }}
                  className={`w-full text-left px-3 py-2.5 rounded-lg text-xs transition-colors flex flex-col gap-0.5 cursor-pointer ${
                    c.id === concursoAtivoId
                      ? 'bg-indigo-600 text-white'
                      : 'hover:bg-slate-100 text-slate-800'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-semibold">{c.sigla}</span>
                    <span className={`text-[10px] ${c.id === concursoAtivoId ? 'text-indigo-200' : 'text-slate-500'}`}>
                      {c.banca}
                    </span>
                  </div>
                  <span className={`truncate ${c.id === concursoAtivoId ? 'text-indigo-100' : 'text-slate-600'}`}>
                    {c.cargo}
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Mobile nav bar: 5 ações principais + menu Mais, evitando overflow horizontal. */}
      <div className="lg:hidden bg-slate-50 border-t border-slate-200 text-[11px]">
        <div className="grid grid-cols-6 px-1.5 py-2 gap-0.5">
          {mobilePrimaryItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setAbaAtiva(item.id);
                setMenuMaisAberto(false);
              }}
              className={`px-0.5 py-2 min-h-[44px] rounded-md whitespace-nowrap tracking-tight transition-colors ${
                abaAtiva === item.id
                  ? 'bg-indigo-600 text-white font-medium'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {item.rotulo}
            </button>
          ))}
          <button
            type="button"
            onClick={() => setMenuMaisAberto((prev) => !prev)}
            aria-expanded={menuMaisAberto}
            className={`px-0.5 py-2 min-h-[44px] rounded-md whitespace-nowrap tracking-tight transition-colors inline-flex items-center justify-center gap-0.5 ${
              mobileOverflowItems.some((item) => item.id === abaAtiva)
                ? 'bg-indigo-600 text-white font-medium'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Mais
            <ChevronDown className="w-3 h-3" />
          </button>
        </div>
        {menuMaisAberto && (
          <div className="grid grid-cols-2 gap-1 px-2 pb-2">
            {mobileOverflowItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setAbaAtiva(item.id);
                  setMenuMaisAberto(false);
                }}
                className={`px-2 py-2 min-h-[44px] rounded-md text-left transition-colors ${
                  abaAtiva === item.id
                    ? 'bg-indigo-600 text-white font-medium'
                    : 'bg-white text-slate-700 border border-slate-200'
                }`}
              >
                {item.rotulo}
              </button>
            ))}
          </div>
        )}
      </div>
    </header>
  );
};
