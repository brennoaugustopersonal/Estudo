import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { calcularProgressoMetasSemanais } from '../utils/goals';
import { CircularProgress } from './CircularProgress';
import {
  Target,
  Flame,
  Settings2,
  CheckCircle2,
  BookOpen,
  HelpCircle,
  Calendar,
  Sparkles,
  Plus,
  Minus,
  Check,
  X,
  ArrowRight,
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

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-xs space-y-6 dark:bg-[#0b0b0f] dark:border-[#1b1b22]">
      {/* Header com Título, Sequência e Ações */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-5 dark:border-[#1b1b22]">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-lg bg-orange-50 text-orange-700 border border-orange-200/60 inline-flex items-center justify-center dark:bg-orange-500/12 dark:text-[#f97316]">
              <Target className="w-4 h-4" />
            </span>
            <h2 className="text-lg font-bold text-slate-900 dark:text-[#e6e6eb]">
              Metas de Estudo Semanais & Diárias
            </h2>
          </div>
          <p className="text-xs text-slate-600 dark:text-[#b4b4c2]">
            Acompanhe o ritmo diário de resolução e lições para retenção de longo prazo e aprovação.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          {/* Badge de Streak / Sequência Ativa */}
          <div
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-bold transition-colors ${
              progresso.streakAtualDias > 0
                ? 'bg-amber-50 text-amber-900 border-amber-300'
                : 'bg-slate-50 text-slate-600 border-slate-200 dark:bg-[#101016] dark:text-[#b4b4c2] dark:border-[#1b1b22]'
            }`}
            title="Dias consecutivos de estudo ativo"
          >
            <Flame
              className={`w-4 h-4 ${
                progresso.streakAtualDias > 0 ? 'text-amber-500 fill-amber-500' : 'text-slate-500 dark:text-[#9898a6]'
              }`}
            />
            <span>
              {progresso.streakAtualDias === 0
                ? '0 dias seguidos'
                : progresso.streakAtualDias === 1
                ? '1 dia de foco'
                : `${progresso.streakAtualDias} dias seguidos!`}
            </span>
          </div>

          {/* Botão de Edição de Metas */}
          <button
            onClick={abrirModalEdicao}
            className="px-3 py-1.5 text-xs font-semibold text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 rounded-lg transition-colors inline-flex items-center gap-1.5 shadow-xs dark:text-[#cfcfd8] dark:bg-[#0b0b0f] dark:border-[#23232c] dark:hover:bg-[#15151d]"
          >
            <Settings2 className="w-3.5 h-3.5 text-slate-500 dark:text-[#9898a6]" />
            <span>Configurar Metas</span>
          </button>
        </div>
      </div>

      {feedbackSalvo && (
        <div className="p-3 bg-emerald-50 border border-emerald-300 rounded-lg text-emerald-900 text-xs font-semibold flex items-center gap-2 dark:bg-emerald-500/12 dark:border-emerald-500/35 dark:text-emerald-300">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-300" />
          <span>Metas atualizadas com sucesso! Seu planejamento semanal foi recalculado.</span>
        </div>
      )}

      {/* Grid de Barras Circulares Principais */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Card 1: Questões de Hoje */}
        <div className="p-5 rounded-xl border border-slate-200 dark:border-zinc-800 bg-gradient-to-b from-slate-50/50 to-white dark:from-zinc-900/60 dark:to-[#0e0e11] flex flex-col items-center text-center space-y-3 relative overflow-hidden">
          <div className="w-full flex items-center justify-between text-xs font-bold text-slate-600 border-b border-slate-100 pb-2 dark:text-[#b4b4c2] dark:border-[#1b1b22]">
            <span className="flex items-center gap-1.5 text-emerald-800 dark:text-emerald-300">
              <HelpCircle className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-300" />
              Questões Hoje
            </span>
            <span className="text-[11px] font-semibold text-slate-500 dark:text-[#9898a6]">
              Meta: {metasEstudo.metaQuestoesDiaria}/dia
            </span>
          </div>

          <div className="py-1">
            <CircularProgress
              percentage={progresso.percentualQuestoesHoje}
              size={110}
              strokeWidth={9}
              colorScheme="emerald"
              valueLabel={`${progresso.questoesHoje}/${metasEstudo.metaQuestoesDiaria}`}
              subLabel={`${progresso.percentualQuestoesHoje}%`}
            />
          </div>

          <div className="space-y-1 w-full">
            <p className="text-xs font-semibold text-slate-900 dark:text-[#e6e6eb]">
              {progresso.questoesHoje >= metasEstudo.metaQuestoesDiaria ? (
                <span className="text-emerald-700 font-bold flex items-center justify-center gap-1 dark:text-emerald-300">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Meta de Questões Batida!
                </span>
              ) : (
                <span>
                  Faltam{' '}
                  <strong className="text-emerald-700 dark:text-emerald-300">
                    {Math.max(0, metasEstudo.metaQuestoesDiaria - progresso.questoesHoje)}
                  </strong>{' '}
                  questões hoje
                </span>
              )}
            </p>
            <p className="text-[11px] text-slate-500 dark:text-[#9898a6]">
              Resolução comentada de questões oficiais da banca examinadora.
            </p>
          </div>

          <button
            onClick={() => setAbaAtiva('questoes')}
            className="w-full mt-auto pt-2 text-xs font-semibold text-emerald-700 hover:text-emerald-800 hover:bg-emerald-50 py-1.5 px-3 rounded-lg border border-emerald-200 transition-colors inline-flex items-center justify-center gap-1.5 dark:text-emerald-300 dark:border-emerald-500/35"
          >
            <span>Praticar Questões</span>
            <ArrowRight className="w-3 h-3" />
          </button>
        </div>

        {/* Card 2: Lições de Hoje */}
        <div className="p-5 rounded-xl border border-slate-200 dark:border-zinc-800 bg-gradient-to-b from-slate-50/50 to-white dark:from-zinc-900/60 dark:to-[#0e0e11] flex flex-col items-center text-center space-y-3 relative overflow-hidden">
          <div className="w-full flex items-center justify-between text-xs font-bold text-slate-600 border-b border-slate-100 pb-2 dark:text-[#b4b4c2] dark:border-[#1b1b22]">
            <span className="flex items-center gap-1.5 text-orange-800 dark:text-[#f97316]">
              <BookOpen className="w-3.5 h-3.5 text-orange-600 dark:text-[#f97316]" />
              Lições Hoje
            </span>
            <span className="text-[11px] font-semibold text-slate-500 dark:text-[#9898a6]">
              Meta: {metasEstudo.metaLicoesDiaria}/dia
            </span>
          </div>

          <div className="py-1">
            <CircularProgress
              percentage={progresso.percentualLicoesHoje}
              size={110}
              strokeWidth={9}
              colorScheme="indigo"
              valueLabel={`${progresso.licoesHoje}/${metasEstudo.metaLicoesDiaria}`}
              subLabel={`${progresso.percentualLicoesHoje}%`}
            />
          </div>

          <div className="space-y-1 w-full">
            <p className="text-xs font-semibold text-slate-900 dark:text-[#e6e6eb]">
              {progresso.licoesHoje >= metasEstudo.metaLicoesDiaria ? (
                <span className="text-orange-700 font-bold flex items-center justify-center gap-1 dark:text-[#f97316]">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Meta de Lições Concluída!
                </span>
              ) : (
                <span>
                  Faltam{' '}
                  <strong className="text-orange-700 dark:text-[#f97316]">
                    {Math.max(0, metasEstudo.metaLicoesDiaria - progresso.licoesHoje)}
                  </strong>{' '}
                  lição estruturada
                </span>
              )}
            </p>
            <p className="text-[11px] text-slate-500 dark:text-[#9898a6]">
              Estudo de teoria aplicada e fundamentos doutrinários do edital.
            </p>
          </div>

          <button
            onClick={() => setAbaAtiva('aulas')}
            className="w-full mt-auto pt-2 text-xs font-semibold text-orange-700 hover:text-orange-800 hover:bg-orange-50 py-1.5 px-3 rounded-lg border border-orange-200 transition-colors inline-flex items-center justify-center gap-1.5 dark:text-[#f97316] dark:hover:text-[#facc15] dark:hover:bg-orange-500/20 dark:border-orange-500/35"
          >
            <span>Ver Lições Didáticas</span>
            <ArrowRight className="w-3 h-3" />
          </button>
        </div>

        {/* Card 3: Consistência Semanal */}
        <div className="p-5 rounded-xl border border-slate-200 dark:border-zinc-800 bg-gradient-to-b from-slate-50/50 to-white dark:from-zinc-900/60 dark:to-[#0e0e11] flex flex-col items-center text-center space-y-3 relative overflow-hidden">
          <div className="w-full flex items-center justify-between text-xs font-bold text-slate-600 border-b border-slate-100 pb-2 dark:text-[#b4b4c2] dark:border-[#1b1b22]">
            <span className="flex items-center gap-1.5 text-amber-800 dark:text-[#facc15]">
              <Calendar className="w-3.5 h-3.5 text-amber-600 dark:text-[#facc15]" />
              Consistência Semanal
            </span>
            <span className="text-[11px] font-semibold text-slate-500 dark:text-[#9898a6]">
              Meta: {metasEstudo.diasMetaSemanal} dias/sem
            </span>
          </div>

          <div className="py-1">
            <CircularProgress
              percentage={progresso.percentualDiasSemana}
              size={110}
              strokeWidth={9}
              colorScheme="amber"
              valueLabel={`${progresso.diasComMetasBatidasSemana}/${metasEstudo.diasMetaSemanal}`}
              subLabel="dias batidos"
            />
          </div>

          <div className="space-y-1 w-full">
            <p className="text-xs font-semibold text-slate-900 dark:text-[#e6e6eb]">
              {progresso.diasComMetasBatidasSemana >= metasEstudo.diasMetaSemanal ? (
                <span className="text-amber-700 font-bold flex items-center justify-center gap-1 dark:text-[#facc15]">
                  <Sparkles className="w-3.5 h-3.5" /> Meta Semanal Conquistada!
                </span>
              ) : (
                <span>
                  {progresso.diasComMetasBatidasSemana} de {metasEstudo.diasMetaSemanal} dias com meta batida
                </span>
              )}
            </p>
            <p className="text-[11px] text-slate-500 dark:text-[#9898a6]">
              Total na semana: {progresso.questoesTotalSemana} de {progresso.questoesMetaSemanalTotal} questões
            </p>
          </div>

          <div className="w-full mt-auto pt-2 text-[11px] font-medium text-slate-500 bg-slate-50 py-1.5 px-2 rounded-lg border border-slate-200 dark:text-[#9898a6] dark:bg-[#101016] dark:border-[#1b1b22]">
            {progresso.percentualQuestoesSemana}% do volume semanal de questões
          </div>
        </div>
      </div>

      {/* Rastreador Dia a Dia da Semana Corrente */}
      <div className="pt-2 border-t border-slate-100 space-y-3 dark:border-[#1b1b22]">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between text-xs gap-1">
          <span className="font-bold text-slate-800 flex items-center gap-1.5 dark:text-[#dcdce4]">
            <Calendar className="w-3.5 h-3.5 text-slate-500 dark:text-[#9898a6]" />
            Desempenho Diário na Semana Corrente
          </span>
          <span className="text-slate-500 text-[11px] dark:text-[#9898a6]">
            {progresso.inicioSemana} até {progresso.fimSemana}
          </span>
        </div>

        <div className="grid grid-cols-7 gap-2">
          {progresso.diasDaSemana.map((dia) => {
            const atingiuTudo = dia.atingiuMetaCompleta;
            const teveAtividade = dia.questoesResolvidas > 0 || dia.licoesCompletadas > 0;

            return (
              <div
                key={dia.data}
                className={`flex flex-col items-center justify-between p-2.5 rounded-xl border text-center transition-all ${
                  dia.isHoje
                    ? 'ring-2 ring-orange-500 bg-orange-50/40 border-orange-300 dark:bg-orange-500/12 dark:border-orange-500/45'
                    : atingiuTudo
                    ? 'bg-emerald-50/50 border-emerald-300 dark:bg-emerald-500/12 dark:border-emerald-500/35'
                    : teveAtividade
                    ? 'bg-slate-50 border-slate-200 dark:bg-[#101016] dark:border-[#1b1b22]'
                    : 'bg-white border-dashed border-slate-200 dark:bg-[#0b0b0f] dark:border-[#23232c]'
                }`}
              >
                <div className="flex items-center gap-1">
                  <span
                    className={`text-[11px] font-bold ${
                      dia.isHoje ? 'text-orange-900 font-extrabold dark:text-[#f97316]' : 'text-slate-700 dark:text-[#cfcfd8]'
                    }`}
                  >
                    {dia.diaSemanaRotulo}
                  </span>
                  {dia.isHoje && (
                    <span className="w-1.5 h-1.5 rounded-full bg-orange-600 animate-pulse" />
                  )}
                </div>

                <div className="my-1.5">
                  {atingiuTudo ? (
                    <div className="w-7 h-7 rounded-full bg-emerald-500 text-white flex items-center justify-center shadow-xs">
                      <Check className="w-4 h-4 stroke-[2.5]" />
                    </div>
                  ) : teveAtividade ? (
                    <div className="w-7 h-7 rounded-full bg-amber-100 text-amber-700 border border-amber-300 flex items-center justify-center text-[10px] font-bold dark:bg-amber-400/18 dark:text-[#facc15] dark:border-amber-400/35">
                      {dia.questoesResolvidas}Q
                    </div>
                  ) : (
                    <div className="w-7 h-7 rounded-full bg-slate-100 text-slate-500 border border-slate-200 flex items-center justify-center text-xs dark:bg-[#14141c] dark:text-[#9898a6] dark:border-[#1b1b22]">
                      ·
                    </div>
                  )}
                </div>

                <div className="text-[10px] text-slate-500 leading-tight dark:text-[#9898a6]">
                  <span className="font-semibold text-slate-700 dark:text-[#cfcfd8]">{dia.questoesResolvidas}</span>/
                  {metasEstudo.metaQuestoesDiaria}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Modal / Diálogo de Configuração de Metas */}
      {modalEdicaoAberto && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full border border-slate-200 shadow-2xl p-6 space-y-5 animate-in fade-in duration-200 dark:bg-[#0b0b0f] dark:border-[#1b1b22]">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3 dark:border-[#1b1b22]">
              <div className="flex items-center gap-2">
                <div className="p-2 rounded-lg bg-orange-50 text-orange-700 dark:bg-orange-500/12 dark:text-[#f97316]">
                  <Settings2 className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 text-base dark:text-[#e6e6eb]">
                    Configurar Metas de Estudo
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-[#9898a6]">
                    Ajuste seus alvos para refletir sua rotina real de preparação.
                  </p>
                </div>
              </div>
              <button
                onClick={() => setModalEdicaoAberto(false)}
                className="text-slate-500 hover:text-slate-600 p-1 rounded-lg hover:bg-slate-100 transition-colors dark:text-[#9898a6] dark:hover:bg-[#15151d]"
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
                    Meta de Questões Diárias
                  </label>
                  <span className="text-xs font-mono font-bold text-emerald-700 dark:text-emerald-300">
                    {tempQuestoes} questões / dia
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setTempQuestoes((prev) => Math.max(1, prev - 5))}
                    className="p-2 rounded-lg border border-slate-300 hover:bg-slate-50 text-slate-700 dark:border-[#23232c] dark:hover:bg-[#15151d] dark:text-[#cfcfd8]"
                    aria-label="Diminuir questões"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <input
                    type="range"
                    min={1}
                    max={100}
                    value={tempQuestoes}
                    onChange={(e) => setTempQuestoes(Number(e.target.value))}
                    className="flex-1 accent-emerald-600"
                  />
                  <button
                    type="button"
                    onClick={() => setTempQuestoes((prev) => Math.min(200, prev + 5))}
                    className="p-2 rounded-lg border border-slate-300 hover:bg-slate-50 text-slate-700 dark:border-[#23232c] dark:hover:bg-[#15151d] dark:text-[#cfcfd8]"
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
                          ? 'bg-emerald-600 text-white border-emerald-600'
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
                    Meta de Lições Teóricas Diárias
                  </label>
                  <span className="text-xs font-mono font-bold text-orange-700 dark:text-[#f97316]">
                    {tempLicoes} lições / dia
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setTempLicoes((prev) => Math.max(1, prev - 1))}
                    className="p-2 rounded-lg border border-slate-300 hover:bg-slate-50 text-slate-700 dark:border-[#23232c] dark:hover:bg-[#15151d] dark:text-[#cfcfd8]"
                    aria-label="Diminuir lições"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <input
                    type="range"
                    min={1}
                    max={10}
                    value={tempLicoes}
                    onChange={(e) => setTempLicoes(Number(e.target.value))}
                    className="flex-1 accent-orange-600"
                  />
                  <button
                    type="button"
                    onClick={() => setTempLicoes((prev) => Math.min(20, prev + 1))}
                    className="p-2 rounded-lg border border-slate-300 hover:bg-slate-50 text-slate-700 dark:border-[#23232c] dark:hover:bg-[#15151d] dark:text-[#cfcfd8]"
                    aria-label="Aumentar lições"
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

              {/* Dias de Estudo por Semana */}
              <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-[#1b1b22]">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold text-slate-800 dark:text-[#dcdce4]">
                    Dias de Estudo por Semana
                  </label>
                  <span className="text-xs font-mono font-bold text-amber-700 dark:text-[#facc15]">
                    {tempDias} dias / semana
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-2">
                  {[5, 6, 7].map((dias) => (
                    <button
                      key={dias}
                      type="button"
                      onClick={() => setTempDias(dias)}
                      className={`py-2 px-3 text-xs font-bold rounded-lg border text-center transition-all ${
                        tempDias === dias
                          ? 'bg-amber-500 text-white border-amber-600 shadow-xs'
                          : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100 dark:bg-[#101016] dark:text-[#cfcfd8] dark:border-[#1b1b22] dark:hover:bg-[#15151d]'
                      }`}
                    >
                      {dias} Dias {dias === 6 ? '(Recomendado)' : ''}
                    </button>
                  ))}
                </div>

                <p className="text-[11px] text-slate-500 dark:text-[#9898a6]">
                  Alvo semanal estimado: <strong>{tempQuestoes * tempDias} questões</strong> e{' '}
                  <strong>{tempLicoes * tempDias} lições</strong>.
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
        </div>
      )}
    </div>
  );
};
