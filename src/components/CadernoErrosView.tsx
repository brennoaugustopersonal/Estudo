import React, { useMemo, useRef, useState } from 'react';
import { Printer, Search } from 'lucide-react';
import { useApp } from '../context/AppContext';
import type { Questao } from '../types';
import { criarBusca } from '../utils/buscaTexto';
import { buscarQuestaoCaderno } from '../utils/revisaoCadernos';
import { calcularCausaMaisFrequente, obterRotuloTipoErro } from '../utils/studyAnalytics';
import { vinculos } from '../utils/versoesQuestoes';
import { AlternativasCorrigidas, EnunciadoQuestao, ProcedenciaQuestao } from './QuestaoConteudo';
import { QuestionExplanation } from './QuestionExplanation';
import { ResponderQuestao } from './ResponderQuestao';

const CAMPO =
  'w-full min-h-11 px-3 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-600';
const BOTAO = 'min-h-11 px-4 text-sm font-semibold rounded-lg cursor-pointer transition-colors';
const POR_PAGINA = 15;

export const CadernoErrosView: React.FC = () => {
  const {
    tentativas,
    todasQuestoes,
    bancoQuestoesCarregando,
    estatisticas,
    registrarTentativa,
    anotacoesQuestoes,
    salvarAnotacaoQuestao,
    salvarPendencias,
    erroPersistencia,
    concursoAtivo,
    setAbaAtiva,
  } = useApp();

  const [causa, setCausa] = useState('TODAS');
  const [materia, setMateria] = useState('TODAS');
  const [busca, setBusca] = useState('');
  const [limite, setLimite] = useState(POR_PAGINA);
  const [aberta, setAberta] = useState<{ id: string; modo: 'refazer' | 'resposta' } | null>(null);
  // Quem acerta ao refazer sai do caderno só na próxima visita, para o aluno ver o resultado.
  const [resolvidas, setResolvidas] = useState<Record<string, boolean>>({});
  const [notaAnteriorEmEdicao, setNotaAnteriorEmEdicao] = useState<string | null>(null);
  const [notaSalvaId, setNotaSalvaId] = useState<string | null>(null);

  const notasAnteriores = useMemo(
    () => vinculos.notasAnteriores(anotacoesQuestoes, notaAnteriorEmEdicao),
    [anotacoesQuestoes, notaAnteriorEmEdicao]
  );

  // `tentativas` vem da mais nova para a mais antiga: a primeira de cada questão é a que vale.
  const ultimas = useMemo(() => {
    const mapa = new Map<string, (typeof tentativas)[number]>();
    for (const t of tentativas) if (!mapa.has(t.questaoId)) mapa.set(t.questaoId, t);
    return mapa;
  }, [tentativas]);

  // A posição fica fixa durante a visita: refazer uma questão não a joga para o topo da lista.
  const ordem = useRef(new Map<string, number>());
  const questoes: Questao[] = useMemo(() => {
    const banco = new Map(todasQuestoes.map((q) => [q.id, q]));
    const erradas = [...ultimas.values()].filter((t) => !t.acertou || t.tipoErro === 'CHUTE' || resolvidas[t.questaoId]);
    for (const t of erradas) if (!ordem.current.has(t.questaoId)) ordem.current.set(t.questaoId, ordem.current.size);
    return erradas
      .sort((a, b) => ordem.current.get(a.questaoId)! - ordem.current.get(b.questaoId)!)
      .flatMap((t) => banco.get(t.questaoId) ?? buscarQuestaoCaderno(t.questaoId) ?? []);
  }, [ultimas, todasQuestoes, resolvidas]);

  const materias = useMemo(() => [...new Set(questoes.map((q) => q.disciplinaNome))].sort((a, b) => a.localeCompare(b)), [questoes]);
  const causas = useMemo(
    () => [...new Set(questoes.map((q) => ultimas.get(q.id)?.tipoErro ?? 'FALTA_CONHECIMENTO'))],
    [questoes, ultimas]
  );
  const filtradas = useMemo(() => {
    const encontra = criarBusca(busca);
    return questoes.filter(
      (q) =>
        (materia === 'TODAS' || q.disciplinaNome === materia) &&
        (causa === 'TODAS' || (ultimas.get(q.id)?.tipoErro ?? 'FALTA_CONHECIMENTO') === causa) &&
        encontra(`${q.enunciado} ${q.disciplinaNome} ${q.topicoNome} ${q.conceitoChave ?? ''}`)
    );
  }, [questoes, materia, causa, busca, ultimas]);
  const causaPrincipal = useMemo(() => calcularCausaMaisFrequente(estatisticas.distribuicaoErros), [estatisticas.distribuicaoErros]);

  const salvarNota = (id: string) => {
    salvarPendencias();
    setNotaSalvaId(id);
  };
  const imprimir = () => {
    setLimite(filtradas.length);
    setAberta(null);
    setTimeout(() => window.print(), 100);
  };

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">Caderno de erros</h1>
          <p className="text-sm text-slate-600 mt-1 max-w-2xl print:hidden">
            Aqui ficam as questões que você errou ou acertou no chute. Refaça até acertar com segurança e elas saem do caderno.
          </p>
          <p className="hidden print:block text-sm">{concursoAtivo.nome}</p>
          {questoes.length > 0 && (
            <p className="text-sm text-slate-700 mt-2 tabular-nums">
              {questoes.length} {questoes.length === 1 ? 'questão' : 'questões'}
              {causaPrincipal && `. Motivo mais comum: ${causaPrincipal.rotulo.toLowerCase()} (${causaPrincipal.quantidade})`}
            </p>
          )}
        </div>
        {filtradas.length > 0 && (
          <button
            type="button"
            onClick={imprimir}
            className={`${BOTAO} text-slate-800 border border-slate-300 hover:bg-slate-50 inline-flex items-center gap-2 print:hidden`}
          >
            <Printer className="w-4 h-4" aria-hidden="true" /> Imprimir com respostas
          </button>
        )}
      </header>

      {questoes.length > 0 && (
        <section aria-label="Filtros" className="grid gap-3 sm:grid-cols-3 print:hidden">
          <label className="space-y-1.5">
            <span className="text-xs font-semibold text-slate-700">Matéria</span>
            <select value={materia} onChange={(e) => setMateria(e.target.value)} className={CAMPO}>
              <option value="TODAS">Todas</option>
              {materias.map((m) => <option key={m} value={m}>{m}</option>)}
            </select>
          </label>
          <label className="space-y-1.5">
            <span className="text-xs font-semibold text-slate-700">Motivo do erro</span>
            <select value={causa} onChange={(e) => setCausa(e.target.value)} className={CAMPO}>
              <option value="TODAS">Todos</option>
              {causas.map((c) => <option key={c} value={c}>{obterRotuloTipoErro(c)}</option>)}
            </select>
          </label>
          <label className="space-y-1.5">
            <span className="text-xs font-semibold text-slate-700">Buscar</span>
            <span className="relative block">
              <Search className="w-4 h-4 absolute left-3 top-3.5 text-slate-500" aria-hidden="true" />
              <input
                type="search"
                value={busca}
                onChange={(e) => setBusca(e.target.value)}
                placeholder="Palavra do enunciado ou assunto"
                className={`${CAMPO} pl-9`}
              />
            </span>
          </label>
        </section>
      )}

      {notasAnteriores.length > 0 && (
        <details className="rounded-xl border border-slate-200 bg-white p-4 text-sm print:hidden">
          <summary className="cursor-pointer font-semibold text-slate-900 min-h-6">
            Anotações de questões que foram reescritas ({notasAnteriores.length})
          </summary>
          <p className="mt-2 text-slate-600">Confira a regra atual antes de usar estas notas.</p>
          {notasAnteriores.map((id) => (
            <label key={id} className="mt-3 block break-words text-xs text-slate-600">
              {id}
              <textarea
                className={`${CAMPO} mt-1 py-2.5`}
                value={anotacoesQuestoes[id] ?? ''}
                onFocus={() => setNotaAnteriorEmEdicao(id)}
                onChange={(e) => salvarAnotacaoQuestao(id, e.target.value)}
                onBlur={() => {
                  setNotaAnteriorEmEdicao(null);
                  salvarNota(id);
                }}
              />
              {notaSalvaId === id && <span role="status">{erroPersistencia || 'Anotação salva.'}</span>}
            </label>
          ))}
        </details>
      )}

      {bancoQuestoesCarregando ? (
        <p role="status" className="text-sm text-slate-600">Carregando questões…</p>
      ) : questoes.length === 0 ? (
        <section className="bg-white border border-slate-200 rounded-xl p-6 max-w-xl space-y-3">
          <h2 className="text-lg font-bold text-slate-900">
            {tentativas.length ? 'Nenhum erro pendente' : 'Seu caderno ainda está vazio'}
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            {tentativas.length
              ? 'Você já refez tudo o que tinha errado. Novos erros entram aqui sozinhos.'
              : 'Resolva algumas questões. As que você errar aparecem aqui com o comentário e um espaço para anotar.'}
          </p>
          <button type="button" onClick={() => setAbaAtiva('questoes')} className={`${BOTAO} text-white bg-orange-600 hover:bg-orange-700`}>
            Resolver questões
          </button>
        </section>
      ) : filtradas.length === 0 ? (
        <p role="status" className="text-sm text-slate-600">Nenhuma questão com esses filtros.</p>
      ) : (
        <ol className="space-y-4">
          {filtradas.slice(0, limite).map((questao) => {
            const tentativa = ultimas.get(questao.id);
            const modo = aberta?.id === questao.id ? aberta.modo : null;
            const refeita = resolvidas[questao.id];
            return (
              <li key={questao.id} className="bg-white border border-slate-200 rounded-xl p-4 sm:p-5 space-y-4 print:break-inside-avoid">
                <div className="space-y-2">
                  <p className="text-sm text-slate-600">
                    <strong className="font-semibold text-slate-900">{questao.disciplinaNome}</strong> · {questao.topicoNome}
                  </p>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-slate-700">
                    <ProcedenciaQuestao questao={questao} />
                    <span className={refeita ? 'font-semibold text-emerald-700' : ''}>
                      {refeita
                        ? 'Refeita com acerto'
                        : tentativa?.acertou
                          ? 'Acertou no chute'
                          : `Motivo: ${obterRotuloTipoErro(tentativa?.tipoErro).toLowerCase()}`}
                    </span>
                  </div>
                </div>

                {modo === 'refazer' ? (
                  <ResponderQuestao
                    questao={questao}
                    tipoErro={tentativa?.tipoErro}
                    onResponder={(dada) => {
                      if (dada.acertou) setResolvidas((r) => ({ ...r, [questao.id]: true }));
                      registrarTentativa(questao, dada.letra, dada.segundos, 'MEDIA', dada.acertou ? undefined : tentativa?.tipoErro ?? 'FALTA_CONHECIMENTO');
                    }}
                  />
                ) : (
                  <EnunciadoQuestao questao={questao} recolherTexto />
                )}

                <div className={modo === 'resposta' ? 'space-y-4' : 'hidden print:block space-y-4'}>
                  <AlternativasCorrigidas questao={questao} resposta={tentativa?.respostaUsuario} />
                  {modo === 'resposta' && <QuestionExplanation questao={questao} tipoErro={tentativa?.tipoErro} compact />}
                  <p className="hidden print:block text-sm">{questao.explicacao}</p>
                </div>

                <div className="flex flex-wrap gap-2 print:hidden">
                  {modo !== 'refazer' && (
                    <button
                      type="button"
                      onClick={() => setAberta({ id: questao.id, modo: 'refazer' })}
                      className={`${BOTAO} text-white bg-orange-600 hover:bg-orange-700`}
                    >
                      Refazer
                    </button>
                  )}
                  <button
                    type="button"
                    aria-expanded={modo !== null}
                    onClick={() => setAberta(modo ? null : { id: questao.id, modo: 'resposta' })}
                    className={`${BOTAO} text-slate-800 border border-slate-300 hover:bg-slate-50`}
                  >
                    {modo ? 'Fechar' : 'Ver resposta'}
                  </button>
                </div>

                <label className="block space-y-1.5">
                  <span className="text-xs font-semibold text-slate-700">Minha anotação</span>
                  <textarea
                    rows={2}
                    value={anotacoesQuestoes[questao.id] ?? ''}
                    onChange={(e) => salvarAnotacaoQuestao(questao.id, e.target.value)}
                    onBlur={() => salvarNota(questao.id)}
                    placeholder="Por que errei e qual é a regra certa"
                    className={`${CAMPO} py-2.5 leading-relaxed`}
                  />
                  <span role="status" className="text-xs text-slate-600">
                    {notaSalvaId === questao.id ? erroPersistencia || 'Anotação salva.' : ''}
                  </span>
                </label>
              </li>
            );
          })}
        </ol>
      )}

      {filtradas.length > limite && (
        <button
          type="button"
          onClick={() => setLimite((n) => n + POR_PAGINA)}
          className={`${BOTAO} text-slate-800 border border-slate-300 hover:bg-slate-50 print:hidden`}
        >
          Mostrar mais ({filtradas.length - limite})
        </button>
      )}
    </div>
  );
};
