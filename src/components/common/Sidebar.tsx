import React from 'react';
import {
  LayoutDashboard,
  ShieldAlert,
  Sparkles,
  TrendingUp,
  GitCompare,
  FileCheck2,
  Database,
  RotateCcw,
  Shield,
  Activity
} from 'lucide-react';
import { useRiskData } from '../../context/RiskDataContext';
import type { NavigationTab } from '../../types';
import { formatCurrencyINR } from '../../utils/quantEngine';

interface NavItem {
  id: NavigationTab;
  label: string;
  badge?: string;
  icon: React.ComponentType<{ className?: string }>;
}

const NAV_ITEMS: NavItem[] = [
  { id: 'dashboard', label: 'Executive Dashboard', icon: LayoutDashboard },
  { id: 'risk-register', label: 'Technical Risk Register', badge: '5 Open', icon: ShieldAlert },
  { id: 'ai-copilot', label: 'AI Decision Support', badge: 'Copilot', icon: Sparkles },
  { id: 'optimizer', label: 'Investment Optimization', badge: 'Knapsack', icon: TrendingUp },
  { id: 'simulation', label: 'What-If Simulation', badge: '4 Models', icon: GitCompare },
  { id: 'compliance', label: 'Compliance & Evidence', badge: 'RBI / SEBI', icon: FileCheck2 },
  { id: 'settings', label: 'Simulated Integrations', badge: '7 Feeds', icon: Database },
];

export const Sidebar: React.FC = () => {
  const {
    activeTab,
    setActiveTab,
    baselineEalLakhs,
    enterpriseRiskScore,
    resetAllData
  } = useRiskData();

  return (
    <aside className="w-64 bg-[#0B0F17] border-r border-slate-800/80 flex flex-col h-screen shrink-0 z-30 select-none">
      
      {/* Brand Header */}
      <div className="p-5 border-b border-slate-800/80 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 p-0.5 shadow-md shadow-cyan-950 flex items-center justify-center">
            <div className="w-full h-full bg-[#0B0F17] rounded-[10px] flex items-center justify-center">
              <Shield className="w-5 h-5 text-cyan-400" />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-extrabold text-base tracking-tight text-white font-mono">
                Cypheris
              </span>
              <span className="text-[9px] px-1.5 py-0.5 rounded bg-cyan-950 text-cyan-400 border border-cyan-800/50 font-mono font-bold">
                CRQ
              </span>
            </div>
            <div className="text-[10px] text-slate-400 font-medium">
              Continuous Cyber Risk Engine
            </div>
          </div>
        </div>
      </div>

      {/* Navigation List */}
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        <div className="px-3 pb-2 text-[10px] font-bold uppercase tracking-wider text-slate-500">
          Core Workflows
        </div>

        {NAV_ITEMS.map(item => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;

          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-xs font-medium transition-all group ${
                isActive
                  ? 'bg-cyan-950/70 text-cyan-300 border border-cyan-700/50 shadow-sm shadow-cyan-950/40'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/60'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <Icon
                  className={`w-4 h-4 transition-colors ${
                    isActive ? 'text-cyan-400' : 'text-slate-400 group-hover:text-slate-200'
                  }`}
                />
                <span className="truncate">{item.label}</span>
              </div>

              {item.badge && (
                <span
                  className={`text-[10px] font-mono px-1.5 py-0.2 rounded ${
                    isActive
                      ? 'bg-cyan-900/80 text-cyan-200 border border-cyan-600/40'
                      : 'bg-slate-800 text-slate-400'
                  }`}
                >
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Live System Posture Widget */}
      <div className="p-3 mx-3 mb-3 bg-[#111827]/90 rounded-xl border border-slate-800 space-y-2.5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-300">
            <Activity className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
            <span>Continuous Telemetry</span>
          </div>
          <span className="text-[10px] text-emerald-400 font-mono">Live</span>
        </div>

        <div className="grid grid-cols-2 gap-2 pt-1 border-t border-slate-800/80 text-xs">
          <div>
            <div className="text-[10px] text-slate-400">Total EAL</div>
            <div className="font-mono font-bold text-rose-400">
              {formatCurrencyINR(baselineEalLakhs)}
            </div>
          </div>
          <div>
            <div className="text-[10px] text-slate-400">Risk Score</div>
            <div className="font-mono font-bold text-amber-400">
              {enterpriseRiskScore} / 100
            </div>
          </div>
        </div>
      </div>

      {/* Reset Demo State Button */}
      <div className="p-3 border-t border-slate-800/80 flex items-center justify-between text-xs">
        <button
          onClick={resetAllData}
          className="w-full flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-slate-200 border border-slate-800 transition-all font-mono text-[11px]"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset Demo Data</span>
        </button>
      </div>

    </aside>
  );
};
