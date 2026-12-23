import React from 'react';
import { CheckCircle2, AlertTriangle, RefreshCw } from 'lucide-react';
import { PLANOS_ASSINATURA, formatarBRL } from '../../config/planos';
import type { MetricasPainelAdmin } from '../../utils/adminAnalytics';
import type { ReceitaStripe } from '../../utils/stripeApi';

export interface BillingStatusAdmin {
  configured: boolean;
  webhookConfigured: boolean;
  firestoreSyncConfigured?: boolean;
}

interface AdminBillingTabProps {
  billingStatus: BillingStatusAdmin | null;
  metricas: MetricasPainelAdmin;
  receita: ReceitaStripe | null;
  carregandoBilling: boolean;
  onReverificar?: () => void;
}

export const AdminBillingTab: React.FC<AdminBillingTabProps> = ({
  billingStatus,
  metricas,
  receita,
  carregandoBilling,
  onReverificar,
}) => {
  const itensCheck = [
    {
      titulo: 'Chave secreta Stripe no servidor',
      ok: Boolean(billingStatus?.configured),
      detalhe: billingStatus?.configured
        ? 'Checkout de cartão recorrente e Pix prontos para uso.'
        : 'Defina STRIPE_SECRET_KEY nas variáveis do servidor.',
    },
    {
      titulo: 'Webhook de eventos Stripe',
      ok: Boolean(billingStatus?.webhookConfigured),
      detalhe: billingStatus?.webhookConfigured
        ? 'Assinatura de webhook configurada para validar confirmações.'
        : 'Defina STRIPE_WEBHOOK_SECRET para confirmar pagamentos automaticamente.',
    },
    {
      titulo: 'Sincronização automática com Firestore',
      ok: Boolean(billingStatus?.firestoreSyncConfigured),
      detalhe: billingStatus?.firestoreSyncConfigured
        ? 'Liberação de planos sincronizada após confirmação da Stripe.'
        : 'Verifique as credenciais de sincronização no servidor.',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Estado da integração */}
      <section className="rounded-xl border border-slate-200 dark:border-[#1b1b22] bg-white dark:bg-[#0b0b0f] overflow-hidden">
        <div className="px-4 py-3 border-b border-slate-100 dark:border-[#1b1b22] flex items-center justify-between gap-3">
          <div>
            <h3 className="text-sm font-semibold text-slate-900 dark:text-[#e6e6eb]">
              Integração Stripe
            </h3>
            <p className="text-[11px] text-slate-500 dark:text-[#848494]">
              Apenas indicadores de configuração são exibidos aqui — nenhuma chave privada é enviada ao navegador.
            </p>
          </div>
          {onReverificar && (
            <button
              type="button"
              onClick={onReverificar}
              disabled={carregandoBilling}
              className="px-2.5 py-1.5 rounded-lg border border-slate-300 dark:border-[#23232c] bg-white dark:bg-[#101016] hover:bg-slate-50 dark:hover:bg-[#1a1a22] text-[11px] font-medium text-slate-700 dark:text-[#cfcfd8] inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-50"
            >
              <RefreshCw className={`w-3 h-3 ${carregandoBilling ? 'animate-spin' : ''}`} />
              <span>{carregandoBilling ? 'Verificando...' : 'Reverificar status'}</span>
            </button>
          )}
        </div>

        <div className="divide-y divide-slate-100 dark:divide-[#1b1b22]">
          {itensCheck.map((item) => (
            <div key={item.titulo} className="px-4 py-3.5 flex items-start justify-between gap-4">
              <div className="flex items-start gap-2.5">
                {item.ok ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                ) : (
                  <AlertTriangle className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                )}
                <div>
                  <div className="text-xs font-semibold text-slate-900 dark:text-[#e6e6eb]">
                    {item.titulo}
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-[#9898a6] mt-0.5">
                    {item.detalhe}
                  </div>
                </div>
              </div>
              <span
                className={`text-[11px] font-medium whitespace-nowrap shrink-0 ${
                  item.ok
                    ? 'text-emerald-700 dark:text-emerald-400'
                    : 'text-amber-700 dark:text-amber-400'
                }`}
              >
                {billingStatus ? (item.ok ? 'Configurado' : 'Pendente') : 'Indisponível'}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Receita confirmada */}
      <section className="rounded-xl border border-slate-200 dark:border-[#1b1b22] bg-white dark:bg-[#0b0b0f] overflow-hidden">
        <div className="px-4 py-3 border-b border-slate-100 dark:border-[#1b1b22]">
          <h3 className="text-sm font-semibold text-slate-900 dark:text-[#e6e6eb]">Receita confirmada na Stripe</h3>
          <p className="text-[11px] text-slate-500 dark:text-[#848494]">
            Valores brutos dos últimos 6 meses, antes das tarifas da Stripe.
            {receita && !receita.completa && ' Há mais de 1.000 pagamentos no período: o total abaixo é parcial.'}
          </p>
        </div>
        {!receita ? (
          <p className="px-4 py-6 text-xs text-slate-500 dark:text-[#9898a6]">
            Não foi possível ler a receita na Stripe agora. Use “Reverificar status” para tentar de novo.
          </p>
        ) : (
          <div className="overflow-x-auto" role="region" aria-label="Receita por mês" tabIndex={0}>
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-slate-100 dark:border-[#1b1b22] text-[11px] font-medium text-slate-500 dark:text-[#848494]">
                  <th className="py-2.5 px-4">Mês</th>
                  <th className="py-2.5 px-3 text-right">Pagamentos</th>
                  <th className="py-2.5 px-3 text-right">Recebido</th>
                  <th className="py-2.5 px-3 text-right">Devolvido</th>
                  <th className="py-2.5 px-4 text-right">Saldo</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-[#1b1b22] font-mono tabular-nums">
                {[...receita.meses].reverse().map((m) => (
                  <tr key={m.mes}>
                    <td className="py-2.5 px-4 text-slate-900 dark:text-[#e6e6eb]">
                      {m.mes.slice(5)}/{m.mes.slice(0, 4)}
                    </td>
                    <td className="py-2.5 px-3 text-right text-slate-600 dark:text-[#b4b4c0]">{m.pagamentos}</td>
                    <td className="py-2.5 px-3 text-right text-slate-700 dark:text-[#cfcfd8]">
                      {formatarBRL(m.recebidoCentavos / 100)}
                    </td>
                    <td className="py-2.5 px-3 text-right text-slate-700 dark:text-[#cfcfd8]">
                      {formatarBRL(m.devolvidoCentavos / 100)}
                    </td>
                    <td className="py-2.5 px-4 text-right font-semibold text-emerald-700 dark:text-emerald-400">
                      {formatarBRL((m.recebidoCentavos - m.devolvidoCentavos) / 100)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* Catálogo de planos e contribuição */}
      <section className="rounded-xl border border-slate-200 dark:border-[#1b1b22] bg-white dark:bg-[#0b0b0f] overflow-hidden">
        <div className="px-4 py-3 border-b border-slate-100 dark:border-[#1b1b22] flex items-center justify-between">
          <h3 className="text-sm font-semibold text-slate-900 dark:text-[#e6e6eb]">
            Catálogo de planos e receita estimada
          </h3>
          <span className="font-mono tabular-nums text-xs font-semibold text-slate-900 dark:text-[#e6e6eb]">
            MRR {formatarBRL(metricas.mrrEstimadoReais)}
          </span>
        </div>

        <div className="overflow-x-auto" role="region" aria-label="Planos e preços" tabIndex={0}>
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-slate-100 dark:border-[#1b1b22] text-[11px] font-medium text-slate-500 dark:text-[#848494]">
                <th className="py-2.5 px-4">Plano</th>
                <th className="py-2.5 px-3 text-right">Duração</th>
                <th className="py-2.5 px-3 text-right">Preço ciclo</th>
                <th className="py-2.5 px-3 text-right">Equiv. mensal</th>
                <th className="py-2.5 px-3 text-right">Assinantes</th>
                <th className="py-2.5 px-4 text-right">MRR est.</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-[#1b1b22]">
              {PLANOS_ASSINATURA.map((plano) => {
                const stat = metricas.distribuicaoPlanos.find((p) => p.chave === plano.id);
                return (
                  <tr key={plano.id}>
                    <td className="py-2.5 px-4 font-semibold text-slate-900 dark:text-[#e6e6eb]">
                      {plano.nome}
                    </td>
                    <td className="py-2.5 px-3 text-right font-mono tabular-nums text-slate-600 dark:text-[#b4b4c0]">
                      {plano.duracaoDias}d
                    </td>
                    <td className="py-2.5 px-3 text-right font-mono tabular-nums text-slate-700 dark:text-[#cfcfd8]">
                      {formatarBRL(plano.precoTotalReais)}
                    </td>
                    <td className="py-2.5 px-3 text-right font-mono tabular-nums text-slate-700 dark:text-[#cfcfd8]">
                      {formatarBRL(plano.precoMensalEquivalente)}
                    </td>
                    <td className="py-2.5 px-3 text-right font-mono tabular-nums text-slate-900 dark:text-[#e6e6eb]">
                      {stat?.quantidade ?? 0}
                    </td>
                    <td className="py-2.5 px-4 text-right font-mono tabular-nums font-semibold text-emerald-700 dark:text-emerald-400">
                      {formatarBRL(stat?.mrrReais ?? 0)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};
