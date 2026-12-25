import React from 'react';
import { Check, FileCheck2, X } from 'lucide-react';
import type { Questao } from '../types';
import { trechosSublinhados } from '../utils/sublinhado';

/** Texto de prova com os trechos que o caderno oficial sublinha. */
export const TextoProva: React.FC<{ texto: string }> = ({ texto }) => (
  <>
    {trechosSublinhados(texto).map((trecho, i) =>
      i % 2 ? (
        <u key={i} className="decoration-2 underline-offset-4">
          {trecho}
        </u>
      ) : (
        trecho
      )
    )}
  </>
);

const TAMANHOS = {
  sm: { texto: 'text-sm', enunciado: 'text-sm' },
  md: { texto: 'text-sm sm:text-[15px]', enunciado: 'text-[15px] sm:text-base' },
};

const celulas = (linha: string) => linha.split('|').slice(1, -1).map((c) => c.trim());

/** Tabela do caderno, escrita no enunciado como linhas `| a | b |`. */
const TabelaProva: React.FC<{ linhas: string[] }> = ({ linhas }) => {
  const [cabeca, ...corpo] = linhas.filter((l) => !/^[|\s:-]+$/.test(l)).map(celulas);
  return (
    <div className="my-3 overflow-x-auto whitespace-normal">
      <table className="text-sm border-collapse tabular-nums">
        <thead>
          <tr>
            {cabeca.map((c, i) => (
              <th key={i} scope="col" className="border border-slate-300 bg-slate-50 px-3 py-1.5 text-left font-semibold dark:border-[#2e2e3a] dark:bg-[#101016]">
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {corpo.map((linha, i) => (
            <tr key={i}>
              {linha.map((c, j) => (
                <td key={j} className="border border-slate-300 px-3 py-1.5 font-normal dark:border-[#2e2e3a]">
                  {c}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

/** Enunciado ou texto de apoio, com tabelas e sublinhados do caderno. */
const BlocosProva: React.FC<{ texto: string }> = ({ texto }) => (
  <>
    {texto.split(/\n*((?:^\|.*\|$\n?)+)\n*/m).map((bloco, i) =>
      i % 2 ? <TabelaProva key={i} linhas={bloco.trim().split('\n')} /> : <TextoProva key={i} texto={bloco} />
    )}
  </>
);

/** Texto de apoio, figura e enunciado, iguais em todas as telas que mostram questões. */
export const EnunciadoQuestao: React.FC<{
  questao: Pick<Questao, 'textoBase' | 'textoBaseMarcado' | 'imagemBaseUrl' | 'imagemBaseAlt' | 'enunciado' | 'enunciadoMarcado'>;
  tamanho?: keyof typeof TAMANHOS;
  /** Substitui o tamanho padrão do enunciado (controle de fonte da tela cheia). */
  classeEnunciado?: string;
  recolherTexto?: boolean;
}> = ({ questao, tamanho = 'md', classeEnunciado, recolherTexto = false }) => {
  const t = TAMANHOS[tamanho];
  return (
    <div className="space-y-4">
      {questao.textoBase && (
        <details
          key={questao.textoBase}
          open={!recolherTexto}
          className="group bg-slate-50 rounded-lg border border-slate-200 dark:bg-[#101016] dark:border-[#1b1b22]"
        >
          <summary className="min-h-11 flex items-center px-4 text-xs font-semibold text-slate-700 cursor-pointer select-none dark:text-[#cfcfd8]">
            Texto de apoio
            <span className="ml-2 font-normal text-slate-500 group-open:hidden dark:text-[#9898a6]">mostrar</span>
            <span className="ml-2 font-normal text-slate-500 hidden group-open:inline dark:text-[#9898a6]">ocultar</span>
          </summary>
          <div className={`${t.texto} px-4 pb-4 text-slate-800 leading-relaxed whitespace-pre-line max-w-[75ch] dark:text-[#dcdce4]`}>
            <BlocosProva texto={questao.textoBaseMarcado ?? questao.textoBase} />
          </div>
        </details>
      )}
      {questao.imagemBaseUrl && (
        <figure className="bg-white rounded-lg border border-slate-200 p-2 dark:border-[#2e2e3a]">
          <img
            src={questao.imagemBaseUrl}
            alt={questao.imagemBaseAlt || 'Figura que acompanha a questão no caderno original'}
            loading="lazy"
            className="max-w-full max-h-[70vh] h-auto mx-auto object-contain"
          />
        </figure>
      )}
      <div className={`${classeEnunciado ?? t.enunciado} font-medium text-slate-900 leading-relaxed whitespace-pre-line max-w-[75ch] dark:text-[#e6e6eb]`}>
        <BlocosProva texto={questao.enunciadoMarcado ?? questao.enunciado} />
      </div>
    </div>
  );
};

const PROCEDENCIA: Record<Questao['tipo'], { rotulo: string; classe: string }> = {
  REAL: {
    rotulo: 'Prova oficial',
    classe: 'bg-emerald-50 text-emerald-800 border-emerald-200 dark:bg-emerald-500/12 dark:text-emerald-300 dark:border-emerald-500/35',
  },
  ADAPTADA: {
    rotulo: 'Adaptada',
    classe: 'bg-amber-50 text-amber-900 border-amber-200 dark:bg-amber-400/10 dark:text-[#facc15] dark:border-amber-400/35',
  },
  INEDITA: {
    rotulo: 'Treino inédito',
    classe: 'bg-slate-100 text-slate-700 border-slate-200 dark:bg-[#14141c] dark:text-[#cfcfd8] dark:border-[#2e2e3a]',
  },
};

/** Só questões de prova têm órgão, ano e número de caderno; as demais são identificadas como treino. */
export const ProcedenciaQuestao: React.FC<{ questao: Questao; className?: string }> = ({ questao, className = '' }) => {
  const p = PROCEDENCIA[questao.tipo];
  return (
    <span className={`inline-flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-700 dark:text-[#cfcfd8] ${className}`}>
      <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded border font-semibold ${p.classe}`}>
        {questao.tipo === 'REAL' && <FileCheck2 className="w-3 h-3" aria-hidden="true" />}
        {p.rotulo}
      </span>
      {questao.tipo === 'REAL' ? (
        <span>
          <strong className="font-semibold">{questao.concursoOrigem} {questao.ano}</strong>, {questao.cargoOrigem}, questão{' '}
          <span className="tabular-nums">{questao.numeroOriginal}</span>
        </span>
      ) : (
        <span>{questao.formato === 'CERTO_ERRADO' ? 'Certo ou errado' : 'Múltipla escolha'}</span>
      )}
    </span>
  );
};

/** Alternativas já corrigidas: marca o gabarito e a resposta do aluno. */
export const AlternativasCorrigidas: React.FC<{ questao: Questao; resposta?: string }> = ({ questao, resposta }) => (
  <ul className="space-y-1.5">
    {questao.alternativas?.map((alt) => {
      const correta = alt.letra.toUpperCase() === questao.gabaritoOficial.toUpperCase();
      const marcada = resposta?.toUpperCase() === alt.letra.toUpperCase();
      return (
        <li
          key={alt.letra}
          className={`flex items-start gap-2.5 p-3 rounded-lg border text-sm leading-relaxed ${
            correta
              ? 'border-emerald-500 bg-emerald-50 text-emerald-950 dark:bg-emerald-500/12 dark:text-emerald-100 dark:border-emerald-500/50'
              : marcada
              ? 'border-rose-400 bg-rose-50 text-rose-950 dark:bg-rose-500/12 dark:text-rose-100 dark:border-rose-500/50'
              : 'border-slate-200 text-slate-700 dark:border-[#1b1b22] dark:text-[#b4b4c2]'
          }`}
        >
          <strong className="tabular-nums shrink-0">{alt.letra}</strong>
          <span className="min-w-0 flex-1 wrap-anywhere"><TextoProva texto={alt.textoMarcado ?? alt.texto} /></span>
          {correta && (
            <span className="inline-flex items-center gap-1 text-xs font-semibold shrink-0">
              <Check className="w-3.5 h-3.5" aria-hidden="true" /> gabarito
            </span>
          )}
          {marcada && !correta && (
            <span className="inline-flex items-center gap-1 text-xs font-semibold shrink-0">
              <X className="w-3.5 h-3.5" aria-hidden="true" /> sua resposta
            </span>
          )}
        </li>
      );
    })}
  </ul>
);
