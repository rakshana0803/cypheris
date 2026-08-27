import React, { useState, useRef, useEffect } from 'react';
import {
  Sparkles,
  Send,
  Bot,
  User,
  ArrowRight,
  TrendingUp,
  AlertTriangle,
  Flame,
  Building,
  Clock,
  Zap,
  RotateCcw
} from 'lucide-react';
import { useRiskData } from '../../context/RiskDataContext';
import { AI_QUICK_PROMPTS } from '../../data/syntheticDataset';
import { formatCurrencyINR } from '../../utils/quantEngine';

export const AICopilotWorkbench: React.FC = () => {
  const {
    aiChatHistory,
    sendAIQuery,
    clearAIChat,
    openRiskById,
    setActiveTab,
    setBudgetLakhs,
    setActiveScenarioCode,
    setSelectedFrameworkId
  } = useRiskData();

  const [inputQuery, setInputQuery] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [aiChatHistory]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputQuery.trim()) return;
    sendAIQuery(inputQuery.trim());
    setInputQuery('');
  };

  const handleQuickPromptClick = (question: string) => {
    sendAIQuery(question);
  };

  const handleActionClick = (action: { label: string; actionType: string; payload?: any }) => {
    if (action.actionType === 'INSPECT_RISK') {
      if (action.payload?.riskId) {
        openRiskById(action.payload.riskId);
      } else {
        setActiveTab('risk-register');
      }
    } else if (action.actionType === 'NAVIGATE_OPTIMIZER') {
      if (action.payload?.budgetLakhs) {
        setBudgetLakhs(action.payload.budgetLakhs);
      }
      setActiveTab('optimizer');
    } else if (action.actionType === 'NAVIGATE_SIMULATION') {
      if (action.payload?.scenarioCode) {
        setActiveScenarioCode(action.payload.scenarioCode);
      }
      setActiveTab('simulation');
    } else if (action.actionType === 'NAVIGATE_COMPLIANCE') {
      if (action.payload?.frameworkCode) {
        setSelectedFrameworkId('FW-RBI');
      }
      setActiveTab('compliance');
    }
  };

  const getQuickIcon = (iconName: string) => {
    switch (iconName) {
      case 'AlertTriangle':
        return <AlertTriangle className="w-3.5 h-3.5 text-rose-400" />;
      case 'Flame':
        return <Flame className="w-3.5 h-3.5 text-amber-400" />;
      case 'TrendingUp':
        return <TrendingUp className="w-3.5 h-3.5 text-emerald-400" />;
      case 'Building':
        return <Building className="w-3.5 h-3.5 text-blue-400" />;
      case 'Clock':
        return <Clock className="w-3.5 h-3.5 text-purple-400" />;
      case 'Zap':
        return <Zap className="w-3.5 h-3.5 text-cyan-400" />;
      default:
        return <Sparkles className="w-3.5 h-3.5 text-cyan-400" />;
    }
  };

  return (
    <div className="p-6 space-y-6 max-w-6xl mx-auto h-[calc(100vh-5rem)] flex flex-col">
      
      {/* Copilot Header */}
      <div className="bg-[#111827] rounded-xl p-4 border border-slate-800 flex items-center justify-between shrink-0 shadow-card">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-500 to-blue-600 p-0.5 shadow-md shadow-cyan-950 flex items-center justify-center">
            <div className="w-full h-full bg-[#0B0F17] rounded-[10px] flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-cyan-400" />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-base font-bold text-white">Cypheris AI Decision Support</h2>
              <span className="text-[10px] px-2 py-0.5 rounded bg-cyan-950 text-cyan-300 font-mono border border-cyan-800">
                Ground Truth Model
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-0.5">
              Specialized quantitative cybersecurity risk advisor. Contextually answers board & CISO decisions.
            </p>
          </div>
        </div>

        <button
          onClick={clearAIChat}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-mono border border-slate-700 transition-colors cursor-pointer"
          title="Clear Conversation History"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Clear Chat</span>
        </button>
      </div>

      {/* Suggested Quick Question Chips */}
      <div className="space-y-2 shrink-0">
        <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
          <Zap className="w-3.5 h-3.5 text-cyan-400" />
          <span>Quick Decision Questions</span>
        </div>
        <div className="flex flex-wrap gap-2">
          {AI_QUICK_PROMPTS.map(qp => (
            <button
              key={qp.id}
              onClick={() => handleQuickPromptClick(qp.question)}
              className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#111827]/90 hover:bg-slate-800 text-slate-200 text-xs border border-slate-700/80 hover:border-cyan-500/50 shadow-sm transition-all cursor-pointer group"
            >
              {getQuickIcon(qp.iconName)}
              <span className="group-hover:text-cyan-300 transition-colors">{qp.question}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Chat Messages Feed */}
      <div className="flex-1 overflow-y-auto bg-[#0B0F17]/90 rounded-xl p-4 border border-slate-800/90 space-y-4 shadow-inner">
        {aiChatHistory.map(msg => (
          <div
            key={msg.id}
            className={`flex items-start gap-3 ${
              msg.sender === 'user' ? 'justify-end' : 'justify-start'
            }`}
          >
            {msg.sender === 'assistant' && (
              <div className="w-8 h-8 rounded-lg bg-cyan-950 border border-cyan-700/60 flex items-center justify-center shrink-0 mt-1">
                <Bot className="w-4 h-4 text-cyan-400" />
              </div>
            )}

            <div
              className={`max-w-2xl rounded-xl p-4 space-y-3 ${
                msg.sender === 'user'
                  ? 'bg-cyan-900/40 text-slate-100 border border-cyan-700/50 shadow-sm'
                  : 'bg-[#111827] text-slate-200 border border-slate-800 shadow-card'
              }`}
            >
              {/* Header */}
              <div className="flex items-center justify-between text-[11px] text-slate-400 border-b border-slate-800/80 pb-1.5">
                <span className="font-semibold font-mono text-cyan-400">
                  {msg.sender === 'assistant' ? 'Cypheris CyberRisk Copilot' : 'User Query'}
                </span>
                <span className="font-mono">{msg.timestamp}</span>
              </div>

              {/* Message Summary */}
              <div
                className="text-xs leading-relaxed text-slate-100"
                dangerouslySetInnerHTML={{
                  __html: msg.summary.replace(
                    /\*\*(.*?)\*\*/g,
                    '<strong class="text-white font-semibold">$1</strong>'
                  )
                }}
              />

              {/* Structured Key Insights */}
              {msg.keyInsights && msg.keyInsights.length > 0 && (
                <div className="space-y-1.5 pt-1">
                  {msg.keyInsights.map((insight, idx) => (
                    <div
                      key={idx}
                      className="text-xs text-slate-300 flex items-start gap-2 bg-slate-900/60 p-2 rounded-lg border border-slate-800"
                      dangerouslySetInnerHTML={{
                        __html: `• ${insight.replace(
                          /\*\*(.*?)\*\*/g,
                          '<strong class="text-cyan-300">$1</strong>'
                        )}`
                      }}
                    />
                  ))}
                </div>
              )}

              {/* Financial Impact Callout Box */}
              {msg.financialImpactSummary && (
                <div className="bg-slate-900/90 rounded-lg p-2.5 border border-slate-800 grid grid-cols-2 gap-2 text-xs">
                  {msg.financialImpactSummary.ealAtStakeLakhs !== undefined && (
                    <div>
                      <div className="text-[10px] text-slate-400 uppercase font-semibold">
                        EAL at Stake
                      </div>
                      <div className="font-mono font-bold text-rose-400">
                        {formatCurrencyINR(msg.financialImpactSummary.ealAtStakeLakhs)}
                      </div>
                    </div>
                  )}
                  {msg.financialImpactSummary.potentialSavingsLakhs !== undefined && (
                    <div>
                      <div className="text-[10px] text-slate-400 uppercase font-semibold">
                        Modeled Savings
                      </div>
                      <div className="font-mono font-bold text-emerald-400">
                        {formatCurrencyINR(msg.financialImpactSummary.potentialSavingsLakhs)}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Recommended Next Actions Buttons */}
              {msg.recommendedActions && msg.recommendedActions.length > 0 && (
                <div className="pt-2 border-t border-slate-800 space-y-1.5">
                  <div className="text-[10px] uppercase font-bold tracking-wider text-cyan-400">
                    Recommended Next Action
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {msg.recommendedActions.map((action, idx) => (
                      <button
                        key={idx}
                        onClick={() => handleActionClick(action)}
                        className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-cyan-950 hover:bg-cyan-900 text-cyan-300 hover:text-white text-xs font-semibold border border-cyan-700/60 shadow-sm transition-all cursor-pointer"
                      >
                        <span>{action.label}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {msg.sender === 'user' && (
              <div className="w-8 h-8 rounded-lg bg-slate-800 border border-slate-700 flex items-center justify-center shrink-0 mt-1">
                <User className="w-4 h-4 text-slate-300" />
              </div>
            )}
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Query Bar */}
      <form onSubmit={handleSubmit} className="relative shrink-0">
        <input
          type="text"
          value={inputQuery}
          onChange={e => setInputQuery(e.target.value)}
          placeholder="Ask a decision question (e.g. 'What happens if we delay patching?', 'Which control gives highest ROSI?')..."
          className="w-full pl-4 pr-24 py-3 rounded-xl bg-[#111827] border border-slate-700 text-xs text-white placeholder-slate-400 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 shadow-card transition-all"
        />
        <button
          type="submit"
          disabled={!inputQuery.trim()}
          className="absolute right-2 top-1/2 -translate-y-1/2 px-4 py-1.5 rounded-lg bg-cyan-600 hover:bg-cyan-500 disabled:opacity-50 disabled:cursor-not-allowed text-white text-xs font-semibold flex items-center gap-1.5 shadow-md shadow-cyan-950 transition-all cursor-pointer"
        >
          <span>Ask</span>
          <Send className="w-3 h-3" />
        </button>
      </form>

    </div>
  );
};
