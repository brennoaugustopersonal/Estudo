import React, { useState, useRef, useEffect, useMemo } from 'react';
import { useApp } from '../context/AppContext';
import { sanitizarUrlExterna } from '../utils/urlSecurity';
import { fetchIA } from '../utils/aiClient';
import type { Concurso } from '../types';
import {
  Sparkles,
  Send,
  X,
  ExternalLink,
  HelpCircle,
  ShieldAlert,
  Loader2,
  RotateCcw,
} from 'lucide-react';

interface MensagemChat {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  sources?: { title: string; url: string }[];
  timestamp: string;
}

interface TutorChatModalProps {
  aberto: boolean;
  aoFechar: () => void;
}

function obterSugestoesPorCarreira(concurso: Concurso): string[] {
  const concursoId = concurso.id;
  if (concursoId === 'tec-enfermagem-imperatriz') {
    return [
      'Qual a diferença entre os princípios e as diretrizes do SUS na Lei 8.080/90?',
      'Como calcular gotejamento de soro em gotas/min e microgotas/min?',
      'Quais são os cuidados da rede de frio e conservação de vacinas no PNI?',
      'Quais são os deveres e proibições do Código de Ética (COFEN 564/2017)?',
    ];
  }
  if (concurso.categoria === 'FORCAS_ARMADAS') {
    return [
      'Quais os pontos mais cobrados do Estatuto dos Militares (Lei 6.880/80)?',
      'Explique a diferença entre hierarquia e disciplina no RDE (Dec. 4.346/02).',
      'Monte um resumo rápido de funções exponenciais e logaritmos para prova militar.',
      'Como funciona a estrutura da redação nas provas de ESA e EsPCEx?',
    ];
  }
  if (
    concursoId === 'prf-policial' ||
    concursoId === 'detran-sutran' ||
    concursoId === 'transito-imperatriz' ||
    concursoId === 'transito-nacional'
  ) {
    return [
      'Qual a diferença entre medidas administrativas e penalidades no CTB?',
      'Explique a recusa ao etilômetro (Art. 165-A) e o Tema 1.079 do STF.',
      'Quais são os crimes de trânsito do CTB com penas mais cobradas em prova?',
      'Como funciona o preenchimento do AIT segundo o MBFT (Res. CONTRAN 985/22)?',
    ];
  }
  if (concurso.categoria === 'CBM' || concursoId === 'cbmma-soldado') {
    return [
      'Qual a diferença entre classes de incêndio A, B, C, D e K e seus extintores?',
      'Explique passo a passo o protocolo XABCDE do trauma no APH.',
      'Como funciona a Política Nacional de Defesa Civil (Lei nº 12.608/2012)?',
      'Monte um resumo de calorimetria e pressão hidrostática aplicado a incêndios.',
    ];
  }
  if (concurso.categoria === 'POLICIA_PENAL') {
    return [
      'Quais os requisitos e o prazo atual do RDD na LEP após o Pacote Anticrime?',
      'O que mudou na saída temporária com a Lei nº 14.843/2024?',
      'Diferencie falta leve, média e grave na Lei de Execução Penal.',
      'Como a EC nº 104/2019 integrou as Polícias Penais ao Art. 144 da CF/88?',
    ];
  }
  if (
    concurso.categoria === 'PM' ||
    concurso.categoria === 'CFO' ||
    concursoId === 'pmma-soldado' ||
    concursoId === 'cfo-pmma' ||
    concursoId === 'pmto-soldado' ||
    concursoId === 'pmpi-soldado' ||
    concursoId === 'pmce-soldado'
  ) {
    return [
      'Quais são os principais pontos da Lei Orgânica Nacional 14.751/2023?',
      'Qual a diferença entre crime militar próprio e impróprio (Art. 9º CPM)?',
      'O que mudou com a Lei 13.967/2019 na prisão administrativa disciplinar?',
      'Quais os limites do ingresso domiciliar sem mandado segundo o Tema 280 do STF?',
    ];
  }
  return [
    'O Delegado de Polícia pode arquivar o Inquérito Policial (Art. 17 CPP)?',
    'Quais são os 3 casos clássicos de crase facultativa em concursos?',
    'Diferencie abuso de autoridade (Lei 13.869/19) de crime de hermenêutica.',
    'Quais as exceções da inviolabilidade domiciliar no Art. 5º, XI da CF/88?',
  ];
}

