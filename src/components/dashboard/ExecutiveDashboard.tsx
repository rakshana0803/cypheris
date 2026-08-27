import React from 'react';
import {
  ShieldAlert,
  TrendingUp,
  DollarSign,
  Activity,
  ArrowUpRight,
  Sparkles,
  ChevronRight,
  ShieldCheck,
  Zap
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid
} from 'recharts';
import { useRiskData } from '../../context/RiskDataContext';
import { MetricCard } from '../common/MetricCard';
import { StatusBadge } from '../common/StatusBadge';
import { formatCurrencyINR } from '../../utils/quantEngine';

// Chart Data (6-Month Historical & Projected Exposure Trend)
const RISK_TREND_DATA = [
  { month: 'Oct 2025', baselineEal: 290, residualEal: 280, controlCoverage: 68 },
  { month: 'Nov 2025', baselineEal: 275, residualEal: 260, controlCoverage: 70 },
  { month: 'Dec 2025', baselineEal: 260, residualEal: 245, controlCoverage: 72 },
  { month: 'Jan 2026', baselineEal: 250, residualEal: 230, controlCoverage: 74 },
  { month: 'Feb 2026', baselineEal: 240.5, residualEal: 215, controlCoverage: 76 },
  { month: 'Mar (Proj)', baselineEal: 240.5, residualEal: 98.5, controlCoverage: 92 },
];

// Exposure by Business Unit Data
const BU_EXPOSURE_DATA = [
  { name: 'Payment Gateway', exposureLakhs: 94.5, fill: '#06B6D4', percentage: 39.3 },
  { name: 'Core Banking', exposureLakhs: 58.2, fill: '#3B82F6', percentage: 24.2 },
  { name: 'Corporate & HR', exposureLakhs: 36.8, fill: '#8B5CF6', percentage: 15.3 },
  { name: 'Wealth & Trading', exposureLakhs: 28.0, fill: '#EC4899', percentage: 11.6 },
  { name: 'Digital Channels', exposureLakhs: 23.0, fill: '#10B981', percentage: 9.6 },
];

