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
    <div className="bg-slate-50 rounded-xl border border-slate-200 overflow-hidden text-xs">
      <div className="p-4 space-y-3">
        <div className="flex flex-wrap items-center gap-1.5">
          <span
            className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-[10px] font-bold border ${
              comentario.tipoProcedencia === 'REAL'
                ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                : comentario.tipoProcedencia === 'ADAPTADA'
                ? 'bg-amber-50 text-amber-800 border-amber-200'
                : 'bg-indigo-50 text-indigo-700 border-indigo-200'
            }`}
          >
            <ShieldCheck className="w-3 h-3" />
            {rotulosProcedencia[comentario.tipoProcedencia]}
          </span>
          <span className="text-[10px] text-slate-500">
            {questao.disciplinaNome} · {questao.topicoNome}
          </span>
        </div>

        <div>
          <span className="font-bold text-slate-900 flex items-center gap-1.5 mb-1">
            <BookOpenCheck className="w-3.5 h-3.5 text-slate-500" />
            Fundamentação
          </span>
          <p className="text-slate-700 whitespace-pre-line leading-relaxed">
            {comentario.fundamentacao}
          </p>
        </div>

        {comentario.planoAcao && (
          <div className="bg-white border border-indigo-100 rounded-lg p-3 space-y-1.5">
            <span className="font-bold text-indigo-950 flex items-center gap-1.5">
              <Target className="w-3.5 h-3.5 text-indigo-600" />
              Plano de correção: {comentario.planoAcao.titulo}
            </span>
            <p className="text-slate-700 leading-relaxed">{comentario.planoAcao.acaoImediata}</p>
            <p className="text-[11px] text-indigo-800 leading-relaxed">
              <strong>Revisão:</strong> {comentario.planoAcao.focoRevisao}
            </p>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <div className="bg-white p-3 rounded-lg border border-slate-100">
            <strong className="text-slate-900 block mb-1">Conceito decisivo</strong>
            <span className="text-slate-600 leading-relaxed">{comentario.conceitoChave}</span>
          </div>
          <div className="bg-white p-3 rounded-lg border border-slate-100">
            <strong className="text-slate-900 block mb-1">Padrão de cobrança</strong>
            <span className="text-slate-600 leading-relaxed">{comentario.padraoCobranca}</span>
          </div>
          <div className="bg-white p-3 rounded-lg border border-slate-100">
            <strong className="text-slate-900 flex items-center gap-1 mb-1">
              <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />
              Armadilha da banca
            </strong>
            <span className="text-slate-600 leading-relaxed">{comentario.armadilhaIdentificada}</span>
            {comentario.padraoErroExplorado !== comentario.armadilhaIdentificada && (
              <p className="text-[11px] text-slate-500 mt-1.5">
                <strong>Erro explorado:</strong> {comentario.padraoErroExplorado}
              </p>
            )}
          </div>
          <div className="bg-white p-3 rounded-lg border border-slate-100">
            <strong className="text-slate-900 flex items-center gap-1 mb-1">
              <Route className="w-3.5 h-3.5 text-emerald-600" />
              Estratégia de resolução
            </strong>
            <span className="text-slate-600 leading-relaxed">{comentario.estrategiaResolucao}</span>
          </div>
        </div>

        {comentario.justificativas.length > 0 && (
          <div className="bg-white rounded-lg border border-slate-100">
            <button
              type="button"
              onClick={() => setMostrarJustificativas((prev) => !prev)}
              aria-expanded={mostrarJustificativas}
              className="w-full cursor-pointer px-3 py-2.5 font-bold text-slate-900 flex items-center justify-between text-left"
            >
              <span className="flex items-center gap-1.5">
                <Lightbulb className="w-3.5 h-3.5 text-amber-600" />
                Análise alternativa por alternativa
              </span>
              <span className="text-[10px] text-slate-500">
                {mostrarJustificativas ? 'ocultar' : 'abrir'}
              </span>
            </button>
            {mostrarJustificativas && (
              <div className="px-3 pb-3 space-y-1.5 border-t border-slate-100 pt-2">
                {comentario.justificativas.map((item) => (
                  <div key={item.letra} className="text-[11px] text-slate-700 bg-slate-50 p-2.5 rounded border border-slate-100">
                    <strong className="text-slate-900">{item.letra}: </strong>
                    {item.texto}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      <div className="px-4 py-3 bg-white border-t border-slate-200 flex flex-wrap items-center justify-between gap-2">
        <span className="text-[11px] text-slate-500">
          Fonte/procedência: <strong className="text-slate-700">{comentario.fonteNome}</strong>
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
              className="px-3 py-1.5 text-[11px] font-semibold text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg transition-colors cursor-pointer"
            >
              Praticar este tema
            </button>
            {fonteSegura && (
              <a
                href={fonteSegura}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-3 py-1.5 text-[11px] font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors"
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
