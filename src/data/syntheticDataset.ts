import type {
  Asset,
  TechnicalRisk,
  SecurityInitiative,
  WhatIfScenario,
  ComplianceFramework,
  DataSourceIntegration,
  AIQuickPrompt
} from '../types';

export const INITIAL_ASSETS: Asset[] = [
  {
    id: 'AST-001',
    name: 'Unified Payment Gateway Switch (UPI/IMPS)',
    category: 'Payment Switch',
    businessUnit: 'Payment Gateway',
    criticality: 'TIER_1_CRITICAL',
    dataClassification: 'PCI-DSS / Cardholder PII',
    ipOrHostname: '10.240.12.80 (pay-gw-prod-01)',
    owner: 'Arjun Mehta (VP Payments)',
    valueAtStakeLakhs: 4800, // ₹48 Cr
    activeThreatCount: 3,
  },
  {
    id: 'AST-002',
    name: 'Core Banking Ledger & Transaction DB',
    category: 'Core Banking Host',
    businessUnit: 'Core Banking',
    criticality: 'TIER_1_CRITICAL',
    dataClassification: 'Core Financial Ledger',
    ipOrHostname: '10.200.4.15 (cbs-db-cluster-node1)',
    owner: 'Vikram Joshi (Head of Core Banking Tech)',
    valueAtStakeLakhs: 7500, // ₹75 Cr
    activeThreatCount: 2,
  },
  {
    id: 'AST-003',
    name: 'Algorithmic Trading & Wealth API Gateway',
    category: 'API Gateway',
    businessUnit: 'Wealth & Trading',
    criticality: 'TIER_1_CRITICAL',
    dataClassification: 'Confidential Customer Data',
    ipOrHostname: '10.180.8.22 (wealth-api.bank.internal)',
    owner: 'Priya Nambiar (Director Wealth Tech)',
    valueAtStakeLakhs: 3200, // ₹32 Cr
    activeThreatCount: 2,
  },
  {
    id: 'AST-004',
    name: 'Customer Mobile Banking Backend Cluster',
    category: 'Cloud Workload',
    businessUnit: 'Digital Channels',
    criticality: 'TIER_1_CRITICAL',
    dataClassification: 'Confidential Customer Data',
    ipOrHostname: 'k8s-digital-prod-cluster.aws.ap-south-1',
    owner: 'Siddharth Roy (VP Digital Platforms)',
    valueAtStakeLakhs: 2400, // ₹24 Cr
    activeThreatCount: 2,
  },
  {
    id: 'AST-005',
    name: 'Enterprise Active Directory & Okta IdP Sync',
    category: 'Identity Provider',
    businessUnit: 'Corporate & HR',
    criticality: 'TIER_1_CRITICAL',
    dataClassification: 'Internal Operations',
    ipOrHostname: 'iam.corporate.internal / okta-tenant-prod',
    owner: 'Ramesh Sundaram (CISO / IAM Lead)',
    valueAtStakeLakhs: 1800, // ₹18 Cr
    activeThreatCount: 2,
  },
  {
    id: 'AST-006',
    name: 'Merchant Settlement & Reconciliation Engine',
    category: 'Database',
    businessUnit: 'Payment Gateway',
    criticality: 'TIER_2_HIGH',
    dataClassification: 'PCI-DSS / Cardholder PII',
    ipOrHostname: '10.240.16.54 (settle-db-prod)',
    owner: 'Ananya Gupta (Lead Architect, Merchant Ops)',
    valueAtStakeLakhs: 1200,
    activeThreatCount: 1,
  },
  {
    id: 'AST-007',
    name: 'Corporate HR & Employee Payroll Portal',
    category: 'Web Portal',
    businessUnit: 'Corporate & HR',
    criticality: 'TIER_3_MEDIUM',
    dataClassification: 'Internal Operations',
    ipOrHostname: 'payroll.internal.bank.com',
    owner: 'Sunil Rao (HR Tech Operations)',
    valueAtStakeLakhs: 450,
    activeThreatCount: 1,
  }
];

