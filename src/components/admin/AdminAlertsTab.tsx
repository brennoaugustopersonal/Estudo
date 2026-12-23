import React from 'react';
import { CalendarPlus, Download, ChevronRight } from 'lucide-react';
import {
  formatarDataCurta,
  formatarTempoRelativoDias,
  type RegistroAlunoAdmin,
  type TipoFilaAlertaAdmin,
} from '../../utils/adminAnalytics';
import { obterRotuloPlano } from '../../utils/subscription';

interface AdminAlertsTabProps {
  alertas: Record<TipoFilaAlertaAdmin, RegistroAlunoAdmin[]>;
  filaAtiva: TipoFilaAlertaAdmin;
  onMudarFila: (fila: TipoFilaAlertaAdmin) => void;
  onAbrirFicha: (aluno: RegistroAlunoAdmin) => void;
  onEstenderRapido: (aluno: RegistroAlunoAdmin, dias: number) => void;
  onExportarFilaCsv: (fila: TipoFilaAlertaAdmin, itens: RegistroAlunoAdmin[]) => void;
  processandoUid: string | null;
}

const DEFINICAO_FILAS: {
  id: TipoFilaAlertaAdmin;
  rotulo: string;
  descricao: string;
  vazio: string;
}[] = [
  {
    id: 'reembolso_pedido',
    rotulo: 'Pedidos de reembolso',
    descricao: 'Alunos que pediram o dinheiro de volta em Minha Conta. Abra a ficha para devolver ou encerrar o pedido.',
    vazio: 'Nenhum pedido de reembolso aberto.',
  },
  {
    id: 'cobranca_problema',
    rotulo: 'Cobrança com problema',
    descricao: 'Cartão recusado na renovação, contestação no banco ou reembolso que falhou.',
    vazio: 'Nenhuma cobrança com problema.',
  },
  {
    id: 'renovacao_cancelada',
    rotulo: 'Renovação cancelada',
    descricao: 'Assinantes que desligaram a renovação e ainda têm acesso até o fim do período pago.',
    vazio: 'Nenhum assinante com a renovação cancelada.',
  },
  {
    id: 'trial_vencendo',
    rotulo: 'Teste acabando',
    descricao: 'Alunos em teste grátis com 3 dias ou menos restantes.',
    vazio: 'Nenhum teste grátis vencendo nos próximos 3 dias.',
  },
  {
    id: 'pix_vencendo',
    rotulo: 'Pix / avulso vencendo',
    descricao: 'Assinantes ativos sem renovação automática com vencimento em até 3 dias.',
    vazio: 'Nenhum acesso Pix ou avulso prestes a vencer.',
  },
  {
    id: 'inativos',
    rotulo: 'Inativos (7d+)',
    descricao: 'Alunos com acesso liberado que não resolvem questões há pelo menos 7 dias.',
    vazio: 'Nenhum aluno ativo em risco de inatividade agora.',
  },
  {
    id: 'expirados_recentes',
    rotulo: 'Expirados (14d)',
    descricao: 'Contas expiradas ou bloqueadas nos últimos 14 dias — boas candidatas a reativação.',
    vazio: 'Nenhuma conta expirada recentemente.',
  },
];

