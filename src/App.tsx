import React, { useState, useEffect, useCallback, lazy, Suspense } from 'react';
import { useAuth } from './context/AuthContext';
import { LandingSalesPage } from './components/LandingSalesPage';
import { AuthModal, type ModoAuthModal } from './components/AuthModal';
import { useTheme } from './hooks/useTheme';
import { useOnlineStatus } from './hooks/usePWAInstall';
import { baixarDadosLgpdUsuario } from './utils/lgpdExport';
import { ehRotaAdmin, resolverDestinoAcesso } from './utils/adminPrivileges';
import { Shield } from 'lucide-react';

// A página de vendas não baixa o catálogo nem as telas de estudo: elas chegam depois do login.
const carregarAreaDoAluno = () => import('./AreaDoAluno').then((m) => ({ default: m.AreaDoAluno }));
const AreaDoAluno = lazy(carregarAreaDoAluno);
const PaywallScreen = lazy(() =>
  import('./components/PaywallScreen').then((m) => ({ default: m.PaywallScreen }))
);
const CHAVE_JA_ENTROU = 'metaconcursos_ja_entrou';
const AdminPanel = lazy(() =>
  import('./components/admin/AdminPanel').then((m) => ({ default: m.AdminPanel }))
);

const TelaDeCarregamento: React.FC = () => (
  <div className="min-h-screen bg-[#f8fafc] dark:bg-[#050506] flex flex-col items-center justify-center gap-3 text-slate-600 dark:text-[#9898a6]">
    <span className="w-11 h-11 rounded-2xl bg-slate-900 dark:bg-orange-600 text-white flex items-center justify-center">
      <Shield className="w-5 h-5 text-amber-300 dark:text-white" />
    </span>
    <span className="text-xs font-semibold tracking-wide">
      Carregando MetaConcursos...
    </span>
  </div>
);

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

  // Quem abre o login, ou já entrou neste aparelho, começa a baixar a área do aluno antes da resposta da conta.
  useEffect(() => {
    if (user) localStorage.setItem(CHAVE_JA_ENTROU, '1');
    if (authModalAberto || user || localStorage.getItem(CHAVE_JA_ENTROU)) void carregarAreaDoAluno().catch(() => undefined);
  }, [authModalAberto, user]);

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
    return <TelaDeCarregamento />;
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
        <Suspense fallback={<TelaDeCarregamento />}>
          <PaywallScreen />
        </Suspense>
      </>
    );
  }

  return (
    <Suspense fallback={<TelaDeCarregamento />}>
      <AreaDoAluno
        uid={user.uid}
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
    </Suspense>
  );
}
