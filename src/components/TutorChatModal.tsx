import React, { useState, useRef, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { sanitizarUrlExterna } from '../utils/urlSecurity';
import { fetchIA } from '../utils/aiClient';
import {
  Sparkles,
  Send,
  X,
  ExternalLink,
  HelpCircle,
  ShieldAlert,
  Loader2,
} from 'lucide-react';

interface MensagemChat {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  sources?: { title: string; url: string }[];
  timestamp: string;
}

// Renderizador leve de markdown inline: **negrito**, *itálico* e `código`.
// Não usa dangerouslySetInnerHTML — apenas elementos React seguros.
function renderizarMarkdownLeve(texto: string): React.ReactNode {
  const linhas = texto.split('\n');
  return linhas.map((linha, idxLinha) => {
    const partes: React.ReactNode[] = [];
    // Regex segmentada: **bold** | *italic* | `code`
    const regex = /(\*\*[^*]+\*\*|\*[^*\n]+\*|`[^`\n]+`)/g;
    let ultimo = 0;
    let match: RegExpExecArray | null;
    let chave = 0;
    while ((match = regex.exec(linha)) !== null) {
      if (match.index > ultimo) {
        partes.push(linha.slice(ultimo, match.index));
      }
      const trecho = match[0];
      if (trecho.startsWith('**')) {
        partes.push(
          <strong key={chave++} className="font-bold">
            {trecho.slice(2, -2)}
          </strong>
        );
      } else if (trecho.startsWith('`')) {
        partes.push(
          <code key={chave++} className="px-1 py-0.5 rounded bg-slate-100 text-slate-800 font-mono text-[11px]">
            {trecho.slice(1, -1)}
          </code>
        );
      } else {
        partes.push(<em key={chave++}>{trecho.slice(1, -1)}</em>);
      }
      ultimo = match.index + trecho.length;
    }
    if (ultimo < linha.length) {
      partes.push(linha.slice(ultimo));
    }
    return (
      <React.Fragment key={idxLinha}>
        {partes}
        {idxLinha < linhas.length - 1 ? '\n' : null}
      </React.Fragment>
    );
  });
}

interface TutorChatModalProps {
  aberto: boolean;
  aoFechar: () => void;
}