export const ExecutiveDashboard: React.FC = () => {
  const {
    baselineEalLakhs,
    baselineVarLakhs,
    enterpriseRiskScore,
    controlCoveragePercent,
    criticalAssetCount,
    risks,
    setSelectedRisk,
    setActiveTab,
    setBudgetLakhs
  } = useRiskData();

  const handleRowClick = (risk: typeof risks[0]) => {
    setSelectedRisk(risk);
  };

  const handleSimulatePlan = () => {
    setBudgetLakhs(50);
    setActiveTab('optimizer');
  };

  return (
    <div className="p-6 space-y-6 max-w-7xl mx-auto">
      
      {/* Top Banner Notice */}
      <div className="bg-[#111827] border border-cyan-800/40 rounded-xl p-4 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-lg bg-cyan-950/70 border border-cyan-800/50 text-cyan-400">
            <Zap className="w-5 h-5 text-cyan-400" />
          </div>
          <div>
            <h2 className="text-sm font-bold text-white flex items-center gap-2">
              Continuous Cyber Risk Posture & Monetary Exposure
              <span className="text-[10px] px-2 py-0.5 rounded bg-cyan-950 text-cyan-300 font-mono border border-cyan-800">
                FAIR-Aligned
              </span>
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              Correlating real-time threat telemetry with Tier-1 asset criticality to calculate Expected Annual Loss.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 self-end md:self-auto">
          <button
            onClick={() => setActiveTab('risk-register')}
            className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold border border-slate-700 transition-colors cursor-pointer"
          >
            Technical View
          </button>
          <button
            onClick={handleSimulatePlan}
            className="px-3 py-1.5 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-semibold shadow-md shadow-cyan-950 transition-colors cursor-pointer flex items-center gap-1"
          >
            <span>Optimize Budget (₹50L)</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Top 5 KPI Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <MetricCard
          title="Enterprise Risk Score"
          value={`${enterpriseRiskScore} / 100`}
          subtitle="Elevated Exposure Status"
          icon={Activity}
          accentColor="amber"
          badge="High Risk"
          helpTooltip="Composite score based on asset criticality & vulnerability"
        />

        <MetricCard
          title="Expected Annual Loss (EAL)"
          value={formatCurrencyINR(baselineEalLakhs)}
          secondaryValue="per annum"
          trend={{ value: "-12.4%", isPositiveGood: true, isIncrease: false }}
          subtitle="vs Q3 2025"
          icon={DollarSign}
          accentColor="rose"
          badge="EAL Metric"
        />

        <MetricCard
          title="95th-Percentile VaR"
          value={formatCurrencyINR(baselineVarLakhs)}
          subtitle="Catastrophe Loss Ceiling"
          icon={ShieldAlert}
          accentColor="purple"
          badge="VaR 95%"
          helpTooltip="Worst 5% cyber loss scenario"
        />

        <MetricCard
          title="Risk Velocity"
          value="+8.4%"
          trend={{ value: "+8.4%", isPositiveGood: false, isIncrease: true }}
          subtitle="this month"
          icon={TrendingUp}
          accentColor="rose"
          badge="Accelerating"
        />

        <MetricCard
          title="Control Coverage"
          value={`${controlCoveragePercent}%`}
          subtitle={`${criticalAssetCount} Critical Assets Monitored`}
          icon={ShieldCheck}
          accentColor="emerald"
          badge="14 Gaps"
        />
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Risk Trend Over Time Chart */}
        <div className="lg:col-span-2 bg-[#111827]/80 rounded-xl p-5 border border-slate-800/80 shadow-card flex flex-col justify-between">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <span>Loss Exposure Trend & Projected Remediation</span>
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">
                Expected Annual Loss (₹ Lakhs) vs Projected drop with optimized security controls
              </p>
            </div>
            <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700">
              6-Month Modeling
            </span>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={RISK_TREND_DATA} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorBaseline" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#F43F5E" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#F43F5E" stopOpacity={0.0}/>
                  </linearGradient>
                  <linearGradient id="colorOptimized" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#06B6D4" stopOpacity={0.5}/>
                    <stop offset="95%" stopColor="#06B6D4" stopOpacity={0.0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1E293B" />
                <XAxis dataKey="month" stroke="#64748B" fontSize={11} />
                <YAxis stroke="#64748B" fontSize={11} tickFormatter={(val) => `₹${val}L`} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0F172A', borderColor: '#334155', borderRadius: '8px', fontSize: '12px' }}
                  formatter={(val: any) => [`₹${val} Lakhs`, '']}
                />
                <Area type="monotone" dataKey="baselineEal" name="Unmitigated EAL" stroke="#F43F5E" strokeWidth={2} fillOpacity={1} fill="url(#colorBaseline)" />
                <Area type="monotone" dataKey="residualEal" name="Modeled Residual EAL" stroke="#06B6D4" strokeWidth={2} fillOpacity={1} fill="url(#colorOptimized)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div className="mt-3 pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-400">
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                <span>Baseline EAL Exposure</span>
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-cyan-400" />
                <span>Projected Post-Mitigation EAL</span>
              </span>
            </div>
            <span className="font-mono text-cyan-400">Target: ₹98.50 L (-59%)</span>
          </div>
        </div>

        {/* Exposure by Business Unit */}
        <div className="bg-[#111827]/80 rounded-xl p-5 border border-slate-800/80 shadow-card flex flex-col justify-between">
          <div className="flex items-center justify-between mb-2">
            <div>
              <h3 className="text-sm font-bold text-white">Financial Exposure by BU</h3>
              <p className="text-xs text-slate-400 mt-0.5">Share of Total Enterprise EAL</p>
            </div>
            <span className="text-xs font-mono text-cyan-400 font-bold">₹2.40 Cr Total</span>
          </div>

          <div className="h-48 w-full flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={BU_EXPOSURE_DATA}
                  dataKey="exposureLakhs"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={75}
                  paddingAngle={3}
                >
                  {BU_EXPOSURE_DATA.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} stroke="#0B0F17" strokeWidth={2} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{ backgroundColor: '#0F172A', borderColor: '#334155', borderRadius: '8px', fontSize: '12px' }}
                  formatter={(val: any) => [`₹${val} Lakhs`, 'Exposure']}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="space-y-1.5 pt-2 border-t border-slate-800/80">
            {BU_EXPOSURE_DATA.map(item => (
              <div key={item.name} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full" style={{ backgroundColor: item.fill }} />
                  <span className="text-slate-300">{item.name}</span>
                </div>
                <div className="flex items-center gap-2 font-mono">
                  <span className="text-slate-200">₹{item.exposureLakhs} L</span>
                  <span className="text-slate-500 text-[11px]">({item.percentage}%)</span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Top Financial Risk Drivers Section */}
      <div className="bg-[#111827]/80 rounded-xl border border-slate-800/80 shadow-card overflow-hidden">
        <div className="p-5 border-b border-slate-800 flex items-center justify-between">
          <div>
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <ShieldAlert className="w-4 h-4 text-rose-400" />
              <span>Top Financial Risk Drivers</span>
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Click any risk to open the detailed technical inspection drawer.
            </p>
          </div>
          <button
            onClick={() => setActiveTab('risk-register')}
            className="text-xs text-cyan-400 hover:text-cyan-300 font-semibold flex items-center gap-1 transition-colors cursor-pointer"
          >
            <span>View All 5 Risks</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#0B0F17]/90 text-slate-400 font-mono uppercase tracking-wider text-[11px] border-b border-slate-800">
              <tr>
                <th className="py-3 px-4">Risk ID & Title</th>
                <th className="py-3 px-4">Asset & Business Unit</th>
                <th className="py-3 px-4">Likelihood</th>
                <th className="py-3 px-4">Single Impact (SLE)</th>
                <th className="py-3 px-4 text-rose-400">Expected Annual Loss (EAL)</th>
                <th className="py-3 px-4">Control Status</th>
                <th className="py-3 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 text-slate-300">
              {risks.slice(0, 4).map(risk => (
                <tr
                  key={risk.id}
                  onClick={() => handleRowClick(risk)}
                  className="hover:bg-slate-800/40 transition-colors cursor-pointer group"
                >
                  <td className="py-3.5 px-4">
                    <div className="flex items-center gap-2">
                      <span className="font-mono font-bold text-cyan-400">{risk.id}</span>
                      <StatusBadge type="severity" value={risk.severity} />
                    </div>
                    <div className="font-semibold text-slate-100 mt-0.5 group-hover:text-cyan-300 transition-colors">
                      {risk.title}
                    </div>
                  </td>

                  <td className="py-3.5 px-4">
                    <div className="text-slate-200 font-medium">{risk.assetName}</div>
                    <div className="text-[11px] text-slate-400">{risk.businessUnit}</div>
                  </td>

                  <td className="py-3.5 px-4 font-mono">
                    {(risk.likelihoodAnnual * 100).toFixed(0)}% / yr
                  </td>

                  <td className="py-3.5 px-4 font-mono font-semibold text-amber-300">
                    {formatCurrencyINR(risk.singleLossExpectancyLakhs)}
                  </td>

                  <td className="py-3.5 px-4 font-mono font-bold text-rose-400 text-sm">
                    {formatCurrencyINR(risk.ealLakhs)}
                  </td>

                  <td className="py-3.5 px-4">
                    <div className="flex items-center gap-2">
                      <div className="w-16 bg-slate-800 rounded-full h-1.5 overflow-hidden">
                        <div
                          className="bg-cyan-500 h-1.5 rounded-full"
                          style={{ width: `${risk.controlEffectiveness}%` }}
                        />
                      </div>
                      <span className="font-mono text-[11px] text-slate-400">
                        {risk.controlEffectiveness}%
                      </span>
                    </div>
                  </td>

                  <td className="py-3.5 px-4 text-right">
                    <button className="px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-cyan-300 font-mono text-[11px] border border-slate-700 transition-colors">
                      Inspect →
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Risk Reduction Opportunities Callout Waterfall */}
      <div className="bg-gradient-to-r from-slate-900 via-[#111827] to-cyan-950/50 rounded-xl p-5 border border-cyan-800/40 shadow-card">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-sm font-bold text-cyan-300">
              <Sparkles className="w-4 h-4 text-cyan-400" />
              <span>Investment Optimization Opportunity Identified</span>
            </div>
            <p className="text-xs text-slate-300 max-w-2xl leading-relaxed">
              Allocating a <strong>₹50.00 Lakh</strong> security budget across prioritized controls (Hardware MFA, Automated Patching, Payment Micro-segmentation) will reduce your annual cyber risk exposure by <strong>₹1.42 Crore</strong>, achieving a <strong>+195.8% Return on Security Investment (ROSI)</strong>.
            </p>
          </div>

          <button
            onClick={handleSimulatePlan}
            className="px-4 py-2.5 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-bold shadow-lg shadow-cyan-950 transition-all flex items-center gap-2 cursor-pointer shrink-0"
          >
            <span>Launch Investment Optimizer</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

    </div>
  );
};
