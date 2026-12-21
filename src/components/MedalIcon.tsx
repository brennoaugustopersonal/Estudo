import React from 'react';
import {
  Target,
  CheckCheck,
  BookOpen,
  Shield,
  Navigation,
  Brain,
  Award,
  RotateCw,
  TrendingUp,
  Sparkles,
  Flame,
} from 'lucide-react';

interface MedalIconProps {
  nomeIcone: string;
  className?: string;
  desbloqueada?: boolean;
}

export const MedalIcon: React.FC<MedalIconProps> = ({
  nomeIcone,
  className = 'w-5 h-5',
  desbloqueada = false,
}) => {
  const iconProps = {
    className: `${className} transition-transform duration-200 ${
      desbloqueada
        ? 'text-amber-500 fill-amber-100 dark:text-[#facc15] dark:fill-amber-500/20'
        : 'text-slate-500 dark:text-[#686878]'
    }`,
  };

  switch (nomeIcone) {
    case 'Target':
      return <Target {...iconProps} />;
    case 'CheckCheck':
      return <CheckCheck {...iconProps} />;
    case 'BookOpen':
      return <BookOpen {...iconProps} />;
    case 'Shield':
      return <Shield {...iconProps} />;
    case 'Navigation':
      return <Navigation {...iconProps} />;
    case 'Brain':
      return <Brain {...iconProps} />;
    case 'Award':
      return <Award {...iconProps} />;
    case 'RotateCw':
      return <RotateCw {...iconProps} />;
    case 'TrendingUp':
      return <TrendingUp {...iconProps} />;
    case 'Flame':
      return <Flame {...iconProps} />;
    default:
      return <Sparkles {...iconProps} />;
  }
};
