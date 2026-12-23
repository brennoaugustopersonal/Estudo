import React, { useEffect, useState } from 'react';
import {
  X,
  User as UserIcon,
  Shield,
  LogOut,
  Cloud,
  CalendarClock,
  Crown,
  Users,
  CreditCard,
  AlertCircle,
  KeyRound,
  Download,
  CheckCircle2,
  ArrowLeftRight,
} from 'lucide-react';
import { sendPasswordResetEmail } from 'firebase/auth';
import { auth } from '../firebase';
import { useAuth } from '../context/AuthContext';
import { useApp } from '../context/AppContext';
import { obterRotuloPlano, obterRotuloStatusAssinatura, obterSituacaoReembolso } from '../utils/subscription';
import { baixarDadosLgpdUsuario } from '../utils/lgpdExport';

interface AccountModalProps {
  aberto: boolean;
  aoFechar: () => void;
  aoAbrirAdmin?: () => void;
  /** Abre a tela de planos (renovação Pix ou primeira assinatura no cartão). */
  aoAbrirPlanos?: () => void;
  statusSync?: 'idle' | 'syncing' | 'synced' | 'error';
  ultimaSyncIso?: string | null;
}

export const AccountModal: React.FC<AccountModalProps> = ({
  aberto,
  aoFechar,
  aoAbrirAdmin,
  aoAbrirPlanos,
  statusSync = 'idle',
  ultimaSyncIso,
}) => {
  const { user, perfil, assinatura, statusAcesso, isAdmin, sair, obterIdToken } = useAuth();
  const { exportarDadosJson, recuperarBackupAnterior, erroPersistencia } = useApp();
  const [abrindoPortal, setAbrindoPortal] = useState<false | 'gerenciar' | 'trocar_plano'>(false);
  const [erroPortal, setErroPortal] = useState<string | null>(null);
  const [enviandoReset, setEnviandoReset] = useState(false);
  const [saindo, setSaindo] = useState(false);
  const [avisoSeguranca, setAvisoSeguranca] = useState<string | null>(null);

  const [formReembolso, setFormReembolso] = useState(false);
  const [motivoReembolso, setMotivoReembolso] = useState('');
  const [enviandoReembolso, setEnviandoReembolso] = useState(false);

  const reembolso = obterSituacaoReembolso(assinatura);
  const renovacaoCancelada =
    statusAcesso.estado === 'active' && Boolean(assinatura?.gatewaySubscriptionId && assinatura.cancelAtPeriodEnd);

  const enviarPedidoReembolso = async (corpo: { motivo: string } | { cancelar: true }) => {
    setEnviandoReembolso(true);
    setErroPortal(null);
    setAvisoSeguranca(null);
    try {
      const token = await obterIdToken();
      const resp = await fetch('/api/billing/refund-request', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}) },
        body: JSON.stringify(corpo),
      });
      const dados = (await resp.json()) as { ok?: boolean; error?: string };
      if (!resp.ok || !dados.ok) {
        setErroPortal(dados.error || 'Não foi possível registrar o pedido agora.');
        return;
      }
      setFormReembolso(false);
      setMotivoReembolso('');
      setAvisoSeguranca('cancelar' in corpo ? 'Pedido de reembolso retirado.' : 'Pedido de reembolso enviado para análise.');
    } catch {
      setErroPortal('Sem conexão para registrar o pedido. Tente de novo em instantes.');
    } finally {
      setEnviandoReembolso(false);
    }
  };

  const provedorPrincipal = user?.providerData?.[0]?.providerId ?? 'password';
  const ehContaSenha = provedorPrincipal === 'password';

  const handleEnviarResetSenha = async () => {
    if (!user?.email) return;
    setEnviandoReset(true);
    setErroPortal(null);
    setAvisoSeguranca(null);
    try {
      await sendPasswordResetEmail(auth, user.email);
      setAvisoSeguranca(`Link seguro de redefinição enviado para ${user.email}.`);
    } catch {
      setErroPortal('Não foi possível enviar o e-mail de redefinição agora. Tente novamente em instantes.');
    } finally {
      setEnviandoReset(false);
    }
  };

  const handleExportarDadosLgpd = async () => {
    if (!user) return;
    const comNuvem = await baixarDadosLgpdUsuario({
      user,
      displayName: perfil?.displayName,
      assinatura,
      statusAcesso,
      historicoEstudosJson: exportarDadosJson(),
    });
    setAvisoSeguranca(comNuvem
      ? 'Arquivo baixado com cadastro, assinatura e estudos, deste aparelho e da nuvem.'
      : 'Arquivo baixado só com os dados deste aparelho: não foi possível ler a nuvem agora. Tente de novo com internet.');
  };

  const temAssinaturaCartao = /^sub_[a-zA-Z0-9_]+$/.test(assinatura?.gatewaySubscriptionId || '');

  const handleAbrirPortal = async (fluxo: 'gerenciar' | 'trocar_plano' = 'gerenciar') => {
    setAbrindoPortal(fluxo);
    setErroPortal(null);
    try {
      const token = await obterIdToken();
      if (!token) {
        setErroPortal('Faça login novamente para acessar o portal de faturas.');
        return;
      }
      const resp = await fetch('/api/billing/portal', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ fluxo }),
      });
      const data = (await resp.json()) as { url?: string; error?: string };
      if (!resp.ok || !data.url || !data.url.startsWith('https://')) {
        setErroPortal(data.error || 'Não foi possível abrir o portal da Stripe agora.');
        return;
      }
      window.location.assign(data.url);
    } catch {
      setErroPortal('Erro de conexão ao abrir o portal de assinatura.');
    } finally {
      setAbrindoPortal(false);
    }
  };

  useEffect(() => {
    if (!aberto) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') aoFechar();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [aberto, aoFechar]);

  if (!aberto || !user) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="account-modal-title"
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) aoFechar();
      }}
    >
      <div className="w-full max-w-md max-h-full flex flex-col bg-white dark:bg-[#121218] border border-slate-200 dark:border-[#23232c] rounded-2xl shadow-2xl overflow-hidden animate-modal-enter">
        <div className="shrink-0 px-6 py-4 border-b border-slate-100 dark:border-[#1b1b22] flex items-center justify-between">
          <h2
            id="account-modal-title"
            className="text-base font-bold text-slate-900 dark:text-[#e6e6eb]"
          >
            Minha Conta
          </h2>
          <button
            type="button"
            onClick={aoFechar}
            aria-label="Fechar janela da conta"
            className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 dark:hover:bg-[#1a1a22] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 space-y-5 overflow-y-auto overscroll-contain">
          {/* Perfil */}
          <div className="flex items-center gap-3">
            {user.photoURL ? (
              <img
                src={user.photoURL}
                alt={perfil?.displayName || 'Foto do perfil'}
                className="w-11 h-11 rounded-full object-cover border border-slate-200 dark:border-[#2a2a35]"
              />
            ) : (
              <div className="w-11 h-11 rounded-full bg-orange-50 dark:bg-orange-950/40 border border-orange-200 dark:border-orange-900/50 text-orange-600 dark:text-[#f97316] flex items-center justify-center">
                <UserIcon className="w-5 h-5" />
              </div>
            )}
            <div className="min-w-0 flex-1">
              <div className="text-sm font-bold text-slate-900 dark:text-[#e6e6eb] truncate">
                {perfil?.displayName || user.displayName || 'Candidato'}
              </div>
              <div className="text-xs text-slate-500 dark:text-[#9898a6] truncate">
                {user.email}
              </div>
            </div>
            {isAdmin && (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-amber-100 dark:bg-amber-950/50 text-amber-800 dark:text-[#facc15] text-[11px] font-bold">
                <Crown className="w-3 h-3" /> Admin
              </span>
            )}
          </div>

          {/* Status da assinatura */}
          <div className="rounded-xl bg-slate-50 dark:bg-[#0b0b0f] border border-slate-200 dark:border-[#1b1b22] p-4 space-y-2.5 text-xs">
            <div className="flex items-center justify-between">
              <span className="text-slate-500 dark:text-[#9898a6] inline-flex items-center gap-1.5">
                <Shield className="w-3.5 h-3.5" /> Plano atual
              </span>
              <span className="font-bold text-slate-900 dark:text-[#e6e6eb]">
                {isAdmin
                  ? 'Acesso Administrador'
                  : obterRotuloPlano(assinatura?.planId, assinatura)}
              </span>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-slate-500 dark:text-[#9898a6]">Status</span>
              <span
                className={`font-bold ${
                  statusAcesso.temAcesso
                    ? 'text-emerald-700 dark:text-emerald-400'
                    : 'text-rose-700 dark:text-rose-400'
                }`}
              >
                {isAdmin
                  ? 'Liberado'
                  : obterRotuloStatusAssinatura(assinatura?.status, assinatura)}
              </span>
            </div>

            {!isAdmin && statusAcesso.isPermanente && (
              <div className="flex items-center justify-between">
                <span className="text-slate-500 dark:text-[#9898a6] inline-flex items-center gap-1.5">
                  <CalendarClock className="w-3.5 h-3.5" />
                  Validade
                </span>
                <span className="font-semibold text-emerald-700 dark:text-emerald-400">
                  Sem vencimento · Sem cobrança
                </span>
              </div>
            )}

            {!isAdmin && !statusAcesso.isPermanente && statusAcesso.expiraEmIso && (
              <div className="flex items-center justify-between">
                <span className="text-slate-500 dark:text-[#9898a6] inline-flex items-center gap-1.5">
                  <CalendarClock className="w-3.5 h-3.5" />
                  {statusAcesso.estado === 'trialing'
                    ? 'Teste até'
                    : statusAcesso.temAcesso
                    ? 'Válido até'
                    : 'Venceu em'}
                </span>
                <span className="font-mono tabular-nums font-semibold text-slate-900 dark:text-[#facc15]">
                  {new Date(statusAcesso.expiraEmIso).toLocaleDateString('pt-BR')}
                  {statusAcesso.temAcesso && ` (${statusAcesso.diasRestantesAcesso}d)`}
                </span>
              </div>
            )}

            {!isAdmin && !statusAcesso.isPermanente && temAssinaturaCartao && statusAcesso.estado === 'active' && (
              <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                {renovacaoCancelada
                  ? 'Renovação cancelada: não haverá nova cobrança e o acesso vale até a data acima.'
                  : 'O cartão é cobrado de novo nessa data. Para cancelar, abra “Gerenciar assinatura e faturas”.'}
              </p>
            )}
            {!isAdmin && statusAcesso.estado === 'past_due' && (
              <p className="text-xs leading-relaxed font-medium text-amber-800 dark:text-[#facc15]">
                O cartão foi recusado na renovação. Atualize o pagamento em “Gerenciar assinatura e faturas”.
              </p>
            )}

            <div className="flex items-center justify-between pt-2 border-t border-slate-200 dark:border-[#1b1b22]">
              <span className="text-slate-500 dark:text-[#9898a6] inline-flex items-center gap-1.5">
                <Shield className="w-3.5 h-3.5" /> Segurança
              </span>
              <span className="font-medium text-slate-700 dark:text-[#cfcfd8]">
                {provedorPrincipal === 'google.com' ? 'Google OAuth' : 'E-mail e senha'} ·{' '}
                {user.emailVerified ? 'Verificado' : 'Ativo'}
              </span>
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-slate-200 dark:border-[#1b1b22]">
              <span className="text-slate-500 dark:text-[#9898a6] inline-flex items-center gap-1.5">
                <Cloud className="w-3.5 h-3.5" /> Sincronização
              </span>
              <span className="font-medium text-slate-700 dark:text-[#cfcfd8] tabular-nums">
                {statusSync === 'syncing'
                  ? 'Salvando...'
                  : statusSync === 'synced' && ultimaSyncIso
                  ? `Salvo às ${new Date(ultimaSyncIso).toLocaleTimeString('pt-BR', {
                      hour: '2-digit',
                      minute: '2-digit',
                    })}`
                  : statusSync === 'error'
                  ? 'Pendente'
                  : 'Neste aparelho'}
              </span>
            </div>
            <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
              Sua conta leva para outro aparelho as respostas, o caderno de erros, as revisões, os flashcards e o
              resumo do progresso (até 600 tópicos e 300 favoritas). Discursivas, anotações de aula e de lei,
              cronograma, edital marcado, recortes e TAF ficam neste aparelho: para levá-los, baixe o backup no painel.
              Dados antigos sem conta não são associados automaticamente.
            </p>
            {erroPersistencia && <p role="alert">{erroPersistencia}</p>}
            <button type="button" className="min-h-11 underline underline-offset-4"
              onClick={() => setAvisoSeguranca(recuperarBackupAnterior()
                ? 'Progresso anterior recuperado.'
                : 'Nenhuma cópia restaurada. É preciso ter importado um backup neste navegador.')}>
              Desfazer a última restauração
            </button>
          </div>

          {/* Ações */}
          <div className="space-y-2">
            {erroPortal && (
              <div
                role="alert"
                className="rounded-xl border border-amber-200 dark:border-amber-900/60 bg-amber-50 dark:bg-amber-950/30 px-3 py-2 text-xs text-amber-900 dark:text-[#fde68a] flex items-start gap-2"
              >
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-amber-600 dark:text-[#facc15]" />
                <span>{erroPortal}</span>
              </div>
            )}

            {!isAdmin && !statusAcesso.isPermanente && temAssinaturaCartao && statusAcesso.estado === 'active' && !renovacaoCancelada && (
              <button
                type="button"
                disabled={abrindoPortal !== false}
                onClick={() => handleAbrirPortal('trocar_plano')}
                className="w-full min-h-11 py-2.5 px-4 rounded-xl bg-orange-600 hover:bg-orange-500 text-white text-xs font-bold inline-flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
              >
                <ArrowLeftRight className="w-4 h-4" />
                <span>{abrindoPortal === 'trocar_plano' ? 'Abrindo troca de plano...' : 'Trocar de plano'}</span>
              </button>
            )}

            {!isAdmin && !statusAcesso.isPermanente && !temAssinaturaCartao && aoAbrirPlanos && (
              <button
                type="button"
                onClick={() => {
                  aoFechar();
                  aoAbrirPlanos();
                }}
                className="w-full min-h-11 py-2.5 px-4 rounded-xl bg-orange-600 hover:bg-orange-500 text-white text-xs font-bold inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <ArrowLeftRight className="w-4 h-4" />
                <span>
                  {assinatura?.status === 'active' ? 'Renovar ou trocar de plano' : 'Assinar um plano'}
                </span>
              </button>
            )}

            {!isAdmin &&
              !statusAcesso.isPermanente &&
              Boolean(assinatura?.gatewayCustomerId) && (
              <button
                type="button"
                disabled={abrindoPortal !== false}
                onClick={() => handleAbrirPortal('gerenciar')}
                className="w-full min-h-11 py-2.5 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-[#1a1a24] dark:hover:bg-[#242430] text-white text-xs font-bold inline-flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
              >
                <CreditCard className="w-4 h-4" />
                <span>
                  {abrindoPortal === 'gerenciar'
                    ? 'Abrindo...'
                    : renovacaoCancelada
                    ? 'Reativar renovação ou ver faturas'
                    : 'Gerenciar assinatura e faturas'}
                </span>
              </button>
            )}

            {!isAdmin && reembolso.pedidoEm && (
              <div className="rounded-xl border border-slate-200 dark:border-[#23232c] px-3 py-2.5 text-xs text-slate-700 dark:text-[#cfcfd8] space-y-1.5">
                <p className="leading-relaxed">
                  Reembolso pedido em {reembolso.pedidoEm.toLocaleDateString('pt-BR')}, em análise. Se aprovado, o valor volta pelo
                  mesmo meio de pagamento e o acesso termina.
                </p>
                <button
                  type="button"
                  disabled={enviandoReembolso}
                  onClick={() => void enviarPedidoReembolso({ cancelar: true })}
                  className="min-h-11 font-semibold underline underline-offset-4 cursor-pointer disabled:opacity-60"
                >
                  Retirar o pedido
                </button>
              </div>
            )}

            {!isAdmin && reembolso.podePedir && !reembolso.pedidoEm && !formReembolso && (
              <button
                type="button"
                onClick={() => setFormReembolso(true)}
                className="w-full min-h-11 px-4 text-xs font-semibold text-slate-600 dark:text-[#b4b4c2] underline underline-offset-4 cursor-pointer"
              >
                Pedir reembolso
              </button>
            )}

            {!isAdmin && formReembolso && !reembolso.pedidoEm && (
              <form
                className="rounded-xl border border-slate-200 dark:border-[#23232c] p-3 space-y-2.5 text-xs text-slate-700 dark:text-[#cfcfd8]"
                onSubmit={(e) => {
                  e.preventDefault();
                  void enviarPedidoReembolso({ motivo: motivoReembolso });
                }}
              >
                <p className="leading-relaxed">
                  {reembolso.dentroDoPrazo && reembolso.prazoAte
                    ? `Você está dentro dos 7 dias para desistir da compra (até ${reembolso.prazoAte.toLocaleDateString('pt-BR')}) e tem direito ao valor total.`
                    : 'O prazo de 7 dias para desistir da compra já passou. O pedido será analisado, sem garantia de devolução.'}
                </p>
                <label className="block space-y-2">
                  <span className="block font-semibold">Motivo</span>
                  <textarea
                    value={motivoReembolso}
                    onChange={(e) => setMotivoReembolso(e.target.value)}
                    minLength={3}
                    maxLength={300}
                    required
                    rows={2}
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-[#23232c] bg-white dark:bg-[#0b0b0f] text-slate-900 dark:text-[#e6e6eb] resize-none"
                  />
                </label>
                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setFormReembolso(false)}
                    className="min-h-11 px-3 font-medium underline underline-offset-4 cursor-pointer"
                  >
                    Voltar
                  </button>
                  <button
                    type="submit"
                    disabled={enviandoReembolso}
                    className="min-h-11 px-4 rounded-lg bg-slate-900 dark:bg-[#1a1a24] text-white font-bold cursor-pointer disabled:opacity-60"
                  >
                    {enviandoReembolso ? 'Enviando...' : 'Enviar pedido'}
                  </button>
                </div>
              </form>
            )}

            {isAdmin && aoAbrirAdmin && (
              <button
                type="button"
                onClick={() => {
                  aoFechar();
                  aoAbrirAdmin();
                }}
                className="w-full py-2.5 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-orange-600 dark:hover:bg-orange-500 text-white text-xs font-bold inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <Users className="w-4 h-4" />
                <span>Voltar ao Painel Admin</span>
              </button>
            )}

            {avisoSeguranca && (
              <div
                role="status"
                className="rounded-xl border border-emerald-200 dark:border-emerald-900/60 bg-emerald-50 dark:bg-emerald-950/30 px-3 py-2 text-xs text-emerald-800 dark:text-emerald-300 flex items-start gap-2"
              >
                <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-emerald-600 dark:text-emerald-400" />
                <span>{avisoSeguranca}</span>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {ehContaSenha && user.email && (
                <button
                  type="button"
                  disabled={enviandoReset}
                  onClick={handleEnviarResetSenha}
                  className="py-2 px-3 rounded-xl border border-slate-200 dark:border-[#23232c] bg-white dark:bg-[#0b0b0f] hover:bg-slate-50 dark:hover:bg-[#171720] text-slate-700 dark:text-[#cfcfd8] text-xs font-semibold inline-flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-60 btn-tactile"
                >
                  <KeyRound className="w-3.5 h-3.5 text-orange-500" />
                  <span>{enviandoReset ? 'Enviando...' : 'Redefinir senha'}</span>
                </button>
              )}
              <button
                type="button"
                onClick={handleExportarDadosLgpd}
                className={`py-2 px-3 rounded-xl border border-slate-200 dark:border-[#23232c] bg-white dark:bg-[#0b0b0f] hover:bg-slate-50 dark:hover:bg-[#171720] text-slate-700 dark:text-[#cfcfd8] text-xs font-semibold inline-flex items-center justify-center gap-1.5 cursor-pointer btn-tactile ${
                  !ehContaSenha ? 'sm:col-span-2' : ''
                }`}
              >
                <Download className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                <span>Exportar dados (LGPD)</span>
              </button>
            </div>

            <button
              type="button"
              disabled={saindo}
              onClick={async () => {
                setSaindo(true);
                await sair().finally(() => setSaindo(false));
                aoFechar();
              }}
              className="w-full py-2.5 px-4 rounded-xl border border-rose-200 dark:border-rose-900/50 bg-white dark:bg-[#0b0b0f] hover:bg-rose-50 dark:hover:bg-rose-950/30 text-rose-700 dark:text-rose-300 text-xs font-bold inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              <span>{saindo ? 'Salvando e saindo…' : 'Sair da conta'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
