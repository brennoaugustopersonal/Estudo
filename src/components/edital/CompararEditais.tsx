import React, { useMemo, useState } from 'react';
import { ChevronDown, Search } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { CONCURSOS_DATA } from '../../data/concursos';
import { compararEditais } from '../../utils/comparacaoEditais';

const semAcento = (texto: string) => texto.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const PRIMEIROS = 12;

export const CompararEditais: React.FC = () => {
  const { concursoAtivo, setConcursoAtivoId, abrirTeoriaTopico } = useApp();
  const [busca, setBusca] = useState('');
  const [todos, setTodos] = useState(false);
  const comparados = useMemo(() => compararEditais(concursoAtivo, CONCURSOS_DATA), [concursoAtivo]);
  const termo = semAcento(busca.trim());
  const encontrados = comparados.filter(
    ({ concurso: c }) => !termo || semAcento(`${c.sigla} ${c.nome} ${c.cargo} ${c.banca}`).includes(termo)
  );
  const visiveis = todos || termo ? encontrados : encontrados.slice(0, PRIMEIROS);

  return (
    <div className="space-y-4">
      <p className="text-sm text-slate-700 max-w-[72ch]">
        Quanto de cada edital você já estuda ao se preparar para {concursoAtivo.sigla}. Abra um concurso para ver as aulas que faltam.
      </p>
      <div className="relative max-w-md">
        <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
        <input
          type="search"
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
          aria-label="Buscar concurso para comparar"
          placeholder="Concurso, cargo ou banca"
          className="w-full pl-9 pr-3 py-2 text-sm rounded-lg border border-slate-300 focus:outline-none focus:ring-1 focus:ring-slate-900"
        />
      </div>
      {encontrados.length === 0 && <p className="text-sm text-slate-600">Nenhum concurso com esse nome.</p>}
      <ul className="bg-white border border-slate-200 rounded-xl divide-y divide-slate-100">
        {visiveis.map(({ concurso, total, emComum, percentual, falta }) => (
          <li key={concurso.id}>
            <details className="group">
              <summary className="list-none [&::-webkit-details-marker]:hidden px-4 sm:px-5 py-3.5 grid grid-cols-[minmax(0,1fr)_auto_auto] items-center gap-x-4 cursor-pointer">
                <span className="min-w-0">
                  <span className="block text-sm font-semibold text-slate-900">{concurso.sigla}</span>
                  <span className="block text-xs text-slate-600">{concurso.cargo} · {concurso.banca}</span>
                </span>
                <span className="w-24 sm:w-40 text-right">
                  <span className="block text-sm font-bold text-slate-900 tabular-nums">{percentual}%</span>
                  <span className="block w-full bg-slate-200 h-1.5 rounded-full overflow-hidden mt-1">
                    <span className="block h-full rounded-full bg-emerald-600" style={{ width: `${percentual}%` }} />
                  </span>
                </span>
                <ChevronDown className="w-4 h-4 text-slate-600 group-open:rotate-180 transition-transform" />
              </summary>
              <div className="px-4 sm:px-5 pb-4 space-y-3 text-xs text-slate-700">
                <p>
                  {emComum} de {total} tópicos usam aulas que já estão no seu edital.
                  {falta.length === 0 && ' Nenhuma aula nova.'}
                </p>
                {falta.map(({ disciplina, aulas }) => (
                  <div key={disciplina}>
                    <h3 className="font-semibold text-slate-900">{disciplina}</h3>
                    <ul className="mt-1 space-y-1">
                      {aulas.map((aula) => (
                        <li key={aula.aulaId}>
                          <button
                            type="button"
                            onClick={() => abrirTeoriaTopico(aula.moduloId, aula.aulaId)}
                            className="text-left text-orange-700 hover:underline py-0.5 cursor-pointer"
                          >
                            {aula.titulo}
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
                <button
                  type="button"
                  onClick={() => setConcursoAtivoId(concurso.id)}
                  className="px-3 py-2 font-semibold text-slate-800 border border-slate-300 rounded-lg hover:bg-slate-50 cursor-pointer"
                >
                  Estudar para {concurso.sigla}
                </button>
              </div>
            </details>
          </li>
        ))}
      </ul>
      {!todos && !termo && encontrados.length > PRIMEIROS && (
        <button
          type="button"
          onClick={() => setTodos(true)}
          className="px-3 py-2 text-xs font-semibold text-slate-800 border border-slate-300 rounded-lg hover:bg-slate-50 cursor-pointer"
        >
          Mostrar os {encontrados.length} concursos
        </button>
      )}
    </div>
  );
};