export const INITIAL_RISKS: TechnicalRisk[] = [
  {
    id: 'RISK-2024-001',
    title: 'Unauthenticated RCE in Payment Processing Gateway API',
    cveId: 'CVE-2024-3094 (Backdoored Dependency Vector)',
    assetId: 'AST-001',
    assetName: 'Unified Payment Gateway Switch (UPI/IMPS)',
    businessUnit: 'Payment Gateway',
    criticality: 'TIER_1_CRITICAL',
    threatActor: 'Financially-Motivated APT Group (APT38 / Lazarus clone)',
    threatVector: 'External Ingress API -> Dependency Supply-Chain Remote Code Execution',
    likelihoodAnnual: 0.62,
    singleLossExpectancyLakhs: 290.0,
    ealLakhs: 94.50,
    riskScore: 92,
    severity: 'CRITICAL',
    existingControls: ['WAF Edge Rule (Basic)', 'TLS 1.3 Terminated Ingress'],
    missingControls: ['Runtime Micro-segmentation', 'Zero-Trust API Token Verification', 'Hardware-backed MFA on Admin Ingress'],
    controlEffectiveness: 48,
    source: 'Tenable Nessus',
    owner: 'Arjun Mehta / AppSec Team',
    status: 'OPEN',
    financialBreakdown: {
      businessInterruptionLakhs: 130.0,
      dataBreachResponseLakhs: 45.0,
      regulatoryPenaltyLakhs: 75.0,
      reputationLossLakhs: 40.0
    },
    recommendedAction: 'Deploy Payment Environment Micro-segmentation & Enforce Runtime API Cryptographic Signing.',
    remediationCostLakhs: 15.0,
    estimatedEalReductionLakhs: 68.0,
    mappedInitiativeId: 'INIT-003',
    regulatoryFrameworkTags: ['RBI CSF Annex 1 (Payment Security)', 'PCI-DSS v4.0 Req 6.4', 'NIST CSF PR.AC-4']
  },
  {
    id: 'RISK-2024-002',
    title: 'Core Banking Oracle Database Missing Immutable Air-Gapped Backups',
    cveId: 'CWE-400 / Ransomware Vulnerability',
    assetId: 'AST-002',
    assetName: 'Core Banking Ledger & Transaction DB',
    businessUnit: 'Core Banking',
    criticality: 'TIER_1_CRITICAL',
    threatActor: 'LockBit 3.0 / Ransomware Syndicate',
    threatVector: 'Lateral Movement from Corporate Subnet -> Direct SAN Storage Encryption',
    likelihoodAnnual: 0.38,
    singleLossExpectancyLakhs: 420.0,
    ealLakhs: 58.20,
    riskScore: 86,
    severity: 'CRITICAL',
    existingControls: ['Daily Nightly Snapshots on SAN', 'Database Vault Access Restriction'],
    missingControls: ['Immutable WORM Object Storage Backup', 'Air-Gapped Cloud Replication', 'Instant Zero-Loss Failover'],
    controlEffectiveness: 63,
    source: 'Wiz CSPM',
    owner: 'Vikram Joshi / Infra Lead',
    status: 'IN_REMEDIATION',
    financialBreakdown: {
      businessInterruptionLakhs: 240.0,
      dataBreachResponseLakhs: 60.0,
      regulatoryPenaltyLakhs: 80.0,
      reputationLossLakhs: 40.0
    },
    recommendedAction: 'Provision Immutable S3-compatible Object Storage with automated air-gapped immutable replication.',
    remediationCostLakhs: 22.0,
    estimatedEalReductionLakhs: 44.0,
    mappedInitiativeId: 'INIT-005',
    regulatoryFrameworkTags: ['RBI IT Framework Sec 5.2', 'SEBI CSCRF Guideline 8 (Business Continuity)', 'ISO 27001 A.12.3.1']
  },
  {
    id: 'RISK-2024-003',
    title: 'MFA Bypass & Session Hijacking Risk on Cloud Management Consoles',
    cveId: 'CVE-2023-38545 (Session Hijack)',
    assetId: 'AST-005',
    assetName: 'Enterprise Active Directory & Okta IdP Sync',
    businessUnit: 'Corporate & HR',
    criticality: 'TIER_1_CRITICAL',
    threatActor: 'Credential Stuffing / Phishing Threat Group (0ktapus/Scattered Spider)',
    threatVector: 'SMS OTP Phishing -> Okta Admin Session Hijack -> AWS IAM Privilege Escalation',
    likelihoodAnnual: 0.55,
    singleLossExpectancyLakhs: 180.0,
    ealLakhs: 36.80,
    riskScore: 78,
    severity: 'HIGH',
    existingControls: ['SMS/Email OTP Based 2FA', 'Password Complexity Policies'],
    missingControls: ['FIDO2 / WebAuthn Hardware Keys', 'Conditional Access Context Checks', 'Privileged Access Management (PAM) Vaulting'],
    controlEffectiveness: 62,
    source: 'Okta IdP',
    owner: 'Ramesh Sundaram (IAM CISO)',
    status: 'OPEN',
    financialBreakdown: {
      businessInterruptionLakhs: 40.0,
      dataBreachResponseLakhs: 50.0,
      regulatoryPenaltyLakhs: 60.0,
      reputationLossLakhs: 30.0
    },
    recommendedAction: 'Enforce Universal Hardware-Backed FIDO2 MFA across all privileged cloud consoles and PAM accounts.',
    remediationCostLakhs: 15.0,
    estimatedEalReductionLakhs: 28.5,
    mappedInitiativeId: 'INIT-001',
    regulatoryFrameworkTags: ['SEBI CSCRF Mandate 3.1', 'NIST CSF PR.AC-1', 'CIS Control 6']
  },
  {
    id: 'RISK-2024-004',
    title: 'Outdated EDR Sensors on Wealth Management High-Frequency Trading Hosts',
    cveId: 'Agent Coverage Gap / Unmonitored Linux Daemons',
    assetId: 'AST-003',
    assetName: 'Algorithmic Trading & Wealth API Gateway',
    businessUnit: 'Wealth & Trading',
    criticality: 'TIER_1_CRITICAL',
    threatActor: 'Advanced Persistent Threat (Financial Espionage)',
    threatVector: 'Kernel-level Rootkit / In-memory Process Injection evading legacy agent',
    likelihoodAnnual: 0.40,
    singleLossExpectancyLakhs: 160.0,
    ealLakhs: 28.00,
    riskScore: 74,
    severity: 'HIGH',
    existingControls: ['Legacy Antivirus Definition Update', 'Host OS Syslog Forwarding'],
    missingControls: ['Next-Gen CrowdStrike Linux EDR Sensor', 'Kernel Integrity Monitoring (eBPF)', 'Automated Containment Isolator'],
    controlEffectiveness: 56,
    source: 'CrowdStrike Falcon',
    owner: 'Priya Nambiar / SecOps',
    status: 'OPEN',
    financialBreakdown: {
      businessInterruptionLakhs: 90.0,
      dataBreachResponseLakhs: 30.0,
      regulatoryPenaltyLakhs: 25.0,
      reputationLossLakhs: 15.0
    },
    recommendedAction: 'Expand Next-Gen EDR coverage across 100% of trading infrastructure with automated kernel detection.',
    remediationCostLakhs: 20.0,
    estimatedEalReductionLakhs: 22.0,
    mappedInitiativeId: 'INIT-004',
    regulatoryFrameworkTags: ['SEBI CSCRF Clause 4.2 (Endpoint Detection)', 'NIST CSF DE.CM-4', 'CIS Control 10']
  },
  {
    id: 'RISK-2024-005',
    title: 'Hardcoded API Secrets in Customer Mobile Banking Microservices Repo',
    cveId: 'CWE-798 (Hardcoded Credentials)',
    assetId: 'AST-004',
    assetName: 'Customer Mobile Banking Backend Cluster',
    businessUnit: 'Digital Channels',
    criticality: 'TIER_1_CRITICAL',
    threatActor: 'Malicious External Scrapers & Disgruntled Insiders',
    threatVector: 'Public/Partner Git Repo Exposure -> Backend JWT Signature Forgery',
    likelihoodAnnual: 0.45,
    singleLossExpectancyLakhs: 110.0,
    ealLakhs: 23.00,
    riskScore: 70,
    severity: 'HIGH',
    existingControls: ['Periodic Manual Code Review', 'Static Code Analysis (SonarQube)'],
    missingControls: ['Pre-commit Git Secrets Scanning', 'HashiCorp Vault Dynamic Secret Injection', 'Automated Daily Credential Rotation'],
    controlEffectiveness: 53,
    source: 'Tenable Nessus',
    owner: 'Siddharth Roy / DevSecOps',
    status: 'OPEN',
    financialBreakdown: {
      businessInterruptionLakhs: 35.0,
      dataBreachResponseLakhs: 35.0,
      regulatoryPenaltyLakhs: 25.0,
      reputationLossLakhs: 15.0
    },
    recommendedAction: 'Automate CI/CD Secret Scanning and integrate Dynamic Secrets Engine via Centralized Vault.',
    remediationCostLakhs: 10.0,
    estimatedEalReductionLakhs: 18.0,
    mappedInitiativeId: 'INIT-002',
    regulatoryFrameworkTags: ['RBI IT Circular Sec 4.4', 'ISO 27001 A.8.2.3', 'NIST CSF PR.DS-5']
  }
];

