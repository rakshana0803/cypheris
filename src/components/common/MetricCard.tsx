import React from 'react';
import type { LucideIcon } from 'lucide-react';

interface MetricCardProps {
  title: string;
  value: string | number;
  secondaryValue?: string;
  trend?: {
    value: string;
    isPositiveGood?: boolean;
    isIncrease?: boolean;
  };
  subtitle?: string;
  icon: LucideIcon;
  accentColor?: 'cyan' | 'emerald' | 'amber' | 'rose' | 'purple' | 'indigo';
  onClick?: () => void;
  badge?: string;
  helpTooltip?: string;
}

export const MetricCard: React.FC<MetricCardProps> = ({
  title,
  value,
  secondaryValue,
  trend,
  subtitle,
  icon: Icon,
  accentColor = 'cyan',
  onClick,
  badge,
  helpTooltip
}) => {
  const colorMap = {
    cyan: {
      border: 'hover:border-cyan-500/40',
      iconBg: 'bg-cyan-950/60 text-cyan-400 border-cyan-800/40',
      highlight: 'text-cyan-400',
    },
    emerald: {
      border: 'hover:border-emerald-500/40',
      iconBg: 'bg-emerald-950/60 text-emerald-400 border-emerald-800/40',
      highlight: 'text-emerald-400',
    },
    amber: {
      border: 'hover:border-amber-500/40',
      iconBg: 'bg-amber-950/60 text-amber-400 border-amber-800/40',
      highlight: 'text-amber-400',
    },
    rose: {
      border: 'hover:border-rose-500/40',
      iconBg: 'bg-rose-950/60 text-rose-400 border-rose-800/40',
      highlight: 'text-rose-400',
    },
    purple: {
      border: 'hover:border-purple-500/40',
      iconBg: 'bg-purple-950/60 text-purple-400 border-purple-800/40',
      highlight: 'text-purple-400',
    },
    indigo: {
      border: 'hover:border-indigo-500/40',
      iconBg: 'bg-indigo-950/60 text-indigo-400 border-indigo-800/40',
      highlight: 'text-indigo-400',
    },
  };

  const scheme = colorMap[accentColor];

  return (
    <div
      onClick={onClick}
      className={`group relative bg-[#111827]/80 backdrop-blur-md rounded-xl p-5 border border-slate-800/80 transition-all duration-200 ${scheme.border} ${
        onClick ? 'cursor-pointer' : ''
      }`}
    >
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              {title}
            </span>
            {badge && (
              <span className="text-[10px] px-1.5 py-0.5 rounded bg-slate-800 text-slate-300 font-mono border border-slate-700">
                {badge}
              </span>
            )}
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-2xl lg:text-3xl font-extrabold tracking-tight text-white font-mono">
              {value}
            </span>
            {secondaryValue && (
              <span className="text-xs text-slate-400 font-mono">
                {secondaryValue}
              </span>
            )}
          </div>
        </div>

        <div className={`p-2.5 rounded-lg border ${scheme.iconBg} transition-transform group-hover:scale-105`}>
          <Icon className="w-5 h-5" />
        </div>
      </div>

      {(trend || subtitle) && (
        <div className="mt-3.5 pt-3 border-t border-slate-800/60 flex items-center justify-between text-xs">
          {trend ? (
            <div className="flex items-center gap-1.5">
              <span
                className={`font-semibold font-mono ${
                  (trend.isIncrease && trend.isPositiveGood) || (!trend.isIncrease && !trend.isPositiveGood)
                    ? 'text-emerald-400'
                    : 'text-rose-400'
                }`}
              >
                {trend.value}
              </span>
              <span className="text-slate-400">{subtitle || 'vs last cycle'}</span>
            </div>
          ) : (
            <span className="text-slate-400">{subtitle}</span>
          )}

          {helpTooltip && (
            <span className="text-[11px] text-slate-500 font-mono italic">
              {helpTooltip}
            </span>
          )}
        </div>
      )}
    </div>
  );
};
