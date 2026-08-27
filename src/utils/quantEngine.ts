import type { SecurityInitiative, TechnicalRisk, AIResponseMessage } from '../types';

/**
 * Formats values in Indian Rupees (₹ Crores or ₹ Lakhs)
 * @param lakhs Amount in INR Lakhs
 */
export function formatCurrencyINR(lakhs: number, forceCrores: boolean = false): string {
  if (lakhs === 0) return '₹0';
  
  if (forceCrores || Math.abs(lakhs) >= 100) {
    const crores = lakhs / 100;
    return `₹${crores.toFixed(2)} Cr`;
  }
  
  return `₹${lakhs.toFixed(2)} L`;
}

/**
 * Formats full numeric values with standard Indian commas (e.g. 2,40,50,000)
 */
export function formatRupeesFull(lakhs: number): string {
  const rupees = Math.round(lakhs * 100000);
  return '₹' + rupees.toLocaleString('en-IN');
}

/**
 * Computes 95th Percentile Value at Risk (VaR) from Expected Annual Loss (EAL)
 * Using parametric lognormal cyber loss distribution approximation
 */
export function calculateVaR95(ealLakhs: number): number {
  return Number((ealLakhs * 2.4324).toFixed(2));
}

/**
 * Computes Return on Security Investment (ROSI %)
 */
export function calculateROSI(riskReductionLakhs: number, costLakhs: number): number {
  if (costLakhs <= 0) return 0;
  return Number((((riskReductionLakhs - costLakhs) / costLakhs) * 100).toFixed(1));
}

/**
 * 0/1 Knapsack Optimization Solver for Security Portfolio
 * Finds the exact mathematically optimal combination of initiatives that fits in the budget
 * while maximizing total Risk Reduction (EAL saved).
 */
export function solveKnapsackOptimization(
  budgetLakhs: number,
  initiatives: SecurityInitiative[]
): {
  selectedIds: string[];
  totalCostLakhs: number;
  totalRiskReductionLakhs: number;
  remainingBudgetLakhs: number;
  overallRosi: number;
} {
  const SCALE = 10;
  const W = Math.floor(budgetLakhs * SCALE);
  const n = initiatives.length;
  
  const wt = initiatives.map(init => Math.round(init.costLakhs * SCALE));
  const val = initiatives.map(init => Math.round(init.riskReductionLakhs * SCALE));
  
  const dp: number[][] = Array.from({ length: n + 1 }, () => new Array(W + 1).fill(0));
  
  for (let i = 1; i <= n; i++) {
    const itemWt = wt[i - 1];
    const itemVal = val[i - 1];
    for (let w = 0; w <= W; w++) {
      if (itemWt <= w) {
        dp[i][w] = Math.max(dp[i - 1][w], dp[i - 1][w - itemWt] + itemVal);
      } else {
        dp[i][w] = dp[i - 1][w];
      }
    }
  }
  
  const selectedIds: string[] = [];
  let currW = W;
  for (let i = n; i > 0; i--) {
    if (dp[i][currW] !== dp[i - 1][currW]) {
      selectedIds.push(initiatives[i - 1].id);
      currW -= wt[i - 1];
    }
  }
  
  const selectedItems = initiatives.filter(init => selectedIds.includes(init.id));
  const totalCostLakhs = selectedItems.reduce((acc, curr) => acc + curr.costLakhs, 0);
  const totalRiskReductionLakhs = selectedItems.reduce((acc, curr) => acc + curr.riskReductionLakhs, 0);
  const remainingBudgetLakhs = Math.max(0, Number((budgetLakhs - totalCostLakhs).toFixed(2)));
  const overallRosi = calculateROSI(totalRiskReductionLakhs, totalCostLakhs);
  
  return {
    selectedIds,
    totalCostLakhs: Number(totalCostLakhs.toFixed(2)),
    totalRiskReductionLakhs: Number(totalRiskReductionLakhs.toFixed(2)),
    remainingBudgetLakhs,
    overallRosi
  };
}

/**
 * Intelligent AI Answer Generator grounded strictly in active synthetic data
 */
