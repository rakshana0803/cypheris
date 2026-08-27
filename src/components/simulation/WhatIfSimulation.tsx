import React from 'react';
import {
  GitCompare,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Cpu,
  Info
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Legend
} from 'recharts';
import { useRiskData } from '../../context/RiskDataContext';
import { formatCurrencyINR } from '../../utils/quantEngine';

export const WhatIfSimulation: React.FC = () => {
  const {
    scenarios,
    activeScenarioCode,
    setActiveScenarioCode,
    currentSimulationResult,
    baselineEalLakhs,
    baselineVarLakhs,
    enterpriseRiskScore,
    controlCoveragePercent,
    setActiveTab,
    setBudgetLakhs
  } = useRiskData();

  const activePreset = scenarios.find(s => s.code === activeScenarioCode);

  // Comparison Chart Data
  const comparisonData = [
    {
      metric: 'EAL (Expected Loss)',
      Baseline: baselineEalLakhs,
      Simulated: currentSimulationResult.simulatedEalLakhs
    },
    {
      metric: '95% Value at Risk',
      Baseline: baselineVarLakhs,
      Simulated: currentSimulationResult.simulatedVarLakhs
    }
  ];

  return (
    <div className="p-6 space-y-6 max-w-7xl mx-auto">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <GitCompare className="w-5 h-5 text-cyan-400" />
              <span>What-If Scenario Simulation Sandbox</span>
            </h2>
            <span className="text-[10px] px-2 py-0.5 rounded bg-cyan-950 text-cyan-300 font-mono border border-cyan-800">
              Deterministic & Stochastic Modeling
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Simulate the financial and operational cyber risk impact of strategic security decisions before executing them.
          </p>
        </div>

        <div className="px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-[11px] font-mono text-cyan-300 flex items-center gap-2">
          <Info className="w-3.5 h-3.5 text-cyan-400" />
          <span>Modeled / illustrative prototype results</span>
        </div>
      </div>

      {/* Scenario Selector Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {scenarios.map(scen => {
          const isSelected = activeScenarioCode === scen.code;
          const isFavorable = scen.deltaEalLakhs < 0;

          return (
            <button
              key={scen.id}
              onClick={() => setActiveScenarioCode(scen.code)}
              className={`p-4 rounded-xl text-left border transition-all cursor-pointer flex flex-col justify-between ${
                isSelected
                  ? 'bg-cyan-950/40 border-cyan-500 shadow-lg shadow-cyan-950/50'
                  : 'bg-[#111827]/80 border-slate-800 hover:border-slate-700'
              }`}
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold text-cyan-400">
                    {scen.code.replace('_', ' ')}
                  </span>
                  <span
                    className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded ${
                      isFavorable
                        ? 'bg-emerald-950 text-emerald-300 border border-emerald-800'
                        : 'bg-rose-950 text-rose-300 border border-rose-800'
                    }`}
                  >
                    {isFavorable ? `-${Math.abs(scen.deltaEalPercent)}% EAL` : `+${scen.deltaEalPercent}% EAL`}
                  </span>
                </div>

                <h4 className="text-xs font-bold text-white leading-snug">
                  {scen.name.split(':')[1] || scen.name}
                </h4>

                <p className="text-[11px] text-slate-400 line-clamp-2">
                  {scen.hypothesis}
                </p>
              </div>

              <div className="mt-3 pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs font-mono">
                <span className="text-slate-400 text-[10px]">Simulated EAL:</span>
                <span className={`font-bold ${isFavorable ? 'text-emerald-400' : 'text-rose-400'}`}>
                  {formatCurrencyINR(scen.simulatedEalLakhs)}
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Side-by-Side Delta Comparison Board */}
      <div className="bg-[#111827] rounded-xl p-5 border border-slate-800 shadow-card space-y-5">
        
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-3">
          <div>
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-cyan-400" />
              <span>
                Active Scenario: {activePreset ? activePreset.name : 'Custom Simulation Sandbox'}
              </span>
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              {activePreset ? activePreset.description : 'Adjust customized operational variables to evaluate real-time exposure.'}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-400 font-mono">Delta Exposure:</span>
            <span
              className={`text-sm font-mono font-extrabold px-2.5 py-1 rounded ${
                currentSimulationResult.deltaEalLakhs < 0
                  ? 'bg-emerald-950 text-emerald-300 border border-emerald-800'
                  : 'bg-rose-950 text-rose-300 border border-rose-800'
              }`}
            >
              {currentSimulationResult.deltaEalLakhs < 0 ? '-' : '+'}
              {formatCurrencyINR(Math.abs(currentSimulationResult.deltaEalLakhs))} (
              {currentSimulationResult.deltaEalPercent > 0 ? '+' : ''}
              {currentSimulationResult.deltaEalPercent}%)
            </span>
          </div>
        </div>

        {/* 4 Core Comparison Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          
          {/* Expected Annual Loss */}
          <div className="bg-[#0B0F17] p-4 rounded-xl border border-slate-800 space-y-2">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              Expected Annual Loss (EAL)
            </div>
            <div className="flex items-baseline justify-between">
              <div>
                <div className="text-xs text-slate-500 font-mono">Baseline</div>
                <div className="text-base font-mono text-slate-300">
                  {formatCurrencyINR(baselineEalLakhs)}
                </div>
              </div>
              <ArrowRight className="w-4 h-4 text-slate-600" />
              <div className="text-right">
                <div className="text-xs text-cyan-400 font-mono">Simulated</div>
                <div
                  className={`text-xl font-bold font-mono ${
                    currentSimulationResult.deltaEalLakhs < 0 ? 'text-emerald-400' : 'text-rose-400'
                  }`}
                >
                  {formatCurrencyINR(currentSimulationResult.simulatedEalLakhs)}
                </div>
              </div>
            </div>
          </div>

          {/* 95th Percentile VaR */}
          <div className="bg-[#0B0F17] p-4 rounded-xl border border-slate-800 space-y-2">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              95th-Percentile VaR
            </div>
            <div className="flex items-baseline justify-between">
              <div>
                <div className="text-xs text-slate-500 font-mono">Baseline</div>
                <div className="text-base font-mono text-slate-300">
                  {formatCurrencyINR(baselineVarLakhs)}
                </div>
              </div>
              <ArrowRight className="w-4 h-4 text-slate-600" />
              <div className="text-right">
                <div className="text-xs text-cyan-400 font-mono">Simulated</div>
                <div
                  className={`text-xl font-bold font-mono ${
                    currentSimulationResult.deltaEalLakhs < 0 ? 'text-emerald-400' : 'text-purple-400'
                  }`}
                >
                  {formatCurrencyINR(currentSimulationResult.simulatedVarLakhs)}
                </div>
              </div>
            </div>
          </div>

          {/* Enterprise Risk Score */}
          <div className="bg-[#0B0F17] p-4 rounded-xl border border-slate-800 space-y-2">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              Enterprise Risk Score
            </div>
            <div className="flex items-baseline justify-between">
              <div>
                <div className="text-xs text-slate-500 font-mono">Baseline</div>
                <div className="text-base font-mono text-slate-300">
                  {enterpriseRiskScore} / 100
                </div>
              </div>
              <ArrowRight className="w-4 h-4 text-slate-600" />
              <div className="text-right">
                <div className="text-xs text-cyan-400 font-mono">Simulated</div>
                <div
                  className={`text-xl font-bold font-mono ${
                    currentSimulationResult.simulatedRiskScore < enterpriseRiskScore
                      ? 'text-emerald-400'
                      : 'text-rose-400'
                  }`}
                >
                  {currentSimulationResult.simulatedRiskScore} / 100
                </div>
              </div>
            </div>
          </div>

          {/* Control Coverage */}
          <div className="bg-[#0B0F17] p-4 rounded-xl border border-slate-800 space-y-2">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              Control Coverage
            </div>
            <div className="flex items-baseline justify-between">
              <div>
                <div className="text-xs text-slate-500 font-mono">Baseline</div>
                <div className="text-base font-mono text-slate-300">
                  {controlCoveragePercent}%
                </div>
              </div>
              <ArrowRight className="w-4 h-4 text-slate-600" />
              <div className="text-right">
                <div className="text-xs text-cyan-400 font-mono">Simulated</div>
                <div
                  className={`text-xl font-bold font-mono ${
                    currentSimulationResult.simulatedControlCoverage >= controlCoveragePercent
                      ? 'text-emerald-400'
                      : 'text-amber-400'
                  }`}
                >
                  {currentSimulationResult.simulatedControlCoverage}%
                </div>
              </div>
            </div>
          </div>

        </div>

      </div>

      {/* Visual Chart & Strategic Insights Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Comparison Bar Chart */}
        <div className="bg-[#111827]/80 rounded-xl p-5 border border-slate-800/80 shadow-card flex flex-col justify-between">
          <div className="flex items-center justify-between mb-3">
            <div>
              <h3 className="text-sm font-bold text-white">Baseline vs Simulated Financial Loss</h3>
              <p className="text-xs text-slate-400 mt-0.5">Direct comparison in ₹ Lakhs</p>
            </div>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={comparisonData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1E293B" />
                <XAxis dataKey="metric" stroke="#64748B" fontSize={11} />
                <YAxis stroke="#64748B" fontSize={11} tickFormatter={(val) => `₹${val}L`} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0F172A', borderColor: '#334155', borderRadius: '8px', fontSize: '12px' }}
                  formatter={(val: any) => [`₹${val} Lakhs`, '']}
                />
                <Legend wrapperStyle={{ fontSize: '12px' }} />
                <Bar dataKey="Baseline" fill="#64748B" radius={[4, 4, 0, 0]} />
                <Bar
                  dataKey="Simulated"
                  fill={currentSimulationResult.deltaEalLakhs < 0 ? '#10B981' : '#F43F5E'}
                  radius={[4, 4, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Strategic Analysis & Mitigation Blueprint */}
        <div className="bg-[#111827]/80 rounded-xl p-5 border border-slate-800/80 shadow-card flex flex-col justify-between space-y-4">
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-sm font-bold text-white">
              <Cpu className="w-4 h-4 text-cyan-400" />
              <span>Simulation Drivers & Risk Mechanics</span>
            </div>

            {activePreset ? (
              <ul className="space-y-2">
                {activePreset.keyDrivers.map((driver, idx) => (
                  <li
                    key={idx}
                    className="text-xs text-slate-300 flex items-start gap-2 bg-slate-900/60 p-2.5 rounded-lg border border-slate-800"
                  >
                    <span className="text-cyan-400 font-bold">•</span>
                    <span>{driver}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-xs text-slate-400">
                Custom simulation parameters are altering the attack velocity and control degradation equations.
              </p>
            )}
          </div>

          {activePreset && (
            <div className="p-4 rounded-xl bg-gradient-to-r from-cyan-950/60 to-slate-900 border border-cyan-800/40 space-y-2">
              <div className="text-xs font-bold text-cyan-300 uppercase tracking-wider flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-cyan-400" />
                <span>Executive Mitigation Action</span>
              </div>
              <p className="text-xs text-slate-200 leading-relaxed">
                {activePreset.recommendedMitigation}
              </p>
              <button
                onClick={() => {
                  setBudgetLakhs(50);
                  setActiveTab('optimizer');
                }}
                className="mt-2 flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-semibold shadow-sm transition-all cursor-pointer"
              >
                <span>Simulate in Investment Optimizer</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>

      </div>

    </div>
  );
};
