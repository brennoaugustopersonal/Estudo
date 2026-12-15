import React, { useState } from 'react';
import { AULA_GUARDA_MUNICIPAL } from '../../data/aulas/guardaMunicipal';
import { useApp } from '../../context/AppContext';
import {
  Shield,
  CheckCircle2,
  AlertTriangle,
  Award,
  Scale,
  Users,
} from 'lucide-react';

export const GuardaMunicipalModule: React.FC = () => {
  const { concluirLicao, licoesConcluidas } = useApp();
  const licaoId = AULA_GUARDA_MUNICIPAL.id;
  const estaConcluida = licoesConcluidas.includes(licaoId);

  // Simulador de Limite Operacional
  const [casoIndex, setCasoIndex] = useState(0);

  const casosOperacionais = [
    {
      titulo: 'Caso 1: Fiscalização e Autuação de Trânsito em Via Municipal',
      situacao: 'Guarda Municipal flagra condutor avançando sinal vermelho em cruzamento da Av. Bernardo Sayão e lavra Auto de Infração de Trânsito (AIT).',
      constitucional: true,
      fundamento: 'CONSTITUCIONAL E LEGÍTIMO. O STF fixou no Tema 532 (RE 658.570) e no art. 5º, VI da Lei 13.022/14 que a Guarda Municipal possui competência de trânsito para fiscalizar e autuar condutores nas vias municipais.',
    },
    {
      titulo: 'Caso 2: Prisão em Flagrante por Roubo a Transeunte',
      situacao: 'Durante patrulhamento preventivo, a equipe da Guarda presencia assalto com faca e efetua a prisão em flagrante do autor, conduzindo-o à Delegacia de Polícia Civil.',
      constitucional: true,
      fundamento: 'CONSTITUCIONAL E OBRIGATÓRIO. Art. 301 do CPP c/c Art. 5º, XIV da Lei 13.022/14. As guardas municipais têm o dever de agir no flagrante delito, preservando o local e apresentando o autor à autoridade de polícia judiciária.',
    },
    {
      titulo: 'Caso 3: Investigação Preliminar e Cumprimento de Mandado de Prisão Preventiva sem Flagrante',
      situacao: 'Guarda Municipal instaura investigação secreta por iniciativa própria, realiza interceptação telefônica e invade domicílio sem flagrante para cumprir mandado expedido por juiz.',
      constitucional: false,
      fundamento: 'INCONSTITUCIONAL / ILEGAL. A atividade de polícia judiciária e investigação de crimes comuns pertence com exclusividade à Polícia Civil (art. 144, § 4º da CF). A Guarda Municipal exerce patrulhamento preventivo e comunitário, não tendo atribuição de investigação preliminar ou inquérito.',
    },
    {
      titulo: 'Caso 4: Porte de Arma de Fogo Fora do Horário de Serviço',
      situacao: 'Guarda Municipal de cidade com 40.000 habitantes porta sua arma de fogo institucional em seu momento de folga e lazer.',
      constitucional: true,
      fundamento: 'CONSTITUCIONAL. O STF declarou inconstitucionais os incisos III e IV do art. 6º do Estatuto do Desarmamento (ADIs 5.948 e 5.538). O porte de arma é garantido a todos os guardas municipais em serviço e fora dele, independentemente do número de habitantes do município.',
    },
  ];

  const casoAtual = casosOperacionais[casoIndex];

  return (
    <div className="space-y-6">
      {/* Banner da Lição */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-xs flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs text-slate-500 mb-1">
            <span>Segurança Pública Municipal</span>
            <span aria-hidden="true">·</span>
            <span>Lei Federal nº 13.022/2014 & Art. 144, § 8º CF</span>
          </div>
          <h2 className="text-xl font-bold text-slate-900">{AULA_GUARDA_MUNICIPAL.titulo}</h2>
          <p className="text-xs text-slate-600 mt-1 max-w-2xl">
            {AULA_GUARDA_MUNICIPAL.subtitulo}
          </p>
        </div>

        <div className="shrink-0">
          {estaConcluida ? (
            <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-emerald-50 border border-emerald-300 text-emerald-900 text-xs font-semibold">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>Módulo Concluído (+75 XP)</span>
            </div>
          ) : (
            <button
              onClick={() => concluirLicao(licaoId, AULA_GUARDA_MUNICIPAL.titulo)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-xs transition-colors cursor-pointer"
            >
              <Award className="w-4 h-4 text-amber-300" />
              <span>Concluir Lição (+75 XP)</span>
            </button>
          )}
        </div>
      </div>

      {/* Simulador de Atuação Operacional */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-xs space-y-4">
        <div>
          <span className="text-xs text-slate-500 block mb-0.5">Laboratório de Casos Práticos</span>
          <h3 className="text-base font-bold text-slate-900">
            Simulador de Limites Operacionais & Jurisprudência do STF
          </h3>
          <p className="text-xs text-slate-600">
            Selecione uma atuação prática da Guarda Municipal para avaliar sua legitimidade constitucional:
          </p>
        </div>

        {/* Abas dos Casos */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
          {casosOperacionais.map((caso, idx) => (
            <button
              key={idx}
              onClick={() => setCasoIndex(idx)}
              className={`p-2.5 rounded-lg border text-left transition-colors cursor-pointer ${
                casoIndex === idx
                  ? 'border-indigo-600 bg-indigo-600 text-white font-semibold'
                  : 'border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700'
              }`}
            >
              <span className="block truncate text-xs">Caso #{idx + 1}</span>
              <span className={`text-[10px] block truncate ${casoIndex === idx ? 'text-slate-300' : 'text-slate-500'}`}>
                {caso.titulo.split(':')[1]?.trim() || caso.titulo}
              </span>
            </button>
          ))}
        </div>

        {/* Resposta do Caso Ativo */}
        <div className="p-5 bg-slate-50 rounded-xl border border-slate-200 space-y-3 text-xs">
          <div className="flex items-center justify-between pb-2 border-b border-slate-200">
            <h4 className="font-bold text-slate-900 text-sm">{casoAtual.titulo}</h4>
            <span
              className={`font-mono text-[11px] font-bold px-2 py-0.5 rounded ${
                casoAtual.constitucional
                  ? 'bg-emerald-100 text-emerald-900'
                  : 'bg-rose-100 text-rose-900'
              }`}
            >
              {casoAtual.constitucional ? 'ATUAÇÃO LEGÍTIMA' : 'EXCESSO DE PODER'}
            </span>
          </div>

          <p className="text-slate-700 leading-relaxed font-serif">
            {casoAtual.situacao}
          </p>

          <div
            className={`p-3.5 rounded-lg border text-xs space-y-1 ${
              casoAtual.constitucional
                ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                : 'bg-rose-50 border-rose-200 text-rose-950'
            }`}
          >
            <strong className="block font-semibold">Fundamento Jurídico:</strong>
            <p className="leading-relaxed">{casoAtual.fundamento}</p>
          </div>
        </div>
      </div>

      {/* Princípios Mínimos da Lei 13.022 */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-xs space-y-4">
        <h3 className="text-base font-bold text-slate-900">
          Princípios Mínimos de Atuação das Guardas Municipais (Art. 3º)
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          {AULA_GUARDA_MUNICIPAL.principiosMinimos.map((principio, i) => (
            <div key={i} className="p-3 bg-slate-50 rounded-lg border border-slate-200 flex items-start gap-2.5">
              <Shield className="w-4 h-4 text-indigo-700 shrink-0 mt-0.5" />
              <span className="text-slate-800 leading-relaxed">{principio}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Porte de Arma & Jurisprudência */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-xs space-y-3">
        <h3 className="text-base font-bold text-slate-900">
          Porte de Arma de Fogo & Controle da Guarda
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
          {AULA_GUARDA_MUNICIPAL.porteArmaERegras.map((item, idx) => (
            <div key={idx} className="p-3.5 bg-slate-50 rounded-lg border border-slate-200 space-y-1">
              <strong className="text-slate-900 block font-semibold">{item.regra}</strong>
              <p className="text-slate-600 text-[11px] leading-relaxed">{item.detalhes}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Pegadinhas */}
      <div className="bg-amber-50/70 border border-amber-200 rounded-xl p-5 space-y-2 text-xs text-amber-950">
        <strong className="text-amber-900 block font-bold text-sm flex items-center gap-1.5">
          <AlertTriangle className="w-4 h-4 text-amber-700" /> Pegadinhas Frequentes sobre a Guarda Municipal:
        </strong>
        <ul className="list-disc pl-4 space-y-1 text-[11px]">
          {AULA_GUARDA_MUNICIPAL.armadilhasBanca.map((peg, i) => (
            <li key={i}>{peg}</li>
          ))}
        </ul>
      </div>
    </div>
  );
};
