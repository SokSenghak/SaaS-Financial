import React, { useState } from 'react';
import { 
  Settings, 
  User, 
  Key, 
  Bell, 
  Workflow, 
  RefreshCw, 
  ToggleLeft, 
  ToggleRight, 
  TrendingUp, 
  FileText,
  Activity,
  Award,
  Sparkles
} from 'lucide-react';
import { Company, Currency } from '../../types';
import { showToast } from '../../lib/toast';

interface SettingsViewProps {
  selectedCompany: Company;
  selectedCurrency: Currency;
  setSelectedCurrency: React.Dispatch<React.SetStateAction<Currency>>;
}

export default function SettingsView({ selectedCompany, selectedCurrency, setSelectedCurrency }: SettingsViewProps) {
  const [activeSubTab, setActiveSubTab] = useState<'General' | 'API Keys' | 'Webhooks' | 'System Diagnostics'>('General');
  
  // Custom states
  const [profileName, setProfileName] = useState('Emma Parson');
  const [profileEmail, setProfileEmail] = useState('emma.parson@enterprise.io');
  const [webhookUrl, setWebhookUrl] = useState('https://api.enterprise.io/v1/webhooks/stripe');
  
  // Toggle states
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [slackSync, setSlackSync] = useState(false);
  const [isDiagnosticLoader, setIsDiagnosticLoader] = useState(false);

  // Custom rate modifiers
  const [usdRate, setUsdRate] = useState(1);
  const [eurRate, setEurRate] = useState(0.92);
  const [gbpRate, setGbpRate] = useState(0.78);

  const handleSaveCurrencyRates = () => {
    showToast('System operational rate indices updated! Standardizing conversion parameters globally.', 'success');
  };

  const handleTestWebhook = () => {
    showToast(`Dispatching simulated mock JSON payload containing ledger details to endpoint "${webhookUrl}". Response received: HTTP 200 OK.`, 'success');
  };

  return (
    <div className="space-y-6 animate-slice-left" id="settings-view-panel">
      
      {/* Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold text-neutral-400 tracking-wider uppercase block">Workspace Preferences & Keys</span>
          <h2 className="text-2xl font-bold text-white mt-1">System Settings</h2>
        </div>

        <div className="flex items-center gap-1.5 px-3 py-1.5 bg-white/5 border border-white/5 rounded-full text-xs font-semibold text-neutral-300">
          <Workflow className="w-4 h-4 text-blue-400 animate-spin" style={{ animationDuration: '6s' }} />
          <span>Production Webhooks Active</span>
        </div>
      </div>

      {/* Grid containing Sub-Navigation panel & content view */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 w-full">
        
        {/* Left column Settings Sidebar (3 cols) */}
        <div className="lg:col-span-3 flex flex-col gap-2 bg-[#121212] border border-[#242424] rounded-3xl p-4 h-fit">
          {[
            { id: 'General' as const, icon: User, label: 'Profile' },
            { id: 'API Keys' as const, icon: Key, label: 'Exchange Indices' },
            { id: 'Webhooks' as const, icon: Workflow, label: 'Gateway Settings' },
            { id: 'System Diagnostics' as const, icon: Activity, label: 'Platform Logs' }
          ].map((sub) => {
            const Icon = sub.icon;
            const isSubActive = activeSubTab === sub.id;

            return (
              <button
                key={sub.id}
                onClick={() => setActiveSubTab(sub.id)}
                className={`flex items-center gap-3 px-4 py-3 rounded-2xl text-xs font-bold text-left cursor-pointer transition-all ${
                  isSubActive
                    ? 'bg-white text-[#0A0A0A]'
                    : 'text-neutral-400 hover:text-white hover:bg-neutral-900'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{sub.label}</span>
              </button>
            );
          })}
        </div>

        {/* Right column settings body panel (9 cols) */}
        <div className="lg:col-span-9 bg-[#121212] border border-[#242424] rounded-3xl p-6 shadow-xl leading-normal">
          
          {activeSubTab === 'General' && (
            <div className="space-y-6">
              <div className="pb-3 border-b border-[#242424]">
                <h3 className="text-sm font-bold text-white uppercase block">Administrative Credentials</h3>
                <span className="text-[10px] text-neutral-500 font-semibold block mt-0.5">Control identity properties in visual ledger metadata</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] text-neutral-400 font-bold uppercase block mb-1">Full Name</label>
                  <input 
                    type="text" 
                    value={profileName}
                    onChange={(e) => setProfileName(e.target.value)}
                    className="w-full bg-[#0A0A0A] border border-[#242424] text-xs font-semibold text-white p-2.5 rounded-xl outline-none focus:border-[#4F8CFF]"
                  />
                </div>

                <div>
                  <label className="text-[10px] text-neutral-400 font-bold uppercase block mb-1">CFO Communication Address</label>
                  <input 
                    type="email" 
                    value={profileEmail}
                    onChange={(e) => setProfileEmail(e.target.value)}
                    className="w-full bg-[#0A0A0A] border border-[#242424] text-xs font-semibold text-white p-2.5 rounded-xl outline-none focus:border-[#4F8CFF]"
                  />
                </div>
              </div>

              <div className="space-y-4 pt-4 border-t border-[#242424]/60">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="text-xs font-bold text-white">Daily Summary dispatch</h4>
                    <span className="text-[10px] text-[#8E8E93] block">Transmit active collection indexes every morning</span>
                  </div>
                  <button onClick={() => setEmailAlerts(!emailAlerts)}>
                    {emailAlerts ? <ToggleRight className="w-8 h-8 text-blue-500 cursor-pointer" /> : <ToggleLeft className="w-8 h-8 text-neutral-600 cursor-pointer" />}
                  </button>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="text-xs font-bold text-white">Slack Hook Interlocking</h4>
                    <span className="text-[10px] text-[#8E8E93] block">Pipe scanned OCR bills as instant Slack cards</span>
                  </div>
                  <button onClick={() => setSlackSync(!slackSync)}>
                    {slackSync ? <ToggleRight className="w-8 h-8 text-blue-500 cursor-pointer" /> : <ToggleLeft className="w-8 h-8 text-neutral-600 cursor-pointer" />}
                  </button>
                </div>
              </div>

              <div className="flex justify-end pt-4 border-t border-[#242424]/40">
                <button 
                  onClick={() => showToast(`Profile updated! Identifier assigned to standard CFO audit loop.`, 'success')}
                  className="px-4 py-2 bg-[#3772FF] hover:bg-blue-600 text-white font-bold text-xs rounded-xl cursor-pointer"
                >
                  Save Profile Changes
                </button>
              </div>
            </div>
          )}

          {activeSubTab === 'API Keys' && (
            <div className="space-y-6">
              <div className="pb-3 border-b border-[#242424]">
                <h3 className="text-sm font-bold text-white uppercase block">Exchange Conversion Modifiers</h3>
                <span className="text-[10px] text-neutral-500 font-semibold block mt-0.5">Configure internal multiplier parameters relative to USD ($)</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 font-mono text-xs">
                <div>
                  <label className="text-[10px] font-sans text-neutral-400 font-bold uppercase block mb-1">USD Rate Index ($)</label>
                  <input 
                    type="number" 
                    step="0.01"
                    value={usdRate}
                    onChange={(e) => setUsdRate(parseFloat(e.target.value) || 1)}
                    className="w-full bg-[#0A0A0A] border border-[#242424] text-xs font-bold text-white p-2.5 rounded-xl outline-none"
                  />
                </div>

                <div>
                  <label className="text-[10px] font-sans text-neutral-400 font-bold uppercase block mb-1">EUR Rate Index (€)</label>
                  <input 
                    type="number" 
                    step="0.01"
                    value={eurRate}
                    onChange={(e) => setEurRate(parseFloat(e.target.value) || 0.92)}
                    className="w-full bg-[#0A0A0A] border border-[#242424] text-xs font-bold text-white p-2.5 rounded-xl outline-none"
                  />
                </div>

                <div>
                  <label className="text-[10px] font-sans text-neutral-400 font-bold uppercase block mb-1">GBP Rate Index (£)</label>
                  <input 
                    type="number" 
                    step="0.01"
                    value={gbpRate}
                    onChange={(e) => setGbpRate(parseFloat(e.target.value) || 0.78)}
                    className="w-full bg-[#0A0A0A] border border-[#242424] text-xs font-bold text-white p-2.5 rounded-xl outline-none"
                  />
                </div>
              </div>

              <div className="flex justify-end pt-4 border-t border-[#242424]/40">
                <button 
                  onClick={handleSaveCurrencyRates}
                  className="px-4 py-2 bg-[#3772FF] hover:bg-blue-600 text-white font-bold text-xs rounded-xl cursor-pointer"
                >
                  Deploy Rate Matrix
                </button>
              </div>
            </div>
          )}

          {activeSubTab === 'Webhooks' && (
            <div className="space-y-6">
              <div className="pb-3 border-b border-[#242424]">
                <h3 className="text-sm font-bold text-white uppercase block">Interstate Gateway Connection</h3>
                <span className="text-[10px] text-neutral-500 font-semibold block mt-0.5">Pipe billing state transitions to internal middleware routes</span>
              </div>

              <div>
                <label className="text-[10px] text-neutral-400 font-bold uppercase block mb-1">Workspace Webhook Endpoint (HTTPS)</label>
                <div className="flex gap-2">
                  <input 
                    type="url" 
                    value={webhookUrl}
                    onChange={(e) => setWebhookUrl(e.target.value)}
                    className="flex-1 bg-[#0A0A0A] border border-[#242424] text-xs font-mono font-bold text-white p-2.5 rounded-xl outline-none focus:border-[#4F8CFF]"
                  />
                  <button 
                    onClick={handleTestWebhook}
                    className="px-4 py-2.5 bg-neutral-900 border border-[#242424] text-neutral-300 hover:text-white hover:bg-neutral-800 text-xs font-bold rounded-xl cursor-pointer flex items-center gap-1.5"
                  >
                    <RefreshCw className="w-3.5 h-3.5 text-blue-400" />
                    <span>Test Connection</span>
                  </button>
                </div>
              </div>

              <div className="p-4 bg-[#0A0A0A]/40 border border-[#242424] rounded-2xl">
                <span className="text-[10px] font-bold text-white uppercase block mb-2">Payload Specifications</span>
                <p className="text-xs text-neutral-400 leading-relaxed">
                  Webhooks are dispatched as standard JSON payloads matching the Stripe event specification: <code className="font-mono text-blue-400">invoice.payment_succeeded</code>, <code className="font-mono text-red-400">invoice.payment_failed</code>.
                </p>
              </div>
            </div>
          )}

          {activeSubTab === 'System Diagnostics' && (
            <div className="space-y-6">
              <div className="pb-3 border-b border-[#242424]">
                <h3 className="text-sm font-bold text-white uppercase block">Institutional System Health</h3>
                <span className="text-[10px] text-neutral-500 font-semibold block mt-0.5">Real-time status updates from infrastructure loops</span>
              </div>

              <div className="space-y-2.5 font-mono text-[11px] leading-relaxed">
                {[
                  { name: 'Stripe Gateway Sync', status: 'Healthy', ping: '12ms' },
                  { name: 'Gemini Analytica Co-Pilot Model', status: 'Active', ping: '82ms' },
                  { name: 'Digital Ledger Encryption', status: 'TLS 1.3 Certified', ping: 'Active' },
                  { name: 'Optical Scan OCR Engine', status: 'Standby Ready', ping: 'Idle' }
                ].map((diag, idx) => (
                  <div key={idx} className="p-3 bg-[#0A0A0A] border border-[#242424]/60 rounded-xl flex items-center justify-between text-neutral-400">
                    <span className="text-neutral-200 font-sans font-bold">{diag.name}</span>
                    <div className="flex items-center gap-4">
                      <span className="text-emerald-400 font-bold uppercase text-[9.5px] tracking-wide">{diag.status}</span>
                      <span>{diag.ping}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>

      </div>

    </div>
  );
}
