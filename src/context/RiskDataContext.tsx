import React, { createContext, useContext, useState, useMemo } from 'react';
import type {
  Asset,
  TechnicalRisk,
  SecurityInitiative,
  WhatIfScenario,
  ComplianceFramework,
  DataSourceIntegration,
  NavigationTab,
  AIResponseMessage
} from '../types';
import {
  INITIAL_ASSETS,
  INITIAL_RISKS,
  INITIAL_INITIATIVES,
  PREDEFINED_SCENARIOS,
  COMPLIANCE_FRAMEWORKS,
  SIMULATED_DATA_SOURCES
} from '../data/syntheticDataset';
import {
  solveKnapsackOptimization,
  calculateVaR95,
  generateAICopilotResponse
} from '../utils/quantEngine';

interface RiskDataContextType {
  // Navigation
  activeTab: NavigationTab;
  setActiveTab: (tab: NavigationTab) => void;

  // Datasets
  assets: Asset[];
  risks: TechnicalRisk[];
  initiatives: SecurityInitiative[];
  scenarios: WhatIfScenario[];
  complianceFrameworks: ComplianceFramework[];
  dataSources: DataSourceIntegration[];

  // Selected Risk Inspection Drawer
  selectedRisk: TechnicalRisk | null;
  setSelectedRisk: (risk: TechnicalRisk | null) => void;
  openRiskById: (id: string) => void;

  // Investment Optimization State
  budgetLakhs: number;
  setBudgetLakhs: (budget: number) => void;
  selectedInitiativeIds: string[];
  toggleInitiative: (id: string) => void;
  applyOptimizedPortfolio: () => void;
  clearSelectedInitiatives: () => void;
  optimizerMetrics: {
    totalCostLakhs: number;
    totalRiskReductionLakhs: number;
    residualEalLakhs: number;
    residualVarLakhs: number;
    remainingBudgetLakhs: number;
    portfolioRosi: number;
    optimalSelectedIds: string[];
  };

  // What-If Simulation State
  activeScenarioCode: string;
  setActiveScenarioCode: (code: string) => void;
  customSimulation: {
    likelihoodMultiplier: number;
    patchDelayDays: number;
    controlDegradationPercent: number;
    edrCoveragePercent: number;
  };
  setCustomSimulation: React.Dispatch<React.SetStateAction<{
    likelihoodMultiplier: number;
    patchDelayDays: number;
    controlDegradationPercent: number;
    edrCoveragePercent: number;
  }>>;
  currentSimulationResult: {
    simulatedEalLakhs: number;
    simulatedVarLakhs: number;
    simulatedRiskScore: number;
    simulatedControlCoverage: number;
    deltaEalLakhs: number;
    deltaEalPercent: number;
  };

  // Compliance State
  selectedFrameworkId: string;
  setSelectedFrameworkId: (id: string) => void;

  // AI Decision Support State
  aiChatHistory: AIResponseMessage[];
  sendAIQuery: (query: string) => void;
  clearAIChat: () => void;

  // Settings & Presets
  syncDataSource: (id: string) => void;
  loadPreset: (presetName: string) => void;
  resetAllData: () => void;

  // Executive Baseline Metrics
  baselineEalLakhs: number;
  baselineVarLakhs: number;
  enterpriseRiskScore: number;
  controlCoveragePercent: number;
  criticalAssetCount: number;
}

const RiskDataContext = createContext<RiskDataContextType | undefined>(undefined);

