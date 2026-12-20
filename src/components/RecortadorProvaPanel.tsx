import React, { useState, useRef } from 'react';
import { useApp } from '../context/AppContext';
import { Questao } from '../types';
import {
  EXEMPLO_CADERNO_ORIGINAL,
  EXEMPLO_GABARITO_ORIGINAL,
  recortarTextoDeProvaOriginal,
} from '../utils/examClipper';
import { sanitizarUrlExterna } from '../utils/urlSecurity';
import { fetchIA } from '../utils/aiClient';
import {
  Search,
  Scissors,
  Sparkles,
  FileText,
  Check,
  ExternalLink,
  AlertCircle,
  Loader2,
  Play,
  Save,
  Trash2,
  ClipboardPaste,
  Upload,
} from 'lucide-react';

interface FonteWeb {
  titulo: string;
  url: string;
}

interface RecortadorProvaPanelProps {
  modo: 'PESQUISAR' | 'COLAR';
  onIniciarSimuladoRecortado: (questoes: Questao[], titulo: string) => void;
  onTrocarParaColar?: () => void;
}

const BANCAS_SUGERIDAS = [
  'CEBRASPE / CESPE',
  'FSADU - Fundação Sousândrade',
  'FGV',
  'FCC',
  'VUNESP',
  'IBFC',
  'IDECAN',
  'Instituto AOCP',
  'IADES',
  'QUADRIX',
];

