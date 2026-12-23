import React from 'react';
import { useApp } from '../../context/AppContext';
import { useCronograma } from '../../hooks/useCronograma';
import { hojeEmBrasilia } from '../../utils/goals';
import { NOMES_DIAS_SEMANA } from '../../utils/cronogramaEngine';
import { BlocoPlano } from './BlocoPlano';

export const PlanoDeHoje: React.FC = () => {
  const { estadoCronograma, setAbaAtiva } = useApp();
  const { cronograma, hojeIso, concluido, feitoNoApp } = useCronograma();
  const diaDeHoje = hojeEmBrasilia().getDay();
  const folga = !cronograma.blocosPorDia[diaDeHoje]?.length;
  // Em dia de folga, mostra o próximo dia de estudo para quem quiser adiantar.
  const dia = folga
    ? [1, 2, 3, 4, 5, 6].map((n) => (diaDeHoje + n) % 7).find((d) => cronograma.blocosPorDia[d]?.length) ?? diaDeHoje
    : diaDeHoje;
  const blocos = cronograma.blocosPorDia[dia] ?? [];
  const feitos = blocos.filter(concluido).length;
  const minutos = blocos.filter((b) => !concluido(b)).reduce((soma, b) => soma + b.duracaoMinutos, 0);
  const restante = minutos >= 60
    ? `${Math.floor(minutos / 60)}h${minutos % 60 ? String(minutos % 60).padStart(2, '0') : ''}`
    : `${minutos} min`;

  return (
    <section className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h2 className="text-lg font-bold text-slate-900">
          {folga ? `Hoje é folga. Plano de ${NOMES_DIAS_SEMANA[dia].toLowerCase()}` : 'Plano de hoje'}
        </h2>
        <p className="text-xs text-slate-600 tabular-nums">
          {feitos === blocos.length && !folga
            ? 'Tudo feito por hoje.'
            : `${feitos} de ${blocos.length} feitos · faltam ${restante}`}
          {cronograma.diasRestantesProva !== null && ` · ${cronograma.diasRestantesProva === 1 ? '1 dia' : `${cronograma.diasRestantesProva} dias`} até a prova`}
        </p>
      </div>
      <ul className="divide-y divide-slate-100 mt-2">
        {blocos.map((bloco) => (
          <BlocoPlano
            key={bloco.id}
            bloco={bloco}
            dataIso={folga ? cronograma.datasPorDia[dia] : hojeIso}
            concluido={concluido(bloco)}
            feitoNoApp={feitoNoApp(bloco)}
          />
        ))}
      </ul>
      <button
        type="button"
        onClick={() => setAbaAtiva('cronograma')}
        className="mt-2 text-xs font-semibold text-orange-700 hover:underline cursor-pointer"
      >
        {estadoCronograma.config.dataProvaAlvo
          ? 'Ver a semana e ajustar a carga horária'
          : 'Informar a data da prova e ajustar a carga horária'}
      </button>
    </section>
  );
};
