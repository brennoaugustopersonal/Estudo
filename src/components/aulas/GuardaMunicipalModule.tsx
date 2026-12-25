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
      fundamento: 'CONSTITUCIONAL E LEGÍTIMO. O art. 5º, VI, da Lei 13.022/14 permite dar à guarda competência de trânsito, e o STF confirmou no Tema 472 (RE 658.570) que ela pode exercer o poder de polícia de trânsito, inclusive aplicando multa.',
    },
    {
      titulo: 'Caso 2: Prisão em Flagrante por Roubo a Transeunte',
      situacao: 'Durante patrulhamento preventivo, a equipe da Guarda presencia assalto com faca e efetua a prisão em flagrante do autor, conduzindo-o à Delegacia de Polícia Civil.',
      constitucional: true,
      fundamento: 'CONSTITUCIONAL. Art. 301 do CPP c/c art. 5º, XIV, da Lei 13.022/14: diante do flagrante, a guarda encaminha o autor ao delegado e preserva o local quando possível. No Tema 656, o STF reconheceu que ela pode fazer policiamento ostensivo e comunitário no Município.',
    },
    {
      titulo: 'Caso 3: Investigação Criminal Conduzida pela Guarda',
      situacao: 'Guarda Municipal instaura investigação secreta por iniciativa própria, intercepta telefones sem ordem judicial e entra em uma casa sem mandado e sem flagrante.',
      constitucional: false,
      fundamento: 'INCONSTITUCIONAL. A apuração de crimes comuns cabe à Polícia Civil, ressalvada a competência da União (art. 144, § 4º, da CF), e o Tema 656 do STF exclui da guarda qualquer atividade de polícia judiciária. Interceptação telefônica exige ordem judicial (art. 5º, XII) e a casa é inviolável (art. 5º, XI).',
    },
    {
      titulo: 'Caso 4: Porte de Arma de Fogo Fora do Horário de Serviço',
      situacao: 'Guarda Municipal de cidade com 40.000 habitantes porta sua arma de fogo institucional em seu momento de folga e lazer.',
      constitucional: true,
      fundamento: 'CONSTITUCIONAL. Na ADC 38 e nas ADIs 5.538 e 5.948, o STF derrubou o limite por número de habitantes do art. 6º, III e IV, do Estatuto do Desarmamento. O guarda pode portar a arma em serviço e fora dele, desde que cumpridas a formação e as regras de controle do art. 6º, § 3º.',
    },
  ];

  const casoAtual = casosOperacionais[casoIndex];

  return (
    <div className="space-y-6">
      {/* Banner da Lição */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-xs flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-sm text-slate-500 mb-1">
            <span>Segurança Pública Municipal</span>
            <span aria-hidden="true">·</span>
            <span>Lei Federal nº 13.022/2014 & Art. 144, § 8º CF</span>
          </div>
          <h2 className="text-xl font-bold text-slate-900">{AULA_GUARDA_MUNICIPAL.titulo}</h2>
          <p className="text-sm text-slate-600 mt-1 max-w-2xl">
            {AULA_GUARDA_MUNICIPAL.subtitulo}
          </p>
        </div>

        <div className="shrink-0">
          {estaConcluida ? (
            <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-emerald-50 border border-emerald-300 text-emerald-900 text-sm font-semibold">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>Aula concluída (+75 XP)</span>
            </div>
          ) : (
            <button
              onClick={() => concluirLicao(licaoId, AULA_GUARDA_MUNICIPAL.titulo)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-orange-600 hover:bg-orange-700 text-white text-sm font-bold shadow-xs transition-colors cursor-pointer"
            >
              <Award className="w-4 h-4 text-amber-300" />
              <span>Concluir aula (+75 XP)</span>
            </button>
          )}
        </div>
      </div>

      {/* Simulador de Atuação Operacional */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-xs space-y-4">
        <div>
          <span className="text-sm text-slate-500 block mb-0.5">Laboratório de Casos Práticos</span>
          <h3 className="text-base font-bold text-slate-900">
            Simulador de Limites Operacionais & Jurisprudência do STF
          </h3>
          <p className="text-sm text-slate-600">
            Selecione uma atuação prática da Guarda Municipal para avaliar sua legitimidade constitucional:
          </p>
        </div>

        {/* Abas dos Casos */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-sm">
          {casosOperacionais.map((caso, idx) => (
            <button
              key={idx}
              onClick={() => setCasoIndex(idx)}
              className={`p-2.5 rounded-lg border text-left transition-colors cursor-pointer ${
                casoIndex === idx
                  ? 'border-slate-900 bg-slate-900 text-white font-semibold'
                  : 'border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700'
              }`}
            >
              <span className="block truncate text-sm">Caso #{idx + 1}</span>
              <span className={`text-xs block truncate ${casoIndex === idx ? 'text-slate-300' : 'text-slate-500'}`}>
                {caso.titulo.split(':')[1]?.trim() || caso.titulo}
              </span>
            </button>
          ))}
        </div>

        {/* Resposta do Caso Ativo */}
        <div className="p-5 bg-slate-50 rounded-xl border border-slate-200 space-y-3 text-sm">
          <div className="flex items-center justify-between pb-2 border-b border-slate-200">
            <h4 className="font-bold text-slate-900 text-sm">{casoAtual.titulo}</h4>
            <span
              className={`font-mono text-xs font-bold px-2 py-0.5 rounded ${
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
            className={`p-3.5 rounded-lg border text-sm space-y-1 ${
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

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
          {AULA_GUARDA_MUNICIPAL.principiosMinimos.map((principio, i) => (
            <div key={i} className="p-3 bg-slate-50 rounded-lg border border-slate-200 flex items-start gap-2.5">
              <Shield className="w-4 h-4 text-orange-700 shrink-0 mt-0.5" />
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

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-sm">
          {AULA_GUARDA_MUNICIPAL.porteArmaERegras.map((item, idx) => (
            <div key={idx} className="p-3.5 bg-slate-50 rounded-lg border border-slate-200 space-y-1">
              <strong className="text-slate-900 block font-semibold">{item.regra}</strong>
              <p className="text-slate-600 text-xs leading-relaxed">{item.detalhes}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Pegadinhas */}
      <div className="bg-amber-50/70 border border-amber-200 rounded-xl p-5 space-y-2 text-sm text-amber-950">
        <strong className="text-amber-900 block font-bold text-sm flex items-center gap-1.5">
          <AlertTriangle className="w-4 h-4 text-amber-700" /> Pegadinhas Frequentes sobre a Guarda Municipal:
        </strong>
        <ul className="list-disc pl-4 space-y-1 text-xs">
          {AULA_GUARDA_MUNICIPAL.armadilhasBanca.map((peg, i) => (
            <li key={i}>{peg}</li>
          ))}
        </ul>
      </div>
    </div>
  );
};