export const RecortadorProvaPanel: React.FC<RecortadorProvaPanelProps> = ({
  modo,
  onIniciarSimuladoRecortado,
  onTrocarParaColar,
}) => {
  const {
    concursoAtivoId,
    questoesRecortadas,
    adicionarQuestoesRecortadas,
    removerQuestaoRecortada,
  } = useApp();

  // Estado comum de metadados
  const [banca, setBanca] = useState('CEBRASPE / CESPE');
  const [bancaCustom, setBancaCustom] = useState('');
  const [orgao, setOrgao] = useState('Polícia Civil do Estado do Maranhão (PCMA)');
  const [cargo, setCargo] = useState('Oficial Investigador de Polícia');
  const [ano, setAno] = useState('2018');
  const [disciplina, setDisciplina] = useState('Noções de Direito Processual Penal');
  const [formatoPesquisa, setFormatoPesquisa] = useState<'MULTIPLA_ESCOLHA' | 'CERTO_ERRADO'>('MULTIPLA_ESCOLHA');
  const [quantidadePesquisa, setQuantidadePesquisa] = useState(5);

  // Estado específico do modo Colar & Recortar
  const [textoBruto, setTextoBruto] = useState('');
  const [gabaritoTexto, setGabaritoTexto] = useState('');

  // Estado de resultados recortados (prévia antes de salvar/iniciar)
  const [previaQuestoes, setPreviaQuestoes] = useState<Questao[]>([]);
  const [idsSelecionados, setIdsSelecionados] = useState<string[]>([]);
  const [fontesWeb, setFontesWeb] = useState<FonteWeb[]>([]);
  const [resumoPesquisa, setResumoPesquisa] = useState<string | null>(null);
  const [carregando, setCarregando] = useState(false);
  const [erro, setErro] = useState<string | null>(null);
  const [avisoSucesso, setAvisoSucesso] = useState<string | null>(null);
  const previaRef = useRef<HTMLDivElement | null>(null);

  const rolarParaPrevia = () => {
    setTimeout(() => {
      previaRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
  };

  const bancaEfetiva = banca === 'OUTRA' ? (bancaCustom.trim() || 'Outra Banca') : banca;

  const handlePesquisarWeb = async (e: React.FormEvent) => {
    e.preventDefault();
    setErro(null);
    setAvisoSucesso(null);

    if (!orgao.trim()) {
      setErro('Informe o órgão ou concurso desejado para pesquisar a prova.');
      return;
    }

    setCarregando(true);
    try {
      const response = await fetchIA('/api/provas/pesquisar-recortar', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          banca: bancaEfetiva,
          orgao: orgao.trim(),
          cargo: cargo.trim(),
          ano: ano.trim(),
          disciplina: disciplina.trim(),
          formato: formatoPesquisa,
          quantidade: quantidadePesquisa,
          concursoAlvo: concursoAtivoId,
        }),
      });

      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        throw new Error(
          data.error ||
            'Não foi possível concluir a pesquisa web agora. Use o modo Colar & Recortar Caderno ou o banco local.'
        );
      }

      const lista: Questao[] = Array.isArray(data.questoes) ? data.questoes : [];
      if (lista.length === 0) {
        setErro('Nenhuma questão estruturada foi retornada para os filtros informados. Tente refinar o órgão/disciplina.');
        setPreviaQuestoes([]);
        setIdsSelecionados([]);
        setFontesWeb([]);
        setResumoPesquisa(null);
      } else {
        const fontesBrutas = Array.isArray(data.fontes)
          ? data.fontes
          : Array.isArray(data.sources)
          ? data.sources
          : [];
        const fontesNormalizadas: FonteWeb[] = fontesBrutas
          .filter((f: any) => f && f.url)
          .map((f: any) => ({
            titulo: f.titulo || f.title || 'Referência da pesquisa',
            url: f.url,
          }));

        setPreviaQuestoes(lista);
        setIdsSelecionados(lista.map((q) => q.id));
        setFontesWeb(fontesNormalizadas);
        setResumoPesquisa(typeof data.resumoPesquisa === 'string' ? data.resumoPesquisa : null);
        rolarParaPrevia();
      }
    } catch (err: any) {
      setErro(err?.message || 'Erro ao pesquisar prova na web.');
    } finally {
      setCarregando(false);
    }
  };

  const handleCarregarExemplo = () => {
    setErro(null);
    setAvisoSucesso(null);
    setBanca('CEBRASPE / CESPE');
    setOrgao('Exemplo misto (PCMA / SETRAN / GMI)');
    setCargo('Investigador / Agente / Guarda');
    setAno('2019');
    setDisciplina('Legislação & Processo Penal');
    setTextoBruto(EXEMPLO_CADERNO_ORIGINAL);
    setGabaritoTexto(EXEMPLO_GABARITO_ORIGINAL);
  };

  const handleImportarArquivoTexto = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setErro(null);
    setAvisoSucesso(null);
    const reader = new FileReader();
    reader.onload = () => {
      const conteudo = typeof reader.result === 'string' ? reader.result : '';
      if (!conteudo.trim()) {
        setErro('O arquivo selecionado está vazio.');
        return;
      }
      setTextoBruto(conteudo);
      setAvisoSucesso(`Arquivo "${file.name}" carregado (${conteudo.length.toLocaleString('pt-BR')} caracteres). Clique em Recortar Questões para processar.`);
    };
    reader.onerror = () => {
      setErro('Não foi possível ler o arquivo selecionado.');
    };
    reader.readAsText(file, 'utf-8');
    e.target.value = '';
  };

  const handleRecortarColado = (e: React.FormEvent) => {
    e.preventDefault();
    setErro(null);
    setAvisoSucesso(null);

    if (!textoBruto.trim()) {
      setErro('Cole o texto do caderno ou carregue um exemplo antes de recortar.');
      return;
    }

    const recortadas = recortarTextoDeProvaOriginal(textoBruto, {
      banca: bancaEfetiva,
      concursoOrigem: orgao.trim() || 'Caderno de Prova Original',
      cargoOrigem: cargo.trim() || 'Cargo Oficial',
      ano: Number(ano) || new Date().getFullYear(),
      disciplinaNome: disciplina.trim() || 'Conhecimentos Específicos',
      concursoAlvo: concursoAtivoId,
      gabaritoTexto: gabaritoTexto.trim(),
    });

    if (recortadas.length === 0) {
      setErro(
        'Não foi possível identificar questões no texto colado. Certifique-se de usar cabeçalhos como "QUESTÃO 1", "ITEM 1" ou numeração "1." seguida de alternativas A), B), C)...'
      );
      setPreviaQuestoes([]);
      setIdsSelecionados([]);
      return;
    }

    setPreviaQuestoes(recortadas);
    setIdsSelecionados(recortadas.map((q) => q.id));
    setFontesWeb([]);
    setResumoPesquisa(null);
    rolarParaPrevia();
  };

  const alternarSelecaoItem = (id: string) => {
    setIdsSelecionados((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const alterarGabaritoPrevia = (id: string, novoGabarito: string) => {
    setPreviaQuestoes((prev) =>
      prev.map((q) => (q.id === id ? { ...q, gabaritoOficial: novoGabarito } : q))
    );
  };

  const questoesEscolhidas = previaQuestoes.filter((q) => idsSelecionados.includes(q.id));
  const semGabarito = questoesEscolhidas.some(q => !q.alternativas?.some(a => a.letra === q.gabaritoOficial));
  const podeSalvar = questoesEscolhidas.length > 0 && !semGabarito;

  const handleSalvarNoBanco = () => {
    if (!podeSalvar) return;
    adicionarQuestoesRecortadas(questoesEscolhidas);
    setAvisoSucesso(
      `${questoesEscolhidas.length} ${questoesEscolhidas.length === 1 ? 'questão salva' : 'questões salvas'} no seu banco pessoal. Elas já estão disponíveis em Simulados e Questões.`
    );
  };

  const handleSalvarEIniciar = () => {
    if (!podeSalvar) return;
    adicionarQuestoesRecortadas(questoesEscolhidas);
    const titulo = `${orgao.trim() || 'Caderno Recortado'} · ${bancaEfetiva} (${ano || 'Original'})`;
    onIniciarSimuladoRecortado(questoesEscolhidas, titulo);
  };

  return (
    <div className="space-y-6">
      {/* Formulário principal */}
      <form
        onSubmit={modo === 'PESQUISAR' ? handlePesquisarWeb : handleRecortarColado}
        className="bg-white border border-slate-200 rounded-xl p-6 space-y-5 shadow-xs dark:bg-[#0b0b0f] dark:border-[#1b1b22]"
      >
        <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-4 dark:border-[#1b1b22]">
          <div className="space-y-1">
            <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider block dark:text-[#9898a6]">
              {modo === 'PESQUISAR'
                ? 'Pesquisa Assistida em Fontes Públicas & Recorte Estruturado'
                : 'Recorte pessoal de questões'}
            </span>
            <h2 className="text-lg font-bold text-slate-900 dark:text-[#e6e6eb]">
              {modo === 'PESQUISAR'
                ? 'Pesquisar Prova por Banca, Órgão e Disciplina'
                : 'Colar Texto do Caderno Original e Recortar Questões'}
            </h2>
            <p className="text-xs text-slate-600 max-w-2xl dark:text-[#b4b4c2]">
              {modo === 'PESQUISAR'
                ? 'A IA pesquisa referências e monta itens adaptados para treino. Confira o enunciado e o gabarito antes de salvar.'
                : 'Copie questões diretamente de um PDF ou página oficial de prova, cole abaixo com o gabarito e o recortador separa automaticamente texto-base, numeração original, enunciado e alternativas.'}
            </p>
          </div>

          {modo === 'COLAR' && (
            <div className="flex flex-wrap items-center gap-2">
              <label className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-white bg-orange-600 hover:bg-orange-700 rounded-lg transition-colors whitespace-nowrap cursor-pointer">
                <Upload className="w-3.5 h-3.5" />
                <span>Importar Arquivo (.TXT / .MD)</span>
                <input
                  type="file"
                  accept=".txt,.md,text/plain"
                  onChange={handleImportarArquivoTexto}
                  className="hidden"
                />
              </label>
              <button
                type="button"
                onClick={handleCarregarExemplo}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-slate-800 bg-slate-100 hover:bg-slate-200 border border-slate-200 rounded-lg transition-colors whitespace-nowrap cursor-pointer dark:text-[#dcdce4] dark:bg-[#14141c] dark:hover:bg-[#23232c] dark:border-[#1b1b22]"
              >
                <ClipboardPaste className="w-3.5 h-3.5" />
                <span>Carregar exemplo de treino</span>
              </button>
            </div>
          )}
        </div>

        {/* Metadados da Prova */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="space-y-1">
            <label htmlFor={`banca-${modo}`} className="text-xs font-semibold text-slate-700 block dark:text-[#cfcfd8]">
              Banca Examinadora
            </label>
            <select
              id={`banca-${modo}`}
              value={banca}
              onChange={(e) => setBanca(e.target.value)}
              className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 bg-white text-slate-900 focus:outline-none focus:ring-1 focus:ring-orange-600 dark:border-[#23232c] dark:bg-[#0b0b0f] dark:text-[#e6e6eb]"
            >
              {BANCAS_SUGERIDAS.map((b) => (
                <option key={b} value={b}>
                  {b}
                </option>
              ))}
              <option value="OUTRA">Outra banca (digitar)</option>
            </select>
          </div>

          {banca === 'OUTRA' && (
            <div className="space-y-1">
              <label htmlFor={`banca-custom-${modo}`} className="text-xs font-semibold text-slate-700 block dark:text-[#cfcfd8]">
                Nome da Banca
              </label>
              <input
                id={`banca-custom-${modo}`}
                type="text"
                value={bancaCustom}
                onChange={(e) => setBancaCustom(e.target.value)}
                placeholder="Ex.: QUADRIX, AOCP, FUNDEP..."
                className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 bg-white text-slate-900 focus:outline-none focus:ring-1 focus:ring-orange-600 dark:border-[#23232c] dark:bg-[#0b0b0f] dark:text-[#e6e6eb]"
              />
            </div>
          )}

          <div className="space-y-1">
            <label htmlFor={`orgao-${modo}`} className="text-xs font-semibold text-slate-700 block dark:text-[#cfcfd8]">
              Concurso / Órgão da Prova
            </label>
            <input
              id={`orgao-${modo}`}
              type="text"
              value={orgao}
              onChange={(e) => setOrgao(e.target.value)}
              placeholder="Ex.: PCMA, Prefeitura de Imperatriz, PRF..."
              className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 bg-white text-slate-900 focus:outline-none focus:ring-1 focus:ring-orange-600 dark:border-[#23232c] dark:bg-[#0b0b0f] dark:text-[#e6e6eb]"
            />
          </div>

          <div className="space-y-1">
            <label htmlFor={`cargo-${modo}`} className="text-xs font-semibold text-slate-700 block dark:text-[#cfcfd8]">
              Cargo
            </label>
            <input
              id={`cargo-${modo}`}
              type="text"
              value={cargo}
              onChange={(e) => setCargo(e.target.value)}
              placeholder="Ex.: Investigador, Guarda Municipal, Agente..."
              className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 bg-white text-slate-900 focus:outline-none focus:ring-1 focus:ring-orange-600 dark:border-[#23232c] dark:bg-[#0b0b0f] dark:text-[#e6e6eb]"
            />
          </div>

          <div className="space-y-1">
            <label htmlFor={`ano-${modo}`} className="text-xs font-semibold text-slate-700 block dark:text-[#cfcfd8]">
              Ano da Prova
            </label>
            <input
              id={`ano-${modo}`}
              type="text"
              value={ano}
              onChange={(e) => setAno(e.target.value)}
              placeholder="Ex.: 2018, 2019, 2024"
              className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 bg-white text-slate-900 focus:outline-none focus:ring-1 focus:ring-orange-600 dark:border-[#23232c] dark:bg-[#0b0b0f] dark:text-[#e6e6eb]"
            />
          </div>

          <div className="space-y-1">
            <label htmlFor={`disciplina-${modo}`} className="text-xs font-semibold text-slate-700 block dark:text-[#cfcfd8]">
              Disciplina / Assunto
            </label>
            <input
              id={`disciplina-${modo}`}
              type="text"
              value={disciplina}
              onChange={(e) => setDisciplina(e.target.value)}
              placeholder="Ex.: Direito Penal, CTB, Língua Portuguesa..."
              className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 bg-white text-slate-900 focus:outline-none focus:ring-1 focus:ring-orange-600 dark:border-[#23232c] dark:bg-[#0b0b0f] dark:text-[#e6e6eb]"
            />
          </div>

          {modo === 'PESQUISAR' && (
            <>
              <div className="space-y-1">
                <label htmlFor="formato-pesquisa" className="text-xs font-semibold text-slate-700 block dark:text-[#cfcfd8]">
                  Formato do Caderno
                </label>
                <select
                  id="formato-pesquisa"
                  value={formatoPesquisa}
                  onChange={(e) =>
                    setFormatoPesquisa(e.target.value as 'MULTIPLA_ESCOLHA' | 'CERTO_ERRADO')
                  }
                  className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 bg-white text-slate-900 focus:outline-none focus:ring-1 focus:ring-orange-600 dark:border-[#23232c] dark:bg-[#0b0b0f] dark:text-[#e6e6eb]"
                >
                  <option value="MULTIPLA_ESCOLHA">Múltipla Escolha (A–E / A–D)</option>
                  <option value="CERTO_ERRADO">Certo / Errado (Estilo CESPE)</option>
                </select>
              </div>

              <div className="space-y-1">
                <label htmlFor="qtd-pesquisa" className="text-xs font-semibold text-slate-700 block dark:text-[#cfcfd8]">
                  Quantidade de Itens
                </label>
                <select
                  id="qtd-pesquisa"
                  value={quantidadePesquisa}
                  onChange={(e) => setQuantidadePesquisa(Number(e.target.value))}
                  className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 bg-white text-slate-900 focus:outline-none focus:ring-1 focus:ring-orange-600 dark:border-[#23232c] dark:bg-[#0b0b0f] dark:text-[#e6e6eb]"
                >
                  <option value={3}>3 questões</option>
                  <option value={5}>5 questões</option>
                  <option value={8}>8 questões</option>
                  <option value={10}>10 questões</option>
                </select>
              </div>
            </>
          )}
        </div>

        {/* Área de colagem no modo COLAR */}
        {modo === 'COLAR' && (
          <div className="space-y-4">
            <div className="space-y-1.5">
              <label htmlFor="texto-caderno-original" className="text-xs font-semibold text-slate-700 block dark:text-[#cfcfd8]">
                Texto Copiado do Caderno de Prova Original
              </label>
              <textarea
                id="texto-caderno-original"
                rows={9}
                value={textoBruto}
                onChange={(e) => setTextoBruto(e.target.value)}
                placeholder={'Cole aqui o trecho do caderno original, por exemplo:\n\nTEXTO DE APOIO: ...\n\nQUESTÃO 1\nEnunciado da questão...\nA) Alternativa A\nB) Alternativa B\nC) Alternativa C\nD) Alternativa D'}
                className="w-full px-3.5 py-3 text-xs font-mono leading-relaxed rounded-lg border border-slate-300 bg-slate-50/50 text-slate-900 focus:bg-white focus:outline-none focus:ring-1 focus:ring-orange-600 dark:border-[#23232c] dark:bg-[#101016] dark:text-[#e6e6eb]"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="gabarito-oficial-colado" className="text-xs font-semibold text-slate-700 block dark:text-[#cfcfd8]">
                Gabarito Oficial (opcional — você também pode ajustar cada item na prévia)
              </label>
              <input
                id="gabarito-oficial-colado"
                type="text"
                value={gabaritoTexto}
                onChange={(e) => setGabaritoTexto(e.target.value)}
                placeholder="Ex.: 1-B, 2-C, 3-C ou 1: A; 2: E; 3: Certo"
                className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 bg-white text-slate-900 focus:outline-none focus:ring-1 focus:ring-orange-600 dark:border-[#23232c] dark:bg-[#0b0b0f] dark:text-[#e6e6eb]"
              />
            </div>
          </div>
        )}

        {/* Alertas de erro / sucesso */}
        {erro && (
          <div
            role="alert"
            className="bg-rose-50 border border-rose-200 rounded-lg p-3.5 text-xs text-rose-900 flex flex-col sm:flex-row sm:items-center justify-between gap-3 dark:bg-rose-500/12 dark:border-rose-500/35 dark:text-rose-300"
          >
            <div className="flex items-start gap-2">
              <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5 dark:text-rose-300" />
              <span>{erro}</span>
            </div>
            {modo === 'PESQUISAR' && onTrocarParaColar && (
              <button
                type="button"
                onClick={onTrocarParaColar}
                className="px-3 py-1.5 text-xs font-semibold text-rose-900 bg-white border border-rose-300 hover:bg-rose-100 rounded-md whitespace-nowrap cursor-pointer dark:text-rose-300 dark:bg-[#0b0b0f] dark:border-rose-500/35 dark:hover:bg-rose-500/20"
              >
                Usar Colar & Recortar
              </button>
            )}
          </div>
        )}

        {avisoSucesso && (
          <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-3.5 text-xs text-emerald-900 flex items-center gap-2 dark:bg-emerald-500/12 dark:border-emerald-500/35 dark:text-emerald-300">
            <Check className="w-4 h-4 text-emerald-600 shrink-0 dark:text-emerald-300" />
            <span>{avisoSucesso}</span>
          </div>
        )}

        {/* Botão de Ação */}
        <div className="pt-2 border-t border-slate-100 flex items-center justify-between gap-3 dark:border-[#1b1b22]">
          <span className="text-[11px] text-slate-500 dark:text-[#9898a6]">
            {modo === 'PESQUISAR'
              ? 'A busca na web não certifica o conteúdo como oficial.'
              : 'Suporta múltipla escolha (A–E), Certo/Errado, texto-base e gabarito em lote ou inline.'}
          </span>
          <button
            type="submit"
            disabled={carregando}
            className="px-5 py-2.5 text-xs font-bold text-white bg-orange-600 hover:bg-orange-700 disabled:opacity-50 rounded-lg transition-colors inline-flex items-center gap-2 whitespace-nowrap cursor-pointer"
          >
            {carregando ? (
              <>
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                <span>Pesquisando e recortando...</span>
              </>
            ) : modo === 'PESQUISAR' ? (
              <>
                <Search className="w-3.5 h-3.5" />
                <span>Pesquisar e Recortar Prova</span>
              </>
            ) : (
              <>
                <Scissors className="w-3.5 h-3.5" />
                <span>Recortar Questões</span>
              </>
            )}
          </button>
        </div>
      </form>

      {/* Prévia das Questões Recortadas */}
      {previaQuestoes.length > 0 && (
        <div ref={previaRef} className="bg-white border border-slate-200 rounded-xl p-6 space-y-5 shadow-xs scroll-mt-20 dark:bg-[#0b0b0f] dark:border-[#1b1b22]">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4 dark:border-[#1b1b22]">
            <div>
              <h3 className="text-base font-bold text-slate-900 flex items-center gap-2 dark:text-[#e6e6eb]">
                <FileText className="w-4 h-4 text-slate-700 dark:text-[#cfcfd8]" />
                <span>
                  Prévia de treino ({idsSelecionados.length} de {previaQuestoes.length} selecionadas)
                </span>
              </h3>
              <p className="text-xs text-slate-500 mt-0.5 dark:text-[#9898a6]">
                {semGabarito ? 'Defina o gabarito de cada item selecionado ou desmarque os itens sem resposta.' : 'Recortes não certificados. Confira cada resposta antes de salvar.'}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleSalvarNoBanco}
                disabled={!podeSalvar}
                className="px-3.5 py-2 text-xs font-semibold text-slate-800 bg-slate-100 hover:bg-slate-200 disabled:opacity-40 rounded-lg inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer dark:text-[#dcdce4] dark:bg-[#14141c] dark:hover:bg-[#23232c]"
              >
                <Save className="w-3.5 h-3.5" />
                <span>Salvar no Banco</span>
              </button>
              <button
                type="button"
                onClick={handleSalvarEIniciar}
                disabled={!podeSalvar}
                className="px-4 py-2 text-xs font-bold text-white bg-orange-600 hover:bg-orange-700 disabled:opacity-40 rounded-lg inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
              >
                <Play className="w-3.5 h-3.5" />
                <span>Salvar e Iniciar Simulado Interativo</span>
              </button>
            </div>
          </div>

          {/* Resumo da Pesquisa e Fontes Web quando vier da Pesquisa */}
          {(resumoPesquisa || fontesWeb.length > 0) && (
            <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 text-xs space-y-2 dark:bg-[#101016] dark:border-[#1b1b22]">
              {resumoPesquisa && (
                <p className="text-slate-700 leading-relaxed dark:text-[#cfcfd8]">{resumoPesquisa}</p>
              )}
              {fontesWeb.length > 0 && (
                <div className="space-y-1.5">
                  <span className="font-semibold text-slate-700 flex items-center gap-1.5 dark:text-[#cfcfd8]">
                    <Sparkles className="w-3.5 h-3.5 text-orange-600 dark:text-[#f97316]" />
                    Fontes Consultadas na Pesquisa:
                  </span>
                  <div className="flex flex-wrap gap-x-4 gap-y-1">
                    {fontesWeb.map((f, i) => {
                      const urlSegura = sanitizarUrlExterna(f.url);
                      if (!urlSegura) return null;
                      return (
                        <a
                          key={i}
                          href={urlSegura}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-blue-700 hover:underline text-[11px] dark:text-[#facc15]"
                        >
                          <span className="truncate max-w-[260px]">{f.titulo}</span>
                          <ExternalLink className="w-3 h-3 shrink-0" />
                        </a>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Lista de Itens Recortados */}
          <div className="space-y-3">
            {previaQuestoes.map((q) => {
              const marcada = idsSelecionados.includes(q.id);
              return (
                <div
                  key={q.id}
                  className={`border rounded-xl p-4 space-y-3 transition-colors ${
                    marcada ? 'border-slate-300 bg-white' : 'border-slate-200 bg-slate-50/60 opacity-65 dark:border-[#1b1b22] dark:bg-[#101016]'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs border-b border-slate-100 pb-2.5 dark:border-[#1b1b22]">
                    <label className="inline-flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={marcada}
                        onChange={() => alternarSelecaoItem(q.id)}
                        className="rounded border-slate-300 text-slate-900 focus:ring-orange-600 dark:border-[#23232c] dark:text-[#e6e6eb]"
                      />
                      <span className="font-bold text-slate-900 font-mono dark:text-[#e6e6eb]">
                        Q#{q.numeroOriginal}
                      </span>
                      <span className="text-slate-500 dark:text-[#9898a6]">·</span>
                      <span className="text-slate-700 font-medium dark:text-[#cfcfd8]">{q.banca}</span>
                      <span className="text-slate-500 dark:text-[#9898a6]">·</span>
                      <span className="text-slate-500 dark:text-[#9898a6]">
                        {q.formato === 'CERTO_ERRADO' ? 'Certo / Errado' : 'Múltipla Escolha'}
                      </span>
                    </label>

                    <div className="flex items-center gap-2">
                      <label htmlFor={`gab-${q.id}`} className="text-[11px] font-semibold text-slate-600 dark:text-[#b4b4c2]">
                        Gabarito:
                      </label>
                      <select
                        id={`gab-${q.id}`}
                        value={q.gabaritoOficial}
                        onChange={(e) => alterarGabaritoPrevia(q.id, e.target.value)}
                        className="px-2 py-1 text-xs font-bold font-mono rounded border border-slate-300 bg-white text-emerald-800 dark:border-[#23232c] dark:bg-[#0b0b0f] dark:text-emerald-300"
                      >
                        <option value="">Definir</option>
                        {(q.alternativas || []).map((alt) => (
                          <option key={alt.letra} value={alt.letra}>
                            {alt.letra}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {q.textoBase && (
                    <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 text-[11px] text-slate-600 font-serif whitespace-pre-line dark:bg-[#101016] dark:border-[#1b1b22] dark:text-[#b4b4c2]">
                      <strong className="font-sans text-slate-800 block mb-0.5 dark:text-[#dcdce4]">Texto de Apoio:</strong>
                      {q.textoBase}
                    </div>
                  )}

                  <p className="text-xs font-medium text-slate-900 leading-relaxed whitespace-pre-line dark:text-[#e6e6eb]">
                    {q.enunciado}
                  </p>

                  <div className="grid grid-cols-1 gap-1.5 text-[11px] text-slate-700 dark:text-[#cfcfd8]">
                    {q.alternativas?.map((alt) => (
                      <div
                        key={alt.letra}
                        className={`px-2.5 py-1.5 rounded border ${
                          alt.letra === q.gabaritoOficial
                            ? 'bg-emerald-50/70 border-emerald-200 text-emerald-950 font-medium'
                            : 'bg-slate-50/60 border-slate-100 dark:bg-[#101016] dark:border-[#1b1b22]'
                        }`}
                      >
                        <strong className="font-mono mr-1.5">{alt.letra})</strong>
                        {alt.texto}
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Biblioteca de Recortes Salvos pelo Usuário */}
      {questoesRecortadas.length > 0 && (
        <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-3 shadow-xs dark:bg-[#0b0b0f] dark:border-[#1b1b22]">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3 dark:border-[#1b1b22]">
            <div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-[#e6e6eb]">
                Meus Recortes Salvos ({questoesRecortadas.length})
              </h3>
              <p className="text-[11px] text-slate-500 dark:text-[#9898a6]">
                Questões recortadas ou pesquisadas por você — salvas neste navegador.
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                onIniciarSimuladoRecortado(
                  questoesRecortadas,
                  `Caderno Pessoal de Recortes (${questoesRecortadas.length} itens)`
                )
              }
              className="px-3.5 py-1.5 text-xs font-semibold text-white bg-orange-600 hover:bg-orange-700 rounded-lg inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Play className="w-3.5 h-3.5" />
              <span>Simulado com Meus Recortes</span>
            </button>
          </div>

          <div className="divide-y divide-slate-100 max-h-52 overflow-y-auto dark:divide-[#1b1b22]">
            {questoesRecortadas.map((q) => (
              <div key={q.id} className="py-2.5 flex items-start justify-between gap-3 text-xs">
                <div className="min-w-0">
                  <div className="text-[11px] text-slate-500 font-medium dark:text-[#9898a6]">
                    <span className="text-slate-900 font-semibold dark:text-[#e6e6eb]">{q.banca}</span> · {q.concursoOrigem} ({q.ano}) · Q#{q.numeroOriginal} · Gabarito{' '}
                    <strong className="text-emerald-700 font-mono dark:text-emerald-300">{q.gabaritoOficial}</strong>
                  </div>
                  <p className="text-slate-800 truncate mt-0.5 dark:text-[#dcdce4]">{q.enunciado}</p>
                </div>
                <button
                  type="button"
                  onClick={() => removerQuestaoRecortada(q.id)}
                  aria-label={`Remover recorte questão ${q.numeroOriginal}`}
                  className="p-1.5 text-slate-500 hover:text-rose-600 rounded hover:bg-rose-50 shrink-0 cursor-pointer dark:text-[#9898a6]"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
