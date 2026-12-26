import React, { useState } from 'react';
import {
  Shield,
  ArrowRight,
  Timer,
  Scale,
  TrendingUp,
  BookOpen,
  Award,
  Moon,
  Sun,
  ChevronDown,
  MoonStar,
  Sparkles,
} from 'lucide-react';
import VITRINE from '../data/vitrineCarreiras.json';
import { ACERVO, numero } from '../config/numeros';
import { PLANOS_ASSINATURA, TRIAL_DIAS, formatarBRL } from '../config/planos';
import { DIAS_ARREPENDIMENTO, DIAS_TOLERANCIA_RENOVACAO } from '../utils/subscription';
import { acionadorDialogo, DialogoUI } from './DialogoUI';
import type { ModoAuthModal } from './AuthModal';

interface LandingSalesPageProps {
  darkMode: boolean;
  aoAlternarTema: () => void;
  aoAbrirAuth: (modo: ModoAuthModal) => void;
}

const PERGUNTAS_FAQ = [
  {
    q: 'Preciso cadastrar um cartão para experimentar?',
    a: `Não. Crie uma conta com Google ou e-mail para estudar por ${TRIAL_DIAS} dias grátis. Ao final do teste, o acesso aos estudos fica suspenso até você contratar um plano. Não há cobrança automática pelo teste.`,
  },
  {
    q: 'O que posso recuperar em outro aparelho?',
    a: 'Entre com a mesma conta e, com internet, voltam suas respostas, o caderno de erros, as revisões, os flashcards, as discursivas, as anotações, o edital marcado, o cronograma, os recortes, o TAF e o resumo do progresso. Só o simulado em andamento continua no aparelho em que começou.',
  },
  {
    q: 'Como funciona o pagamento?',
    a: 'O Pix vale por um ciclo. No cartão, a cobrança se repete a cada mês, trimestre ou ano, conforme o plano. Confira o valor total e as opções disponíveis na Stripe antes de confirmar.',
  },
  {
    q: 'Como são montados os simulados?',
    a: `Você escolhe a carreira, as matérias e a quantidade. O app usa ${numero(ACERVO.questoesOficiais)} questões de provas oficiais da Cebraspe e da FGV e ${numero(ACERVO.questoesTreino)} questões de treino, sempre identificadas. Também dá para refazer uma prova oficial inteira. Confira no edital as matérias e os critérios de pontuação.`,
  },
  {
    q: 'Posso estudar sem internet?',
    a: 'Você pode instalar o aplicativo em navegadores compatíveis. Parte do conteúdo já carregado pode ficar disponível offline. O acesso à conta, a sincronização e o Tutor IA dependem de conexão.',
  },
];

const ABAS_REGIAO_LANDING = [
  { id: 'Nacional', label: 'Nacional' },
  { id: 'Nordeste', label: 'Nordeste' },
  { id: 'Sudeste', label: 'Sudeste' },
  { id: 'Sul', label: 'Sul' },
  { id: 'Norte', label: 'Norte' },
  { id: 'Centro-Oeste', label: 'Centro-Oeste' },
] as const;

