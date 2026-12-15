import React, { Suspense, lazy, useEffect, useState } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { TopBar } from './components/TopBar';
import { TutorChatModal } from './components/TutorChatModal';
import { TokenIAModal } from './components/TokenIAModal';
import { MedalIcon } from './components/MedalIcon';
import { X } from 'lucide-react';
import { limparRecargaLazy, prepararRecargaLazy, recargaLazyJaTentada } from './utils/navegacaoRecarga';

function lazyComRecarregamento<T extends React.ComponentType<object>>(
  chave: string,
  importar: () => Promise<{ default: T }>
) {
  return lazy(async (): Promise<{ default: T }> => {
    try {
      const modulo = await importar();
      limparRecargaLazy(chave);
      return modulo;
    } catch (erro) {
      if (!recargaLazyJaTentada(chave) && prepararRecargaLazy(chave)) {
        window.location.reload();
        return new Promise<{ default: T }>(() => {});
      }
      limparRecargaLazy(chave);
      console.error(`Falha ao carregar módulo ${chave}:`, erro);
      const FallbackModulo = () => (
        <div role="alert" className="rounded-xl border border-amber-200 bg-amber-50 p-5 text-sm text-amber-900">
          <strong>Não foi possível carregar esta seção.</strong>
          <p className="mt-1">A versão do aplicativo foi atualizada ou a conexão falhou. Recarregue a página para continuar.</p>
          <button type="button" onClick={() => window.location.reload()} className="mt-3 rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-bold text-white">
            Recarregar agora
          </button>
        </div>
      );
      return { default: FallbackModulo as unknown as T };
    }
  });
}

const PerformanceDashboard = lazyComRecarregamento('PerformanceDashboard', () => import('./components/PerformanceDashboard').then((m) => ({ default: m.PerformanceDashboard })));
const EditalMatrixView = lazyComRecarregamento('EditalMatrixView', () => import('./components/EditalMatrixView').then((m) => ({ default: m.EditalMatrixView })));
const LessonView = lazyComRecarregamento('LessonView', () => import('./components/LessonView').then((m) => ({ default: m.LessonView })));
const QuestionSolverView = lazyComRecarregamento('QuestionSolverView', () => import('./components/QuestionSolverView').then((m) => ({ default: m.QuestionSolverView })));
const SimuladoView = lazyComRecarregamento('SimuladoView', () => import('./components/SimuladoView').then((m) => ({ default: m.SimuladoView })));
const SpacedReviewView = lazyComRecarregamento('SpacedReviewView', () => import('./components/SpacedReviewView').then((m) => ({ default: m.SpacedReviewView })));
const BancaProfileView = lazyComRecarregamento('BancaProfileView', () => import('./components/BancaProfileView').then((m) => ({ default: m.BancaProfileView })));
const ExamInventoryView = lazyComRecarregamento('ExamInventoryView', () => import('./components/ExamInventoryView').then((m) => ({ default: m.ExamInventoryView })));
const DiscursivaView = lazyComRecarregamento('DiscursivaView', () => import('./components/DiscursivaView').then((m) => ({ default: m.DiscursivaView })));
const CadernoErrosView = lazyComRecarregamento('CadernoErrosView', () => import('./components/CadernoErrosView').then((m) => ({ default: m.CadernoErrosView })));
const JurisprudenciaView = lazyComRecarregamento('JurisprudenciaView', () => import('./components/JurisprudenciaView').then((m) => ({ default: m.JurisprudenciaView })));
const TeoriaCompletaView = lazyComRecarregamento('TeoriaCompletaView', () => import('./components/TeoriaCompletaView').then((m) => ({ default: m.TeoriaCompletaView })));
const LeiSecaView = lazyComRecarregamento('LeiSecaView', () => import('./components/LeiSecaView').then((m) => ({ default: m.LeiSecaView })));
const CronogramaTAFView = lazyComRecarregamento('CronogramaTAFView', () => import('./components/CronogramaTAFView').then((m) => ({ default: m.CronogramaTAFView })));

