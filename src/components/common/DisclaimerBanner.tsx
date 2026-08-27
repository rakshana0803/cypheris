import React, { useState } from 'react';
import { Info, Sparkles, X } from 'lucide-react';

export const DisclaimerBanner: React.FC = () => {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  return (
    <div className="bg-gradient-to-r from-cyan-950/80 via-slate-900/90 to-blue-950/80 border-b border-cyan-800/40 px-4 py-2 text-xs text-slate-300 flex items-center justify-between shadow-inner">
      <div className="flex items-center gap-2.5 flex-wrap">
        <span className="flex items-center gap-1 px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 font-semibold font-mono text-[11px]">
          <Sparkles className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
          SIH 2024–2026 PROTOTYPE
        </span>
        <div className="flex items-center gap-1.5 text-slate-300">
          <Info className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
          <span>
            <strong className="text-white">Illustrative Modeling Engine:</strong> All financial values (EAL, VaR, ROSI) and risk scores are computed using an internal FAIR-aligned synthetic telemetry engine for demonstration.
          </span>
        </div>
      </div>
      <button
        onClick={() => setDismissed(true)}
        className="text-slate-400 hover:text-slate-200 transition-colors p-1 rounded hover:bg-slate-800/60"
        title="Dismiss banner"
      >
        <X className="w-3.5 h-3.5" />
      </button>
    </div>
  );
};
