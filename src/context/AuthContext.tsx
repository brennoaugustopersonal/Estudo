import React, { createContext, useContext, useEffect, useState, useMemo, useCallback, useRef } from 'react';
import {
  onAuthStateChanged,
  signInWithPopup,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  sendPasswordResetEmail,
  updateProfile,
  signOut,
  type User,
} from 'firebase/auth';
import {
  doc,
  getDoc,
  setDoc,
  updateDoc,
  onSnapshot,
  serverTimestamp,
  Timestamp,
} from 'firebase/firestore';
import {
  auth,
  db,
  googleProvider,
  ADMIN_EMAIL_PRINCIPAL,
  OperationType,
  handleFirestoreError,
  ehErroDePermissaoFirestore,
} from '../firebase';
import { TRIAL_DIAS } from '../config/planos';
import { enviarPendencias } from '../utils/pendenciasNuvem';
import {
  calcularStatusAcesso,
  type AssinaturaRegistro,
  type ResultadoStatusAcesso,
} from '../utils/subscription';

export interface PerfilUsuario {
  uid: string;
  email: string;
  displayName: string;
  concursoAtivoId: string;
  role: 'ALUNO' | 'ADMIN';
  photoURL?: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

interface AuthContextValue {
  user: User | null;
  perfil: PerfilUsuario | null;
  assinatura: AssinaturaRegistro | null;
  authLoading: boolean;
  isAdmin: boolean;
  statusAcesso: ResultadoStatusAcesso;
  acessoLiberado: boolean;
  erroAuth: string | null;
  limparErroAuth: () => void;
  entrarComGoogle: () => Promise<boolean>;
  entrarComEmail: (email: string, senha: string) => Promise<boolean>;
  cadastrarComEmail: (nome: string, email: string, senha: string) => Promise<boolean>;
  enviarRecuperacaoSenha: (email: string) => Promise<{ ok: boolean; mensagem: string }>;
  atualizarConcursoPerfil: (concursoAtivoId: string) => Promise<void>;
  sair: () => Promise<void>;
  obterIdToken: () => Promise<string | null>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

function traduzirErroFirebaseAuth(err: unknown): string {
  const code =
    typeof err === 'object' && err !== null && 'code' in err
      ? String((err as { code?: unknown }).code || '')
      : '';

  switch (code) {
    case 'auth/invalid-credential':
    case 'auth/wrong-password':
    case 'auth/user-not-found':
      return 'E-mail ou senha incorretos. Confira seus dados e tente novamente.';
    case 'auth/email-already-in-use':
      return 'Este e-mail já está cadastrado. Use a aba Entrar ou recupere sua senha.';
    case 'auth/weak-password':
      return 'A senha precisa ter pelo menos 6 caracteres.';
    case 'auth/invalid-email':
      return 'Digite um endereço de e-mail válido.';
    case 'auth/popup-closed-by-user':
    case 'auth/cancelled-popup-request':
      return 'Login com Google cancelado antes da conclusão.';
    case 'auth/popup-blocked':
      return 'O navegador bloqueou a janela do Google. Permita pop-ups para entrar.';
    case 'auth/too-many-requests':
      return 'Muitas tentativas seguidas. Aguarde alguns instantes antes de tentar de novo.';
    case 'auth/network-request-failed':
      return 'Sem conexão com a internet no momento. Verifique sua rede e tente novamente.';
    case 'auth/operation-not-allowed':
      return 'O login por e-mail e senha ainda não foi ativado pelo administrador no painel Firebase. Enquanto isso, entre com sua conta Google!';
    default:
      return 'Não foi possível concluir a autenticação agora. Tente novamente.';
  }
}

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [perfil, setPerfil] = useState<PerfilUsuario | null>(null);
  const [assinatura, setAssinatura] = useState<AssinaturaRegistro | null>(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [erroAuth, setErroAuth] = useState<string | null>(null);

  const isAdmin = useMemo(() => {
    if (!user) return false;
    return (
      user.email?.toLowerCase() === ADMIN_EMAIL_PRINCIPAL.toLowerCase() &&
      user.emailVerified === true
    );
  }, [user]);

  // Evita provisionamento duplo: onAuthStateChanged e cadastrarComEmail disparam juntos logo após o signup.
  const provisionamentoEmAndamento = useRef(new Map<string, Promise<void>>());
  // Nome digitado no cadastro, guardado antes do createUser (o onAuthStateChanged chega antes do updateProfile).
  const nomeCadastroPendente = useRef<{ email: string; nome: string } | null>(null);

  const garantirCadastroInicialFirestore = useCallback(
    (usuario: User, nomePreferido?: string): Promise<void> => {
      const emAndamento = provisionamentoEmAndamento.current.get(usuario.uid);
      if (emAndamento) return emAndamento;
      const pendente = nomeCadastroPendente.current;
      const nomeDoCadastro =
        nomePreferido ||
        (pendente && usuario.email && pendente.email === usuario.email.trim().toLowerCase() ? pendente.nome : undefined);
      const tarefa = provisionarCadastroInicial(usuario, nomeDoCadastro).finally(() => {
        provisionamentoEmAndamento.current.delete(usuario.uid);
      });
      provisionamentoEmAndamento.current.set(usuario.uid, tarefa);
      return tarefa;
    },
    []
  );

  const provisionarCadastroInicial = useCallback(
    async (usuario: User, nomePreferido?: string) => {
      if (!usuario.email) return;

      const userRef = doc(db, 'users', usuario.uid);
      const subRef = doc(db, 'subscriptions', usuario.uid);

      try {
        const userSnap = await getDoc(userRef);
        if (!userSnap.exists()) {
          const nomeLimpo = (
            nomePreferido ||
            usuario.displayName ||
            usuario.email.split('@')[0] ||
            'Candidato'
          )
            .trim()
            .slice(0, 120);

          const payloadPerfil: Record<string, unknown> = {
            uid: usuario.uid,
            email: usuario.email.trim().toLowerCase(),
            displayName: nomeLimpo || 'Candidato',
            concursoAtivoId: 'pmma-soldado',
            role: 'ALUNO',
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          };
          if (usuario.photoURL && usuario.photoURL.length <= 512) {
            payloadPerfil.photoURL = usuario.photoURL;
          }
          await setDoc(userRef, payloadPerfil);
        }
      } catch (err) {
        if (!ehErroDePermissaoFirestore(err)) {
          handleFirestoreError(err, OperationType.WRITE, `users/${usuario.uid}`);
        } else {
          console.error('Permissão negada ao criar perfil inicial:', err);
        }
      }

      try {
        const subSnap = await getDoc(subRef);
        if (!subSnap.exists()) {
          // 7 dias exatos (subtraindo 1 minuto para manter folga segura sob request.time + 7d + 10m)
          const fimTrial = new Date(Date.now() + TRIAL_DIAS * 24 * 60 * 60 * 1000 - 60 * 1000);
          const fimTs = Timestamp.fromDate(fimTrial);
          await setDoc(subRef, {
            uid: usuario.uid,
            email: usuario.email.trim().toLowerCase(),
            status: 'trialing',
            planId: 'trial',
            gatewayProvider: 'none',
            trialEndsAt: fimTs,
            accessUntil: fimTs,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });
        }
      } catch (err) {
        console.error('Erro ao provisionar teste grátis de 7 dias:', err);
      }
    },
    []
  );

  useEffect(() => {
    let unsubPerfil: (() => void) | null = null;
    let unsubSub: (() => void) | null = null;

    let versao = 0;
    const unsubAuth = onAuthStateChanged(auth, async (usuario) => {
      if (unsubPerfil) {
        unsubPerfil();
        unsubPerfil = null;
      }
      if (unsubSub) {
        unsubSub();
        unsubSub = null;
      }

      const inicio = ++versao;
      const atual = () => inicio === versao && auth.currentUser?.uid === usuario?.uid;
      setUser(usuario);
      setPerfil(null);
      setAssinatura(null);
      if (!usuario) {
        setAuthLoading(false);
        return;
      }

      setAuthLoading(true);

      // Cria perfil + trial de 7 dias caso seja o primeiro acesso
      await garantirCadastroInicialFirestore(usuario);
      if (!atual()) return;

      unsubPerfil = onSnapshot(
        doc(db, 'users', usuario.uid),
        (snap) => {
          if (!atual()) return;
          if (snap.exists()) {
            setPerfil(snap.data() as PerfilUsuario);
          }
        },
        (err) => {
          console.error('Erro no listener de perfil:', err.message);
        }
      );

      unsubSub = onSnapshot(
        doc(db, 'subscriptions', usuario.uid),
        (snap) => {
          if (!atual()) return;
          if (snap.exists()) {
            setAssinatura(snap.data() as AssinaturaRegistro);
          } else {
            setAssinatura(null);
          }
          setAuthLoading(false);
        },
        (err) => {
          if (!atual()) return;
          setAssinatura(null);
          console.error('Erro no listener de assinatura:', err.message);
          setAuthLoading(false);
        }
      );
    });

    return () => {
      versao++;
      unsubAuth();
      if (unsubPerfil) unsubPerfil();
      if (unsubSub) unsubSub();
    };
  }, [garantirCadastroInicialFirestore]);

  const [relogio, atualizarRelogio] = useState(0);
  useEffect(() => {
    const atualizar = () => atualizarRelogio(Date.now());
    const timer = window.setInterval(atualizar, 60000);
    window.addEventListener('focus', atualizar);
    return () => {
      window.clearInterval(timer);
      window.removeEventListener('focus', atualizar);
    };
  }, []);
  const statusAcesso = useMemo(
    () => calcularStatusAcesso(assinatura, new Date(), isAdmin),
    [assinatura, isAdmin, relogio]
  );

  const limparErroAuth = useCallback(() => setErroAuth(null), []);

  const entrarComGoogle = useCallback(async () => {
    setErroAuth(null);
    try {
      await signInWithPopup(auth, googleProvider);
      return true;
    } catch (err) {
      setErroAuth(traduzirErroFirebaseAuth(err));
      return false;
    }
  }, []);

  const entrarComEmail = useCallback(async (email: string, senha: string) => {
    setErroAuth(null);
    try {
      await signInWithEmailAndPassword(auth, email.trim(), senha);
      return true;
    } catch (err) {
      setErroAuth(traduzirErroFirebaseAuth(err));
      return false;
    }
  }, []);

  const cadastrarComEmail = useCallback(
    async (nome: string, email: string, senha: string) => {
      setErroAuth(null);
      const nomeLimpo = nome.trim().slice(0, 120);
      nomeCadastroPendente.current = nomeLimpo ? { email: email.trim().toLowerCase(), nome: nomeLimpo } : null;
      try {
        const cred = await createUserWithEmailAndPassword(auth, email.trim(), senha);
        if (nomeLimpo) {
          await updateProfile(cred.user, { displayName: nomeLimpo });
        }
        await garantirCadastroInicialFirestore(cred.user, nomeLimpo);
        return true;
      } catch (err) {
        setErroAuth(traduzirErroFirebaseAuth(err));
        return false;
      } finally {
        nomeCadastroPendente.current = null;
      }
    },
    [garantirCadastroInicialFirestore]
  );

  const enviarRecuperacaoSenha = useCallback(async (email: string) => {
    setErroAuth(null);
    try {
      await sendPasswordResetEmail(auth, email.trim());
      return {
        ok: true,
        mensagem: 'Enviamos um link de redefinição para o seu e-mail. Confira também a caixa de spam.',
      };
    } catch (err) {
      return { ok: false, mensagem: traduzirErroFirebaseAuth(err) };
    }
  }, []);

  const atualizarConcursoPerfil = useCallback(
    async (concursoAtivoId: string) => {
      if (!user) return;
      try {
        await updateDoc(doc(db, 'users', user.uid), {
          concursoAtivoId: concursoAtivoId.slice(0, 64),
          updatedAt: serverTimestamp(),
        });
      } catch (err) {
        console.error('Falha ao atualizar concurso do perfil:', err);
      }
    },
    [user]
  );

  const sair = useCallback(async () => {
    setErroAuth(null);
    await enviarPendencias();
    await signOut(auth);
  }, []);

  const obterIdToken = useCallback(async () => {
    if (!auth.currentUser) return null;
    try {
      return await auth.currentUser.getIdToken();
    } catch {
      return null;
    }
  }, []);

  const value: AuthContextValue = useMemo(
    () => ({
      user,
      perfil,
      assinatura,
      authLoading,
      isAdmin,
      statusAcesso,
      acessoLiberado: statusAcesso.temAcesso,
      erroAuth,
      limparErroAuth,
      entrarComGoogle,
      entrarComEmail,
      cadastrarComEmail,
      enviarRecuperacaoSenha,
      atualizarConcursoPerfil,
      sair,
      obterIdToken,
    }),
    [
      user,
      perfil,
      assinatura,
      authLoading,
      isAdmin,
      statusAcesso,
      erroAuth,
      limparErroAuth,
      entrarComGoogle,
      entrarComEmail,
      cadastrarComEmail,
      enviarRecuperacaoSenha,
      atualizarConcursoPerfil,
      sair,
      obterIdToken,
    ]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth deve ser utilizado dentro de AuthProvider.');
  }
  return ctx;
}
