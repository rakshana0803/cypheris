import React, { useState, useMemo } from 'react';
import {
  Search,
  ArrowUpDown,
  ShieldAlert,
  Info
} from 'lucide-react';
import { useRiskData } from '../../context/RiskDataContext';
import { StatusBadge } from '../common/StatusBadge';
import { formatCurrencyINR } from '../../utils/quantEngine';

export const TechnicalRiskRegister: React.FC = () => {
  const { risks, setSelectedRisk } = useRiskData();

  // Search & Filter State
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedBU, setSelectedBU] = useState<string>('ALL');
  const [selectedSeverity, setSelectedSeverity] = useState<string>('ALL');
  const [selectedCriticality, setSelectedCriticality] = useState<string>('ALL');
  const [sortBy, setSortBy] = useState<'eal' | 'impact' | 'likelihood' | 'score'>('eal');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');

  // Filtered & Sorted Risks
  const filteredRisks = useMemo(() => {
    return risks
      .filter(risk => {
        const matchesSearch =
          risk.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          risk.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
          risk.assetName.toLowerCase().includes(searchTerm.toLowerCase()) ||
          (risk.cveId && risk.cveId.toLowerCase().includes(searchTerm.toLowerCase()));

        const matchesBU = selectedBU === 'ALL' || risk.businessUnit === selectedBU;
        const matchesSeverity = selectedSeverity === 'ALL' || risk.severity === selectedSeverity;
        const matchesCriticality = selectedCriticality === 'ALL' || risk.criticality === selectedCriticality;

        return matchesSearch && matchesBU && matchesSeverity && matchesCriticality;
      })
      .sort((a, b) => {
        let valA = 0;
        let valB = 0;

        if (sortBy === 'eal') {
          valA = a.ealLakhs;
          valB = b.ealLakhs;
        } else if (sortBy === 'impact') {
          valA = a.singleLossExpectancyLakhs;
          valB = b.singleLossExpectancyLakhs;
        } else if (sortBy === 'likelihood') {
          valA = a.likelihoodAnnual;
          valB = b.likelihoodAnnual;
        } else if (sortBy === 'score') {
          valA = a.riskScore;
          valB = b.riskScore;
        }

        return sortOrder === 'desc' ? valB - valA : valA - valB;
      });
  }, [risks, searchTerm, selectedBU, selectedSeverity, selectedCriticality, sortBy, sortOrder]);

  const toggleSort = (field: 'eal' | 'impact' | 'likelihood' | 'score') => {
    if (sortBy === field) {
      setSortOrder(prev => (prev === 'desc' ? 'asc' : 'desc'));
    } else {
      setSortBy(field);
      setSortOrder('desc');
    }
  };

  return (
    <div className="p-6 space-y-6 max-w-7xl mx-auto">
      
      {/* Header Info */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <ShieldAlert className="w-5 h-5 text-rose-400" />
            <span>Technical Cyber Risk Register</span>
            <span className="text-xs px-2 py-0.5 rounded bg-slate-800 text-slate-300 font-mono">
              {filteredRisks.length} of {risks.length} Risks Filtered
            </span>
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Quantified asset-level technical vulnerabilities correlated with business impact & control telemetry.
          </p>
        </div>

        {/* Total EAL Badge */}
        <div className="px-4 py-2 rounded-xl bg-[#111827] border border-slate-800 flex items-center gap-3">
          <div className="text-right">
            <div className="text-[10px] text-slate-400 uppercase font-semibold">Total Filtered EAL</div>
            <div className="text-base font-bold font-mono text-rose-400">
              {formatCurrencyINR(filteredRisks.reduce((acc, r) => acc + r.ealLakhs, 0))}
            </div>
          </div>
        </div>
      </div>

      {/* Search & Filter Toolbar */}
      <div className="bg-[#111827]/90 rounded-xl p-4 border border-slate-800 shadow-card flex flex-col md:flex-row items-center gap-3">
        
        {/* Search Bar */}
        <div className="relative flex-1 w-full">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            placeholder="Search by Risk ID, CVE, Asset Name, or Vulnerability..."
            className="w-full pl-9 pr-4 py-2 rounded-lg bg-slate-900/90 border border-slate-700/80 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-cyan-500 transition-colors"
          />
        </div>

        {/* Business Unit Filter */}
        <select
          value={selectedBU}
          onChange={e => setSelectedBU(e.target.value)}
          className="w-full md:w-auto px-3 py-2 rounded-lg bg-slate-900 border border-slate-700 text-xs text-slate-300 focus:outline-none focus:border-cyan-500 cursor-pointer font-mono"
        >
          <option value="ALL">All Business Units</option>
          <option value="Payment Gateway">Payment Gateway</option>
          <option value="Core Banking">Core Banking</option>
          <option value="Wealth & Trading">Wealth & Trading</option>
          <option value="Digital Channels">Digital Channels</option>
          <option value="Corporate & HR">Corporate & HR</option>
        </select>

        {/* Severity Filter */}
        <select
          value={selectedSeverity}
          onChange={e => setSelectedSeverity(e.target.value)}
          className="w-full md:w-auto px-3 py-2 rounded-lg bg-slate-900 border border-slate-700 text-xs text-slate-300 focus:outline-none focus:border-cyan-500 cursor-pointer font-mono"
        >
          <option value="ALL">All Severities</option>
          <option value="CRITICAL">Critical</option>
          <option value="HIGH">High</option>
          <option value="MEDIUM">Medium</option>
          <option value="LOW">Low</option>
        </select>

        {/* Criticality Filter */}
        <select
          value={selectedCriticality}
          onChange={e => setSelectedCriticality(e.target.value)}
          className="w-full md:w-auto px-3 py-2 rounded-lg bg-slate-900 border border-slate-700 text-xs text-slate-300 focus:outline-none focus:border-cyan-500 cursor-pointer font-mono"
        >
          <option value="ALL">All Asset Tiers</option>
          <option value="TIER_1_CRITICAL">Tier 1 Critical</option>
          <option value="TIER_2_HIGH">Tier 2 High</option>
          <option value="TIER_3_MEDIUM">Tier 3 Medium</option>
        </select>

      </div>

      {/* Main Table */}
      <div className="bg-[#111827]/80 rounded-xl border border-slate-800/80 shadow-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#0B0F17]/95 text-slate-400 font-mono uppercase tracking-wider text-[11px] border-b border-slate-800">
              <tr>
                <th className="py-3.5 px-4">Risk ID & CVE</th>
                <th className="py-3.5 px-4">Asset & Criticality</th>
                <th className="py-3.5 px-4">Vulnerability / Threat</th>
                <th
                  onClick={() => toggleSort('likelihood')}
                  className="py-3.5 px-4 cursor-pointer hover:text-white transition-colors"
                >
                  <div className="flex items-center gap-1">
                    <span>Likelihood</span>
                    <ArrowUpDown className="w-3 h-3" />
                  </div>
                </th>
                <th
                  onClick={() => toggleSort('impact')}
                  className="py-3.5 px-4 cursor-pointer hover:text-white transition-colors"
                >
                  <div className="flex items-center gap-1">
                    <span>Single Loss (SLE)</span>
                    <ArrowUpDown className="w-3 h-3" />
                  </div>
                </th>
                <th
                  onClick={() => toggleSort('eal')}
                  className="py-3.5 px-4 text-rose-400 cursor-pointer hover:text-rose-300 transition-colors font-bold"
                >
                  <div className="flex items-center gap-1">
                    <span>Expected Loss (EAL)</span>
                    <ArrowUpDown className="w-3 h-3" />
                  </div>
                </th>
                <th className="py-3.5 px-4">Control Effectiveness</th>
                <th className="py-3.5 px-4">Source & Owner</th>
                <th className="py-3.5 px-4 text-right">Details</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-800/60 text-slate-300">
              {filteredRisks.length === 0 ? (
                <tr>
                  <td colSpan={9} className="py-8 text-center text-slate-500 font-mono">
                    No matching technical risks found for the selected filters.
                  </td>
                </tr>
              ) : (
                filteredRisks.map(risk => (
                  <tr
                    key={risk.id}
                    onClick={() => setSelectedRisk(risk)}
                    className="hover:bg-slate-800/40 transition-colors cursor-pointer group"
                  >
                    {/* Risk ID & Severity */}
                    <td className="py-4 px-4 whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        <span className="font-mono font-bold text-cyan-400 group-hover:text-cyan-300">
                          {risk.id}
                        </span>
                        <StatusBadge type="severity" value={risk.severity} />
                      </div>
                      {risk.cveId && (
                        <div className="text-[10px] text-slate-400 font-mono mt-1">
                          {risk.cveId.split(' ')[0]}
                        </div>
                      )}
                    </td>

                    {/* Asset & Criticality */}
                    <td className="py-4 px-4">
                      <div className="font-semibold text-slate-200 group-hover:text-white">
                        {risk.assetName}
                      </div>
                      <div className="flex items-center gap-2 mt-1">
                        <StatusBadge type="criticality" value={risk.criticality} />
                        <span className="text-[11px] text-slate-400">{risk.businessUnit}</span>
                      </div>
                    </td>

                    {/* Threat / Vulnerability */}
                    <td className="py-4 px-4 max-w-xs">
                      <div className="font-medium text-slate-200 line-clamp-1">
                        {risk.title}
                      </div>
                      <div className="text-[11px] text-slate-400 line-clamp-1 mt-0.5">
                        Actor: {risk.threatActor}
                      </div>
                    </td>

                    {/* Likelihood */}
                    <td className="py-4 px-4 font-mono">
                      {(risk.likelihoodAnnual * 100).toFixed(0)}% / yr
                    </td>

                    {/* Single Loss Expectancy (SLE) */}
                    <td className="py-4 px-4 font-mono text-amber-300 font-semibold">
                      {formatCurrencyINR(risk.singleLossExpectancyLakhs)}
                    </td>

                    {/* Expected Annual Loss (EAL) */}
                    <td className="py-4 px-4 font-mono font-bold text-rose-400 text-sm whitespace-nowrap">
                      {formatCurrencyINR(risk.ealLakhs)}
                    </td>

                    {/* Controls */}
                    <td className="py-4 px-4">
                      <div className="space-y-1">
                        <div className="flex items-center justify-between text-[11px] font-mono">
                          <span className="text-slate-400">Coverage</span>
                          <span className="text-cyan-300 font-bold">{risk.controlEffectiveness}%</span>
                        </div>
                        <div className="w-24 bg-slate-800 rounded-full h-1.5 overflow-hidden">
                          <div
                            className="bg-cyan-500 h-1.5 rounded-full"
                            style={{ width: `${risk.controlEffectiveness}%` }}
                          />
                        </div>
                      </div>
                    </td>

                    {/* Source & Owner */}
                    <td className="py-4 px-4 whitespace-nowrap">
                      <div className="text-[11px] text-slate-300 font-mono">{risk.source}</div>
                      <div className="text-[10px] text-slate-400 mt-0.5">{risk.owner.split('/')[0]}</div>
                    </td>

                    {/* Action */}
                    <td className="py-4 px-4 text-right whitespace-nowrap">
                      <button
                        onClick={e => {
                          e.stopPropagation();
                          setSelectedRisk(risk);
                        }}
                        className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-cyan-300 font-mono text-xs border border-slate-700 transition-colors shadow-sm"
                      >
                        Inspect →
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Footer info */}
        <div className="p-4 bg-[#0B0F17]/80 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
          <div className="flex items-center gap-1.5">
            <Info className="w-4 h-4 text-slate-400" />
            <span>Click any row to open the complete root cause, financial loss breakdown, and remediation plan.</span>
          </div>
          <span className="font-mono text-[11px] text-cyan-400">
            EAL = Likelihood × Single Loss Expectancy × (1 - Control Effectiveness)
          </span>
        </div>

      </div>

    </div>
  );
};
