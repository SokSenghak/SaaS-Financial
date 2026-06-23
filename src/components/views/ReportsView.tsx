import React, { useState, useMemo } from 'react';
import { 
  BookOpen, 
  Sparkles, 
  Printer, 
  Download, 
  FileCheck, 
  Send, 
  DollarSign, 
  Globe, 
  CheckCircle,
  HelpCircle,
  TrendingUp,
  ArrowUpRight
} from 'lucide-react';
import { Company, Currency } from '../../types';
import { yearlyRevenueData, currencies, defaultAIInsights } from '../../data/mockData';
import { showToast } from '../../lib/toast';

interface ReportsViewProps {
  selectedCompany: Company;
  selectedCurrency: Currency;
}

export default function ReportsView({ selectedCompany, selectedCurrency }: ReportsViewProps) {
  const [reportType, setReportType] = useState<'Executive' | 'Tax' | 'Audit Audit' | 'MRR Projection'>('Executive');
  const [currencyExchangeBase, setCurrencyExchangeBase] = useState<number>(10000);
  const [isCompiling, setIsCompiling] = useState(false);

  const formattedValue = (val: number, optionCurrency?: Currency) => {
    const target = optionCurrency || selectedCurrency;
    return `${target.symbol}${Math.round(val * target.rate).toLocaleString()}`;
  };

  const handleCompileDocument = () => {
    setIsCompiling(true);
    setTimeout(() => {
      setIsCompiling(false);
      showToast(`Executive financial report compiled successfully for ${selectedCompany.name}. Secure download token dispatched to billing administrator's key-chain.`, "success");
    }, 1800);
  };

  return (
    <div className="space-y-6 animate-slice-left" id="reports-view-panel">
      
      {/* Title block */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold text-neutral-400 tracking-wider uppercase block">Accounting & Regulatory Reports</span>
          <h2 className="text-2xl font-bold text-white mt-1">SaaS Reporting Ledger</h2>
        </div>

        <div className="flex gap-2">
          <button
            onClick={handleCompileDocument}
            disabled={isCompiling}
            className="flex items-center gap-1.5 px-4 py-2 bg-[#3772FF] hover:bg-blue-600 rounded-full text-xs font-semibold text-white transition-all cursor-pointer disabled:opacity-50"
          >
            {isCompiling ? (
              <>Running compilation...</>
            ) : (
              <>
                <FileCheck className="w-4 h-4" />
                <span>Compile Document</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Grid: Left - report builder template selection, Right - multi-currency grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 w-full">
        
        {/* Report specification selections (8 cols) */}
        <div className="lg:col-span-8 bg-[#121212] border border-[#242424] rounded-3xl p-6 relative overflow-hidden flex flex-col justify-between">
          <div className="absolute top-0 right-0 w-80 h-80 bg-blue-500/5 rounded-full blur-[80px] pointer-events-none" />
          
          <div>
            <div className="flex items-center justify-between pb-4 mb-4 border-b border-[#242424]/60">
              <span className="text-xs font-bold text-white uppercase block">Report Specifications Setup</span>
              <BookOpen className="w-5 h-5 text-[#8E8E93]" />
            </div>

            {/* Template select array */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mb-6">
              {(['Executive', 'Tax', 'Audit Audit', 'MRR Projection'] as const).map((type) => (
                <button
                  key={type}
                  onClick={() => setReportType(type)}
                  className={`p-3.5 rounded-2xl text-[11px] font-bold border text-center transition-all cursor-pointer ${
                    reportType === type
                      ? 'bg-white text-[#0A0A0A] border-white'
                      : 'bg-neutral-950/45 text-[#8E8E93] border-[#242424] hover:border-neutral-500 hover:text-white'
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>

            {/* Dynamic visual parameters readout based on selection */}
            <div className="space-y-4 p-4 rounded-2xl bg-[#0A0A0A]/40 border border-[#242424]">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-emerald-400" />
                <span className="text-xs font-bold text-white uppercase">Active Draft Summary</span>
              </div>
              
              <div className="space-y-2 text-xs leading-relaxed text-neutral-400">
                {reportType === 'Executive' && (
                  <>
                    <p>
                      <strong>Scope</strong>: Standard executive metrics detailing current Monthly Recurring Revenue of <span className="text-white font-bold">{formattedValue(28165)}</span>.
                    </p>
                    <p>
                      <strong>Audit Clearance</strong>: 94% collection efficiency, with one alert: Acme SaaS Corp's overdue invoice.
                    </p>
                    <p className="text-[10.5px] italic text-neutral-500">
                      Ideal for quarterly advisory reviews and investor prospectus filings.
                    </p>
                  </>
                )}

                {reportType === 'Tax' && (
                  <>
                    <p>
                      <strong>Standard Corporate Outflows Summary</strong>: Total expenses under evaluation: <span className="text-white font-bold">{formattedValue(28165)}</span> with 30% allocated strictly into core SaaS infrastructure (Operations).
                    </p>
                    <p>
                      <strong>VAT Mapping</strong>: Auto-localized under fiscal state regulation guidelines.
                    </p>
                  </>
                )}

                {reportType === 'Audit Audit' && (
                  <>
                    <p>
                      <strong>Security Validation Logs</strong>: Complete credential validation. All payment routes verified by Stripe Connect.
                    </p>
                    <p>
                      <strong>Encryption standard</strong>: TLS 1.3 matching institutional standard.
                    </p>
                  </>
                )}

                {reportType === 'MRR Projection' && (
                  <>
                    <p>
                      <strong>Financial Forecast model</strong>: Monthly recurring cohorts expand at current base velocity of 8.3%. Estimated net cumulative cash position reaches triple figures by next fiscal segment.
                    </p>
                  </>
                )}
              </div>
            </div>
          </div>

          <div className="mt-8 flex items-center justify-between border-t border-[#242424]/60 pt-4 text-[10px] text-[#8E8E93] font-bold uppercase tracking-wider">
            <span>Template clearance code: SEC-2026-X</span>
            <span>PDF format ready</span>
          </div>
        </div>

        {/* Currency Rate Matrices (4 cols) */}
        <div className="lg:col-span-4 bg-[#121212] border border-[#242424] rounded-3xl p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Globe className="w-4 h-4 text-[#4F8CFF]" />
              <h3 className="text-xs font-bold text-white uppercase block">Global Rate Matrix</h3>
            </div>

            <div className="mb-4">
              <label className="text-[10px] font-bold text-neutral-500 uppercase block mb-1">Base calculation amount ($ USD)</label>
              <div className="relative flex items-center">
                <span className="absolute left-3 text-xs text-neutral-500 font-mono font-bold">$</span>
                <input 
                  type="number" 
                  value={currencyExchangeBase}
                  onChange={(e) => setCurrencyExchangeBase(parseFloat(e.target.value) || 0)}
                  className="w-full bg-[#0A0A0A] border border-[#242424] text-xs font-mono font-bold text-white pl-7 pr-3 py-2 rounded-xl focus:outline-none focus:border-[#4F8CFF]"
                />
              </div>
            </div>

            <div className="space-y-2.5 font-mono">
              {currencies.map((curr) => (
                <div key={curr.code} className="p-3 bg-[#0A0A0A]/60 border border-[#242424] rounded-xl flex items-center justify-between text-xs">
                  <div>
                    <span className="text-white font-bold block">{curr.code}</span>
                    <span className="text-[9.5px] text-neutral-500">Rate: {curr.rate} против USD</span>
                  </div>
                  <span className="text-[#4F8CFF] font-extrabold">{formattedValue(currencyExchangeBase, curr)}</span>
                </div>
              ))}
            </div>
          </div>

          <p className="text-[10px] text-neutral-500 leading-normal font-medium mt-4">
            Converted dynamically utilizing Stripe current mid-market conversion coefficients.
          </p>
        </div>

      </div>

      {/* Corporate Audit ledger actions trail */}
      <div className="bg-[#121212] border border-[#242424] rounded-3xl p-6">
        <h3 className="text-sm font-bold text-white uppercase block mb-4">Immutable Change Ledger Trail</h3>
        
        <div className="space-y-2 text-xs">
          {[
            { id: 1, action: 'Invoice OCR compilation processed successfully', user: 'Emma Parson (Admin)', timestamp: '2026-06-22 18:24:10' },
            { id: 2, action: 'Selected currency scope converted globally to GBP (£)', user: 'Emma Parson (Admin)', timestamp: '2026-06-22 18:20:00' },
            { id: 3, action: 'New custom support invoice added (Resend Co - $4,200)', user: 'Heuristic System Trigger', timestamp: '2026-06-22 18:14:15' }
          ].map((log) => (
            <div key={log.id} className="p-3 bg-[#0A0A0A]/40 border border-[#242424]/50 rounded-xl flex items-center justify-between font-mono text-neutral-400">
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-400" />
                <span className="text-neutral-200">{log.action}</span>
              </div>
              <div className="text-right text-[10px]">
                <span className="text-blue-400 font-sans font-semibold mr-3">{log.user}</span>
                <span>{log.timestamp}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
