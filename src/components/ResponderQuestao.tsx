import React, { useRef, useState } from 'react';
import type { Questao, TentativaRegistro } from '../types';
import { AlternativasCorrigidas, EnunciadoQuestao, TextoProva } from './QuestaoConteudo';
import { QuestionExplanation } from './QuestionExplanation';

export interface RespostaDada {
  letra: string;
  acertou: boolean;
  segundos: number;
}

interface Props {
  questao: Questao;
  tipoErro?: TentativaRegistro['tipoErro'];
  onResponder?: (resposta: RespostaDada) => void;
  /** Aparece depois do comentário, já com a resposta conhecida. */
  children?: (resposta: RespostaDada) => React.ReactNode;
}

/** O gabarito e o comentário só aparecem depois que o aluno marca uma alternativa. Use `key` por questão. */
export const ResponderQuestao: React.FC<Props> = ({ questao, tipoErro, onResponder, children }) => {
  const inicio = useRef(Date.now());
  const [resposta, setResposta] = useState<RespostaDada | null>(null);

  const responder = (letra: string) => {
    const dada = {
      letra,
      acertou: letra.toUpperCase() === questao.gabaritoOficial.toUpperCase(),
      segundos: Math.min(600, Math.max(1, Math.round((Date.now() - inicio.current) / 1000))),
    };
    setResposta(dada);
    onResponder?.(dada);
  };

  return (
    <div className="space-y-4">
      <EnunciadoQuestao questao={questao} recolherTexto />
      {!resposta ? (
        <div className="space-y-2" role="group" aria-label="Alternativas">
          {questao.alternativas?.map((alt) => (
            <button
              key={alt.letra}
              type="button"
              onClick={() => responder(alt.letra)}
              className="w-full min-h-11 text-left flex items-start gap-2.5 p-3 rounded-lg border border-slate-200 bg-white text-sm text-slate-800 leading-relaxed hover:border-slate-400 transition-colors cursor-pointer"
            >
              <strong className="shrink-0">{alt.letra}</strong>
              <span className="min-w-0 wrap-anywhere"><TextoProva texto={alt.textoMarcado ?? alt.texto} /></span>
            </button>
          ))}
        </div>
      ) : (
        <>
          <p role="status" className={`text-base font-bold ${resposta.acertou ? 'text-emerald-700' : 'text-rose-700'}`}>
            {resposta.acertou ? 'Você acertou.' : `Você errou. O gabarito é ${questao.gabaritoOficial}.`}
          </p>
          <AlternativasCorrigidas questao={questao} resposta={resposta.letra} />
          <QuestionExplanation questao={questao} tipoErro={resposta.acertou ? undefined : tipoErro} compact />
          {children?.(resposta)}
        </>
      )}
    </div>
  );
};
