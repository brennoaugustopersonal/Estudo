import React from 'react';
import {
  LayoutDashboard,
  ClipboardList,
  BookOpen,
  CheckCircle2,
  Timer,
} from 'lucide-react';
import { useApp } from '../context/AppContext';

const MOBILE_TABS = [
  { id: 'dashboard', rotulo: 'Painel', icon: LayoutDashboard },
  { id: 'edital', rotulo: 'Editais', icon: ClipboardList },
  { id: 'teoria', rotulo: 'Teoria', icon: BookOpen },
  { id: 'questoes', rotulo: 'Questões', icon: CheckCircle2 },
  { id: 'simulado', rotulo: 'Simulados', icon: Timer },
] as const;

export const MobileBottomNav: React.FC = () => {
  const { abaAtiva, setAbaAtiva } = useApp();

  return (
    <nav
      aria-label="Navegação rápida mobile"
      className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-white/95 dark:bg-[#08080c]/95 backdrop-blur-md border-t border-slate-200 dark:border-[#1b1b22] pb-[env(safe-area-inset-bottom)]"
    >
      <div className="grid grid-cols-5 max-w-lg mx-auto px-1">
        {MOBILE_TABS.map((item) => {
          const ativo = abaAtiva === item.id;
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setAbaAtiva(item.id)}
              aria-current={ativo ? 'page' : undefined}
              className={`relative flex flex-col items-center justify-center gap-0.5 min-w-0 min-h-[54px] px-0.5 text-[11px] focus-visible:-outline-offset-4 font-semibold transition-colors btn-tactile cursor-pointer ${
                ativo
                  ? 'text-orange-800 dark:text-[#fb923c]'
                  : 'text-slate-600 dark:text-[#a1a1af] hover:text-slate-900 dark:hover:text-[#e6e6eb]'
              }`}
            >
              {ativo && (
                <span
                  aria-hidden="true"
                  className="absolute top-0 left-1/2 -translate-x-1/2 w-8 h-0.5 rounded-full bg-orange-600 dark:bg-[#f97316]"
                />
              )}
              <Icon className={`w-4.5 h-4.5 transition-transform ${ativo ? 'scale-105' : ''}`} />
              <span className="truncate max-w-full">{item.rotulo}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