export const INITIAL_INITIATIVES: SecurityInitiative[] = [
  {
    id: 'INIT-001',
    name: 'Universal Hardware-Backed MFA (FIDO2 / PAM)',
    shortCode: 'MFA_PAM',
    description: 'Enforce hardware security tokens (YubiKey/FIDO2) and biometric WebAuthn across all 340+ privileged, cloud management, and core administrative accounts.',
    costLakhs: 15.0,
    riskReductionLakhs: 48.0,
    affectedAssetIds: ['AST-001', 'AST-002', 'AST-005'],
    affectedBUs: ['Corporate & HR', 'Payment Gateway', 'Core Banking'],
    rosiPercent: 220,
    priority: 'P0_CRITICAL',
    category: 'Identity & Access',
    implementationTimeWeeks: 4,
    frameworkAlignment: ['SEBI Mandate 3.1', 'NIST PR.AC-1', 'CIS Control 6', 'RBI CSF Annex 1'],
    selectedByDefault: true
  },
  {
    id: 'INIT-002',
    name: 'Automated Patching & Zero-Day Hardening Pipeline',
    shortCode: 'AUTO_PATCH',
    description: 'Deploy automated vulnerability remediation and dynamic container image hardening pipeline for Tier-1 production workloads with 24-hour SLA.',
    costLakhs: 18.0,
    riskReductionLakhs: 52.0,
    affectedAssetIds: ['AST-001', 'AST-004'],
    affectedBUs: ['Payment Gateway', 'Digital Channels'],
    rosiPercent: 188.8,
    priority: 'P0_CRITICAL',
    category: 'Vulnerability Mgmt',
    implementationTimeWeeks: 6,
    frameworkAlignment: ['RBI IT Framework Sec 4.4', 'CIS Control 7', 'NIST PR.IP-12'],
    selectedByDefault: true
  },
  {
    id: 'INIT-003',
    name: 'Payment Environment Micro-segmentation & Zero-Trust Ingress',
    shortCode: 'PAY_SEGMENT',
    description: 'Enforce deep packet inspection, zero-trust cryptographic mutual TLS (mTLS), and hypervisor-level micro-segmentation around payment switches.',
    costLakhs: 15.0,
    riskReductionLakhs: 42.0,
    affectedAssetIds: ['AST-001', 'AST-006'],
    affectedBUs: ['Payment Gateway'],
    rosiPercent: 180.0,
    priority: 'P0_CRITICAL',
    category: 'Network Security',
    implementationTimeWeeks: 5,
    frameworkAlignment: ['PCI-DSS v4.0 Req 1.3', 'RBI CSF Annex 1', 'NIST PR.AC-4'],
    selectedByDefault: true
  },
  {
    id: 'INIT-004',
    name: 'Next-Gen EDR Expansion & 24/7 Managed Threat Hunting',
    shortCode: 'EDR_EXPAND',
    description: 'Expand CrowdStrike Falcon sensor coverage from current 76% to 98% across all cloud nodes, trading engines, and core servers with MDR triage.',
    costLakhs: 20.0,
    riskReductionLakhs: 35.0,
    affectedAssetIds: ['AST-003', 'AST-004'],
    affectedBUs: ['Wealth & Trading', 'Digital Channels'],
    rosiPercent: 75.0,
    priority: 'P1_HIGH',
    category: 'Endpoint Security',
    implementationTimeWeeks: 3,
    frameworkAlignment: ['SEBI CSCRF Clause 4.2', 'CIS Control 10', 'NIST DE.CM-4'],
    selectedByDefault: false
  },
  {
    id: 'INIT-005',
    name: 'Immutable Air-Gapped Cloud Backups & Zero-Loss Recovery',
    shortCode: 'AIRGAP_BACKUP',
    description: 'Implement WORM-compliant immutable object storage with automated hourly verification, ensuring ransomware cannot encrypt or delete banking snapshots.',
    costLakhs: 22.0,
    riskReductionLakhs: 38.0,
    affectedAssetIds: ['AST-002'],
    affectedBUs: ['Core Banking'],
    rosiPercent: 72.7,
    priority: 'P1_HIGH',
    category: 'Resilience & Backup',
    implementationTimeWeeks: 8,
    frameworkAlignment: ['RBI IT Framework Sec 5.2', 'ISO 27001 A.12.3.1', 'SEBI CSCRF Guideline 8'],
    selectedByDefault: false
  },
  {
    id: 'INIT-006',
    name: '24/7 SIEM / SOC Telemetry Optimization & SOAR Playbooks',
    shortCode: 'SOC_SOAR',
    description: 'Ingest all cloud API logs, identity events, and endpoint telemetry into unified SIEM with automated incident response and containment playbooks.',
    costLakhs: 25.0,
    riskReductionLakhs: 30.0,
    affectedAssetIds: ['AST-001', 'AST-002', 'AST-003', 'AST-004', 'AST-005'],
    affectedBUs: ['Corporate & HR', 'Core Banking', 'Payment Gateway', 'Wealth & Trading'],
    rosiPercent: 20.0,
    priority: 'P2_MEDIUM',
    category: 'SOC & Telemetry',
    implementationTimeWeeks: 10,
    frameworkAlignment: ['NIST DE.AE-1', 'CIS Control 13', 'ISO 27001 A.16.1'],
    selectedByDefault: false
  }
];

