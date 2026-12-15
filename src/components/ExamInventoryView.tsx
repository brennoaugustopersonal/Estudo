import React from 'react';
import { PROVAS_INVENTARIO } from '../data/provasInventario';
import { useApp } from '../context/AppContext';
import { normalizarNomeBanca } from '../utils/examClipper';
import { ExternalLink, CheckCircle, AlertTriangle, Clock, Play } from 'lucide-react';

export const ExamInventoryView: React.FC = () => {
  const { abrirSimuladoComPreset } = useApp();

  return (
    <div className="space-y-6">
      <div className="border-b border-slate-200 pb-4">
        <div className="flex items-center gap-2 text-xs text-slate-500 mb-1">
          <span>Pesquisa Documental Histórica (15 Anos)</span>
          <span aria-hidden="true">·</span>
          <span>Fontes Oficiais Verificadas</span>
        </div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">
          Inventário Verificável de Provas e Gabaritos
        </h1>
        <p className="text-xs text-slate-600 mt-1 max-w-3xl">
          Registro de cadernos oficiais de provas, editais e gabaritos definitivos para PF, PRF, PCMA, PMMA, Polícia Penal (SEAP-MA / DEPEN), Guarda Municipal de Imperatriz, SETRAN-ITZ e DETRANs nacionais. Clique em qualquer caderno para abri-lo diretamente no Simulado Interativo.
        </p>
      </div>

      {/* Summary KPI Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="bg-white border border-slate-200 rounded-xl p-4">
          <span className="text-xs text-slate-500 block">Provas Catalogadas</span>
          <span className="text-2xl font-bold text-slate-900 tabular-nums">
            {PROVAS_INVENTARIO.length}
          </span>
          <span className="text-[11px] text-slate-500 block mt-0.5">10 grandes bancas oficiais</span>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-4">
          <span className="text-xs text-slate-500 block">Questões Analisadas</span>
          <span className="text-2xl font-bold text-emerald-700 tabular-nums">
            {PROVAS_INVENTARIO.reduce((acc, p) => acc + p.quantidadeQuestoesAnalisadas, 0)}
          </span>
          <span className="text-[11px] text-slate-500 block mt-0.5">Com gabarito e fundamento</span>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-4">
          <span className="text-xs text-slate-500 block">Itens Anulados/Alterados</span>
          <span className="text-2xl font-bold text-amber-700 tabular-nums">
            {PROVAS_INVENTARIO.reduce((acc, p) => acc + p.anulacoesIdentificadas.length + p.alteracoesGabarito.length, 0)}
          </span>
          <span className="text-[11px] text-slate-500 block mt-0.5">Mapeados nas bancas</span>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-4">
          <span className="text-xs text-slate-500 block">Última Auditoria</span>
          <span className="text-base font-semibold text-slate-900 mt-1 block">
            25/10/2026
          </span>
          <span className="text-[11px] text-slate-500 block mt-0.5">Fontes primárias ativas</span>
        </div>
      </div>

      {/* Provas Cards */}
      <div className="space-y-4">
        {PROVAS_INVENTARIO.map((prova) => {
          const bancaNormalizada = normalizarNomeBanca(prova.banca);
          return (
            <div key={prova.id} className="bg-white border border-slate-200 rounded-xl p-5 hover:border-slate-300 transition-colors shadow-xs">
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="font-semibold text-slate-900">{prova.instituicao}</span>
                    <span aria-hidden="true" className="text-slate-300">·</span>
                    <span className="text-slate-600 font-medium">Banca {prova.banca}</span>
                    <span aria-hidden="true" className="text-slate-300">·</span>
                    <span className="text-slate-500">Ano {prova.ano} (Aplicada em {prova.dataAplicacao})</span>
                  </div>

                  <h3 className="text-base font-bold text-slate-900">{prova.cargo}</h3>
                  <p className="text-xs text-slate-600">{prova.tipoProva}</p>

                  <div className="text-xs text-slate-500 flex flex-wrap gap-x-2 gap-y-1 pt-1">
                    <span className="text-slate-500 font-medium">Disciplinas:</span>
                    <span className="text-slate-700">{prova.disciplinas.join(' · ')}</span>
                  </div>

                  {/* Anulações e Alterações documentadas */}
                  {(prova.anulacoesIdentificadas.length > 0 || prova.alteracoesGabarito.length > 0) && (
                    <div className="mt-3 bg-amber-50/70 border border-amber-200/80 rounded-lg p-3 text-xs text-amber-900 space-y-1">
                      <div className="font-semibold flex items-center gap-1.5 text-amber-800">
                        <AlertTriangle className="w-3.5 h-3.5" />
                        Histórico Oficial de Recursos e Retificações:
                      </div>
                      {prova.anulacoesIdentificadas.map((anul, i) => (
                        <p key={i} className="text-amber-800">· Anulação: {anul}</p>
                      ))}
                      {prova.alteracoesGabarito.map((alt, i) => (
                        <p key={i} className="text-amber-800">· Alteração de Gabarito: {alt}</p>
                      ))}
                    </div>
                  )}

                  <p className="text-xs text-slate-500 italic pt-1">{prova.observacoes}</p>
                </div>

                {/* Status and Actions Box */}
                <div className="flex flex-col items-start md:items-end gap-3 shrink-0">
                  <div className="flex items-center gap-1.5 text-xs">
                    {prova.statusAnalise === 'Integralmente Analisada' ? (
                      <span className="inline-flex items-center gap-1 font-semibold text-emerald-700">
                        <CheckCircle className="w-3.5 h-3.5" /> Integralmente Analisada
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 font-semibold text-amber-700">
                        <Clock className="w-3.5 h-3.5" /> Parcialmente Analisada
                      </span>
                    )}
                  </div>

                  <div className="text-left md:text-right text-xs text-slate-500">
                    <span className="tabular-nums font-bold text-slate-800">{prova.quantidadeQuestoesAnalisadas}</span>
                    <span> de {prova.quantidadeQuestoes} questões analisadas</span>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      abrirSimuladoComPreset({
                        banca: bancaNormalizada,
                        tituloCustom: `${prova.instituicao} · ${prova.cargo} (${prova.ano})`,
                      })
                    }
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <Play className="w-3.5 h-3.5" />
                    <span>Abrir no Simulado Interativo</span>
                  </button>

                  {/* Links para Caderno e Gabaritos */}
                  <div className="flex flex-col items-start md:items-end gap-1.5 pt-1 text-xs">
                    <a
                      href={prova.linkCadernoOriginal}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-blue-600 hover:text-blue-800 hover:underline"
                    >
                      Caderno de Provas Original <ExternalLink className="w-3 h-3" />
                    </a>
                    <a
                      href={prova.linkGabaritoDefinitivo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-blue-600 hover:text-blue-800 hover:underline"
                    >
                      Gabarito Definitivo Oficial <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
