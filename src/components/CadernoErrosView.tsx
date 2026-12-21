import React, { useState, useMemo } from 'react';
import { useApp } from '../context/AppContext';
import { Questao } from '../types';
import { buscarQuestaoCaderno } from '../utils/revisaoCadernos';
import { vinculos } from '../utils/versoesQuestoes';
import {
  calcularCausaMaisFrequente,
  contarAnotacoesPreenchidas,
  obterRotuloTipoErro,
} from '../utils/studyAnalytics';
import { QuestionExplanation } from './QuestionExplanation';
import {
  Printer,
  CheckCircle,
  XCircle,
  RotateCcw,
  Save,
  Search,
  Lightbulb,
  Info,
} from 'lucide-react';

export const CadernoErrosView: React.FC = () => {
  const {
    tentativas,
    todasQuestoes,
    estatisticas,
    registrarTentativa,
    anotacoesQuestoes,
    salvarAnotacaoQuestao,
    salvarPendencias,
    erroPersistencia,
    concursoAtivo,
  } = useApp();

  const [filtroCausa, setFiltroCausa] = useState<string>('TODAS');
  const [filtroDisciplina, setFiltroDisciplina] = useState<string>('TODAS');
  const [termoBusca, setTermoBusca] = useState<string>('');
  const [questaoRefazendoId, setQuestaoRefazendoId] = useState<string | null>(null);
  const [respostaRefazer, setRespostaRefazer] = useState<string>('');
  const [feedbackRefazer, setFeedbackRefazer] = useState<{ acertou: boolean; explicacao: string } | null>(null);
  const [notaAnteriorEmEdicao, setNotaAnteriorEmEdicao] = useState<string | null>(null);
  const [notaSalvaId, setNotaSalvaId] = useState<string | null>(null);
  const notasAnteriores = useMemo(
    () => vinculos.notasAnteriores(anotacoesQuestoes, notaAnteriorEmEdicao),
    [anotacoesQuestoes, notaAnteriorEmEdicao]
  );

  // Identifica questões erradas ou respondidas por chute
  const { idsErros, modoExemplo } = useMemo(() => {
    const mapaTentativasRecentes: Record<string, { acertou: boolean; tipoErro?: string }> = {};
    tentativas.forEach((t) => {
      // Guarda o status mais recente da questão
      if (!mapaTentativasRecentes[t.questaoId]) {
        mapaTentativasRecentes[t.questaoId] = { acertou: t.acertou, tipoErro: t.tipoErro };
      }
    });

    const ids = Object.entries(mapaTentativasRecentes)
      .filter(([, info]) => !info.acertou || info.tipoErro === 'CHUTE')
      .map(([id]) => id);

    // Se o usuário ainda não tiver errado nenhuma (zero state), fornece 2 questões desafiadoras de exemplo
    if (ids.length === 0) {
      return {
        idsErros: ['cebraspe-pcma-procpenal-01', 'cebraspe-pcma-penal-01'],
        modoExemplo: true,
      };
    }
    return { idsErros: ids, modoExemplo: false };
  }, [tentativas]);

  // Lista de objetos Questao presentes no caderno de erros (inclui recortes)
  const questoesNoCaderno: Questao[] = useMemo(() => {
    const ids = new Set(idsErros);
    const questoes = todasQuestoes.filter(q => ids.delete(q.id));
    for (const id of ids) {
      const questao = buscarQuestaoCaderno(id);
      if (questao) questoes.push(questao);
    }
    return questoes;
  }, [idsErros, todasQuestoes]);

  const causaMaisFrequente = useMemo(
    () => calcularCausaMaisFrequente(estatisticas.distribuicaoErros),
    [estatisticas.distribuicaoErros]
  );

  const totalAnotacoesPreenchidas = useMemo(
    () => contarAnotacoesPreenchidas(anotacoesQuestoes),
    [anotacoesQuestoes]
  );

  // Disciplinas disponíveis para filtro
  const disciplinasDisponiveis = useMemo(() => {
    const setDisc = new Set(questoesNoCaderno.map((q) => q.disciplinaNome));
    return Array.from(setDisc);
  }, [questoesNoCaderno]);

  // Filtragem combinada
  const questoesFiltradas = useMemo(() => {
    return questoesNoCaderno.filter((q) => {
      if (filtroDisciplina !== 'TODAS' && q.disciplinaNome !== filtroDisciplina) {
        return false;
      }

      if (filtroCausa !== 'TODAS') {
        const tentativa = tentativas.find((t) => t.questaoId === q.id);
        const causa = tentativa?.tipoErro || 'FALTA_CONHECIMENTO';
        if (causa !== filtroCausa) return false;
      }

      if (termoBusca.trim() !== '') {
        const termo = termoBusca.toLowerCase();
        const textoBusca = `${q.enunciado} ${q.disciplinaNome} ${q.topicoNome} ${q.conceitoChave}`.toLowerCase();
        if (!textoBusca.includes(termo)) return false;
      }

      return true;
    });
  }, [questoesNoCaderno, filtroDisciplina, filtroCausa, termoBusca, tentativas]);

  const handleSalvarAnotacao = (questaoId: string) => {
    salvarPendencias();
    setNotaSalvaId(questaoId);
    setTimeout(() => {
      setNotaSalvaId((atual) => (atual === questaoId ? null : atual));
    }, 2500);
  };

  const handleIniciarRefazer = (questao: Questao) => {
    setQuestaoRefazendoId(questao.id);
    setRespostaRefazer('');
    setFeedbackRefazer(null);
  };

  const handleConfirmarRefazer = (questao: Questao) => {
    if (!respostaRefazer) return;
    const acertou = respostaRefazer.toUpperCase() === questao.gabaritoOficial.toUpperCase();
    registrarTentativa(questao, respostaRefazer, 45, 'ALTA');
    setFeedbackRefazer({
      acertou,
      explicacao: questao.explicacao,
    });
  };

  const handleImprimirCaderno = () => {
    window.print();
  };

  return (
    <div className="space-y-6">
      {/* Cabeçalho */}
      <div className="border-b border-slate-200 pb-4 flex flex-wrap items-center justify-between gap-4 print:hidden dark:border-[#1b1b22]">
        <div>
          <div className="flex items-center gap-2 text-xs text-slate-500 mb-1 dark:text-[#9898a6]">
            <span>Revisão Ativa & Superação de Falhas</span>
            <span aria-hidden="true">·</span>
            <span>{concursoAtivo.sigla}</span>
            <span aria-hidden="true">·</span>
            <span>Banca {concursoAtivo.banca}</span>
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-[#e6e6eb]">
            Caderno de Erros Inteligente
          </h1>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleImprimirCaderno}
            className="px-3.5 py-2 text-xs font-semibold text-slate-800 bg-white hover:bg-slate-50 border border-slate-300 rounded-lg shadow-xs transition-colors inline-flex items-center gap-1.5 cursor-pointer dark:text-[#dcdce4] dark:bg-[#0b0b0f] dark:hover:bg-[#15151d] dark:border-[#23232c]"
            title="Exportar versão para impressão e anotações manuais"
          >
            <Printer className="w-3.5 h-3.5 text-slate-600 dark:text-[#b4b4c2]" />
            <span>Imprimir / Exportar PDF</span>
          </button>
        </div>
      </div>

      {/* Visão de Impressão (Exibida somente ao imprimir) */}
      <div className="hidden print:block space-y-4 mb-6">
        <div className="border-b-2 border-orange-600 pb-2">
          <h1 className="text-xl font-bold">Caderno Oficial de Erros para Revisão Pessoal</h1>
          <p className="text-xs text-slate-600 dark:text-[#b4b4c2]">
            Concurso: {concursoAtivo.nome} ({concursoAtivo.cargo}) · Banca: {concursoAtivo.banca}
          </p>
        </div>
      </div>

      {/* Painel de Métricas e Diagnóstico de Causas */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 print:hidden">
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs text-center dark:bg-[#0b0b0f] dark:border-[#1b1b22]">
          <span className="text-xs text-slate-500 block mb-1 dark:text-[#9898a6]">Questões no Caderno</span>
          <span className="text-2xl font-bold text-rose-700 font-mono tabular-nums dark:text-rose-300">
            {modoExemplo ? 0 : questoesNoCaderno.length}
          </span>
          <span className="text-slate-500 block text-[11px] mt-0.5 dark:text-[#9898a6]">
            {modoExemplo ? '2 exemplos para treino' : 'pontos de atenção'}
          </span>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs text-center dark:bg-[#0b0b0f] dark:border-[#1b1b22]">
          <span className="text-xs text-slate-500 block mb-1 dark:text-[#9898a6]">Anotações Registradas</span>
          <span className="text-2xl font-bold text-orange-700 font-mono tabular-nums dark:text-[#f97316]">
            {totalAnotacoesPreenchidas}
          </span>
          <span className="text-slate-500 block text-[11px] mt-0.5 dark:text-[#9898a6]">lições documentadas</span>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs text-center dark:bg-[#0b0b0f] dark:border-[#1b1b22]">
          <span className="text-xs text-slate-500 block mb-1 dark:text-[#9898a6]">Causa Mais Frequente</span>
          <span
            className="text-xs font-bold text-slate-900 block truncate mt-1 dark:text-[#e6e6eb]"
            title={causaMaisFrequente?.rotulo || 'Nenhum erro registrado ainda'}
          >
            {causaMaisFrequente ? causaMaisFrequente.rotulo : 'Sem erros registrados'}
          </span>
          <span className="text-slate-500 block text-[11px] mt-0.5 dark:text-[#9898a6]">
            {causaMaisFrequente
              ? `${causaMaisFrequente.quantidade} ${causaMaisFrequente.quantidade === 1 ? 'ocorrência' : 'ocorrências'}`
              : 'diagnóstico cognitivo'}
          </span>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs text-center dark:bg-[#0b0b0f] dark:border-[#1b1b22]">
          <span className="text-xs text-slate-500 block mb-1 dark:text-[#9898a6]">Estratégia Recomendada</span>
          <span className="text-xs font-bold text-emerald-700 block mt-1 dark:text-emerald-300">
            Refazer Questões
          </span>
          <span className="text-slate-500 block text-[11px] mt-0.5 dark:text-[#9898a6]">eliminar reincidência</span>
        </div>
      </div>

      {notasAnteriores.length > 0 && (
        <section className="space-y-3 rounded-xl border border-amber-300 p-4 text-sm">
          <h2 className="font-semibold">Anotações de versões anteriores ({notasAnteriores.length})</h2>
          <p>Estas questões foram reescritas. Confira a regra atual antes de usar suas notas antigas.</p>
          {notasAnteriores.map(id => (
            <label key={id} className="block break-words text-xs">
              {id}
              <textarea
                className="mt-1 block w-full rounded-lg border border-slate-300 bg-transparent p-3 text-sm"
                value={anotacoesQuestoes[id] ?? ''}
                onFocus={() => setNotaAnteriorEmEdicao(id)}
                onChange={e => salvarAnotacaoQuestao(id, e.target.value)}
                onBlur={() => {
                  setNotaAnteriorEmEdicao(null);
                  handleSalvarAnotacao(id);
                }}
              />
              {notaSalvaId === id && <span role="status">{erroPersistencia || 'Nota salva no dispositivo.'}</span>}
            </label>
          ))}
        </section>
      )}

      {modoExemplo && (
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-3.5 text-xs text-slate-700 flex items-start gap-2.5 print:hidden dark:bg-[#101016] dark:border-[#1b1b22] dark:text-[#cfcfd8]">
          <Info className="w-4 h-4 text-slate-500 shrink-0 mt-0.5 dark:text-[#9898a6]" />
          <p>
            Você ainda não possui erros ou chutes registrados nas suas tentativas. Abaixo exibimos{' '}
            <strong className="text-slate-900 dark:text-[#e6e6eb]">2 questões de alta complexidade como exemplo</strong> para você testar o modo Refazer e as anotações pessoais.
          </p>
        </div>
      )}

      {/* Barra de Filtros e Busca */}
      <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-xs space-y-3 print:hidden dark:bg-[#0b0b0f] dark:border-[#1b1b22]">
        <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
          {/* Campo de Busca */}
          <div className="relative flex-1 min-w-[200px]">
            <Search className="w-3.5 h-3.5 absolute left-3 top-2.5 text-slate-500 dark:text-[#9898a6]" />
            <input
              type="text"
              value={termoBusca}
              onChange={(e) => setTermoBusca(e.target.value)}
              placeholder="Buscar por termo, pegadinha ou disciplina..."
              className="w-full pl-9 pr-3 py-1.5 text-xs rounded-lg border border-slate-300 focus:outline-none focus:ring-1 focus:ring-orange-600 dark:border-[#23232c]"
            />
          </div>

          {/* Filtro por Disciplina */}
          <div className="flex items-center gap-1.5">
            <span className="text-slate-500 text-[11px] font-semibold dark:text-[#9898a6]">Matéria:</span>
            <select
              value={filtroDisciplina}
              aria-label="Filtrar por matéria"
              onChange={(e) => setFiltroDisciplina(e.target.value)}
              className="px-2.5 py-1.5 text-xs rounded-lg border border-slate-300 bg-white text-slate-800 dark:border-[#23232c] dark:bg-[#0b0b0f] dark:text-[#dcdce4]"
            >
              <option value="TODAS">Todas as Matérias</option>
              {disciplinasDisponiveis.map((disc) => (
                <option key={disc} value={disc}>
                  {disc}
                </option>
              ))}
            </select>
          </div>

          {/* Filtro por Causa de Erro */}
          <div className="flex items-center gap-1.5">
            <span className="text-slate-500 text-[11px] font-semibold dark:text-[#9898a6]">Causa:</span>
            <select
              value={filtroCausa}
              aria-label="Filtrar por causa do erro"
              onChange={(e) => setFiltroCausa(e.target.value)}
              className="px-2.5 py-1.5 text-xs rounded-lg border border-slate-300 bg-white text-slate-800 dark:border-[#23232c] dark:bg-[#0b0b0f] dark:text-[#dcdce4]"
            >
              <option value="TODAS">Todas as Causas</option>
              <option value="FALTA_CONHECIMENTO">Falta de Conhecimento</option>
              <option value="INTERPRETACAO">Interpretação de Texto</option>
              <option value="DESATENCAO">Desatenção à Pegadinha</option>
              <option value="CONFUSAO_CONCEITUAL">Confusão Conceitual</option>
              <option value="CHUTE">Chute / Insegurança</option>
            </select>
          </div>
        </div>
      </div>

      {/* Lista de Questões do Caderno de Erros */}
      <div className="space-y-4">
        {questoesFiltradas.length === 0 ? (
          <div className="bg-white border border-slate-200 rounded-xl p-8 text-center space-y-3 dark:bg-[#0b0b0f] dark:border-[#1b1b22]">
            <CheckCircle className="w-10 h-10 text-emerald-600 mx-auto dark:text-emerald-300" />
            <h3 className="text-base font-bold text-slate-900 dark:text-[#e6e6eb]">
              Nenhuma questão pendente neste filtro!
            </h3>
            <p className="text-xs text-slate-500 max-w-sm mx-auto dark:text-[#9898a6]">
              Parabéns! Você resolveu ou superou os erros cadastrados com os filtros atuais.
            </p>
          </div>
        ) : (
          questoesFiltradas.map((questao, idx) => {
            const anotacao = anotacoesQuestoes[questao.id] ?? '';
            const tentativaRecente = tentativas.find((t) => t.questaoId === questao.id);
            const estaRefazendo = questaoRefazendoId === questao.id;

            return (
              <div
                key={questao.id}
                className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs space-y-4 print:border-b print:border-slate-300 print:shadow-none print:break-inside-avoid dark:bg-[#0b0b0f] dark:border-[#1b1b22]"
              >
                {/* Linha Superior: Metadados */}
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100 text-xs dark:border-[#1b1b22]">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-rose-700 font-mono dark:text-rose-300">
                      #{idx + 1}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-semibold text-slate-900 dark:text-[#e6e6eb]">{questao.disciplinaNome}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-slate-500 dark:text-[#9898a6]">{questao.topicoNome}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs text-slate-600 bg-slate-100 px-2 py-0.5 rounded dark:text-[#b4b4c2] dark:bg-[#14141c]">
                      {questao.banca} · {questao.ano}
                    </span>

                    {tentativaRecente && (
                      <span className="text-[11px] font-medium text-amber-800 bg-amber-50 px-2 py-0.5 rounded border border-amber-200 dark:text-[#facc15] dark:bg-amber-400/10 dark:border-amber-400/35">
                        {tentativaRecente.tipoErro === 'CHUTE'
                          ? 'Acerto por Chute'
                          : `Erro: ${obterRotuloTipoErro(tentativaRecente.tipoErro)}`}
                      </span>
                    )}
                  </div>
                </div>

                {/* Texto Base se houver */}
                {questao.textoBase && (
                  <div className="bg-slate-50 p-3.5 rounded-lg border border-slate-200 text-xs text-slate-700 leading-relaxed font-serif whitespace-pre-line dark:bg-[#101016] dark:border-[#1b1b22] dark:text-[#cfcfd8]">
                    {questao.textoBase}
                  </div>
                )}

                {/* Enunciado Oficial */}
                <div className="text-xs text-slate-900 leading-relaxed font-medium whitespace-pre-line dark:text-[#e6e6eb]">
                  {questao.enunciado}
                </div>

                {/* Alternativas de Resposta */}
                <div className="space-y-1.5 text-xs">
                  {questao.alternativas?.map((alt) => {
                    const ehCorreta = alt.letra.toUpperCase() === questao.gabaritoOficial.toUpperCase();
                    const selecionadaRefazer = estaRefazendo && respostaRefazer === alt.letra;

                    let estiloAlt = 'p-2.5 rounded-lg border border-slate-200 bg-slate-50/50 text-slate-700';
                    if (ehCorreta && !estaRefazendo) {
                      estiloAlt = 'p-2.5 rounded-lg border border-emerald-300 bg-emerald-50/70 text-emerald-950 font-medium dark:border-emerald-500/35 dark:bg-emerald-500/12';
                    }
                    if (selecionadaRefazer) {
                      estiloAlt = 'p-2.5 rounded-lg border border-orange-600 bg-slate-100 ring-1 ring-orange-600 font-medium text-slate-900 dark:bg-[#14141c] dark:text-[#e6e6eb]';
                    }

                    const conteudoAlternativa = (
                      <>
                        <span
                          className={`w-5 h-5 rounded flex items-center justify-center font-bold text-xs shrink-0 font-mono ${
                            ehCorreta && !estaRefazendo
                              ? 'bg-emerald-600 text-white'
                              : selecionadaRefazer
                              ? 'bg-orange-600 text-white'
                              : 'bg-slate-200 text-slate-700 dark:bg-[#1b1b22] dark:text-[#cfcfd8]'
                          }`}
                        >
                          {alt.letra}
                        </span>
                        <span className="leading-relaxed flex-1 text-left">{alt.texto}</span>
                      </>
                    );

                    if (estaRefazendo) {
                      return (
                        <button
                          key={alt.letra}
                          type="button"
                          onClick={() => setRespostaRefazer(alt.letra)}
                          aria-pressed={selecionadaRefazer}
                          className={`w-full flex items-start gap-2.5 transition-colors cursor-pointer hover:border-slate-400 ${estiloAlt}`}
                        >
                          {conteudoAlternativa}
                        </button>
                      );
                    }

                    return (
                      <div
                        key={alt.letra}
                        className={`flex items-start gap-2.5 transition-colors ${estiloAlt}`}
                      >
                        {conteudoAlternativa}
                      </div>
                    );
                  })}
                </div>

                {/* Painel do Modo Refazer */}
                {estaRefazendo ? (
                  <div className="p-4 bg-slate-50 border border-slate-300 rounded-xl space-y-3 print:hidden dark:bg-[#101016] dark:border-[#23232c]">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold text-slate-900 flex items-center gap-1.5 dark:text-[#e6e6eb]">
                        <RotateCcw className="w-3.5 h-3.5 text-slate-700 dark:text-[#cfcfd8]" />
                        Refazendo Questão
                      </span>
                      <button
                        onClick={() => setQuestaoRefazendoId(null)}
                        className="text-[11px] text-slate-500 hover:text-slate-800 dark:text-[#9898a6] dark:hover:text-[#e6e6eb]"
                      >
                        Cancelar
                      </button>
                    </div>

                    {!feedbackRefazer ? (
                      <div className="flex items-center justify-between pt-1">
                        <span className="text-[11px] text-slate-500 dark:text-[#9898a6]">
                          Selecione sua resposta acima e clique para validar:
                        </span>
                        <button
                          disabled={!respostaRefazer}
                          onClick={() => handleConfirmarRefazer(questao)}
                          className="px-3.5 py-1.5 text-xs font-bold text-white bg-orange-600 hover:bg-orange-700 disabled:opacity-40 rounded-lg transition-colors cursor-pointer"
                        >
                          Confirmar Resposta
                        </button>
                      </div>
                    ) : (
                      <div className="space-y-2 text-xs pt-1">
                        <div
                          className={`p-3 rounded-lg flex items-center gap-2 font-bold ${
                            feedbackRefazer.acertou
                              ? 'bg-emerald-100 text-emerald-900 border border-emerald-300 dark:bg-emerald-500/20 dark:text-emerald-300 dark:border-emerald-500/35'
                              : 'bg-rose-100 text-rose-900 border border-rose-300 dark:bg-rose-500/20 dark:text-rose-300 dark:border-rose-500/35'
                          }`}
                        >
                          {feedbackRefazer.acertou ? (
                            <>
                              <CheckCircle className="w-4 h-4 text-emerald-700 dark:text-emerald-300" />
                              <span>Resposta Correta! Você superou este erro.</span>
                            </>
                          ) : (
                            <>
                              <XCircle className="w-4 h-4 text-rose-700 dark:text-rose-300" />
                              <span>Ainda incorreta. O gabarito é opção {questao.gabaritoOficial}.</span>
                            </>
                          )}
                        </div>

                        <button
                          onClick={() => setQuestaoRefazendoId(null)}
                          className="px-3 py-1 text-xs font-semibold text-slate-700 bg-white border border-slate-300 rounded-md hover:bg-slate-100 dark:text-[#cfcfd8] dark:bg-[#0b0b0f] dark:border-[#23232c] dark:hover:bg-[#15151d]"
                        >
                          Concluir Refazer
                        </button>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="flex items-center justify-end print:hidden">
                    <button
                      onClick={() => handleIniciarRefazer(questao)}
                      className="px-3 py-1.5 text-xs font-semibold text-slate-700 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors inline-flex items-center gap-1.5 cursor-pointer dark:text-[#cfcfd8] dark:hover:text-[#e6e6eb] dark:bg-[#14141c] dark:hover:bg-[#23232c]"
                    >
                      <RotateCcw className="w-3.5 h-3.5" /> Refazer Esta Questão
                    </button>
                  </div>
                )}

                {/* Comentário pedagógico completo orientado pela causa do erro */}
                <QuestionExplanation
                  questao={questao}
                  tipoErro={tentativas.find((t) => t.questaoId === questao.id)?.tipoErro}
                  compact
                />

                {/* Minha Anotação de Aprendizado (Salva em localStorage) */}
                <div className="bg-orange-50/50 p-4 rounded-xl border border-orange-200/70 space-y-2 print:border-slate-300 print:bg-white dark:bg-orange-500/12">
                  <div className="flex items-center justify-between text-xs text-orange-900 dark:text-[#f97316]">
                    <span className="font-semibold flex items-center gap-1.5">
                      <Lightbulb className="w-3.5 h-3.5 text-amber-600 dark:text-[#facc15]" />
                      Minha Nota de Aprendizado Pessoal:
                    </span>
                    <span className="text-[11px] text-slate-500 print:hidden dark:text-[#9898a6]">
                      Salvo automaticamente no seu dispositivo
                    </span>
                  </div>

                  <textarea
                    rows={2}
                    value={anotacao}
                    onChange={e => salvarAnotacaoQuestao(questao.id, e.target.value)}
                    onBlur={() => handleSalvarAnotacao(questao.id)}
                    placeholder="Escreva aqui o porquê de ter errado e a regra mnemônica para não esquecer mais..."
                    className="w-full p-2.5 text-xs rounded-lg border border-orange-200 focus:outline-none focus:ring-1 focus:ring-orange-600 bg-white leading-relaxed print:border-b print:border-slate-300 dark:border-orange-500/35 dark:bg-[#0b0b0f]"
                  />

                  <div className="flex items-center justify-between gap-2 print:hidden">
                    <span className="text-[11px] font-medium text-emerald-700 dark:text-emerald-300" role="status">
                      {notaSalvaId === questao.id ? erroPersistencia || 'Nota salva no dispositivo.' : ''}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleSalvarAnotacao(questao.id)}
                      className="px-2.5 py-1 text-[11px] font-semibold text-orange-800 bg-orange-100 hover:bg-orange-200 rounded-md transition-colors inline-flex items-center gap-1 cursor-pointer dark:text-[#f97316] dark:bg-orange-500/20"
                    >
                      <Save className="w-3 h-3" /> Salvar Nota
                    </button>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
