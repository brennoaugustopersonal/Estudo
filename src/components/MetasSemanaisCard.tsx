import React, { useState } from 'react';
import { DialogoUI, acionadorDialogo } from './DialogoUI';
import { useApp } from '../context/AppContext';
import { calcularProgressoMetasSemanais } from '../utils/goals';
import {
  Flame,
  Settings2,
  Plus,
  Minus,
  Check,
  X,
} from 'lucide-react';

export const MetasSemanaisCard: React.FC = () => {
  const {
    tentativas,
    historicoXP,
    licoesConcluidas,
    metasEstudo,
    atualizarMetasEstudo,
    setAbaAtiva,
  } = useApp();

  const [modalEdicaoAberto, setModalEdicaoAberto] = useState(false);
  const [tempQuestoes, setTempQuestoes] = useState(metasEstudo.metaQuestoesDiaria);
  const [tempLicoes, setTempLicoes] = useState(metasEstudo.metaLicoesDiaria);
  const [tempDias, setTempDias] = useState(metasEstudo.diasMetaSemanal);
  const [feedbackSalvo, setFeedbackSalvo] = useState(false);

  const progresso = calcularProgressoMetasSemanais({
    tentativas,
    historicoXP,
    licoesIdsConcluidas: licoesConcluidas,
    metas: metasEstudo,
  });

  const abrirModalEdicao = () => {
    setTempQuestoes(metasEstudo.metaQuestoesDiaria);
    setTempLicoes(metasEstudo.metaLicoesDiaria);
    setTempDias(metasEstudo.diasMetaSemanal);
    setModalEdicaoAberto(true);
  };

  const salvarNovasMetas = (e: React.FormEvent) => {
    e.preventDefault();
    atualizarMetasEstudo({
      metaQuestoesDiaria: tempQuestoes,
      metaLicoesDiaria: tempLicoes,
      diasMetaSemanal: tempDias,
    });
    setModalEdicaoAberto(false);
    setFeedbackSalvo(true);
    setTimeout(() => setFeedbackSalvo(false), 3000);
  };

  const presetsQuestoes = [10, 15, 20, 30, 50];
  const presetsLicoes = [1, 2, 3, 5];

  const metas = [
    {
      rotulo: 'Questões hoje',
      feito: progresso.questoesHoje,
      alvo: metasEstudo.metaQuestoesDiaria,
      percentual: progresso.percentualQuestoesHoje,
      acao: 'Resolver questões',
      abrir: () => setAbaAtiva('questoes'),
    },
    {
      rotulo: 'Aulas hoje',
      feito: progresso.licoesHoje,
      alvo: metasEstudo.metaLicoesDiaria,
      percentual: progresso.percentualLicoesHoje,
      acao: 'Estudar teoria',
      abrir: () => setAbaAtiva('teoria'),
    },
    {
      rotulo: 'Dias com a meta cumprida',
      feito: progresso.diasComMetasBatidasSemana,
      alvo: metasEstudo.diasMetaSemanal,
      percentual: progresso.percentualDiasSemana,
    },
  ];

  return (
    <section className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-slate-900">Metas da semana</h2>
          <p className="text-xs text-slate-600 flex items-center gap-1.5 mt-0.5">
            <Flame className={`w-3.5 h-3.5 ${progresso.streakAtualDias > 0 ? 'text-orange-600 fill-orange-500' : 'text-slate-500'}`} />
            {progresso.streakAtualDias === 0
              ? 'Estude hoje para começar uma sequência'
              : `${progresso.streakAtualDias} ${progresso.streakAtualDias === 1 ? 'dia seguido' : 'dias seguidos'} de estudo`}
          </p>
        </div>
        <button
          type="button"
          {...acionadorDialogo(abrirModalEdicao)}
          className="px-3 py-2 text-xs font-semibold text-slate-800 bg-white border border-slate-300 hover:bg-slate-50 rounded-lg inline-flex items-center gap-1.5 cursor-pointer"
        >
          <Settings2 className="w-3.5 h-3.5" /> Ajustar metas
        </button>
      </div>

      {feedbackSalvo && (
        <p role="status" className="p-3 bg-emerald-50 border border-emerald-300 rounded-lg text-emerald-900 text-xs font-semibold">
          Metas salvas.
        </p>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-x-6 gap-y-4">
        {metas.map((meta) => (
          <div key={meta.rotulo}>
            <div className="flex items-baseline justify-between gap-2 text-xs">
              <span className="font-semibold text-slate-900">{meta.rotulo}</span>
              <span className="text-slate-600 tabular-nums">{meta.feito} de {meta.alvo}</span>
            </div>
            <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden mt-2">
              <div
                className={`h-full rounded-full ${meta.percentual >= 100 ? 'bg-emerald-600' : 'bg-orange-600'}`}
                style={{ width: `${meta.percentual}%` }}
              />
            </div>
            {meta.abrir && (
              <button
                type="button"
                onClick={meta.abrir}
                className="mt-2 text-xs font-semibold text-indigo-700 hover:underline cursor-pointer"
              >
                {meta.percentual >= 100 ? 'Meta cumprida. Fazer mais' : meta.acao}
              </button>
            )}
          </div>
        ))}
      </div>

      <ol className="grid grid-cols-7 gap-1.5 sm:gap-2">
        {progresso.diasDaSemana.map((dia) => {
          const estudou = dia.questoesResolvidas > 0 || dia.licoesCompletadas > 0;
          return (
            <li
              key={dia.data}
              aria-current={dia.isHoje ? 'date' : undefined}
              aria-label={`${dia.diaSemanaRotulo}: ${dia.questoesResolvidas} questões, ${dia.licoesCompletadas} aulas${dia.atingiuMetaCompleta ? ', meta cumprida' : ''}`}
              className={`rounded-lg border py-2 text-center ${
                dia.atingiuMetaCompleta
                  ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
                  : estudou
                    ? 'bg-slate-100 border-slate-200 text-slate-900'
                    : 'bg-white border-slate-200 text-slate-600'
              } ${dia.isHoje ? 'outline-2 outline-orange-600' : ''}`}
            >
              <span className="block text-[11px]">{dia.diaSemanaRotulo}</span>
              <span className="block text-sm font-bold tabular-nums">{dia.questoesResolvidas}</span>
            </li>
          );
        })}
      </ol>
      <p className="text-xs text-slate-600 !mt-2 tabular-nums">
        {progresso.questoesTotalSemana} de {progresso.questoesMetaSemanalTotal} questões na semana
      </p>

      {/* Modal / Diálogo de Configuração de Metas */}
      {modalEdicaoAberto && (
        <DialogoUI tituloId="titulo-metas" aoFechar={() => setModalEdicaoAberto(false)}>
          <div className="bg-white rounded-2xl max-w-md w-full max-h-[90dvh] overflow-y-auto border border-slate-200 shadow-2xl p-5 sm:p-6 space-y-5 dark:bg-[#0b0b0f] dark:border-[#1b1b22]">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3 dark:border-[#1b1b22]">
              <div className="flex items-center gap-2">
                <div className="p-2 rounded-lg bg-orange-50 text-orange-700 dark:bg-orange-500/12 dark:text-[#f97316]">
                  <Settings2 className="w-5 h-5" />
                </div>
                <div>
                  <h3 id="titulo-metas" className="font-bold text-slate-900 text-base dark:text-[#e6e6eb]">
                    Metas de estudo
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-[#9898a6]">
                    Escolha um ritmo que você consegue manter.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setModalEdicaoAberto(false)}
                className="w-11 h-11 grid place-items-center cursor-pointer text-slate-500 hover:text-slate-600 rounded-lg hover:bg-slate-100 transition-colors dark:text-[#9898a6] dark:hover:bg-[#15151d]"
                aria-label="Fechar"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={salvarNovasMetas} className="space-y-4">
              {/* Meta Diária de Questões */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold text-slate-800 dark:text-[#dcdce4]">
                    Questões por dia
                  </label>
                  <span className="text-xs font-mono font-bold text-emerald-700 dark:text-emerald-300">
                    {tempQuestoes}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setTempQuestoes((prev) => Math.max(1, prev - 5))}
                    className="w-11 h-11 grid place-items-center cursor-pointer rounded-lg border border-slate-300 hover:bg-slate-50 text-slate-700 dark:border-[#23232c] dark:hover:bg-[#15151d] dark:text-[#cfcfd8]"
                    aria-label="Diminuir questões"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <input
                    type="range"
                    min={1}
                    max={200}
                    aria-label="Questões por dia"
                    value={tempQuestoes}
                    onChange={(e) => setTempQuestoes(Number(e.target.value))}
                    className="flex-1 accent-emerald-600"
                  />
                  <button
                    type="button"
                    onClick={() => setTempQuestoes((prev) => Math.min(200, prev + 5))}
                    className="w-11 h-11 grid place-items-center cursor-pointer rounded-lg border border-slate-300 hover:bg-slate-50 text-slate-700 dark:border-[#23232c] dark:hover:bg-[#15151d] dark:text-[#cfcfd8]"
                    aria-label="Aumentar questões"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                {/* Presets de Questões */}
                <div className="flex items-center gap-1.5 pt-1">
                  <span className="text-[11px] text-slate-500 mr-1 dark:text-[#9898a6]">Sugestões:</span>
                  {presetsQuestoes.map((qtd) => (
                    <button
                      key={qtd}
                      type="button"
                      onClick={() => setTempQuestoes(qtd)}
                      className={`px-2 py-0.5 text-xs font-semibold rounded-md border transition-colors ${
                        tempQuestoes === qtd
                          ? 'bg-emerald-700 text-white border-emerald-700'
                          : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100 dark:bg-[#101016] dark:text-[#cfcfd8] dark:border-[#1b1b22] dark:hover:bg-[#15151d]'
                      }`}
                    >
                      {qtd}
                    </button>
                  ))}
                </div>
              </div>

              {/* Meta Diária de Lições */}
              <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-[#1b1b22]">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold text-slate-800 dark:text-[#dcdce4]">
                    Aulas por dia
                  </label>
                  <span className="text-xs font-mono font-bold text-orange-700 dark:text-[#f97316]">
                    {tempLicoes}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setTempLicoes((prev) => Math.max(1, prev - 1))}
                    className="w-11 h-11 grid place-items-center cursor-pointer rounded-lg border border-slate-300 hover:bg-slate-50 text-slate-700 dark:border-[#23232c] dark:hover:bg-[#15151d] dark:text-[#cfcfd8]"
                    aria-label="Diminuir aulas"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <input
                    type="range"
                    min={1}
                    max={20}
                    aria-label="Aulas por dia"
                    value={tempLicoes}
                    onChange={(e) => setTempLicoes(Number(e.target.value))}
                    className="flex-1 accent-orange-600"
                  />
                  <button
                    type="button"
                    onClick={() => setTempLicoes((prev) => Math.min(20, prev + 1))}
                    className="w-11 h-11 grid place-items-center cursor-pointer rounded-lg border border-slate-300 hover:bg-slate-50 text-slate-700 dark:border-[#23232c] dark:hover:bg-[#15151d] dark:text-[#cfcfd8]"
                    aria-label="Aumentar aulas"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                {/* Presets de Lições */}
                <div className="flex items-center gap-1.5 pt-1">
                  <span className="text-[11px] text-slate-500 mr-1 dark:text-[#9898a6]">Sugestões:</span>
                  {presetsLicoes.map((qtd) => (
                    <button
                      key={qtd}
                      type="button"
                      onClick={() => setTempLicoes(qtd)}
                      className={`px-2 py-0.5 text-xs font-semibold rounded-md border transition-colors ${
                        tempLicoes === qtd
                          ? 'bg-orange-600 text-white border-orange-600'
                          : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100 dark:bg-[#101016] dark:text-[#cfcfd8] dark:border-[#1b1b22] dark:hover:bg-[#15151d]'
                      }`}
                    >
                      {qtd}
                    </button>
                  ))}
                </div>
              </div>

              {/* Dias de estudo por semana */}
              <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-[#1b1b22]">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold text-slate-800 dark:text-[#dcdce4]">
                    Dias de estudo por semana
                  </label>
                  <span className="text-xs font-mono font-bold text-amber-700 dark:text-[#facc15]">
                    {tempDias}
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-2">
                  {[5, 6, 7].map((dias) => (
                    <button
                      key={dias}
                      type="button"
                      onClick={() => setTempDias(dias)}
                      className={`min-h-11 px-3 text-xs font-bold rounded-lg border text-center cursor-pointer transition-all ${
                        tempDias === dias
                          ? 'bg-slate-900 text-white border-slate-900'
                          : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100 dark:bg-[#101016] dark:text-[#cfcfd8] dark:border-[#1b1b22] dark:hover:bg-[#15151d]'
                      }`}
                    >
                      {dias} dias
                    </button>
                  ))}
                </div>

                <p className="text-[11px] text-slate-500 dark:text-[#9898a6]">
                  Na semana: <strong>{tempQuestoes * tempDias} questões</strong> e{' '}
                  <strong>{tempLicoes * tempDias} aulas</strong>.
                </p>
              </div>

              <div className="flex items-center justify-end gap-2 pt-4 border-t border-slate-100 dark:border-[#1b1b22]">
                <button
                  type="button"
                  onClick={() => setModalEdicaoAberto(false)}
                  className="px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 rounded-lg transition-colors dark:text-[#cfcfd8] dark:hover:bg-[#15151d]"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 text-xs font-bold text-white bg-orange-600 hover:bg-orange-700 rounded-lg transition-colors shadow-xs inline-flex items-center gap-1.5"
                >
                  <Check className="w-4 h-4" />
                  Salvar Metas
                </button>
              </div>
            </form>
          </div>
        </DialogoUI>
      )}
    </section>
  );
};
