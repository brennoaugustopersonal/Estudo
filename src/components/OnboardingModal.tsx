import React, { useMemo, useState } from 'react';
import { Target, Compass, Search, Check, ArrowRight, X } from 'lucide-react';
import { CONCURSOS_DATA } from '../data/concursos';
import type { ConcursoId } from '../types';

interface OnboardingModalProps {
  aberto: boolean;
  concursoAtualId: ConcursoId;
  metaSemanalAtual: number;
  aoConcluir: (dados: { concursoId: ConcursoId; metaSemanalQuestoes: number }) => void;
  aoPular: () => void;
}

const OPCOES_META_SEMANAL = [
  { valor: 50, titulo: '50 questões', detalhe: '~7 por dia · retomando ritmo' },
  { valor: 100, titulo: '100 questões', detalhe: '~14 por dia · consistência sólida' },
  { valor: 150, titulo: '150 questões', detalhe: '~21 por dia · reta pré-edital' },
  { valor: 250, titulo: '250 questões', detalhe: '~36 por dia · alta intensidade' },
];

export const OnboardingModal: React.FC<OnboardingModalProps> = ({
  aberto,
  concursoAtualId,
  metaSemanalAtual,
  aoConcluir,
  aoPular,
}) => {
  const [etapa, setEtapa] = useState<1 | 2>(1);
  const [busca, setBusca] = useState('');
  const [concursoId, setConcursoId] = useState<ConcursoId>(concursoAtualId);
  const [metaSemanal, setMetaSemanal] = useState<number>(
    OPCOES_META_SEMANAL.some((o) => o.valor === metaSemanalAtual) ? metaSemanalAtual : 100
  );

  const carreirasFiltradas = useMemo(() => {
    const termo = busca.trim().toLowerCase();
    const lista = termo
      ? CONCURSOS_DATA.filter(
          (c) =>
            c.sigla.toLowerCase().includes(termo) ||
            c.nome.toLowerCase().includes(termo) ||
            c.cargo.toLowerCase().includes(termo) ||
            (c.uf || '').toLowerCase().includes(termo)
        )
      : CONCURSOS_DATA;
    return lista.slice(0, 36);
  }, [busca]);

  const carreiraSelecionada = useMemo(
    () => CONCURSOS_DATA.find((c) => c.id === concursoId) ?? CONCURSOS_DATA[0],
    [concursoId]
  );

  if (!aberto) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="onboarding-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
    >
      <div className="w-full max-w-xl rounded-2xl border border-slate-200 dark:border-[#242430] bg-white dark:bg-[#0e0e14] text-slate-900 dark:text-[#e6e6eb] shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Cabeçalho */}
        <div className="px-5 py-4 border-b border-slate-100 dark:border-[#1b1b22] flex items-start justify-between gap-3">
          <div>
            <div className="text-[11px] font-mono tabular-nums uppercase tracking-wider text-orange-700 dark:text-orange-400">
              Passo {etapa} de 2
            </div>
            <h2 id="onboarding-title" className="text-base font-bold mt-0.5">
              {etapa === 1 ? 'Qual carreira você está mirando?' : 'Qual é sua meta semanal de questões?'}
            </h2>
            <p className="text-xs text-slate-500 dark:text-[#9898a6] mt-0.5">
              {etapa === 1
                ? 'Ajustamos edital, cadernos, TAF e revisões para o seu concurso-alvo.'
                : 'Você pode alterar a carreira e a meta quando quiser no painel.'}
            </p>
          </div>
          <button
            type="button"
            onClick={aoPular}
            aria-label="Pular configuração inicial"
            className="p-2 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-[#e6e6eb] hover:bg-slate-100 dark:hover:bg-[#1a1a22] cursor-pointer min-h-[40px] min-w-[40px] flex items-center justify-center"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Conteúdo */}
        <div className="p-5 overflow-y-auto flex-1 space-y-4">
          {etapa === 1 ? (
            <>
              <div className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={busca}
                  onChange={(e) => setBusca(e.target.value)}
                  placeholder="Buscar por sigla, órgão, cargo ou UF (ex.: PF, PRF, PMESP, DF)..."
                  className="w-full h-11 pl-9 pr-3 rounded-xl border border-slate-300 dark:border-[#242430] bg-slate-50 dark:bg-[#08080c] text-sm text-slate-900 dark:text-[#e6e6eb] placeholder:text-slate-400"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-64 overflow-y-auto pr-1">
                {carreirasFiltradas.map((c) => {
                  const ativo = c.id === concursoId;
                  return (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => setConcursoId(c.id)}
                      className={`text-left p-3 rounded-xl border transition-colors cursor-pointer min-h-[56px] flex items-start justify-between gap-2 ${
                        ativo
                          ? 'border-orange-500 bg-orange-50 dark:bg-orange-950/25'
                          : 'border-slate-200 dark:border-[#1f1f28] hover:border-slate-300 dark:hover:border-[#323240] bg-white dark:bg-[#111118]'
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="text-xs font-bold text-slate-900 dark:text-[#e6e6eb] truncate">
                          {c.sigla} · {c.uf || 'BR'}
                        </div>
                        <div className="text-[11px] text-slate-500 dark:text-[#9898a6] truncate mt-0.5">
                          {c.cargo}
                        </div>
                      </div>
                      {ativo && <Check className="w-4 h-4 text-orange-600 dark:text-orange-400 shrink-0 mt-0.5" />}
                    </button>
                  );
                })}
                {carreirasFiltradas.length === 0 && (
                  <div className="col-span-full py-8 text-center text-xs text-slate-500 dark:text-[#848494]">
                    Nenhuma carreira encontrada para "{busca}".
                  </div>
                )}
              </div>
            </>
          ) : (
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-xs text-slate-600 dark:text-[#b4b4c0]">
                <Compass className="w-4 h-4 text-orange-600 dark:text-orange-400 shrink-0" />
                <span>
                  Carreira selecionada:{' '}
                  <strong className="text-slate-900 dark:text-[#e6e6eb]">
                    {carreiraSelecionada.sigla} — {carreiraSelecionada.cargo}
                  </strong>
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {OPCOES_META_SEMANAL.map((op) => {
                  const ativo = metaSemanal === op.valor;
                  return (
                    <button
                      key={op.valor}
                      type="button"
                      onClick={() => setMetaSemanal(op.valor)}
                      className={`text-left p-4 rounded-xl border transition-colors cursor-pointer min-h-[76px] flex items-start justify-between gap-2 ${
                        ativo
                          ? 'border-orange-500 bg-orange-50 dark:bg-orange-950/25'
                          : 'border-slate-200 dark:border-[#1f1f28] hover:border-slate-300 dark:hover:border-[#323240] bg-white dark:bg-[#111118]'
                      }`}
                    >
                      <div>
                        <div className="text-sm font-bold font-mono tabular-nums text-slate-900 dark:text-[#e6e6eb]">
                          {op.titulo}
                        </div>
                        <div className="text-[11px] text-slate-500 dark:text-[#9898a6] mt-1">
                          {op.detalhe}
                        </div>
                      </div>
                      <Target
                        className={`w-4 h-4 shrink-0 mt-0.5 ${
                          ativo ? 'text-orange-600 dark:text-orange-400' : 'text-slate-400'
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Rodapé */}
        <div className="px-5 py-3.5 border-t border-slate-100 dark:border-[#1b1b22] bg-slate-50/70 dark:bg-[#0b0b0f] flex items-center justify-between gap-3">
          {etapa === 1 ? (
            <button
              type="button"
              onClick={aoPular}
              className="text-xs font-medium text-slate-500 dark:text-[#9898a6] hover:text-slate-800 dark:hover:text-[#e6e6eb] cursor-pointer px-2 py-2"
            >
              Pular por agora
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setEtapa(1)}
              className="text-xs font-medium text-slate-600 dark:text-[#b4b4c0] hover:text-slate-900 dark:hover:text-[#e6e6eb] cursor-pointer px-2 py-2"
            >
              Voltar
            </button>
          )}

          {etapa === 1 ? (
            <button
              type="button"
              onClick={() => setEtapa(2)}
              className="px-4 py-2.5 rounded-xl bg-slate-900 dark:bg-orange-600 hover:bg-slate-800 dark:hover:bg-orange-500 text-white text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer min-h-[44px]"
            >
              <span>Definir meta semanal</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => aoConcluir({ concursoId, metaSemanalQuestoes: metaSemanal })}
              className="px-4 py-2.5 rounded-xl bg-slate-900 dark:bg-orange-600 hover:bg-slate-800 dark:hover:bg-orange-500 text-white text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer min-h-[44px]"
            >
              <Check className="w-3.5 h-3.5" />
              <span>Começar estudos</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
