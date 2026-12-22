import React from 'react';
import { Search, ArrowUpDown, ArrowUp, ArrowDown, X, ChevronRight } from 'lucide-react';
import {
  formatarDataCurta,
  formatarTempoRelativoDias,
  type ColunaOrdenacaoAdmin,
  type DirecaoOrdenacao,
  type FiltroInatividadeAdmin,
  type FiltroStatusAdmin,
  type FiltrosTabelaAdmin,
  type MetricasPainelAdmin,
  type RegistroAlunoAdmin,
} from '../../utils/adminAnalytics';
import { obterRotuloPlano, obterRotuloStatusAssinatura } from '../../utils/subscription';

interface OpcaoCarreira {
  id: string;
  sigla: string;
  cargo: string;
}

interface AdminSubscribersTableProps {
  registros: RegistroAlunoAdmin[];
  metricas: MetricasPainelAdmin;
  filtros: FiltrosTabelaAdmin;
  onAtualizarFiltros: (parcial: Partial<FiltrosTabelaAdmin>) => void;
  onLimparFiltros: () => void;
  ordenacao: { coluna: ColunaOrdenacaoAdmin; direcao: DirecaoOrdenacao };
  onAlternarOrdenacao: (coluna: ColunaOrdenacaoAdmin) => void;
  carreirasDisponiveis: OpcaoCarreira[];
  regioesDisponiveis: string[];
  carregando: boolean;
  carregandoMais?: boolean;
  temMais?: boolean;
  onCarregarMais?: () => void;
  selecionadoUid: string | null;
  onSelecionarAluno: (aluno: RegistroAlunoAdmin) => void;
}

function classeCorStatusTexto(r: RegistroAlunoAdmin): string {
  if (r.isPermanente) return 'text-emerald-700 dark:text-emerald-400';
  if (r.isPagoAtivo) return 'text-emerald-700 dark:text-emerald-400';
  if (r.isCortesiaAtiva) return 'text-sky-700 dark:text-sky-400';
  if (r.acesso.estado === 'trialing') return 'text-amber-700 dark:text-amber-400';
  if (r.acesso.estado === 'past_due') return 'text-orange-700 dark:text-orange-400';
  return 'text-rose-700 dark:text-rose-400';
}