export const TutorChatModal: React.FC<TutorChatModalProps> = ({ aberto, aoFechar }) => {
  const { concursoAtivo, adicionarXP } = useApp();

  const mensagemInicial = useMemo<MensagemChat>(
    () => ({
      id: 'msg-intro',
      role: 'assistant',
      content: `Olá! Sou o Tutor Pedagógico Especialista do MetaConcursos, focado agora em **${concursoAtivo.sigla} — ${concursoAtivo.cargo}** (banca ${concursoAtivo.banca}).\n\nPosso esclarecer dúvidas de legislação, teorias, esquemas, mnemônicos, jurisprudência, CTB, Saúde/SUS e perfil das bancas com fontes verificadas. Como posso acelerar sua aprovação hoje?`,
      timestamp: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
    }),
    [concursoAtivo.sigla, concursoAtivo.cargo, concursoAtivo.banca]
  );

  const [mensagens, setMensagens] = useState<MensagemChat[]>([mensagemInicial]);
  const [entradaTexto, setEntradaTexto] = useState('');
  const [carregando, setCarregando] = useState(false);
  const [erro, setErro] = useState<string | null>(null);
  const [ultimaPerguntaErro, setUltimaPerguntaErro] = useState<string | null>(null);

  const fimMensagensRef = useRef<HTMLDivElement>(null);

  const sugestoesPerguntas = useMemo(
    () => obterSugestoesPorCarreira(concursoAtivo),
    [concursoAtivo]
  );

  // Mantém a mensagem inicial atualizada ao trocar de carreira quando ainda não houve conversa
  useEffect(() => {
    setMensagens((prev) =>
      prev.length === 1 && prev[0].id === 'msg-intro' ? [mensagemInicial] : prev
    );
  }, [mensagemInicial]);

  useEffect(() => {
    if (!aberto) return;
    fimMensagensRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [mensagens, aberto]);

  useEffect(() => {
    if (!aberto) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') aoFechar();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [aberto, aoFechar]);

  if (!aberto) return null;

  const limparConversa = () => {
    setMensagens([mensagemInicial]);
    setErro(null);
    setUltimaPerguntaErro(null);
    setEntradaTexto('');
  };

  const enviarPergunta = async (texto: string) => {
    const textoLimpo = texto.trim();
    if (!textoLimpo || carregando) return;

    const novaMensagemUsuario: MensagemChat = {
      id: `usr-${Date.now()}`,
      role: 'user',
      content: textoLimpo,
      timestamp: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
    };

    const novoHistorico = [...mensagens, novaMensagemUsuario];
    setMensagens(novoHistorico);
    setEntradaTexto('');
    setCarregando(true);
    setErro(null);
    setUltimaPerguntaErro(null);

    try {
      const payloadMessages = novoHistorico
        .filter((m) => m.id !== 'msg-intro')
        .map((m) => ({
          role: m.role,
          content: m.content,
        }));

      const res = await fetchIA('/api/tutor/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: payloadMessages.length > 0 ? payloadMessages : [{ role: 'user', content: textoLimpo }],
          context: {
            concurso: `${concursoAtivo.sigla} - ${concursoAtivo.nome}`,
            cargo: concursoAtivo.cargo,
            banca: concursoAtivo.banca,
          },
        }),
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        throw new Error(
          data.error || `Não foi possível consultar o Tutor IA agora (código ${res.status}).`
        );
      }

      const respostaAssistente: MensagemChat = {
        id: `ast-${Date.now()}`,
        role: 'assistant',
        content: data.reply || 'Não foi possível obter uma resposta adequada no momento.',
        sources: Array.isArray(data.sources) ? data.sources : undefined,
        timestamp: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
      };

      setMensagens((prev) => [...prev, respostaAssistente]);
      adicionarXP(15, `Consulta ao Tutor IA: ${textoLimpo.substring(0, 30)}...`, 'QUESTAO');
    } catch (err: any) {
      setErro(err?.message || 'Ocorreu uma instabilidade na consulta. Tente novamente.');
      setUltimaPerguntaErro(textoLimpo);
    } finally {
      setCarregando(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      enviarPergunta(entradaTexto);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="tutor-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/75 backdrop-blur-xs"
    >
      <div className="bg-white dark:bg-[#0b0b0e] rounded-2xl border border-slate-200 dark:border-zinc-800 shadow-2xl w-full max-w-3xl h-[90vh] max-h-[760px] flex flex-col overflow-hidden animate-modal-enter">
        {/* Header do Tutor */}
        <div className="px-5 py-4 border-b border-slate-200 dark:border-zinc-800 bg-slate-900 dark:bg-[#050506] text-white flex items-center justify-between">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-orange-600 text-white flex items-center justify-center shadow-xs shrink-0">
              <Sparkles className="w-5 h-5 text-amber-200" />
            </div>
            <div className="min-w-0">
              <div className="flex flex-wrap items-baseline gap-2">
                <h3 id="tutor-modal-title" className="font-bold text-sm tracking-tight text-white">
                  Tutor Pedagógico IA
                </h3>
                <span className="text-[11px] font-medium text-amber-300">
                  · Busca Verificada
                </span>
              </div>
              <p className="text-[11px] text-slate-300 dark:text-zinc-400 truncate">
                Foco: {concursoAtivo.sigla} · {concursoAtivo.cargo} ({concursoAtivo.banca})
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1 shrink-0">
            {mensagens.length > 1 && (
              <button
                type="button"
                onClick={limparConversa}
                title="Reiniciar conversa"
                aria-label="Reiniciar conversa"
                className="p-1.5 rounded-lg text-slate-400 dark:text-zinc-400 hover:text-amber-300 hover:bg-slate-800 dark:hover:bg-zinc-900 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            )}
            <button
              type="button"
              onClick={aoFechar}
              className="p-1.5 rounded-lg text-slate-400 dark:text-zinc-400 hover:text-white hover:bg-slate-800 dark:hover:bg-zinc-900 transition-colors cursor-pointer"
              aria-label="Fechar Tutor"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Histórico de Mensagens */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4 text-xs bg-[#F8FAFC] dark:bg-[#050506]">
          {mensagens.map((msg) => {
            const isUser = msg.role === 'user';

            return (
              <div
                key={msg.id}
                className={`flex gap-3 ${isUser ? 'justify-end' : 'justify-start'}`}
              >
                {!isUser && (
                  <div className="w-7 h-7 rounded-lg bg-slate-900 dark:bg-orange-600 text-white flex items-center justify-center shrink-0 mt-0.5">
                    <Sparkles className="w-3.5 h-3.5 text-amber-300 dark:text-amber-100" />
                  </div>
                )}

                <div
                  className={`max-w-[85%] sm:max-w-[78%] rounded-2xl p-4 space-y-2 shadow-xs ${
                    isUser
                      ? 'bg-slate-900 dark:bg-orange-600 text-white rounded-tr-xs'
                      : 'bg-white dark:bg-[#111115] border border-slate-200 dark:border-zinc-800 text-slate-800 dark:text-zinc-100 rounded-tl-xs'
                  }`}
                >
                  <div className="whitespace-pre-line leading-relaxed font-normal">
                    {msg.content.replace(/\*\*(.*?)\*\*/g, '$1')}
                  </div>

                  {msg.sources && msg.sources.length > 0 && (
                    <div className="mt-3 pt-2.5 border-t border-slate-100 dark:border-zinc-800 space-y-1.5">
                      <span className="text-[11px] font-bold text-slate-500 dark:text-amber-400 uppercase tracking-wider block">
                        Fontes e Fundamentos Verificados:
                      </span>
                      <div className="flex flex-col gap-1">
                        {msg.sources.map((src, i) => {
                          const urlSegura = sanitizarUrlExterna(src.url);
                          if (!urlSegura) return null;
                          return (
                            <a
                              key={i}
                              href={urlSegura}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-[11px] text-orange-700 dark:text-amber-300 hover:underline flex items-center gap-1 font-medium"
                            >
                              <ExternalLink className="w-3 h-3 shrink-0" />
                              <span className="truncate">{src.title}</span>
                            </a>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  <div
                    className={`text-[11px] text-right pt-1 tabular-nums ${
                      isUser ? 'text-slate-300 dark:text-orange-100' : 'text-slate-400 dark:text-zinc-500'
                    }`}
                  >
                    {msg.timestamp}
                  </div>
                </div>
              </div>
            );
          })}

          {carregando && (
            <div className="flex items-center gap-2.5 text-xs text-slate-600 dark:text-zinc-300 bg-white dark:bg-[#111115] p-3 rounded-xl border border-slate-200 dark:border-zinc-800 max-w-[300px]">
              <Loader2 className="w-4 h-4 text-orange-500 animate-spin shrink-0" />
              <span>Analisando doutrina, leis e jurisprudência...</span>
            </div>
          )}

          {erro && (
            <div className="p-3.5 bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-800/70 text-rose-800 dark:text-rose-200 text-xs rounded-xl flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <ShieldAlert className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0" />
                <span>{erro}</span>
              </div>
              {ultimaPerguntaErro && (
                <button
                  type="button"
                  onClick={() => enviarPergunta(ultimaPerguntaErro)}
                  className="px-2.5 py-1 rounded-lg bg-rose-600 text-white font-semibold hover:bg-rose-500 cursor-pointer"
                >
                  Tentar novamente
                </button>
              )}
            </div>
          )}

          <div ref={fimMensagensRef} />
        </div>

        {/* Sugestões Rápidas Dinâmicas por Carreira */}
        <div className="px-4 py-2.5 bg-slate-50 dark:bg-[#0b0b0e] border-t border-slate-200 dark:border-zinc-800 flex flex-wrap items-center gap-1.5 text-[11px]">
          <span className="font-semibold text-slate-500 dark:text-amber-400 whitespace-nowrap shrink-0 flex items-center gap-1 mr-1">
            <HelpCircle className="w-3 h-3" /> Sugestões:
          </span>
          {sugestoesPerguntas.map((sug, i) => (
            <button
              key={i}
              type="button"
              onClick={() => enviarPergunta(sug)}
              className="px-2.5 py-1 bg-white dark:bg-zinc-900 hover:bg-slate-100 dark:hover:bg-zinc-800 text-slate-700 dark:text-zinc-200 border border-slate-200 dark:border-zinc-700 rounded-md transition-colors text-left cursor-pointer"
            >
              {sug}
            </button>
          ))}
        </div>

        {/* Input Bar */}
        <div className="p-3 bg-white dark:bg-[#0b0b0e] border-t border-slate-200 dark:border-zinc-800 flex items-end gap-2">
          <textarea
            rows={2}
            value={entradaTexto}
            onChange={(e) => setEntradaTexto(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={`Pergunte sobre ${concursoAtivo.sigla}, leis, esquemas ou perfil ${concursoAtivo.banca}... (Enter para enviar)`}
            className="flex-1 p-2.5 text-xs border border-slate-300 dark:border-zinc-700 rounded-xl focus:outline-none focus:ring-1 focus:ring-orange-500 resize-none font-sans bg-white dark:bg-zinc-900 text-slate-900 dark:text-zinc-100"
          />
          <button
            type="button"
            onClick={() => enviarPergunta(entradaTexto)}
            disabled={!entradaTexto.trim() || carregando}
            className="h-10 px-4 bg-slate-900 dark:bg-orange-600 hover:bg-slate-800 dark:hover:bg-orange-500 disabled:opacity-40 text-white rounded-xl flex items-center justify-center transition-colors shrink-0 font-bold text-xs gap-1.5 cursor-pointer"
          >
            <Send className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Perguntar</span>
          </button>
        </div>
      </div>
    </div>
  );
};
