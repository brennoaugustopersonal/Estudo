import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Search,
  X,
  BookOpen,
  Scale,
  Gavel,
  FileText,
  HelpCircle,
  ClipboardList,
  Layers,
  CornerDownLeft,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { CONCURSOS_DATA } from '../data/concursos';
import { TEORIA_COMPLETA_DATA } from '../data/teoriaCompleta';
import { DIPLOMAS_LEI_SECA } from '../data/leiSecaData';
import { CATALOGO_LEIS } from '../data/leis/catalogo';
import { ACERVO_LEIS, refDoComentado } from '../utils/leiSecaAcervo';
import { JURISPRUDENCIA_DATA } from '../data/jurisprudencia';
import { CASOS_DISCURSIVOS } from '../data/discursivas';

interface GlobalSearchModalProps {
  aberto: boolean;
  aoFechar: () => void;
}

type CategoriaResultado =
  | 'TEORIA'
  | 'LEI_SECA'
  | 'JURISPRUDENCIA'
  | 'QUESTAO'
  | 'DISCURSIVA'
  | 'EDITAL'
  | 'MODULO';

interface ResultadoBusca {
  id: string;
  categoria: CategoriaResultado;
  titulo: string;
  subtitulo: string;
  acao: () => void;
}

const normalizar = (s: string) =>
  s
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();

