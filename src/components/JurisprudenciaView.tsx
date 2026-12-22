import React, { useMemo, useState } from 'react';
import { ExternalLink, Search } from 'lucide-react';
import { JURISPRUDENCIA_DATA } from '../data/jurisprudencia';

const RAMOS = [...new Set(JURISPRUDENCIA_DATA.map((t) => t.ramoDireito))].sort((a, b) => a.localeCompare(b));
const PORTAL = { STF: 'https://portal.stf.jus.br/jurisprudencia/', STJ: 'https://scon.stj.jus.br/SCON/' };
const CAMPO =
  'w-full min-h-11 px-3 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-600';
const semAcento = (texto: string) => texto.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

export const JurisprudenciaView: React.FC = () => {
  const [busca, setBusca] = useState('');
  const [ramo, setRamo] = useState('TODOS');
  const [tribunal, setTribunal] = useState('TODOS');

  const teses = useMemo(() => {
    const termos = semAcento(busca).split(/\s+/).filter(Boolean);
    return JURISPRUDENCIA_DATA.filter((t) => {
      if (ramo !== 'TODOS' && t.ramoDireito !== ramo) return false;
      if (tribunal !== 'TODOS' && t.tribunal !== tribunal) return false;
      const texto = semAcento(
        [t.identificador, t.enunciadoResumido, t.textoIntegral, t.aplicacaoPraticaPolicial, t.pegadinhaBanca, ...t.artigosCorrelacionados].join(' ')
      );
      return termos.every((termo) => texto.includes(termo));
    });
  }, [busca, ramo, tribunal]);

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">Súmulas e julgados</h1>
        <p className="text-sm text-slate-600 mt-1 max-w-2xl">
          O que STF e STJ já decidiram sobre os temas mais comuns em carreiras policiais, com a aplicação e a pegadinha de cada um.
        </p>
      </header>

      <section aria-label="Filtros" className="grid gap-3 sm:grid-cols-[2fr_1fr_1fr]">
        <label className="space-y-1.5">
          <span className="text-xs font-semibold text-slate-700">Buscar</span>
          <span className="relative block">
            <Search className="w-4 h-4 absolute left-3 top-3.5 text-slate-500" aria-hidden="true" />
            <input
              type="search"
              value={busca}
              onChange={(e) => setBusca(e.target.value)}
              placeholder="Ex.: algemas, art. 306, Tema 280"
              className={`${CAMPO} pl-9`}
            />
          </span>
        </label>
        <label className="space-y-1.5">
          <span className="text-xs font-semibold text-slate-700">Ramo</span>
          <select value={ramo} onChange={(e) => setRamo(e.target.value)} className={CAMPO}>
            <option value="TODOS">Todos</option>
            {RAMOS.map((r) => <option key={r} value={r}>{r}</option>)}
          </select>
        </label>
        <label className="space-y-1.5">
          <span className="text-xs font-semibold text-slate-700">Tribunal</span>
          <select value={tribunal} onChange={(e) => setTribunal(e.target.value)} className={CAMPO}>
            <option value="TODOS">STF e STJ</option>
            <option value="STF">STF</option>
            <option value="STJ">STJ</option>
          </select>
        </label>
      </section>

      <p role="status" className="text-sm text-slate-600">
        {teses.length === 0 ? 'Nada encontrado. Tente outra palavra ou limpe os filtros.' : `${teses.length} de ${JURISPRUDENCIA_DATA.length}`}
      </p>

      <ul className="space-y-4">
        {teses.map((tese) => {
          const repete = tese.enunciadoResumido === tese.textoIntegral;
          return (
            <li key={tese.id} className="bg-white border border-slate-200 rounded-xl p-4 sm:p-5">
              <article className="max-w-[75ch] space-y-3">
                <header>
                  <p className="text-sm text-slate-600">
                    <strong className="font-semibold text-orange-700">{tese.identificador}</strong> · {tese.ramoDireito}
                  </p>
                  <h2 className="text-base font-bold text-slate-900 leading-snug mt-1">{tese.enunciadoResumido}</h2>
                </header>
                {!repete && (
                  <div>
                    <p className="text-xs font-semibold text-slate-600">
                      {tese.resumo ? 'Resumo da decisão' : tese.tipo.startsWith('SÚMULA') ? 'Texto da súmula' : 'Tese do tribunal'}
                    </p>
                    <p className="text-sm sm:text-[15px] text-slate-800 leading-relaxed mt-0.5">{tese.textoIntegral}</p>
                  </div>
                )}
                <div>
                  <p className="text-xs font-semibold text-slate-600">Na prática</p>
                  <p className="text-sm sm:text-[15px] text-slate-800 leading-relaxed mt-0.5">{tese.aplicacaoPraticaPolicial}</p>
                </div>
                <div className="border-l-2 border-amber-500 pl-3">
                  <p className="text-xs font-semibold text-slate-600">Pegadinha</p>
                  <p className="text-sm sm:text-[15px] text-slate-800 leading-relaxed mt-0.5">{tese.pegadinhaBanca}</p>
                </div>
                <footer className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 text-xs text-slate-600">
                  <span>{tese.artigosCorrelacionados.join(' · ')}</span>
                  <a
                    href={PORTAL[tese.tribunal]}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-9 inline-flex items-center gap-1 font-semibold text-orange-700 hover:underline"
                  >
                    Pesquisar no {tese.tribunal} <ExternalLink className="w-3 h-3" aria-hidden="true" />
                  </a>
                </footer>
              </article>
            </li>
          );
        })}
      </ul>
    </div>
  );
};
