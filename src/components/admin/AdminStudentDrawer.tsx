import React, { useEffect, useMemo, useState } from 'react';
import {
  X,
  Copy,
  Check,
  CalendarPlus,
  Infinity as InfinityIcon,
  Ban,
  CreditCard,
  Save,
} from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { MAPA_PLANOS, type PlanoAssinaturaId } from '../../config/planos';
import {
  LIMITE_MAX_NOTAS_ADMIN,
  construirSerieAtividade14Dias,
  formatarDataCurta,
  formatarTempoRelativoDias,
  sanitizarNotaAdmin,
  validarDataCustomizadaAcesso,
  validarDiasExtensao,
  type RegistroAlunoAdmin,
} from '../../utils/adminAnalytics';
import { obterRotuloPlano, obterRotuloStatusAssinatura } from '../../utils/subscription';
import type { PagamentoAluno } from '../../utils/stripeApi';
import { AdminPagamentosAluno } from './AdminPagamentosAluno';

interface AdminStudentDrawerProps {
  aluno: RegistroAlunoAdmin | null;
  podeCancelarStripe: boolean;
  processando: boolean;
  bloqueadoEscape?: boolean;
  onFechar: () => void;
  onSalvarNota: (aluno: RegistroAlunoAdmin, nota: string) => Promise<void>;
  onEstenderDias: (aluno: RegistroAlunoAdmin, dias: number) => Promise<void>;
  onConcederPlano: (aluno: RegistroAlunoAdmin, planId: PlanoAssinaturaId) => Promise<void>;
  onConcederDataCustomizada: (
    aluno: RegistroAlunoAdmin,
    planId: PlanoAssinaturaId,
    dataFim: Date
  ) => Promise<void>;
  onSolicitarPermanente: (aluno: RegistroAlunoAdmin) => void;
  onSolicitarCancelarStripe: (aluno: RegistroAlunoAdmin) => void;
  onSolicitarBloqueio: (aluno: RegistroAlunoAdmin) => void;
  versaoPagamentos: number;
  obterIdToken: () => Promise<string | null>;
  onSolicitarReembolso: (
    aluno: RegistroAlunoAdmin,
    pagamento: PagamentoAluno,
    valorCentavos: number,
    motivo: string
  ) => void;
  onEncerrarPedidoReembolso: (aluno: RegistroAlunoAdmin) => Promise<void>;
}

const ROTULO_ORIGEM: Record<string, string> = {
  stripe: 'Pagamento na Stripe',
  manual_admin: 'Liberado pelo admin',
  none: 'Teste grátis',
};

