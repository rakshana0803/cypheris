import React from 'react';
import {
  X,
  AlertTriangle,
  Server,
  DollarSign,
  ShieldCheck,
  ShieldAlert,
  ArrowRight,
  Sparkles,
  Layers
} from 'lucide-react';
import { useRiskData } from '../../context/RiskDataContext';
import { StatusBadge } from './StatusBadge';
import { formatCurrencyINR } from '../../utils/quantEngine';

export const RiskInspectionDrawer: React.FC = () => {
  const {
    selectedRisk,
    setSelectedRisk,
    setActiveTab,
    setBudgetLakhs,
    toggleInitiative,
    selectedInitiativeIds,
    sendAIQuery
  } = useRiskData();

  if (!selectedRisk) return null;

  const handleSimulateInOptimizer = () => {
    if (selectedRisk.mappedInitiativeId) {
      if (!selectedInitiativeIds.includes(selectedRisk.mappedInitiativeId)) {
        toggleInitiative(selectedRisk.mappedInitiativeId);
      }
    }
    setBudgetLakhs(50);
    setActiveTab('optimizer');
    setSelectedRisk(null);
  };

  const handleAskAIAboutRisk = () => {
    sendAIQuery(`Explain why ${selectedRisk.id} on ${selectedRisk.assetName} is a top financial risk and what the remediation ROI is.`);
    setActiveTab('ai-copilot');
    setSelectedRisk(null);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden flex justify-end bg-black/60 backdrop-blur-sm transition-opacity">
      <div className="w-full max-w-2xl bg-[#0F172A] border-l border-slate-700/80 shadow-2xl h-full flex flex-col overflow-hidden animate-in slide-in-from-right duration-300">
        
        {/* Header */}
        <div className="p-6 border-b border-slate-800 bg-[#111827] flex items-start justify-between">
          <div className="space-y-2">
            <div className="flex items-center gap-2.5 flex-wrap">
              <span className="font-mono text-sm font-bold text-cyan-400">
                {selectedRisk.id}
              </span>
              <StatusBadge type="severity" value={selectedRisk.severity} />
              <StatusBadge type="criticality" value={selectedRisk.criticality} />
              <StatusBadge type="status" value={selectedRisk.status} />
            </div>
            <h2 className="text-lg font-bold text-white leading-snug">
              {selectedRisk.title}
            </h2>
            <div className="flex items-center gap-2 text-xs text-slate-400">
              <Server className="w-3.5 h-3.5 text-slate-400" />
              <span>{selectedRisk.assetName}</span>
              <span>•</span>
              <span className="text-slate-300 font-medium">{selectedRisk.businessUnit}</span>
            </div>
          </div>

          <button
            onClick={() => setSelectedRisk(null)}
            className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          
          {/* Key Metric Overview Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            <div className="bg-[#1E293B]/70 p-3.5 rounded-lg border border-slate-700/60">
              <div className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold">
                Expected Annual Loss
              </div>
              <div className="text-xl font-bold font-mono text-rose-400 mt-1">
                {formatCurrencyINR(selectedRisk.ealLakhs)}
              </div>
              <div className="text-[10px] text-slate-400 mt-0.5">
                Likelihood: {(selectedRisk.likelihoodAnnual * 100).toFixed(0)}%/yr
              </div>
            </div>

            <div className="bg-[#1E293B]/70 p-3.5 rounded-lg border border-slate-700/60">
              <div className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold">
                Single Event Impact (SLE)
              </div>
              <div className="text-xl font-bold font-mono text-amber-400 mt-1">
                {formatCurrencyINR(selectedRisk.singleLossExpectancyLakhs)}
              </div>
              <div className="text-[10px] text-slate-400 mt-0.5">
                Max Potential Loss
              </div>
            </div>

            <div className="bg-[#1E293B]/70 p-3.5 rounded-lg border border-slate-700/60 col-span-2 sm:col-span-1">
              <div className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold">
                Control Effectiveness
              </div>
              <div className="text-xl font-bold font-mono text-cyan-400 mt-1">
                {selectedRisk.controlEffectiveness}%
              </div>
              <div className="text-[10px] text-slate-400 mt-0.5">
                Source: {selectedRisk.source}
              </div>
            </div>
          </div>

          {/* Section 1: Threat & Vulnerability Anatomy */}
          <div className="bg-[#111827]/80 rounded-xl p-4 border border-slate-800 space-y-3">
            <div className="flex items-center gap-2 text-sm font-semibold text-slate-200">
              <AlertTriangle className="w-4 h-4 text-amber-400" />
              <span>Threat Actor & Exploit Anatomy</span>
            </div>
            <div className="space-y-2 text-xs text-slate-300">
              <div className="flex items-start gap-2">
                <span className="text-slate-400 w-28 shrink-0">Vulnerability / CVE:</span>
                <span className="font-mono text-cyan-300 bg-cyan-950/40 px-2 py-0.5 rounded border border-cyan-800/40">
                  {selectedRisk.cveId || 'Configuration Flaw'}
                </span>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-slate-400 w-28 shrink-0">Threat Actor:</span>
                <span className="text-slate-200 font-medium">{selectedRisk.threatActor}</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-slate-400 w-28 shrink-0">Attack Vector:</span>
                <span className="text-slate-300">{selectedRisk.threatVector}</span>
              </div>
            </div>
          </div>

          {/* Section 2: Financial Loss Decomposition */}
          <div className="bg-[#111827]/80 rounded-xl p-4 border border-slate-800 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-sm font-semibold text-slate-200">
                <DollarSign className="w-4 h-4 text-rose-400" />
                <span>Financial Impact Decomposition (Single Incident)</span>
              </div>
              <span className="text-xs font-mono text-slate-400">
                Total: {formatCurrencyINR(selectedRisk.singleLossExpectancyLakhs)}
              </span>
            </div>

            <div className="space-y-2.5">
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-slate-300">Business Interruption & Downtime</span>
                  <span className="font-mono text-slate-200">
                    {formatCurrencyINR(selectedRisk.financialBreakdown.businessInterruptionLakhs)}
                  </span>
                </div>
                <div className="w-full bg-slate-800 rounded-full h-1.5 overflow-hidden">
                  <div
                    className="bg-rose-500 h-1.5 rounded-full"
                    style={{
                      width: `${(selectedRisk.financialBreakdown.businessInterruptionLakhs / selectedRisk.singleLossExpectancyLakhs) * 100}%`
                    }}
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-slate-300">Regulatory Penalties (RBI / GDPR / SEBI)</span>
                  <span className="font-mono text-slate-200">
                    {formatCurrencyINR(selectedRisk.financialBreakdown.regulatoryPenaltyLakhs)}
                  </span>
                </div>
                <div className="w-full bg-slate-800 rounded-full h-1.5 overflow-hidden">
                  <div
                    className="bg-amber-500 h-1.5 rounded-full"
                    style={{
                      width: `${(selectedRisk.financialBreakdown.regulatoryPenaltyLakhs / selectedRisk.singleLossExpectancyLakhs) * 100}%`
                    }}
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-slate-300">Data Breach Forensics & Customer Notification</span>
                  <span className="font-mono text-slate-200">
                    {formatCurrencyINR(selectedRisk.financialBreakdown.dataBreachResponseLakhs)}
                  </span>
                </div>
                <div className="w-full bg-slate-800 rounded-full h-1.5 overflow-hidden">
                  <div
                    className="bg-cyan-500 h-1.5 rounded-full"
                    style={{
                      width: `${(selectedRisk.financialBreakdown.dataBreachResponseLakhs / selectedRisk.singleLossExpectancyLakhs) * 100}%`
                    }}
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-slate-300">Reputational Damage & Customer Churn</span>
                  <span className="font-mono text-slate-200">
                    {formatCurrencyINR(selectedRisk.financialBreakdown.reputationLossLakhs)}
                  </span>
                </div>
                <div className="w-full bg-slate-800 rounded-full h-1.5 overflow-hidden">
                  <div
                    className="bg-purple-500 h-1.5 rounded-full"
                    style={{
                      width: `${(selectedRisk.financialBreakdown.reputationLossLakhs / selectedRisk.singleLossExpectancyLakhs) * 100}%`
                    }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Section 3: Existing vs Missing Controls */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="bg-[#111827]/80 rounded-xl p-4 border border-slate-800 space-y-2">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-400">
                <ShieldCheck className="w-4 h-4" />
                <span>Existing Active Controls</span>
              </div>
              <ul className="space-y-1.5">
                {selectedRisk.existingControls.map((ctrl, idx) => (
                  <li key={idx} className="text-xs text-slate-300 flex items-start gap-1.5">
                    <span className="text-emerald-400 font-bold">•</span>
                    <span>{ctrl}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-[#111827]/80 rounded-xl p-4 border border-slate-800 space-y-2">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-rose-400">
                <ShieldAlert className="w-4 h-4" />
                <span>Missing Defense Controls</span>
              </div>
              <ul className="space-y-1.5">
                {selectedRisk.missingControls.map((ctrl, idx) => (
                  <li key={idx} className="text-xs text-slate-300 flex items-start gap-1.5">
                    <span className="text-rose-400 font-bold">•</span>
                    <span>{ctrl}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Section 4: Recommended Remediation & ROI */}
          <div className="bg-gradient-to-r from-cyan-950/60 to-slate-900 rounded-xl p-4 border border-cyan-800/40 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-sm font-bold text-cyan-300">
                <Sparkles className="w-4 h-4 text-cyan-400" />
                <span>AI Recommended Remediation</span>
              </div>
              <span className="text-xs font-mono px-2 py-0.5 rounded bg-cyan-950 text-cyan-300 border border-cyan-700">
                Est. Cost: {formatCurrencyINR(selectedRisk.remediationCostLakhs)}
              </span>
            </div>

            <p className="text-xs text-slate-200 leading-relaxed">
              {selectedRisk.recommendedAction}
            </p>

            <div className="pt-2 border-t border-cyan-800/30 flex items-center justify-between text-xs">
              <span className="text-slate-400">
                Expected Annual Loss Reduction:
              </span>
              <span className="font-mono font-bold text-emerald-400">
                -{formatCurrencyINR(selectedRisk.estimatedEalReductionLakhs)} EAL/yr
              </span>
            </div>
          </div>

          {/* Regulatory Framework Mappings */}
          {selectedRisk.regulatoryFrameworkTags && selectedRisk.regulatoryFrameworkTags.length > 0 && (
            <div className="bg-[#111827]/80 rounded-xl p-3.5 border border-slate-800 space-y-2">
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-300">
                <Layers className="w-3.5 h-3.5 text-slate-400" />
                <span>Associated Regulatory Framework Mandates</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {selectedRisk.regulatoryFrameworkTags.map((tag, idx) => (
                  <span
                    key={idx}
                    className="text-[11px] px-2 py-0.5 rounded bg-slate-800/80 text-cyan-300 border border-slate-700 font-mono"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          )}

        </div>

        {/* Action Footer */}
        <div className="p-4 border-t border-slate-800 bg-[#111827] flex items-center gap-3">
          <button
            onClick={handleSimulateInOptimizer}
            className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-semibold shadow-lg shadow-cyan-950 transition-all"
          >
            <span>Simulate in Investment Optimizer</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>

          <button
            onClick={handleAskAIAboutRisk}
            className="flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold border border-slate-700 transition-all"
          >
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            <span>Ask AI</span>
          </button>
        </div>

      </div>
    </div>
  );
};
