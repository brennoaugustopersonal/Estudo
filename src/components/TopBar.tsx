import React, { useEffect, useState } from 'react';
import { acionadorDialogo, DialogoUI } from './DialogoUI';
import { useApp } from '../context/AppContext';
import { CONCURSOS_DATA } from '../data/concursos';
import { ConcursoId } from '../types';
import { PWAInstallButton } from './PWAInstallButton';
import { CarreiraSelectorModal } from './CarreiraSelectorModal';
import {
  ChevronDown,
  BookOpen,
  Sparkles,
  Award,
  Search,
  Moon,
  Sun,
  Menu,
  X,
  User as UserIcon,
  ShieldCheck,
} from 'lucide-react';

interface TopBarProps {
  aoAbrirTutor?: () => void;
  aoAbrirBuscaGlobal?: () => void;
  aoAbrirConta?: () => void;
  aoAbrirAdmin?: () => void;
  rotuloConta?: string;
  darkMode: boolean;
  aoAlternarTema: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({
  aoAbrirTutor,
  aoAbrirBuscaGlobal,
  aoAbrirConta,
  aoAbrirAdmin,
  rotuloConta,
  darkMode,
  aoAlternarTema,
}) => {
  const { concursoAtivoId, setConcursoAtivoId, abaAtiva, setAbaAtiva, xpTotal, nivelUsuario } =
    useApp();
  const [menuAberto, setMenuAberto] = useState(false);
  const [menuMaisAberto, setMenuMaisAberto] = useState(false);
  const [drawerMobileAberto, setDrawerMobileAberto] = useState(false);

  useEffect(() => {
    if (!drawerMobileAberto) return;
    const desktop = window.matchMedia('(min-width: 64rem)');
    const fecharNoDesktop = () => {
      if (desktop.matches) setDrawerMobileAberto(false);
    };
    desktop.addEventListener('change', fecharNoDesktop);
    return () => desktop.removeEventListener('change', fecharNoDesktop);
  }, [drawerMobileAberto]);

  const primaryNavItems: { id: typeof abaAtiva; rotulo: string }[] = [
    { id: 'dashboard', rotulo: 'Painel' },
    { id: 'edital', rotulo: 'Editais' },
    { id: 'teoria', rotulo: 'Teoria' },
    { id: 'lei-seca', rotulo: 'Lei Seca' },
    { id: 'questoes', rotulo: 'Questões' },
    { id: 'inventario', rotulo: 'Provas' },
    { id: 'simulado', rotulo: 'Simulados' },
    { id: 'cronograma', rotulo: 'Cronograma' },
  ];

  const secondaryNavItems: { id: typeof abaAtiva; rotulo: string }[] = [
    { id: 'flashcards', rotulo: 'Flashcards' },
    { id: 'revisao', rotulo: 'Revisão espaçada' },
    { id: 'caderno-erros', rotulo: 'Caderno de erros' },
    { id: 'discursiva', rotulo: 'Discursivas' },
    { id: 'jurisprudencia', rotulo: 'Súmulas e julgados' },
    { id: 'bancas', rotulo: 'Como cada banca cobra' },
    { id: 'aulas', rotulo: 'Aulas guiadas' },
  ];

  const secondaryActive = secondaryNavItems.find((item) => item.id === abaAtiva);
  const concursoAtual = CONCURSOS_DATA.find((c) => c.id === concursoAtivoId) || CONCURSOS_DATA[0];

  const navegarPara = (id: typeof abaAtiva) => {
    setAbaAtiva(id);
    setMenuMaisAberto(false);
    setDrawerMobileAberto(false);
  };

  return (
    <>
      <header className="barra-estudo sticky top-0 z-40 bg-white/95 dark:bg-[#050506]/95 backdrop-blur-md border-b border-slate-200 dark:border-zinc-800/90">
        <div className="max-w-[100rem] mx-auto px-2 sm:px-5 min-h-16 py-2 flex items-center justify-between gap-1 sm:gap-x-3 lg:flex-wrap xl:flex-nowrap">
          {/* Zone 1: Mobile Menu Trigger + Brand Wordmark */}
          <div className="flex items-center gap-0.5 sm:gap-2 shrink-0">
            <button
              type="button"
              {...acionadorDialogo(() => {
                setDrawerMobileAberto(true);
                setMenuAberto(false);
              })}
              aria-label="Abrir menu de navegação"
              className="lg:hidden inline-flex items-center justify-center rounded-lg text-slate-700 dark:text-zinc-200 hover:bg-slate-100 dark:hover:bg-zinc-900 transition-colors cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={() => navegarPara('dashboard')}
              aria-label="MC MetaConcursos — ir para o Painel"
              className="hidden min-[360px]:block text-sm sm:text-base font-bold tracking-tight text-slate-900 dark:text-white whitespace-nowrap shrink-0 text-left hover:text-orange-600 dark:hover:text-amber-400 transition-colors cursor-pointer"
            >
              <span className="min-[540px]:hidden">M<span className="text-orange-700 dark:text-orange-400">C</span></span>
              <span className="hidden min-[540px]:inline">Meta<span className="dark:text-orange-500">Concursos</span></span>
            </button>
          </div>

          {/* Zone 2: Desktop Navigation Links */}
          <nav
            data-nav="desktop"
            aria-label="Módulos de estudo"
            className="hidden lg:flex lg:order-last lg:w-full xl:order-none xl:w-auto items-center justify-center gap-3 xl:gap-2 min-[1400px]:gap-3 text-sm xl:text-xs min-[1400px]:text-sm font-medium text-slate-600 dark:text-zinc-300"
          >
            {primaryNavItems.map((item) => {
              const isActive = abaAtiva === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navegarPara(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`py-1 transition-colors whitespace-nowrap shrink-0 border-b-2 cursor-pointer ${
                    isActive
                      ? 'border-slate-900 dark:border-orange-500 text-slate-900 dark:text-amber-300 font-semibold'
                      : 'border-transparent hover:text-slate-900 dark:hover:text-white hover:border-slate-300 dark:hover:border-zinc-600'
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
                aria-label={`${secondaryActive ? secondaryActive.rotulo : 'Mais'} — mais módulos de estudo`}
                className={`py-1 inline-flex items-center gap-1 transition-colors whitespace-nowrap shrink-0 border-b-2 cursor-pointer ${
                  secondaryActive
                    ? 'border-slate-900 dark:border-orange-500 text-slate-900 dark:text-amber-300 font-semibold'
                    : 'border-transparent hover:text-slate-900 dark:hover:text-white hover:border-slate-300 dark:hover:border-zinc-600'
                }`}
              >
                <span className="max-w-24 truncate">{secondaryActive ? secondaryActive.rotulo : 'Mais'}</span>
                <ChevronDown className="w-3.5 h-3.5" />
              </button>

              {menuMaisAberto && (
                <div className="absolute right-0 top-full mt-2 w-56 max-h-[calc(100dvh-8rem)] overflow-y-auto overscroll-contain bg-white dark:bg-[#0e0e11] border border-slate-200 dark:border-zinc-800 rounded-xl shadow-lg p-1.5 z-50 animate-modal-enter">
                  {secondaryNavItems.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => navegarPara(item.id)}
                      className={`w-full text-left px-3 py-2 rounded-lg text-xs transition-colors cursor-pointer ${
                        abaAtiva === item.id
                          ? 'bg-slate-900 dark:bg-orange-600 text-white font-semibold'
                          : 'text-slate-700 dark:text-zinc-200 hover:bg-slate-100 dark:hover:bg-zinc-900'
                      }`}
                    >
                      {item.rotulo}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </nav>

          {/* Zone 3: Quick Search + Theme + PWA + XP + Tutor + Concurso Selector */}
          <div className="relative min-w-0 flex items-center gap-0.5 sm:gap-1">
            {aoAbrirBuscaGlobal && (
              <button
                type="button"
                onClick={aoAbrirBuscaGlobal}
                title="Busca global rápida (Ctrl+K)"
                aria-label="Abrir busca global"
                className="inline-flex shrink-0 justify-center items-center gap-1.5 px-2 sm:px-2.5 py-1.5 text-xs font-medium text-slate-600 dark:text-zinc-300 bg-slate-100 dark:bg-zinc-900 hover:bg-slate-200 dark:hover:bg-zinc-800 border border-slate-200 dark:border-zinc-800 rounded-lg transition-colors cursor-pointer"
              >
                <Search className="w-3.5 h-3.5 dark:text-amber-400" />
                <span className="hidden min-[1600px]:inline text-[11px] font-mono text-slate-400 dark:text-zinc-400">Ctrl K</span>
              </button>
            )}

            <button
              type="button"
              onClick={aoAlternarTema}
              title={darkMode ? 'Ativar modo claro' : 'Ativar modo escuro de leitura'}
              aria-label={darkMode ? 'Ativar modo claro' : 'Ativar modo escuro'}
              className="inline-flex shrink-0 items-center justify-center p-1.5 text-slate-600 dark:text-amber-400 bg-slate-100 dark:bg-zinc-900 hover:bg-slate-200 dark:hover:bg-zinc-800 border border-slate-200 dark:border-zinc-800 rounded-lg transition-colors cursor-pointer"
            >
              {darkMode ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
            </button>

            <div className="hidden xl:block">
              <PWAInstallButton compact />
            </div>

            <button
              type="button"
              onClick={() => navegarPara('dashboard')}
              title="Ver progresso de XP e medalhas no Painel"
              className="hidden 2xl:inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-bold text-slate-800 dark:text-zinc-100 bg-slate-100 dark:bg-zinc-900 hover:bg-slate-200 dark:hover:bg-zinc-800 border border-slate-200 dark:border-zinc-800 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
            >
              <Award className="w-3.5 h-3.5 text-amber-500" />
              <span>Nv. {nivelUsuario.nivel}</span>
              <span className="text-slate-300 dark:text-zinc-700">·</span>
              <span
                key={xpTotal}
                className="text-orange-700 dark:text-amber-400 font-mono tabular-nums inline-block animate-xp-bump"
              >
                {xpTotal} XP
              </span>
            </button>

            {aoAbrirTutor && (
              <button
                type="button"
                onClick={aoAbrirTutor}
                className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-semibold text-white bg-slate-900 dark:bg-orange-600 hover:bg-slate-800 dark:hover:bg-orange-500 rounded-lg shadow-xs transition-colors whitespace-nowrap cursor-pointer"
                title="Abrir Tutor Inteligente IA"
              >
                <Sparkles className="w-3.5 h-3.5 text-amber-300 dark:text-amber-200" />
                <span>Tutor IA</span>
              </button>
            )}

            {aoAbrirAdmin && (
              <button
                type="button"
                onClick={aoAbrirAdmin}
                title="Voltar para o Painel Admin (/admin)"
                aria-label="Voltar ao Painel Admin"
                className="inline-flex shrink-0 justify-center items-center gap-1.5 px-2.5 py-1.5 text-xs font-bold text-amber-900 dark:text-amber-300 bg-amber-100 dark:bg-amber-950/60 hover:bg-amber-200 dark:hover:bg-amber-900/60 border border-amber-300 dark:border-amber-800/70 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
              >
                <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
                <span className="hidden min-[1500px]:inline">Voltar ao Admin</span>
              </button>
            )}

            {aoAbrirConta && (
              <button
                type="button"
                onClick={aoAbrirConta}
                title={rotuloConta || 'Minha Conta'}
                aria-label="Abrir Minha Conta"
                className="inline-flex shrink-0 justify-center items-center gap-1.5 px-2 py-1.5 text-xs font-semibold text-slate-700 dark:text-[#e6e6eb] bg-slate-100 dark:bg-[#101016] hover:bg-slate-200 dark:hover:bg-[#1a1a22] border border-slate-200 dark:border-[#23232c] rounded-lg transition-colors whitespace-nowrap cursor-pointer"
              >
                <UserIcon className="w-3.5 h-3.5 text-orange-600 dark:text-[#f97316]" />
                <span className="hidden min-[1400px]:inline max-w-[75px] truncate">{rotuloConta || 'Conta'}</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => {
                setMenuAberto(!menuAberto);
                setMenuMaisAberto(false);
              }}
              className="flex items-center justify-center gap-1 sm:gap-1.5 px-1 sm:px-2 py-1.5 text-xs font-semibold text-slate-800 dark:text-zinc-100 bg-slate-100 dark:bg-zinc-900 hover:bg-slate-200 dark:hover:bg-zinc-800 border border-slate-200 dark:border-zinc-800 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
              aria-label={`${concursoAtual.sigla} · ${concursoAtual.cargo} — trocar concurso-alvo`}
              aria-expanded={menuAberto}
            >
              <BookOpen className="hidden sm:block w-3.5 h-3.5 text-slate-600 dark:text-orange-400 shrink-0" />
              <span className="min-w-0 max-w-[76px] sm:max-w-[116px] xl:max-w-[90px] truncate">
                {concursoAtual.sigla}
                <span className="hidden md:inline"> · {concursoAtual.cargo}</span>
              </span>
              <ChevronDown className="w-3.5 h-3.5 text-slate-500 dark:text-zinc-400 shrink-0" />
            </button>
          </div>
        </div>
      </header>

      <CarreiraSelectorModal
        aberto={menuAberto}
        concursoAtivoId={concursoAtivoId}
        aoFechar={() => setMenuAberto(false)}
        aoSelecionar={(id) => setConcursoAtivoId(id as ConcursoId)}
      />

      {/* Gaveta Mobile (Sem cortar nenhuma aba no celular!) */}
      {drawerMobileAberto && (
        <DialogoUI lateral tituloId="menu-mobile-titulo" aoFechar={() => setDrawerMobileAberto(false)}>
          <aside className="relative z-10 w-[min(20rem,86vw)] max-w-full bg-white dark:bg-[#050506] h-full border-r border-slate-200 dark:border-zinc-800 flex flex-col shadow-2xl">
            <div className="min-h-16 shrink-0 px-4 flex items-center justify-between border-b border-slate-200 dark:border-zinc-800">
              <div>
                <div id="menu-mobile-titulo" className="text-sm font-bold text-slate-900 dark:text-white">
                  <span className="sr-only">Menu de navegação · </span>
                  Meta<span className="dark:text-orange-500">Concursos</span>
                </div>
                <div className="text-[11px] text-slate-500 dark:text-zinc-400">
                  Nv. {nivelUsuario.nivel} · <span className="dark:text-amber-400">{xpTotal} XP</span> · {concursoAtual.sigla}
                </div>
              </div>
              <button
                type="button"
                onClick={() => setDrawerMobileAberto(false)}
                aria-label="Fechar menu"
                className="inline-flex items-center justify-center shrink-0 rounded-lg text-slate-500 dark:text-zinc-400 hover:bg-slate-100 dark:hover:bg-zinc-900 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain p-3 space-y-5">
              {aoAbrirBuscaGlobal && (
                <button
                  type="button"
                  onClick={() => {
                    setDrawerMobileAberto(false);
                    aoAbrirBuscaGlobal();
                  }}
                  className="w-full flex items-center gap-2 px-3 py-2.5 rounded-xl bg-slate-100 dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 text-xs text-slate-600 dark:text-zinc-300 cursor-pointer"
                >
                  <Search className="w-4 h-4 shrink-0 dark:text-amber-400" />
                  <span>Buscar teoria, lei, questão...</span>
                </button>
              )}

              <div>
                <div className="px-2 pb-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-zinc-500">
                  Estudo Principal
                </div>
                <div className="space-y-0.5">
                  {primaryNavItems.map((item) => {
                    const ativo = abaAtiva === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        aria-current={ativo ? 'page' : undefined}
                        onClick={() => navegarPara(item.id)}
                        className={`w-full text-left px-3 py-2.5 rounded-xl text-sm font-medium transition-colors cursor-pointer ${
                          ativo
                            ? 'bg-slate-900 dark:bg-orange-600 text-white font-semibold'
                            : 'text-slate-700 dark:text-zinc-200 hover:bg-slate-100 dark:hover:bg-zinc-900'
                        }`}
                      >
                        {item.rotulo}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <div className="px-2 pb-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-zinc-500">
                  Prática Ativa & Ferramentas
                </div>
                <div className="space-y-0.5">
                  {secondaryNavItems.map((item) => {
                    const ativo = abaAtiva === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        aria-current={ativo ? 'page' : undefined}
                        onClick={() => navegarPara(item.id)}
                        className={`w-full text-left px-3 py-2.5 rounded-xl text-sm font-medium transition-colors cursor-pointer ${
                          ativo
                            ? 'bg-slate-900 dark:bg-orange-600 text-white font-semibold'
                            : 'text-slate-700 dark:text-zinc-200 hover:bg-slate-100 dark:hover:bg-zinc-900'
                        }`}
                      >
                        {item.rotulo}
                      </button>
                    );
                  })}
                </div>
              </div>

              {aoAbrirTutor && (
                <button
                  type="button"
                  onClick={() => {
                    setDrawerMobileAberto(false);
                    aoAbrirTutor();
                  }}
                  className="w-full inline-flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl text-xs font-semibold text-white bg-slate-900 dark:bg-orange-600 hover:bg-slate-800 dark:hover:bg-orange-500 cursor-pointer"
                >
                  <Sparkles className="w-4 h-4 text-amber-300 dark:text-amber-200" />
                  <span>Abrir Tutor IA</span>
                </button>
              )}

              {aoAbrirAdmin && (
                <button
                  type="button"
                  onClick={() => {
                    setDrawerMobileAberto(false);
                    aoAbrirAdmin();
                  }}
                  className="w-full inline-flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl text-xs font-bold border border-amber-300 dark:border-amber-800/70 bg-amber-100 dark:bg-amber-950/60 text-amber-900 dark:text-amber-300 cursor-pointer"
                >
                  <ShieldCheck className="w-4 h-4" />
                  <span>Voltar ao Admin</span>
                </button>
              )}

              {aoAbrirConta && (
                <button
                  type="button"
                  onClick={() => {
                    setDrawerMobileAberto(false);
                    aoAbrirConta();
                  }}
                  className="w-full inline-flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl text-xs font-semibold border border-slate-200 dark:border-[#23232c] bg-slate-100 dark:bg-[#101016] text-slate-800 dark:text-[#e6e6eb] cursor-pointer"
                >
                  <UserIcon className="w-4 h-4 text-orange-600 dark:text-[#f97316]" />
                  <span>{rotuloConta || 'Minha Conta'}</span>
                </button>
              )}

              <PWAInstallButton />
            </div>

            <div className="shrink-0 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] border-t border-slate-200 dark:border-zinc-800 flex items-center justify-between gap-2">
              <span className="text-xs text-slate-500 dark:text-zinc-400">
                {darkMode ? 'Modo Escuro' : 'Modo Claro'}
              </span>
              <button
                type="button"
                onClick={aoAlternarTema}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-100 dark:bg-zinc-900 border border-transparent dark:border-zinc-800 text-slate-700 dark:text-amber-300 cursor-pointer"
              >
                {darkMode ? <Sun className="w-3.5 h-3.5 text-amber-400" /> : <Moon className="w-3.5 h-3.5" />}
                <span>Alternar Tema</span>
              </button>
            </div>
          </aside>
        </DialogoUI>
      )}
    </>
  );
};