export const LandingSalesPage: React.FC<LandingSalesPageProps> = ({
  darkMode,
  aoAlternarTema,
  aoAbrirAuth,
}) => {
  const [faqAberta, setFaqAberta] = useState<number | null>(0);
  const [regiaoPreview, setRegiaoPreview] = useState<keyof typeof VITRINE>('Nacional');
  const [modalLegal, setModalLegal] = useState<'termos' | 'privacidade' | null>(null);

  const { total: totalNaRegiao, carreiras: carreirasPreview } = VITRINE[regiaoPreview];

  return (
    <div className="pagina-publica min-h-screen wrap-anywhere bg-[#f8fafc] dark:bg-[#050506] text-slate-900 dark:text-[#cfcfd8] transition-colors">
      {/* Header Público */}
      <header className="sticky top-0 z-40 bg-white/95 dark:bg-[#050506]/95 backdrop-blur-md border-b border-slate-200 dark:border-[#1b1b22]">
        <div className="max-w-6xl mx-auto px-3.5 sm:px-6 min-h-16 flex items-center justify-between gap-2 sm:gap-3">
          <div className="flex min-w-0 items-center gap-2">
            <span className="hidden min-[440px]:flex w-8 h-8 shrink-0 rounded-lg bg-slate-900 dark:bg-orange-600 text-white items-center justify-center">
              <Shield className="w-4 h-4 text-amber-300 dark:text-white" />
            </span>
            <span className="text-sm sm:text-base font-bold tracking-tight text-slate-900 dark:text-[#e6e6eb]">
              Meta<wbr /><span className="text-orange-800 dark:text-[#fb923c]">Concursos</span>
            </span>
          </div>

          <nav aria-label="Conheça a plataforma" className="hidden lg:flex items-center gap-6 text-sm font-medium text-slate-600 dark:text-[#9898a6]">
            <a href="#carreiras" className="hover:text-slate-900 dark:hover:text-[#e6e6eb] transition-colors">
              Carreiras
            </a>
            <a href="#recursos" className="hover:text-slate-900 dark:hover:text-[#e6e6eb] transition-colors">
              Recursos
            </a>
            <a href="#planos" className="hover:text-slate-900 dark:hover:text-[#e6e6eb] transition-colors">
              Planos
            </a>
            <a href="#faq" className="hover:text-slate-900 dark:hover:text-[#e6e6eb] transition-colors">
              Dúvidas
            </a>
          </nav>

          <div className="flex items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={aoAlternarTema}
              aria-label={darkMode ? 'Ativar modo claro' : 'Ativar modo escuro'}
              className="inline-flex items-center justify-center p-2 rounded-lg text-slate-700 dark:text-[#facc15] hover:bg-slate-100 dark:hover:bg-[#15151d] cursor-pointer shrink-0"
            >
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
            <button
              type="button"
              {...acionadorDialogo(() => aoAbrirAuth('entrar'))}
              className="px-2.5 sm:px-3 py-2 text-xs sm:text-sm font-semibold text-slate-700 dark:text-[#e6e6eb] hover:bg-slate-100 dark:hover:bg-[#15151d] rounded-lg transition-colors cursor-pointer"
            >
              Entrar
            </button>
            <button
              type="button"
              {...acionadorDialogo(() => aoAbrirAuth('cadastro'))}
              className="px-2.5 sm:px-3.5 py-2 text-xs sm:text-sm font-bold text-white bg-slate-900 hover:bg-slate-800 dark:bg-orange-600 dark:hover:bg-orange-500 rounded-lg transition-colors cursor-pointer"
            >
              <span className="sm:hidden">Testar grátis</span>
              <span className="hidden sm:inline">Testar {TRIAL_DIAS} dias grátis</span>
            </button>
          </div>
        </div>
      </header>

      <main>
        <section className="border-b border-slate-200 dark:border-[#1b1b22] bg-white dark:bg-[#0b0b0f]">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-16 lg:py-20 grid lg:grid-cols-[1.5fr_1fr] gap-8 lg:gap-16 items-center">
            <div className="space-y-5">
              <p className="text-xs font-bold uppercase tracking-widest text-orange-800 dark:text-orange-300">
                Concursos militares e policiais
              </p>
              <h1 className="text-balance text-4xl sm:text-5xl lg:text-6xl leading-[1.08] tracking-tight font-extrabold text-slate-900 dark:text-white">
                Da teoria à revisão, <span className="text-orange-700 dark:text-orange-400">um plano de estudo</span> para sua carreira.
              </h1>
              <p className="max-w-xl text-base sm:text-lg text-slate-600 dark:text-[#b4b4bf] leading-relaxed">
                Escolha sua carreira, estude a teoria pelo edital e pratique com {numero(ACERVO.questoesOficiais)} questões de provas oficiais da Cebraspe e da FGV. O que você erra volta na revisão, na data certa.
              </p>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  {...acionadorDialogo(() => aoAbrirAuth('cadastro'))}
                  className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-orange-600 dark:hover:bg-orange-500 text-white text-sm font-bold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  Começar teste grátis de {TRIAL_DIAS} dias
                  <ArrowRight className="w-4 h-4" />
                </button>
                <a
                  href="#planos"
                  className="w-full sm:w-auto inline-flex items-center justify-center px-5 py-3 rounded-xl border border-slate-300 dark:border-zinc-700 hover:bg-slate-50 dark:hover:bg-zinc-900 text-sm font-semibold transition-colors"
                >
                  Ver planos e preços
                </a>
              </div>
              <p className="text-sm text-slate-600 dark:text-[#b4b4bf]">
                Sem cartão e sem cobrança automática ao fim do teste.
              </p>
            </div>

            <aside aria-label="Prévia do catálogo" className="min-w-0 rounded-2xl bg-slate-950 dark:bg-[#15151d] text-white p-5 sm:p-7">
              <p className="text-xs font-semibold uppercase tracking-widest text-orange-300">
                Prévia do catálogo
              </p>
              <ul className="mt-3 divide-y divide-white/15">
                {carreirasPreview.slice(0, 3).map((carreira) => (
                  <li key={carreira.id} className="flex items-center justify-between gap-3 py-3">
                    <div>
                      <strong className="text-lg">{carreira.sigla}</strong>
                      <p className="text-sm text-slate-300">{carreira.cargo}</p>
                    </div>
                    <span className="shrink-0 text-xs tabular-nums text-orange-200">
                      {carreira.materias} matérias
                    </span>
                  </li>
                ))}
              </ul>
              <a href="#carreiras" className="mt-2 inline-flex items-center gap-2 text-sm font-bold hover:underline">
                Catálogo com {ACERVO.carreiras} carreiras <ArrowRight className="w-4 h-4" />
              </a>
            </aside>
          </div>
        </section>

        {/* Catálogo Nacional Interativo */}
        <section id="carreiras" className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-16 space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-orange-800 dark:text-orange-400">
              Carreiras por região
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-[#e6e6eb]">
              Encontre sua carreira
            </h2>
            <p className="text-sm text-slate-600 dark:text-[#9898a6]">
              O catálogo reúne {ACERVO.carreiras} carreiras. As disciplinas e bancas são referências de estudo e podem variar a cada novo edital.
            </p>
          </div>

          {/* Abas de Região */}
          <div role="group" aria-label="Filtrar por região" className="grid grid-cols-2 min-[400px]:grid-cols-3 md:grid-cols-6 gap-2">
            {ABAS_REGIAO_LANDING.map((aba) => {
              const ativo = regiaoPreview === aba.id;
              return (
                <button
                  key={aba.id}
                  type="button"
                  aria-pressed={ativo}
                  onClick={() => setRegiaoPreview(aba.id)}
                  className={`px-1.5 py-2 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                    ativo
                      ? 'bg-slate-900 dark:bg-orange-600 text-white'
                      : 'bg-white dark:bg-[#0b0b0f] text-slate-600 dark:text-[#9898a6] border border-slate-200 dark:border-[#1f1f27] hover:text-slate-900 dark:hover:text-[#e6e6eb]'
                  }`}
                >
                  {aba.label}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {carreirasPreview.map((c) => (
              <div
                key={c.id}
                className="rounded-xl bg-white dark:bg-[#0b0b0f] border border-slate-200 dark:border-[#1f1f27] min-w-0 p-4"
              >
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-sm font-bold text-slate-900 dark:text-[#e6e6eb]">
                      {c.sigla}
                    </span>
                    <span className="text-xs font-mono text-orange-800 dark:text-orange-300">
                      {c.banca}
                    </span>
                  </div>
                  <div className="text-sm font-medium text-slate-700 dark:text-[#cfcfd8]">
                    {c.cargo}
                  </div>
                  <p className="text-xs text-slate-500 dark:text-[#9898a6]">
                    {c.uf || 'BR'} · {c.materias} disciplinas
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="rounded-2xl bg-slate-100/70 dark:bg-[#0b0b0f] border border-slate-200 dark:border-[#1b1b22] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="space-y-0.5">
              <h3 className="text-sm font-bold text-slate-900 dark:text-[#e6e6eb]">
                <span role="status">{regiaoPreview} · {carreirasPreview.length} de {totalNaRegiao} carreiras</span>
              </h3>
              <p className="text-xs text-slate-500 dark:text-[#9898a6]">
                Dentro da plataforma você busca por estado, sigla, banca ou força e fixa suas favoritas no topo.
              </p>
            </div>
            <button
              type="button"
              {...acionadorDialogo(() => aoAbrirAuth('cadastro'))}
              className="px-4 py-2.5 rounded-lg bg-slate-900 dark:bg-orange-600 hover:bg-slate-800 dark:hover:bg-orange-500 text-white text-xs font-bold inline-flex items-center justify-center gap-1.5 shrink-0 cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Criar conta e explorar</span>
            </button>
          </div>
        </section>

        {/* Recursos */}
        <section
          id="recursos"
          className="border-y border-slate-200 dark:border-[#1b1b22] bg-white dark:bg-[#070709]"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-16 space-y-10">
            <div className="text-center max-w-2xl mx-auto space-y-2">
              <span className="text-xs font-bold uppercase tracking-wider text-orange-800 dark:text-orange-400">
                Recursos da plataforma
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-[#e6e6eb]">
                Como estudar no MetaConcursos
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                {
                  icon: Timer,
                  titulo: 'Provas oficiais',
                  desc: `${numero(ACERVO.questoesOficiais)} questões de ${ACERVO.provasOficiais} provas da Cebraspe e da FGV, com o gabarito da banca. Refaça a prova inteira ou filtre por assunto.`,
                },
                {
                  icon: TrendingUp,
                  titulo: 'Revisão e desempenho',
                  desc: `Caderno de erros, revisão espaçada e ${numero(ACERVO.flashcards)} flashcards. Os gráficos mostram acerto e tempo por matéria.`,
                },
                {
                  icon: Scale,
                  titulo: 'Leitura da Lei Seca',
                  desc: `${ACERVO.leisIntegrais} leis com texto integral e as mudanças de 2025 e 2026. Marque o que já leu e treine com lacunas.`,
                },
                {
                  icon: BookOpen,
                  titulo: 'Teoria por assunto',
                  desc: `${ACERVO.aulas} aulas com macetes, pegadinhas, quadros comparativos e um exercício no fim de cada uma.`,
                },
                {
                  icon: Award,
                  titulo: 'Simulados e discursivas',
                  desc: `Simulado cronometrado com folha de respostas e ${ACERVO.discursivas} propostas de discursiva com padrão de resposta. A nota da discursiva é uma estimativa.`,
                },
                {
                  icon: MoonStar,
                  titulo: 'Leitura no celular e no computador',
                  desc: 'Escolha o tema claro ou escuro. Respostas, caderno de erros, discursivas e anotações acompanham sua conta de um aparelho para o outro.',
                },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.titulo}
                    className="rounded-xl bg-slate-50 dark:bg-[#0b0b0f] border border-slate-200 dark:border-[#1b1b22] p-5 space-y-2.5"
                  >
                    <span className="w-9 h-9 rounded-lg bg-orange-50 dark:bg-orange-950/40 border border-orange-200 dark:border-orange-900/50 text-orange-800 dark:text-orange-400 flex items-center justify-center">
                      <Icon className="w-4 h-4" />
                    </span>
                    <h3 className="text-sm font-bold text-slate-900 dark:text-[#e6e6eb]">
                      {item.titulo}
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-[#b4b4bf] leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Planos */}
        <section id="planos" className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-16 space-y-10">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-orange-800 dark:text-orange-400">
              Planos e Preços
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-[#e6e6eb]">
              Comece com {TRIAL_DIAS} dias grátis. Escolha seu plano depois.
            </h2>
            <p className="text-sm text-slate-600 dark:text-[#9898a6]">
              O Pix é avulso por ciclo. No cartão, a renovação é automática pelo valor total do período escolhido.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-stretch">
            {PLANOS_ASSINATURA.map((plano) => (
              <div
                key={plano.id}
                className={`rounded-2xl p-6 flex flex-col justify-between gap-6 border transition-colors ${
                  plano.destaque
                    ? 'bg-white dark:bg-[#101016] border-orange-500 dark:border-orange-500/80 shadow-xl ring-1 ring-orange-500/20'
                    : 'bg-white dark:bg-[#0b0b0f] border-slate-200 dark:border-[#1b1b22]'
                }`}
              >
                <div className="space-y-4">
                  <h3 className="text-lg font-bold text-slate-900 dark:text-[#e6e6eb]">
                    {plano.nome}
                  </h3>
                  <p className="text-sm text-slate-700 dark:text-[#cfcfd8]">
                    <strong className="block text-3xl font-extrabold text-slate-900 dark:text-white tabular-nums">
                      {formatarBRL(plano.precoTotalReais)}
                    </strong>
                    por {plano.id === 'mensal' ? 'mês' : plano.id === 'trimestral' ? 'trimestre' : 'ano'}
                  </p>
                  {plano.id !== 'mensal' && (
                    <p className="text-sm text-slate-600 dark:text-[#b4b4bf]">
                      Equivale a {formatarBRL(plano.precoMensalEquivalente)} por mês
                    </p>
                  )}
                </div>

                <button
                  type="button"
                  {...acionadorDialogo(() => aoAbrirAuth('cadastro'))}
                  className={`w-full py-3 px-4 rounded-xl text-sm font-bold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer ${
                    plano.destaque
                      ? 'bg-orange-600 hover:bg-orange-500 text-white'
                      : 'bg-slate-900 hover:bg-slate-800 dark:bg-[#1a1a22] dark:hover:bg-orange-800 text-white'
                  }`}
                >
                  <span>Testar {TRIAL_DIAS} dias grátis</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="max-w-3xl mx-auto px-4 sm:px-6 pb-20 space-y-6">
          <h2 className="text-2xl font-bold text-center text-slate-900 dark:text-[#e6e6eb]">
            Perguntas Frequentes
          </h2>
          <div className="space-y-2.5">
            {PERGUNTAS_FAQ.map((item, idx) => {
              const aberta = faqAberta === idx;
              return (
                <div
                  key={item.q}
                  className="rounded-xl bg-white dark:bg-[#0b0b0f] border border-slate-200 dark:border-[#1b1b22] overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setFaqAberta(aberta ? null : idx)}
                    aria-expanded={aberta}
                    aria-controls={`resposta-${idx}`}
                    className="w-full focus-visible:-outline-offset-4 px-5 py-4 flex items-center justify-between gap-3 text-left text-sm font-semibold text-slate-900 dark:text-[#e6e6eb] cursor-pointer"
                  >
                    <span>{item.q}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-slate-400 shrink-0 transition-transform ${
                        aberta ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  <div id={`resposta-${idx}`} hidden={!aberta} className="px-5 pb-4 text-sm text-slate-600 dark:text-[#9898a6] leading-relaxed border-t border-slate-100 dark:border-[#1b1b22] pt-3">
                    {item.a}
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 dark:border-[#1b1b22] bg-white dark:bg-[#0b0b0f] py-6">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500 dark:text-[#9898a6]">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
            <span className="font-bold text-slate-800 dark:text-[#e6e6eb]">MetaConcursos</span>
            <span aria-hidden="true">·</span>
            <span>Preparação militar, policial e carreiras públicas</span>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              {...acionadorDialogo(() => setModalLegal('termos'))}
              className="px-2 hover:text-slate-900 dark:hover:text-[#e6e6eb] hover:underline cursor-pointer"
            >
              Termos de Uso
            </button>
            <button
              type="button"
              {...acionadorDialogo(() => setModalLegal('privacidade'))}
              className="px-2 hover:text-slate-900 dark:hover:text-[#e6e6eb] hover:underline cursor-pointer"
            >
              Privacidade (LGPD)
            </button>
            <button
              type="button"
              {...acionadorDialogo(() => aoAbrirAuth('entrar'))}
              className="px-2 font-semibold text-orange-800 dark:text-orange-400 hover:underline cursor-pointer"
            >
              Já sou aluno · Entrar
            </button>
          </div>
        </div>
      </footer>

      {modalLegal && (
        <DialogoUI tituloId="legal-modal-titulo" aoFechar={() => setModalLegal(null)}>
          <div
            className="w-full max-w-lg max-h-full overflow-y-auto overscroll-contain bg-white dark:bg-[#121218] border border-slate-200 dark:border-[#23232c] rounded-2xl shadow-2xl p-6 space-y-4 animate-modal-enter"
          >
            <div className="flex items-center justify-between gap-3 border-b border-slate-100 dark:border-[#1b1b22] pb-3">
              <h2 id="legal-modal-titulo" className="text-base font-bold text-slate-900 dark:text-[#e6e6eb]">
                {modalLegal === 'termos' ? 'Termos de Uso — MetaConcursos' : 'Política de Privacidade e LGPD'}
              </h2>
              <button
                type="button"
                onClick={() => setModalLegal(null)}
                aria-label="Fechar documento legal"
                className="shrink-0 text-xl rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-[#1a1a22] font-bold cursor-pointer"
              >
                ×
              </button>
            </div>
            {modalLegal === 'termos' ? (
              <div className="space-y-3 text-xs text-slate-600 dark:text-[#9898a6] leading-relaxed">
                <p>
                  O <strong className="text-slate-900 dark:text-[#e6e6eb]">MetaConcursos</strong> oferece uma plataforma digital de preparação para concursos públicos civis e militares com teste gratuito de {TRIAL_DIAS} dias sem cobrança automática.
                </p>
                <p>
                  A Stripe processa os pagamentos. No Pix, o pagamento é único: o acesso vale pelo período do plano e não há nova cobrança. No cartão, a assinatura renova no fim de cada período, pelo valor do plano, até você cancelar.
                </p>
                <p>
                  <strong className="text-slate-900 dark:text-[#e6e6eb]">Cancelamento.</strong> Cancele a renovação quando quiser em Minha Conta, em “Gerenciar assinatura e faturas”. O período já pago continua valendo até o fim. Se o cartão for recusado na renovação, o acesso continua por {DIAS_TOLERANCIA_RENOVACAO} dias para você atualizar o pagamento.
                </p>
                <p>
                  <strong className="text-slate-900 dark:text-[#e6e6eb]">Desistência e reembolso.</strong> Você pode desistir da compra em até {DIAS_ARREPENDIMENTO} dias e receber o valor total de volta, conforme o art. 49 do Código de Defesa do Consumidor. Peça em Minha Conta, em “Pedir reembolso”. O valor volta pelo mesmo meio de pagamento e o acesso termina. Pedidos feitos depois desse prazo são analisados caso a caso.
                </p>
                <p>
                  O acesso é pessoal e intransferível. O conteúdo didático, questões comentadas, resumos e correções assistidas por IA têm caráter educacional e não substituem a leitura dos editais oficiais publicados pelas bancas.
                </p>
              </div>
            ) : (
              <div className="space-y-3 text-xs text-slate-600 dark:text-[#9898a6] leading-relaxed">
                <p>
                  O MetaConcursos usa seu nome, e-mail e status de assinatura para identificar sua conta e gerenciar o acesso. A sincronização guarda na nuvem o que você estuda e escreve: respostas, caderno de erros, revisões, flashcards, XP e medalhas, edital marcado, artigos lidos, favoritas, discursivas e rascunhos, anotações de aula e de lei, cronograma, questões recortadas e resultados do TAF. Outros alunos não veem esses dados; só a administração do app tem acesso, para suporte. O navegador guarda uma cópia para o estudo sem internet.
                </p>
                <p>
                  A Stripe processa os dados de pagamento por cartão ou Pix.
                </p>
                <p>
                  Para obter uma cópia dos dados da sua conta e dos estudos guardados na nuvem e neste navegador, acesse “Exportar dados (LGPD)” em Minha Conta.
                </p>
              </div>
            )}
            <div className="pt-2 flex justify-end">
              <button
                type="button"
                onClick={() => setModalLegal(null)}
                className="px-4 py-2 rounded-xl bg-slate-900 dark:bg-orange-600 text-white text-xs font-bold cursor-pointer"
              >
                Entendi
              </button>
            </div>
          </div>
        </DialogoUI>
      )}
    </div>
  );
};
