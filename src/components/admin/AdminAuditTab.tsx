import React, { useMemo, useState } from 'react';
import { Search, History, AlertCircle } from 'lucide-react';
import { normalizarData } from '../../utils/subscription';
import {
  ACOES_AUDITORIA_ADMIN,
  ROTULOS_ACAO_AUDITORIA,
  ROTULOS_ORIGEM_AUDITORIA,
  type AcaoAuditoriaAdmin,
  type RegistroAuditoriaAdmin,
} from '../../utils/adminPrivileges';

interface AdminAuditTabProps {
  logs: RegistroAuditoriaAdmin[];
  carregando: boolean;
  erro: string | null;
}

function formatarDataHora(valor: unknown): string {
  const dt = normalizarData(valor);
  if (!dt) return '—';
  return dt.toLocaleString('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

function corAcaoTexto(acao: AcaoAuditoriaAdmin): string {
  switch (acao) {
    case 'BLOCK_ACCESS':
    case 'REFUND':
      return 'text-rose-700 dark:text-rose-300';
    case 'GRANT_PERMANENT':
    case 'GRANT_PLAN':
    case 'GRANT_CUSTOM_DATE':
      return 'text-emerald-700 dark:text-emerald-300';
    case 'CANCEL_STRIPE':
    case 'EXTEND_DAYS':
      return 'text-amber-700 dark:text-amber-300';
    default:
      return 'text-slate-700 dark:text-[#cfcfd8]';
  }
}

export const AdminAuditTab: React.FC<AdminAuditTabProps> = ({ logs, carregando, erro }) => {
  const [busca, setBusca] = useState('');
  const [filtroAcao, setFiltroAcao] = useState<'todas' | AcaoAuditoriaAdmin>('todas');

  const filtrados = useMemo(() => {
    const termo = busca.trim().toLowerCase();
    return logs.filter((item) => {
      if (filtroAcao !== 'todas' && item.acao !== filtroAcao) return false;
      if (!termo) return true;
      return (
        item.targetEmail.toLowerCase().includes(termo) ||
        item.adminEmail.toLowerCase().includes(termo) ||
        item.resumo.toLowerCase().includes(termo) ||
        ROTULOS_ACAO_AUDITORIA[item.acao].toLowerCase().includes(termo)
      );
    });
  }, [logs, busca, filtroAcao]);

  return (
    <section className="space-y-4">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
        <div>
          <h2 className="text-sm font-bold text-slate-900 dark:text-[#e6e6eb]">
            Trilha de auditoria administrativa
          </h2>
          <p className="text-xs text-slate-500 dark:text-[#9898a6]">
            Registros imutáveis das ações de acesso, planos, reembolsos, bloqueios e notas internas (últimos 200 eventos).
          </p>
        </div>

        <div className="relative w-full lg:w-72 shrink-0">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
            placeholder="Buscar por e-mail ou ação..."
            aria-label="Buscar registros de auditoria"
            className="w-full pl-9 pr-3 py-2 rounded-lg border border-slate-300 dark:border-[#23232c] bg-white dark:bg-[#0b0b0f] text-xs text-slate-900 dark:text-[#e6e6eb] focus:border-orange-500"
          />
        </div>
      </div>

      {/* Filtros interativos por tipo de ação */}
      <div className="flex flex-wrap items-center gap-1 p-1 rounded-lg bg-slate-100 dark:bg-[#0b0b0f] border border-slate-200 dark:border-[#1b1b22]">
        <button
          type="button"
          onClick={() => setFiltroAcao('todas')}
          className={`px-2.5 py-1.5 rounded-md text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
            filtroAcao === 'todas'
              ? 'bg-white dark:bg-[#1a1a22] text-slate-900 dark:text-[#e6e6eb] border border-slate-200 dark:border-[#23232c]'
              : 'text-slate-600 dark:text-[#9898a6] hover:text-slate-900 dark:hover:text-[#e6e6eb]'
          }`}
        >
          Todas
        </button>
        {ACOES_AUDITORIA_ADMIN.map((acao) => (
          <button
            key={acao}
            type="button"
            onClick={() => setFiltroAcao(acao)}
            className={`px-2.5 py-1.5 rounded-md text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
              filtroAcao === acao
                ? 'bg-white dark:bg-[#1a1a22] text-slate-900 dark:text-[#e6e6eb] border border-slate-200 dark:border-[#23232c]'
                : 'text-slate-600 dark:text-[#9898a6] hover:text-slate-900 dark:hover:text-[#e6e6eb]'
            }`}
          >
            {ROTULOS_ACAO_AUDITORIA[acao]}
          </button>
        ))}
      </div>

      {erro && (
        <div className="rounded-lg border border-rose-200 dark:border-rose-900/60 bg-rose-50 dark:bg-rose-950/30 px-3.5 py-2.5 text-xs text-rose-800 dark:text-rose-200 flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{erro}</span>
        </div>
      )}

      <div className="rounded-xl border border-slate-200 dark:border-[#1b1b22] bg-white dark:bg-[#0b0b0f] overflow-hidden">
        <div className="overflow-x-auto" role="region" aria-label="Registros de auditoria" tabIndex={0}>
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 dark:border-[#1b1b22] text-[11px] font-semibold uppercase tracking-wide text-slate-500 dark:text-[#848494]">
                <th className="py-2.5 px-4 whitespace-nowrap">Data / hora</th>
                <th className="py-2.5 px-4 whitespace-nowrap">Ação</th>
                <th className="py-2.5 px-4 whitespace-nowrap">Aluno afetado</th>
                <th className="py-2.5 px-4">Resumo da alteração</th>
                <th className="py-2.5 px-4 whitespace-nowrap">Origem</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-[#1b1b22] text-xs">
              {carregando && logs.length === 0 && (
                <>
                  {[0, 1, 2, 3].map((idx) => (
                    <tr key={idx} className="h-11">
                      <td colSpan={5} className="px-4">
                        <div className="h-3 w-full max-w-md rounded bg-slate-100 dark:bg-[#15151d] animate-pulse" />
                      </td>
                    </tr>
                  ))}
                </>
              )}

              {!carregando && filtrados.length === 0 && (
                <tr>
                  <td colSpan={5} className="py-10 px-4 text-center">
                    <History className="w-5 h-5 mx-auto text-slate-400 dark:text-[#848494] mb-2" />
                    <p className="text-xs font-medium text-slate-700 dark:text-[#cfcfd8]">
                      {logs.length === 0
                        ? 'Nenhuma ação administrativa registrada ainda.'
                        : 'Nenhum registro encontrado para os filtros aplicados.'}
                    </p>
                    <p className="text-[11px] text-slate-500 dark:text-[#848494] mt-0.5">
                      {logs.length === 0
                        ? 'Toda liberação de plano, prorrogação, bloqueio, cancelamento, reembolso ou nota salva aparecerá aqui automaticamente.'
                        : 'Limpe a busca ou troque o filtro de ação para visualizar outros eventos.'}
                    </p>
                  </td>
                </tr>
              )}

              {filtrados.map((item) => (
                <tr
                  key={item.id}
                  className="hover:bg-slate-50 dark:hover:bg-[#121218] transition-colors"
                >
                  <td className="py-2.5 px-4 font-mono tabular-nums text-[11px] text-slate-600 dark:text-[#9898a6] whitespace-nowrap">
                    {formatarDataHora(item.createdAt)}
                  </td>
                  <td
                    className={`py-2.5 px-4 font-semibold whitespace-nowrap ${corAcaoTexto(item.acao)}`}
                  >
                    {ROTULOS_ACAO_AUDITORIA[item.acao]}
                  </td>
                  <td className="py-2.5 px-4 text-slate-800 dark:text-[#e6e6eb] whitespace-nowrap">
                    {item.targetEmail}
                  </td>
                  <td className="py-2.5 px-4 text-slate-600 dark:text-[#cfcfd8] min-w-[220px]">
                    {item.resumo}
                  </td>
                  <td className="py-2.5 px-4 text-[11px] text-slate-500 dark:text-[#9898a6] whitespace-nowrap">
                    {ROTULOS_ORIGEM_AUDITORIA[item.origem]}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};
