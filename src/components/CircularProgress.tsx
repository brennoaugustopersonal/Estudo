import React from 'react';

interface CircularProgressProps {
  percentage: number;
  size?: number;
  strokeWidth?: number;
  colorScheme?: 'emerald' | 'indigo' | 'amber' | 'blue' | 'purple';
  strokeColor?: string; // Optional direct color override
  trackColor?: string;
  valueLabel?: string | React.ReactNode;
  subLabel?: string;
  icon?: React.ReactNode;
  mostrarPorcentagemPadrao?: boolean;
  className?: string;
}

const COLOR_MAP = {
  emerald: {
    stroke: '#10b981', // emerald-500
    track: '#e2e8f0',  // slate-200
    text: 'text-emerald-700',
    bg: 'bg-emerald-50',
  },
  indigo: {
    stroke: '#6366f1', // indigo-500
    track: '#e2e8f0',
    text: 'text-indigo-700',
    bg: 'bg-indigo-50',
  },
  amber: {
    stroke: '#f59e0b', // amber-500
    track: '#e2e8f0',
    text: 'text-amber-700',
    bg: 'bg-amber-50',
  },
  blue: {
    stroke: '#3b82f6', // blue-500
    track: '#e2e8f0',
    text: 'text-blue-700',
    bg: 'bg-blue-50',
  },
  purple: {
    stroke: '#a855f7', // purple-500
    track: '#e2e8f0',
    text: 'text-purple-700',
    bg: 'bg-purple-50',
  },
};

export const CircularProgress: React.FC<CircularProgressProps> = ({
  percentage,
  size = 100,
  strokeWidth = 8,
  colorScheme = 'emerald',
  strokeColor,
  trackColor,
  valueLabel,
  subLabel,
  icon,
  mostrarPorcentagemPadrao = false,
  className = '',
}) => {
  const safePercentage = Math.max(0, Math.min(100, isNaN(percentage) ? 0 : percentage));
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (safePercentage / 100) * circumference;

  const scheme = COLOR_MAP[colorScheme] || COLOR_MAP.emerald;
  const effectiveStroke = strokeColor || scheme.stroke;
  const effectiveTrack = trackColor || scheme.track;

  return (
    <div
      className={`relative inline-flex flex-col items-center justify-center ${className}`}
      style={{ width: size, height: size }}
      role="progressbar"
      aria-valuenow={safePercentage}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label={subLabel || `${safePercentage}%`}
    >
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        className="transform -rotate-90"
      >
        {/* Track circle */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="transparent"
          stroke={effectiveTrack}
          strokeWidth={strokeWidth}
          className="transition-colors duration-300"
        />
        {/* Progress circle */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="transparent"
          stroke={effectiveStroke}
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          className="transition-all duration-700 ease-out"
        />
      </svg>

      {/* Conteúdo Central */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-1 pointer-events-none">
        {icon && <div className="mb-0.5">{icon}</div>}
        {mostrarPorcentagemPadrao ? (
          <span className="text-base font-extrabold text-slate-900 tabular-nums leading-none">
            {Math.round(safePercentage)}%
          </span>
        ) : (
          valueLabel && (
            <div className="font-extrabold text-slate-900 tabular-nums leading-tight">
              {valueLabel}
            </div>
          )
        )}
        {subLabel && (
          <span className="text-[10px] font-semibold text-slate-500 uppercase tracking-tight leading-none mt-0.5 truncate max-w-[85%]">
            {subLabel}
          </span>
        )}
      </div>
    </div>
  );
};
