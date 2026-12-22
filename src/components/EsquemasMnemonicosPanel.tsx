import React from 'react';
import type { CentralEsquemasModulo } from '../data/esquemasMnemonicos';

/** Esquemas e mnemônicos da matéria inteira. Fica dentro da aula, já sob um título próprio. */
export const EsquemasMnemonicosPanel: React.FC<{ dados: CentralEsquemasModulo }> = ({ dados }) => (
  <div id="esquemas-visuais" className="space-y-8 scroll-mt-24">
    {dados.esquemas.map((esquema) => (
      <section key={esquema.id} className="space-y-3">
        <div>
          <h4 className="text-base font-bold text-slate-900">{esquema.titulo}</h4>
          <p className="text-sm text-slate-600">{esquema.subtitulo}</p>
        </div>
        <ol className="border-l-2 border-slate-300 space-y-4 pl-4">
          {esquema.etapas.map((etapa) => (
            <li key={`${etapa.badge}-${etapa.titulo}`}>
              <p className="text-sm sm:text-[15px] font-semibold text-slate-900">
                <span className={etapa.destaque ? 'text-orange-700' : 'text-slate-600'}>{etapa.badge}</span> {etapa.titulo}
              </p>
              <p className="text-sm text-slate-700 leading-relaxed mt-0.5">{etapa.detalhe}</p>
            </li>
          ))}
        </ol>
        <p className="text-sm text-slate-900 leading-relaxed">
          <strong>Regra de ouro: </strong>{esquema.regraDeOuro}
        </p>
      </section>
    ))}

    {dados.mnemonicosAvancados.length > 0 && (
      <section className="space-y-4">
        <h4 className="text-base font-bold text-slate-900">Mnemônicos da matéria</h4>
        <dl className="space-y-4">
          {dados.mnemonicosAvancados.map((m) => (
            <div key={m.sigla}>
              <dt className="text-base font-bold text-orange-700">{m.sigla}</dt>
              <dd className="text-sm sm:text-[15px] text-slate-800 leading-relaxed">
                <strong className="font-semibold">{m.titulo}. </strong>{m.expansao}
              </dd>
              <dd className="text-sm text-slate-600 leading-relaxed">{m.gatilhoProva}</dd>
              <dd className="text-sm text-slate-800 leading-relaxed border-l-2 border-amber-500 pl-3 mt-1.5">{m.alertaBanca}</dd>
            </div>
          ))}
        </dl>
      </section>
    )}
  </div>
);