export const PREDEFINED_SCENARIOS: WhatIfScenario[] = [
  {
    id: 'SCEN-001',
    name: 'Scenario A: Zero-Trust Hardware MFA across All Privileged Accounts',
    code: 'SCENARIO_A',
    description: 'Mandating hardware security keys (FIDO2) and conditional step-up authentication across all admin consoles.',
    hypothesis: 'Credential stuffing, phishing, and session hijacking risks on Tier-1 assets decrease by 85%.',
    baselineEalLakhs: 240.5,
    simulatedEalLakhs: 182.2,
    baselineVarLakhs: 585.0,
    simulatedVarLakhs: 444.0,
    baselineRiskScore: 72,
    simulatedRiskScore: 56,
    baselineControlCoverage: 76,
    simulatedControlCoverage: 91,
    deltaEalLakhs: -58.3,
    deltaEalPercent: -24.2,
    keyDrivers: [
      'Eliminates Okta console credential phishing vector',
      'Shields Cloud IAM escalation path',
      'Decreases probability of unauthorized payment switch modification'
    ],
    recommendedMitigation: 'Prioritize roll-out of YubiKeys for top 50 root administrators immediately.'
  },
  {
    id: 'SCEN-002',
    name: 'Scenario B: 30-Day Critical Vulnerability Patching Delay',
    code: 'SCENARIO_B',
    description: 'Simulating a real-world freeze or delay where critical CVEs remain unpatched in production for 30 additional days.',
    hypothesis: 'Threat actor exploitability window widens significantly, increasing attack frequency on exposed API endpoints.',
    baselineEalLakhs: 240.5,
    simulatedEalLakhs: 345.8,
    baselineVarLakhs: 585.0,
    simulatedVarLakhs: 842.0,
    baselineRiskScore: 72,
    simulatedRiskScore: 88,
    baselineControlCoverage: 76,
    simulatedControlCoverage: 62,
    deltaEalLakhs: +105.3,
    deltaEalPercent: +43.8,
    keyDrivers: [
      'CVE-2024-3094 exploitation probability spikes from 0.62 to 0.94',
      'Automated bot scanning discovers unprotected endpoints within 72 hours',
      'Potential regulatory non-compliance penalty under RBI Cyber Framework'
    ],
    recommendedMitigation: 'Implement emergency virtual patching rules on WAF and establish strict 48-hour emergency release gates.'
  },
  {
    id: 'SCEN-003',
    name: 'Scenario C: Next-Gen EDR Coverage Expanded to 95%+',
    code: 'SCENARIO_C',
    description: 'Deploying CrowdStrike EDR sensors across previously unmonitored container workloads and trading hosts.',
    hypothesis: 'Mean Time to Detect (MTTD) drops from 18 days to under 15 minutes, drastically lowering data breach impact.',
    baselineEalLakhs: 240.5,
    simulatedEalLakhs: 196.4,
    baselineVarLakhs: 585.0,
    simulatedVarLakhs: 478.0,
    baselineRiskScore: 72,
    simulatedRiskScore: 59,
    baselineControlCoverage: 76,
    simulatedControlCoverage: 95,
    deltaEalLakhs: -44.1,
    deltaEalPercent: -18.3,
    keyDrivers: [
      'Real-time automated containment stops lateral movement across subnets',
      'In-memory process injection detected on wealth trading nodes',
      'Reduces single loss expectancy across all Tier-1 hosts by ~25%'
    ],
    recommendedMitigation: 'Approve license extension for 450 server workloads.'
  },
  {
    id: 'SCEN-004',
    name: 'Scenario D: 40% Security Budget Reduction (Control Degradation)',
    code: 'SCENARIO_D',
    description: 'Simulating the financial risk consequences if annual security investment is reduced by ₹40 Lakhs.',
    hypothesis: 'Loss of 24/7 SOC monitoring, postponed upgrades, and degraded control effectiveness.',
    baselineEalLakhs: 240.5,
    simulatedEalLakhs: 395.0,
    baselineVarLakhs: 585.0,
    simulatedVarLakhs: 960.0,
    baselineRiskScore: 72,
    simulatedRiskScore: 91,
    baselineControlCoverage: 76,
    simulatedControlCoverage: 51,
    deltaEalLakhs: +154.5,
    deltaEalPercent: +64.2,
    keyDrivers: [
      'Savings of ₹40L creates an unhedged risk exposure increase of ₹1.54 Cr',
      'Negative net return: Company loses ₹3.86 in expected risk for every ₹1 saved',
      'High likelihood of regulatory audits triggering formal sanctions'
    ],
    recommendedMitigation: 'Present quantitative ROSI curve to board demonstrating that current budget is at the critical defense threshold.'
  }
];

