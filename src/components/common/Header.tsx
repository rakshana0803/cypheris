import React from 'react';
import { Sparkles } from 'lucide-react';
import { useRiskData } from '../../context/RiskDataContext';

interface HeaderProps {
  title: string;
  subtitle?: string;
}

export const Header: React.FC<HeaderProps> = ({ title, subtitle }) => {
  const { setActiveTab } = useRiskData();

  return (
    <header className="h-16 border-b border-slate-800/80 bg-[#0F172A]/70 backdrop-blur-md px-6 flex items-center justify-between z-20 shrink-0">
      
      {/* Title & Breadcrumb */}
      <div>
        <div className="flex items-center gap-2">
          <span className="text-xs font-mono text-cyan-400 font-semibold tracking-wider uppercase">
            Platform
          </span>
          <span className="text-xs text-slate-500">/</span>
          <h1 className="text-base font-bold text-white tracking-tight">
            {title}
          </h1>
        </div>
        {subtitle && (
          <p className="text-xs text-slate-400 font-normal mt-0.5">
            {subtitle}
          </p>
        )}
      </div>

      {/* Action Toolbar */}
      <div className="flex items-center gap-3">
        
        {/* Continuous Sync Indicator */}
        <div className="hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-emerald-950/40 border border-emerald-800/40 text-xs">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
          <span className="text-emerald-300 font-mono font-medium">Continuous Telemetry Active</span>
        </div>

        {/* Currency Pill */}
        <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-xs text-slate-300 font-mono">
          <span className="text-cyan-400 font-bold">₹</span>
          <span>INR (Lakhs / Cr)</span>
        </div>

        {/* Quick Ask AI Trigger */}
        <button
          onClick={() => setActiveTab('ai-copilot')}
          className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white text-xs font-semibold shadow-md shadow-cyan-950/50 transition-all cursor-pointer"
        >
          <Sparkles className="w-3.5 h-3.5 text-cyan-200" />
          <span>Ask Copilot</span>
        </button>

      </div>

    </header>
  );
};
