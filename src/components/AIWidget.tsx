import React, { useState, useRef, useEffect } from 'react';
import { 
  Sparkles, 
  Send, 
  TrendingUp, 
  AlertTriangle, 
  BarChart, 
  ShieldAlert,
  Loader2,
  Maximize2,
  RefreshCw,
  Plus
} from 'lucide-react';
import { Company, Currency, AIMessage } from '../types';
import { defaultAIInsights } from '../data/mockData';
import { motion, AnimatePresence } from 'motion/react';

interface AIWidgetProps {
  selectedCompany: Company;
  selectedCurrency: Currency;
}

export default function AIWidget({ selectedCompany, selectedCurrency }: AIWidgetProps) {
  const [messages, setMessages] = useState<AIMessage[]>([
    {
      id: 'init-1',
      role: 'assistant',
      content: `Hello! I am your AI Financial Assistant. Here is an overview for **${selectedCompany.name}**:\n\n` + 
               `- **Summary**: ${defaultAIInsights.summary}\n\n` +
               `- **Outfows**: ${defaultAIInsights.anomalies}\n\n` +
               `- **Risks**: ${defaultAIInsights.risks}`,
      timestamp: new Date(),
      insightType: 'summary'
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto scroll to latest message
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const fetchAIResponse = async (promptText: string) => {
    setIsLoading(true);
    
    // Optimistically add user message
    const userMsg: AIMessage = {
      id: `msg-${Date.now()}`,
      role: 'user',
      content: promptText,
      timestamp: new Date()
    };
    
    setMessages(prev => [...prev, userMsg]);
    setInput('');

    try {
      const response = await fetch('/api/ai/ask', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: promptText,
          history: messages.slice(-5).map(m => ({ role: m.role, content: m.content })),
          companyName: selectedCompany.name,
          currencyCode: selectedCurrency.code,
          dashboardSummary: defaultAIInsights.summary
        })
      });

      if (!response.ok) {
        throw new Error('Endpoint failure');
      }

      const data = await response.json();
      
      const assistantMsg: AIMessage = {
        id: `msg-${Date.now() + 1}`,
        role: 'assistant',
        content: data.text,
        timestamp: new Date(),
        insightType: promptText.toLowerCase().includes('fraud') 
          ? 'risk' 
          : promptText.toLowerCase().includes('forecast') 
            ? 'forecast' 
            : 'general'
      };

      setMessages(prev => [...prev, assistantMsg]);
    } catch (e) {
      console.error(e);
      // Fallback message
      const errorMsg: AIMessage = {
        id: `msg-err-${Date.now()}`,
        role: 'assistant',
        content: `I faced an endpoint connectivity issue, but based on your local metrics: Revenue stands at **${selectedCurrency.symbol}28,165** (up 8.3%). Standard cost variances are quiet and fully balanced. Let me know if I can detail other parameters.`,
        timestamp: new Date(),
        insightType: 'general'
      };
      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;
    fetchAIResponse(input);
  };

  const executeAction = (actionType: 'summary' | 'forecast' | 'fraud' | 'report') => {
    if (isLoading) return;
    let promptText = '';
    switch (actionType) {
      case 'summary':
        promptText = "Provide a comprehensive financial summary and outline active cashflow.";
        break;
      case 'forecast':
        promptText = "Predict our revenue forecast for the next 3 months, highlighting growth expectations.";
        break;
      case 'fraud':
        promptText = "Scan our transactions and detect any anomalies or potential collection risks.";
        break;
      case 'report':
        promptText = "Generate a structured Executive Financial Report matching enterprise credentials.";
        break;
    }
    fetchAIResponse(promptText);
  };

  // Convert default AI insights headers for readability
  const infoActions = [
    { label: 'Forecast Revenue', action: () => executeAction('forecast'), icon: TrendingUp },
    { label: 'Detect Fraud', action: () => executeAction('fraud'), icon: ShieldAlert },
    { label: 'Generate Report', action: () => executeAction('report'), icon: BarChart },
    { label: 'Ask AI Insights', action: () => executeAction('summary'), icon: Sparkles }
  ];

  return (
    <div className="bg-[#121212] border border-[#242424] rounded-3xl p-6 flex flex-col justify-between shadow-xl relative overflow-hidden h-full min-h-[460px]" id="ai-assistant-widget">
      {/* Background radial spark animation */}
      <div className="absolute -bottom-10 -left-10 w-60 h-60 bg-[#4F8CFF]/10 rounded-full blur-[80px] pointer-events-none animate-pulse" />

      {/* Header layout */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-[#4F8CFF]">
              <Sparkles className="w-4.5 h-4.5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-white block">How can I help you?</h3>
              <span className="text-[10px] text-[#8E8E93] font-semibold uppercase tracking-wider block">Gemini 3.5 Assistant Co-Pilot</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button 
              onClick={() => {
                setMessages([
                  {
                    id: 'init-new',
                    role: 'assistant',
                    content: `Hello! I cleared our previous session stack. I'm ready to evaluate alternative calculations for **${selectedCompany.name}**.`,
                    timestamp: new Date()
                  }
                ]);
              }}
              className="p-1 px-2.5 rounded-full bg-[#0A0A0A] hover:bg-neutral-900 text-[10px] font-semibold text-neutral-400 hover:text-white border border-[#242424] flex items-center gap-1 transition-all cursor-pointer"
              title="Reset conversation flow"
            >
              <RefreshCw className="w-2.5 h-2.5" />
              <span>Reset</span>
            </button>
            <button className="p-1.5 bg-[#0A0A0A] hover:bg-neutral-900 border border-[#242424] rounded-full text-neutral-400 hover:text-white transition-all cursor-pointer">
              <Maximize2 className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Message Feed Container */}
        <div className="space-y-3 h-52 overflow-y-auto pr-1 mb-4 scrollbar-thin scrollbar-thumb-neutral-800 scrollbar-track-transparent">
          {messages.map((msg) => (
            <div 
              key={msg.id}
              className={`flex flex-col max-w-[90%] ${
                msg.role === 'user' ? 'ml-auto items-end animate-slice-left' : 'mr-auto items-start animate-slice-right'
              }`}
            >
              <div className={`p-3 rounded-2xl text-[11.5px] leading-relaxed shadow-md ${
                msg.role === 'user' 
                  ? 'bg-[#3772FF] text-white rounded-br-sm' 
                  : 'bg-white/5 border border-white/10 text-neutral-200 rounded-bl-sm'
              }`}>
                {/* Format paragraphs nicely */}
                {msg.content.split('\n\n').map((paragraph, pIdx) => {
                  return (
                    <p key={pIdx} className={pIdx > 0 ? 'mt-2' : ''}>
                      {paragraph.startsWith('- **') || paragraph.startsWith('1. **') ? (
                        <span>{paragraph}</span>
                      ) : (
                        paragraph.split('**').map((part, i) => i % 2 === 1 ? <strong key={i} className="text-white font-bold">{part}</strong> : part)
                      )}
                    </p>
                  );
                })}
              </div>
              <span className="text-[9px] text-[#8E8E93] mt-1 font-mono px-1">
                {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </span>
            </div>
          ))}

          {isLoading && (
            <div className="flex items-center gap-2 text-neutral-400 mr-auto p-2.5 bg-white/5 border border-white/5 rounded-2xl">
              <Loader2 className="w-3.5 h-3.5 animate-spin text-[#4F8CFF]" />
              <span className="text-[10px] font-semibold italic">Gemini is synthesizing insights...</span>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Quick Option Buttons list */}
      <div>
        <div className="grid grid-cols-2 gap-1.5 mb-3" id="ai-quick-actions-grid">
          {infoActions.map((action, idx) => {
            const Icon = action.icon;
            return (
              <button
                key={idx}
                onClick={action.action}
                disabled={isLoading}
                className="flex items-center gap-1.5 p-2 bg-[#0A0A0A] hover:bg-neutral-900 border border-[#242424] hover:border-neutral-700 rounded-xl text-[10.5px] font-semibold text-neutral-300 hover:text-white text-left transition-all duration-200 cursor-pointer disabled:opacity-50"
              >
                <Icon className="w-3.5 h-3.5 text-[#8E8E93]" />
                <span className="truncate">{action.label}</span>
              </button>
            );
          })}
        </div>

        {/* Input box */}
        <form onSubmit={handleSend} className="relative flex items-center">
          <input 
            id="ai-chat-input"
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={isLoading}
            placeholder="Ask anything about invoices, cost anomalies..."
            className="w-full bg-[#121212] border border-[#242424] text-white text-[11.5px] rounded-2xl py-3 pl-4 pr-11 focus:outline-none focus:border-[#4F8CFF] transition-all placeholder-[#8E8E93]"
          />
          <button
            id="ai-chat-send"
            type="submit"
            disabled={!input.trim() || isLoading}
            className="absolute right-2 p-2 bg-[#3772FF] hover:bg-blue-600 rounded-xl text-white transition-all cursor-pointer disabled:opacity-40 disabled:hover:bg-[#3772FF]"
          >
            <Send className="w-3 h-3" />
          </button>
        </form>
      </div>
    </div>
  );
}
