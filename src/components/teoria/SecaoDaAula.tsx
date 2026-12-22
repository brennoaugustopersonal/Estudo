import React, { useState } from 'react';
import { Highlighter } from 'lucide-react';
import type { TopicoTeoriaItem } from '../../data/teoriaCompleta';
import { ESTILOS_GRIFO, type CorMarcaTexto } from '../../hooks/useTheoryAnnotations';
import { TextoDaAula } from './TextoDaAula';

const CORES: CorMarcaTexto[] = ['amarelo', 'verde', 'azul', 'rosa', 'nenhuma'];

interface Props {
  indice: number;
  secao: NonNullable<TopicoTeoriaItem['secoesDoutrina']>[number];
  cor: CorMarcaTexto;
  onGrifar: (cor: CorMarcaTexto) => void;
}

export const SecaoDaAula: React.FC<Props> = ({ indice, secao, cor, onGrifar }) => {
  const [paletaAberta, setPaletaAberta] = useState(false);
  return (
    <section id={`secao-aula-${indice}`} className={`space-y-3 scroll-mt-24 ${ESTILOS_GRIFO[cor].classeSecao}`}>
      <div className="flex items-start justify-between gap-2">
        <h3 className="text-lg font-bold text-slate-900 leading-snug">
          {indice + 1}. {secao.titulo}
        </h3>
        <button
          type="button"
          aria-expanded={paletaAberta}
          aria-label={`Grifar a parte ${indice + 1}`}
          title="Grifar esta parte"
          onClick={() => setPaletaAberta((v) => !v)}
          className="shrink-0 w-9 h-9 -mt-1 grid place-items-center rounded-lg text-slate-500 hover:bg-slate-100 cursor-pointer print:hidden"
        >
          <Highlighter className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>
      {paletaAberta && (
        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Cor do grifo">
          {CORES.map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={c === cor}
              onClick={() => {
                onGrifar(c);
                setPaletaAberta(false);
              }}
              className={`min-h-9 px-2.5 rounded-lg border text-xs font-medium text-slate-800 inline-flex items-center gap-1.5 cursor-pointer ${
                c === cor ? 'border-slate-900' : 'border-slate-200 hover:border-slate-400'
              }`}
            >
              <span aria-hidden="true" className={`w-3.5 h-3.5 rounded-full ${ESTILOS_GRIFO[c].swatch}`} />
              {ESTILOS_GRIFO[c].label}
            </button>
          ))}
        </div>
      )}
      <TextoDaAula texto={secao.conteudo} />
      {!!secao.pontosChave?.length && (
        <ul className="border-l-2 border-orange-600 pl-4 space-y-1.5">
          {secao.pontosChave.map((ponto) => (
            <li key={ponto} className="text-sm text-slate-800 leading-relaxed">
              {ponto}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
};
