import React from 'react';
import { ArrowRight, CheckCircle2, Circle } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import type { BlocoEstudoDia } from '../../types/autonomy';
import { resolverTreinoDaAula, resolverTreinoDaDisciplina } from '../../utils/treinoAula';

interface BlocoPlanoProps {
  bloco: BlocoEstudoDia;
  dataIso: string;
  concluido: boolean;
  /** Concluído pelo estudo no app: o clique não desfaz. */
  feitoNoApp: boolean;
  onAbrirTAF?: () => void;
}

export const BlocoPlano: React.FC<BlocoPlanoProps> = ({ bloco, dataIso, concluido, feitoNoApp, onAbrirTAF }) => {
  const {
    concursoAtivo,
    todasQuestoes,
    alternarBlocoCronogramaConcluido,
    abrirTeoriaTopico,
    abrirLeiSecaComFiltro,
    abrirQuestoesComFiltro,
    setAbaAtiva,
  } = useApp();

  const abrir = () => {
    if (bloco.tipo === 'TAF' && onAbrirTAF) return onAbrirTAF();
    if (bloco.tipo === 'TEORIA' && bloco.teoriaModuloId) {
      return abrirTeoriaTopico(bloco.teoriaModuloId, bloco.teoriaTopicoId);
    }
    if (bloco.tipo === 'LEI_SECA' && bloco.lei) {
      return abrirLeiSecaComFiltro({ leiId: bloco.lei.id, artigo: bloco.lei.artigo });
    }
    if (bloco.tipo === 'QUESTOES') {
      const disciplina = concursoAtivo.disciplinas.find((d) => d.id === bloco.disciplinaId);
      const treino = bloco.teoriaTopicoId
        ? resolverTreinoDaAula(todasQuestoes, bloco.teoriaTopicoId, concursoAtivo.id)
        : disciplina && resolverTreinoDaDisciplina(todasQuestoes, concursoAtivo, disciplina);
      if (treino) {
        return abrirQuestoesComFiltro({
          concursoId: treino.daCarreira ? concursoAtivo.id : 'TODOS',
          topicosIds: treino.topicosIds,
          topicoNome: bloco.titulo.replace(/^Questões(:| de) /, ''),
        });
      }
      return abrirQuestoesComFiltro({ concursoId: concursoAtivo.id });
    }
    setAbaAtiva(bloco.abaDestino);
  };

  return (
    <li className="flex items-center gap-3 py-3">
      <button
        type="button"
        disabled={feitoNoApp}
        aria-pressed={concluido}
        aria-label={`${concluido ? 'Concluído' : 'Marcar como concluído'}: ${bloco.titulo}`}
        onClick={() => alternarBlocoCronogramaConcluido(dataIso, bloco.id, bloco.titulo)}
        className={`shrink-0 p-1.5 -m-1.5 cursor-pointer disabled:cursor-default ${
          concluido ? 'text-emerald-700' : 'text-slate-500 hover:text-slate-900'
        }`}
      >
        {concluido ? <CheckCircle2 className="w-5 h-5" /> : <Circle className="w-5 h-5" />}
      </button>
      <div className="min-w-0 flex-1">
        <p className={`text-sm font-semibold leading-snug ${concluido ? 'text-slate-500 line-through' : 'text-slate-900'}`}>
          {bloco.titulo}
        </p>
        <p className="text-xs text-slate-600 mt-0.5">
          {bloco.duracaoMinutos} min · {bloco.disciplinaNome}
          <span className="hidden sm:inline"> · {bloco.motivoAdaptativo}</span>
        </p>
      </div>
      <button
        type="button"
        onClick={abrir}
        aria-label={`${concluido ? 'Rever' : 'Começar'}: ${bloco.titulo}`}
        className={`shrink-0 px-3 py-2 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer ${
          concluido
            ? 'text-slate-700 border border-slate-300 hover:bg-slate-50'
            : 'text-white bg-slate-900 hover:bg-slate-800'
        }`}
      >
        {concluido ? 'Rever' : 'Começar'}
        <ArrowRight className="w-3.5 h-3.5" />
      </button>
    </li>
  );
};
