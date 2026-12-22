import React, { useMemo, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { useApp } from '../context/AppContext';
import type { Questao } from '../types';
import { obterDataChaveLocal } from '../utils/engagementEngine';
import { buscarQuestaoCaderno, revisoesDisponiveis } from '../utils/revisaoCadernos';
import { obterProximaDataRevisaoFormatada } from '../utils/studyAnalytics';
import { ProcedenciaQuestao } from './QuestaoConteudo';
import { ResponderQuestao, type RespostaDada } from './ResponderQuestao';

const GRAUS = [
  { confianca: 'BAIXA', rotulo: 'Lembrei com dificuldade' },
  { confianca: 'MEDIA', rotulo: 'Lembrei bem' },
  { confianca: 'ALTA', rotulo: 'Foi fácil' },
] as const;
const BOTAO = 'min-h-11 px-4 text-sm font-semibold rounded-lg cursor-pointer transition-colors';
const SECUNDARIO = `${BOTAO} text-slate-800 border border-slate-300 hover:bg-slate-50`;

export const SpacedReviewView: React.FC = () => {
  const { itensRevisao, todasQuestoes, registrarTentativa, setAbaAtiva, tentativas, bancoQuestoesCarregando } = useApp();
  const [treino, setTreino] = useState<number | null>(null);
  const [feitas, setFeitas] = useState(0);
  // O erro é gravado na hora e tira a questão da fila; ela fica na tela até o aluno continuar.
  const [errada, setErrada] = useState<(typeof itensRevisao)[number] | null>(null);

  const hoje = obterDataChaveLocal();
  const ordenados = useMemo(
    () => [...itensRevisao].sort((a, b) => a.proximaRevisaoData.localeCompare(b.proximaRevisaoData)),
    [itensRevisao]
  );
  const pendentes = ordenados.filter((item) => item.proximaRevisaoData <= hoje);
  const banco = useMemo(() => new Map(todasQuestoes.map((q) => [q.id, q])), [todasQuestoes]);

  const treinando = !pendentes.length && treino !== null;
  const fila = treinando ? ordenados : pendentes;
  const disponiveis = revisoesDisponiveis(fila, banco);
  const item = errada ?? disponiveis[treinando ? treino : 0];
  const questao = item && (banco.get(item.questaoId) ?? buscarQuestaoCaderno(item.questaoId));
  const foraDoBanco = fila.length - disponiveis.length;

  const registrar = (alvo: Questao, dada: RespostaDada, confianca: 'BAIXA' | 'MEDIA' | 'ALTA') => {
    registrarTentativa(alvo, dada.letra, dada.segundos, confianca, dada.acertou ? undefined : 'ESQUECIMENTO');
  };
  const continuar = () => {
    setErrada(null);
    setFeitas((n) => n + 1);
    window.scrollTo({ top: 0 });
  };
  const proximaDoTreino = () => {
    setTreino((n) => (n !== null && n + 1 < disponiveis.length ? n + 1 : null));
    window.scrollTo({ top: 0 });
  };

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">Revisão espaçada</h1>
        <p className="text-sm text-slate-600 mt-1 max-w-2xl">
          As questões voltam pouco antes de você esquecer. O que você erra volta amanhã; o que acerta demora cada vez mais.
        </p>
        <dl className="mt-4 flex flex-wrap gap-x-8 gap-y-2 text-sm text-slate-700">
          {[
            ['Para hoje', pendentes.length],
            ['Na fila', itensRevisao.length],
            ['Próxima revisão', obterProximaDataRevisaoFormatada(itensRevisao, hoje)],
          ].map(([rotulo, valor]) => (
            <div key={rotulo} className="flex items-baseline gap-2">
              <dt>{rotulo}</dt>
              <dd className="text-lg font-bold text-slate-900 tabular-nums">{valor}</dd>
            </div>
          ))}
        </dl>
      </header>

      {bancoQuestoesCarregando ? (
        <p role="status" className="text-sm text-slate-600">Carregando questões…</p>
      ) : item && questao ? (
        <section className="bg-white border border-slate-200 rounded-xl p-4 sm:p-6 max-w-3xl space-y-4">
          <div className="space-y-2">
            <p className="text-sm text-slate-600">
              {treinando ? `Treino ${treino! + 1} de ${disponiveis.length}` : errada ? `Mais ${disponiveis.length} para hoje` : `${disponiveis.length} para hoje`} · {questao.disciplinaNome} ·{' '}
              {questao.topicoNome}
            </p>
            <ProcedenciaQuestao questao={questao} />
          </div>
          <ResponderQuestao
            key={`${item.questaoId}-${feitas}-${treino}`}
            questao={questao}
            tipoErro={tentativas.find((t) => t.questaoId === questao.id)?.tipoErro}
            onResponder={(dada) => {
              if (treinando || dada.acertou) return;
              setErrada(item);
              registrar(questao, dada, 'BAIXA');
            }}
          >
            {(dada) => (
              <div className="border-t border-slate-200 pt-4 space-y-3">
                {treinando ? (
                  <button type="button" onClick={proximaDoTreino} className={SECUNDARIO}>
                    {treino! + 1 < disponiveis.length ? 'Próxima questão' : 'Encerrar treino'}
                  </button>
                ) : dada.acertou ? (
                  <>
                    <p className="text-sm font-semibold text-slate-900">Como foi lembrar?</p>
                    <div className="flex flex-wrap gap-2">
                      {GRAUS.map((g) => (
                        <button key={g.confianca} type="button" onClick={() => {
                            registrar(questao, dada, g.confianca);
                            continuar();
                          }}
                          className={SECUNDARIO}
                        >
                          {g.rotulo}
                        </button>
                      ))}
                    </div>
                  </>
                ) : (
                  <>
                    <p className="text-sm text-slate-700">Anotado: ela volta amanhã e já está no caderno de erros.</p>
                    <button type="button" onClick={continuar} className={`${BOTAO} text-white bg-orange-600 hover:bg-orange-700`}>
                      Continuar
                    </button>
                  </>
                )}
              </div>
            )}
          </ResponderQuestao>
        </section>
      ) : (
        <section className="bg-white border border-slate-200 rounded-xl p-6 max-w-xl space-y-3">
          <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
            {itensRevisao.length > 0 && <CheckCircle2 className="w-5 h-5 text-emerald-600" aria-hidden="true" />}
            {itensRevisao.length ? 'Revisões de hoje em dia' : 'Sua fila ainda está vazia'}
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            {itensRevisao.length
              ? 'Resolva questões novas ou adiante o treino. Adiantar não dá XP e não muda as datas.'
              : 'Cada questão que você responde entra aqui e volta na data certa.'}
          </p>
          <div className="flex flex-wrap gap-2 pt-1">
            <button
              type="button"
              onClick={() => setAbaAtiva('questoes')}
              className={`${BOTAO} text-white bg-orange-600 hover:bg-orange-700`}
            >
              Resolver questões
            </button>
            {ordenados.length > 0 && (
              <button type="button" onClick={() => setTreino(0)} className={SECUNDARIO}>
                Treinar antes da data
              </button>
            )}
          </div>
        </section>
      )}

      {!bancoQuestoesCarregando && foraDoBanco > 0 && (
        <p role="status" className="text-sm text-slate-600">
          {foraDoBanco === 1 ? '1 questão da fila saiu' : `${foraDoBanco} questões da fila saíram`} do banco e {foraDoBanco === 1 ? 'foi pulada' : 'foram puladas'}. Seu histórico continua salvo.
        </p>
      )}
    </div>
  );
};