const LABELS_CATEGORIA: Record<CategoriaResultado, { label: string; cor: string }> = {
  TEORIA: { label: 'Teoria', cor: 'bg-indigo-100 text-indigo-800 dark:bg-orange-950/60 dark:text-orange-300' },
  LEI_SECA: { label: 'Lei Seca', cor: 'bg-amber-100 text-amber-800 dark:bg-amber-900/50 dark:text-amber-200' },
  JURISPRUDENCIA: { label: 'STF/STJ', cor: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-200' },
  QUESTAO: { label: 'Questão', cor: 'bg-sky-100 text-sky-800 dark:bg-sky-900/50 dark:text-sky-200' },
  DISCURSIVA: { label: 'Discursiva', cor: 'bg-rose-100 text-rose-800 dark:bg-rose-900/50 dark:text-rose-200' },
  EDITAL: { label: 'Edital', cor: 'bg-slate-200 text-slate-800 dark:bg-zinc-800 dark:text-zinc-200' },
  MODULO: { label: 'Atalho', cor: 'bg-amber-100 text-amber-900 dark:bg-yellow-500/15 dark:text-yellow-300' },
};

const ICONE_CATEGORIA: Record<CategoriaResultado, React.FC<{ className?: string }>> = {
  TEORIA: BookOpen,
  LEI_SECA: Scale,
  JURISPRUDENCIA: Gavel,
  QUESTAO: HelpCircle,
  DISCURSIVA: FileText,
  EDITAL: ClipboardList,
  MODULO: Layers,
};

export const GlobalSearchModal: React.FC<GlobalSearchModalProps> = ({ aberto, aoFechar }) => {
  const {
    todasQuestoes,
    setAbaAtiva,
    setConcursoAtivoId,
    abrirTeoriaTopico,
    abrirLeiSecaComFiltro,
    abrirQuestoesComFiltro,
  } = useApp();

  const [termo, setTermo] = useState('');
  const [indiceAtivo, setIndiceAtivo] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (aberto) {
      setTermo('');
      setIndiceAtivo(0);
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [aberto]);

  const atalhosPadrao: ResultadoBusca[] = useMemo(
    () => [
      {
        id: 'mod-flashcards',
        categoria: 'MODULO',
        titulo: 'Baralho Rápido de Flashcards',
        subtitulo: 'Revisão ativa por matéria com mnemônicos, pegadinhas e artigos-chave',
        acao: () => setAbaAtiva('flashcards'),
      },
      {
        id: 'mod-simulado',
        categoria: 'MODULO',
        titulo: 'Simulado Adaptativo & Cadernos Longos',
        subtitulo: `Cadernos oficiais completos das ${CONCURSOS_DATA.length} carreiras e gerador calibrado pelos seus erros e pesos`,
        acao: () => setAbaAtiva('simulado'),
      },
      {
        id: 'mod-teoria',
        categoria: 'MODULO',
        titulo: `Manual Teórico (${TEORIA_COMPLETA_DATA.length} módulos · ${TEORIA_COMPLETA_DATA.reduce((a, m) => a + m.topicos.length, 0)} tópicos)`,
        subtitulo: 'Doutrina aprofundada com marca-texto, pegadinhas e notas salvas offline',
        acao: () => setAbaAtiva('teoria'),
      },
      {
        id: 'mod-lei',
        categoria: 'MODULO',
        titulo: 'Lei Seca',
        subtitulo: `Texto integral de ${CATALOGO_LEIS.length} leis e códigos, com o que mudou em 2025 e 2026`,
        acao: () => setAbaAtiva('lei-seca'),
      },
      {
        id: 'mod-edital-pcto',
        categoria: 'EDITAL',
        titulo: 'Edital Verticalizado PC-TO (323 vagas · 80q A–E)',
        subtitulo: 'Oficial Investigador de Polícia · CEBRASPE sem penalização · Prova 25/04/2027',
        acao: () => {
          setConcursoAtivoId('pcto-investigador');
          setAbaAtiva('edital');
        },
      },
    ],
    [setAbaAtiva, setConcursoAtivoId]
  );

  const resultados = useMemo<ResultadoBusca[]>(() => {
    const q = normalizar(termo.trim());
    if (q.length < 2) return atalhosPadrao;

    const achados: ResultadoBusca[] = [];

    // 1. Editais & Carreiras
    for (const c of CONCURSOS_DATA) {
      if (normalizar(`${c.sigla} ${c.nome} ${c.cargo} ${c.banca}`).includes(q)) {
        achados.push({
          id: `edital-${c.id}`,
          categoria: 'EDITAL',
          titulo: `${c.sigla} — ${c.cargo}`,
          subtitulo: `${c.banca} · ${c.totalVagas}`,
          acao: () => {
            setConcursoAtivoId(c.id);
            setAbaAtiva('edital');
          },
        });
      }
      if (achados.length >= 6) break;
    }

    // 2. Teoria (todos os módulos e tópicos, incluindo fundamentos e armadilhas)
    let countTeoria = 0;
    for (const mod of TEORIA_COMPLETA_DATA) {
      for (const top of mod.topicos) {
        const alvo = normalizar(
          `${mod.nome} ${top.titulo} ${top.subtitulo} ${top.resumoDoutrinario} ${top.artigosOuFundamentos.join(' ')} ${top.armadilhaBanca}`
        );
        if (alvo.includes(q)) {
          achados.push({
            id: `teoria-${top.id}`,
            categoria: 'TEORIA',
            titulo: top.titulo,
            subtitulo: `${mod.nome} · ${top.subtitulo}`,
            acao: () => abrirTeoriaTopico(mod.id, top.id),
          });
          countTeoria += 1;
          if (countTeoria >= 8) break;
        }
      }
      if (countTeoria >= 8) break;
    }

    // 3. Lei Seca: "art. 121 CP" abre o artigo; o nome ou o número da norma abre a lei.
    const pedido = /^(?:art\S*\s*)?(\d[\d.]*(?:\s?-\s?[a-z])?)[ºo]?\s+(?:d[aeo]s?\s+)?(.{2,})$/.exec(q);
    const nomeLei = pedido?.[2] ?? q;
    ACERVO_LEIS
      .map((lei) => ({ lei, sigla: normalizar(lei.sigla), alvo: normalizar(`${lei.sigla} ${lei.nome} ${lei.norma} ${lei.norma.replace(/\./g, '')}`) }))
      .filter(({ alvo }) => alvo.includes(nomeLei))
      .sort((x, y) => Number(y.sigla === nomeLei) - Number(x.sigla === nomeLei))
      .slice(0, 5)
      .forEach(({ lei }) => {
        const artigo = lei.integral && pedido?.[1].replace(/\s/g, '').toUpperCase();
        achados.push({
          id: `lei-${lei.id}`,
          categoria: 'LEI_SECA',
          titulo: artigo ? `${lei.nome}, art. ${artigo}` : lei.nome,
          subtitulo: lei.integral ? `${lei.norma} · texto integral` : lei.norma,
          acao: () => abrirLeiSecaComFiltro({ leiId: lei.id, artigo }),
        });
      });
    let countLei = 0;
    for (const dip of DIPLOMAS_LEI_SECA) {
      for (const art of dip.artigos) {
        const alvo = normalizar(`${dip.sigla} ${dip.titulo} ${art.numero} ${art.epigrafe} ${art.texto}`);
        if (!alvo.includes(q) || countLei >= 5) continue;
        const ref = refDoComentado(dip.id, art);
        achados.push({
          id: `lei-${art.id}`,
          categoria: 'LEI_SECA',
          titulo: `${art.numero} — ${art.epigrafe}`,
          subtitulo: `${dip.sigla} · ${art.topicoRelacionado}`,
          acao: () => abrirLeiSecaComFiltro({ leiId: ref.id, artigo: ref.artigo }),
        });
        countLei += 1;
      }
    }

    // 4. Jurisprudência & Súmulas
    let countJur = 0;
    for (const t of JURISPRUDENCIA_DATA) {
      const alvo = normalizar(`${t.tribunal} ${t.identificador} ${t.enunciadoResumido} ${t.aplicacaoPraticaPolicial}`);
      if (alvo.includes(q)) {
        achados.push({
          id: `jur-${t.id}`,
          categoria: 'JURISPRUDENCIA',
          titulo: `${t.tribunal} — ${t.identificador}`,
          subtitulo: t.enunciadoResumido,
          acao: () => setAbaAtiva('jurisprudencia'),
        });
        countJur += 1;
        if (countJur >= 5) break;
      }
    }

    // 5. Temas Discursivos
    let countDisc = 0;
    for (const d of CASOS_DISCURSIVOS) {
      if (normalizar(`${d.titulo} ${d.concursoId} ${d.contextoCasoPratico}`).includes(q)) {
        achados.push({
          id: `disc-${d.id}`,
          categoria: 'DISCURSIVA',
          titulo: d.titulo,
          subtitulo: `${d.concursoId.toUpperCase()} · Discursiva / Redação`,
          acao: () => setAbaAtiva('discursiva'),
        });
        countDisc += 1;
        if (countDisc >= 4) break;
      }
    }

    // 6. Questões (limita a 6 para manter busca instantânea sobre 16k+ itens)
    let countQ = 0;
    for (const item of todasQuestoes) {
      const alvo = normalizar(`${item.disciplinaNome} ${item.topicoNome} ${item.enunciado}`);
      if (alvo.includes(q)) {
        achados.push({
          id: `q-${item.id}`,
          categoria: 'QUESTAO',
          titulo: item.enunciado.length > 96 ? `${item.enunciado.slice(0, 96)}...` : item.enunciado,
          subtitulo: `${item.disciplinaNome} · ${item.banca} (${item.ano})`,
          acao: () => abrirQuestoesComFiltro({ questaoId: item.id }),
        });
        countQ += 1;
        if (countQ >= 6) break;
      }
    }

    return achados;
  }, [
    termo,
    atalhosPadrao,
    todasQuestoes,
    abrirTeoriaTopico,
    abrirLeiSecaComFiltro,
    abrirQuestoesComFiltro,
    setAbaAtiva,
    setConcursoAtivoId,
  ]);

  useEffect(() => {
    setIndiceAtivo(0);
  }, [resultados.length]);

  const executarItem = (item?: ResultadoBusca) => {
    if (!item) return;
    item.acao();
    aoFechar();
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setIndiceAtivo((prev) => (prev + 1) % Math.max(1, resultados.length));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setIndiceAtivo((prev) => (prev - 1 + Math.max(1, resultados.length)) % Math.max(1, resultados.length));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      executarItem(resultados[indiceAtivo]);
    } else if (e.key === 'Escape') {
      e.preventDefault();
      aoFechar();
    }
  };

  if (!aberto) return null;

  return (
    <div
      className="fixed inset-0 z-[70] flex items-start justify-center bg-slate-950/60 backdrop-blur-xs pt-14 sm:pt-20 px-3 sm:px-4"
      onClick={aoFechar}
      role="dialog"
      aria-modal="true"
      aria-label="Busca global no MetaConcursos"
    >
      <div
        className="w-full max-w-2xl bg-white dark:bg-[#0e0e11] border border-slate-200 dark:border-zinc-800 rounded-2xl shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-slate-200 dark:border-slate-800">
          <Search className="w-5 h-5 text-slate-400 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={termo}
            onChange={(e) => setTermo(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Buscar teoria, lei, súmula, questão, edital (ex.: crase, 3.461, Palmas, hash)..."
            className="flex-1 bg-transparent text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none border-0"
          />
          {termo && (
            <button
              type="button"
              onClick={() => setTermo('')}
              className="text-xs text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 px-1.5 cursor-pointer"
            >
              Limpar
            </button>
          )}
          <button
            type="button"
            onClick={aoFechar}
            aria-label="Fechar busca"
            className="p-1 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-2 space-y-1">
          {resultados.length === 0 ? (
            <div className="py-10 text-center text-sm text-slate-500">
              Nenhum resultado encontrado para &ldquo;{termo}&rdquo;. Tente outro termo.
            </div>
          ) : (
            resultados.map((item, idx) => {
              const Icone = ICONE_CATEGORIA[item.categoria];
              const badge = LABELS_CATEGORIA[item.categoria];
              const ativo = idx === indiceAtivo;
              return (
                <button
                  key={item.id}
                  type="button"
                  onMouseEnter={() => setIndiceAtivo(idx)}
                  onClick={() => executarItem(item)}
                  className={`w-full text-left flex items-start gap-3 px-3 py-2.5 rounded-xl transition-colors cursor-pointer ${
                    ativo
                      ? 'bg-indigo-50 dark:bg-orange-950/40 ring-1 ring-indigo-300 dark:ring-orange-500/70'
                      : 'hover:bg-slate-50 dark:hover:bg-slate-800/70'
                  }`}
                >
                  <div className="mt-0.5 p-1.5 rounded-lg bg-slate-100 dark:bg-zinc-900 text-slate-600 dark:text-zinc-300 shrink-0">
                    <Icone className="w-4 h-4" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className={`px-1.5 py-0.5 rounded text-[10px] font-bold shrink-0 ${badge.cor}`}>
                        {badge.label}
                      </span>
                      <span className="text-xs font-semibold text-slate-900 dark:text-slate-100 truncate">
                        {item.titulo}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 truncate">
                      {item.subtitulo}
                    </p>
                  </div>
                  {ativo && (
                    <CornerDownLeft className="w-3.5 h-3.5 text-indigo-500 shrink-0 mt-1" />
                  )}
                </button>
              );
            })
          )}
        </div>

        <div className="flex items-center justify-between px-4 py-2 border-t border-slate-100 dark:border-zinc-800 text-[11px] text-slate-400 dark:text-zinc-400 bg-slate-50 dark:bg-[#050506]">
          <span>↑ ↓ navegar · Enter abrir · Esc fechar</span>
          <span>{resultados.length} {resultados.length === 1 ? 'resultado' : 'resultados'}</span>
        </div>
      </div>
    </div>
  );
};
