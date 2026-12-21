import React, { useMemo, useState } from 'react';
import { PERFIS_BANCAS, type BancaPerfilKey } from '../data/bancasPerfil';
import { useApp } from '../context/AppContext';
import { calcularRaioXBanca } from '../utils/bancaEditalIntelligence';
import { ShieldCheck, HelpCircle, Award, BarChart3, Target, ArrowRight } from 'lucide-react';

type GrupoBanca = 'TODAS' | 'NACIONAIS' | 'FFAA' | 'REGIONAIS';

const OPCOES_BANCA: { id: BancaPerfilKey; label: string; grupo: Exclude<GrupoBanca, 'TODAS'> }[] = [
  { id: 'cebraspe', label: 'CEBRASPE', grupo: 'NACIONAIS' },
  { id: 'fgv', label: 'FGV', grupo: 'NACIONAIS' },
  { id: 'cesgranrio', label: 'CESGRANRIO', grupo: 'NACIONAIS' },
  { id: 'fcc', label: 'FCC', grupo: 'NACIONAIS' },
  { id: 'vunesp', label: 'VUNESP', grupo: 'NACIONAIS' },
  { id: 'ibfc', label: 'IBFC', grupo: 'NACIONAIS' },
  { id: 'idecan', label: 'IDECAN', grupo: 'NACIONAIS' },
  { id: 'aocp', label: 'AOCP', grupo: 'NACIONAIS' },
  { id: 'quadrix', label: 'QUADRIX', grupo: 'NACIONAIS' },
  { id: 'iades', label: 'IADES', grupo: 'NACIONAIS' },
  { id: 'consulplan', label: 'CONSULPLAN', grupo: 'NACIONAIS' },
  { id: 'fundatec', label: 'FUNDATEC', grupo: 'REGIONAIS' },
  { id: 'selecon', label: 'SELECON', grupo: 'REGIONAIS' },
  { id: 'fsadu', label: 'FSADU', grupo: 'REGIONAIS' },
  { id: 'uema', label: 'UEMA / PAES', grupo: 'REGIONAIS' },
  { id: 'nucepe', label: 'NUCEPE', grupo: 'REGIONAIS' },
  { id: 'decex', label: 'DECEx · Exército', grupo: 'FFAA' },
  { id: 'depens', label: 'DEPENS · FAB', grupo: 'FFAA' },
  { id: 'marinha', label: 'CPESPM · Marinha', grupo: 'FFAA' },
];

