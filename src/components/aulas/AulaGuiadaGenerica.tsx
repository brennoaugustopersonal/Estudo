import React, { useState } from 'react';
import { AulaGuiadaExpansao } from '../../data/aulas/aulasGuiadasExpansao';
import { useApp } from '../../context/AppContext';
import { CheckCircle2, AlertTriangle, RotateCcw, BookOpen, ListChecks, Layers } from 'lucide-react';

interface Props {
  aula: AulaGuiadaExpansao;
}

export const AulaGuiadaGenerica: React.FC<Props> = ({ aula }) => {
  const { concluirLicao, licoesConcluidas, setAbaAtiva } = useApp();
  const [abaInterna, setAbaInterna] = useState<'teoria' | 'checklist' | 'flashcards'>('teoria');
  const [cardIdx, setCardIdx] = useState(0);
  const [virado, setVirado] = useState(false);

  const concluida = licoesConcluidas.includes(aula.id);
  const card = aula.flashcards[cardIdx] || aula.flashcards[0];

  return (
    <div className="space-y-6">
      <div className="border-b border-slate-200 pb-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 mb-1">
            <span>Unidade Pedagógica Guiada</span>
            <span aria-hidden="true">·</span>
            <span>{aula.disciplina}</span>
            <span aria-hidden="true">·</span>
            <span className="font-semibold text-slate-700">{aula.focoCarreiras}</span>
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">{aula.titulo}</h1>
          <p className="text-xs text-slate-600 mt-1 max-w-3xl">{aula.subtitulo}</p>
        </div>

        <div className="shrink-0">
          {concluida ? (
            <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-emerald-50 border border-emerald-300 text-emerald-900 text-xs font-semibold">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>Lição Concluída (+{aula.xp} XP)</span>
            </div>
          ) : (
            <button
              onClick={() => concluirLicao(aula.id, aula.titulo)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold shadow-xs transition-colors cursor-pointer"
            >
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Concluir Lição (+{aula.xp} XP)</span>
            </button>
          )}
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg text-xs font-medium">
        <button
          onClick={() => setAbaInterna('teoria')}
          className={`px-3 py-1.5 rounded-md inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
            abaInterna === 'teoria' ? 'bg-white text-slate-900 shadow-sm font-semibold' : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <BookOpen className="w-3.5 h-3.5" /> Roteiro Teórico & Pegadinhas
        </button>
        <button
          onClick={() => setAbaInterna('checklist')}
          className={`px-3 py-1.5 rounded-md inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
            abaInterna === 'checklist' ? 'bg-white text-slate-900 shadow-sm font-semibold' : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <ListChecks className="w-3.5 h-3.5" /> Checklist de Domínio
        </button>
        <button
          onClick={() => setAbaInterna('flashcards')}
          className={`px-3 py-1.5 rounded-md inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
            abaInterna === 'flashcards' ? 'bg-white text-slate-900 shadow-sm font-semibold' : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <Layers className="w-3.5 h-3.5" /> Flashcards ({aula.flashcards.length})
        </button>
      </div>

      {abaInterna === 'teoria' && (
        <div className="space-y-4">
          {aula.secoes.map((sec, idx) => (
            <div key={idx} className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs space-y-3">
              <h2 className="text-base font-bold text-slate-900">{sec.titulo}</h2>
              <p className="text-xs text-slate-700 leading-relaxed">{sec.resumo}</p>

              <ul className="space-y-1.5 pl-4 list-disc marker:text-slate-400 text-xs text-slate-700">
                {sec.pontosChave.map((pt, i) => (
                  <li key={i}>{pt}</li>
                ))}
              </ul>

              {sec.tabela && (
                <div className="overflow-x-auto border border-slate-200 rounded-lg">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="bg-slate-50 border-b border-slate-200 text-slate-700 font-semibold">
                        {sec.tabela.colunas.map((col, i) => (
                          <th key={i} className="py-2 px-3 whitespace-nowrap">{col}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {sec.tabela.linhas.map((linha, i) => (
                        <tr key={i} className="hover:bg-slate-50/60">
                          {linha.map((cel, j) => (
                            <td key={j} className="py-2 px-3 text-slate-700">{cel}</td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              <div className="bg-amber-50/80 border border-amber-200 rounded-lg p-3 text-xs flex items-start gap-2 text-amber-950">
                <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold">Pegadinha de Banca: </span>
                  {sec.pegadinha}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {abaInterna === 'checklist' && (
        <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-xs space-y-4">
          <h2 className="text-base font-bold text-slate-900">Verificação Rápida Antes de Partir para Questões</h2>
          <ul className="space-y-3 text-xs text-slate-700">
            {aula.checklistPratico.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2.5 bg-slate-50 p-3 rounded-lg border border-slate-100">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <div className="pt-2 flex justify-end">
            <button
              onClick={() => setAbaAtiva('questoes')}
              className="px-4 py-2 text-xs font-semibold text-white bg-slate-900 rounded-lg hover:bg-slate-800 transition-colors cursor-pointer"
            >
              Praticar no Banco de Questões
            </button>
          </div>
        </div>
      )}

      {abaInterna === 'flashcards' && card && (
        <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-xs max-w-2xl mx-auto space-y-5">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span>Card {cardIdx + 1} de {aula.flashcards.length}</span>
            <span className="font-semibold text-indigo-700">Recuperação Ativa</span>
          </div>

          <button
            type="button"
            onClick={() => setVirado(!virado)}
            className="w-full text-left min-h-[190px] p-6 bg-slate-50 border-2 border-dashed border-slate-300 rounded-xl flex flex-col justify-between cursor-pointer hover:bg-slate-100/70 transition-colors"
          >
            <div>
              <span className="text-xs font-semibold text-slate-400 block mb-2">
                {virado ? 'Resposta:' : 'Pergunta (clique para virar):'}
              </span>
              <p className="text-base font-semibold text-slate-900">
                {virado ? card.resposta : card.pergunta}
              </p>
            </div>
            {virado && (
              <div className="mt-4 pt-2 border-t border-slate-200 text-xs font-semibold text-indigo-900">
                Macete: {card.regra}
              </div>
            )}
          </button>

          <div className="flex items-center justify-between">
            <button
              disabled={cardIdx === 0}
              onClick={() => {
                setCardIdx(cardIdx - 1);
                setVirado(false);
              }}
              className="px-3.5 py-1.5 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-md disabled:opacity-40 cursor-pointer"
            >
              Anterior
            </button>
            <button
              onClick={() => setVirado(!virado)}
              className="px-3.5 py-1.5 text-xs font-semibold text-slate-900 bg-white border border-slate-300 hover:bg-slate-50 rounded-md inline-flex items-center gap-1.5 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Virar
            </button>
            <button
              disabled={cardIdx === aula.flashcards.length - 1}
              onClick={() => {
                setCardIdx(cardIdx + 1);
                setVirado(false);
              }}
              className="px-3.5 py-1.5 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-md disabled:opacity-40 cursor-pointer"
            >
              Próximo
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
