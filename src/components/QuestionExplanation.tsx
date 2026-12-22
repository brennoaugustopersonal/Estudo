import React, { useState } from 'react';
import { AlertTriangle, BookOpenCheck, ChevronDown, ExternalLink, Lightbulb, Scale, Target } from 'lucide-react';
import type { Questao, TentativaRegistro } from '../types';
import { useApp } from '../context/AppContext';
import { aulaDoTopico, topicosDaAula } from '../utils/indiceTeoria';
import { montarComentarioPedagogico } from '../utils/questionPedagogy';
import { sanitizarUrlExterna } from '../utils/urlSecurity';

interface QuestionExplanationProps {
  questao: Questao;
  tipoErro?: TentativaRegistro['tipoErro'];
  compact?: boolean;
  mostrarAcoes?: boolean;
}

export const QuestionExplanation: React.FC<QuestionExplanationProps> = ({
  questao,
  tipoErro,
  compact = false,
  mostrarAcoes = true,
}) => {
  const { abrirQuestoesComFiltro, abrirTeoriaTopico } = useApp();
  const [mostrarJustificativas, setMostrarJustificativas] = useState(!compact);
  const comentario = montarComentarioPedagogico(questao, tipoErro);
  const fonteSegura = sanitizarUrlExterna(comentario.fonteOficialUrl);
  const aula = aulaDoTopico(questao.topicoId);

  return (
    <div className="bg-slate-50 rounded-xl border border-slate-200 overflow-hidden text-sm dark:bg-[#101016] dark:border-[#1b1b22]">
      <div className="p-4 space-y-4">
        {comentario.avisoAtualizacao && (
          <div className="flex gap-2.5 bg-amber-50 border border-amber-200 rounded-lg p-3 text-amber-950 dark:bg-amber-400/10 dark:border-amber-400/35 dark:text-[#facc15]">
            <Scale className="w-4 h-4 mt-0.5 shrink-0" aria-hidden="true" />
            <p className="leading-relaxed">
              <strong>A regra mudou desde {questao.ano}.</strong> {comentario.avisoAtualizacao}
            </p>
          </div>
        )}

        <div>
          <h3 className="font-bold text-slate-900 flex items-center gap-1.5 mb-1.5 dark:text-[#e6e6eb]">
            <BookOpenCheck className="w-4 h-4 text-slate-500 dark:text-[#9898a6]" aria-hidden="true" />
            Comentário
          </h3>
          {questao.assunto && (
            <p className="text-xs text-slate-500 mb-1.5 dark:text-[#9898a6]">Assunto: {questao.assunto}</p>
          )}
          <p className="text-slate-800 whitespace-pre-line leading-relaxed max-w-[75ch] dark:text-[#dcdce4]">
            {comentario.fundamentacao}
          </p>
        </div>

        {comentario.destaques.length > 0 && (
          <dl className="grid gap-x-6 gap-y-3 sm:grid-cols-2 border-t border-slate-200 pt-3 dark:border-[#1b1b22]">
            {comentario.destaques.map(({ rotulo, texto }) => (
              <div key={rotulo}>
                <dt className="font-semibold text-slate-900 dark:text-[#e6e6eb]">{rotulo}</dt>
                <dd className="text-slate-700 leading-relaxed dark:text-[#b4b4c2]">{texto}</dd>
              </div>
            ))}
          </dl>
        )}

        {comentario.planoAcao && (
          <div className="border-t border-slate-200 pt-3 space-y-1 dark:border-[#1b1b22]">
            <h3 className="font-semibold text-slate-900 flex items-center gap-1.5 dark:text-[#e6e6eb]">
              <Target className="w-4 h-4 text-orange-600 dark:text-[#f97316]" aria-hidden="true" />
              {comentario.planoAcao.titulo}
            </h3>
            <p className="text-slate-700 leading-relaxed dark:text-[#cfcfd8]">{comentario.planoAcao.acaoImediata}</p>
            <p className="text-slate-700 leading-relaxed dark:text-[#cfcfd8]">{comentario.planoAcao.focoRevisao}</p>
          </div>
        )}

        {comentario.justificativas.length > 0 && (
          <div className="border-t border-slate-200 pt-1 dark:border-[#1b1b22]">
            <button
              type="button"
              onClick={() => setMostrarJustificativas((prev) => !prev)}
              aria-expanded={mostrarJustificativas}
              className="w-full min-h-11 cursor-pointer font-semibold text-slate-900 flex items-center justify-between text-left dark:text-[#e6e6eb]"
            >
              <span className="flex items-center gap-1.5">
                <Lightbulb className="w-4 h-4 text-amber-600 dark:text-[#facc15]" aria-hidden="true" />
                Por que as outras não servem
              </span>
              <ChevronDown
                className={`w-4 h-4 transition-transform ${mostrarJustificativas ? 'rotate-180' : ''}`}
                aria-hidden="true"
              />
            </button>
            {mostrarJustificativas && (
              <ul className="space-y-2 pb-1">
                {comentario.justificativas.map((item) => (
                  <li key={item.letra} className="flex gap-2 text-slate-700 leading-relaxed dark:text-[#cfcfd8]">
                    <strong className="text-slate-900 dark:text-[#e6e6eb]">{item.letra}</strong>
                    <span>{item.texto}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </div>

      <div className="px-4 py-3 bg-white border-t border-slate-200 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 dark:bg-[#0b0b0f] dark:border-[#1b1b22]">
        <span className="text-xs text-slate-500 min-w-0 break-words dark:text-[#9898a6]">
          {questao.tipo === 'REAL' ? 'Prova: ' : 'Base: '}
          {fonteSegura ? (
            <a
              href={fonteSegura}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-medium text-slate-700 underline underline-offset-2 hover:text-slate-900 dark:text-[#cfcfd8]"
            >
              {comentario.fonteNome} <ExternalLink className="w-3 h-3 shrink-0" aria-hidden="true" />
            </a>
          ) : (
            <span className="text-slate-700 dark:text-[#cfcfd8]">{comentario.fonteNome}</span>
          )}
        </span>
        {mostrarAcoes && (
          <div className="flex flex-wrap items-center gap-2 print:hidden">
            {aula && (
              <button
                type="button"
                onClick={() => abrirTeoriaTopico(aula.moduloId, aula.topicoId)}
                className="min-h-10 px-3 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer dark:text-[#cfcfd8] dark:bg-[#14141c] dark:hover:bg-[#23232c]"
              >
                Estudar a teoria
              </button>
            )}
            <button
              type="button"
              onClick={() =>
                abrirQuestoesComFiltro({
                  disciplinaId: aula ? undefined : questao.disciplinaId,
                  topicosIds: aula ? topicosDaAula(aula.topicoId) : [questao.topicoId],
                  topicoNome: aula?.titulo ?? questao.topicoNome,
                })
              }
              className="min-h-10 px-3 text-xs font-semibold text-white bg-orange-600 hover:bg-orange-700 rounded-lg transition-colors cursor-pointer"
            >
              Mais questões do tema
            </button>
          </div>
        )}
      </div>
      {questao.foiAnulada && (
        <p className="px-4 py-3 border-t border-slate-200 text-xs text-slate-700 flex items-center gap-1.5 dark:border-[#1b1b22] dark:text-[#cfcfd8]">
          <AlertTriangle className="w-3.5 h-3.5 text-amber-600" aria-hidden="true" />
          Questão anulada pela banca{questao.motivoAnulacao ? `: ${questao.motivoAnulacao}` : '.'}
        </p>
      )}
    </div>
  );
};
