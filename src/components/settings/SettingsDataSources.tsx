import React, { useState } from 'react';
import {
  Database,
  RefreshCw,
  Sliders,
  RotateCcw,
  Info
} from 'lucide-react';
import { useRiskData } from '../../context/RiskDataContext';
import { StatusBadge } from '../common/StatusBadge';

export const SettingsDataSources: React.FC = () => {
  const {
    dataSources,
    syncDataSource,
    loadPreset,
    resetAllData
  } = useRiskData();

  const [syncingId, setSyncingId] = useState<string | null>(null);
  const [activePreset, setActivePreset] = useState<string>('Banking & FinTech Enterprise (Default)');

  const handleSync = (id: string) => {
    setSyncingId(id);
    setTimeout(() => {
      syncDataSource(id);
      setSyncingId(null);
    }, 800);
  };

  const handlePresetSelect = (preset: string) => {
    setActivePreset(preset);
    loadPreset(preset);
  };

  return (
    <div className="p-6 space-y-6 max-w-7xl mx-auto">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <Database className="w-5 h-5 text-cyan-400" />
              <span>Simulated Enterprise Data Connectors & Integrations</span>
            </h2>
            <span className="text-[10px] px-2 py-0.5 rounded bg-cyan-950 text-cyan-300 font-mono border border-cyan-800">
              Continuous Telemetry Hub
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Simulated enterprise connectors feeding asset criticality, vulnerabilities, and telemetry into Cypheris CRQ engine.
          </p>
        </div>

        <button
          onClick={resetAllData}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-mono border border-slate-700 transition-colors cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset All Simulation State</span>
        </button>
      </div>

      {/* Demo Preset Switcher Card */}
      <div className="bg-[#111827] rounded-xl p-5 border border-slate-800 shadow-card space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-300">
            <Sliders className="w-4 h-4 text-cyan-400" />
            <span>Interactive Industry Data Presets (For Judge Demo)</span>
          </div>
          <span className="text-[11px] text-slate-400 font-mono">Select preset to test live recalculations</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <button
            onClick={() => handlePresetSelect('Banking & FinTech Enterprise (Default)')}
            className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
              activePreset === 'Banking & FinTech Enterprise (Default)'
                ? 'bg-cyan-950/50 border-cyan-500 text-white shadow-sm'
                : 'bg-[#0B0F17] border-slate-800 text-slate-400 hover:border-slate-700'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold">Banking & FinTech Enterprise (Default)</span>
              <span className="text-[10px] px-1.5 py-0.2 rounded bg-cyan-900 text-cyan-200 font-mono">₹2.40 Cr EAL</span>
            </div>
            <p className="text-[11px] text-slate-400 mt-1">
              Core Banking, UPI Payment Switches, RBI CSF compliance, and YubiKey PAM remediation.
            </p>
          </button>

          <button
            onClick={() => handlePresetSelect('Healthcare Hospital Network')}
            className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
              activePreset === 'Healthcare Hospital Network'
                ? 'bg-cyan-950/50 border-cyan-500 text-white shadow-sm'
                : 'bg-[#0B0F17] border-slate-800 text-slate-400 hover:border-slate-700'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold">Healthcare & Hospital Cloud Preset</span>
              <span className="text-[10px] px-1.5 py-0.2 rounded bg-slate-800 text-slate-300 font-mono">₹1.85 Cr EAL</span>
            </div>
            <p className="text-[11px] text-slate-400 mt-1">
              Electronic Health Records (EHR), PACS Medical Imaging, and Ransomware air-gap defenses.
            </p>
          </button>
        </div>
      </div>

      {/* Simulated Data Sources Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {dataSources.map(ds => {
          const isSyncing = syncingId === ds.id;

          return (
            <div
              key={ds.id}
              className="bg-[#111827]/90 rounded-xl p-4 border border-slate-800 hover:border-slate-700 transition-all flex flex-col justify-between shadow-card space-y-3"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700">
                    {ds.category}
                  </span>
                  <StatusBadge type="integration" value={ds.status} />
                </div>

                <div>
                  <h4 className="text-xs font-bold text-white leading-snug">
                    {ds.name}
                  </h4>
                  <div className="text-[10px] text-slate-400 font-mono mt-0.5">
                    Vendor: {ds.vendor}
                  </div>
                </div>

                <p className="text-[11px] text-slate-400 leading-relaxed">
                  {ds.details}
                </p>
              </div>

              {/* Telemetry Metrics */}
              <div className="pt-2 border-t border-slate-800 space-y-2 text-xs">
                <div className="grid grid-cols-3 gap-1 bg-[#0B0F17] p-2 rounded-lg border border-slate-800 font-mono text-[10px] text-center">
                  <div>
                    <div className="text-slate-500">Indexed</div>
                    <div className="text-slate-200 font-bold">{ds.recordsIndexed}</div>
                  </div>
                  <div>
                    <div className="text-slate-500">Latency</div>
                    <div className="text-cyan-400 font-bold">{ds.healthMetrics.latencyMs}ms</div>
                  </div>
                  <div>
                    <div className="text-slate-500">Uptime</div>
                    <div className="text-emerald-400 font-bold">{ds.healthMetrics.uptimePercent}%</div>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-1">
                  <span className="text-[10px] text-slate-400 font-mono">
                    Last sync: {ds.lastSync}
                  </span>

                  <button
                    onClick={() => handleSync(ds.id)}
                    disabled={isSyncing}
                    className="flex items-center gap-1 px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-cyan-300 text-[11px] font-mono border border-slate-700 transition-colors cursor-pointer"
                  >
                    <RefreshCw className={`w-3 h-3 ${isSyncing ? 'animate-spin text-cyan-400' : ''}`} />
                    <span>{isSyncing ? 'Syncing...' : 'Sync Feed'}</span>
                  </button>
                </div>
              </div>

            </div>
          );
        })}
      </div>

      {/* Architecture Integration Pipeline Note */}
      <div className="bg-[#111827] rounded-xl p-4 border border-slate-800 flex items-start gap-3 text-xs text-slate-400">
        <Info className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
        <p>
          <strong>Enterprise Connectors:</strong> In this prototype, integrations with Tenable, CrowdStrike Falcon, Okta, Wiz CSPM, Splunk, and ServiceNow are simulated with realistic payloads and telemetry rates. In production, these connect via secured webhook endpoints and OAuth2 REST APIs.
        </p>
      </div>

    </div>
  );
};