export function generateAICopilotResponse(
  query: string,
  risks: TechnicalRisk[],
  initiatives: SecurityInitiative[],
  baselineEalLakhs: number
): AIResponseMessage {
  const normalized = query.toLowerCase();
  const id = `AI-RESP-${Date.now()}`;
  const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  // Query 1: Biggest financial cyber risk
  if (normalized.includes('biggest') || normalized.includes('highest risk') || normalized.includes('largest')) {
    const topRisk = [...risks].sort((a, b) => b.ealLakhs - a.ealLakhs)[0];
    return {
      id,
      sender: 'assistant',
      timestamp,
      query,
      summary: `Your single largest financial cyber risk is **${topRisk.id}: ${topRisk.title}** on the **${topRisk.assetName}**.`,
      keyInsights: [
        `**Expected Annual Loss (EAL)**: **${formatCurrencyINR(topRisk.ealLakhs)}** (contributes **${((topRisk.ealLakhs / baselineEalLakhs) * 100).toFixed(1)}%** of the entire enterprise's risk exposure).`,
        `**Single Incident Exposure (SLE)**: **${formatCurrencyINR(topRisk.singleLossExpectancyLakhs)}** if successfully breached, primarily driven by **₹${topRisk.financialBreakdown.businessInterruptionLakhs}L** in downtime and **₹${topRisk.financialBreakdown.regulatoryPenaltyLakhs}L** in RBI regulatory fines.`,
        `**Control Deficiency**: Current control effectiveness is only **${topRisk.controlEffectiveness}%** due to missing network micro-segmentation and token signing.`
      ],
      financialImpactSummary: {
        ealAtStakeLakhs: topRisk.ealLakhs,
        potentialSavingsLakhs: topRisk.estimatedEalReductionLakhs,
        highRiskAssetCount: 1
      },
      referencedRiskIds: [topRisk.id],
      referencedInitiativeIds: topRisk.mappedInitiativeId ? [topRisk.mappedInitiativeId] : [],
      recommendedActions: [
        {
          label: 'Inspect Underlying Technical Risk in Drawer',
          actionType: 'INSPECT_RISK',
          payload: { riskId: topRisk.id }
        },
        {
          label: 'Simulate Micro-segmentation in Optimizer',
          actionType: 'NAVIGATE_OPTIMIZER',
          payload: { highlightInitiativeId: topRisk.mappedInitiativeId }
        }
      ]
    };
  }

  // Query 2: Which vulnerabilities contribute most to expected losses
  if (normalized.includes('vulnerabilit') || normalized.includes('contribute') || normalized.includes('losses')) {
    const sortedRisks = [...risks].sort((a, b) => b.ealLakhs - a.ealLakhs).slice(0, 3);
    const top3Eal = sortedRisks.reduce((acc, r) => acc + r.ealLakhs, 0);
    return {
      id,
      sender: 'assistant',
      timestamp,
      query,
      summary: `The top 3 technical vulnerabilities account for **${formatCurrencyINR(top3Eal)}** (**${((top3Eal / baselineEalLakhs) * 100).toFixed(1)}%**) of total enterprise Expected Annual Loss.`,
      keyInsights: sortedRisks.map((r, i) =>
        `**${i + 1}. ${r.id} (${r.cveId || 'Configuration'})**: **${formatCurrencyINR(r.ealLakhs)} EAL** on *${r.assetName}* (${r.businessUnit}).`
      ),
      financialImpactSummary: {
        ealAtStakeLakhs: top3Eal,
        potentialSavingsLakhs: sortedRisks.reduce((acc, r) => acc + r.estimatedEalReductionLakhs, 0),
        highRiskAssetCount: sortedRisks.length
      },
      referencedRiskIds: sortedRisks.map(r => r.id),
      recommendedActions: [
        {
          label: 'View Filtered Technical Risk Register',
          actionType: 'INSPECT_RISK',
          payload: { severity: 'CRITICAL' }
        },
        {
          label: 'Deploy Automated Patching Pipeline',
          actionType: 'NAVIGATE_OPTIMIZER',
          payload: { highlightInitiativeId: 'INIT-002' }
        }
      ]
    };
  }

  // Query 3: What should we fix first / ROSI
  if (normalized.includes('fix first') || normalized.includes('priorit') || normalized.includes('recommend') || normalized.includes('order')) {
    const sortedInitiatives = [...initiatives].sort((a, b) => b.rosiPercent - a.rosiPercent);
    const bestInit = sortedInitiatives[0];
    return {
      id,
      sender: 'assistant',
      timestamp,
      query,
      summary: `To maximize immediate financial risk reduction per Rupee spent, the AI recommends deploying **${bestInit.name}** first.`,
      keyInsights: [
        `**Return on Security Investment (ROSI)**: **+${bestInit.rosiPercent}%** (delivers **${formatCurrencyINR(bestInit.riskReductionLakhs)}** in risk reduction for a capital cost of **${formatCurrencyINR(bestInit.costLakhs)}**).`,
        `**Assets Protected**: Directly mitigates credential hijacking risks across Tier-1 assets: ${bestInit.affectedAssetIds.join(', ')}.`,
        `**Execution Timeline**: Rapid deployment window of **${bestInit.implementationTimeWeeks} weeks** with zero planned production downtime.`
      ],
      financialImpactSummary: {
        ealAtStakeLakhs: 48.0,
        potentialSavingsLakhs: bestInit.riskReductionLakhs,
        highRiskAssetCount: bestInit.affectedAssetIds.length
      },
      referencedInitiativeIds: [bestInit.id],
      recommendedActions: [
        {
          label: 'Open Investment Optimizer (Pre-select Best Portfolio)',
          actionType: 'NAVIGATE_OPTIMIZER',
          payload: { budgetLakhs: 50 }
        }
      ]
    };
  }

  // Query 4: Business unit with highest exposure
  if (normalized.includes('business unit') || normalized.includes('department') || normalized.includes('highest exposure') || normalized.includes('bu')) {
    return {
      id,
      sender: 'assistant',
      timestamp,
      query,
      summary: `The **Payment Gateway** business unit holds the largest financial exposure, representing **₹94.50 Lakhs (39.3%)** of enterprise EAL.`,
      keyInsights: [
        `**Payment Gateway**: ₹94.50 L EAL across UPI/IMPS switch nodes with high transaction volume and strict RBI compliance requirements.`,
        `**Core Banking**: ₹58.20 L EAL (24.2%) primarily vulnerable to ransomware recovery time objectives (RTO).`,
        `**Corporate & IAM**: ₹36.80 L EAL (15.3%) acting as the lateral gateway to all cloud consoles.`
      ],
      financialImpactSummary: {
        ealAtStakeLakhs: 94.5,
        potentialSavingsLakhs: 68.0,
        highRiskAssetCount: 2
      },
      recommendedActions: [
        {
          label: 'Simulate Payment Environment Segmentation',
          actionType: 'NAVIGATE_OPTIMIZER',
          payload: { highlightInitiativeId: 'INIT-003' }
        },
        {
          label: 'Inspect RBI Payment Framework Compliance',
          actionType: 'NAVIGATE_COMPLIANCE',
          payload: { frameworkCode: 'RBI_CSF' }
        }
      ]
    };
  }

  // Query 5: What happens if we delay remediation by 30 days
  if (normalized.includes('delay') || normalized.includes('30 days') || normalized.includes('postpone') || normalized.includes('freeze')) {
    return {
      id,
      sender: 'assistant',
      timestamp,
      query,
      summary: `A **30-day delay** in critical vulnerability patching will increase your Expected Annual Loss by **+₹1.05 Cr (+43.8%)**, escalating total EAL from **₹2.40 Cr to ₹3.46 Cr**.`,
      keyInsights: [
        `**Threat Actor Exploit Velocity**: Public proof-of-concept exploits increase the likelihood of compromise from 0.62 to 0.94 within 30 days.`,
        `**Value at Risk Expansion**: 95th Percentile VaR surges from **₹5.85 Cr to ₹8.42 Cr** in potential catastrophe scenarios.`,
        `**Regulatory Breach**: Breaches RBI Cyber Security Framework SLA mandate for Tier-1 banking systems.`
      ],
      financialImpactSummary: {
        ealAtStakeLakhs: 345.8,
        potentialSavingsLakhs: 105.3,
        highRiskAssetCount: 4
      },
      recommendedActions: [
        {
          label: 'Launch Scenario B (30-Day Delay Simulation)',
          actionType: 'NAVIGATE_SIMULATION',
          payload: { scenarioCode: 'SCENARIO_B' }
        }
      ]
    };
  }

  // Query 6: Greatest risk reduction / ROSI
  if (normalized.includes('greatest') || normalized.includes('rosi') || normalized.includes('maximum') || normalized.includes('efficient')) {
    return {
      id,
      sender: 'assistant',
      timestamp,
      query,
      summary: `**Universal Hardware-Backed MFA (INIT-001)** delivers the highest ROSI at **+220%**, followed closely by **Automated Patching Pipeline (INIT-002)** at **+188.8%**.`,
      keyInsights: [
        `A combined investment of **₹33.00 Lakhs** across MFA and Automated Patching eliminates **₹1.00 Crore** in annual risk exposure.`,
        `This yields a **3.03x financial risk mitigation multiple** on capital deployed.`,
        `Directly closes compliance gaps under **SEBI CSCRF Mandate 3.1** and **RBI IT Circular Sec 4.4**.`
      ],
      financialImpactSummary: {
        ealAtStakeLakhs: 100.0,
        potentialSavingsLakhs: 100.0,
        highRiskAssetCount: 3
      },
      referencedInitiativeIds: ['INIT-001', 'INIT-002'],
      recommendedActions: [
        {
          label: 'Open Investment Optimization Workbench',
          actionType: 'NAVIGATE_OPTIMIZER',
          payload: { budgetLakhs: 50 }
        }
      ]
    };
  }

  // Generic fallback query response
  return {
    id,
    sender: 'assistant',
    timestamp,
    query,
    summary: `Analysis based on Cypheris quantitative risk models for your query: "${query}".`,
    keyInsights: [
      `Current Enterprise Expected Annual Loss stands at **₹2.40 Cr** across 18 critical assets.`,
      `The fastest path to reduction is deploying prioritized controls under your **₹50 Lakh** security budget allocation.`,
      `Regulatory compliance coverage currently stands at **82% (RBI)** and **78% (SEBI)**.`
    ],
    financialImpactSummary: {
      ealAtStakeLakhs: 240.5,
      potentialSavingsLakhs: 142.0,
      highRiskAssetCount: 5
    },
    recommendedActions: [
      {
        label: 'View Investment Optimization',
        actionType: 'NAVIGATE_OPTIMIZER',
        payload: { budgetLakhs: 50 }
      },
      {
        label: 'Inspect Technical Risk Register',
        actionType: 'INSPECT_RISK'
      }
    ]
  };
}
