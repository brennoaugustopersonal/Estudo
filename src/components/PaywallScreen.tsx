import React, { useState, useEffect } from 'react';
import {
  Lock,
  Check,
  QrCode,
  CreditCard,
  ShieldCheck,
  LogOut,
  AlertCircle,
  ExternalLink,
  RefreshCw,
  CheckCircle2,
  Download,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { PLANOS_ASSINATURA, formatarBRL, type PlanoAssinaturaId } from '../config/planos';
import { obterRotuloStatusAssinatura } from '../utils/subscription';
import { baixarDadosLgpdUsuario } from '../utils/lgpdExport';

interface CheckoutResposta {
  mode?: 'configured' | 'unconfigured';
  provider?: string;
  sessionId?: string;
  paymentUrl?: string;
  error?: string;
}

export const PaywallScreen: React.FC = () => {
  const { user, assinatura, statusAcesso, sair, obterIdToken } = useAuth();
  const [planoSelecionado, setPlanoSelecionado] = useState<PlanoAssinaturaId>('anual');
  const [metodo, setMetodo] = useState<'PIX' | 'CREDIT_CARD'>('PIX');
  const [carregando, setCarregando] = useState(false);
  const [respostaCheckout, setRespostaCheckout] = useState<CheckoutResposta | null>(null);
  const [mensagemRetorno, setMensagemRetorno] = useState<{
    tipo: 'sucesso' | 'info' | 'erro';
    texto: string;
  } | null>(null);

  // Detecta retorno do Stripe Checkout na URL (?checkout=sucesso&session_id=... ou ?checkout=cancelado)
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const checkout = params.get('checkout');
    const sessionId = params.get('session_id');
    if (!checkout) return;
    const limparRetorno = () => {
      const url = new URL(window.location.href);
      if (url.searchParams.get('session_id') !== sessionId) return;
      url.searchParams.delete('checkout');
      url.searchParams.delete('session_id');
      window.history.replaceState(window.history.state, '', url);
    };

    if (checkout === 'cancelado') {
      limparRetorno();
      setMensagemRetorno({
        tipo: 'info',
        texto: 'Pagamento cancelado. Você pode escolher seu plano novamente quando quiser.',
      });
      return;
    }

    if (checkout === 'sucesso' && sessionId) {
      let cancelado = false;
      (async () => {
        try {
          const token = await obterIdToken();
          const resp = await fetch(
            `/api/billing/session-status?session_id=${encodeURIComponent(sessionId)}`,
            {
              headers: token ? { Authorization: `Bearer ${token}` } : undefined,
            }
          );
          const data = (await resp.json()) as { paymentStatus?: string; status?: string };
          if (cancelado) return;
          if (!resp.ok) {
            setMensagemRetorno({ tipo: 'info', texto: 'Não foi possível consultar a compra. Confira sua conta e o comprovante antes de tentar outro pagamento.' });
          } else if (data.paymentStatus === 'paid' || data.paymentStatus === 'no_payment_required') {
            limparRetorno();
            setMensagemRetorno({
              tipo: 'sucesso',
              texto:
                'Pagamento confirmado pela Stripe! Caso o acesso ainda não tenha liberado automaticamente, aguarde alguns segundos ou fale com o administrador.',
            });
          } else if (data.status === 'expired') {
            limparRetorno();
            setMensagemRetorno({ tipo: 'info', texto: 'Sessão expirada. Inicie um novo pagamento.' });
          } else {
            setMensagemRetorno({
              tipo: 'info',
              texto:
                'Seu checkout Pix/cartão está aguardando confirmação da Stripe. Assim que o pagamento compensar, seu acesso será liberado.',
            });
          }
        } catch {
          if (!cancelado) {
            setMensagemRetorno({
              tipo: 'info',
              texto: 'Recebemos seu retorno da Stripe. Aguardando confirmação do pagamento.',
            });
          }
        }
      })();
      return () => {
        cancelado = true;
      };
    }
  }, [obterIdToken]);

  // Aberta voluntariamente (trial ou plano ativo): sem tom de bloqueio.
  const acessoEmDia = statusAcesso.estado === 'trialing' || statusAcesso.estado === 'active';
  const tituloBloqueio =
    statusAcesso.estado === 'trialing'
      ? 'Escolha seu plano'
      : statusAcesso.estado === 'active'
      ? 'Renove ou troque de plano'
      : statusAcesso.estado === 'trial_expired'
      ? 'Seu teste grátis de 7 dias terminou'
      : statusAcesso.estado === 'past_due'
      ? 'Pagamento pendente'
      : statusAcesso.estado === 'canceled'
      ? 'Assinatura cancelada'
      : 'Renove sua assinatura para continuar';

  const handleGerarPagamento = async () => {
    setCarregando(true);
    setRespostaCheckout(null);
    setMensagemRetorno(null);
    try {
      const token = await obterIdToken();
      const resp = await fetch('/api/billing/checkout', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify({
          planId: planoSelecionado,
          billingType: metodo,
        }),
      });
      const data = (await resp.json()) as CheckoutResposta;
      setRespostaCheckout(data);

      // Se a Stripe gerou uma URL de checkout válida, redireciona para a página hospedada segura
      if (resp.ok && data.paymentUrl && data.paymentUrl.startsWith('https://')) {
        window.location.assign(data.paymentUrl);
      }
    } catch {
      setRespostaCheckout({
        error: 'Não foi possível conectar ao servidor de pagamentos agora. Tente novamente em instantes.',
      });
    } finally {
      setCarregando(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] dark:bg-[#050506] text-slate-900 dark:text-[#cfcfd8] flex flex-col">
      <header className="border-b border-slate-200 dark:border-[#1b1b22] bg-white dark:bg-[#0b0b0f]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <div className="text-base font-bold tracking-tight text-slate-900 dark:text-[#e6e6eb]">
            Meta<span className="text-orange-600 dark:text-[#f97316]">Concursos</span>
          </div>
          <div className="flex items-center gap-3 text-xs">
            <span className="hidden sm:inline text-slate-500 dark:text-[#9898a6] truncate max-w-[200px]">
              {user?.email}
            </span>
            <button
              type="button"
              onClick={sair}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 dark:border-[#23232c] text-slate-700 dark:text-[#cfcfd8] hover:bg-slate-100 dark:hover:bg-[#15151d] font-semibold cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Sair</span>
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-orange-50 dark:bg-orange-950/40 border border-orange-200 dark:border-orange-900/50 text-orange-600 dark:text-[#f97316] flex items-center justify-center mx-auto">
            {acessoEmDia ? <CreditCard className="w-5 h-5" /> : <Lock className="w-5 h-5" />}
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-[#e6e6eb]">
            {tituloBloqueio}
          </h1>
          <p className="text-sm text-slate-600 dark:text-[#9898a6] leading-relaxed">
            {statusAcesso.estado === 'trialing'
              ? 'Ao pagar, o plano começa na hora e substitui o teste grátis. No cartão, a assinatura renova sozinha e pode ser trocada depois em Minha Conta. Status atual: '
              : statusAcesso.estado === 'active'
              ? 'Seu acesso continua liberado. No Pix, os dias do novo plano somam ao prazo atual. Status atual: '
              : 'Seu progresso, questões resolvidas, XP e anotações estão 100% preservados. Status atual: '}
            <strong className="text-slate-900 dark:text-[#facc15]">
              {obterRotuloStatusAssinatura(assinatura?.status)}
            </strong>
            . Escolha um plano abaixo para pagar via <strong>Stripe</strong> (Pix ou cartão).
          </p>
        </div>

        {mensagemRetorno && (
          <div
            role="status"
            className={`max-w-2xl mx-auto rounded-xl border p-4 text-xs flex items-start gap-2.5 ${
              mensagemRetorno.tipo === 'sucesso'
                ? 'border-emerald-200 dark:border-emerald-900/60 bg-emerald-50 dark:bg-emerald-950/25 text-emerald-900 dark:text-emerald-200'
                : 'border-amber-200 dark:border-amber-900/60 bg-amber-50 dark:bg-amber-950/25 text-amber-900 dark:text-[#fde68a]'
            }`}
          >
            {mensagemRetorno.tipo === 'sucesso' ? (
              <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-emerald-600 dark:text-emerald-400" />
            ) : (
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-amber-600 dark:text-[#facc15]" />
            )}
            <span className="leading-relaxed">{mensagemRetorno.texto}</span>
          </div>
        )}

        {/* Seleção de Planos */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {PLANOS_ASSINATURA.map((plano) => {
            const ativo = planoSelecionado === plano.id;
            return (
              <button
                key={plano.id}
                type="button"
                onClick={() => {
                  setPlanoSelecionado(plano.id);
                  setRespostaCheckout(null);
                }}
                className={`text-left rounded-2xl p-5 border transition-all cursor-pointer flex flex-col justify-between gap-4 ${
                  ativo
                    ? 'bg-white dark:bg-[#101016] border-orange-500 ring-2 ring-orange-500/20'
                    : 'bg-white dark:bg-[#0b0b0f] border-slate-200 dark:border-[#1b1b22] hover:border-slate-300 dark:hover:border-[#2a2a35]'
                }`}
              >
                <div className="space-y-3">
                  <div className="space-y-1">
                    <div className="h-5 flex items-center">
                      {plano.selo ? (
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-amber-100 dark:bg-amber-950/50 text-amber-800 dark:text-[#facc15] border border-amber-200 dark:border-amber-800/50">
                          {plano.selo}
                        </span>
                      ) : (
                        <span className="text-[10px] font-bold uppercase tracking-wide text-slate-400 dark:text-[#7c7c8a]">
                          Plano padrão
                        </span>
                      )}
                    </div>
                    <div className="text-base font-bold text-slate-900 dark:text-[#e6e6eb]">
                      {plano.nome}
                    </div>
                    <div className="text-xs text-slate-500 dark:text-[#9898a6]">
                      {plano.duracaoDias} dias de acesso
                    </div>
                  </div>

                  <div>
                    <span className="text-2xl font-extrabold text-slate-900 dark:text-[#e6e6eb] tabular-nums">
                      {formatarBRL(plano.precoMensalEquivalente)}
                    </span>
                    <span className="text-xs text-slate-500 dark:text-[#9898a6]">/mês</span>
                    <div className="text-xs text-slate-500 dark:text-[#9898a6] tabular-nums mt-0.5">
                      Total: {formatarBRL(plano.precoTotalReais)}
                    </div>
                  </div>

                  <ul className="space-y-1.5 text-xs text-slate-600 dark:text-[#9898a6]">
                    {plano.beneficios.slice(0, 3).map((b) => (
                      <li key={b} className="flex items-start gap-1.5">
                        <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div
                  className={`text-xs font-bold ${
                    ativo
                      ? 'text-orange-600 dark:text-[#f97316]'
                      : 'text-slate-400 dark:text-[#7c7c8a]'
                  }`}
                >
                  {ativo ? '✓ Plano selecionado' : 'Selecionar plano'}
                </div>
              </button>
            );
          })}
        </div>

        {/* Método de Pagamento Stripe */}
        <div className="max-w-xl mx-auto rounded-2xl bg-white dark:bg-[#0b0b0f] border border-slate-200 dark:border-[#1b1b22] p-6 space-y-5">
          <div className="grid grid-cols-2 gap-2 p-1 rounded-xl bg-slate-100 dark:bg-[#101016] border border-slate-200 dark:border-[#1f1f27]">
            <button
              type="button"
              onClick={() => setMetodo('PIX')}
              className={`py-2 px-3 rounded-lg text-xs font-bold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer ${
                metodo === 'PIX'
                  ? 'bg-slate-900 dark:bg-orange-600 text-white'
                  : 'text-slate-600 dark:text-[#9898a6]'
              }`}
            >
              <QrCode className="w-4 h-4" />
              <span>Pix (Avulso p/ ciclo)</span>
            </button>
            <button
              type="button"
              onClick={() => setMetodo('CREDIT_CARD')}
              className={`py-2 px-3 rounded-lg text-xs font-bold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer ${
                metodo === 'CREDIT_CARD'
                  ? 'bg-slate-900 dark:bg-orange-600 text-white'
                  : 'text-slate-600 dark:text-[#9898a6]'
              }`}
            >
              <CreditCard className="w-4 h-4" />
              <span>Cartão (Recorrente)</span>
            </button>
          </div>

          {assinatura?.gatewayCustomerId && (
            <button type="button" disabled={carregando} className="min-h-11 w-full text-sm font-semibold underline"
              onClick={async () => {
                setCarregando(true);
                try {
                  const token = await obterIdToken();
                  const resposta = await fetch('/api/billing/portal', {
                    method: 'POST', headers: { Authorization: `Bearer ${token}` },
                  });
                  const dados = await resposta.json();
                  if (!resposta.ok || !dados.url?.startsWith('https://')) throw new Error();
                  window.location.assign(dados.url);
                } catch {
                  setRespostaCheckout({ error: 'Não foi possível abrir o portal de faturas agora.' });
                } finally {
                  setCarregando(false);
                }
              }}>
              Gerenciar assinatura e faturas existentes
            </button>
          )}
          <button
            type="button"
            disabled={carregando || mensagemRetorno?.tipo === 'sucesso'}
            onClick={handleGerarPagamento}
            className="w-full py-3.5 px-4 rounded-xl bg-orange-600 hover:bg-orange-500 text-white text-sm font-bold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer disabled:opacity-60"
          >
            {carregando ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin" />
                <span>Abrindo checkout seguro Stripe...</span>
              </>
            ) : (
              <span>
                {metodo === 'PIX'
                  ? 'Pagar com Pix via Stripe'
                  : 'Assinar no cartão via Stripe'}
              </span>
            )}
          </button>

          {respostaCheckout?.error && (
            <div
              role="alert"
              className="rounded-xl border border-amber-200 dark:border-amber-900/60 bg-amber-50 dark:bg-amber-950/30 p-4 text-xs text-amber-900 dark:text-[#fde68a] flex items-start gap-2.5"
            >
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-amber-600 dark:text-[#facc15]" />
              <div className="space-y-1">
                <p className="font-semibold">Configuração Stripe</p>
                <p className="leading-relaxed">{respostaCheckout.error}</p>
              </div>
            </div>
          )}

          {respostaCheckout?.paymentUrl && (
            <a
              href={respostaCheckout.paymentUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-2.5 px-4 rounded-xl border border-orange-500 text-orange-700 dark:text-[#facc15] font-bold text-xs inline-flex items-center justify-center gap-2 hover:bg-orange-50 dark:hover:bg-orange-950/30"
            >
              <span>Abrir checkout Stripe em nova aba</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          )}

          <div className="flex flex-col sm:flex-row items-center justify-between gap-2 pt-2 border-t border-slate-100 dark:border-[#1b1b22] text-[11px] text-slate-500 dark:text-[#848494]">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
              <span>Pagamento processado com criptografia pela Stripe</span>
            </span>
            {user && (
              <button
                type="button"
                onClick={() =>
                  baixarDadosLgpdUsuario({
                    user,
                    assinatura,
                    statusAcesso,
                  })
                }
                className="inline-flex items-center gap-1 text-slate-600 dark:text-[#b4b4c2] hover:text-orange-600 dark:hover:text-[#f97316] font-semibold cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Exportar meus dados (LGPD)</span>
              </button>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};
