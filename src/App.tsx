import React, { useState, useEffect, useCallback, lazy, Suspense } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { useAuth } from './context/AuthContext';
import { useCloudProgressSync } from './hooks/useCloudProgressSync';
import { TopBar } from './components/TopBar';
import { MobileBottomNav } from './components/MobileBottomNav';
import { OfflineIndicator } from './components/OfflineIndicator';
import { MedalUnlockToast, XPRewardStack, LevelUpBanner } from './components/GamificationEffects';
import { LandingSalesPage } from './components/LandingSalesPage';
import { AuthModal, type ModoAuthModal } from './components/AuthModal';
import { PaywallScreen } from './components/PaywallScreen';
import { AccountModal } from './components/AccountModal';
import { obterAvisoVencimentoAcesso } from './utils/subscription';
import { calcularComboAtual, gerarMissoesDiarias, listarBonusPendentes, obterDataChaveLocal } from './utils/engagementEngine';
import { useTheme } from './hooks/useTheme';
import { useOnlineStatus } from './hooks/usePWAInstall';
import { baixarDadosLgpdUsuario } from './utils/lgpdExport';
import { ehRotaAdmin, resolverDestinoAcesso } from './utils/adminPrivileges';
import { obterMetaSemanalQuestoes } from './utils/goals';
import { X, Clock, Shield, Award, Target, Flame, Trophy, CheckCircle2, ArrowRight } from 'lucide-react';

// Carregamento sob demanda das views para reduzir bundle inicial
const AdminPanel = lazy(() =>
  import('./components/admin/AdminPanel').then((m) => ({ default: m.AdminPanel }))
);
const PerformanceDashboard = lazy(() =>
  import('./components/PerformanceDashboard').then((m) => ({ default: m.PerformanceDashboard }))
);
const EditalMatrixView = lazy(() =>
  import('./components/EditalMatrixView').then((m) => ({ default: m.EditalMatrixView }))
);
const LessonView = lazy(() =>
  import('./components/LessonView').then((m) => ({ default: m.LessonView }))
);
const QuestionSolverView = lazy(() =>
  import('./components/QuestionSolverView').then((m) => ({ default: m.QuestionSolverView }))
);
const SimuladoView = lazy(() =>
  import('./components/SimuladoView').then((m) => ({ default: m.SimuladoView }))
);
const SpacedReviewView = lazy(() =>
  import('./components/SpacedReviewView').then((m) => ({ default: m.SpacedReviewView }))
);
const BancaProfileView = lazy(() =>
  import('./components/BancaProfileView').then((m) => ({ default: m.BancaProfileView }))
);
const ExamInventoryView = lazy(() =>
  import('./components/ExamInventoryView').then((m) => ({ default: m.ExamInventoryView }))
);
const DiscursivaView = lazy(() =>
  import('./components/DiscursivaView').then((m) => ({ default: m.DiscursivaView }))
);
const CadernoErrosView = lazy(() =>
  import('./components/CadernoErrosView').then((m) => ({ default: m.CadernoErrosView }))
);
const JurisprudenciaView = lazy(() =>
  import('./components/JurisprudenciaView').then((m) => ({ default: m.JurisprudenciaView }))
);
const TeoriaCompletaView = lazy(() =>
  import('./components/TeoriaCompletaView').then((m) => ({ default: m.TeoriaCompletaView }))
);
const LeiSecaView = lazy(() =>
  import('./components/LeiSecaView').then((m) => ({ default: m.LeiSecaView }))
);
const CronogramaTAFView = lazy(() =>
  import('./components/CronogramaTAFView').then((m) => ({ default: m.CronogramaTAFView }))
);
const FlashcardsView = lazy(() =>
  import('./components/FlashcardsView').then((m) => ({ default: m.FlashcardsView }))
);
const GlobalSearchModal = lazy(() =>
  import('./components/GlobalSearchModal').then((m) => ({ default: m.GlobalSearchModal }))
);
const TutorChatModal = lazy(() =>
  import('./components/TutorChatModal').then((m) => ({ default: m.TutorChatModal }))
);
const OnboardingModal = lazy(() =>
  import('./components/OnboardingModal').then((m) => ({ default: m.OnboardingModal }))
);

