import React, { useState, useMemo } from 'react';
import { JURISPRUDENCIA_DATA } from '../data/jurisprudencia';
import { useApp } from '../context/AppContext';
import { sanitizarUrlExterna } from '../utils/urlSecurity';
import {
  Search,
  AlertTriangle,
  ExternalLink,
  Shield,
} from 'lucide-react';

export const JurisprudenciaView: React.FC = () => {
  const { concursoAtivo } = useApp();
  const [termoBusca, setTermoBusca] = useState('');
  const [filtroRamo, setFiltroRamo] = useState<string>('TODOS');
  const [filtroTribunal, setFiltroTribunal] = useState<string>('TODOS');

  const ramosDisponiveis = ['TODOS', 'Penal', 'Processo Penal', 'Constitucional', 'Trânsito & Municipal'];

  const tesesFiltradas = useMemo(() => {
    return JURISPRUDENCIA_DATA.filter((tese) => {
      if (filtroRamo !== 'TODOS' && tese.ramoDireito !== filtroRamo) {
        return false;
      }
      if (filtroTribunal !== 'TODOS' && tese.tribunal !== filtroTribunal) {
        return false;
      }
      if (termoBusca.trim() !== '') {
        const termo = termoBusca.toLowerCase();
        const texto = `${tese.identificador} ${tese.enunciadoResumido} ${tese.textoIntegral} ${tese.pegadinhaBanca} ${tese.artigosCorrelacionados.join(' ')}`.toLowerCase();
        if (!texto.includes(termo)) return false;
      }
      return true;
    });
  }, [termoBusca, filtroRamo, filtroTribunal]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="border-b border-slate-200 pb-4 dark:border-[#1b1b22]">
        <div className="flex items-center gap-2 text-xs text-slate-500 mb-1 dark:text-[#9898a6]">
          <span>Jurisprudência dos Tribunais Superiores</span>
          <span aria-hidden="true">·</span>
          <span>Súmulas Vinculantes STF & Súmulas STJ</span>
          <span aria-hidden="true">·</span>
          <span className="font-semibold text-slate-700 dark:text-[#cfcfd8]">{concursoAtivo.sigla}</span>
        </div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-[#e6e6eb]">
          Guia de Súmulas & Jurisprudência do Edital
        </h1>
      </div>

      {/* Barra de Busca e Filtros */}
      <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-xs space-y-3 dark:bg-[#0b0b0f] dark:border-[#1b1b22]">
        <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
          {/* Busca */}
          <div className="relative flex-1 min-w-[220px]">
            <Search className="w-3.5 h-3.5 absolute left-3 top-2.5 text-slate-500 dark:text-[#9898a6]" />
            <input
              type="text"
              value={termoBusca}
              onChange={(e) => setTermoBusca(e.target.value)}
              placeholder="Buscar por súmula, número de artigo (ex.: art. 306, Tema 280, algemas)..."
              className="w-full pl-9 pr-3 py-1.5 text-xs rounded-lg border border-slate-300 focus:outline-none focus:ring-1 focus:ring-orange-600 dark:border-[#23232c]"
            />
          </div>

          {/* Filtro Ramo do Direito */}
          <div className="flex items-center gap-1.5">
            <span className="text-slate-500 text-[11px] font-semibold dark:text-[#9898a6]">Ramo:</span>
            <select
              value={filtroRamo}
              aria-label="Filtrar por ramo do direito"
              onChange={(e) => setFiltroRamo(e.target.value)}
              className="px-2.5 py-1.5 text-xs rounded-lg border border-slate-300 bg-white text-slate-800 dark:border-[#23232c] dark:bg-[#0b0b0f] dark:text-[#dcdce4]"
            >
              {ramosDisponiveis.map((ramo) => (
                <option key={ramo} value={ramo}>
                  {ramo === 'TODOS' ? 'Todos os Ramos' : ramo}
                </option>
              ))}
            </select>
          </div>

          {/* Filtro Tribunal */}
          <div className="flex items-center gap-1.5">
            <span className="text-slate-500 text-[11px] font-semibold dark:text-[#9898a6]">Tribunal:</span>
            <select
              value={filtroTribunal}
              aria-label="Filtrar por tribunal"
              onChange={(e) => setFiltroTribunal(e.target.value)}
              className="px-2.5 py-1.5 text-xs rounded-lg border border-slate-300 bg-white text-slate-800 dark:border-[#23232c] dark:bg-[#0b0b0f] dark:text-[#dcdce4]"
            >
              <option value="TODOS">STF e STJ</option>
              <option value="STF">Apenas STF</option>
              <option value="STJ">Apenas STJ</option>
            </select>
          </div>
        </div>
      </div>

      {/* Lista de Precedentes */}
      <div className="space-y-4">
        {tesesFiltradas.length === 0 ? (
          <div className="bg-white border border-slate-200 rounded-xl p-8 text-center text-xs text-slate-500 dark:bg-[#0b0b0f] dark:border-[#1b1b22] dark:text-[#9898a6]">
            Nenhuma tese encontrada para a busca especificada.
          </div>
        ) : (
          tesesFiltradas.map((tese) => (
            <div
              key={tese.id}
              className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs space-y-4 hover:border-slate-300 transition-colors dark:bg-[#0b0b0f] dark:border-[#1b1b22] dark:hover:border-[#2e2e3a]"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100 text-xs dark:border-[#1b1b22]">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-slate-900 text-sm font-sans dark:text-[#e6e6eb]">
                    {tese.identificador}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="text-slate-500 dark:text-[#9898a6]">{tese.ramoDireito}</span>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-semibold font-mono px-2 py-0.5 rounded bg-slate-100 text-slate-800 dark:bg-[#14141c] dark:text-[#dcdce4]">
                    {tese.tribunal} · {tese.tipo}
                  </span>
                </div>
              </div>

              {/* Enunciado Síntese */}
              <div className="text-xs font-bold text-slate-900 leading-snug dark:text-[#e6e6eb]">
                {tese.enunciadoResumido}
              </div>

              {/* Texto Oficial da Decisão */}
              <div className="p-3.5 bg-slate-50 rounded-lg border border-slate-200 text-xs text-slate-700 leading-relaxed font-serif dark:bg-[#101016] dark:border-[#1b1b22] dark:text-[#cfcfd8]">
                <strong className="font-sans text-slate-900 block mb-1 dark:text-[#e6e6eb]">Texto Oficial do Tribunal:</strong>
                "{tese.textoIntegral}"
              </div>

              {/* Aplicação Prática e Pegadinha */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                <div className="bg-slate-50 p-3 rounded-lg border border-slate-200 space-y-1 dark:bg-[#101016] dark:border-[#1b1b22]">
                  <strong className="text-slate-900 block font-semibold flex items-center gap-1.5 dark:text-[#e6e6eb]">
                    <Shield className="w-3.5 h-3.5 text-orange-700 dark:text-[#f97316]" />
                    Aplicação Operacional / Concurso:
                  </strong>
                  <p className="text-[11px] text-slate-600 leading-relaxed dark:text-[#b4b4c2]">
                    {tese.aplicacaoPraticaPolicial}
                  </p>
                </div>

                <div className="bg-amber-50 p-3 rounded-lg border border-amber-200 space-y-1 text-amber-950 dark:bg-amber-400/10 dark:border-amber-400/35 dark:text-[#facc15]">
                  <strong className="block font-semibold flex items-center gap-1.5 text-amber-900 dark:text-[#facc15]">
                    <AlertTriangle className="w-3.5 h-3.5 text-amber-600 dark:text-[#facc15]" />
                    Pegadinha Clássica Cebraspe / FSADU:
                  </strong>
                  <p className="text-[11px] leading-relaxed">
                    {tese.pegadinhaBanca}
                  </p>
                </div>
              </div>

              {/* Artigos Correlacionados */}
              <div className="pt-2 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-500 dark:border-[#1b1b22] dark:text-[#9898a6]">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-medium text-slate-700 dark:text-[#cfcfd8]">Dispositivos legais:</span>
                  {tese.artigosCorrelacionados.map((art, i) => (
                    <span key={i} className="bg-slate-100 text-slate-700 px-2 py-0.5 rounded font-mono dark:bg-[#14141c] dark:text-[#cfcfd8]">
                      {art}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <div className="flex items-center gap-1">
                    <span>Bancas que cobram:</span>
                    <span className="font-semibold text-slate-800 dark:text-[#dcdce4]">{tese.bancasCobradoras.join(', ')}</span>
                  </div>
                  {(() => {
                    const portalUrl = sanitizarUrlExterna(
                      tese.tribunal === 'STF'
                        ? 'https://portal.stf.jus.br/jurisprudencia/'
                        : 'https://scon.stj.jus.br/SCON/'
                    );
                    if (!portalUrl) return null;
                    return (
                      <a
                        href={portalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-semibold text-orange-700 hover:underline dark:text-[#f97316]"
                      >
                        <span>Pesquisar no {tese.tribunal}</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    );
                  })()}
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
