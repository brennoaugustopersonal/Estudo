import React, { useState } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { TopBar } from './components/TopBar';
import { PerformanceDashboard } from './components/PerformanceDashboard';
import { EditalMatrixView } from './components/EditalMatrixView';
import { LessonView } from './components/LessonView';
import { QuestionSolverView } from './components/QuestionSolverView';
import { SimuladoView } from './components/SimuladoView';
import { SpacedReviewView } from './components/SpacedReviewView';
import { BancaProfileView } from './components/BancaProfileView';
import { ExamInventoryView } from './components/ExamInventoryView';
import { DiscursivaView } from './components/DiscursivaView';
import { CadernoErrosView } from './components/CadernoErrosView';
import { JurisprudenciaView } from './components/JurisprudenciaView';
import { TeoriaCompletaView } from './components/TeoriaCompletaView';
import { LeiSecaView } from './components/LeiSecaView';
import { CronogramaTAFView } from './components/CronogramaTAFView';
import { TutorChatModal } from './components/TutorChatModal';
import { MedalIcon } from './components/MedalIcon';
import { X } from 'lucide-react';

const MainContent: React.FC = () => {
  const {
    abaAtiva,
    setAbaAtiva,
    notificacaoMedalhaRecente,
    fecharNotificacaoMedalha,
  } = useApp();
  const [tutorAberto, setTutorAberto] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC]">
      <TopBar aoAbrirTutor={() => setTutorAberto(true)} />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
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
      </main>

      {/* Toast Notificação de Medalha Desbloqueada */}
      {notificacaoMedalhaRecente && (
        <div className="fixed bottom-6 right-6 z-50 max-w-sm w-full bg-white border border-emerald-500 rounded-2xl p-4 shadow-2xl flex items-start gap-3">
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
                className="px-2.5 py-1 text-[11px] font-bold text-white bg-slate-900 rounded-md hover:bg-slate-800"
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
            className="text-slate-400 hover:text-slate-600 p-0.5"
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