export const AdminAlertsTab: React.FC<AdminAlertsTabProps> = ({
  alertas,
  filaAtiva,
  onMudarFila,
  onAbrirFicha,
  onEstenderRapido,
  onExportarFilaCsv,
  processandoUid,
}) => {
  const def = DEFINICAO_FILAS.find((f) => f.id === filaAtiva) || DEFINICAO_FILAS[0];
  const itens = alertas[filaAtiva];

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1 p-1 rounded-lg bg-slate-100 dark:bg-[#0b0b0f] border border-slate-200 dark:border-[#1b1b22]">
          {DEFINICAO_FILAS.map((f) => {
            const ativo = f.id === filaAtiva;
            const qtd = alertas[f.id].length;
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => onMudarFila(f.id)}
                className={`px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer inline-flex items-center gap-1.5 ${
                  ativo
                    ? 'bg-white dark:bg-[#1a1a22] text-slate-900 dark:text-[#e6e6eb] shadow-xs'
                    : 'text-slate-600 dark:text-[#9898a6] hover:text-slate-900 dark:hover:text-[#e6e6eb]'
                }`}
              >
                <span>{f.rotulo}</span>
                <span className="font-mono tabular-nums text-[11px] opacity-80">{qtd}</span>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => onExportarFilaCsv(filaAtiva, itens)}
          disabled={itens.length === 0}
          className="px-3 py-2 rounded-lg border border-slate-300 dark:border-[#23232c] bg-white dark:bg-[#0b0b0f] hover:bg-slate-50 dark:hover:bg-[#15151d] text-xs font-medium text-slate-700 dark:text-[#cfcfd8] inline-flex items-center justify-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed"
        >
          <Download className="w-3.5 h-3.5" />
          <span>Exportar fila CSV</span>
        </button>
      </div>

      <p className="text-xs text-slate-500 dark:text-[#9898a6]">{def.descricao}</p>

      <div className="rounded-xl border border-slate-200 dark:border-[#1b1b22] bg-white dark:bg-[#0b0b0f] overflow-hidden">
        {itens.length === 0 ? (
          <div className="py-12 px-4 text-center text-xs text-slate-500 dark:text-[#848494]">
            {def.vazio}
          </div>
        ) : (
          <div className="overflow-x-auto" role="region" aria-label="Alunos em alerta" tabIndex={0}>
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-slate-100 dark:border-[#1b1b22] text-[11px] font-medium text-slate-500 dark:text-[#848494]">
                  <th className="py-2.5 px-4">Aluno</th>
                  <th className="py-2.5 px-3">Carreira</th>
                  <th className="py-2.5 px-3">Plano</th>
                  <th className="py-2.5 px-3 text-right">Vencimento</th>
                  <th className="py-2.5 px-3 text-right">Último estudo</th>
                  <th className="py-2.5 px-3 text-right">Questões</th>
                  <th className="py-2.5 px-4 text-right">Ações</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-[#1b1b22]">
                {itens.map((aluno) => {
                  const ocupado = processandoUid === aluno.uid;
                  return (
                    <tr
                      key={aluno.uid}
                      className="hover:bg-slate-50 dark:hover:bg-[#101016] transition-colors"
                    >
                      <td className="py-2.5 px-4 min-w-[200px]">
                        <div className="font-semibold text-slate-900 dark:text-[#e6e6eb] truncate max-w-[240px]">
                          {aluno.nome}
                        </div>
                        <div className="text-[11px] text-slate-500 dark:text-[#848494] truncate max-w-[240px]">
                          {aluno.email}
                        </div>
                        {(filaAtiva === 'reembolso_pedido' || filaAtiva === 'cobranca_problema') && (
                          <div className="mt-0.5 text-[11px] text-amber-700 dark:text-amber-400 max-w-[280px]">
                            {filaAtiva === 'reembolso_pedido'
                              ? `${formatarDataCurta(aluno.pedidoReembolsoEm)} · ${aluno.pedidoReembolsoMotivo}`
                              : aluno.ultimoEvento}
                          </div>
                        )}
                      </td>
                      <td className="py-2.5 px-3 whitespace-nowrap text-slate-700 dark:text-[#cfcfd8]">
                        {aluno.concursoSigla}
                        {aluno.uf !== 'N/D' ? ` · ${aluno.uf}` : ''}
                      </td>
                      <td className="py-2.5 px-3 whitespace-nowrap text-slate-600 dark:text-[#b4b4c0]">
                        {obterRotuloPlano(aluno.assinatura?.planId, aluno.assinatura).split(' (')[0]}
                      </td>
                      <td className="py-2.5 px-3 text-right font-mono tabular-nums whitespace-nowrap text-slate-700 dark:text-[#cfcfd8]">
                        {formatarDataCurta(aluno.vencimentoEm)}
                      </td>
                      <td className="py-2.5 px-3 text-right font-mono tabular-nums whitespace-nowrap text-slate-600 dark:text-[#9898a6]">
                        {formatarTempoRelativoDias(aluno.diasSemEstudar)}
                      </td>
                      <td className="py-2.5 px-3 text-right font-mono tabular-nums text-slate-700 dark:text-[#cfcfd8]">
                        {aluno.totalResolvidas}
                      </td>
                      <td className="py-2.5 px-4 text-right whitespace-nowrap">
                        <div className="inline-flex items-center gap-1.5">
                          {aluno.assinatura && filaAtiva !== 'reembolso_pedido' && (
                            <button
                              type="button"
                              disabled={ocupado}
                              onClick={() => onEstenderRapido(aluno, 7)}
                              className="px-2.5 py-1 rounded-md border border-slate-300 dark:border-[#2a2a35] bg-white dark:bg-[#101016] hover:bg-slate-100 dark:hover:bg-[#1a1a22] text-[11px] font-medium text-slate-700 dark:text-[#e6e6eb] inline-flex items-center gap-1 cursor-pointer disabled:opacity-50"
                            >
                              <CalendarPlus className="w-3 h-3" />
                              +7d
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() => onAbrirFicha(aluno)}
                            className="px-2.5 py-1 rounded-md bg-slate-900 dark:bg-orange-600 hover:bg-slate-800 dark:hover:bg-orange-500 text-white text-[11px] font-medium inline-flex items-center gap-1 cursor-pointer"
                          >
                            Ficha
                            <ChevronRight className="w-3 h-3" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};
