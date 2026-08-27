export type BusinessUnit =
  | 'Payment Gateway'
  | 'Core Banking'
  | 'Wealth & Trading'
  | 'Digital Channels'
  | 'Corporate & HR';

export type AssetCriticality = 'TIER_1_CRITICAL' | 'TIER_2_HIGH' | 'TIER_3_MEDIUM';

export type RiskSeverity = 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW';

export type ControlStatus = 'OPTIMAL' | 'DEGRADED' | 'MISSING' | 'MANUAL';

export interface Asset {
  id: string;
  name: string;
  category: 'API Gateway' | 'Database' | 'Cloud Workload' | 'Identity Provider' | 'Payment Switch' | 'Core Banking Host' | 'Web Portal';
  businessUnit: BusinessUnit;
  criticality: AssetCriticality;
  dataClassification: 'PCI-DSS / Cardholder PII' | 'Core Financial Ledger' | 'Confidential Customer Data' | 'Internal Operations';
  ipOrHostname: string;
  owner: string;
  valueAtStakeLakhs: number; // in INR Lakhs
  activeThreatCount: number;
}

export interface FinancialImpactBreakdown {
  businessInterruptionLakhs: number; // Operational downtime & transaction loss
  dataBreachResponseLakhs: number;   // Forensics, PR, customer notification
  regulatoryPenaltyLakhs: number;    // RBI / GDPR / SEBI fines
  reputationLossLakhs: number;        // Customer churn & market trust
}

export interface TechnicalRisk {
  id: string;
  title: string;
  cveId?: string;
  assetId: string;
  assetName: string;
  businessUnit: BusinessUnit;
  criticality: AssetCriticality;
  threatActor: string;
  threatVector: string;
  likelihoodAnnual: number; // Expected annual frequency, e.g. 0.45 events/yr
  singleLossExpectancyLakhs: number; // SLE (Total potential loss per event in Lakhs)
  ealLakhs: number; // Expected Annual Loss in Lakhs (Likelihood * SLE * (1 - ControlEff))
  riskScore: number; // 0 - 100
  severity: RiskSeverity;
  existingControls: string[];
  missingControls: string[];
  controlEffectiveness: number; // 0 - 100%
  source: 'Tenable Nessus' | 'CrowdStrike Falcon' | 'Wiz CSPM' | 'Splunk SIEM' | 'Okta IdP';
  owner: string;
  status: 'OPEN' | 'IN_REMEDIATION' | 'ACCEPTED';
  financialBreakdown: FinancialImpactBreakdown;
  recommendedAction: string;
  remediationCostLakhs: number;
  estimatedEalReductionLakhs: number;
  mappedInitiativeId?: string;
  regulatoryFrameworkTags: string[];
}

export interface SecurityInitiative {
  id: string;
  name: string;
  shortCode: string;
  description: string;
  costLakhs: number;
  riskReductionLakhs: number;
  affectedAssetIds: string[];
  affectedBUs: BusinessUnit[];
  rosiPercent: number; // ((RiskReduction - Cost) / Cost) * 100
  priority: 'P0_CRITICAL' | 'P1_HIGH' | 'P2_MEDIUM';
  category: 'Identity & Access' | 'Vulnerability Mgmt' | 'Endpoint Security' | 'Network Security' | 'Resilience & Backup' | 'SOC & Telemetry';
  implementationTimeWeeks: number;
  frameworkAlignment: string[];
  selectedByDefault?: boolean;
}

export interface WhatIfScenario {
  id: string;
  name: string;
  code: 'SCENARIO_A' | 'SCENARIO_B' | 'SCENARIO_C' | 'SCENARIO_D' | 'CUSTOM';
  description: string;
  hypothesis: string;
  baselineEalLakhs: number;
  simulatedEalLakhs: number;
  baselineVarLakhs: number;
  simulatedVarLakhs: number;
  baselineRiskScore: number;
  simulatedRiskScore: number;
  baselineControlCoverage: number;
  simulatedControlCoverage: number;
  deltaEalLakhs: number;
  deltaEalPercent: number;
  keyDrivers: string[];
  recommendedMitigation: string;
}

export interface ComplianceControl {
  id: string;
  title: string;
  domain: string;
  description: string;
  status: 'IMPLEMENTED' | 'PARTIAL' | 'MISSING';
  automatedEvidence: boolean;
  evidenceSource: string;
  evidenceSummary: string;
  lastVerified: string;
  associatedAssetIds: string[];
  associatedRiskIds: string[];
  potentialFineExposureLakhs: number;
}

export interface ComplianceDomain {
  name: string;
  code: string;
  score: number; // 0-100%
  controls: ComplianceControl[];
}

export interface ComplianceFramework {
  id: string;
  name: string;
  code: 'NIST_CSF' | 'ISO_27001' | 'CIS_CONTROLS' | 'RBI_CSF' | 'SEBI_CSCRF';
  version: string;
  jurisdiction: string;
  overallCoveragePercent: number;
  totalControls: number;
  implementedCount: number;
  partialCount: number;
  missingCount: number;
  evidenceFreshnessPercent: number;
  domains: ComplianceDomain[];
}

export interface DataSourceIntegration {
  id: string;
  name: string;
  category: 'Vulnerability Mgmt' | 'Endpoint Detection' | 'Identity & Access' | 'Cloud Security' | 'SIEM & SOC' | 'Asset CMDB' | 'Threat Intel';
  vendor: string;
  status: 'CONNECTED' | 'WARNING' | 'NOT_CONNECTED';
  lastSync: string;
  recordsIndexed: number;
  telemetryRate: string;
  healthMetrics: {
    latencyMs: number;
    errorRatePercent: number;
    uptimePercent: number;
  };
  details: string;
}

export interface AIQuickPrompt {
  id: string;
  question: string;
  category: 'Executive' | 'Prioritization' | 'ROI' | 'What-If' | 'Compliance';
  iconName: string;
}

export interface AIResponseMessage {
  id: string;
  sender: 'user' | 'assistant';
  timestamp: string;
  query?: string;
  summary: string;
  keyInsights: string[];
  financialImpactSummary?: {
    ealAtStakeLakhs?: number;
    potentialSavingsLakhs?: number;
    highRiskAssetCount?: number;
  };
  recommendedActions?: {
    label: string;
    actionType: 'NAVIGATE_OPTIMIZER' | 'NAVIGATE_SIMULATION' | 'INSPECT_RISK' | 'NAVIGATE_COMPLIANCE';
    payload?: any;
  }[];
  referencedRiskIds?: string[];
  referencedInitiativeIds?: string[];
}

export type NavigationTab =
  | 'dashboard'
  | 'risk-register'
  | 'ai-copilot'
  | 'optimizer'
  | 'simulation'
  | 'compliance'
  | 'settings';