export const AdminSubscribersTable: React.FC<AdminSubscribersTableProps> = ({
  registros,
  metricas,
  filtros,
  onAtualizarFiltros,
  onLimparFiltros,
  ordenacao,
  onAlternarOrdenacao,
  carreirasDisponiveis,
  regioesDisponiveis,
  carregando,
  carregandoMais = false,
  temMais = false,
  onCarregarMais,
  selecionadoUid,
  onSelecionarAluno,
}) => {
  const abasStatus: { id: FiltroStatusAdmin; rotulo: string; qtd: number }[] = [
    { id: 'todos', rotulo: 'Todos', qtd: metricas.totalAlunos },
    { id: 'ativo', rotulo: 'Ativos', qtd: metricas.ativosPagos },
    { id: 'atrasado', rotulo: 'Em atraso', qtd: metricas.emAtraso },
    { id: 'trial', rotulo: 'Teste grátis', qtd: metricas.emTeste },
    { id: 'permanente', rotulo: 'Permanentes', qtd: metricas.permanentes },
    { id: 'bloqueado', rotulo: 'Expirados', qtd: metricas.bloqueados },
  ];

  const temFiltroAtivo =
    filtros.busca.trim() !== '' ||
    filtros.status !== 'todos' ||
    filtros.carreiraId !== 'todas' ||
    filtros.regiao !== 'todas' ||
    filtros.inatividade !== 'todos';

  const renderIconeOrdem = (col: ColunaOrdenacaoAdmin) => {
    if (ordenacao.coluna !== col) return <ArrowUpDown className="w-3 h-3 opacity-40" />;
    return ordenacao.direcao === 'asc' ? (
      <ArrowUp className="w-3 h-3 text-orange-600 dark:text-orange-400" />
    ) : (
      <ArrowDown className="w-3 h-3 text-orange-600 dark:text-orange-400" />
    );
  };

  return (
    <div className="space-y-3">
      {/* Barra de filtros */}
      <div className="flex flex-col gap-2.5">
        <div className="flex flex-wrap items-center gap-1 p-1 rounded-lg bg-slate-100 dark:bg-[#0b0b0f] border border-slate-200 dark:border-[#1b1b22] w-fit max-w-full">
          {abasStatus.map((op) => {
            const ativo = filtros.status === op.id;
            return (
              <button
                key={op.id}
                type="button"
                onClick={() => onAtualizarFiltros({ status: op.id })}
                className={`px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer inline-flex items-center gap-1.5 ${
                  ativo
                    ? 'bg-white dark:bg-[#1a1a22] text-slate-900 dark:text-[#e6e6eb] shadow-xs'
                    : 'text-slate-600 dark:text-[#9898a6] hover:text-slate-900 dark:hover:text-[#e6e6eb]'
                }`}
              >
                <span>{op.rotulo}</span>
                <span className="font-mono tabular-nums text-[11px] text-slate-500 dark:text-[#9898a6]">{op.qtd}</span>
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-2">
          <div className="relative md:col-span-5">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={filtros.busca}
              onChange={(e) => onAtualizarFiltros({ busca: e.target.value })}
              placeholder="Buscar nome, e-mail, UID, carreira ou nota..."
              aria-label="Buscar assinantes"
              className="w-full h-9 pl-8 pr-8 rounded-lg border border-slate-300 dark:border-[#23232c] bg-white dark:bg-[#0b0b0f] text-xs text-slate-900 dark:text-[#e6e6eb] placeholder:text-slate-400"
            />
            {filtros.busca && (
              <button
                type="button"
                onClick={() => onAtualizarFiltros({ busca: '' })}
                aria-label="Limpar busca"
                className="p-1 text-slate-400 hover:text-slate-700 dark:hover:text-[#e6e6eb] absolute right-1.5 top-1/2 -translate-y-1/2 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <select
            value={filtros.regiao}
            onChange={(e) => onAtualizarFiltros({ regiao: e.target.value })}
            aria-label="Filtrar por região"
            className="md:col-span-2 h-9 px-2.5 rounded-lg border border-slate-300 dark:border-[#23232c] bg-white dark:bg-[#0b0b0f] text-xs text-slate-700 dark:text-[#cfcfd8]"
          >
            <option value="todas">Todas regiões</option>
            {regioesDisponiveis.map((reg) => (
              <option key={reg} value={reg}>
                {reg}
              </option>
            ))}
          </select>

          <select
            value={filtros.carreiraId}
            onChange={(e) => onAtualizarFiltros({ carreiraId: e.target.value })}
            aria-label="Filtrar por carreira"
            className="md:col-span-3 h-9 px-2.5 rounded-lg border border-slate-300 dark:border-[#23232c] bg-white dark:bg-[#0b0b0f] text-xs text-slate-700 dark:text-[#cfcfd8]"
          >
            <option value="todas">Todas carreiras</option>
            {carreirasDisponiveis.map((c) => (
              <option key={c.id} value={c.id}>
                {c.sigla} — {c.cargo}
              </option>
            ))}
          </select>

          <select
            value={filtros.inatividade}
            onChange={(e) =>
              onAtualizarFiltros({ inatividade: e.target.value as FiltroInatividadeAdmin })
            }
            aria-label="Filtrar por inatividade"
            className="md:col-span-2 h-9 px-2.5 rounded-lg border border-slate-300 dark:border-[#23232c] bg-white dark:bg-[#0b0b0f] text-xs text-slate-700 dark:text-[#cfcfd8]"
          >
            <option value="todos">Qualquer atividade</option>
            <option value="ativo_3d">Ativos (≤3d)</option>
            <option value="4_6d">4 a 6 dias</option>
            <option value="7_14d">7 a 14 dias</option>
            <option value="15d_mais">15+ dias sem estudo</option>
            <option value="nunca">Nunca estudou</option>
          </select>
        </div>

        <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-[#848494]">
          <span className="tabular-nums">
            Exibindo {registros.length} de {metricas.totalAlunos} aluno(s) · clique em uma linha para abrir a ficha
          </span>
          {temFiltroAtivo && (
            <button
              type="button"
              onClick={onLimparFiltros}
              className="text-orange-700 dark:text-orange-400 hover:underline font-medium cursor-pointer"
            >
              Limpar filtros
            </button>
          )}
        </div>
      </div>

      {/* Tabela compacta */}
      <div className="rounded-xl border border-slate-200 dark:border-[#1b1b22] bg-white dark:bg-[#0b0b0f] overflow-hidden">
        <div className="overflow-x-auto" role="region" aria-label="Tabela de assinantes" tabIndex={0}>
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-slate-100 dark:border-[#1b1b22] bg-slate-50/70 dark:bg-[#0e0e13] text-[11px] font-medium text-slate-500 dark:text-[#848494]">
                <th className="py-2.5 px-4">
                  <button
                    type="button"
                    onClick={() => onAlternarOrdenacao('aluno')}
                    className="inline-flex items-center gap-1 hover:text-slate-900 dark:hover:text-[#e6e6eb] cursor-pointer whitespace-nowrap"
                  >
                    Aluno {renderIconeOrdem('aluno')}
                  </button>
                </th>
                <th className="py-2.5 px-3">
                  <button
                    type="button"
                    onClick={() => onAlternarOrdenacao('status')}
                    className="inline-flex items-center gap-1 hover:text-slate-900 dark:hover:text-[#e6e6eb] cursor-pointer whitespace-nowrap"
                  >
                    Status {renderIconeOrdem('status')}
                  </button>
                </th>
                <th className="py-2.5 px-3">
                  <button
                    type="button"
                    onClick={() => onAlternarOrdenacao('plano')}
                    className="inline-flex items-center gap-1 hover:text-slate-900 dark:hover:text-[#e6e6eb] cursor-pointer whitespace-nowrap"
                  >
                    Plano {renderIconeOrdem('plano')}
                  </button>
                </th>
                <th className="py-2.5 px-3">Carreira</th>
                <th className="py-2.5 px-3 text-right">
                  <button
                    type="button"
                    onClick={() => onAlternarOrdenacao('vencimento')}
                    className="inline-flex items-center gap-1 hover:text-slate-900 dark:hover:text-[#e6e6eb] cursor-pointer whitespace-nowrap ml-auto"
                  >
                    Vencimento {renderIconeOrdem('vencimento')}
                  </button>
                </th>
                <th className="py-2.5 px-3 text-right">
                  <button
                    type="button"
                    onClick={() => onAlternarOrdenacao('questoes')}
                    className="inline-flex items-center gap-1 hover:text-slate-900 dark:hover:text-[#e6e6eb] cursor-pointer whitespace-nowrap ml-auto"
                  >
                    Questões {renderIconeOrdem('questoes')}
                  </button>
                </th>
                <th className="py-2.5 px-3 text-right">
                  <button
                    type="button"
                    onClick={() => onAlternarOrdenacao('acerto')}
                    className="inline-flex items-center gap-1 hover:text-slate-900 dark:hover:text-[#e6e6eb] cursor-pointer whitespace-nowrap ml-auto"
                  >
                    Acerto {renderIconeOrdem('acerto')}
                  </button>
                </th>
                <th className="py-2.5 px-3 text-right">
                  <button
                    type="button"
                    onClick={() => onAlternarOrdenacao('atividade')}
                    className="inline-flex items-center gap-1 hover:text-slate-900 dark:hover:text-[#e6e6eb] cursor-pointer whitespace-nowrap ml-auto"
                  >
                    Atividade {renderIconeOrdem('atividade')}
                  </button>
                </th>
                <th className="py-2.5 px-3 w-8" aria-label="Abrir ficha" />
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-[#1b1b22]">
              {carregando && registros.length === 0 ? (
                [0, 1, 2, 3, 4, 5].map((i) => (
                  <tr key={i} className="h-[44px] animate-pulse">
                    <td colSpan={9} className="px-4">
                      <div className="h-3 w-2/3 rounded bg-slate-100 dark:bg-[#1a1a22]" />
                    </td>
                  </tr>
                ))
              ) : registros.length === 0 ? (
                <tr>
                  <td colSpan={9} className="py-12 px-4 text-center">
                    <p className="text-xs text-slate-500 dark:text-[#848494]">
                      Nenhum aluno encontrado com os filtros atuais.
                    </p>
                    {temFiltroAtivo && (
                      <button
                        type="button"
                        onClick={onLimparFiltros}
                        className="mt-3 px-3 py-1.5 rounded-lg border border-slate-300 dark:border-[#2a2a35] text-xs font-medium text-slate-700 dark:text-[#e6e6eb] hover:bg-slate-50 dark:hover:bg-[#15151d] cursor-pointer"
                      >
                        Limpar filtros
                      </button>
                    )}
                  </td>
                </tr>
              ) : (
                registros.map((r) => {
                  const selecionado = selecionadoUid === r.uid;
                  const rotuloPlano = obterRotuloPlano(r.assinatura?.planId, r.assinatura).split(' (')[0];
                  return (
                    <tr
                      key={r.uid}
                      onClick={() => onSelecionarAluno(r)}
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          onSelecionarAluno(r);
                        }
                      }}
                      className={`h-[44px] cursor-pointer transition-colors ${
                        selecionado
                          ? 'bg-orange-50/70 dark:bg-orange-950/20'
                          : 'hover:bg-slate-50 dark:hover:bg-[#101016]'
                      }`}
                    >
                      <td className="py-2 px-4 min-w-[200px]">
                        <div className="font-semibold text-slate-900 dark:text-[#e6e6eb] truncate max-w-[230px]">
                          {r.nome}
                        </div>
                        <div className="text-[11px] text-slate-500 dark:text-[#848494] truncate max-w-[230px]">
                          {r.email}
                          {r.notas ? ' · nota salva' : ''}
                        </div>
                      </td>
                      <td className="py-2 px-3 whitespace-nowrap">
                        <span className={`font-medium ${classeCorStatusTexto(r)}`}>
                          {obterRotuloStatusAssinatura(r.assinatura?.status, r.assinatura)}
                        </span>
                      </td>
                      <td className="py-2 px-3 whitespace-nowrap text-slate-700 dark:text-[#cfcfd8]">
                        {rotuloPlano}
                        {r.temRenovacaoAutomatica && (
                          <span className="text-[11px] text-slate-400 dark:text-[#848494]"> · auto</span>
                        )}
                      </td>
                      <td className="py-2 px-3 whitespace-nowrap text-slate-600 dark:text-[#b4b4c0]">
                        {r.concursoSigla}
                        {r.uf !== 'N/D' ? ` · ${r.uf}` : ''}
                      </td>
                      <td className="py-2 px-3 text-right font-mono tabular-nums whitespace-nowrap text-slate-700 dark:text-[#cfcfd8]">
                        {r.isPermanente ? 'Sem venc.' : formatarDataCurta(r.vencimentoEm)}
                      </td>
                      <td className="py-2 px-3 text-right font-mono tabular-nums text-slate-700 dark:text-[#cfcfd8]">
                        {r.totalResolvidas.toLocaleString('pt-BR')}
                      </td>
                      <td className="py-2 px-3 text-right font-mono tabular-nums text-slate-700 dark:text-[#cfcfd8]">
                        {r.taxaAcerto !== null ? `${r.taxaAcerto}%` : '—'}
                      </td>
                      <td className="py-2 px-3 text-right font-mono tabular-nums whitespace-nowrap text-slate-600 dark:text-[#9898a6]">
                        {formatarTempoRelativoDias(r.diasSemEstudar)}
                      </td>
                      <td className="py-2 px-3 text-right text-slate-400">
                        <ChevronRight className="w-3.5 h-3.5 inline-block" />
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
        {(temMais || metricas.totalAlunos > 0) && (
          <div className="px-4 py-3 border-t border-slate-100 dark:border-[#1b1b22] flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-500 dark:text-[#848494]">
            <span className="tabular-nums">
              {metricas.totalAlunos} registro(s) carregado(s) do Firestore
              {temMais ? ' · há mais registros disponíveis' : ''}
            </span>
            {temMais && onCarregarMais && (
              <button
                type="button"
                onClick={onCarregarMais}
                disabled={carregandoMais}
                className="px-3 py-1.5 rounded-lg border border-slate-300 dark:border-[#23232c] bg-white dark:bg-[#101016] hover:bg-slate-50 dark:hover:bg-[#1a1a22] text-xs font-medium text-slate-700 dark:text-[#cfcfd8] cursor-pointer disabled:opacity-50"
              >
                {carregandoMais ? 'Carregando...' : 'Carregar próximo lote (+500)'}
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