export const BancaProfileView: React.FC = () => {
  const { todasQuestoes, tentativas, abrirQuestoesComFiltro } = useApp();
  const [bancaSelecionada, setBancaSelecionada] = useState<BancaPerfilKey>('cebraspe');
  const [grupo, setGrupo] = useState<GrupoBanca>('TODAS');

  const bancasVisiveis =
    grupo === 'TODAS' ? OPCOES_BANCA : OPCOES_BANCA.filter((b) => b.grupo === grupo);

  const perfil = PERFIS_BANCAS[bancaSelecionada];
  const raioX = useMemo(
    () => calcularRaioXBanca(bancaSelecionada, todasQuestoes, tentativas),
    [bancaSelecionada, todasQuestoes, tentativas]
  );

  const qtdNacionais = OPCOES_BANCA.filter((b) => b.grupo === 'NACIONAIS').length;
  const qtdFfaa = OPCOES_BANCA.filter((b) => b.grupo === 'FFAA').length;
  const qtdRegionais = OPCOES_BANCA.filter((b) => b.grupo === 'REGIONAIS').length;

  const handleTrocarGrupo = (novoGrupo: GrupoBanca) => {
    setGrupo(novoGrupo);
    const lista =
      novoGrupo === 'TODAS' ? OPCOES_BANCA : OPCOES_BANCA.filter((b) => b.grupo === novoGrupo);
    if (!lista.some((b) => b.id === bancaSelecionada) && lista[0]) {
      setBancaSelecionada(lista[0].id);
    }
  };

  return (
    <div className="space-y-6 animate-fade-slide-up">
      <div className="space-y-4 border-b border-slate-200 dark:border-[#1b1b22] pb-5">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-[#9898a6] mb-1">
              <span>Engenharia Reversa de Estilo</span>
              <span aria-hidden="true">·</span>
              <span className="text-orange-700 dark:text-[#facc15] font-semibold">
                {OPCOES_BANCA.length} Bancas Mapeadas
              </span>
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-[#e6e6eb]">
              Perfil Técnico das Bancas Organizadoras
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 dark:bg-[#101016] border border-slate-200 dark:border-[#1b1b22] rounded-lg shrink-0">
            {(
              [
                { id: 'TODAS', label: `Todas (${OPCOES_BANCA.length})` },
                { id: 'NACIONAIS', label: `Nacionais (${qtdNacionais})` },
                { id: 'FFAA', label: `Forças Armadas (${qtdFfaa})` },
                { id: 'REGIONAIS', label: `Regionais (${qtdRegionais})` },
              ] as const
            ).map((g) => (
              <button
                key={g.id}
                type="button"
                onClick={() => handleTrocarGrupo(g.id)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                  grupo === g.id
                    ? 'bg-white dark:bg-orange-600 text-slate-900 dark:text-white shadow-xs'
                    : 'text-slate-600 dark:text-[#9898a6] hover:text-slate-900 dark:hover:text-[#e6e6eb]'
                }`}
              >
                {g.label}
              </button>
            ))}
          </div>
        </div>

        {/* Banca Selector */}
        <div className="flex flex-wrap items-center gap-1.5">
          {bancasVisiveis.map((b) => (
            <button
              key={b.id}
              type="button"
              onClick={() => setBancaSelecionada(b.id)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap cursor-pointer ${
                bancaSelecionada === b.id
                  ? 'bg-slate-900 dark:bg-orange-600/20 text-white dark:text-[#f97316] border-slate-900 dark:border-[#f97316]/60'
                  : 'bg-white dark:bg-[#0b0b0f] text-slate-600 dark:text-[#cfcfd8] border-slate-200 dark:border-[#1b1b22] hover:border-slate-300 dark:hover:border-[#23232c] hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {b.label}
            </button>
          ))}
        </div>
      </div>

      {/* Main Profile Info */}
      <div className="bg-white dark:bg-[#0b0b0f] border border-slate-200 dark:border-[#1b1b22] rounded-xl p-6 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 dark:border-[#1b1b22] pb-4">
          <div>
            <span className="text-xs text-slate-500 dark:text-[#9898a6] block mb-0.5">{perfil.origem}</span>
            <h2 className="text-xl font-bold text-slate-900 dark:text-[#e6e6eb]">
              {perfil.nome} ({perfil.apelido})
            </h2>
          </div>
          {['decex', 'depens', 'marinha'].includes(perfil.id) && (
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-700 dark:text-[#facc15]">
              <Award className="w-4 h-4" />
              Forças Armadas
            </span>
          )}
        </div>

        {/* Raio-X Estatístico Real da Banca */}
        <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#101016] border border-slate-200 dark:border-[#1b1b22] space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-[#e6e6eb]">
              <BarChart3 className="w-4 h-4 text-orange-600 dark:text-[#f97316]" />
              Estatísticas da amostra ({perfil.apelido})
            </div>
            <span className="text-[11px] font-medium text-slate-500 dark:text-[#9898a6]">
              Cruzado ao vivo com o banco de questões e seu histórico
            </span>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
            <div className="p-3 rounded-lg bg-white dark:bg-[#0b0b0f] border border-slate-200 dark:border-[#1b1b22]">
              <span className="text-[11px] text-slate-500 dark:text-[#9898a6] block">Questões no Banco</span>
              <span className="text-lg font-bold text-slate-900 dark:text-[#e6e6eb]">
                {raioX.totalQuestoesBanco.toLocaleString('pt-BR')}
              </span>
              <span className="text-[11px] text-emerald-700 dark:text-emerald-400 block">
                {raioX.questoesReaisOficiais} com procedência certificada
              </span>
            </div>

            <div className="p-3 rounded-lg bg-white dark:bg-[#0b0b0f] border border-slate-200 dark:border-[#1b1b22]">
              <span className="text-[11px] text-slate-500 dark:text-[#9898a6] block">Formato na Amostra</span>
              <span className="text-sm font-bold text-slate-900 dark:text-[#e6e6eb] block mt-1">
                {raioX.percentualCertoErrado}% C/E · {raioX.percentualMultiplaEscolha}% M.E.
              </span>
              <span className="text-[11px] text-slate-500 dark:text-[#9898a6] block">
                F:{raioX.dificuldadeDistribuicao.facil} · M:{raioX.dificuldadeDistribuicao.media} · D:{raioX.dificuldadeDistribuicao.dificil}
              </span>
            </div>

            <div className="p-3 rounded-lg bg-white dark:bg-[#0b0b0f] border border-slate-200 dark:border-[#1b1b22]">
              <span className="text-[11px] text-slate-500 dark:text-[#9898a6] block">Seu Desempenho</span>
              <span className="text-lg font-bold text-slate-900 dark:text-[#e6e6eb]">
                {raioX.desempenhoAluno.taxaAcerto !== null
                  ? `${raioX.desempenhoAluno.taxaAcerto}%`
                  : 'Sem treino'}
              </span>
              <span className="text-[11px] text-slate-500 dark:text-[#9898a6] block">
                {raioX.desempenhoAluno.resolvidas} resolvidas
                {raioX.desempenhoAluno.tempoMedioSegundos
                  ? ` · ~${raioX.desempenhoAluno.tempoMedioSegundos}s/item`
                  : ''}
              </span>
            </div>

            <div className="p-3 rounded-lg bg-white dark:bg-[#0b0b0f] border border-slate-200 dark:border-[#1b1b22] flex flex-col justify-between">
              <span className="text-[11px] text-slate-500 dark:text-[#9898a6] flex items-center gap-1">
                <Target className="w-3.5 h-3.5 text-orange-600 dark:text-[#f97316]" />
                Diagnóstico Tático
              </span>
              <p className="text-[11px] text-slate-700 dark:text-[#cfcfd8] leading-snug mt-1">
                {raioX.vereditoTatico}
              </p>
            </div>
          </div>

          {raioX.topDisciplinas.length > 0 && (
            <div className="space-y-2">
              <span className="text-[11px] font-semibold uppercase tracking-wide text-slate-500 dark:text-[#9898a6] block">
                Disciplinas mais cobradas nesta banca (clique para treinar)
              </span>
              <div className="flex flex-wrap gap-2">
                {raioX.topDisciplinas.map((d) => (
                  <button
                    key={d.disciplinaId}
                    type="button"
                    onClick={() =>
                      abrirQuestoesComFiltro({
                        disciplinaId: d.disciplinaId,
                        banca: raioX.bancaFiltroCanonica || undefined,
                      })
                    }
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-white dark:bg-[#0b0b0f] border border-slate-200 dark:border-[#23232c] hover:border-orange-400 dark:hover:border-[#f97316] text-slate-800 dark:text-[#e6e6eb] transition-colors cursor-pointer"
                  >
                    <span>{d.disciplinaNome}</span>
                    <span className="text-[11px] font-mono text-orange-700 dark:text-[#facc15]">
                      {d.percentual}% ({d.totalQuestoes})
                    </span>
                    <ArrowRight className="w-3 h-3 text-slate-400" />
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Grid de Características Técnicas */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 text-xs">
          <div className="bg-slate-50 dark:bg-[#101016] p-4 rounded-lg border border-slate-100 dark:border-[#1b1b22] space-y-1.5">
            <span className="font-semibold text-slate-800 dark:text-[#e6e6eb] block">Formatos de Questão</span>
            <ul className="text-slate-600 dark:text-[#cfcfd8] list-disc pl-4 space-y-1">
              {perfil.formatosPredominantes.map((f, i) => (
                <li key={i}>{f}</li>
              ))}
            </ul>
          </div>

          <div className="bg-slate-50 dark:bg-[#101016] p-4 rounded-lg border border-slate-100 dark:border-[#1b1b22] space-y-1.5">
            <span className="font-semibold text-slate-800 dark:text-[#e6e6eb] block">Extensão dos Enunciados</span>
            <p className="text-slate-600 dark:text-[#cfcfd8] leading-relaxed">{perfil.extensaoMediaEnunciados}</p>
          </div>

          <div className="bg-slate-50 dark:bg-[#101016] p-4 rounded-lg border border-slate-100 dark:border-[#1b1b22] space-y-1.5">
            <span className="font-semibold text-slate-800 dark:text-[#e6e6eb] block">Uso de Textos-Base</span>
            <p className="text-slate-600 dark:text-[#cfcfd8] leading-relaxed">{perfil.usoTextosBase}</p>
          </div>

          <div className="bg-slate-50 dark:bg-[#101016] p-4 rounded-lg border border-slate-100 dark:border-[#1b1b22] space-y-1.5">
            <span className="font-semibold text-slate-800 dark:text-[#e6e6eb] block">Situações Hipotéticas (Casos)</span>
            <p className="text-slate-600 dark:text-[#cfcfd8] leading-relaxed">{perfil.incidenciaSituacoesHipoteticas}</p>
          </div>

          <div className="bg-slate-50 dark:bg-[#101016] p-4 rounded-lg border border-slate-100 dark:border-[#1b1b22] space-y-1.5">
            <span className="font-semibold text-slate-800 dark:text-[#e6e6eb] block">Memorização Literal vs Aplicação</span>
            <p className="text-slate-600 dark:text-[#cfcfd8]">
              <strong className="text-slate-800 dark:text-[#e6e6eb]">Literal:</strong> {perfil.exigenciaMemorizacaoLiteral}
            </p>
            <p className="text-slate-600 dark:text-[#cfcfd8]">
              <strong className="text-slate-800 dark:text-[#e6e6eb]">Aplicação:</strong> {perfil.exigenciaInterpretacaoAplicacao}
            </p>
          </div>

          <div className="bg-slate-50 dark:bg-[#101016] p-4 rounded-lg border border-slate-100 dark:border-[#1b1b22] space-y-1.5">
            <span className="font-semibold text-slate-800 dark:text-[#e6e6eb] block">Administração do Tempo</span>
            <p className="text-slate-600 dark:text-[#cfcfd8] leading-relaxed">{perfil.recomendaçõesTempo}</p>
          </div>
        </div>

        {/* Foco Específico em Segurança Pública & Militar */}
        <div className="p-4 bg-orange-50 dark:bg-[#141008] border border-orange-200 dark:border-[#f97316]/30 rounded-xl text-xs space-y-1.5">
          <div className="flex items-center gap-2 font-semibold text-orange-900 dark:text-[#facc15]">
            <ShieldCheck className="w-4 h-4 text-orange-600 dark:text-[#f97316]" />
            Padrão de Segurança Pública & Carreiras Militares
          </div>
          <p className="text-orange-950/85 dark:text-[#cfcfd8] leading-relaxed">
            {perfil.perfilEspecificoSeguranca}
          </p>
          <p className="text-orange-800/80 dark:text-[#9898a6] pt-1">
            <strong className="text-orange-900 dark:text-[#e6e6eb]">Pontuação:</strong>{' '}
            {perfil.regrasPontuacaoEspecificas}
          </p>
        </div>

        {/* Estrutura de Distratores */}
        <div className="space-y-3">
          <h3 className="text-sm font-bold text-slate-900 dark:text-[#e6e6eb] flex items-center gap-2">
            <HelpCircle className="w-4 h-4 text-orange-600 dark:text-[#f97316]" />
            Engenharia de Distratores & Armadilhas Mais Frequentes
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {perfil.estruturaDistratores.map((d, idx) => (
              <div
                key={idx}
                className="p-4 rounded-xl bg-slate-50 dark:bg-[#101016] border border-slate-200 dark:border-[#1b1b22] space-y-2 text-xs"
              >
                <div className="flex items-start justify-between gap-2">
                  <span className="font-bold text-slate-900 dark:text-[#e6e6eb]">{d.mecanismo}</span>
                  <span className="text-[11px] text-orange-700 dark:text-[#facc15] font-mono shrink-0">
                    {d.incidenciaAmostra}
                  </span>
                </div>
                <p className="text-slate-600 dark:text-[#cfcfd8] leading-relaxed">{d.descricao}</p>
                <div className="p-2.5 rounded-lg bg-white dark:bg-[#0b0b0f] border border-slate-200 dark:border-[#23232c] text-slate-600 dark:text-[#9898a6]">
                  <strong className="text-slate-800 dark:text-[#e6e6eb]">Exemplo:</strong> {d.exemploReal}
                </div>
                <p className="text-emerald-700 dark:text-emerald-400">
                  <strong>Como neutralizar:</strong> {d.comoIdentificar}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