const MainContent: React.FC = () => {
  const {
    abaAtiva,
    setAbaAtiva,
    notificacaoMedalhaRecente,
    fecharNotificacaoMedalha,
    erroPersistencia,
  } = useApp();
  const [tutorAberto, setTutorAberto] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [abaAtiva]);

  // Auto-dispensa a notificação de medalha após 6 segundos para não cobrir conteúdo.
  useEffect(() => {
    if (!notificacaoMedalhaRecente) return;
    const temporizador = window.setTimeout(() => fecharNotificacaoMedalha(), 6000);
    return () => window.clearTimeout(temporizador);
  }, [notificacaoMedalhaRecente, fecharNotificacaoMedalha]);

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC]">
      <TopBar aoAbrirTutor={() => setTutorAberto(true)} />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {erroPersistencia && (
          <div role="alert" className="mb-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
            {erroPersistencia}
          </div>
        )}
        <Suspense fallback={<div className="min-h-[70vh] py-16 text-center text-sm text-slate-500">Carregando módulo de estudo...</div>}>
        {abaAtiva === 'dashboard' && <PerformanceDashboard />}
        {abaAtiva === 'teoria' && <TeoriaCompletaView />}
        {abaAtiva === 'lei-seca' && <LeiSecaView />}
        {abaAtiva === 'cronograma' && <CronogramaTAFView />}
        {abaAtiva === 'edital' && <EditalMatrixView />}
        {abaAtiva === 'aulas' && <LessonView />}
        {abaAtiva === 'questoes' && <QuestionSolverView />}
        {abaAtiva === 'simulado' && <SimuladoView />}
        {abaAtiva === 'revisao' && <SpacedReviewView />}
        {abaAtiva === 'bancas' && <BancaProfileView />}
        {abaAtiva === 'inventario' && <ExamInventoryView />}
        {abaAtiva === 'discursiva' && <DiscursivaView />}
        {abaAtiva === 'caderno-erros' && <CadernoErrosView />}
        {abaAtiva === 'jurisprudencia' && <JurisprudenciaView />}
        </Suspense>
      </main>

      {/* Toast Notificação de Medalha Desbloqueada */}
      {notificacaoMedalhaRecente && (
        <div className="fixed bottom-6 right-6 z-50 max-w-sm w-full bg-white border border-emerald-500 rounded-2xl p-4 shadow-2xl flex items-start gap-3 safe-area-bottom">
          <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 border border-amber-300 flex items-center justify-center shrink-0">
            <MedalIcon nomeIcone={notificacaoMedalhaRecente.icone} desbloqueada={true} />
          </div>
          <div className="flex-1 min-w-0">
            <span className="text-[10px] uppercase font-bold text-emerald-700 tracking-wider block">
              Nova Medalha Desbloqueada!
            </span>
            <h4 className="font-bold text-slate-900 text-xs truncate">
              {notificacaoMedalhaRecente.titulo}
            </h4>
            <p className="text-[11px] text-slate-500 mt-0.5">
              +{notificacaoMedalhaRecente.xpRecompensa} XP creditados à sua preparação.
            </p>
            <div className="mt-2 flex items-center gap-2">
              <button
                onClick={() => {
                  setAbaAtiva('dashboard');
                  fecharNotificacaoMedalha();
                }}
                className="px-2.5 py-1 text-[11px] font-bold text-white bg-indigo-600 rounded-md hover:bg-indigo-700"
              >
                Ver no Painel
              </button>
              <button
                onClick={fecharNotificacaoMedalha}
                className="px-2 py-1 text-[11px] text-slate-500 hover:text-slate-800"
              >
                Dispensar
              </button>
            </div>
          </div>
          <button
            onClick={fecharNotificacaoMedalha}
            className="text-slate-500 hover:text-slate-600 p-0.5"
            aria-label="Fechar notificação"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Modal do Tutor IA */}
      <TutorChatModal
        aberto={tutorAberto}
        aoFechar={() => setTutorAberto(false)}
      />

      {/* Modal de token de acesso às rotas de IA (substitui o prompt() nativo) */}
      <TokenIAModal />

      <footer className="border-t border-slate-200 bg-white py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-slate-700">MetaConcursos</span>
            <span aria-hidden="true">·</span>
            <span>Estudo baseado em evidências, editais e provas oficiais</span>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={() => setAbaAtiva('bancas')}
              className="hover:text-slate-900 transition-colors"
            >
              Perfil das Bancas
            </button>
            <button
              onClick={() => setAbaAtiva('discursiva')}
              className="hover:text-slate-900 transition-colors"
            >
              Laboratório Discursivo
            </button>
            <button
              onClick={() => setAbaAtiva('inventario')}
              className="hover:text-slate-900 transition-colors"
            >
              Catálogo de Provas
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <MainContent />
    </AppProvider>
  );
}
