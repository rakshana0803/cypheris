import React, { useState } from 'react';
import {
  FileCheck2,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  Shield,
  Layers,
  Activity,
  X
} from 'lucide-react';
import { useRiskData } from '../../context/RiskDataContext';
import type { ComplianceControl } from '../../types';
import { StatusBadge } from '../common/StatusBadge';
import { formatCurrencyINR } from '../../utils/quantEngine';

export const ComplianceVault: React.FC = () => {
  const {
    complianceFrameworks,
    selectedFrameworkId,
    setSelectedFrameworkId,
    openRiskById
  } = useRiskData();

  const [selectedControl, setSelectedControl] = useState<ComplianceControl | null>(null);

  const currentFramework =
    complianceFrameworks.find(fw => fw.id === selectedFrameworkId) || complianceFrameworks[0];

  return (
    <div className="p-6 space-y-6 max-w-7xl mx-auto">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <FileCheck2 className="w-5 h-5 text-cyan-400" />
              <span>Cybersecurity Frameworks & Automated Evidence Vault</span>
            </h2>
            <span className="text-[10px] px-2 py-0.5 rounded bg-cyan-950 text-cyan-300 font-mono border border-cyan-800">
              Audit-Ready
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Continuous compliance telemetry mapped directly to technical risk exposure and financial penalties.
          </p>
        </div>
      </div>

      {/* Framework Switcher Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {complianceFrameworks.map(fw => {
          const isSelected = fw.id === currentFramework.id;
          return (
            <button
              key={fw.id}
              onClick={() => setSelectedFrameworkId(fw.id)}
              className={`px-4 py-2.5 rounded-xl text-xs font-semibold whitespace-nowrap border transition-all cursor-pointer flex items-center gap-2 ${
                isSelected
                  ? 'bg-cyan-950/70 border-cyan-500 text-cyan-300 shadow-md shadow-cyan-950/40'
                  : 'bg-[#111827]/80 border-slate-800 text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
              }`}
            >
              <Shield className="w-3.5 h-3.5" />
              <span>{fw.name}</span>
              <span className="text-[10px] px-1.5 py-0.2 rounded bg-slate-800 text-slate-300 font-mono font-bold">
                {fw.overallCoveragePercent}%
              </span>
            </button>
          );
        })}
      </div>

      {/* Framework Executive Posture Strip */}
      <div className="bg-[#111827] rounded-xl p-5 border border-slate-800 shadow-card space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-3">
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-sm font-bold text-white">{currentFramework.name}</h3>
              <span className="text-xs font-mono text-slate-400">({currentFramework.version})</span>
            </div>
            <p className="text-xs text-slate-400 mt-0.5">
              Jurisdiction: <span className="text-slate-300 font-medium">{currentFramework.jurisdiction}</span>
            </p>
          </div>

          <div className="flex items-center gap-3 font-mono text-xs">
            <div className="flex items-center gap-1.5 text-emerald-400">
              <CheckCircle2 className="w-4 h-4" />
              <span>{currentFramework.implementedCount} Implemented</span>
            </div>
            <div className="flex items-center gap-1.5 text-amber-400">
              <AlertTriangle className="w-4 h-4" />
              <span>{currentFramework.partialCount} Partial</span>
            </div>
            <div className="flex items-center gap-1.5 text-rose-400">
              <XCircle className="w-4 h-4" />
              <span>{currentFramework.missingCount} Missing</span>
            </div>
          </div>
        </div>

        {/* 4 Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-[#0B0F17] p-3.5 rounded-lg border border-slate-800">
            <div className="text-[10px] uppercase font-semibold text-slate-400">Overall Coverage</div>
            <div className="text-2xl font-bold font-mono text-cyan-400 mt-1">
              {currentFramework.overallCoveragePercent}%
            </div>
            <div className="w-full bg-slate-800 rounded-full h-1.5 mt-2 overflow-hidden">
              <div
                className="bg-cyan-500 h-1.5 rounded-full"
                style={{ width: `${currentFramework.overallCoveragePercent}%` }}
              />
            </div>
          </div>

          <div className="bg-[#0B0F17] p-3.5 rounded-lg border border-slate-800">
            <div className="text-[10px] uppercase font-semibold text-slate-400">Evidence Health & Freshness</div>
            <div className="text-2xl font-bold font-mono text-emerald-400 mt-1">
              {currentFramework.evidenceFreshnessPercent}%
            </div>
            <div className="text-[10px] text-slate-500 mt-1">0 Sync Outages in 24h</div>
          </div>

          <div className="bg-[#0B0F17] p-3.5 rounded-lg border border-slate-800">
            <div className="text-[10px] uppercase font-semibold text-slate-400">Total Mandatory Controls</div>
            <div className="text-2xl font-bold font-mono text-white mt-1">
              {currentFramework.totalControls}
            </div>
            <div className="text-[10px] text-slate-500 mt-1">Automated Telemetry Mapped</div>
          </div>

          <div className="bg-[#0B0F17] p-3.5 rounded-lg border border-slate-800">
            <div className="text-[10px] uppercase font-semibold text-slate-400">Audit Readiness Index</div>
            <div className="text-2xl font-bold font-mono text-purple-400 mt-1">
              High (Tier-1)
            </div>
            <div className="text-[10px] text-slate-500 mt-1">Continuous Evidence Hash Logging</div>
          </div>
        </div>
      </div>

      {/* Domains & Controls Grid */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <Layers className="w-4 h-4 text-cyan-400" />
            <span>Framework Domains & Control Verification Status</span>
          </h3>
        </div>

        <div className="space-y-4">
          {currentFramework.domains.map(domain => (
            <div
              key={domain.code}
              className="bg-[#111827]/90 rounded-xl border border-slate-800 overflow-hidden shadow-card"
            >
              {/* Domain Header */}
              <div className="p-4 bg-[#0B0F17] border-b border-slate-800 flex items-center justify-between">
                <div>
                  <div className="text-xs font-mono font-bold text-cyan-400">{domain.code}</div>
                  <h4 className="text-sm font-bold text-white mt-0.5">{domain.name}</h4>
                </div>
                <div className="flex items-center gap-3">
                  <div className="text-right">
                    <span className="text-xs font-mono font-bold text-slate-200">{domain.score}%</span>
                    <div className="text-[10px] text-slate-500 font-mono">Domain Score</div>
                  </div>
                  <div className="w-16 bg-slate-800 rounded-full h-1.5 overflow-hidden">
                    <div className="bg-cyan-500 h-1.5 rounded-full" style={{ width: `${domain.score}%` }} />
                  </div>
                </div>
              </div>

              {/* Controls List */}
              <div className="divide-y divide-slate-800/60">
                {domain.controls.map(ctrl => (
                  <div
                    key={ctrl.id}
                    onClick={() => setSelectedControl(ctrl)}
                    className="p-4 hover:bg-slate-800/40 transition-colors cursor-pointer flex flex-col md:flex-row md:items-center justify-between gap-4 group"
                  >
                    <div className="space-y-1 max-w-2xl">
                      <div className="flex items-center gap-2.5 flex-wrap">
                        <span className="font-mono text-xs font-bold text-cyan-300 group-hover:text-cyan-200">
                          {ctrl.id}
                        </span>
                        <StatusBadge type="status" value={ctrl.status} />
                        {ctrl.automatedEvidence && (
                          <span className="text-[10px] px-1.5 py-0.2 rounded bg-emerald-950/80 text-emerald-400 border border-emerald-800/60 font-mono flex items-center gap-1">
                            <Activity className="w-3 h-3" />
                            <span>Auto-Verified</span>
                          </span>
                        )}
                      </div>

                      <h5 className="text-xs font-bold text-slate-100 group-hover:text-white">
                        {ctrl.title}
                      </h5>

                      <p className="text-[11px] text-slate-400 line-clamp-1">
                        {ctrl.description}
                      </p>
                    </div>

                    <div className="flex items-center gap-4 self-end md:self-auto shrink-0 text-xs font-mono">
                      {ctrl.potentialFineExposureLakhs > 0 && (
                        <div className="text-right">
                          <div className="text-[10px] text-slate-500">Fine Risk</div>
                          <div className="text-rose-400 font-bold">
                            {formatCurrencyINR(ctrl.potentialFineExposureLakhs)}
                          </div>
                        </div>
                      )}

                      <div className="text-right">
                        <div className="text-[10px] text-slate-500">Verified</div>
                        <div className="text-slate-300 text-[11px]">{ctrl.lastVerified}</div>
                      </div>

                      <button className="px-3 py-1.5 rounded-lg bg-slate-800 group-hover:bg-slate-700 text-cyan-300 font-mono text-xs border border-slate-700 transition-colors">
                        Evidence →
                      </button>
                    </div>
                  </div>
                ))}
              </div>

            </div>
          ))}
        </div>
      </div>

      {/* Control Detail & Evidence Modal */}
      {selectedControl && (
        <div className="fixed inset-0 z-50 overflow-hidden flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
          <div className="bg-[#0F172A] border border-slate-700 rounded-2xl max-w-2xl w-full p-6 space-y-5 shadow-2xl animate-in zoom-in-95 duration-200">
            
            {/* Modal Header */}
            <div className="flex items-start justify-between border-b border-slate-800 pb-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2 font-mono text-xs">
                  <span className="font-bold text-cyan-400">{selectedControl.id}</span>
                  <StatusBadge type="status" value={selectedControl.status} />
                  <span className="text-slate-400">• {selectedControl.domain}</span>
                </div>
                <h3 className="text-base font-bold text-white">
                  {selectedControl.title}
                </h3>
              </div>

              <button
                onClick={() => setSelectedControl(null)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Content */}
            <div className="space-y-4 text-xs">
              
              {/* Description */}
              <div className="bg-[#111827] p-3.5 rounded-xl border border-slate-800 space-y-1">
                <div className="text-[11px] uppercase font-semibold text-slate-400">Requirement Specification</div>
                <p className="text-slate-200 leading-relaxed">{selectedControl.description}</p>
              </div>

              {/* Automated Evidence Telemetry */}
              <div className="bg-[#111827] p-3.5 rounded-xl border border-slate-800 space-y-2">
                <div className="flex items-center justify-between">
                  <div className="text-[11px] uppercase font-semibold text-emerald-400 flex items-center gap-1.5">
                    <Activity className="w-3.5 h-3.5" />
                    <span>Real-Time Audit Evidence Telemetry</span>
                  </div>
                  <span className="text-slate-400 font-mono text-[10px]">
                    Verified {selectedControl.lastVerified}
                  </span>
                </div>

                <div className="font-mono text-[11px] bg-[#0B0F17] p-3 rounded-lg border border-slate-800 text-cyan-300 leading-relaxed">
                  {selectedControl.evidenceSummary}
                </div>

                <div className="text-[10px] text-slate-500 font-mono">
                  Telemetry Connector: <span className="text-slate-300">{selectedControl.evidenceSource}</span>
                </div>
              </div>

              {/* Financial Penalty Exposure & Mapped Risks */}
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-[#111827] p-3 rounded-xl border border-slate-800">
                  <div className="text-[10px] text-slate-400 uppercase font-semibold">Regulatory Fine Exposure</div>
                  <div className="text-lg font-bold font-mono text-rose-400 mt-1">
                    {formatCurrencyINR(selectedControl.potentialFineExposureLakhs)}
                  </div>
                  <div className="text-[10px] text-slate-500 mt-0.5">Mandatory Penalty Risk</div>
                </div>

                <div className="bg-[#111827] p-3 rounded-xl border border-slate-800">
                  <div className="text-[10px] text-slate-400 uppercase font-semibold">Associated Technical Risk</div>
                  <div className="text-sm font-bold font-mono text-cyan-400 mt-1">
                    {selectedControl.associatedRiskIds.join(', ') || 'None'}
                  </div>
                  {selectedControl.associatedRiskIds.length > 0 && (
                    <button
                      onClick={() => {
                        openRiskById(selectedControl.associatedRiskIds[0]);
                        setSelectedControl(null);
                      }}
                      className="mt-1 text-[10px] text-cyan-300 underline font-mono cursor-pointer"
                    >
                      Inspect in Risk Register →
                    </button>
                  )}
                </div>
              </div>

            </div>

            {/* Modal Footer */}
            <div className="border-t border-slate-800 pt-3 flex justify-end">
              <button
                onClick={() => setSelectedControl(null)}
                className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold transition-colors cursor-pointer"
              >
                Close Evidence Inspector
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};
