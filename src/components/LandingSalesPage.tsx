import React, { useState, useEffect, useRef } from 'react';
import {
  Shield,
  Flame,
  Check,
  ArrowRight,
  Timer,
  Scale,
  TrendingUp,
  BookOpen,
  Award,
  Moon,
  Sun,
  ChevronDown,
  Lock,
  Sparkles,
} from 'lucide-react';
import { CONCURSOS_DATA } from '../data/concursos';
import { CARREIRAS_MILITARES_IDS, PLANOS_ASSINATURA, formatarBRL } from '../config/planos';
import type { ModoAuthModal } from './AuthModal';

interface LandingSalesPageProps {
  darkMode: boolean;
  aoAlternarTema: () => void;
  aoAbrirAuth: (modo: ModoAuthModal) => void;
}

const PERGUNTAS_FAQ = [
  {
    q: 'Preciso cadastrar cartão para fazer os 7 dias grátis?',
    a: 'Não. Você cria sua conta com Google ou e-mail e já tem acesso completo por 7 dias sem informar cartão. Ao término do prazo, a conta fica bloqueada até você escolher um plano.',
  },
  {
    q: 'Perco meu progresso se meu teste expirar?',
    a: 'Nunca. Suas questões resolvidas, XP, patentes, anotações e progresso de edital ficam salvos. Assim que o pagamento é confirmado, você volta exatamente de onde parou.',
  },
  {
    q: 'Quais formas de pagamento estão disponíveis?',
    a: 'Pagamentos processados com segurança pela Stripe: aceitamos Pix (liberação por ciclo escolhido) e cartão de crédito recorrente nos planos Mensal, Trimestral e Anual Militar Pro.',
  },
  {
    q: 'Quais estados e forças militares estão incluídos?',
    a: 'Todos os 26 estados + DF estão cobertos em Polícia Militar (PM), Corpo de Bombeiros (CBM), CFO/Oficiais e Polícia Penal, além das Forças Armadas (ESA, EEAR, EsPCEx e CFN), PRF, PF e trilhas municipais.',
  },
  {
    q: 'Funciona no celular e sem internet?',
    a: 'Sim. O MetaConcursos é instalável como aplicativo (PWA) e permite estudar teoria, Lei Seca e resolver questões offline, sincronizando seus dados quando a conexão voltar.',
  },
];

const ABAS_REGIAO_LANDING = [
  { id: 'Nacional', label: 'FFAA · PF · PRF' },
  { id: 'Nordeste', label: 'Nordeste (9)' },
  { id: 'Sudeste', label: 'Sudeste (4)' },
  { id: 'Sul', label: 'Sul (3)' },
  { id: 'Norte', label: 'Norte (7)' },
  { id: 'Centro-Oeste', label: 'Centro-Oeste (4)' },
] as const;

