import React from 'react';
import type { RiskSeverity, AssetCriticality, ControlStatus } from '../../types';

interface StatusBadgeProps {
  type: 'severity' | 'criticality' | 'control' | 'integration' | 'status';
  value: string;
  className?: string;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ type, value, className = '' }) => {
  let badgeStyle = 'bg-slate-800 text-slate-300 border-slate-700';

  if (type === 'severity') {
    switch (value as RiskSeverity) {
      case 'CRITICAL':
        badgeStyle = 'bg-rose-950/70 text-rose-300 border-rose-800/60 shadow-sm shadow-rose-950';
        break;
      case 'HIGH':
        badgeStyle = 'bg-amber-950/70 text-amber-300 border-amber-800/60';
        break;
      case 'MEDIUM':
        badgeStyle = 'bg-cyan-950/70 text-cyan-300 border-cyan-800/60';
        break;
      case 'LOW':
        badgeStyle = 'bg-emerald-950/70 text-emerald-300 border-emerald-800/60';
        break;
    }
  } else if (type === 'criticality') {
    switch (value as AssetCriticality) {
      case 'TIER_1_CRITICAL':
        badgeStyle = 'bg-purple-950/70 text-purple-300 border-purple-800/60 font-semibold';
        break;
      case 'TIER_2_HIGH':
        badgeStyle = 'bg-blue-950/70 text-blue-300 border-blue-800/60';
        break;
      case 'TIER_3_MEDIUM':
        badgeStyle = 'bg-slate-800 text-slate-300 border-slate-700';
        break;
    }
  } else if (type === 'control') {
    switch (value as ControlStatus) {
      case 'OPTIMAL':
        badgeStyle = 'bg-emerald-950/70 text-emerald-300 border-emerald-800/60';
        break;
      case 'DEGRADED':
        badgeStyle = 'bg-amber-950/70 text-amber-300 border-amber-800/60';
        break;
      case 'MISSING':
        badgeStyle = 'bg-rose-950/70 text-rose-300 border-rose-800/60';
        break;
      default:
        badgeStyle = 'bg-slate-800 text-slate-300 border-slate-700';
    }
  } else if (type === 'integration') {
    switch (value) {
      case 'CONNECTED':
        badgeStyle = 'bg-emerald-950/70 text-emerald-400 border-emerald-800/60';
        break;
      case 'WARNING':
        badgeStyle = 'bg-amber-950/70 text-amber-300 border-amber-800/60';
        break;
      case 'NOT_CONNECTED':
        badgeStyle = 'bg-rose-950/70 text-rose-400 border-rose-800/60';
        break;
    }
  } else if (type === 'status') {
    switch (value) {
      case 'OPEN':
        badgeStyle = 'bg-rose-950/60 text-rose-300 border-rose-800/50';
        break;
      case 'IN_REMEDIATION':
        badgeStyle = 'bg-cyan-950/60 text-cyan-300 border-cyan-800/50';
        break;
      case 'ACCEPTED':
        badgeStyle = 'bg-slate-800 text-slate-300 border-slate-700';
        break;
      case 'IMPLEMENTED':
        badgeStyle = 'bg-emerald-950/60 text-emerald-300 border-emerald-800/50';
        break;
      case 'PARTIAL':
        badgeStyle = 'bg-amber-950/60 text-amber-300 border-amber-800/50';
        break;
    }
  }

  const displayText = value.replace(/_/g, ' ');

  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-mono tracking-wide border ${badgeStyle} ${className}`}
    >
      {displayText}
    </span>
  );
};
