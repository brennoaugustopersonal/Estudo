import React, { useEffect, useState } from 'react';
import { AlertCircle, ChevronDown, Download, Trash2, Upload, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { prepararPacoteOffline, type PacoteOffline } from '../../utils/pacotesOffline';

function PacotesOffline() {
  const [ativo, setAtivo] = useState<PacoteOffline | null>(null);
  const [aviso, setAviso] = useState('');

  async function preparar(pacote: PacoteOffline) {
    if (!navigator.serviceWorker.controller) {
      setAviso('A instalação ainda está em andamento. Recarregue a página e tente novamente.');
      return;
    }
    setAtivo(pacote);
    setAviso('Preparando arquivos…');
    try {
      await prepararPacoteOffline(pacote);
      setAviso(`${pacote === 'estudo' ? 'Módulos baixados' : 'Imagens baixadas'}. Mantenha esta sessão aberta para estudar sem conexão.`);
    } catch {
      setAviso('Não foi possível concluir. Verifique a conexão e o espaço disponível e tente novamente.');
    } finally {
      setAtivo(null);
    }
  }

  return (
    <div className="text-xs text-slate-700 dark:text-[#cfcfd8]">
      <h3 className="text-sm font-semibold text-slate-900">Estudar sem internet</h3>
      <p className="mt-1 max-w-[72ch]">Baixe os módulos e, para questões com figuras, as imagens. Ao reabrir ou atualizar o aplicativo, você precisará de internet para validar seu acesso.</p>
      <div className="flex flex-wrap items-center gap-2 mt-2">
        {(['estudo', 'provas'] as const).map((pacote) => (
          <button
            key={pacote}
            type="button"
            disabled={ativo !== null}
            onClick={() => preparar(pacote)}
            className="rounded-lg border border-slate-300 dark:border-[#2a2a35] px-3 py-2 font-semibold cursor-pointer disabled:opacity-60 hover:bg-slate-50 dark:hover:bg-[#15151d]"
          >
            {pacote === 'estudo' ? 'Baixar módulos de estudo' : 'Baixar imagens das provas'}
          </button>
        ))}
        <span role="status">{aviso}</span>
      </div>
    </div>
  );
}

/** Backup, restauração, estudo sem internet e reinício: uso raro, no fim do Painel. */
export const SeusDados: React.FC = () => {
  const { exportarDadosJson, inspecionarBackupJson, importarDadosJson, reiniciarProgresso, metadadosBackup } = useApp();
  const [importJsonTexto, setImportJsonTexto] = useState('');
  const [modalImportAberto, setModalImportAberto] = useState(false);
  const [modalResetAberto, setModalResetAberto] = useState(false);
  const [confirmacaoImport, setConfirmacaoImport] = useState<{
    legado: boolean;
    tentativas: number;
    xpTotal: number;
  } | null>(null);
  const [erroImportacao, setErroImportacao] = useState<string | null>(null);
  const [mensagemSucesso, setMensagemSucesso] = useState('');

  useEffect(() => {
    if (!modalImportAberto && !modalResetAberto) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setModalImportAberto(false);
        setConfirmacaoImport(null);
        setModalResetAberto(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [modalImportAberto, modalResetAberto]);

  const handleDownloadBackup = () => {
    const jsonStr = exportarDadosJson();
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `metaconcursos_backup_${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    setMensagemSucesso('Backup baixado: questões, leis, discursivas, cronograma e TAF.');
    setTimeout(() => setMensagemSucesso(''), 4000);
  };

  const handleCarregarArquivoBackup = (e: React.ChangeEvent<HTMLInputElement>) => {
    const arquivo = e.target.files?.[0];
    if (!arquivo) return;
    const reader = new FileReader();
    reader.onload = () => {
      setImportJsonTexto(String(reader.result || ''));
      setConfirmacaoImport(null);
      setErroImportacao(null);
    };
    reader.readAsText(arquivo);
  };

  const handleImportar = () => {
    if (!importJsonTexto.trim()) {
      setErroImportacao('Cole o conteúdo JSON ou selecione um arquivo de backup antes de restaurar.');
      return;
    }

    const preview = inspecionarBackupJson(importJsonTexto);
    if (!preview.valido) {
      setConfirmacaoImport(null);
      setErroImportacao(
        'Arquivo JSON inválido ou incompatível com o backup do MetaConcursos. Verifique o arquivo selecionado.'
      );
      return;
    }

    setErroImportacao(null);
    setConfirmacaoImport({
      legado: preview.legado,
      tentativas: preview.tentativas,
      xpTotal: preview.xpTotal,
    });
  };

  const handleConfirmarImportacao = () => {
    if (importarDadosJson(importJsonTexto)) {
      setMensagemSucesso('Dados restaurados com sucesso!');
      setErroImportacao(null);
      setConfirmacaoImport(null);
      setModalImportAberto(false);
      setImportJsonTexto('');
      setTimeout(() => setMensagemSucesso(''), 4000);
    } else {
      setConfirmacaoImport(null);
      setErroImportacao(
        'Não foi possível aplicar este backup. Verifique o arquivo selecionado e tente novamente.'
      );
    }
  };

  const handleConfirmarReset = () => {
    reiniciarProgresso();
    setModalResetAberto(false);
    setMensagemSucesso('Progresso zerado neste aparelho. A nuvem é atualizada em seguida, se houver internet.');
    setTimeout(() => setMensagemSucesso(''), 4000);
  };

  return (
    <details className="group bg-white border border-slate-200 rounded-xl">
      <summary className="list-none [&::-webkit-details-marker]:hidden px-5 py-4 flex items-center justify-between gap-3 cursor-pointer">
        <span>
          <span className="block text-sm font-semibold text-slate-900">Seus dados e uso sem internet</span>
          <span className="block text-xs text-slate-600">Backup, restauração e reinício do progresso</span>
        </span>
        <ChevronDown className="w-4 h-4 text-slate-600 group-open:rotate-180 transition-transform" />
      </summary>
      <div className="px-5 pb-5 pt-4 border-t border-slate-100 space-y-5">
        {mensagemSucesso && (
          <div role="status" className="bg-emerald-50 border border-emerald-300 text-emerald-950 p-3 rounded-lg text-xs font-semibold">
            {mensagemSucesso}
          </div>
        )}
        <div className="text-xs text-slate-700">
          <h3 className="text-sm font-semibold text-slate-900">Backup</h3>
          <p className="mt-1 max-w-[72ch]">
            Todo o seu estudo acompanha sua conta em qualquer aparelho: respostas, caderno de erros, revisões,
            flashcards, discursivas, anotações, edital marcado, cronograma, recortes e TAF. O arquivo é uma cópia extra,
            que fica com você.{' '}
            {metadadosBackup.ultimoBackupIso
              ? `Último backup em ${new Date(metadadosBackup.ultimoBackupIso).toLocaleDateString('pt-BR')}.`
              : 'Você ainda não baixou nenhum backup.'}
          </p>
          <div className="flex flex-wrap items-center gap-2 mt-3">
            <button
              type="button"
              onClick={handleDownloadBackup}
              className="px-3 py-2 font-semibold text-slate-800 bg-white border border-slate-300 hover:bg-slate-50 rounded-lg inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" /> Baixar backup
            </button>
            <button
              type="button"
              onClick={() => {
                setErroImportacao(null);
                setModalImportAberto(true);
              }}
              className="px-3 py-2 font-semibold text-slate-800 bg-white border border-slate-300 hover:bg-slate-50 rounded-lg inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Upload className="w-3.5 h-3.5" /> Restaurar backup
            </button>
            <button
              type="button"
              onClick={() => setModalResetAberto(true)}
              className="px-3 py-2 font-semibold text-rose-700 bg-white border border-rose-200 hover:bg-rose-50 rounded-lg inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" /> Zerar progresso
            </button>
          </div>
        </div>
        {import.meta.env.PROD && 'serviceWorker' in navigator && <PacotesOffline />}
      </div>

      {/* Modal de Importação */}
      {modalImportAberto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-import-title"
          className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 z-50"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setModalImportAberto(false);
              setConfirmacaoImport(null);
            }
          }}
        >
          <div className="bg-white dark:bg-[#101016] rounded-xl border border-slate-200 dark:border-[#23232c] max-w-lg w-full p-6 space-y-4 shadow-xl">
            <div className="flex items-center justify-between">
              <h3 id="modal-import-title" className="font-bold text-slate-900 dark:text-[#e6e6eb] text-base">
                Restaurar Dados de Estudo (JSON)
              </h3>
              <button
                type="button"
                onClick={() => {
                  setModalImportAberto(false);
                  setConfirmacaoImport(null);
                }}
                aria-label="Fechar modal de restauração"
                className="p-1 text-slate-400 hover:text-slate-700 dark:hover:text-[#e6e6eb] rounded cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-xs text-slate-600 dark:text-[#9898a6]">
              Selecione o arquivo <code className="font-mono">.json</code> exportado anteriormente ou cole o conteúdo abaixo para recuperar suas tentativas, anotações, recortes e cronograma.
            </p>
            <div>
              <label
                htmlFor="upload-backup-json"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-700 dark:text-[#cfcfd8] bg-slate-100 dark:bg-[#1a1a22] hover:bg-slate-200 dark:hover:bg-[#23232c] border border-slate-300 dark:border-[#2a2a35] rounded-lg cursor-pointer transition-colors"
              >
                <Upload className="w-3.5 h-3.5" /> Carregar arquivo .json
              </label>
              <input
                id="upload-backup-json"
                type="file"
                accept=".json,application/json"
                onChange={handleCarregarArquivoBackup}
                className="sr-only"
              />
            </div>
            <textarea
              rows={7}
              value={importJsonTexto}
              onChange={(e) => {
                setImportJsonTexto(e.target.value);
                if (confirmacaoImport) setConfirmacaoImport(null);
                if (erroImportacao) setErroImportacao(null);
              }}
              placeholder="Cole o código JSON aqui..."
              aria-label="Conteúdo JSON do backup"
              className="w-full p-3 border border-slate-300 dark:border-[#23232c] bg-white dark:bg-[#0b0b0f] text-slate-900 dark:text-[#e6e6eb] placeholder:text-slate-400 dark:placeholder:text-[#6c6c7a] rounded-lg text-xs font-mono focus:outline-none focus:ring-1 focus:ring-orange-500"
            />
            {erroImportacao && (
              <div
                role="alert"
                className="bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900/60 text-rose-800 dark:text-rose-200 px-3 py-2 rounded-lg text-xs flex items-start gap-2"
              >
                <AlertCircle className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
                <span>{erroImportacao}</span>
              </div>
            )}
            {confirmacaoImport && (
              <div
                role="alert"
                className="bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900/60 text-amber-900 dark:text-amber-200 px-3 py-2.5 rounded-lg text-xs leading-relaxed space-y-1"
              >
                <div className="font-semibold">Confirmar substituição do progresso</div>
                <p>
                  {confirmacaoImport.legado ? 'Arquivo sem identificação de conta — confirme que o backup é seu. ' : ''}
                  Substituir o progresso deste aparelho e da nuvem por{' '}
                  <strong className="font-mono tabular-nums">{confirmacaoImport.tentativas}</strong> respostas e{' '}
                  <strong className="font-mono tabular-nums">{confirmacaoImport.xpTotal}</strong> XP? Uma cópia anterior ficará salva neste navegador.
                </p>
              </div>
            )}
            <div className="flex items-center justify-end gap-2 text-xs">
              <button
                type="button"
                onClick={() => {
                  if (confirmacaoImport) {
                    setConfirmacaoImport(null);
                    return;
                  }
                  setModalImportAberto(false);
                }}
                className="px-3 py-1.5 text-slate-600 dark:text-[#9898a6] hover:text-slate-800 dark:hover:text-[#e6e6eb] cursor-pointer"
              >
                {confirmacaoImport ? 'Voltar' : 'Cancelar'}
              </button>
              {confirmacaoImport ? (
                <button
                  type="button"
                  onClick={handleConfirmarImportacao}
                  className="px-4 py-2 font-bold text-white bg-orange-600 hover:bg-orange-500 rounded-lg cursor-pointer"
                >
                  Confirmar e Restaurar
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleImportar}
                  className="px-4 py-2 font-bold text-white bg-slate-900 dark:bg-orange-600 hover:bg-slate-800 dark:hover:bg-orange-500 rounded-lg cursor-pointer"
                >
                  Restaurar Dados
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Modal de Confirmação de Reset */}
      {modalResetAberto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-reset-title"
          className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 z-50"
          onClick={(e) => {
            if (e.target === e.currentTarget) setModalResetAberto(false);
          }}
        >
          <div className="bg-white dark:bg-[#101016] rounded-xl border border-slate-200 dark:border-[#23232c] max-w-md w-full p-6 space-y-4 shadow-xl">
            <h3 id="modal-reset-title" className="font-bold text-slate-900 dark:text-[#e6e6eb] text-base">
              Zerar progresso em todos os aparelhos?
            </h3>
            <p className="text-xs text-slate-600 dark:text-[#9898a6] leading-relaxed">
              Respostas, caderno de erros, anotações das questões, revisões, XP e medalhas serão apagados na nuvem e em todos os aparelhos, assim como discursivas corrigidas, edital marcado, anotações de lei, cronograma, recortes e TAF. Flashcards, rascunhos e anotações de aula continuam como estão. Baixe um backup antes.
            </p>
            <div className="flex items-center justify-end gap-2 text-xs pt-2">
              <button
                type="button"
                onClick={() => setModalResetAberto(false)}
                className="px-3 py-1.5 font-medium text-slate-700 dark:text-[#cfcfd8] hover:text-slate-900 dark:hover:text-[#e6e6eb] cursor-pointer"
              >
                Cancelar
              </button>
              <button
                type="button"
                onClick={handleConfirmarReset}
                className="px-4 py-2 font-bold text-white bg-rose-700 hover:bg-rose-800 rounded-lg cursor-pointer"
              >
                Confirmar e Zerar
              </button>
            </div>
          </div>
        </div>
      )}
    </details>
  );
};
