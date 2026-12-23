import React, { useState, useEffect, useRef } from 'react';
import { X, Mail, Lock, User, AlertCircle, CheckCircle2, ArrowRight, Info, Eye, EyeOff } from 'lucide-react';
import { DialogoUI } from './DialogoUI';
import { TRIAL_DIAS } from '../config/planos';
import { useAuth } from '../context/AuthContext';

export type ModoAuthModal = 'entrar' | 'cadastro' | 'recuperar';

interface AuthModalProps {
  aberto: boolean;
  modoInicial?: ModoAuthModal;
  aoFechar: () => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  aberto,
  modoInicial = 'entrar',
  aoFechar,
}) => {
  const {
    entrarComGoogle,
    entrarComEmail,
    cadastrarComEmail,
    enviarRecuperacaoSenha,
    erroAuth,
    limparErroAuth,
  } = useAuth();

  const titulo = useRef<HTMLHeadingElement>(null);
  const [modo, setModo] = useState<ModoAuthModal>(modoInicial);
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [mostrarSenha, setMostrarSenha] = useState(false);
  const [enviando, setEnviando] = useState(false);
  const [feedback, setFeedback] = useState<{ tipo: 'erro' | 'sucesso'; texto: string } | null>(null);

  useEffect(() => {
    if (aberto) {
      setModo(modoInicial);
      setMostrarSenha(false);
      setFeedback(null);
      limparErroAuth();
    }
  }, [aberto, modoInicial, limparErroAuth]);

  if (!aberto) return null;

  const trocarModo = (novo: ModoAuthModal) => {
    setModo(novo);
    setMostrarSenha(false);
    titulo.current?.focus();
    setFeedback(null);
    limparErroAuth();
  };

  const handleGoogle = async () => {
    setEnviando(true);
    setFeedback(null);
    const ok = await entrarComGoogle();
    setEnviando(false);
    if (ok) aoFechar();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback(null);
    limparErroAuth();

    const emailLimpo = email.trim();
    if (!emailLimpo || !emailLimpo.includes('@')) {
      setFeedback({ tipo: 'erro', texto: 'Digite um endereço de e-mail válido.' });
      return;
    }

    if (modo === 'recuperar') {
      setEnviando(true);
      const res = await enviarRecuperacaoSenha(emailLimpo);
      setEnviando(false);
      setFeedback({ tipo: res.ok ? 'sucesso' : 'erro', texto: res.mensagem });
      return;
    }

    if (senha.length < 6) {
      setFeedback({ tipo: 'erro', texto: 'A senha precisa ter pelo menos 6 caracteres.' });
      return;
    }

    if (modo === 'cadastro' && nome.trim().length < 2) {
      setFeedback({ tipo: 'erro', texto: 'Informe seu nome para personalizar sua conta.' });
      return;
    }

    setEnviando(true);
    const ok =
      modo === 'entrar'
        ? await entrarComEmail(emailLimpo, senha)
        : await cadastrarComEmail(nome, emailLimpo, senha);
    setEnviando(false);

    if (ok) aoFechar();
  };

  const erroExibido = feedback?.tipo === 'erro' ? feedback.texto : erroAuth;

  return (
    <DialogoUI tituloId="auth-modal-titulo" aoFechar={aoFechar}>
      <div className="w-full max-w-md bg-white dark:bg-[#121218] border border-slate-200 dark:border-[#23232c] rounded-2xl shadow-2xl max-h-full overflow-y-auto overscroll-contain animate-modal-enter">
        {/* Header */}
        <div className="px-4 sm:px-6 pt-4 pb-3 border-b border-slate-100 dark:border-[#1b1b22] flex items-start justify-between gap-3">
          <div>
            <div className="text-[11px] font-bold uppercase tracking-wider text-orange-800 dark:text-[#fb923c]">
              MetaConcursos
            </div>
            <h2
              ref={titulo}
              tabIndex={-1}
              id="auth-modal-titulo"
              className="text-lg font-bold text-slate-900 dark:text-[#e6e6eb] mt-0.5"
            >
              {modo === 'entrar' && 'Entrar na sua conta'}
              {modo === 'cadastro' && `Começar ${TRIAL_DIAS} dias grátis`}
              {modo === 'recuperar' && 'Recuperar senha'}
            </h2>
            <p className="text-xs text-slate-500 dark:text-[#9898a6] mt-0.5">
              {modo === 'cadastro'
                ? 'Sem cartão e sem cobrança automática ao fim do teste.'
                : modo === 'entrar'
                ? 'Use o mesmo e-mail do seu cadastro.'
                : 'Enviaremos um link seguro para redefinir sua senha.'}
            </p>
          </div>
          <button
            type="button"
            onClick={aoFechar}
            aria-label="Fechar janela de acesso"
            className="inline-flex shrink-0 items-center justify-center rounded-lg text-slate-600 dark:text-slate-300 hover:text-slate-700 dark:hover:text-[#e6e6eb] hover:bg-slate-100 dark:hover:bg-[#1a1a22] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="p-4 sm:p-6 space-y-3">
          {modo !== 'recuperar' && (
            <div className="grid grid-cols-2 p-1 rounded-xl bg-slate-100 dark:bg-[#0b0b0f] border border-slate-200 dark:border-[#1b1b22]">
              <button
                type="button"
                aria-pressed={modo === 'entrar'}
                onClick={() => trocarModo('entrar')}
                className={`py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                  modo === 'entrar'
                    ? 'bg-white dark:bg-[#1a1a22] text-slate-900 dark:text-[#e6e6eb] shadow-xs'
                    : 'text-slate-500 dark:text-[#9898a6]'
                }`}
              >
                Entrar
              </button>
              <button
                type="button"
                aria-pressed={modo === 'cadastro'}
                onClick={() => trocarModo('cadastro')}
                className={`py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                  modo === 'cadastro'
                    ? 'bg-white dark:bg-[#1a1a22] text-slate-900 dark:text-[#e6e6eb] shadow-xs'
                    : 'text-slate-500 dark:text-[#9898a6]'
                }`}
              >
                Criar conta grátis
              </button>
            </div>
          )}

          {/* Google Sign-In */}
          {modo !== 'recuperar' && (
            <>
              <button
                type="button"
                disabled={enviando}
                onClick={handleGoogle}
                className="w-full py-2.5 px-4 rounded-xl border border-slate-300 dark:border-[#2a2a35] bg-white dark:bg-[#101016] hover:bg-slate-50 dark:hover:bg-[#16161f] text-slate-800 dark:text-[#e6e6eb] text-sm font-semibold flex items-center justify-center gap-2.5 transition-colors cursor-pointer disabled:opacity-60"
              >
                <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    fill="#EA4335"
                    d="M12 10.2v3.9h5.5c-.2 1.3-1.6 3.9-5.5 3.9-3.3 0-6-2.7-6-6s2.7-6 6-6c1.9 0 3.1.8 3.9 1.5l2.6-2.5C16.8 3.4 14.6 2.5 12 2.5 6.8 2.5 2.5 6.8 2.5 12s4.3 9.5 9.5 9.5c5.5 0 9.1-3.8 9.1-9.2 0-.6-.1-1.1-.2-1.6H12z"
                  />
                </svg>
                <span>Continuar com Google</span>
              </button>

              <div className="relative flex items-center gap-3">
                <div className="flex-1 border-t border-slate-200 dark:border-[#1f1f27]" />
                <span className="text-[11px] uppercase tracking-wider text-slate-400 dark:text-[#7c7c8a]">
                  ou com e-mail
                </span>
                <div className="flex-1 border-t border-slate-200 dark:border-[#1f1f27]" />
              </div>
            </>
          )}

          {erroExibido && (
            <div
              role="alert"
              className="rounded-xl border border-rose-200 dark:border-rose-900/60 bg-rose-50 dark:bg-rose-950/30 px-3.5 py-2.5 text-xs text-rose-800 dark:text-rose-200 flex items-start gap-2"
            >
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-rose-600 dark:text-rose-400" />
              <span>{erroExibido}</span>
            </div>
          )}

          {feedback?.tipo === 'sucesso' && (
            <div
              role="status"
              className="rounded-xl border border-emerald-200 dark:border-emerald-900/60 bg-emerald-50 dark:bg-emerald-950/30 px-3.5 py-2.5 text-xs text-emerald-800 dark:text-emerald-200 flex items-start gap-2"
            >
              <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-emerald-600 dark:text-emerald-400" />
              <span>{feedback.texto}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-3">
            {modo === 'cadastro' && (
              <div className="space-y-1">
                <label htmlFor="auth-nome" className="text-xs font-medium text-slate-700 dark:text-[#cfcfd8]">
                  Nome completo
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    id="auth-nome"
                    name="nome"
                    type="text"
                    autoComplete="name"
                    required
                    value={nome}
                    onChange={(e) => setNome(e.target.value)}
                    placeholder="Seu nome"
                    className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-300 dark:border-[#23232c] bg-white dark:bg-[#0b0b0f] text-base text-slate-900 dark:text-[#e6e6eb] focus:border-orange-500"
                  />
                </div>
              </div>
            )}

            <div className="space-y-1">
              <label htmlFor="auth-email" className="text-xs font-medium text-slate-700 dark:text-[#cfcfd8]">
                E-mail
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  id="auth-email"
                  name="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="voce@email.com"
                  autoComplete="email"
                  className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-300 dark:border-[#23232c] bg-white dark:bg-[#0b0b0f] text-base text-slate-900 dark:text-[#e6e6eb] focus:border-orange-500"
                />
              </div>
            </div>

            {modo !== 'recuperar' && (
              <div className="space-y-1">
                <div className="flex flex-wrap items-center justify-between">
                  <label htmlFor="auth-senha" className="text-xs font-medium text-slate-700 dark:text-[#cfcfd8]">
                    Senha
                  </label>
                  {modo === 'entrar' && (
                    <button
                      type="button"
                      onClick={() => trocarModo('recuperar')}
                      className="text-xs font-medium text-orange-800 dark:text-[#fb923c] hover:underline cursor-pointer"
                    >
                      Esqueci minha senha
                    </button>
                  )}
                </div>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    id="auth-senha"
                    name="senha"
                    type={mostrarSenha ? 'text' : 'password'}
                    required
                    minLength={6}
                    value={senha}
                    onChange={(e) => setSenha(e.target.value)}
                    placeholder="Mínimo de 6 caracteres"
                    autoComplete={modo === 'entrar' ? 'current-password' : 'new-password'}
                    className="w-full pl-9 pr-12 py-2.5 rounded-xl border border-slate-300 dark:border-[#23232c] bg-white dark:bg-[#0b0b0f] text-base text-slate-900 dark:text-[#e6e6eb] focus:border-orange-500"
                  />
                  <button
                    type="button"
                    onClick={() => setMostrarSenha((v) => !v)}
                    aria-label={mostrarSenha ? 'Ocultar senha' : 'Mostrar senha'}
                    className="absolute right-1 top-1/2 -translate-y-1/2 flex items-center justify-center rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-[#e6e6eb] cursor-pointer"
                  >
                    {mostrarSenha ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>
            )}

            <button
              type="submit"
              disabled={enviando}
              className="w-full py-2.5 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-orange-600 dark:hover:bg-orange-500 text-white text-sm font-bold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer disabled:opacity-60"
            >
              <span>
                {enviando
                  ? 'Aguarde...'
                  : modo === 'entrar'
                  ? 'Entrar na plataforma'
                  : modo === 'cadastro'
                  ? `Criar conta e liberar ${TRIAL_DIAS} dias grátis`
                  : 'Enviar link de recuperação'}
              </span>
              {!enviando && <ArrowRight className="w-4 h-4" />}
            </button>
          </form>

          {modo === 'recuperar' && (
            <button
              type="button"
              onClick={() => trocarModo('entrar')}
              className="w-full text-center text-xs font-semibold text-slate-500 dark:text-[#9898a6] hover:text-slate-900 dark:hover:text-[#e6e6eb] cursor-pointer"
            >
              Voltar para o login
            </button>
          )}

          <div className="pt-2 flex items-center justify-center gap-1.5 text-[11px] text-slate-500 dark:text-[#848494]">
            <Info className="w-4 h-4 shrink-0" />
            <span>Respostas, caderno de erros e flashcards acompanham sua conta em qualquer aparelho.</span>
          </div>
        </div>
      </div>
    </DialogoUI>
  );
};