export const COMPLIANCE_FRAMEWORKS: ComplianceFramework[] = [
  {
    id: 'FW-RBI',
    name: 'RBI Cyber Security Framework for Banks',
    code: 'RBI_CSF',
    version: 'Annex 1 & 2 (2024 Revisions)',
    jurisdiction: 'Reserve Bank of India (India)',
    overallCoveragePercent: 82,
    totalControls: 48,
    implementedCount: 39,
    partialCount: 6,
    missingCount: 3,
    evidenceFreshnessPercent: 94,
    domains: [
      {
        name: 'Payment & Switch Infrastructure Security',
        code: 'RBI-PAY',
        score: 75,
        controls: [
          {
            id: 'RBI-PAY-01',
            title: 'End-to-End Cryptographic Ingress Verification',
            domain: 'Payment & Switch Infrastructure Security',
            description: 'All payment switch messages and API calls must be cryptographically verified using HSM or mTLS.',
            status: 'PARTIAL',
            automatedEvidence: true,
            evidenceSource: 'Payment Switch Telemetry Feed',
            evidenceSummary: 'mTLS active on 88% of ingress endpoints. 3 legacy endpoints still using static token auth.',
            lastVerified: '2 hours ago',
            associatedAssetIds: ['AST-001'],
            associatedRiskIds: ['RISK-2024-001'],
            potentialFineExposureLakhs: 75.0
          },
          {
            id: 'RBI-PAY-02',
            title: 'Network Segmentation of Payment Zones',
            domain: 'Payment & Switch Infrastructure Security',
            description: 'Strict logical and physical micro-segmentation separating cardholder data environment from corporate networks.',
            status: 'PARTIAL',
            automatedEvidence: true,
            evidenceSource: 'Wiz CSPM & Palo Alto Firewall Config',
            evidenceSummary: 'Core segment isolated; however, cross-subnet monitoring alert indicates 2 open maintenance ports.',
            lastVerified: '1 day ago',
            associatedAssetIds: ['AST-001', 'AST-006'],
            associatedRiskIds: ['RISK-2024-001'],
            potentialFineExposureLakhs: 50.0
          }
        ]
      },
      {
        name: 'Continuous Cyber Risk & Incident Resilience',
        code: 'RBI-RES',
        score: 88,
        controls: [
          {
            id: 'RBI-RES-01',
            title: 'Immutable Data Backup and 2-Hour RTO Verification',
            domain: 'Continuous Cyber Risk & Incident Resilience',
            description: 'Core banking transactional logs must maintain immutable WORM backups with periodic automated recovery testing.',
            status: 'MISSING',
            automatedEvidence: true,
            evidenceSource: 'AWS S3 Glacier / SAN Backup Logs',
            evidenceSummary: 'Nightly SAN snapshots present, but true air-gapped immutable retention policy is unconfigured.',
            lastVerified: '4 hours ago',
            associatedAssetIds: ['AST-002'],
            associatedRiskIds: ['RISK-2024-002'],
            potentialFineExposureLakhs: 80.0
          }
        ]
      }
    ]
  },
  {
    id: 'FW-SEBI',
    name: 'SEBI Cybersecurity & Cyber Resilience Framework',
    code: 'SEBI_CSCRF',
    version: 'CSCRF v2.1 (2024 Mandate)',
    jurisdiction: 'Securities and Exchange Board of India',
    overallCoveragePercent: 78,
    totalControls: 42,
    implementedCount: 33,
    partialCount: 6,
    missingCount: 3,
    evidenceFreshnessPercent: 91,
    domains: [
      {
        name: 'Market Infrastructure & Algorithmic Trading Protection',
        code: 'SEBI-TRD',
        score: 72,
        controls: [
          {
            id: 'SEBI-TRD-01',
            title: 'Real-Time Endpoint Detection on Trading Engines',
            domain: 'Market Infrastructure & Algorithmic Trading Protection',
            description: '100% of trading execution servers must have continuous behavioral endpoint telemetry with sub-minute containment.',
            status: 'PARTIAL',
            automatedEvidence: true,
            evidenceSource: 'CrowdStrike Falcon API',
            evidenceSummary: 'Sensor coverage at 76%. 4 wealth API container hosts require agent upgrade.',
            lastVerified: '30 mins ago',
            associatedAssetIds: ['AST-003'],
            associatedRiskIds: ['RISK-2024-004'],
            potentialFineExposureLakhs: 40.0
          },
          {
            id: 'SEBI-TRD-02',
            title: 'Multi-Factor Hardware Token for Market Operators',
            domain: 'Market Infrastructure & Algorithmic Trading Protection',
            description: 'All dealer and trading operations consoles require FIDO2 / hardware token MFA enforcement.',
            status: 'IMPLEMENTED',
            automatedEvidence: true,
            evidenceSource: 'Okta Adaptive MFA Telemetry',
            evidenceSummary: 'FIDO2 WebAuthn enforced for 100% of trading terminals (218 active operators).',
            lastVerified: '10 mins ago',
            associatedAssetIds: ['AST-003', 'AST-005'],
            associatedRiskIds: ['RISK-2024-003'],
            potentialFineExposureLakhs: 0
          }
        ]
      }
    ]
  },
  {
    id: 'FW-NIST',
    name: 'NIST Cybersecurity Framework (CSF 2.0)',
    code: 'NIST_CSF',
    version: 'CSF 2.0 (Govern, Identify, Protect, Detect, Respond, Recover)',
    jurisdiction: 'Global Standard',
    overallCoveragePercent: 81,
    totalControls: 60,
    implementedCount: 49,
    partialCount: 8,
    missingCount: 3,
    evidenceFreshnessPercent: 96,
    domains: [
      {
        name: 'Protect: Identity Management & Access Control (PR.AA)',
        code: 'NIST-PR.AA',
        score: 84,
        controls: [
          {
            id: 'NIST-PR.AA-01',
            title: 'Privileged Access Management & Hardware MFA',
            domain: 'Protect: Identity Management & Access Control',
            description: 'Identities and credentials for authorized users are managed with robust contextual authentication.',
            status: 'PARTIAL',
            automatedEvidence: true,
            evidenceSource: 'Okta & CyberArk API',
            evidenceSummary: 'Privileged sessions logged; universal hardware key enforcement in progress (64% complete).',
            lastVerified: '1 hour ago',
            associatedAssetIds: ['AST-005'],
            associatedRiskIds: ['RISK-2024-003'],
            potentialFineExposureLakhs: 30.0
          }
        ]
      },
      {
        name: 'Detect: Continuous Monitoring (DE.CM)',
        code: 'NIST-DE.CM',
        score: 80,
        controls: [
          {
            id: 'NIST-DE.CM-01',
            title: 'Vulnerability and Configuration Telemetry',
            domain: 'Detect: Continuous Monitoring',
            description: 'Vulnerability scans and configuration checks are automated and continuously evaluated against asset criticality.',
            status: 'IMPLEMENTED',
            automatedEvidence: true,
            evidenceSource: 'Tenable Nessus & Wiz CSPM',
            evidenceSummary: 'Daily automated scans active across all 7 monitored Tier-1/2 clusters.',
            lastVerified: '15 mins ago',
            associatedAssetIds: ['AST-001', 'AST-002', 'AST-004'],
            associatedRiskIds: ['RISK-2024-001', 'RISK-2024-005'],
            potentialFineExposureLakhs: 0
          }
        ]
      }
    ]
  },
  {
    id: 'FW-ISO',
    name: 'ISO/IEC 27001:2022 Information Security',
    code: 'ISO_27001',
    version: '2022 Revision (Annex A Controls)',
    jurisdiction: 'International Standards Organization',
    overallCoveragePercent: 85,
    totalControls: 93,
    implementedCount: 79,
    partialCount: 11,
    missingCount: 3,
    evidenceFreshnessPercent: 92,
    domains: [
      {
        name: 'Technological Controls (A.8)',
        code: 'ISO-A8',
        score: 83,
        controls: [
          {
            id: 'ISO-A.8.2.3',
            title: 'Information Access Restriction & Secret Protection',
            domain: 'Technological Controls',
            description: 'Access to information and application system functions shall be restricted and credentials never hardcoded.',
            status: 'PARTIAL',
            automatedEvidence: true,
            evidenceSource: 'GitHub / GitLab Secret Scanner Telemetry',
            evidenceSummary: 'Secret scanning active on 42 repositories; 2 repositories flagged with unrotated dev tokens.',
            lastVerified: '3 hours ago',
            associatedAssetIds: ['AST-004'],
            associatedRiskIds: ['RISK-2024-005'],
            potentialFineExposureLakhs: 25.0
          }
        ]
      }
    ]
  },
  {
    id: 'FW-CIS',
    name: 'CIS Critical Security Controls v8',
    code: 'CIS_CONTROLS',
    version: 'Version 8 (Implementation Group 2/3)',
    jurisdiction: 'Center for Internet Security',
    overallCoveragePercent: 79,
    totalControls: 56,
    implementedCount: 44,
    partialCount: 9,
    missingCount: 3,
    evidenceFreshnessPercent: 95,
    domains: [
      {
        name: 'Control 7: Continuous Vulnerability Management',
        code: 'CIS-07',
        score: 76,
        controls: [
          {
            id: 'CIS-07.1',
            title: 'Establish and Maintain a Vulnerability Management Process',
            domain: 'Control 7: Continuous Vulnerability Management',
            description: 'Perform automated vulnerability scans and prioritize fixes based on financial impact.',
            status: 'IMPLEMENTED',
            automatedEvidence: true,
            evidenceSource: 'Tenable Connector',
            evidenceSummary: 'Integrated with Cypheris CRQ engine with automated EAL prioritization.',
            lastVerified: '12 mins ago',
            associatedAssetIds: ['AST-001', 'AST-002', 'AST-003'],
            associatedRiskIds: ['RISK-2024-001', 'RISK-2024-004'],
            potentialFineExposureLakhs: 0
          }
        ]
      }
    ]
  }
];

