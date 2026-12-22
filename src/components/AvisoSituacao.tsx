import React from 'react';
import { ExternalLink } from 'lucide-react';
import type { Concurso } from '../types';

/** Aviso de concurso suspenso, já realizado ou sem edital publicado. */
export const AvisoSituacao: React.FC<{ situacao: Concurso['situacao']; className?: string }> = ({ situacao, className = '' }) =>
  situacao ? (
    <div
      role="note"
      className={`border-amber-200 bg-amber-50 text-xs leading-relaxed text-amber-900 dark:border-amber-400/25 dark:bg-amber-400/10 dark:text-[#facc15] ${className}`}
    >
      <strong className="font-semibold">{situacao.rotulo}. </strong>
      {situacao.texto}
      {situacao.fonteUrl && (
        <>
          {' '}
          <a
            href={situacao.fonteUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-semibold underline underline-offset-2"
          >
            {situacao.fonteNome ?? 'Ver a fonte'} <ExternalLink className="w-3 h-3 shrink-0" />
          </a>
        </>
      )}
    </div>
  ) : null;
