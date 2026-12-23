import React, { useMemo, useState } from 'react';
import { ExternalLink, FileCheck2, ListChecks, Play, RotateCcw, Search } from 'lucide-react';
import { useApp } from '../context/AppContext';
import INDICE from '../data/provasReais/indice.json';
import { DISCIPLINAS_CANONICAS_MAP } from '../data/disciplinasCanonicas';
import { normalizarNomeBanca } from '../utils/examClipper';
import {
  concursosDaProva,
  minutosSugeridos,
  penalidadeDaProva,
  questoesDaProva,
  tituloDaProva,
  type ProvaReal,
} from '../utils/provasReais';

const PROVAS = INDICE as unknown as ProvaReal[];

const AREAS: { id: string; rotulo: string; categorias: ProvaReal['categoria'][] }[] = [
  { id: 'TODAS', rotulo: 'Todas', categorias: [] },
  { id: 'PC', rotulo: 'Polícia Civil', categorias: ['PC'] },
  { id: 'PM', rotulo: 'PM e Bombeiros', categorias: ['PM', 'CBM'] },
  { id: 'CFO', rotulo: 'Oficiais', categorias: ['CFO'] },
  { id: 'FEDERAL', rotulo: 'PF, PRF e federais', categorias: ['PF_PRF', 'OUTRAS'] },
  { id: 'PENAL', rotulo: 'Polícia Penal', categorias: ['POLICIA_PENAL'] },
  { id: 'OUTRAS', rotulo: 'Trânsito e perícia', categorias: ['TRANSITO', 'PERICIA'] },
];

const normalizar = (texto: string) =>
  texto.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

const nomeDisciplina = (id: string) =>
  DISCIPLINAS_CANONICAS_MAP[id] ?? DISCIPLINAS_CANONICAS_MAP[id.startsWith('geohistoria') ? 'geohistoria-militar' : id] ?? id;

const textoBusca = new Map(
  PROVAS.map((p) => [
    p.id,
    normalizar([p.orgao, p.cargo, p.ano, p.uf, p.banca, ...Object.keys(p.disciplinas).map(nomeDisciplina)].join(' ')),
  ])
);