export const LandingSalesPage: React.FC<LandingSalesPageProps> = ({
  darkMode,
  aoAlternarTema,
  aoAbrirAuth,
}) => {
  const [faqAberta, setFaqAberta] = useState<number | null>(0);
  const [regiaoPreview, setRegiaoPreview] = useState<string>('Nacional');
  const [modalLegal, setModalLegal] = useState<'termos' | 'privacidade' | null>(null);
  const legalModalRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!modalLegal) return;
    const prevActive = document.activeElement as HTMLElement | null;
    const container = legalModalRef.current;
    const getFocusable = () =>
      container
        ? Array.from(
            container.querySelectorAll<HTMLElement>(
              'button:not([disabled]), [href], input:not([disabled]), [tabindex]:not([tabindex="-1"])'
            )
          )
        : [];

    const initialFocusables = getFocusable();
    initialFocusables[0]?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setModalLegal(null);
        return;
      }
      if (e.key === 'Tab') {
        const focusables = getFocusable();
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      prevActive?.focus?.();
    };
  }, [modalLegal]);

  const idsMilitaresSet = new Set<string>(CARREIRAS_MILITARES_IDS);
  const carreirasPreview = CONCURSOS_DATA.filter((c) => c.regiao === regiaoPreview)
    .sort((a, b) => {
      const aPri = idsMilitaresSet.has(a.id) ? 0 : 1;
      const bPri = idsMilitaresSet.has(b.id) ? 0 : 1;
      if (aPri !== bPri) return aPri - bPri;
      return a.sigla.localeCompare(b.sigla, 'pt-BR');
    })
    .slice(0, 9);
  const totalNaRegiao = CONCURSOS_DATA.filter((c) => c.regiao === regiaoPreview).length;

  return (
    <div className="min-h-screen bg-[#f8fafc] dark:bg-[#050506] text-slate-900 dark:text-[#cfcfd8] transition-colors">
      {/* Header Público */}
      <header className="sticky top-0 z-40 bg-white/95 dark:bg-[#050506]/95 backdrop-blur-md border-b border-slate-200 dark:border-[#1b1b22]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 shrink-0">
            <span className="w-8 h-8 rounded-lg bg-slate-900 dark:bg-orange-600 text-white flex items-center justify-center">
              <Shield className="w-4 h-4 text-amber-300 dark:text-white" />
            </span>
            <span className="text-base font-bold tracking-tight text-slate-900 dark:text-[#e6e6eb]">
              Meta<span className="text-orange-600 dark:text-[#f97316]">Concursos</span>
            </span>
          </div>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600 dark:text-[#9898a6]">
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

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={aoAlternarTema}
              aria-label={darkMode ? 'Ativar modo claro' : 'Ativar modo escuro'}
              className="min-h-[40px] min-w-[40px] inline-flex items-center justify-center p-2 rounded-lg border border-slate-200 dark:border-[#23232c] bg-slate-100 dark:bg-[#0b0b0f] text-slate-700 dark:text-[#facc15] cursor-pointer"
            >
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
            <button
              type="button"
              onClick={() => aoAbrirAuth('entrar')}
              className="min-h-[40px] px-3 py-2 text-xs sm:text-sm font-semibold text-slate-700 dark:text-[#e6e6eb] hover:bg-slate-100 dark:hover:bg-[#15151d] rounded-lg transition-colors cursor-pointer"
            >
              Entrar
            </button>
            <button
              type="button"
              onClick={() => aoAbrirAuth('cadastro')}
              className="min-h-[40px] px-3.5 py-2 text-xs sm:text-sm font-bold text-white bg-slate-900 hover:bg-slate-800 dark:bg-orange-600 dark:hover:bg-orange-500 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
            >
              <span className="sm:hidden">Testar grátis</span>
              <span className="hidden sm:inline">Testar 7 dias grátis</span>
            </button>
          </div>
        </div>
      </header>

      {/* Hero Editorial Tático */}
      <section className="relative overflow-hidden border-b border-slate-200 dark:border-[#1b1b22]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(249,115,22,0.12),_transparent_58%)] dark:bg-[radial-gradient(ellipse_at_top,_rgba(249,115,22,0.16),_transparent_55%)]"
        />
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 pt-16 pb-20 sm:pt-24 sm:pb-28 text-center space-y-7">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md border border-orange-200 dark:border-orange-900/60 bg-orange-50 dark:bg-orange-950/35 text-xs font-semibold text-orange-800 dark:text-[#fdba74]">
            <Flame className="w-3.5 h-3.5 text-orange-600 dark:text-[#f97316]" />
            <span>26 estados + DF · Forças Armadas · PRF & PF</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-[#e6e6eb] max-w-4xl mx-auto leading-[1.08]">
            Sua aprovação militar começa com{' '}
            <span className="text-orange-600 dark:text-[#f97316]">método, ritmo</span> e{' '}
            <span className="text-amber-600 dark:text-[#facc15]">dados reais</span>
          </h1>

          <p className="text-base sm:text-lg text-slate-600 dark:text-[#9898a6] max-w-2xl mx-auto leading-relaxed">
            Preparação completa para PM, CBM, CFO/Oficiais e Polícia Penal de todos os estados, além de ESA, EEAR, EsPCEx, CFN, PRF e PF — com simulados cronometrados, Lei Seca grifada, questões comentadas e TAF por estado.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => aoAbrirAuth('cadastro')}
              className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-orange-600 dark:hover:bg-orange-500 text-white text-sm font-bold inline-flex items-center justify-center gap-2 shadow-lg transition-colors cursor-pointer"
            >
              <span>Começar teste grátis de 7 dias</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <a
              href="#planos"
              className="w-full sm:w-auto px-6 py-3.5 rounded-xl border border-slate-300 dark:border-[#2a2a35] bg-white dark:bg-[#0b0b0f] hover:bg-slate-50 dark:hover:bg-[#15151d] text-slate-800 dark:text-[#e6e6eb] text-sm font-semibold transition-colors"
            >
              Ver planos a partir de R$ 19,90/mês
            </a>
          </div>

          <div className="pt-8 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
            {[
              { valor: '16.200+', label: 'Questões comentadas' },
              { valor: '19 bancas', label: 'Raio-X estatístico real' },
              { valor: String(CONCURSOS_DATA.length), label: 'Editais e carreiras' },
              { valor: '7 dias', label: 'Grátis sem cartão' },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-xl bg-white dark:bg-[#0b0b0f] border border-slate-200 dark:border-[#1b1b22] p-4"
              >
                <div className="text-2xl font-extrabold text-slate-900 dark:text-[#facc15] font-mono tabular-nums">
                  {item.valor}
                </div>
                <div className="text-xs text-slate-500 dark:text-[#9898a6] mt-0.5">{item.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Catálogo Nacional Interativo */}
      <section id="carreiras" className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-20 space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-orange-600 dark:text-[#f97316]">
            Cobertura Nacional
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-[#e6e6eb]">
            Encontre seu estado ou força militar
          </h2>
          <p className="text-sm text-slate-600 dark:text-[#9898a6]">
            Explore as {CONCURSOS_DATA.length} carreiras com editais verticalizados, cadernos cronometrados, discursivas e tabelas de TAF de referência.
          </p>
        </div>

        {/* Abas de Região */}
        <div className="flex items-center justify-start sm:justify-center gap-1.5 overflow-x-auto pb-1">
          {ABAS_REGIAO_LANDING.map((aba) => {
            const ativo = regiaoPreview === aba.id;
            return (
              <button
                key={aba.id}
                type="button"
                onClick={() => setRegiaoPreview(aba.id)}
                className={`min-h-[40px] px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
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
              className="rounded-xl bg-white dark:bg-[#0b0b0f] border border-slate-200 dark:border-[#1f1f27] hover:border-orange-400 dark:hover:border-orange-600/70 p-4.5 transition-colors flex flex-col justify-between gap-2.5"
            >
              <div className="space-y-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-bold text-slate-900 dark:text-[#e6e6eb] truncate">
                    {c.sigla}
                  </span>
                  <span className="text-[11px] font-mono text-orange-700 dark:text-[#facc15] shrink-0">
                    {c.banca}
                  </span>
                </div>
                <div className="text-xs font-semibold text-slate-700 dark:text-[#cfcfd8] truncate">
                  {c.cargo}
                </div>
                <p className="text-[11px] text-slate-500 dark:text-[#9898a6]">
                  {c.uf || 'BR'} · {c.disciplinas.length} disciplinas · {c.formatoProva.startsWith('Certo') ? 'Certo/Errado' : 'Múltipla Escolha'}
                </p>
              </div>
              <div className="text-[11px] font-semibold text-orange-600 dark:text-[#f97316] inline-flex items-center gap-1">
                <Shield className="w-3.5 h-3.5" />
                <span>Edital, simulado, Lei Seca e TAF</span>
              </div>
            </div>
          ))}
        </div>

        <div className="rounded-2xl bg-slate-100/70 dark:bg-[#0b0b0f] border border-slate-200 dark:border-[#1b1b22] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="space-y-0.5">
            <h3 className="text-sm font-bold text-slate-900 dark:text-[#e6e6eb]">
              Mostrando {carreirasPreview.length} de {totalNaRegiao} carreiras na região {regiaoPreview}
            </h3>
            <p className="text-xs text-slate-500 dark:text-[#9898a6]">
              Dentro da plataforma você busca por estado, sigla, banca ou força e fixa suas favoritas no topo.
            </p>
          </div>
          <button
            type="button"
            onClick={() => aoAbrirAuth('cadastro')}
            className="min-h-[40px] px-4 py-2.5 rounded-lg bg-slate-900 dark:bg-orange-600 hover:bg-slate-800 dark:hover:bg-orange-500 text-white text-xs font-bold inline-flex items-center justify-center gap-1.5 shrink-0 cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Explorar todas as {CONCURSOS_DATA.length}</span>
          </button>
        </div>
      </section>

      {/* Recursos */}
      <section
        id="recursos"
        className="border-y border-slate-200 dark:border-[#1b1b22] bg-white dark:bg-[#070709]"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-20 space-y-10">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-orange-600 dark:text-[#f97316]">
              Arsenal de Estudo
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-[#e6e6eb]">
              Tudo o que você precisa para bater o edital
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              {
                icon: Timer,
                titulo: 'Modo Imersivo sem Distrações',
                desc: 'Resolva questões em tela cheia com cronômetro por item, atalhos de teclado e tempo médio real de prova.',
              },
              {
                icon: TrendingUp,
                titulo: 'Gráficos de Evolução Temporal',
                desc: 'Acompanhe sua curva de acertos diária, volume de questões e ritmo contra a meta de 2 minutos por item.',
              },
              {
                icon: Scale,
                titulo: 'Vade Mecum & Lei Seca Grifada',
                desc: 'CPM, CPPM, CTB, CF/88 e legislação extravagante com treino ativo de lacunas e destaques de banca.',
              },
              {
                icon: BookOpen,
                titulo: 'Teoria em 3 Camadas & Não Confunda',
                desc: 'Alternância entre Modo Direto, Modo Prova com quadros comparativos e Aplicação Prática passo a passo.',
              },
              {
                icon: Award,
                titulo: 'Simulados, Discursiva Guiada & TAF',
                desc: 'Raio-X pós-prova com caderno de recuperação, esqueleto de 4 parágrafos com conectivos e índice físico por UF.',
              },
              {
                icon: Lock,
                titulo: 'Modo Escuro Obsidiana & Sync',
                desc: 'Leitura confortável por horas sem cansaço visual, funcionando offline e sincronizado na nuvem.',
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.titulo}
                  className="rounded-xl bg-slate-50 dark:bg-[#0b0b0f] border border-slate-200 dark:border-[#1b1b22] p-5 space-y-2.5"
                >
                  <span className="w-9 h-9 rounded-lg bg-orange-50 dark:bg-orange-950/40 border border-orange-200 dark:border-orange-900/50 text-orange-600 dark:text-[#f97316] flex items-center justify-center">
                    <Icon className="w-4 h-4" />
                  </span>
                  <h3 className="text-sm font-bold text-slate-900 dark:text-[#e6e6eb]">
                    {item.titulo}
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-[#9898a6] leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Planos */}
      <section id="planos" className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-20 space-y-10">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-orange-600 dark:text-[#f97316]">
            Planos e Preços
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-[#e6e6eb]">
            Comece com 7 dias grátis. Escolha seu plano depois.
          </h2>
          <p className="text-sm text-slate-600 dark:text-[#9898a6]">
            Investimento acessível para concurseiros militares, com desconto progressivo no trimestral e anual.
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
                <div className="space-y-1.5">
                  <div className="h-5 flex items-center">
                    {plano.selo ? (
                      <span className="text-[10px] font-bold uppercase tracking-wide px-2 py-0.5 rounded-md bg-amber-100 dark:bg-amber-950/50 text-amber-800 dark:text-[#facc15] border border-amber-200 dark:border-amber-800/50">
                        {plano.selo}
                      </span>
                    ) : (
                      <span className="text-[10px] font-bold uppercase tracking-wide text-slate-400 dark:text-[#7c7c8a]">
                        Plano padrão
                      </span>
                    )}
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-[#e6e6eb]">
                      {plano.nome}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-[#9898a6] mt-0.5">
                      {plano.subtitulo}
                    </p>
                  </div>
                </div>

                <div className="pt-2 border-t border-slate-100 dark:border-[#1b1b22]">
                  <div className="flex items-baseline gap-1">
                    <span className="text-3xl font-extrabold text-slate-900 dark:text-[#e6e6eb] tabular-nums">
                      {formatarBRL(plano.precoMensalEquivalente)}
                    </span>
                    <span className="text-xs text-slate-500 dark:text-[#9898a6]">/mês</span>
                  </div>
                  <div className="text-xs text-slate-500 dark:text-[#9898a6] mt-1 tabular-nums">
                    Cobrança {plano.id}: <strong className="text-slate-700 dark:text-[#cfcfd8]">{formatarBRL(plano.precoTotalReais)}</strong>
                    {plano.parcelamentoTexto ? ` · ${plano.parcelamentoTexto}` : ''}
                  </div>
                </div>

                <ul className="space-y-2.5 text-xs text-slate-700 dark:text-[#cfcfd8]">
                  {plano.beneficios.map((b) => (
                    <li key={b} className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => aoAbrirAuth('cadastro')}
                className={`w-full py-3 px-4 rounded-xl text-sm font-bold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer ${
                  plano.destaque
                    ? 'bg-orange-600 hover:bg-orange-500 text-white'
                    : 'bg-slate-900 hover:bg-slate-800 dark:bg-[#1a1a22] dark:hover:bg-orange-600 text-white'
                }`}
              >
                <span>Testar 7 dias grátis</span>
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
                  className="w-full px-5 py-4 flex items-center justify-between gap-3 text-left text-sm font-semibold text-slate-900 dark:text-[#e6e6eb] cursor-pointer"
                >
                  <span>{item.q}</span>
                  <ChevronDown
                    className={`w-4 h-4 text-slate-400 shrink-0 transition-transform ${
                      aberta ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {aberta && (
                  <div className="px-5 pb-4 text-xs text-slate-600 dark:text-[#9898a6] leading-relaxed border-t border-slate-100 dark:border-[#1b1b22] pt-3">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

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
              onClick={() => setModalLegal('termos')}
              className="min-h-[40px] px-2 hover:text-slate-900 dark:hover:text-[#e6e6eb] hover:underline cursor-pointer"
            >
              Termos de Uso
            </button>
            <button
              type="button"
              onClick={() => setModalLegal('privacidade')}
              className="min-h-[40px] px-2 hover:text-slate-900 dark:hover:text-[#e6e6eb] hover:underline cursor-pointer"
            >
              Privacidade (LGPD)
            </button>
            <button
              type="button"
              onClick={() => aoAbrirAuth('entrar')}
              className="min-h-[40px] px-2 font-semibold text-orange-600 dark:text-[#f97316] hover:underline cursor-pointer"
            >
              Já sou aluno · Entrar
            </button>
          </div>
        </div>
      </footer>

      {modalLegal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="legal-modal-titulo"
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) setModalLegal(null);
          }}
        >
          <div
            ref={legalModalRef}
            className="w-full max-w-lg max-h-[82vh] overflow-y-auto bg-white dark:bg-[#121218] border border-slate-200 dark:border-[#23232c] rounded-2xl shadow-2xl p-6 space-y-4 animate-modal-enter"
          >
            <div className="flex items-center justify-between gap-3 border-b border-slate-100 dark:border-[#1b1b22] pb-3">
              <h2 id="legal-modal-titulo" className="text-base font-bold text-slate-900 dark:text-[#e6e6eb]">
                {modalLegal === 'termos' ? 'Termos de Uso — MetaConcursos' : 'Política de Privacidade e LGPD'}
              </h2>
              <button
                type="button"
                onClick={() => setModalLegal(null)}
                aria-label="Fechar documento legal"
                className="min-h-[36px] min-w-[36px] rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-[#1a1a22] font-bold cursor-pointer"
              >
                ×
              </button>
            </div>
            {modalLegal === 'termos' ? (
              <div className="space-y-3 text-xs text-slate-600 dark:text-[#9898a6] leading-relaxed">
                <p>
                  O <strong className="text-slate-900 dark:text-[#e6e6eb]">MetaConcursos</strong> oferece uma plataforma digital de preparação para concursos públicos civis e militares com teste gratuito de 7 dias sem cobrança automática.
                </p>
                <p>
                  As assinaturas pagas são processadas pela Stripe (Pix avulso por ciclo ou cartão de crédito recorrente). O cancelamento de renovações recorrentes pode ser feito a qualquer momento pelo Portal do Cliente dentro da sua conta.
                </p>
                <p>
                  O acesso é pessoal e intransferível. O conteúdo didático, questões comentadas, resumos e correções assistidas por IA têm caráter educacional e não substituem a leitura dos editais oficiais publicados pelas bancas.
                </p>
              </div>
            ) : (
              <div className="space-y-3 text-xs text-slate-600 dark:text-[#9898a6] leading-relaxed">
                <p>
                  Em conformidade com a <strong className="text-slate-900 dark:text-[#e6e6eb]">Lei Geral de Proteção de Dados (LGPD — Lei 13.709/2018)</strong>, coletamos apenas os dados necessários para autenticação e sincronização dos seus estudos: nome, e-mail, histórico de questões, simulados e status da assinatura.
                </p>
                <p>
                  Dados de pagamento (cartão ou Pix) são tratados diretamente pela Stripe com criptografia PCI-DSS; o MetaConcursos nunca armazena números de cartão de crédito.
                </p>
                <p>
                  Você pode exportar seus dados ou solicitar a exclusão da conta a qualquer momento pela área Minha Conta na plataforma.
                </p>
              </div>
            )}
            <div className="pt-2 flex justify-end">
              <button
                type="button"
                onClick={() => setModalLegal(null)}
                className="min-h-[40px] px-4 py-2 rounded-xl bg-slate-900 dark:bg-orange-600 text-white text-xs font-bold cursor-pointer"
              >
                Entendi
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
