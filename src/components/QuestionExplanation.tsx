import React, { useState } from 'react';
import { Questao, TentativaRegistro } from '../types';
import { montarComentarioPedagogico } from '../utils/questionPedagogy';
import { sanitizarUrlExterna } from '../utils/urlSecurity';
import { useApp } from '../context/AppContext';
import {
  AlertTriangle,
  BookOpenCheck,
  ExternalLink,
  Lightbulb,
  Route,
  ShieldCheck,
  Target,
} from 'lucide-react';

interface QuestionExplanationProps {
  questao: Questao;
  tipoErro?: TentativaRegistro['tipoErro'];
  compact?: boolean;
  mostrarAcoes?: boolean;
}

const rotulosProcedencia: Record<Questao['tipo'], string> = {
  REAL: 'Questão real catalogada',
  ADAPTADA: 'Questão adaptada — não é transcrição oficial',
  INEDITA: 'Questão inédita calibrada',
};

export const QuestionExplanation: React.FC<QuestionExplanationProps> = ({
  questao,
  tipoErro,
  compact = false,
  mostrarAcoes = true,
}) => {
  const { abrirQuestoesComFiltro } = useApp();
  const [mostrarJustificativas, setMostrarJustificativas] = useState(!compact);
  const comentario = montarComentarioPedagogico(questao, tipoErro);
  const fonteSegura = sanitizarUrlExterna(comentario.fonteOficialUrl);

  return (
    <div className="bg-slate-50 rounded-xl border border-slate-200 overflow-hidden text-xs dark:bg-[#101016] dark:border-[#1b1b22]">
      <div className="p-4 space-y-3">
        <div className="flex flex-wrap items-center gap-1.5">
          <span
            className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-[10px] font-bold border ${
              comentario.tipoProcedencia === 'REAL'
                ? 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-500/12 dark:text-emerald-300 dark:border-emerald-500/35'
                : comentario.tipoProcedencia === 'ADAPTADA'
                ? 'bg-amber-50 text-amber-800 border-amber-200 dark:bg-amber-400/10 dark:text-[#facc15] dark:border-amber-400/35'
                : 'bg-orange-50 text-orange-700 border-orange-200 dark:bg-orange-500/12 dark:text-[#f97316] dark:border-orange-500/35'
            }`}
          >
            <ShieldCheck className="w-3 h-3" />
            {rotulosProcedencia[comentario.tipoProcedencia]}
          </span>
          <span className="text-[10px] text-slate-500 dark:text-[#9898a6]">
            {questao.disciplinaNome} · {questao.topicoNome}
          </span>
        </div>

        <div>
          <span className="font-bold text-slate-900 flex items-center gap-1.5 mb-1 dark:text-[#e6e6eb]">
            <BookOpenCheck className="w-3.5 h-3.5 text-slate-500 dark:text-[#9898a6]" />
            Fundamentação
          </span>
          <p className="text-slate-700 whitespace-pre-line leading-relaxed dark:text-[#cfcfd8]">
            {comentario.fundamentacao}
          </p>
        </div>

        {comentario.planoAcao && (
          <div className="bg-white border border-orange-100 rounded-lg p-3 space-y-1.5 dark:bg-[#0b0b0f] dark:border-orange-500/35">
            <span className="font-bold text-orange-950 dark:text-orange-300 flex items-center gap-1.5">
              <Target className="w-3.5 h-3.5 text-orange-600 dark:text-[#f97316]" />
              Plano de correção: {comentario.planoAcao.titulo}
            </span>
            <p className="text-slate-700 leading-relaxed dark:text-[#cfcfd8]">{comentario.planoAcao.acaoImediata}</p>
            <p className="text-[11px] text-orange-800 leading-relaxed dark:text-[#f97316]">
              <strong>Revisão:</strong> {comentario.planoAcao.focoRevisao}
            </p>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <div className="bg-white p-3 rounded-lg border border-slate-100 dark:bg-[#0b0b0f] dark:border-[#1b1b22]">
            <strong className="text-slate-900 block mb-1 dark:text-[#e6e6eb]">Conceito decisivo</strong>
            <span className="text-slate-600 leading-relaxed dark:text-[#b4b4c2]">{comentario.conceitoChave}</span>
          </div>
          <div className="bg-white p-3 rounded-lg border border-slate-100 dark:bg-[#0b0b0f] dark:border-[#1b1b22]">
            <strong className="text-slate-900 block mb-1 dark:text-[#e6e6eb]">Padrão de cobrança</strong>
            <span className="text-slate-600 leading-relaxed dark:text-[#b4b4c2]">{comentario.padraoCobranca}</span>
          </div>
          <div className="bg-white p-3 rounded-lg border border-slate-100 dark:bg-[#0b0b0f] dark:border-[#1b1b22]">
            <strong className="text-slate-900 flex items-center gap-1 mb-1 dark:text-[#e6e6eb]">
              <AlertTriangle className="w-3.5 h-3.5 text-amber-600 dark:text-[#facc15]" />
              Armadilha da banca
            </strong>
            <span className="text-slate-600 leading-relaxed dark:text-[#b4b4c2]">{comentario.armadilhaIdentificada}</span>
            {comentario.padraoErroExplorado !== comentario.armadilhaIdentificada && (
              <p className="text-[11px] text-slate-500 mt-1.5 dark:text-[#9898a6]">
                <strong>Erro explorado:</strong> {comentario.padraoErroExplorado}
              </p>
            )}
          </div>
          <div className="bg-white p-3 rounded-lg border border-slate-100 dark:bg-[#0b0b0f] dark:border-[#1b1b22]">
            <strong className="text-slate-900 flex items-center gap-1 mb-1 dark:text-[#e6e6eb]">
              <Route className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-300" />
              Estratégia de resolução
            </strong>
            <span className="text-slate-600 leading-relaxed dark:text-[#b4b4c2]">{comentario.estrategiaResolucao}</span>
          </div>
        </div>

        {comentario.justificativas.length > 0 && (
          <div className="bg-white rounded-lg border border-slate-100 dark:bg-[#0b0b0f] dark:border-[#1b1b22]">
            <button
              type="button"
              onClick={() => setMostrarJustificativas((prev) => !prev)}
              aria-expanded={mostrarJustificativas}
              className="w-full cursor-pointer px-3 py-2.5 font-bold text-slate-900 flex items-center justify-between text-left dark:text-[#e6e6eb]"
            >
              <span className="flex items-center gap-1.5">
                <Lightbulb className="w-3.5 h-3.5 text-amber-600 dark:text-[#facc15]" />
                Análise alternativa por alternativa
              </span>
              <span className="text-[10px] text-slate-500 dark:text-[#9898a6]">
                {mostrarJustificativas ? 'ocultar' : 'abrir'}
              </span>
            </button>
            {mostrarJustificativas && (
              <div className="px-3 pb-3 space-y-1.5 border-t border-slate-100 pt-2 dark:border-[#1b1b22]">
                {comentario.justificativas.map((item) => (
                  <div key={item.letra} className="text-[11px] text-slate-700 bg-slate-50 p-2.5 rounded border border-slate-100 dark:text-[#cfcfd8] dark:bg-[#101016] dark:border-[#1b1b22]">
                    <strong className="text-slate-900 dark:text-[#e6e6eb]">{item.letra}: </strong>
                    {item.texto}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      <div className="px-4 py-3 bg-white border-t border-slate-200 flex flex-wrap items-center justify-between gap-2 dark:bg-[#0b0b0f] dark:border-[#1b1b22]">
        <span className="text-[11px] text-slate-500 dark:text-[#9898a6]">
          Fonte/procedência: <strong className="text-slate-700 dark:text-[#cfcfd8]">{comentario.fonteNome}</strong>
        </span>
        {mostrarAcoes && (
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() =>
                abrirQuestoesComFiltro({
                  concursoId: 'TODOS',
                  disciplinaId: questao.disciplinaId,
                  busca: questao.topicoNome,
                })
              }
              className="px-3 py-1.5 text-[11px] font-semibold text-white bg-orange-600 hover:bg-orange-700 rounded-lg transition-colors cursor-pointer"
            >
              Praticar este tema
            </button>
            {fonteSegura && (
              <a
                href={fonteSegura}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-3 py-1.5 text-[11px] font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors dark:text-[#cfcfd8] dark:bg-[#14141c] dark:hover:bg-[#23232c]"
              >
                Fonte <ExternalLink className="w-3 h-3" />
              </a>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