export const ProvasReaisView: React.FC = () => {
  const {
    concursoAtivo,
    provasReais,
    erroProvasReais,
    recarregarProvasReais,
    mapaQuestoes,
    tentativas,
    abrirSimuladoComPreset,
    abrirQuestoesComFiltro,
  } = useApp();
  const [area, setArea] = useState('TODAS');
  const [banca, setBanca] = useState('TODAS');
  const [busca, setBusca] = useState('');

  // Última resposta do aluno em cada questão oficial.
  const ultimaResposta = useMemo(() => {
    const mapa = new Map<string, { acertou: boolean; data: string }>();
    for (const t of tentativas) {
      const id = provasReais?.apelidos.get(t.questaoId) ?? t.questaoId;
      const anterior = mapa.get(id);
      if (!anterior || t.dataTentativa > anterior.data) mapa.set(id, { acertou: t.acertou, data: t.dataTentativa });
    }
    return mapa;
  }, [tentativas, provasReais]);

  const { doCargo, demais } = useMemo(() => {
    const termo = normalizar(busca).trim();
    const categorias = AREAS.find((a) => a.id === area)?.categorias ?? [];
    const visiveis = PROVAS.filter(
      (p) =>
        (!categorias.length || categorias.includes(p.categoria)) &&
        (banca === 'TODAS' || normalizarNomeBanca(p.banca) === banca) &&
        (!termo || termo.split(/\s+/).every((parte) => textoBusca.get(p.id)?.includes(parte)))
    ).sort((a, b) => b.ano - a.ano || a.orgao.localeCompare(b.orgao));
    const cargo = visiveis.filter((p) => concursosDaProva(p).includes(concursoAtivo.id));
    return { doCargo: cargo, demais: visiveis.filter((p) => !cargo.includes(p)) };
  }, [area, banca, busca, concursoAtivo.id]);

  const resolver = (prova: ProvaReal) => {
    const questoes = questoesDaProva(prova, provasReais?.provas.get(prova.id), mapaQuestoes);
    if (!questoes.length) return;
    abrirSimuladoComPreset({
      questoesCustom: questoes,
      tituloCustom: tituloDaProva(prova),
      minutos: minutosSugeridos(prova),
      penalidade: penalidadeDaProva(prova),
    });
  };

  const cartao = (prova: ProvaReal) => {
    const itens = provasReais?.provas.get(prova.id) ?? [];
    let feitas = 0;
    let acertos = 0;
    for (const [, id] of itens) {
      const resposta = ultimaResposta.get(id);
      if (!resposta) continue;
      feitas++;
      if (resposta.acertou) acertos++;
    }
    const materias = Object.entries(prova.disciplinas).sort((a, b) => b[1] - a[1]);
    const parcial = prova.questoes < prova.ultimaNumerada * 0.75;
    return (
      <li
        key={prova.id}
        className="bg-white border border-slate-200 rounded-xl p-4 sm:p-5 flex flex-col gap-3 dark:bg-[#0b0b0f] dark:border-[#1b1b22]"
      >
        <div className="space-y-1">
          <h3 className="text-base font-bold text-slate-900 dark:text-[#e6e6eb]">
            {prova.orgao} <span className="tabular-nums">{prova.ano}</span>
          </h3>
          <p className="text-sm text-slate-700 dark:text-[#cfcfd8]">{prova.cargo}</p>
          <p className="text-xs text-slate-500 dark:text-[#9898a6]">
            {normalizarNomeBanca(prova.banca)} ·{' '}
            {prova.formato === 'CERTO_ERRADO' ? 'Certo ou errado' : `${prova.letras} alternativas`} ·{' '}
            <span className="tabular-nums">{prova.questoes}</span> questões
          </p>
        </div>

        <p className="text-xs leading-relaxed text-slate-600 dark:text-[#b4b4c2]">
          {materias.slice(0, 5).map(([id, n]) => `${nomeDisciplina(id)} (${n})`).join(', ')}
          {materias.length > 5 && ` e mais ${materias.length - 5}`}
        </p>

        {parcial && (
          <p className="text-xs text-amber-800 dark:text-[#facc15]">
            Caderno parcial: a numeração original vai até {prova.ultimaNumerada}.
          </p>
        )}

        {prova.gabaritoPreliminar && (
          <p className="text-xs text-amber-800 dark:text-[#facc15]">
            Gabarito preliminar: a banca ainda pode mudar respostas depois dos recursos.
          </p>
        )}

        {feitas > 0 && (
          <div>
            <div className="h-1.5 rounded-full bg-slate-100 overflow-hidden dark:bg-[#1b1b22]" aria-hidden="true">
              <div className="h-full bg-emerald-600" style={{ width: `${(feitas / prova.questoes) * 100}%` }} />
            </div>
            <p className="text-xs text-slate-600 mt-1.5 tabular-nums dark:text-[#b4b4c2]">
              {feitas} de {prova.questoes} respondidas, {Math.round((acertos / feitas) * 100)}% de acerto
            </p>
          </div>
        )}

        <div className="mt-auto flex flex-wrap items-center gap-2 pt-1">
          <button
            type="button"
            disabled={!itens.length}
            onClick={() => resolver(prova)}
            aria-label={`Resolver prova: ${tituloDaProva(prova)}`}
            className="inline-flex items-center gap-1.5 min-h-10 px-4 text-xs font-semibold text-white bg-orange-600 hover:bg-orange-700 rounded-lg transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Play className="w-3.5 h-3.5" aria-hidden="true" />
            Resolver prova
          </button>
          <button
            type="button"
            disabled={!itens.length}
            onClick={() => abrirQuestoesComFiltro({ concursoId: 'TODOS', provaId: prova.id, topicoNome: tituloDaProva(prova) })}
            aria-label={`Uma a uma, com comentário: ${tituloDaProva(prova)}`}
            className="inline-flex items-center gap-1.5 min-h-10 px-3 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed dark:text-[#cfcfd8] dark:bg-[#14141c] dark:hover:bg-[#23232c]"
          >
            <ListChecks className="w-3.5 h-3.5" aria-hidden="true" />
            Uma a uma
          </button>
          <a
            href={prova.fonteUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Caderno da banca: ${tituloDaProva(prova)} (abre outro site)`}
            className="inline-flex items-center gap-1 min-h-10 px-2 text-xs font-medium text-blue-600 hover:underline dark:text-[#facc15]"
          >
            Caderno da banca <ExternalLink className="w-3 h-3" aria-hidden="true" />
          </a>
        </div>
      </li>
    );
  };

  const bancas = [...new Set(PROVAS.map((p) => normalizarNomeBanca(p.banca)))].sort();

  return (
    <div className="space-y-6">
      <header className="border-b border-slate-200 pb-4 dark:border-[#1b1b22]">
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-[#e6e6eb]">Provas oficiais</h1>
        <p className="text-sm text-slate-600 mt-1 max-w-3xl leading-relaxed dark:text-[#b4b4c2]">
          {PROVAS.length} cadernos aplicados por Cebraspe e FGV
          {provasReais ? `, com ${provasReais.questoes.length.toLocaleString('pt-BR')} questões e o gabarito da banca` : ''}.
          Resolva a prova inteira com cronômetro ou treine uma questão por vez com o comentário.
        </p>
      </header>

      {erroProvasReais && !provasReais && (
        <div role="alert" className="flex flex-wrap items-center justify-between gap-3 bg-amber-50 border border-amber-200 rounded-xl p-4 text-sm text-amber-900 dark:bg-amber-400/10 dark:border-amber-400/35 dark:text-[#facc15]">
          <span>As questões não foram baixadas. Verifique a conexão e tente de novo.</span>
          <button
            type="button"
            onClick={recarregarProvasReais}
            className="inline-flex items-center gap-1.5 min-h-10 px-4 text-xs font-semibold text-white bg-orange-600 hover:bg-orange-700 rounded-lg cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" /> Tentar de novo
          </button>
        </div>
      )}

      <div className="space-y-3">
        <div className="flex flex-col sm:flex-row gap-3">
          <label className="relative flex-1">
            <span className="sr-only">Buscar prova por órgão, cargo, ano ou disciplina</span>
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" aria-hidden="true" />
            <input
              type="search"
              value={busca}
              onChange={(e) => setBusca(e.target.value)}
              placeholder="Órgão, cargo, ano ou disciplina"
              className="w-full min-h-11 pl-9 pr-3 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-500 dark:bg-[#0b0b0f] dark:border-[#2e2e3a] dark:text-[#e6e6eb] dark:placeholder:text-[#9898a6]"
            />
          </label>
          <label className="flex items-center gap-2 text-xs text-slate-600 dark:text-[#b4b4c2]">
            Banca
            <select
              value={banca}
              onChange={(e) => setBanca(e.target.value)}
              className="min-h-11 px-3 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 dark:bg-[#0b0b0f] dark:border-[#2e2e3a] dark:text-[#e6e6eb]"
            >
              <option value="TODAS">Todas</option>
              {bancas.map((b) => (
                <option key={b} value={b}>{b}</option>
              ))}
            </select>
          </label>
        </div>
        <div className="flex gap-2 overflow-x-auto pb-1 -mx-4 px-4 sm:mx-0 sm:px-0 sm:flex-wrap" role="group" aria-label="Filtrar por área">
          {AREAS.map((a) => (
            <button
              key={a.id}
              type="button"
              aria-pressed={area === a.id}
              onClick={() => setArea(a.id)}
              className={`shrink-0 min-h-10 px-3.5 text-xs font-semibold rounded-full border transition-colors cursor-pointer ${
                area === a.id
                  ? 'bg-slate-900 text-white border-slate-900 dark:bg-[#e6e6eb] dark:text-[#050506] dark:border-[#e6e6eb]'
                  : 'bg-white text-slate-700 border-slate-300 hover:border-slate-400 dark:bg-[#0b0b0f] dark:text-[#cfcfd8] dark:border-[#2e2e3a]'
              }`}
            >
              {a.rotulo}
            </button>
          ))}
        </div>
      </div>

      {doCargo.length > 0 && (
        <section aria-labelledby="provas-cargo" className="space-y-3">
          <h2 id="provas-cargo" className="text-lg font-bold text-slate-900 flex items-center gap-2 dark:text-[#e6e6eb]">
            <FileCheck2 className="w-5 h-5 text-emerald-700 dark:text-emerald-300" aria-hidden="true" />
            Do seu concurso: {concursoAtivo.sigla}
          </h2>
          <ul className="grid gap-4 md:grid-cols-2">{doCargo.map(cartao)}</ul>
        </section>
      )}

      <section aria-labelledby="provas-demais" className="space-y-3">
        <h2 id="provas-demais" className="text-lg font-bold text-slate-900 dark:text-[#e6e6eb]">
          {doCargo.length > 0 ? 'Outras provas' : 'Todas as provas'}{' '}
          <span className="text-sm font-normal text-slate-500 tabular-nums dark:text-[#9898a6]">({demais.length})</span>
        </h2>
        {doCargo.length === 0 && !busca && area === 'TODAS' && banca === 'TODAS' && (
          <p className="text-sm text-slate-600 max-w-3xl dark:text-[#b4b4c2]">
            Ainda não temos um caderno de {concursoAtivo.sigla}. Provas de cargos parecidos cobram boa parte das mesmas
            matérias, e o treino do seu concurso já usa as questões que cabem no edital.
          </p>
        )}
        {demais.length > 0 ? (
          <ul className="grid gap-4 md:grid-cols-2">{demais.map(cartao)}</ul>
        ) : doCargo.length === 0 ? (
          <div role="status" className="bg-white border border-slate-200 rounded-xl p-8 text-center space-y-3 dark:bg-[#0b0b0f] dark:border-[#1b1b22]">
            <p className="text-sm text-slate-700 dark:text-[#cfcfd8]">Nenhuma prova com esses filtros.</p>
            <button
              type="button"
              onClick={() => { setArea('TODAS'); setBanca('TODAS'); setBusca(''); }}
              className="min-h-10 px-4 text-xs font-semibold text-white bg-orange-600 hover:bg-orange-700 rounded-lg cursor-pointer"
            >
              Limpar filtros
            </button>
          </div>
        ) : null}
      </section>

      <p className="text-xs text-slate-500 max-w-3xl leading-relaxed dark:text-[#9898a6]">
        Ficam fora do caderno as questões anuladas pela banca e as que dependem de texto ou figura sem reprodução
        completa. O tempo sugerido acompanha o número de questões objetivas disponíveis. Nas provas de certo ou errado do
        Cebraspe, cada erro desconta um acerto, como no edital.
      </p>
    </div>
  );
};