export const AdminStudentDrawer: React.FC<AdminStudentDrawerProps> = ({
  aluno,
  podeCancelarStripe,
  processando,
  bloqueadoEscape = false,
  onFechar,
  onSalvarNota,
  onEstenderDias,
  onConcederPlano,
  onConcederDataCustomizada,
  onSolicitarPermanente,
  onSolicitarCancelarStripe,
  onSolicitarBloqueio,
  versaoPagamentos,
  obterIdToken,
  onSolicitarReembolso,
  onEncerrarPedidoReembolso,
}) => {
  const [notaDraft, setNotaDraft] = useState('');
  const [diasInput, setDiasInput] = useState('15');
  const [dataCustomInput, setDataCustomInput] = useState('');
  const [planoCortesia, setPlanoCortesia] = useState<PlanoAssinaturaId>('mensal');
  const [erroLocal, setErroLocal] = useState<string | null>(null);
  const [copiadoCampo, setCopiadoCampo] = useState<'uid' | 'email' | null>(null);

  useEffect(() => {
    if (!aluno) return;
    setNotaDraft(aluno.notas || '');
    setErroLocal(null);
    const sugestao = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);
    setDataCustomInput(sugestao.toISOString().slice(0, 10));
  }, [aluno?.uid, aluno?.notas]);

  useEffect(() => {
    if (!aluno) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !bloqueadoEscape) {
        onFechar();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [aluno, bloqueadoEscape, onFechar]);

  const serie14d = useMemo(
    () => (aluno ? construirSerieAtividade14Dias(aluno.progresso) : []),
    [aluno]
  );

  if (!aluno) return null;

  const temVinculoStripe =
    aluno.assinatura?.gatewayProvider === 'stripe' ||
    Boolean(aluno.assinatura?.gatewaySubscriptionId) ||
    Boolean(aluno.assinatura?.gatewayCustomerId);

  const copiarTexto = async (valor: string, campo: 'uid' | 'email') => {
    try {
      await navigator.clipboard.writeText(valor);
      setCopiadoCampo(campo);
      window.setTimeout(() => setCopiadoCampo(null), 1600);
    } catch {
      // Sem permissão de área de transferência
    }
  };

  const handleEstenderCustom = async () => {
    const dias = validarDiasExtensao(diasInput);
    if (dias === null) {
      setErroLocal('Informe um número inteiro entre 1 e 3650 dias.');
      return;
    }
    setErroLocal(null);
    await onEstenderDias(aluno, dias);
  };

  const handleDataCustom = async () => {
    const dt = validarDataCustomizadaAcesso(dataCustomInput);
    if (!dt) {
      setErroLocal('Escolha uma data válida entre hoje e 31/12/2099.');
      return;
    }
    setErroLocal(null);
    await onConcederDataCustomizada(aluno, planoCortesia, dt);
  };

  const handleSalvarNota = async () => {
    setErroLocal(null);
    await onSalvarNota(aluno, sanitizarNotaAdmin(notaDraft));
  };

  return (
    <div
      className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-xs flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="drawer-aluno-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onFechar();
      }}
    >
      <aside className="w-full max-w-lg h-full bg-white dark:bg-[#0b0b0f] border-l border-slate-200 dark:border-[#1b1b22] shadow-2xl flex flex-col animate-modal-enter">
        {/* Topo */}
        <div className="px-5 py-4 border-b border-slate-100 dark:border-[#1b1b22] flex items-start justify-between gap-3 shrink-0">
          <div className="min-w-0">
            <h2
              id="drawer-aluno-title"
              className="text-base font-bold text-slate-900 dark:text-[#e6e6eb] truncate"
            >
              {aluno.nome}
            </h2>
            <div className="mt-0.5 flex items-center gap-2 text-xs text-slate-500 dark:text-[#9898a6]">
              <span className="truncate">{aluno.email || 'Sem e-mail'}</span>
              {aluno.email && (
                <button
                  type="button"
                  onClick={() => copiarTexto(aluno.email, 'email')}
                  aria-label="Copiar e-mail"
                  className="text-slate-400 hover:text-orange-500 cursor-pointer shrink-0"
                >
                  {copiadoCampo === 'email' ? (
                    <Check className="w-3.5 h-3.5 text-emerald-500" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                </button>
              )}
            </div>
            <div className="mt-1 flex items-center gap-2 text-[11px] font-mono text-slate-400 dark:text-[#848494]">
              <span className="truncate">UID: {aluno.uid}</span>
              <button
                type="button"
                onClick={() => copiarTexto(aluno.uid, 'uid')}
                aria-label="Copiar UID"
                className="hover:text-orange-500 cursor-pointer shrink-0"
              >
                {copiadoCampo === 'uid' ? (
                  <Check className="w-3 h-3 text-emerald-500" />
                ) : (
                  <Copy className="w-3 h-3" />
                )}
              </button>
            </div>
          </div>
          <button
            type="button"
            onClick={onFechar}
            aria-label="Fechar ficha do aluno"
            className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 dark:hover:bg-[#1a1a22] cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Corpo rolável */}
        <div className="flex-1 overflow-y-auto px-5 py-4 space-y-6 text-xs">
          {/* Perfil & carreira */}
          <section className="space-y-2">
            <h3 className="text-[11px] font-semibold uppercase tracking-wide text-slate-400 dark:text-[#848494]">
              Perfil e carreira
            </h3>
            <dl className="grid grid-cols-2 gap-x-4 gap-y-2 border-t border-slate-100 dark:border-[#1b1b22] pt-2.5">
              <div>
                <dt className="text-[11px] text-slate-500 dark:text-[#848494]">Carreira ativa</dt>
                <dd className="font-medium text-slate-900 dark:text-[#e6e6eb]">
                  {aluno.concursoSigla} · {aluno.uf}
                </dd>
              </div>
              <div>
                <dt className="text-[11px] text-slate-500 dark:text-[#848494]">Região</dt>
                <dd className="font-medium text-slate-900 dark:text-[#e6e6eb]">{aluno.regiao}</dd>
              </div>
              <div>
                <dt className="text-[11px] text-slate-500 dark:text-[#848494]">Cargo</dt>
                <dd className="text-slate-700 dark:text-[#cfcfd8] truncate">{aluno.concursoCargo}</dd>
              </div>
              <div>
                <dt className="text-[11px] text-slate-500 dark:text-[#848494]">Cadastro</dt>
                <dd className="font-mono tabular-nums text-slate-700 dark:text-[#cfcfd8]">
                  {formatarDataCurta(aluno.cadastroEm)}
                </dd>
              </div>
            </dl>
          </section>

          {/* Progresso e gráfico 14 dias */}
          <section className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-[11px] font-semibold uppercase tracking-wide text-slate-400 dark:text-[#848494]">
                Desempenho e estudo
              </h3>
              <span className="text-[11px] font-mono tabular-nums text-slate-500 dark:text-[#848494]">
                Último estudo: {formatarTempoRelativoDias(aluno.diasSemEstudar)}
              </span>
            </div>
            <div className="grid grid-cols-4 gap-2 border-t border-slate-100 dark:border-[#1b1b22] pt-2.5">
              <div>
                <div className="text-[11px] text-slate-500 dark:text-[#848494]">Questões</div>
                <div className="font-mono tabular-nums font-bold text-sm text-slate-900 dark:text-[#e6e6eb]">
                  {aluno.totalResolvidas}
                </div>
              </div>
              <div>
                <div className="text-[11px] text-slate-500 dark:text-[#848494]">Acerto</div>
                <div className="font-mono tabular-nums font-bold text-sm text-emerald-700 dark:text-emerald-400">
                  {aluno.taxaAcerto !== null ? `${aluno.taxaAcerto}%` : '—'}
                </div>
              </div>
              <div>
                <div className="text-[11px] text-slate-500 dark:text-[#848494]">XP</div>
                <div className="font-mono tabular-nums font-bold text-sm text-orange-600 dark:text-orange-400">
                  {aluno.xpTotal.toLocaleString('pt-BR')}
                </div>
              </div>
              <div>
                <div className="text-[11px] text-slate-500 dark:text-[#848494]">Tópicos</div>
                <div className="font-mono tabular-nums font-bold text-sm text-slate-900 dark:text-[#e6e6eb]">
                  {aluno.topicosEstudadosQtd}
                </div>
              </div>
            </div>
            <div className="text-[11px] text-slate-500 dark:text-[#848494] tabular-nums">
              {aluno.artigosLidosQtd} artigos lidos · {aluno.favoritasQtd} favoritas · tempo médio{' '}
              {aluno.tempoMedioSegundos}s/item
            </div>

            <div className="h-28 w-full pt-1">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={serie14d} margin={{ top: 4, right: 2, left: 2, bottom: 0 }}>
                  <XAxis
                    dataKey="label"
                    interval={2}
                    tick={{ fontSize: 10, fill: '#848494' }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip
                    cursor={{ fill: 'rgba(249,115,22,0.08)' }}
                    contentStyle={{
                      backgroundColor: '#101016',
                      borderColor: '#23232c',
                      borderRadius: '8px',
                      fontSize: '11px',
                      color: '#e6e6eb',
                    }}
                    formatter={(value: unknown) => [`${Number(value ?? 0)} questões`, 'Resolvidas']}
                  />
                  <Bar dataKey="questoes" fill="#f97316" radius={[3, 3, 0, 0]} maxBarSize={18} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </section>

          {/* Assinatura & Stripe */}
          <section className="space-y-2">
            <h3 className="text-[11px] font-semibold uppercase tracking-wide text-slate-400 dark:text-[#848494]">
              Assinatura e cobrança
            </h3>
            <dl className="grid grid-cols-2 gap-x-4 gap-y-2 border-t border-slate-100 dark:border-[#1b1b22] pt-2.5">
              <div>
                <dt className="text-[11px] text-slate-500 dark:text-[#848494]">Status</dt>
                <dd className="font-semibold text-slate-900 dark:text-[#e6e6eb]">
                  {obterRotuloStatusAssinatura(aluno.assinatura?.status, aluno.assinatura)}
                </dd>
              </div>
              <div>
                <dt className="text-[11px] text-slate-500 dark:text-[#848494]">Plano</dt>
                <dd className="font-medium text-slate-700 dark:text-[#cfcfd8]">
                  {obterRotuloPlano(aluno.assinatura?.planId, aluno.assinatura)}
                </dd>
              </div>
              <div>
                <dt className="text-[11px] text-slate-500 dark:text-[#848494]">Vencimento</dt>
                <dd className="font-mono tabular-nums text-slate-700 dark:text-[#cfcfd8]">
                  {aluno.isPermanente ? 'Permanente' : formatarDataCurta(aluno.vencimentoEm)}
                </dd>
              </div>
              <div>
                <dt className="text-[11px] text-slate-500 dark:text-[#848494]">Origem / Renovação</dt>
                <dd className="text-slate-700 dark:text-[#cfcfd8]">
                  {ROTULO_ORIGEM[aluno.assinatura?.gatewayProvider || 'none']} ·{' '}
                  {aluno.temRenovacaoAutomatica
                    ? 'renova sozinha'
                    : aluno.renovacaoDesligada
                      ? 'renovação cancelada'
                      : 'sem renovação'}
                </dd>
              </div>
              {aluno.assinatura?.gatewaySubscriptionId && (
                <div className="col-span-2">
                  <dt className="text-[11px] text-slate-500 dark:text-[#848494]">ID Assinatura Stripe</dt>
                  <dd className="font-mono text-[11px] text-slate-600 dark:text-[#b4b4c0] break-all">
                    {aluno.assinatura.gatewaySubscriptionId}
                  </dd>
                </div>
              )}
              {aluno.assinatura?.gatewayCustomerId && (
                <div className="col-span-2">
                  <dt className="text-[11px] text-slate-500 dark:text-[#848494]">ID Cliente Stripe</dt>
                  <dd className="font-mono text-[11px] text-slate-600 dark:text-[#b4b4c0] break-all">
                    {aluno.assinatura.gatewayCustomerId}
                  </dd>
                </div>
              )}
              <div>
                <dt className="text-[11px] text-slate-500 dark:text-[#848494]">Último pagamento</dt>
                <dd className="font-mono tabular-nums text-slate-700 dark:text-[#cfcfd8]">
                  {formatarDataCurta(aluno.ultimoPagamentoEm)}
                </dd>
              </div>
              {aluno.ultimoEvento && (
                <div className="col-span-2">
                  <dt className="text-[11px] text-slate-500 dark:text-[#848494]">Último evento</dt>
                  <dd className="text-slate-700 dark:text-[#cfcfd8]">{aluno.ultimoEvento}</dd>
                </div>
              )}
            </dl>
          </section>

          {aluno.pedidoReembolsoEm && (
            <section
              aria-label="Pedido de reembolso"
              className="rounded-lg border border-amber-300 dark:border-amber-900/60 bg-amber-50 dark:bg-amber-950/25 p-3 space-y-2 text-xs text-amber-900 dark:text-amber-200"
            >
              <p className="font-semibold">
                Pediu reembolso em {formatarDataCurta(aluno.pedidoReembolsoEm)}
                {aluno.ultimoPagamentoEm &&
                  (aluno.pedidoReembolsoEm.getTime() - aluno.ultimoPagamentoEm.getTime() <= 7 * 24 * 60 * 60 * 1000
                    ? ' · dentro dos 7 dias'
                    : ' · depois dos 7 dias')}
              </p>
              {aluno.pedidoReembolsoMotivo && <p className="leading-relaxed">“{aluno.pedidoReembolsoMotivo}”</p>}
              <p className="leading-relaxed">
                Para devolver, use “Reembolsar” no pagamento abaixo. O pedido sai da fila sozinho.
              </p>
              <button
                type="button"
                disabled={processando}
                onClick={() => void onEncerrarPedidoReembolso(aluno)}
                className="px-3 py-1.5 rounded-lg border border-amber-400 dark:border-amber-800 bg-white dark:bg-transparent hover:bg-amber-100 dark:hover:bg-amber-950/50 font-semibold cursor-pointer disabled:opacity-50"
              >
                Encerrar sem devolver
              </button>
            </section>
          )}

          {podeCancelarStripe && aluno.assinatura?.gatewayCustomerId && (
            <AdminPagamentosAluno
              uid={aluno.uid}
              versao={versaoPagamentos}
              processando={processando}
              obterIdToken={obterIdToken}
              onSolicitarReembolso={(pagamento, valor, motivo) => onSolicitarReembolso(aluno, pagamento, valor, motivo)}
            />
          )}

          {/* Operações */}
          {!aluno.assinatura ? (
            <div className="rounded-lg border border-amber-200 dark:border-amber-900/50 bg-amber-50/70 dark:bg-amber-950/20 p-3 text-xs text-amber-800 dark:text-amber-300">
              Este aluno ainda não possui registro de assinatura criado. As ações de prazo serão habilitadas assim que o registro inicial existir.
            </div>
          ) : (
            <>
              {/* Notas internas */}
              <section className="space-y-2 border-t border-slate-100 dark:border-[#1b1b22] pt-4">
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="admin-nota-interna"
                    className="text-[11px] font-semibold uppercase tracking-wide text-slate-400 dark:text-[#848494]"
                  >
                    Nota interna (só o admin vê)
                  </label>
                  <span className="font-mono tabular-nums text-[11px] text-slate-400">
                    {notaDraft.length}/{LIMITE_MAX_NOTAS_ADMIN}
                  </span>
                </div>
                <textarea
                  id="admin-nota-interna"
                  rows={2}
                  maxLength={LIMITE_MAX_NOTAS_ADMIN}
                  value={notaDraft}
                  onChange={(e) => setNotaDraft(e.target.value)}
                  placeholder="Contexto de suporte, motivo de cortesia, contato..."
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-[#23232c] bg-white dark:bg-[#101016] text-xs text-slate-900 dark:text-[#e6e6eb] resize-none"
                />
                <button
                  type="button"
                  disabled={processando || notaDraft.trim() === aluno.notas.trim()}
                  onClick={handleSalvarNota}
                  className="px-3 py-1.5 rounded-lg border border-slate-300 dark:border-[#2a2a35] bg-slate-100 dark:bg-[#15151d] hover:bg-slate-200 dark:hover:bg-[#1f1f27] text-xs font-medium text-slate-800 dark:text-[#e6e6eb] inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-45"
                >
                  <Save className="w-3.5 h-3.5" />
                  Salvar nota
                </button>
              </section>

              {/* Estender dias */}
              <section className="space-y-2 border-t border-slate-100 dark:border-[#1b1b22] pt-4">
                <h3 className="text-[11px] font-semibold uppercase tracking-wide text-slate-400 dark:text-[#848494]">
                  Estender prazo
                </h3>
                <div className="flex flex-wrap items-center gap-1.5">
                  {[7, 15, 30].map((d) => (
                    <button
                      key={d}
                      type="button"
                      disabled={processando}
                      onClick={() => onEstenderDias(aluno, d)}
                      className="px-2.5 py-1.5 rounded-lg border border-slate-300 dark:border-[#2a2a35] bg-white dark:bg-[#101016] hover:bg-slate-100 dark:hover:bg-[#1a1a22] text-xs font-mono font-medium text-slate-700 dark:text-[#cfcfd8] cursor-pointer disabled:opacity-50"
                    >
                      +{d}d
                    </button>
                  ))}
                  <input
                    type="number"
                    min={1}
                    max={3650}
                    value={diasInput}
                    onChange={(e) => setDiasInput(e.target.value)}
                    aria-label="Dias personalizados"
                    className="w-20 h-8 px-2 rounded-lg border border-slate-300 dark:border-[#23232c] bg-white dark:bg-[#101016] text-xs font-mono tabular-nums text-slate-900 dark:text-[#e6e6eb]"
                  />
                  <button
                    type="button"
                    disabled={processando}
                    onClick={handleEstenderCustom}
                    className="px-3 py-1.5 rounded-lg bg-slate-900 dark:bg-orange-600 hover:bg-slate-800 dark:hover:bg-orange-500 text-white text-xs font-semibold inline-flex items-center gap-1 cursor-pointer disabled:opacity-50"
                  >
                    <CalendarPlus className="w-3.5 h-3.5" />
                    Aplicar dias
                  </button>
                </div>
              </section>

              {/* Liberar plano ou data customizada */}
              <section className="space-y-2.5 border-t border-slate-100 dark:border-[#1b1b22] pt-4">
                <h3 className="text-[11px] font-semibold uppercase tracking-wide text-slate-400 dark:text-[#848494]">
                  Liberar plano ou cortesia com data
                </h3>
                <div className="flex flex-wrap gap-1.5">
                  {(['mensal', 'trimestral', 'anual'] as PlanoAssinaturaId[]).map((pid) => (
                    <button
                      key={pid}
                      type="button"
                      disabled={processando}
                      onClick={() => onConcederPlano(aluno, pid)}
                      className="px-3 py-1.5 rounded-lg bg-emerald-700 hover:bg-emerald-600 text-white text-xs font-semibold cursor-pointer disabled:opacity-50"
                    >
                      {MAPA_PLANOS[pid].nome} ({MAPA_PLANOS[pid].duracaoDias}d)
                    </button>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-1.5 pt-1">
                  <select
                    value={planoCortesia}
                    onChange={(e) => setPlanoCortesia(e.target.value as PlanoAssinaturaId)}
                    aria-label="Plano de referência da cortesia"
                    className="h-8 px-2 rounded-lg border border-slate-300 dark:border-[#23232c] bg-white dark:bg-[#101016] text-xs text-slate-700 dark:text-[#cfcfd8]"
                  >
                    <option value="mensal">Mensal</option>
                    <option value="trimestral">Trimestral</option>
                    <option value="anual">Anual Pro</option>
                  </select>
                  <input
                    type="date"
                    value={dataCustomInput}
                    onChange={(e) => setDataCustomInput(e.target.value)}
                    aria-label="Data de expiração customizada"
                    className="h-8 px-2 rounded-lg border border-slate-300 dark:border-[#23232c] bg-white dark:bg-[#101016] text-xs font-mono text-slate-900 dark:text-[#e6e6eb]"
                  />
                  <button
                    type="button"
                    disabled={processando}
                    onClick={handleDataCustom}
                    className="px-3 py-1.5 rounded-lg border border-emerald-300 dark:border-emerald-800/70 bg-emerald-50 dark:bg-emerald-950/30 hover:bg-emerald-100 dark:hover:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 text-xs font-semibold cursor-pointer disabled:opacity-50"
                  >
                    Liberar até data
                  </button>
                </div>
              </section>

              {erroLocal && (
                <div className="rounded-lg border border-rose-200 dark:border-rose-900/60 bg-rose-50 dark:bg-rose-950/30 p-2.5 text-xs text-rose-800 dark:text-rose-200">
                  {erroLocal}
                </div>
              )}

              {/* Ações críticas */}
              <section className="space-y-2 border-t border-slate-100 dark:border-[#1b1b22] pt-4">
                <h3 className="text-[11px] font-semibold uppercase tracking-wide text-slate-400 dark:text-[#848494]">
                  Ações críticas
                </h3>
                <div className="flex flex-wrap gap-2">
                  {!aluno.isPermanente && podeCancelarStripe && (
                    <button
                      type="button"
                      disabled={processando}
                      onClick={() => onSolicitarPermanente(aluno)}
                      className="px-3 py-2 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                    >
                      <InfinityIcon className="w-3.5 h-3.5" />
                      Permanente (Grátis)
                    </button>
                  )}

                  {podeCancelarStripe && temVinculoStripe && (
                    <button
                      type="button"
                      disabled={processando}
                      onClick={() => onSolicitarCancelarStripe(aluno)}
                      className="px-3 py-2 rounded-lg border border-amber-300 dark:border-amber-800/70 bg-amber-50 dark:bg-amber-950/30 hover:bg-amber-100 dark:hover:bg-amber-950/60 text-amber-900 dark:text-amber-300 text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                    >
                      <CreditCard className="w-3.5 h-3.5" />
                      Cancelar recorrência
                    </button>
                  )}

                  <button
                    type="button"
                    disabled={processando}
                    onClick={() => onSolicitarBloqueio(aluno)}
                    className="px-3 py-2 rounded-lg border border-rose-200 dark:border-rose-900/60 bg-rose-50/70 dark:bg-rose-950/20 hover:bg-rose-100 dark:hover:bg-rose-950/50 text-rose-700 dark:text-rose-300 text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                  >
                    <Ban className="w-3.5 h-3.5" />
                    Bloquear acesso
                  </button>
                </div>
              </section>
            </>
          )}
        </div>
      </aside>
    </div>
  );
};