export const RiskDataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Navigation
  const [activeTab, setActiveTab] = useState<NavigationTab>('dashboard');

  // Core Data
  const [assets, setAssets] = useState<Asset[]>(INITIAL_ASSETS);
  const [risks, setRisks] = useState<TechnicalRisk[]>(INITIAL_RISKS);
  const [initiatives, setInitiatives] = useState<SecurityInitiative[]>(INITIAL_INITIATIVES);
  const [scenarios] = useState<WhatIfScenario[]>(PREDEFINED_SCENARIOS);
  const [complianceFrameworks, setComplianceFrameworks] = useState<ComplianceFramework[]>(COMPLIANCE_FRAMEWORKS);
  const [dataSources, setDataSources] = useState<DataSourceIntegration[]>(SIMULATED_DATA_SOURCES);

  // Selected Risk Drawer
  const [selectedRisk, setSelectedRisk] = useState<TechnicalRisk | null>(null);

  // Optimization State
  const [budgetLakhs, setBudgetLakhs] = useState<number>(50.0);
  const [selectedInitiativeIds, setSelectedInitiativeIds] = useState<string[]>(['INIT-001', 'INIT-002', 'INIT-003']);

  // Simulation State
  const [activeScenarioCode, setActiveScenarioCode] = useState<string>('SCENARIO_A');
  const [customSimulation, setCustomSimulation] = useState({
    likelihoodMultiplier: 1.0,
    patchDelayDays: 0,
    controlDegradationPercent: 0,
    edrCoveragePercent: 76
  });

  // Compliance Framework Selection
  const [selectedFrameworkId, setSelectedFrameworkId] = useState<string>('FW-RBI');

  // AI Decision Support State
  const [aiChatHistory, setAiChatHistory] = useState<AIResponseMessage[]>([
    {
      id: 'AI-INIT-01',
      sender: 'assistant',
      timestamp: '10:00 AM',
      summary: 'Welcome to **Cypheris AI Decision Support**. I am continuously monitoring your technical risk telemetry, control coverage, and financial exposure.',
      keyInsights: [
        'Enterprise Expected Annual Loss (EAL) is currently **₹2.40 Cr** with **₹5.85 Cr VaR (95%)**.',
        '**Payment Gateway** represents the highest immediate loss contributor (**₹94.50 L EAL**).',
        'Deploying recommended Tier-1 controls under your ₹50L budget can reduce exposure by **₹1.42 Cr (+195.8% ROSI)**.'
      ],
      financialImpactSummary: {
        ealAtStakeLakhs: 240.5,
        potentialSavingsLakhs: 142.0,
        highRiskAssetCount: 5
      },
      recommendedActions: [
        {
          label: 'What is our biggest financial cyber risk?',
          actionType: 'INSPECT_RISK',
          payload: { query: 'What is our biggest financial cyber risk?' }
        },
        {
          label: 'View Optimized ₹50L Portfolio',
          actionType: 'NAVIGATE_OPTIMIZER',
          payload: { budgetLakhs: 50 }
        }
      ]
    }
  ]);

  // Baseline Calculated Metrics
  const baselineEalLakhs = useMemo(() => {
    return Number(risks.reduce((acc, r) => acc + r.ealLakhs, 0).toFixed(2));
  }, [risks]);

  const baselineVarLakhs = useMemo(() => {
    return calculateVaR95(baselineEalLakhs);
  }, [baselineEalLakhs]);

  const enterpriseRiskScore = 72;
  const controlCoveragePercent = 76;
  const criticalAssetCount = 18;

  // Knapsack Optimizer Dynamic Calculation
  const optimizerMetrics = useMemo(() => {
    const knapsackResult = solveKnapsackOptimization(budgetLakhs, initiatives);
    
    // Calculate metrics for currently selected initiatives
    const activeSelected = initiatives.filter(init => selectedInitiativeIds.includes(init.id));
    const totalCostLakhs = Number(activeSelected.reduce((acc, curr) => acc + curr.costLakhs, 0).toFixed(2));
    const totalRiskReductionLakhs = Number(activeSelected.reduce((acc, curr) => acc + curr.riskReductionLakhs, 0).toFixed(2));
    const residualEalLakhs = Math.max(20, Number((baselineEalLakhs - totalRiskReductionLakhs).toFixed(2)));
    const residualVarLakhs = calculateVaR95(residualEalLakhs);
    const remainingBudgetLakhs = Math.max(0, Number((budgetLakhs - totalCostLakhs).toFixed(2)));
    const portfolioRosi = totalCostLakhs > 0 ? Number((((totalRiskReductionLakhs - totalCostLakhs) / totalCostLakhs) * 100).toFixed(1)) : 0;

    return {
      totalCostLakhs,
      totalRiskReductionLakhs,
      residualEalLakhs,
      residualVarLakhs,
      remainingBudgetLakhs,
      portfolioRosi,
      optimalSelectedIds: knapsackResult.selectedIds
    };
  }, [budgetLakhs, initiatives, selectedInitiativeIds, baselineEalLakhs]);

  const toggleInitiative = (id: string) => {
    setSelectedInitiativeIds(prev =>
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  const applyOptimizedPortfolio = () => {
    const optimal = solveKnapsackOptimization(budgetLakhs, initiatives);
    setSelectedInitiativeIds(optimal.selectedIds);
  };

  const clearSelectedInitiatives = () => {
    setSelectedInitiativeIds([]);
  };

  // What-If Simulation Dynamic Computations
  const currentSimulationResult = useMemo(() => {
    const preset = scenarios.find(s => s.code === activeScenarioCode);
    if (preset) {
      return {
        simulatedEalLakhs: preset.simulatedEalLakhs,
        simulatedVarLakhs: preset.simulatedVarLakhs,
        simulatedRiskScore: preset.simulatedRiskScore,
        simulatedControlCoverage: preset.simulatedControlCoverage,
        deltaEalLakhs: preset.deltaEalLakhs,
        deltaEalPercent: preset.deltaEalPercent
      };
    }

    // Custom Simulation calculation
    const delayImpact = customSimulation.patchDelayDays * 2.8;
    const degradationImpact = (customSimulation.controlDegradationPercent / 100) * 120.0;
    const edrGain = ((customSimulation.edrCoveragePercent - 76) / 20) * 35.0;

    const simulatedEal = Number(Math.max(40, (baselineEalLakhs * customSimulation.likelihoodMultiplier) + delayImpact + degradationImpact - edrGain).toFixed(2));
    const deltaEalLakhs = Number((simulatedEal - baselineEalLakhs).toFixed(2));
    const deltaEalPercent = Number(((deltaEalLakhs / baselineEalLakhs) * 100).toFixed(1));
    const simulatedVarLakhs = calculateVaR95(simulatedEal);
    const simulatedRiskScore = Math.min(99, Math.max(20, Math.round(enterpriseRiskScore + (deltaEalPercent / 2.5))));
    const simulatedControlCoverage = Math.min(99, Math.max(30, Math.round(customSimulation.edrCoveragePercent - (customSimulation.controlDegradationPercent * 0.4))));

    return {
      simulatedEalLakhs: simulatedEal,
      simulatedVarLakhs: simulatedVarLakhs,
      simulatedRiskScore,
      simulatedControlCoverage,
      deltaEalLakhs,
      deltaEalPercent
    };
  }, [activeScenarioCode, scenarios, baselineEalLakhs, customSimulation, enterpriseRiskScore]);

  // AI Decision Query Dispatcher
  const sendAIQuery = (query: string) => {
    const userMsg: AIResponseMessage = {
      id: `USR-${Date.now()}`,
      sender: 'user',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      query,
      summary: query,
      keyInsights: []
    };

    const assistantMsg = generateAICopilotResponse(query, risks, initiatives, baselineEalLakhs);

    setAiChatHistory(prev => [...prev, userMsg, assistantMsg]);
  };

  const clearAIChat = () => {
    setAiChatHistory([]);
  };

  const openRiskById = (id: string) => {
    const r = risks.find(item => item.id === id);
    if (r) {
      setSelectedRisk(r);
    }
  };

  const syncDataSource = (id: string) => {
    setDataSources(prev =>
      prev.map(ds => (ds.id === id ? { ...ds, lastSync: 'Just now', status: 'CONNECTED' } : ds))
    );
  };

  const loadPreset = (presetName: string) => {
    if (presetName === 'Healthcare Hospital Network') {
      setBudgetLakhs(40);
      setSelectedInitiativeIds(['INIT-001', 'INIT-005']);
    } else {
      setBudgetLakhs(50);
      setSelectedInitiativeIds(['INIT-001', 'INIT-002', 'INIT-003']);
    }
  };

  const resetAllData = () => {
    setAssets(INITIAL_ASSETS);
    setRisks(INITIAL_RISKS);
    setInitiatives(INITIAL_INITIATIVES);
    setComplianceFrameworks(COMPLIANCE_FRAMEWORKS);
    setDataSources(SIMULATED_DATA_SOURCES);
    setBudgetLakhs(50.0);
    setSelectedInitiativeIds(['INIT-001', 'INIT-002', 'INIT-003']);
    setActiveScenarioCode('SCENARIO_A');
    setSelectedRisk(null);
  };

  return (
    <RiskDataContext.Provider
      value={{
        activeTab,
        setActiveTab,
        assets,
        risks,
        initiatives,
        scenarios,
        complianceFrameworks,
        dataSources,
        selectedRisk,
        setSelectedRisk,
        openRiskById,
        budgetLakhs,
        setBudgetLakhs,
        selectedInitiativeIds,
        toggleInitiative,
        applyOptimizedPortfolio,
        clearSelectedInitiatives,
        optimizerMetrics,
        activeScenarioCode,
        setActiveScenarioCode,
        customSimulation,
        setCustomSimulation,
        currentSimulationResult,
        selectedFrameworkId,
        setSelectedFrameworkId,
        aiChatHistory,
        sendAIQuery,
        clearAIChat,
        syncDataSource,
        loadPreset,
        resetAllData,
        baselineEalLakhs,
        baselineVarLakhs,
        enterpriseRiskScore,
        controlCoveragePercent,
        criticalAssetCount
      }}
    >
      {children}
    </RiskDataContext.Provider>
  );
};

export const useRiskData = () => {
  const context = useContext(RiskDataContext);
  if (!context) {
    throw new Error('useRiskData must be used within a RiskDataProvider');
  }
  return context;
};