export const SIMULATED_DATA_SOURCES: DataSourceIntegration[] = [
  {
    id: 'SRC-001',
    name: 'Tenable Nessus Enterprise Vulnerability Scanner',
    category: 'Vulnerability Mgmt',
    vendor: 'Tenable Inc.',
    status: 'CONNECTED',
    lastSync: '4 minutes ago',
    recordsIndexed: 142,
    telemetryRate: '120 CVE evaluations / min',
    healthMetrics: {
      latencyMs: 124,
      errorRatePercent: 0.02,
      uptimePercent: 99.98
    },
    details: 'Connected via REST API v3. Active scanning enabled on subnets 10.240.0.0/16 and 10.200.0.0/16.'
  },
  {
    id: 'SRC-002',
    name: 'CrowdStrike Falcon Next-Gen EDR & XDR',
    category: 'Endpoint Detection',
    vendor: 'CrowdStrike Inc.',
    status: 'CONNECTED',
    lastSync: 'Just now (Streaming)',
    recordsIndexed: 1240,
    telemetryRate: '4,200 events / sec',
    healthMetrics: {
      latencyMs: 45,
      errorRatePercent: 0.00,
      uptimePercent: 100.00
    },
    details: 'Streaming telemetry sensor feed active on 1,240 Linux & Windows host instances.'
  },
  {
    id: 'SRC-003',
    name: 'Okta Workforce Identity Cloud & IAM',
    category: 'Identity & Access',
    vendor: 'Okta Inc.',
    status: 'WARNING',
    lastSync: '18 minutes ago',
    recordsIndexed: 340,
    telemetryRate: '18 auth requests / min',
    healthMetrics: {
      latencyMs: 380,
      errorRatePercent: 2.4,
      uptimePercent: 99.40
    },
    details: 'Warning: 34 service accounts flagged without hardware-backed MFA enforcement.'
  },
  {
    id: 'SRC-004',
    name: 'Wiz Cloud Security Posture Management (CSPM)',
    category: 'Cloud Security',
    vendor: 'Wiz Inc.',
    status: 'CONNECTED',
    lastSync: '12 minutes ago',
    recordsIndexed: 86,
    telemetryRate: 'Continuous Graph Crawl',
    healthMetrics: {
      latencyMs: 82,
      errorRatePercent: 0.05,
      uptimePercent: 99.95
    },
    details: 'Agentless graph connector inspecting AWS ap-south-1 (Mumbai) and Azure Central India.'
  },
  {
    id: 'SRC-005',
    name: 'Splunk Cloud SIEM & Enterprise Security',
    category: 'SIEM & SOC',
    vendor: 'Splunk Inc.',
    status: 'CONNECTED',
    lastSync: '2 minutes ago',
    recordsIndexed: 28400,
    telemetryRate: '6,800 EPS',
    healthMetrics: {
      latencyMs: 95,
      errorRatePercent: 0.01,
      uptimePercent: 99.99
    },
    details: 'HEC event streaming active across 14 enterprise log sources.'
  },
  {
    id: 'SRC-006',
    name: 'ServiceNow CMDB & Business Asset Inventory',
    category: 'Asset CMDB',
    vendor: 'ServiceNow',
    status: 'CONNECTED',
    lastSync: '1 hour ago',
    recordsIndexed: 340,
    telemetryRate: 'Batch Sync (Hourly)',
    healthMetrics: {
      latencyMs: 210,
      errorRatePercent: 0.00,
      uptimePercent: 99.90
    },
    details: 'Syncing asset business criticality ratings and application ownership metadata.'
  },
  {
    id: 'SRC-007',
    name: 'Mandiant / Recorded Future Threat Intelligence',
    category: 'Threat Intel',
    vendor: 'Recorded Future',
    status: 'CONNECTED',
    lastSync: '8 minutes ago',
    recordsIndexed: 5400,
    telemetryRate: 'Real-time IOC & CVE Feed',
    healthMetrics: {
      latencyMs: 140,
      errorRatePercent: 0.00,
      uptimePercent: 99.97
    },
    details: 'Synchronizing CISA KEV (Known Exploited Vulnerabilities) and dark-web ransomware telemetry.'
  }
];

export const AI_QUICK_PROMPTS: AIQuickPrompt[] = [
  {
    id: 'QP-01',
    question: 'What is our biggest financial cyber risk?',
    category: 'Executive',
    iconName: 'AlertTriangle'
  },
  {
    id: 'QP-02',
    question: 'Which vulnerabilities contribute most to expected losses?',
    category: 'Prioritization',
    iconName: 'Flame'
  },
  {
    id: 'QP-03',
    question: 'What should we fix first to maximize risk reduction?',
    category: 'ROI',
    iconName: 'TrendingUp'
  },
  {
    id: 'QP-04',
    question: 'Which business unit has the highest exposure?',
    category: 'Executive',
    iconName: 'Building'
  },
  {
    id: 'QP-05',
    question: 'What happens if we delay remediation by 30 days?',
    category: 'What-If',
    iconName: 'Clock'
  },
  {
    id: 'QP-06',
    question: 'What security control gives us the greatest ROSI?',
    category: 'ROI',
    iconName: 'Zap'
  }
];