const ViewSkeletonFallback: React.FC = () => (
  <div className="space-y-4 animate-pulse" aria-busy="true" aria-label="Carregando módulo">
    <div className="h-8 w-64 rounded-lg bg-slate-200 dark:bg-[#101016]" />
    <div className="h-4 w-96 max-w-full rounded bg-slate-200/80 dark:bg-[#101016]" />
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
      <div className="h-28 rounded-xl bg-slate-200/70 dark:bg-[#0b0b0f]" />
      <div className="h-28 rounded-xl bg-slate-200/70 dark:bg-[#0b0b0f]" />
      <div className="h-28 rounded-xl bg-slate-200/70 dark:bg-[#0b0b0f]" />
    </div>
    <div className="h-64 rounded-xl bg-slate-200/60 dark:bg-[#0b0b0f]" />
  </div>
);

const MainContent: React.FC<{
  aoVoltarAoAdmin?: () => void;
  avisoAcessoNegado?: boolean;
  aoDispensarAvisoAcesso?: () => void;
}> = ({ aoVoltarAoAdmin, avisoAcessoNegado, aoDispensarAvisoAcesso }) => {
  const {
    abaAtiva,
    geracao,
    setAbaAtiva,
    xpTotal,
    nivelUsuario,
    tentativas,
    itensRevisao,
    adicionarXP,
    historicoXP,
    notificacaoMedalhaRecente,
    totalNotificacoesMedalhaNaFila,
    fecharNotificacaoMedalha,
    eventosXPRecentes,
    dispensarEventoXP,
    eventoPromocaoNivel,
    fecharPromocaoNivel,
    concursoAtivoId,
    metasEstudo,
    onboardingConcluido,
    concluirOnboarding,
  } = useApp();
  const { statusAcesso, assinatura, perfil, user, isAdmin } = useAuth();
  const { statusSync, ultimaSyncIso } = useCloudProgressSync(true);

  const [tutorAberto, setTutorAberto] = useState(false);
  const [buscaGlobalAberta, setBuscaGlobalAberta] = useState(false);
  const [contaAberta, setContaAberta] = useState(false);
  const [renovarAberto, setRenovarAberto] = useState(() => new URLSearchParams(window.location.search).has('checkout'));
  const [missoesAbertas, setMissoesAbertas] = useState(false);
  const [avisoDispensado, setAvisoDispensado] = useState(false);
  const [onboardingPuladoSessao, setOnboardingPuladoSessao] = useState(false);
  const [planoAtualizado, setPlanoAtualizado] = useState(
    () => new URLSearchParams(window.location.search).get('plano') === 'atualizado'
  );
  const { darkMode, toggleTheme } = useTheme();

  // Retorno do Portal Stripe após troca de plano: avisa uma vez e limpa a URL.
  useEffect(() => {
    if (!planoAtualizado) return;
    const url = new URL(window.location.href);
    if (url.searchParams.get('plano') === 'atualizado') {
      url.searchParams.delete('plano');
      window.history.replaceState(window.history.state, '', url);
    }
  }, [planoAtualizado]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setBuscaGlobalAberta((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const avisoVencimento = obterAvisoVencimentoAcesso(assinatura, statusAcesso, isAdmin);
  const totalResolvidas = tentativas.length;
  const totalAcertos = tentativas.filter((t) => t.acertou).length;
  const taxaAcertoGeral = totalResolvidas > 0 ? Math.round((totalAcertos / totalResolvidas) * 100) : 0;
  const hoje = obterDataChaveLocal();
  const revisoesPendentes = itensRevisao.filter(item => item.proximaRevisaoData <= hoje).length;
  const comboStatus = React.useMemo(() => calcularComboAtual(tentativas), [tentativas]);
  const missoesDiarias = React.useMemo(() => gerarMissoesDiarias({
    tentativas, historicoXP, revisoesPendentes,
  }), [tentativas, historicoXP, revisoesPendentes, hoje]);

  useEffect(() => {
    for (const bonus of listarBonusPendentes(missoesDiarias, historicoXP)) {
      adicionarXP(bonus.pontosXP, bonus.descricao, 'MEDALHA');
    }
  }, [missoesDiarias, historicoXP, adicionarXP]);

  const rotuloContaCurto =
    perfil?.displayName?.split(' ')[0] ||
    user?.displayName?.split(' ')[0] ||
    'Conta';

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] dark:bg-[#050506] transition-colors">
      <TopBar
        aoAbrirTutor={() => setTutorAberto(true)}
        aoAbrirBuscaGlobal={() => setBuscaGlobalAberta(true)}
        aoAbrirConta={() => setContaAberta(true)}
        aoAbrirAdmin={isAdmin ? aoVoltarAoAdmin : undefined}
        rotuloConta={rotuloContaCurto}
        darkMode={darkMode}
        aoAlternarTema={toggleTheme}
      />
      <OfflineIndicator />

      {planoAtualizado && (
        <div
          role="status"
          className="bg-emerald-50 dark:bg-emerald-950/30 border-b border-emerald-200 dark:border-emerald-900/60 px-4 py-2 text-xs text-emerald-800 dark:text-emerald-200"
        >
          <div className="max-w-7xl mx-auto flex items-center justify-between gap-2">
            <span>
              Plano atualizado. A Stripe confirma a cobrança e o novo prazo aparece em Minha Conta em instantes.
            </span>
            <button
              type="button"
              onClick={() => setPlanoAtualizado(false)}
              aria-label="Dispensar aviso de plano atualizado"
              className="p-1 hover:underline cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {avisoAcessoNegado && !isAdmin && (
        <div
          role="alert"
          className="bg-rose-50 dark:bg-rose-950/40 border-b border-rose-200 dark:border-rose-900/60 px-4 py-2 text-xs text-rose-800 dark:text-rose-200"
        >
          <div className="max-w-7xl mx-auto flex items-center justify-between gap-2">
            <span>Acesso restrito: o endereço /admin é exclusivo da administração.</span>
            {aoDispensarAvisoAcesso && (
              <button
                type="button"
                onClick={aoDispensarAvisoAcesso}
                aria-label="Dispensar aviso de acesso restrito"
                className="p-1 hover:underline cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      )}

      {avisoVencimento && !avisoDispensado && (
        <div
          role="status"
          className="bg-amber-50 dark:bg-[#141008] border-b border-amber-200 dark:border-amber-900/40 px-4 py-2 text-xs text-amber-900 dark:text-[#fde68a]"
        >
          <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 font-medium">
              <Clock className="w-3.5 h-3.5 text-amber-600 dark:text-[#facc15] shrink-0" />
              {avisoVencimento.mensagem}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setRenovarAberto(true)}
                className="px-3 py-1 rounded-lg bg-orange-600 hover:bg-orange-500 text-white font-bold transition-colors cursor-pointer"
              >
                {avisoVencimento.textoBotao}
              </button>
              <button
                type="button"
                onClick={() => setAvisoDispensado(true)}
                aria-label="Dispensar aviso"
                className="p-1 text-amber-700/70 dark:text-amber-300/70 hover:text-amber-950 dark:hover:text-amber-100 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Barra de Progressão Tática (Desktop + Mobile) */}
      <div className="bg-white/80 dark:bg-[#09090d]/90 border-b border-slate-200/80 dark:border-[#181820]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-3 min-w-0 flex-1">
            <button
              type="button"
              onClick={() => setAbaAtiva('dashboard')}
              className="inline-flex items-center gap-1.5 font-bold text-slate-800 dark:text-[#e6e6eb] hover:text-orange-600 dark:hover:text-[#f97316] transition-colors shrink-0 cursor-pointer"
            >
              <Award className="w-3.5 h-3.5 text-orange-600 dark:text-[#f97316]" />
              <span>{nivelUsuario.titulo}</span>
            </button>
            <div className="flex items-center gap-2 flex-1 max-w-[200px] sm:max-w-[240px]">
              <div
                className="h-1.5 flex-1 rounded-full bg-slate-200 dark:bg-[#1a1a24] overflow-hidden"
                role="progressbar"
                aria-valuenow={nivelUsuario.progressoNivelPercentual}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label="Progresso para a próxima patente"
              >
                <div
                  className="h-full rounded-full bg-gradient-to-r from-orange-600 to-amber-500 progress-fill"
                  style={{ width: `${Math.max(4, Math.min(100, nivelUsuario.progressoNivelPercentual))}%` }}
                />
              </div>
              <span
                key={xpTotal}
                className="text-[11px] font-mono tabular-nums text-slate-500 dark:text-[#9898a6] shrink-0 inline-block animate-xp-bump"
              >
                {xpTotal} XP
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 text-[11px] text-slate-600 dark:text-[#9898a6]">
            {comboStatus.rotulo && (
              <span
                key={comboStatus.comboAtual}
                className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-50 dark:bg-amber-950/50 text-amber-800 dark:text-[#facc15] border border-amber-200 dark:border-amber-800/60 font-bold tabular-nums animate-badge-pop"
              >
                <Flame className="w-3 h-3 text-orange-500" />
                {comboStatus.rotulo}
              </span>
            )}
            <span className="hidden md:inline-flex items-center gap-1 tabular-nums">
              <Target className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
              {totalResolvidas > 0
                ? `${totalResolvidas} resolvidas · ${taxaAcertoGeral}% acerto`
                : 'Pronto para o 1º bloco de questões'}
            </span>
            <button
              type="button"
              onClick={() => setMissoesAbertas((v) => !v)}
              aria-expanded={missoesAbertas}
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full font-semibold border transition-colors btn-tactile cursor-pointer ${
                missoesDiarias.todasConcluidas
                  ? 'bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800/60'
                  : 'bg-slate-100 dark:bg-[#14141d] text-slate-700 dark:text-[#e6e6eb] border-slate-200 dark:border-[#242432] hover:border-orange-400'
              }`}
            >
              <Trophy className="w-3 h-3 text-amber-500" />
              <span className="tabular-nums">
                Missões {missoesDiarias.concluidas}/{missoesDiarias.total}
              </span>
            </button>
            {revisoesPendentes > 0 && (
              <button
                type="button"
                onClick={() => setAbaAtiva('revisao')}
                className="hidden sm:inline-flex px-2 py-0.5 rounded-full bg-orange-50 dark:bg-orange-950/50 text-orange-700 dark:text-[#fdba74] border border-orange-200 dark:border-orange-900/50 font-semibold hover:bg-orange-100 dark:hover:bg-orange-950/80 transition-colors cursor-pointer"
              >
                {revisoesPendentes} {revisoesPendentes === 1 ? 'revisão SM-2' : 'revisões SM-2'}
              </button>
            )}
          </div>
        </div>

        {missoesAbertas && (
          <div className="border-t border-slate-200/80 dark:border-[#181820] bg-slate-50/90 dark:bg-[#0c0c12] animate-fade-slide-up">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-xs font-bold text-slate-800 dark:text-[#e6e6eb]">
                  <Trophy className="w-4 h-4 text-amber-500" />
                  <span>Missões & Recompensas de Hoje</span>
                  <span className="text-[11px] font-mono text-emerald-600 dark:text-emerald-400 tabular-nums">
                    +{missoesDiarias.xpTotalMissoes} XP conquistados
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setMissoesAbertas(false)}
                  aria-label="Fechar missões diárias"
                  className="p-1 rounded-md text-slate-400 hover:text-slate-700 dark:hover:text-[#e6e6eb] cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {missoesDiarias.missoes.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => {
                      setAbaAtiva(m.abaDestino);
                      setMissoesAbertas(false);
                    }}
                    className={`text-left rounded-xl p-3 border transition-colors card-interactive cursor-pointer ${
                      m.concluida
                        ? 'bg-emerald-50/70 dark:bg-emerald-950/25 border-emerald-200 dark:border-emerald-900/50'
                        : 'bg-white dark:bg-[#111118] border-slate-200 dark:border-[#1e1e28] hover:border-orange-400 dark:hover:border-orange-600/70'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-slate-900 dark:text-[#e6e6eb] flex items-center gap-1.5">
                        <CheckCircle2
                          className={`w-3.5 h-3.5 shrink-0 ${
                            m.concluida ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-300 dark:text-[#3a3a4a]'
                          }`}
                        />
                        {m.titulo}
                      </span>
                      <span className="text-[10px] font-mono font-bold text-amber-600 dark:text-[#facc15] shrink-0">
                        +{m.xpBonus} XP
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-500 dark:text-[#9898a6] mt-1 leading-snug">
                      {m.descricao}
                    </p>
                    <div className="mt-2 flex items-center justify-between gap-2 text-[10px] font-semibold">
                      <span className="font-mono tabular-nums text-slate-600 dark:text-[#b4b4c2]">
                        {m.progressoAtual}/{m.meta}
                      </span>
                      <span className="inline-flex items-center gap-0.5 text-orange-600 dark:text-[#f97316]">
                        {m.concluida ? 'Concluída' : 'Ir agora'}
                        {!m.concluida && <ArrowRight className="w-3 h-3" />}
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 pb-24 lg:pb-8">
        <div key={abaAtiva} className="animate-fade-slide-up">
          <Suspense fallback={<ViewSkeletonFallback />}>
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
            {abaAtiva === 'caderno-erros' && <CadernoErrosView key={geracao} />}
            {abaAtiva === 'jurisprudencia' && <JurisprudenciaView />}
            {abaAtiva === 'flashcards' && <FlashcardsView />}
          </Suspense>
        </div>
      </main>

      <XPRewardStack eventos={eventosXPRecentes} aoDispensar={dispensarEventoXP} />

      {notificacaoMedalhaRecente && (
        <MedalUnlockToast
          medalha={notificacaoMedalhaRecente}
          totalNaFila={totalNotificacoesMedalhaNaFila}
          aoVerPainel={() => {
            setAbaAtiva('dashboard');
            fecharNotificacaoMedalha();
          }}
          aoDispensar={fecharNotificacaoMedalha}
        />
      )}

      {eventoPromocaoNivel && (
        <LevelUpBanner
          evento={eventoPromocaoNivel}
          aoVerPainel={() => setAbaAtiva('dashboard')}
          aoFechar={fecharPromocaoNivel}
        />
      )}

      {/* Modal do Tutor IA (lazy) */}
      {tutorAberto && (
        <Suspense fallback={null}>
          <TutorChatModal
            aberto={tutorAberto}
            aoFechar={() => setTutorAberto(false)}
          />
        </Suspense>
      )}

      {/* Busca Global Rápida (Ctrl+K) (lazy) */}
      {buscaGlobalAberta && (
        <Suspense fallback={null}>
          <GlobalSearchModal
            aberto={buscaGlobalAberta}
            aoFechar={() => setBuscaGlobalAberta(false)}
          />
        </Suspense>
      )}

      <AccountModal
        aberto={contaAberta}
        aoFechar={() => setContaAberta(false)}
        aoAbrirAdmin={isAdmin ? aoVoltarAoAdmin : undefined}
        aoAbrirPlanos={isAdmin ? undefined : () => setRenovarAberto(true)}
        statusSync={statusSync}
        ultimaSyncIso={ultimaSyncIso}
      />

      {!isAdmin && !onboardingConcluido && !onboardingPuladoSessao && !renovarAberto && (
        <Suspense fallback={null}>
          <OnboardingModal
            aberto
            concursoAtualId={concursoAtivoId}
            metaSemanalAtual={obterMetaSemanalQuestoes(metasEstudo)}
            aoConcluir={(dados) => {
              concluirOnboarding(dados);
              setOnboardingPuladoSessao(true);
            }}
            aoPular={() => {
              concluirOnboarding();
              setOnboardingPuladoSessao(true);
            }}
          />
        </Suspense>
      )}

      {renovarAberto && (
        <div
          className="fixed inset-0 z-50 overflow-y-auto bg-black/70 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Assinar ou renovar plano"
        >
          <div className="sticky top-4 z-10 flex justify-end px-4 sm:px-6 max-w-6xl mx-auto">
            <button
              type="button"
              onClick={() => setRenovarAberto(false)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white dark:bg-[#121218] text-slate-800 dark:text-[#e6e6eb] border border-slate-200 dark:border-[#242430] text-xs font-bold shadow-lg hover:bg-slate-50 dark:hover:bg-[#1a1a24] cursor-pointer"
            >
              <X className="w-4 h-4" />
              Voltar aos estudos
            </button>
          </div>
          <PaywallScreen />
        </div>
      )}

      <footer className="border-t border-slate-200 dark:border-[#1b1b22] bg-white dark:bg-[#0b0b0f] py-6 pb-20 lg:pb-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 dark:text-[#9898a6]">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-slate-700 dark:text-[#e6e6eb]">MetaConcursos</span>
            <span aria-hidden="true">·</span>
            <span>Estudo baseado em evidências, editais e provas oficiais</span>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={() => setAbaAtiva('bancas')}
              className="hover:text-slate-900 dark:hover:text-[#e6e6eb] transition-colors cursor-pointer"
            >
              Perfil das Bancas
            </button>
            <button
              onClick={() => setAbaAtiva('discursiva')}
              className="hover:text-slate-900 dark:hover:text-[#e6e6eb] transition-colors cursor-pointer"
            >
              Laboratório Discursivo
            </button>
            <button
              onClick={() => setAbaAtiva('inventario')}
              className="hover:text-slate-900 dark:hover:text-[#e6e6eb] transition-colors cursor-pointer"
            >
              Catálogo de Provas
            </button>
          </div>
        </div>
      </footer>

      <MobileBottomNav />
    </div>
  );
};

export default function App() {
  const { user, authLoading, acessoLiberado, isAdmin, assinatura, statusAcesso, sair } = useAuth();
  const online = useOnlineStatus();
  const { darkMode, toggleTheme } = useTheme();
  const [pathname, setPathname] = useState(() => window.location.pathname || '/');
  const [modoEstudoAdmin, setModoEstudoAdmin] = useState(false);
  const [avisoAcessoNegado, setAvisoAcessoNegado] = useState(false);
  const [authModalAberto, setAuthModalAberto] = useState(() => ehRotaAdmin(window.location.pathname));
  const [authModalModo, setAuthModalModo] = useState<ModoAuthModal>(() =>
    ehRotaAdmin(window.location.pathname) ? 'entrar' : 'cadastro'
  );

  const navegarPara = useCallback((destino: '/' | '/admin', replace = false) => {
    const atual = window.location.pathname || '/';
    if (atual !== destino) {
      if (replace) {
        window.history.replaceState(window.history.state, '', destino + window.location.search);
      } else {
        window.history.pushState(window.history.state, '', destino + window.location.search);
      }
    }
    setPathname(destino);
  }, []);

  useEffect(() => {
    const onPopState = () => {
      const novo = window.location.pathname || '/';
      setPathname(novo);
      if (ehRotaAdmin(novo)) {
        setModoEstudoAdmin(false);
      }
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    if (!user) {
      setModoEstudoAdmin(false);
      setAvisoAcessoNegado(false);
    }
  }, [user]);

  const decisao = resolverDestinoAcesso({
    pathname,
    autenticado: Boolean(user),
    isAdmin,
    acessoLiberado,
    modoEstudoAdmin,
  });

  useEffect(() => {
    if (authLoading || !user) return;
    if (decisao.redirecionarPara) {
      navegarPara(decisao.redirecionarPara, true);
    }
    if (decisao.avisoAcessoNegado) {
      setAvisoAcessoNegado(true);
    }
  }, [authLoading, user, decisao.redirecionarPara, decisao.avisoAcessoNegado, navegarPara]);

  if (user && !online && !assinatura && !acessoLiberado && !isAdmin) {
    return (
      <main className="min-h-screen grid place-content-center p-6 text-center gap-3 bg-white text-slate-900 dark:bg-[#050506] dark:text-white">
        <h1 className="text-xl font-bold">Conecte-se para validar o acesso</h1>
        <p role="status" className="max-w-sm text-sm">
          Reabrir o aplicativo exige internet, mesmo com os módulos baixados. Não é necessário pagar novamente para verificar sua conta.
        </p>
        <button type="button" className="min-h-11 rounded-xl bg-slate-900 text-white dark:bg-orange-700" onClick={() => window.location.reload()}>
          Tentar novamente
        </button>
        <button type="button" className="min-h-11 underline" onClick={() => baixarDadosLgpdUsuario({ user, assinatura, statusAcesso })}>
          Exportar meus dados (LGPD)
        </button>
        <button type="button" className="min-h-11 underline" onClick={() => void sair()}>Sair</button>
      </main>
    );
  }

  if (authLoading) {
    return (
      <div className="min-h-screen bg-[#f8fafc] dark:bg-[#050506] flex flex-col items-center justify-center gap-3 text-slate-600 dark:text-[#9898a6]">
        <span className="w-11 h-11 rounded-2xl bg-slate-900 dark:bg-orange-600 text-white flex items-center justify-center">
          <Shield className="w-5 h-5 text-amber-300 dark:text-white" />
        </span>
        <span className="text-xs font-semibold tracking-wide">
          Carregando MetaConcursos...
        </span>
      </div>
    );
  }

  if (!user) {
    return (
      <>
        <LandingSalesPage
          darkMode={darkMode}
          aoAlternarTema={toggleTheme}
          aoAbrirAuth={(modo) => {
            setAuthModalModo(modo);
            setAuthModalAberto(true);
          }}
        />
        <AuthModal
          aberto={authModalAberto}
          modoInicial={authModalModo}
          aoFechar={() => setAuthModalAberto(false)}
        />
      </>
    );
  }

  if (isAdmin && decisao.vista === 'admin') {
    return (
      <Suspense
        fallback={
          <div className="min-h-screen bg-[#f8fafc] dark:bg-[#050506] flex flex-col items-center justify-center gap-3 text-slate-600 dark:text-[#9898a6]">
            <span className="text-xs font-semibold tracking-wide">
              Carregando Painel Admin...
            </span>
          </div>
        }
      >
        <AdminPanel
          aberto
          aoFechar={() => {
            setModoEstudoAdmin(true);
            navegarPara('/');
          }}
        />
      </Suspense>
    );
  }

  if (decisao.vista === 'paywall') {
    return (
      <>
        {avisoAcessoNegado && !isAdmin && (
          <div
            role="alert"
            className="bg-rose-50 dark:bg-rose-950/40 border-b border-rose-200 dark:border-rose-900/60 px-4 py-2 text-xs text-rose-800 dark:text-rose-200 text-center"
          >
            Acesso restrito: o endereço /admin é exclusivo da administração.
          </div>
        )}
        <PaywallScreen />
      </>
    );
  }

  return (
    <AppProvider key={user.uid} uid={user.uid}>
      <MainContent
        aoVoltarAoAdmin={
          isAdmin
            ? () => {
                setModoEstudoAdmin(false);
                navegarPara('/admin');
              }
            : undefined
        }
        avisoAcessoNegado={avisoAcessoNegado}
        aoDispensarAvisoAcesso={() => setAvisoAcessoNegado(false)}
      />
    </AppProvider>
  );
}
