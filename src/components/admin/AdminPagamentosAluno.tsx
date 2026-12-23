import React, { useCallback, useEffect, useState } from 'react';
import { ExternalLink, RefreshCw, Undo2 } from 'lucide-react';
import { formatarBRL } from '../../config/planos';
import type { PagamentoAluno, SituacaoRecorrencia } from '../../utils/stripeApi';
import { formatarDataCurta } from '../../utils/adminAnalytics';
import { DIAS_ARREPENDIMENTO } from '../../utils/subscription';

interface RespostaPagamentos {
  pagamentos: PagamentoAluno[];
  recorrencia: SituacaoRecorrencia | null;
}

interface AdminPagamentosAlunoProps {
  uid: string;
  /** Muda depois de cada ação para reler a Stripe. */
  versao: number;
  processando: boolean;
  obterIdToken: () => Promise<string | null>;
  onSolicitarReembolso: (pagamento: PagamentoAluno, valorCentavos: number, motivo: string) => void;
}

const ROTULO_SITUACAO: Record<PagamentoAluno['situacao'], string> = {
  pago: 'Pago',
  pendente: 'Aguardando',
  recusado: 'Recusado',
  reembolsado: 'Reembolsado',
  reembolso_parcial: 'Reembolso parcial',
  contestado: 'Contestado',
};

const COR_SITUACAO: Record<PagamentoAluno['situacao'], string> = {
  pago: 'text-emerald-700 dark:text-emerald-400',
  pendente: 'text-amber-700 dark:text-amber-400',
  recusado: 'text-rose-700 dark:text-rose-400',
  reembolsado: 'text-slate-600 dark:text-[#b4b4c0]',
  reembolso_parcial: 'text-amber-700 dark:text-amber-400',
  contestado: 'text-rose-700 dark:text-rose-400',
};

const ROTULO_RECORRENCIA: Record<string, string> = {
  active: 'Ativa',
  trialing: 'Em teste',
  past_due: 'Pagamento pendente',
  unpaid: 'Não paga',
  canceled: 'Encerrada',
  incomplete: 'Primeira cobrança pendente',
  incomplete_expired: 'Primeira cobrança não concluída',
  paused: 'Pausada',
};

function lerCentavos(texto: string): number | null {
  const limpo = texto.trim().replace(/^R\$\s*/, '');
  if (!/^\d{1,6}([.,]\d{1,2})?$/.test(limpo)) return null;
  return Math.round(Number(limpo.replace(',', '.')) * 100);
}

