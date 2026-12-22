import React, { useMemo } from 'react';
import { formatarAula } from '../../utils/formatarAula';

export const TextoDaAula: React.FC<{ texto: string; destaque?: boolean }> = ({ texto, destaque }) => {
  const blocos = useMemo(() => formatarAula(texto), [texto]);
  const corpo = destaque
    ? 'text-base sm:text-lg text-slate-900 leading-relaxed'
    : 'text-[15px] sm:text-base text-slate-800 leading-7';
  return (
    <div className="space-y-3">
      {blocos.map((bloco, i) =>
        bloco.tipo === 'lista' ? (
          <ol key={i} className={`list-decimal pl-6 space-y-2 marker:font-semibold marker:text-slate-500 ${corpo}`}>
            {bloco.itens.map((item, j) => (
              <li key={j} className="pl-1">{item}</li>
            ))}
          </ol>
        ) : (
          <p key={i} className={`whitespace-pre-line ${corpo}`}>{bloco.texto}</p>
        )
      )}
    </div>
  );
};
