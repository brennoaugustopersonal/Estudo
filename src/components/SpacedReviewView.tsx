import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { obterDataChaveLocal } from '../utils/engagementEngine';
import { buscarQuestaoCaderno, revisoesDisponiveis } from '../utils/revisaoCadernos';
import { obterProximaDataRevisaoFormatada } from '../utils/studyAnalytics';
import { QuestionExplanation } from './QuestionExplanation';
import { RotateCw, CheckCircle2, Calendar } from 'lucide-react';

export const SpacedReviewView: React.FC = () => {
  const { itensRevisao, todasQuestoes, registrarTentativa, setAbaAtiva, tentativas, bancoQuestoesCarregando } = useApp();
  const [antecipada, setAntecipada] = useState<number | null>(null);
  const [revelado, setRevelado] = useState(false);
  const [ultimoFeedback, setUltimoFeedback] = useState<string | null>(null);

  const hojeIso = obterDataChaveLocal();

  // Filtra itens pendentes de revisão hoje ou no passado, ordenando do mais antigo para o mais recente
  const itensOrdenados = [...itensRevisao].sort((a, b) =>
    a.proximaRevisaoData.localeCompare(b.proximaRevisaoData)
  );
  const itensPendentes = itensOrdenados.filter(
    (item) => item.proximaRevisaoData <= hojeIso
  );

  const treino = !itensPendentes.length && antecipada !== null;
  const banco = React.useMemo(() => new Map(todasQuestoes.map(q => [q.id, q])), [todasQuestoes]);
  const fila = treino ? itensOrdenados : itensPendentes;
  const itensExibidos = revisoesDisponiveis(fila, banco);
  const indiceSeguro = treino ? antecipada : 0;
  const itemAtual = itensExibidos[indiceSeguro];
  const questaoAssociada = itemAtual
    ? banco.get(itemAtual.questaoId) ?? buscarQuestaoCaderno(itemAtual.questaoId)
    : null;
  const tipoErroRecente = questaoAssociada
    ? tentativas.find((t) => t.questaoId === questaoAssociada.id)?.tipoErro
    : undefined;

  const proximaDataFormatada = obterProximaDataRevisaoFormatada(itensRevisao, hojeIso);

  const handleAvaliacao = (grau: 'DIFICIL' | 'BOM' | 'FACIL' | 'ERRO') => {
    if (!questaoAssociada || treino || !revelado) return;

    const acertou = grau !== 'ERRO';
    const confianca = grau === 'FACIL' ? 'ALTA' : grau === 'BOM' ? 'MEDIA' : 'BAIXA';
    const respostaRegistrada = acertou
      ? questaoAssociada.gabaritoOficial
      : '__ERRO_REVISAO__';

    registrarTentativa(
      questaoAssociada,
      respostaRegistrada,
      30,
      confianca,
      acertou ? undefined : 'ESQUECIMENTO'
    );

    setUltimoFeedback(
      grau === 'ERRO'
        ? 'Revisão marcada como erro: intervalo redefinido para 24 horas.'
        : grau === 'DIFICIL'
        ? 'Revisão registrada com hesitação: intervalo ajustado de forma conservadora.'
        : grau === 'BOM'
        ? 'Boa recuperação de memória: próximo intervalo ampliado pelo algoritmo SM-2.'
        : 'Domínio confirmado: intervalo máximo progressivo aplicado.'
    );
    setRevelado(false);

    setAntecipada(null);
  };

  return (
    <div className="space-y-6">
      <div className="border-b border-slate-200 pb-4 dark:border-[#1b1b22]">
        <div className="flex items-center gap-2 text-xs text-slate-500 mb-1 dark:text-[#9898a6]">
          <span>Algoritmo Adaptativo SM-2</span>
          <span aria-hidden="true">·</span>
          <span>Recuperação Ativa & Retenção de Longo Prazo</span>
        </div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-[#e6e6eb]">
          Fila de Revisão Espaçada
        </h1>
        <p className="text-xs text-slate-600 mt-1 dark:text-[#b4b4c2]">
          O algoritmo programa revisões em 24h, 3 dias, 7 dias e intervalos progressivos com base no seu histórico real de acertos, erros conceituais e nível de confiança.
        </p>
      </div>

      {/* KPI da Fila de Revisão */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
        <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-xs dark:bg-[#0b0b0f] dark:border-[#1b1b22]">
          <span className="text-slate-500 block mb-0.5 dark:text-[#9898a6]">Revisões Programadas para Hoje</span>
          <span className="text-2xl font-bold text-amber-600 tabular-nums dark:text-[#facc15]">{itensPendentes.length}</span>
          <span className="text-slate-500 text-[11px] block mt-0.5 dark:text-[#9898a6]">necessitam reativação imediata</span>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-xs dark:bg-[#0b0b0f] dark:border-[#1b1b22]">
          <span className="text-slate-500 block mb-0.5 dark:text-[#9898a6]">Total de Itens Monitorados</span>
          <span className="text-2xl font-bold text-slate-900 tabular-nums dark:text-[#e6e6eb]">{itensRevisao.length}</span>
          <span className="text-slate-500 text-[11px] block mt-0.5 dark:text-[#9898a6]">questões com curva de esquecimento</span>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-xs dark:bg-[#0b0b0f] dark:border-[#1b1b22]">
          <span className="text-slate-500 block mb-0.5 dark:text-[#9898a6]">Próxima Data na Fila</span>
          <span className="text-base font-bold text-slate-800 mt-1 block font-mono tabular-nums dark:text-[#dcdce4]">
            {proximaDataFormatada}
          </span>
          <span className="text-slate-500 text-[11px] block mt-0.5 dark:text-[#9898a6]">baseada no desempenho</span>
        </div>
      </div>

      {ultimoFeedback && (
        <div
          role="status"
          className="bg-slate-50 border border-slate-200 text-slate-700 px-4 py-2.5 rounded-lg text-xs max-w-3xl mx-auto flex items-center justify-between gap-2 dark:bg-[#101016] dark:border-[#1b1b22] dark:text-[#cfcfd8]"
        >
          <span>{ultimoFeedback}</span>
          <button
            type="button"
            onClick={() => setUltimoFeedback(null)}
            className="text-[11px] font-semibold text-slate-500 hover:text-slate-800 cursor-pointer dark:text-[#9898a6] dark:hover:text-[#e6e6eb]"
          >
            Fechar
          </button>
        </div>
      )}

      {/* Cartão de Revisão Ativa */}
      {!bancoQuestoesCarregando && fila.length > itensExibidos.length && (
        <p role="status">Itens indisponíveis: {fila.length - itensExibidos.length}. A fila pulou esses itens sem alterar o histórico. Restaure os recortes pelo backup.</p>
      )}
      {bancoQuestoesCarregando ? <p role="status">Carregando questões…</p> : questaoAssociada && itemAtual ? (
        <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-xs max-w-3xl mx-auto space-y-6 dark:bg-[#0b0b0f] dark:border-[#1b1b22]">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100 text-xs text-slate-500 dark:border-[#1b1b22] dark:text-[#9898a6]">
            <div className="flex items-center gap-2">
              <span className="font-mono text-[11px] text-slate-500 dark:text-[#9898a6]">
                {treino ? `Treino sem XP · ${indiceSeguro + 1}/${itensExibidos.length}` : `Restam ${itensExibidos.length}`}
              </span>
              <span aria-hidden="true">·</span>
              <span className="font-semibold text-slate-800 dark:text-[#dcdce4]">{questaoAssociada.disciplinaNome}</span>
              <span aria-hidden="true">·</span>
              <span>{questaoAssociada.topicoNome}</span>
            </div>
            <div className="flex items-center gap-1.5 font-mono text-[11px] bg-slate-100 px-2 py-0.5 rounded dark:bg-[#14141c]">
              <Calendar className="w-3 h-3 text-slate-500 dark:text-[#9898a6]" />
              Intervalo atual: {itemAtual.intervaloDias} {itemAtual.intervaloDias === 1 ? 'dia' : 'dias'}
            </div>
          </div>

          {questaoAssociada.textoBase && <details className="text-sm whitespace-pre-line">
            <summary className="cursor-pointer py-3 font-semibold">Texto de apoio</summary>
            {questaoAssociada.textoBase}
          </details>}
          {questaoAssociada.imagemBaseUrl && <img src={questaoAssociada.imagemBaseUrl} alt={questaoAssociada.imagemBaseAlt || 'Figura da questão'} />}
          <div className="text-sm font-medium text-slate-900 leading-relaxed whitespace-pre-line dark:text-[#e6e6eb]">
            {questaoAssociada.enunciado}
          </div>

          {/* Alternativas */}
          <div className="space-y-2">
            {questaoAssociada.alternativas?.map((alt) => (
              <div
                key={alt.letra}
                className={`p-3 rounded-lg border text-xs flex items-start gap-2.5 ${
                  revelado && alt.letra.toUpperCase() === questaoAssociada.gabaritoOficial.toUpperCase()
                    ? 'border-emerald-500 bg-emerald-50 text-emerald-950 font-medium'
                    : 'border-slate-200 bg-slate-50/50 text-slate-800 dark:border-[#1b1b22] dark:bg-[#101016] dark:text-[#dcdce4]'
                }`}
              >
                <span className="font-bold text-slate-700 dark:text-[#cfcfd8]">{alt.letra})</span>
                <span>{alt.texto}</span>
              </div>
            ))}
          </div>

          {!revelado ? (
            <div className="pt-4 border-t border-slate-100 text-center dark:border-[#1b1b22]">
              <button
                type="button"
                onClick={() => setRevelado(true)}
                className="px-6 py-2.5 text-xs font-bold text-white bg-orange-600 hover:bg-orange-700 rounded-lg transition-colors inline-flex items-center gap-2 cursor-pointer"
              >
                <RotateCw className="w-3.5 h-3.5" /> Revelar Gabarito e Justificativa
              </button>
            </div>
          ) : (
            <div className="space-y-4 pt-4 border-t border-slate-200 text-xs dark:border-[#1b1b22]">
              <div className="space-y-2">
                <span className="font-bold text-sm block text-emerald-950 dark:text-emerald-300">
                  Gabarito: {questaoAssociada.gabaritoOficial}
                </span>
                <QuestionExplanation questao={questaoAssociada} tipoErro={tipoErroRecente} compact mostrarAcoes={false} />
              </div>

              {/* Avaliação do Aluno para recalcular intervalo SM-2 */}
              {treino ? (
                <button type="button" className="min-h-11 font-semibold" onClick={() => {
                  setRevelado(false);
                  setAntecipada(indiceSeguro + 1 < itensExibidos.length ? indiceSeguro + 1 : null);
                }}>
                  {indiceSeguro + 1 < itensExibidos.length ? 'Próxima questão' : 'Encerrar treino'}
                </button>
              ) : <div className="space-y-2 text-center pt-2">
                <span className="text-xs font-semibold text-slate-700 block dark:text-[#cfcfd8]">
                  Como foi a sua recuperação da memória para esta questão?
                </span>
                <div className="flex flex-wrap items-center justify-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleAvaliacao('ERRO')}
                    className="px-3.5 py-1.5 rounded-lg text-xs font-semibold text-rose-700 bg-rose-50 hover:bg-rose-100 border border-rose-200 cursor-pointer dark:text-rose-300 dark:bg-rose-500/12 dark:hover:bg-rose-500/20 dark:border-rose-500/35"
                  >
                    Errei (Rever em 24h)
                  </button>
                  <button
                    type="button"
                    onClick={() => handleAvaliacao('DIFICIL')}
                    className="px-3.5 py-1.5 rounded-lg text-xs font-semibold text-amber-700 bg-amber-50 hover:bg-amber-100 border border-amber-200 cursor-pointer dark:text-[#facc15] dark:bg-amber-400/10 dark:hover:bg-amber-400/20 dark:border-amber-400/35"
                  >
                    Difícil / Hesitei
                  </button>
                  <button
                    type="button"
                    onClick={() => handleAvaliacao('BOM')}
                    className="px-3.5 py-1.5 rounded-lg text-xs font-semibold text-blue-700 bg-blue-50 hover:bg-blue-100 border border-blue-200 cursor-pointer dark:text-[#facc15] dark:bg-amber-400/10 dark:border-amber-400/35"
                  >
                    Bom / Lembrei
                  </button>
                  <button
                    type="button"
                    onClick={() => handleAvaliacao('FACIL')}
                    className="px-3.5 py-1.5 rounded-lg text-xs font-semibold text-emerald-700 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 cursor-pointer dark:text-emerald-300 dark:bg-emerald-500/12 dark:hover:bg-emerald-500/20 dark:border-emerald-500/35"
                  >
                    Fácil / Domínio Total
                  </button>
                </div>
              </div>}
            </div>
          )}
        </div>
      ) : fila.length ? (
        <button type="button" className="min-h-11 underline" onClick={() => setAbaAtiva('questoes')}>Praticar outras questões</button>
      ) : (
        <div className="bg-white border border-slate-200 rounded-xl p-8 text-center space-y-3 max-w-md mx-auto dark:bg-[#0b0b0f] dark:border-[#1b1b22]">
          <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto dark:text-emerald-300" />
          <h3 className="font-bold text-slate-900 text-base dark:text-[#e6e6eb]">Fila de Revisão em Dia!</h3>
          <p className="text-xs text-slate-500 dark:text-[#9898a6]">
            Você não possui questões pendentes de revisão hoje. Continue praticando novas questões para alimentar seu cronograma espaçado.
          </p>
          {itensOrdenados.length > 0 && (
            <button type="button" className="block mx-auto min-h-11 text-sm font-semibold underline"
              onClick={() => { setRevelado(false); setAntecipada(0); }}>
              Treinar antes do prazo, sem XP nem alteração das datas
            </button>
          )}
          <button
            type="button"
            onClick={() => setAbaAtiva('questoes')}
            className="px-4 py-2 text-xs font-semibold text-white bg-orange-600 rounded-lg hover:bg-orange-700 transition-colors cursor-pointer"
          >
            Praticar Novas Questões
          </button>
        </div>
      )}
    </div>
  );
};