export const AdminPagamentosAluno: React.FC<AdminPagamentosAlunoProps> = ({
  uid,
  versao,
  processando,
  obterIdToken,
  onSolicitarReembolso,
}) => {
  const [dados, setDados] = useState<RespostaPagamentos | null>(null);
  const [erro, setErro] = useState<string | null>(null);
  const [carregando, setCarregando] = useState(false);
  const [aberto, setAberto] = useState<string | null>(null);
  const [valor, setValor] = useState('');
  const [motivo, setMotivo] = useState('');
  const [erroForm, setErroForm] = useState<string | null>(null);

  const carregar = useCallback(
    async (vigente: () => boolean = () => true) => {
      setCarregando(true);
      setErro(null);
      try {
        const token = await obterIdToken();
        const resp = await fetch(`/api/admin/payments?uid=${encodeURIComponent(uid)}`, {
          headers: token ? { Authorization: `Bearer ${token}` } : undefined,
        });
        const json = (await resp.json()) as Partial<RespostaPagamentos> & { error?: string };
        if (!vigente()) return;
        if (!resp.ok || !Array.isArray(json.pagamentos)) {
          setErro(json.error || 'Não foi possível consultar os pagamentos.');
          return;
        }
        setDados({ pagamentos: json.pagamentos, recorrencia: json.recorrencia ?? null });
      } catch {
        if (vigente()) setErro('Sem conexão com o servidor para consultar os pagamentos.');
      } finally {
        if (vigente()) setCarregando(false);
      }
    },
    [uid, obterIdToken]
  );

  useEffect(() => {
    let atual = true;
    setDados(null);
    setAberto(null);
    void carregar(() => atual);
    return () => {
      atual = false;
    };
  }, [carregar, versao]);

  const abrirFormulario = (p: PagamentoAluno) => {
    const restante = p.valorCentavos - p.reembolsadoCentavos;
    setAberto(p.id);
    setValor((restante / 100).toFixed(2).replace('.', ','));
    setMotivo('');
    setErroForm(null);
  };

  const continuar = (p: PagamentoAluno) => {
    const restante = p.valorCentavos - p.reembolsadoCentavos;
    const centavos = lerCentavos(valor);
    if (centavos === null || centavos < 1 || centavos > restante) {
      setErroForm(`Informe um valor entre R$ 0,01 e ${formatarBRL(restante / 100)}.`);
      return;
    }
    if (motivo.trim().length < 3) {
      setErroForm('Escreva o motivo do reembolso.');
      return;
    }
    setErroForm(null);
    onSolicitarReembolso(p, centavos, motivo.trim());
  };

  const limitePrazo = Date.now() - DIAS_ARREPENDIMENTO * 24 * 60 * 60 * 1000;
  const noPrazo = (dados?.pagamentos ?? []).filter(
    (p) => (p.situacao === 'pago' || p.situacao === 'reembolso_parcial') && p.criadoEm && Date.parse(p.criadoEm) >= limitePrazo
  );
  const totalNoPrazo = noPrazo.reduce((soma, p) => soma + p.valorCentavos - p.reembolsadoCentavos, 0);

  return (
    <section className="space-y-2.5 border-t border-slate-100 dark:border-[#1b1b22] pt-4" aria-busy={carregando}>
      <div className="flex items-center justify-between gap-2">
        <h3 className="text-[11px] font-semibold uppercase tracking-wide text-slate-500 dark:text-[#848494]">
          Pagamentos na Stripe
        </h3>
        <button
          type="button"
          onClick={() => void carregar()}
          disabled={carregando}
          aria-label="Atualizar pagamentos"
          className="p-1.5 rounded-md text-slate-500 dark:text-[#9898a6] hover:bg-slate-100 dark:hover:bg-[#1a1a22] cursor-pointer disabled:opacity-50"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${carregando ? 'animate-spin' : ''}`} />
        </button>
      </div>

      {erro && (
        <p role="alert" className="text-xs text-rose-700 dark:text-rose-300">
          {erro}
        </p>
      )}
      {!erro && !dados && <p className="text-xs text-slate-500 dark:text-[#9898a6]">Consultando a Stripe...</p>}

      {dados?.recorrencia && (
        <p className="text-xs text-slate-700 dark:text-[#cfcfd8]">
          Cartão recorrente: <strong>{ROTULO_RECORRENCIA[dados.recorrencia.status] || dados.recorrencia.status}</strong>
          {dados.recorrencia.renovaEm && dados.recorrencia.status !== 'canceled' && (
            <>
              {' '}
              · {dados.recorrencia.cancelaNoFim ? 'termina' : 'próxima cobrança'} em{' '}
              <span className="font-mono tabular-nums">{formatarDataCurta(new Date(dados.recorrencia.renovaEm))}</span>
            </>
          )}
        </p>
      )}

      {dados && dados.pagamentos.length === 0 && (
        <p className="text-xs text-slate-500 dark:text-[#9898a6]">Nenhum pagamento encontrado para este aluno.</p>
      )}

      {totalNoPrazo > 0 && (
        <p className="text-xs text-slate-700 dark:text-[#cfcfd8]">
          Pago nos últimos {DIAS_ARREPENDIMENTO} dias e ainda não devolvido:{' '}
          <strong className="font-mono tabular-nums">{formatarBRL(totalNoPrazo / 100)}</strong>
          {noPrazo.length > 1 && ` em ${noPrazo.length} pagamentos. Na desistência dentro do prazo, devolva cada um.`}
        </p>
      )}

      {dados && dados.pagamentos.length > 0 && (
        <ul className="divide-y divide-slate-100 dark:divide-[#1b1b22] rounded-lg border border-slate-200 dark:border-[#1b1b22]">
          {dados.pagamentos.map((p) => {
            const reembolsavel = p.situacao === 'pago' || p.situacao === 'reembolso_parcial';
            const formAberto = aberto === p.id;
            return (
              <li key={p.id} className="p-3 space-y-2">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div className="font-mono tabular-nums font-semibold text-sm text-slate-900 dark:text-[#e6e6eb]">
                      {formatarBRL(p.valorCentavos / 100)}
                    </div>
                    <div className="text-[11px] text-slate-500 dark:text-[#9898a6]">
                      {p.criadoEm ? formatarDataCurta(new Date(p.criadoEm)) : 'Sem data'} ·{' '}
                      {p.metodo === 'pix' ? 'Pix' : p.metodo === 'cartao' ? `Cartão final ${p.finalCartao || '----'}` : 'Outro meio'}
                    </div>
                    {p.reembolsadoCentavos > 0 && p.situacao !== 'reembolsado' && (
                      <div className="text-[11px] text-amber-700 dark:text-amber-400">
                        Devolvido: {formatarBRL(p.reembolsadoCentavos / 100)}
                      </div>
                    )}
                    {p.motivoRecusa && (
                      <div className="text-[11px] text-rose-700 dark:text-rose-300">{p.motivoRecusa}</div>
                    )}
                  </div>
                  <div className="flex flex-col items-end gap-1.5 shrink-0">
                    <span className={`text-[11px] font-semibold ${COR_SITUACAO[p.situacao]}`}>
                      {ROTULO_SITUACAO[p.situacao]}
                    </span>
                    <div className="flex items-center gap-1.5">
                      {p.reciboUrl && (
                        <a
                          href={p.reciboUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-2 py-1 rounded-md text-[11px] font-medium text-slate-600 dark:text-[#b4b4c0] hover:underline inline-flex items-center gap-1"
                        >
                          Recibo <ExternalLink className="w-3 h-3" aria-hidden="true" />
                        </a>
                      )}
                      {reembolsavel && !formAberto && (
                        <button
                          type="button"
                          disabled={processando}
                          onClick={() => abrirFormulario(p)}
                          className="px-2 py-1 rounded-md border border-slate-300 dark:border-[#2a2a35] bg-white dark:bg-[#101016] hover:bg-slate-100 dark:hover:bg-[#1a1a22] text-[11px] font-semibold text-slate-700 dark:text-[#cfcfd8] inline-flex items-center gap-1 cursor-pointer disabled:opacity-50"
                        >
                          <Undo2 className="w-3 h-3" aria-hidden="true" /> Reembolsar
                        </button>
                      )}
                    </div>
                  </div>
                </div>

                {formAberto && (
                  <div className="rounded-lg bg-slate-50 dark:bg-[#101016] border border-slate-200 dark:border-[#23232c] p-3 space-y-2.5">
                    <div className="grid grid-cols-[7rem_1fr] gap-2">
                      <label className="space-y-1">
                        <span className="block text-[11px] text-slate-600 dark:text-[#9898a6]">Valor (R$)</span>
                        <input
                          value={valor}
                          onChange={(e) => setValor(e.target.value)}
                          inputMode="decimal"
                          className="w-full h-9 px-2 rounded-lg border border-slate-300 dark:border-[#23232c] bg-white dark:bg-[#0b0b0f] text-xs font-mono tabular-nums text-slate-900 dark:text-[#e6e6eb]"
                        />
                      </label>
                      <label className="space-y-1">
                        <span className="block text-[11px] text-slate-600 dark:text-[#9898a6]">Motivo</span>
                        <input
                          value={motivo}
                          onChange={(e) => setMotivo(e.target.value)}
                          maxLength={200}
                          placeholder="Ex.: desistência em 7 dias"
                          className="w-full h-9 px-2 rounded-lg border border-slate-300 dark:border-[#23232c] bg-white dark:bg-[#0b0b0f] text-xs text-slate-900 dark:text-[#e6e6eb]"
                        />
                      </label>
                    </div>
                    <p className="text-[11px] leading-relaxed text-slate-600 dark:text-[#9898a6]">
                      {p.metodo === 'pix'
                        ? 'O valor total devolve o Pix e retira os dias desta compra. Valor menor devolve só uma parte e mantém o acesso.'
                        : 'O valor total devolve a cobrança, cancela a renovação e encerra o acesso. Valor menor devolve só uma parte e mantém o acesso.'}
                    </p>
                    {erroForm && (
                      <p role="alert" className="text-[11px] text-rose-700 dark:text-rose-300">
                        {erroForm}
                      </p>
                    )}
                    <div className="flex justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => setAberto(null)}
                        className="px-3 py-1.5 rounded-lg text-xs font-medium text-slate-600 dark:text-[#b4b4c0] hover:underline cursor-pointer"
                      >
                        Desistir
                      </button>
                      <button
                        type="button"
                        disabled={processando}
                        onClick={() => continuar(p)}
                        className="px-3 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-500 text-white text-xs font-semibold cursor-pointer disabled:opacity-50"
                      >
                        Revisar reembolso
                      </button>
                    </div>
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
};
