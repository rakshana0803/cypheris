import React from 'react';
import {
  TrendingUp,
  Sparkles,
  Sliders,
  ShieldCheck,
  Check
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Cell
} from 'recharts';
import { useRiskData } from '../../context/RiskDataContext';
import { formatCurrencyINR } from '../../utils/quantEngine';

const BUDGET_PRESETS = [25, 40, 50, 75, 100];

export const InvestmentOptimizer: React.FC = () => {
  const {
    budgetLakhs,
    setBudgetLakhs,
    initiatives,
    selectedInitiativeIds,
    toggleInitiative,
    applyOptimizedPortfolio,
    clearSelectedInitiatives,
    optimizerMetrics,
    baselineEalLakhs,
    baselineVarLakhs
  } = useRiskData();

  // Frontier chart data calculation
  const frontierChartData = initiatives.map(init => ({
    name: init.shortCode,
    cost: init.costLakhs,
    riskReduction: init.riskReductionLakhs,
    rosi: init.rosiPercent,
    isSelected: selectedInitiativeIds.includes(init.id),
    fullName: init.name
  })).sort((a, b) => a.cost - b.cost);

  // Comparison Bar Data (Baseline vs Selected Portfolio)
  const comparisonBarData = [
    {
      metric: 'Expected Annual Loss',
      Baseline: baselineEalLakhs,
      Optimized: optimizerMetrics.residualEalLakhs
    },
    {
      metric: '95th Percentile VaR',
      Baseline: baselineVarLakhs,
      Optimized: optimizerMetrics.residualVarLakhs
    }
  ];

  return (
    <div className="p-6 space-y-6 max-w-7xl mx-auto">
      
      {/* Header Info */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-cyan-400" />
              <span>Cybersecurity Investment Optimization Engine</span>
            </h2>
            <span className="text-[10px] px-2 py-0.5 rounded bg-cyan-950 text-cyan-300 font-mono border border-cyan-800">
              0/1 Knapsack Solver
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Algorithmically identifies the highest risk-reducing security initiatives under your specified capital constraint.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={applyOptimizedPortfolio}
            className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-bold shadow-md shadow-cyan-950 transition-all cursor-pointer"
          >
            <Sparkles className="w-4 h-4 text-cyan-200" />
            <span>Apply AI-Recommended Portfolio</span>
          </button>

          <button
            onClick={clearSelectedInitiatives}
            className="px-3 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-mono border border-slate-700 transition-colors cursor-pointer"
          >
            Clear
          </button>
        </div>
      </div>

      {/* Interactive Budget Controller & Live Output KPI Bar */}
      <div className="bg-[#111827] rounded-xl p-5 border border-slate-800 shadow-card space-y-5">
        
        {/* Slider Row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-center">
          <div className="lg:col-span-2 space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-300 flex items-center gap-2">
                <Sliders className="w-4 h-4 text-cyan-400" />
                <span>Adjust Available Security Budget:</span>
              </label>
              <div className="flex items-center gap-2">
                <span className="text-xl font-extrabold font-mono text-cyan-400">
                  ₹{budgetLakhs.toFixed(1)} Lakhs
                </span>
                <span className="text-xs text-slate-400 font-mono">
                  ({(budgetLakhs / 100).toFixed(2)} Cr)
                </span>
              </div>
            </div>

            {/* Slider */}
            <input
              type="range"
              min="15"
              max="120"
              step="5"
              value={budgetLakhs}
              onChange={e => setBudgetLakhs(parseFloat(e.target.value))}
              className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-400"
            />

            {/* Quick Budget Pills */}
            <div className="flex items-center gap-2 pt-1">
              <span className="text-[11px] text-slate-500 font-mono">Presets:</span>
              {BUDGET_PRESETS.map(preset => (
                <button
                  key={preset}
                  onClick={() => setBudgetLakhs(preset)}
                  className={`px-2.5 py-0.5 rounded text-xs font-mono transition-colors ${
                    budgetLakhs === preset
                      ? 'bg-cyan-500 text-slate-950 font-bold'
                      : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                  }`}
                >
                  ₹{preset}L
                </button>
              ))}
            </div>
          </div>

          {/* Budget Utilization Gauge */}
          <div className="bg-[#0F172A] p-4 rounded-xl border border-slate-800 space-y-2">
            <div className="flex justify-between text-xs">
              <span className="text-slate-400">Budget Allocated:</span>
              <span className="font-mono font-bold text-white">
                ₹{optimizerMetrics.totalCostLakhs}L / ₹{budgetLakhs}L
              </span>
            </div>
            <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden">
              <div
                className={`h-2 rounded-full transition-all duration-300 ${
                  optimizerMetrics.totalCostLakhs > budgetLakhs
                    ? 'bg-rose-500'
                    : 'bg-gradient-to-r from-cyan-500 to-emerald-500'
                }`}
                style={{
                  width: `${Math.min(100, (optimizerMetrics.totalCostLakhs / budgetLakhs) * 100)}%`
                }}
              />
            </div>
            <div className="flex justify-between text-[11px] text-slate-400 font-mono">
              <span>Remaining: ₹{optimizerMetrics.remainingBudgetLakhs}L</span>
              <span className="text-cyan-400">
                {((optimizerMetrics.totalCostLakhs / budgetLakhs) * 100).toFixed(0)}% Used
              </span>
            </div>
          </div>
        </div>

        {/* Live Output KPI Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 pt-3 border-t border-slate-800/80">
          
          <div className="bg-[#0B0F17] p-3 rounded-lg border border-slate-800">
            <div className="text-[10px] uppercase tracking-wider text-slate-400 font-semibold">
              Total Investment
            </div>
            <div className="text-lg font-bold font-mono text-cyan-400 mt-0.5">
              {formatCurrencyINR(optimizerMetrics.totalCostLakhs)}
            </div>
            <div className="text-[10px] text-slate-500 mt-0.5">
              {selectedInitiativeIds.length} Initiatives Selected
            </div>
          </div>

          <div className="bg-[#0B0F17] p-3 rounded-lg border border-slate-800">
            <div className="text-[10px] uppercase tracking-wider text-slate-400 font-semibold">
              Risk Reduction (Saved)
            </div>
            <div className="text-lg font-bold font-mono text-emerald-400 mt-0.5">
              {formatCurrencyINR(optimizerMetrics.totalRiskReductionLakhs)}
            </div>
            <div className="text-[10px] text-slate-500 mt-0.5">
              Annual Expected Savings
            </div>
          </div>

          <div className="bg-[#0B0F17] p-3 rounded-lg border border-slate-800">
            <div className="text-[10px] uppercase tracking-wider text-slate-400 font-semibold">
              Residual EAL
            </div>
            <div className="text-lg font-bold font-mono text-white mt-0.5">
              {formatCurrencyINR(optimizerMetrics.residualEalLakhs)}
            </div>
            <div className="text-[10px] text-emerald-400 mt-0.5">
              -{((optimizerMetrics.totalRiskReductionLakhs / baselineEalLakhs) * 100).toFixed(0)}% from Baseline
            </div>
          </div>

          <div className="bg-[#0B0F17] p-3 rounded-lg border border-slate-800">
            <div className="text-[10px] uppercase tracking-wider text-slate-400 font-semibold">
              Portfolio ROSI (%)
            </div>
            <div className="text-lg font-bold font-mono text-purple-400 mt-0.5">
              +{optimizerMetrics.portfolioRosi}%
            </div>
            <div className="text-[10px] text-slate-500 mt-0.5">
              Return on Security Invest
            </div>
          </div>

          <div className="bg-[#0B0F17] p-3 rounded-lg border border-slate-800 col-span-2 sm:col-span-1">
            <div className="text-[10px] uppercase tracking-wider text-slate-400 font-semibold">
              Residual 95% VaR
            </div>
            <div className="text-lg font-bold font-mono text-cyan-300 mt-0.5">
              {formatCurrencyINR(optimizerMetrics.residualVarLakhs)}
            </div>
            <div className="text-[10px] text-slate-500 mt-0.5">
              Catastrophe Cap
            </div>
          </div>

        </div>

      </div>

      {/* Visualizations Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Cost vs Risk Reduction Frontier */}
        <div className="lg:col-span-2 bg-[#111827]/80 rounded-xl p-5 border border-slate-800/80 shadow-card flex flex-col justify-between">
          <div className="flex items-center justify-between mb-3">
            <div>
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <span>Security Initiative Efficient Frontier</span>
                <span className="text-[10px] px-1.5 py-0.5 rounded bg-purple-950 text-purple-300 font-mono">
                  ROSI Efficiency
                </span>
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">
                Cost (₹L) vs Modeled Risk Reduction (₹L) per security control
              </p>
            </div>
          </div>

          <div className="h-60 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={frontierChartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1E293B" />
                <XAxis dataKey="name" stroke="#64748B" fontSize={11} />
                <YAxis stroke="#64748B" fontSize={11} tickFormatter={(val) => `₹${val}L`} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0F172A', borderColor: '#334155', borderRadius: '8px', fontSize: '12px' }}
                  formatter={(val: any, name: any) => [`₹${val} Lakhs`, name === 'cost' ? 'Capital Cost' : 'Risk Reduced']}
                />
                <Bar dataKey="cost" name="Cost" fill="#64748B" radius={[4, 4, 0, 0]} />
                <Bar dataKey="riskReduction" name="Risk Reduction" radius={[4, 4, 0, 0]}>
                  {frontierChartData.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={entry.isSelected ? '#06B6D4' : '#1E293B'}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="mt-3 pt-3 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-sm bg-slate-500" />
                <span>Initiative Cost</span>
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-sm bg-cyan-400" />
                <span>Selected Risk Reduction</span>
              </span>
            </div>
            <span className="font-mono text-cyan-400">
              Optimal Choice: High reduction + Low cost
            </span>
          </div>
        </div>

        {/* Baseline vs Residual Comparison */}
        <div className="bg-[#111827]/80 rounded-xl p-5 border border-slate-800/80 shadow-card flex flex-col justify-between">
          <div>
            <h3 className="text-sm font-bold text-white">Risk Exposure Reduction</h3>
            <p className="text-xs text-slate-400 mt-0.5">Baseline vs Residual Post-Investment</p>
          </div>

          <div className="h-56 w-full mt-2">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={comparisonBarData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1E293B" />
                <XAxis dataKey="metric" stroke="#64748B" fontSize={10} />
                <YAxis stroke="#64748B" fontSize={10} tickFormatter={(val) => `₹${val}L`} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0F172A', borderColor: '#334155', borderRadius: '8px', fontSize: '12px' }}
                  formatter={(val: any) => [`₹${val} Lakhs`, '']}
                />
                <Bar dataKey="Baseline" name="Baseline" fill="#F43F5E" radius={[4, 4, 0, 0]} />
                <Bar dataKey="Optimized" name="Residual" fill="#10B981" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="pt-2 border-t border-slate-800 text-xs text-center font-mono text-emerald-400">
            Net Risk Reduction: {formatCurrencyINR(optimizerMetrics.totalRiskReductionLakhs)}
          </div>
        </div>

      </div>

      {/* Available Security Initiatives Selection Grid */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-cyan-400" />
            <span>Available Security Control Initiatives</span>
          </h3>
          <span className="text-xs text-slate-400 font-mono">
            Check or uncheck initiatives to customize your security portfolio
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {initiatives.map(init => {
            const isSelected = selectedInitiativeIds.includes(init.id);
            const isAlgorithmChoice = optimizerMetrics.optimalSelectedIds.includes(init.id);

            return (
              <div
                key={init.id}
                onClick={() => toggleInitiative(init.id)}
                className={`p-4 rounded-xl border transition-all cursor-pointer relative flex flex-col justify-between ${
                  isSelected
                    ? 'bg-cyan-950/40 border-cyan-500/70 shadow-lg shadow-cyan-950/50'
                    : 'bg-[#111827]/70 border-slate-800 hover:border-slate-700'
                }`}
              >
                {/* AI Optimal Tag */}
                {isAlgorithmChoice && (
                  <div className="absolute -top-2.5 right-3 px-2 py-0.5 rounded-full bg-cyan-500 text-slate-950 text-[10px] font-bold font-mono flex items-center gap-1 shadow-sm">
                    <Sparkles className="w-3 h-3" />
                    <span>AI Optimal Pick</span>
                  </div>
                )}

                <div className="space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <div
                        className={`w-5 h-5 rounded flex items-center justify-center border transition-colors ${
                          isSelected
                            ? 'bg-cyan-500 border-cyan-400 text-slate-950'
                            : 'border-slate-600 bg-slate-800'
                        }`}
                      >
                        {isSelected && <Check className="w-3.5 h-3.5 font-bold stroke-[3]" />}
                      </div>
                      <span className="font-mono text-xs font-bold text-cyan-300">
                        {init.shortCode}
                      </span>
                    </div>

                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700">
                      {init.category}
                    </span>
                  </div>

                  <h4 className="text-xs font-bold text-white leading-snug">
                    {init.name}
                  </h4>

                  <p className="text-[11px] text-slate-400 line-clamp-2">
                    {init.description}
                  </p>
                </div>

                <div className="pt-3 mt-3 border-t border-slate-800/80 space-y-2 text-xs">
                  <div className="flex justify-between items-center">
                    <span className="text-slate-400 text-[11px]">Initiative Cost:</span>
                    <span className="font-mono font-bold text-white">
                      ₹{init.costLakhs.toFixed(1)} L
                    </span>
                  </div>

                  <div className="flex justify-between items-center">
                    <span className="text-slate-400 text-[11px]">Risk Reduction:</span>
                    <span className="font-mono font-bold text-emerald-400">
                      -{formatCurrencyINR(init.riskReductionLakhs)}
                    </span>
                  </div>

                  <div className="flex justify-between items-center">
                    <span className="text-slate-400 text-[11px]">ROSI:</span>
                    <span className="font-mono font-bold text-purple-400">
                      +{init.rosiPercent}%
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-1 pt-1">
                    {init.frameworkAlignment.slice(0, 2).map((fw, idx) => (
                      <span
                        key={idx}
                        className="text-[9px] px-1.5 py-0.2 rounded bg-slate-900 text-slate-400 border border-slate-800 font-mono"
                      >
                        {fw}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
};
