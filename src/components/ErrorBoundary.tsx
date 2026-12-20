import React from 'react';
import { AlertTriangle, RotateCcw } from 'lucide-react';

interface State {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends React.Component<{ children: React.ReactNode }, State> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error): State {
    return {
      hasError: true,
      message: error?.message || 'Ocorreu uma falha inesperada na interface.',
    };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo): void {
    console.error('Erro capturado pelo ErrorBoundary:', error, info.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#F8FAFC] dark:bg-[#050506] flex items-center justify-center p-6">
          <div className="max-w-md w-full bg-white dark:bg-[#0b0b0f] border border-slate-200 dark:border-[#1b1b22] rounded-2xl p-6 text-center space-y-4">
            <div className="w-11 h-11 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800/50 flex items-center justify-center mx-auto">
              <AlertTriangle className="w-5 h-5 text-rose-600 dark:text-rose-400" />
            </div>
            <div className="space-y-1">
              <h1 className="text-base font-bold text-slate-900 dark:text-[#e6e6eb]">
                Algo deu errado ao carregar esta tela
              </h1>
              <p className="text-xs text-slate-600 dark:text-[#9898a6] leading-relaxed">
                Seu progresso salvo permanece seguro. Recarregue a página para continuar seus estudos.
              </p>
            </div>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold text-white bg-slate-900 dark:bg-orange-600 hover:bg-slate-800 dark:hover:bg-orange-500 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Recarregar página
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