export const TutorChatModal: React.FC<TutorChatModalProps> = ({ aberto, aoFechar }) => {
  const { concursoAtivo, adicionarXP } = useApp();
  const [mensagens, setMensagens] = useState<MensagemChat[]>([
    {
      id: 'msg-intro',
      role: 'assistant',
      content: `Olá! Sou o Tutor Pedagógico Especialista em Concursos do MetaConcursos. Estou configurado com foco no perfil das bancas CEBRASPE (PCMA) e FSADU (Guarda Municipal e SETRAN Imperatriz).\n\nPosso esclarecer dúvidas de Direito Processual Penal, Legislação de Trânsito (CTB), Direito Penal, Língua Portuguesa (Crase e Sintaxe) e perfis das bancas com fontes fundamentadas. Como posso acelerar sua aprovação hoje?`,
      timestamp: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
    },
  ]);
  const [entradaTexto, setEntradaTexto] = useState('');
  const [carregando, setCarregando] = useState(false);
  const [erro, setErro] = useState<string | null>(null);

  const fimMensagensRef = useRef<HTMLDivElement>(null);
  const modalRef = useRef<HTMLDivElement>(null);
  const entradaRef = useRef<HTMLTextAreaElement>(null);

  const sugestoesPerguntas = [
    'Qual a diferença entre medidas administrativas e penalidades no CTB?',
    'O Delegado de Polícia pode arquivar o Inquérito Policial (art. 17 CPP)?',
    'Quais são os 3 casos clássicos de crase facultativa?',
    'Quais as pegadinhas mais recorrentes da banca FSADU em Língua Portuguesa?',
  ];

  useEffect(() => {
    if (!aberto) return;
    fimMensagensRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [mensagens, aberto]);

  useEffect(() => {
    if (!aberto) return;
    const elementoAnterior = document.activeElement as HTMLElement | null;
    const overflowAnterior = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.setTimeout(() => entradaRef.current?.focus(), 30);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        aoFechar();
        return;
      }
      if (e.key !== 'Tab' || !modalRef.current) return;
      const focaveis = Array.from(
        modalRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])'
        )
      ).filter((el) => el.offsetParent !== null);
      if (focaveis.length === 0) return;
      const primeiro = focaveis[0];
      const ultimo = focaveis[focaveis.length - 1];
      if (e.shiftKey && document.activeElement === primeiro) {
        e.preventDefault();
        ultimo.focus();
      } else if (!e.shiftKey && document.activeElement === ultimo) {
        e.preventDefault();
        primeiro.focus();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = overflowAnterior;
      elementoAnterior?.focus?.();
    };
  }, [aberto, aoFechar]);

  if (!aberto) return null;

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
            concurso: concursoAtivo.nome,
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
      console.error('Erro ao consultar tutor:', err);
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
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-900/60 backdrop-blur-xs safe-area-top safe-area-bottom"
    >
      <div ref={modalRef} className="bg-white rounded-2xl border border-slate-200 shadow-2xl w-full max-w-3xl h-[90dvh] max-h-[750px] flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-150">
        {/* Header do Tutor */}
        <div className="px-5 py-4 border-b border-slate-200 bg-indigo-600 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-indigo-600 text-white flex items-center justify-center shadow-xs">
              <Sparkles className="w-5 h-5 text-indigo-200" />
            </div>
            <div>
              <div className="flex flex-wrap items-baseline gap-2">
                <h3 id="tutor-modal-title" className="font-bold text-sm tracking-tight text-white">
                  Tutor Pedagógico IA
                </h3>
                <span className="text-[11px] font-medium text-emerald-300">
                  · IA rápida via Groq
                </span>
              </div>
              <p className="text-[11px] text-indigo-200">
                Foco: {concursoAtivo.sigla} · {concursoAtivo.cargo} ({concursoAtivo.banca})
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={aoFechar}
            className="p-1.5 rounded-lg text-indigo-200 hover:text-white hover:bg-indigo-700 transition-colors cursor-pointer"
            aria-label="Fechar Tutor"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Histórico de Mensagens */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4 text-xs bg-[#F8FAFC]">
          {mensagens.map((msg) => {
            const isUser = msg.role === 'user';

            return (
              <div
                key={msg.id}
                className={`flex gap-3 ${isUser ? 'justify-end' : 'justify-start'}`}
              >
                {!isUser && (
                  <div className="w-7 h-7 rounded-lg bg-indigo-600 text-white flex items-center justify-center shrink-0 mt-0.5">
                    <Sparkles className="w-3.5 h-3.5 text-indigo-300" />
                  </div>
                )}

                <div
                  className={`max-w-[85%] sm:max-w-[78%] rounded-2xl p-4 space-y-2 shadow-xs ${
                    isUser
                      ? 'bg-indigo-600 text-white rounded-tr-xs'
                      : 'bg-white border border-slate-200 text-slate-800 rounded-tl-xs'
                  }`}
                >
                  <div className="whitespace-pre-line leading-relaxed font-normal">
                    {renderizarMarkdownLeve(msg.content)}
                  </div>

                  {/* Fontes de Grounding (Google Search) */}
                  {msg.sources && msg.sources.length > 0 && (
                    <div className="mt-3 pt-2.5 border-t border-slate-100 space-y-1.5">
                      <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">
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
                              className="text-[11px] text-indigo-700 hover:text-indigo-900 hover:underline flex items-center gap-1 font-medium"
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
                    className={`text-[10px] text-right pt-1 ${
                      isUser ? 'text-slate-500' : 'text-slate-500'
                    }`}
                  >
                    {msg.timestamp}
                  </div>
                </div>
              </div>
            );
          })}

          {carregando && (
            <div className="flex items-center gap-2.5 text-xs text-slate-500 bg-white p-3 rounded-xl border border-slate-200 max-w-[280px]">
              <Loader2 className="w-4 h-4 text-indigo-600 animate-spin" />
              <span>Analisando doutrina e jurisprudência...</span>
            </div>
          )}

          {erro && (
            <div className="p-3 bg-rose-50 border border-rose-200 text-rose-800 text-xs rounded-xl flex items-center gap-2">
              <ShieldAlert className="w-4 h-4 text-rose-600 shrink-0" />
              <span>{erro}</span>
            </div>
          )}

          <div ref={fimMensagensRef} />
        </div>

        {/* Sugestões de Perguntas Rápidas */}
        <div className="px-4 py-2.5 bg-slate-50 border-t border-slate-200 flex items-center gap-1.5 overflow-x-auto text-[11px]">
          <span className="font-semibold text-slate-500 whitespace-nowrap shrink-0 flex items-center gap-1">
            <HelpCircle className="w-3 h-3 text-slate-500" /> Dúvidas frequentes:
          </span>
          {sugestoesPerguntas.map((sug, i) => (
            <button
              key={i}
              onClick={() => enviarPergunta(sug)}
              className="px-2.5 py-1 bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 rounded-md whitespace-nowrap transition-colors shrink-0 cursor-pointer"
            >
              {sug}
            </button>
          ))}
        </div>

        {/* Input Bar */}
        <div className="p-3 bg-white border-t border-slate-200 flex items-end gap-2 safe-area-bottom">
          <textarea
            ref={entradaRef}
            rows={2}
            value={entradaTexto}
            onChange={(e) => setEntradaTexto(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Digite sua dúvida sobre a prova, regra de crase, CTB, CPP ou perfil da banca... (Enter para enviar)"
            className="flex-1 p-2.5 text-xs border border-slate-300 rounded-xl focus:outline-none focus:ring-1 focus:ring-indigo-600 resize-none font-sans"
          />
          <button
            onClick={() => enviarPergunta(entradaTexto)}
            disabled={!entradaTexto.trim() || carregando}
            className="h-10 px-4 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-40 text-white rounded-xl flex items-center justify-center transition-colors shrink-0 font-bold text-xs gap-1.5 cursor-pointer"
          >
            <Send className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Perguntar</span>
          </button>
        </div>
      </div>
    </div>
  );
};
