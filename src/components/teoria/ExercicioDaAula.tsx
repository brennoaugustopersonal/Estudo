import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import type { TopicoTeoriaItem } from '../../data/teoriaCompleta';

type Exercicios = NonNullable<TopicoTeoriaItem['miniQuizFixacao']>;

export const ExercicioDaAula: React.FC<{ aulaId: string; titulo: string; exercicios: Exercicios }> = ({ aulaId, titulo, exercicios }) => {
  const { creditarUmaVez } = useApp();
  const [respostas, setRespostas] = useState<Record<number, number>>({});
  const respondidas = Object.keys(respostas).length;
  const acertos = exercicios.filter((ex, i) => respostas[i] === ex.corretaIndex).length;

  const responder = (indice: number, opcao: number) => {
    if (respostas[indice] !== undefined) return;
    setRespostas((prev) => ({ ...prev, [indice]: opcao }));
    if (opcao === exercicios[indice].corretaIndex) creditarUmaVez(15, `Exercício ${indice + 1}: ${titulo}`);
  };

  return (
    <section id="exercicio-aula" className="border-t border-slate-200 pt-6 space-y-4 scroll-mt-24">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="text-lg font-bold text-slate-900">Teste o que você leu</h3>
        {respondidas > 0 && (
          <p className="text-sm text-slate-600 tabular-nums" role="status">
            {acertos} de {respondidas} {respondidas === 1 ? 'certa' : 'certas'}
          </p>
        )}
      </div>
      <ol className="space-y-5">
        {exercicios.map((ex, i) => {
          const escolhida = respostas[i];
          const respondida = escolhida !== undefined;
          return (
            <li key={`${aulaId}-${i}`} className="space-y-2.5">
              <p className="text-sm sm:text-[15px] font-semibold text-slate-900 leading-relaxed">
                {i + 1}. {ex.pergunta}
              </p>
              <div className="space-y-2" role="group" aria-label={`Alternativas do exercício ${i + 1}`}>
                {ex.opcoes.map((opcao, j) => {
                  const estilo = !respondida
                    ? 'border-slate-200 bg-white text-slate-800 hover:border-slate-400'
                    : j === ex.corretaIndex
                      ? 'border-emerald-500 bg-emerald-50 text-emerald-950 font-semibold'
                      : j === escolhida
                        ? 'border-rose-400 bg-rose-50 text-rose-950'
                        : 'border-slate-200 text-slate-600';
                  return (
                    <button
                      key={j}
                      type="button"
                      disabled={respondida}
                      onClick={() => responder(i, j)}
                      className={`w-full min-h-11 text-left px-3.5 py-2.5 rounded-lg border text-sm leading-relaxed transition-colors cursor-pointer disabled:cursor-default ${estilo}`}
                    >
                      <span className="font-bold mr-2">{String.fromCharCode(65 + j)}</span>
                      {opcao}
                    </button>
                  );
                })}
              </div>
              {respondida && (
                <p className="text-sm text-slate-700 leading-relaxed" role="status">
                  <strong className="text-slate-900">{escolhida === ex.corretaIndex ? 'Certo. ' : 'Errado. '}</strong>
                  {ex.explicacao}
                </p>
              )}
            </li>
          );
        })}
      </ol>
      {respondidas === exercicios.length && acertos < exercicios.length && (
        <button
          type="button"
          onClick={() => setRespostas({})}
          className="min-h-11 px-4 text-sm font-semibold text-slate-800 border border-slate-300 rounded-lg hover:bg-slate-50 cursor-pointer"
        >
          Tentar de novo
        </button>
      )}
    </section>
  );
};
