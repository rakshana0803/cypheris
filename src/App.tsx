import React from 'react';
import { RiskDataProvider, useRiskData } from './context/RiskDataContext';
import { Sidebar } from './components/common/Sidebar';
import { Header } from './components/common/Header';
import { DisclaimerBanner } from './components/common/DisclaimerBanner';
import { RiskInspectionDrawer } from './components/common/RiskInspectionDrawer';

import { ExecutiveDashboard } from './components/dashboard/ExecutiveDashboard';
import { TechnicalRiskRegister } from './components/risk-register/TechnicalRiskRegister';
import { AICopilotWorkbench } from './components/ai-copilot/AICopilotWorkbench';
import { InvestmentOptimizer } from './components/optimizer/InvestmentOptimizer';
import { WhatIfSimulation } from './components/simulation/WhatIfSimulation';
import { ComplianceVault } from './components/compliance/ComplianceVault';
import { SettingsDataSources } from './components/settings/SettingsDataSources';

const MainLayout: React.FC = () => {
  const { activeTab } = useRiskData();

  const getPageInfo = () => {
    switch (activeTab) {
      case 'dashboard':
        return {
          title: 'Executive Risk Dashboard',
          subtitle: 'Continuous Cyber Risk Quantification & Expected Annual Loss Metrics'
        };
      case 'risk-register':
        return {
          title: 'Technical Cyber Risk Register',
          subtitle: 'Asset Criticality, Vulnerabilities, and Single Loss Expectancy'
        };
      case 'ai-copilot':
        return {
          title: 'AI Decision Support (CyberRisk Copilot)',
          subtitle: 'Contextual AI Grounded in Quantitative Risk Telemetry & ROI Modeling'
        };
      case 'optimizer':
        return {
          title: 'Security Investment Optimization',
          subtitle: '0/1 Knapsack Portfolio Solver & Return on Security Investment (ROSI)'
        };
      case 'simulation':
        return {
          title: 'What-If Scenario Simulation',
          subtitle: 'Hypothesis Testing on Attack Velocities, Patch SLAs, and Control Coverage'
        };
      case 'compliance':
        return {
          title: 'Compliance & Evidence Vault',
          subtitle: 'RBI, SEBI, NIST CSF, ISO 27001 & CIS Automated Telemetry Evidence'
        };
      case 'settings':
        return {
          title: 'Simulated Integrations & Data Sources',
          subtitle: 'Continuous Vulnerability, EDR, CSPM, and SIEM Connectors'
        };
      default:
        return {
          title: 'Executive Risk Dashboard',
          subtitle: 'Enterprise Cyber Risk Posture'
        };
    }
  };

  const { title, subtitle } = getPageInfo();

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-[#0B0F17] text-slate-100 font-sans">
      {/* Persistent Enterprise Sidebar */}
      <Sidebar />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col h-screen overflow-hidden">
        {/* Prototype Disclaimer Banner */}
        <DisclaimerBanner />

        {/* Global Navigation Header */}
        <Header title={title} subtitle={subtitle} />

        {/* Scrollable Viewport */}
        <main className="flex-1 overflow-y-auto bg-[#0B0F17]">
          {activeTab === 'dashboard' && <ExecutiveDashboard />}
          {activeTab === 'risk-register' && <TechnicalRiskRegister />}
          {activeTab === 'ai-copilot' && <AICopilotWorkbench />}
          {activeTab === 'optimizer' && <InvestmentOptimizer />}
          {activeTab === 'simulation' && <WhatIfSimulation />}
          {activeTab === 'compliance' && <ComplianceVault />}
          {activeTab === 'settings' && <SettingsDataSources />}
        </main>
      </div>

      {/* Global Sliding Risk Inspection Drawer */}
      <RiskInspectionDrawer />
    </div>
  );
};

export function App() {
  return (
    <RiskDataProvider>
      <MainLayout />
    </RiskDataProvider>
  );
}

export default App;
