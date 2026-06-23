import React, { useState, useMemo } from 'react';
import { 
  TrendingUp, 
  ArrowUpRight, 
  PieChart as PieIcon, 
  Zap, 
  Target, 
  Activity, 
  Layers, 
  ArrowDownRight,
  TrendingDown,
  Sparkles,
  Award
} from 'lucide-react';
import { Company, Currency } from '../../types';
import { yearlyRevenueData, expenseCategories } from '../../data/mockData';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  Tooltip, 
  ResponsiveContainer, 
  LineChart, 
  Line,
  CartesianGrid,
  Legend
} from 'recharts';

interface AnalyticsViewProps {
  selectedCompany: Company;
  selectedCurrency: Currency;
}

export default function AnalyticsView({ selectedCompany, selectedCurrency }: AnalyticsViewProps) {
  const [metricKPI, setMetricKPI] = useState<'MRR' | 'LTV' | 'Churn' | 'CAC'>('MRR');

  const formattedValue = (val: number) => {
    const rate = selectedCurrency.rate;
    return `${selectedCurrency.symbol}${Math.round(val * rate).toLocaleString()}`;
  };

  // Generate interactive cumulative growth projection
  const projectedCumulativeData = useMemo(() => {
    let currentSum = 18000;
    return yearlyRevenueData.map((d, index) => {
      currentSum += d.revenue * 0.78; // simulate accumulative LTV margin
      const expansion = Math.round(d.revenue * 0.15);
      return {
        month: d.label,
        netRevenue: d.revenue,
        cumulativeLTV: Math.round(currentSum),
        expansionMRR: expansion,
        retentionRate: 98.4 + (index % 3) * 0.3
      };
    });
  }, [yearlyRevenueData]);

  const kpiCards = [
    { type: 'MRR' as const, label: 'Monthly Recurring', value: 28165, pct: '+12.4%', detail: 'New enterprise cohorts active', isPositive: true },
    { type: 'LTV' as const, label: 'Customer Lifetime', value: 4500, pct: '+8.3%', detail: 'Driven by multi-seat expansions', isPositive: true },
    { type: 'Churn' as const, label: 'Net Revenue Churn', value: 1.4, pct: '-0.3%', detail: 'Industry-leading retention levels', isPositive: true },
    { type: 'CAC' as const, label: 'Customer Acquisition', value: 360, pct: '+5.1%', detail: 'Blended paid ad spend variance', isPositive: false }
  ];

  return (
    <div className="space-y-6 animate-slice-left" id="analytics-view-panel">
      {/* Header section with intro pill */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold text-neutral-400 tracking-wider uppercase block">Workspace Analytics Hub</span>
          <h2 className="text-2xl font-bold text-white mt-1">Operational Metrics</h2>
        </div>
        <div className="flex items-center gap-1.5 px-3 py-1.5 bg-white/5 border border-white/5 rounded-full text-xs font-semibold text-neutral-300">
          <Sparkles className="w-4 h-4 text-yellow-400" />
          <span>Real-time predictive data matching selected rate context</span>
        </div>
      </div>

      {/* Grid of Interactive KPI parameters */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4" id="cohorts-kpi-grid">
        {kpiCards.map((kpi) => {
          const isActive = metricKPI === kpi.type;
          return (
            <button
              key={kpi.type}
              onClick={() => setMetricKPI(kpi.type)}
              className={`p-5 rounded-2xl text-left border cursor-pointer transition-all duration-200 outline-none ${
                isActive 
                  ? 'bg-[#121212] border-white/40 shadow-lg shadow-white/5' 
                  : 'bg-[#121212] border-[#242424] hover:bg-neutral-900'
              }`}
            >
              <div className="flex justify-between items-start mb-2">
                <span className="text-xs font-semibold text-neutral-400 uppercase tracking-widest">{kpi.label}</span>
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                  kpi.isPositive ? 'bg-emerald-500/10 text-emerald-400' : 'bg-red-500/10 text-red-400'
                }`}>
                  {kpi.pct}
                </span>
              </div>
              <p className="text-3xl font-extrabold text-white tracking-tight" id={`kpi-counter-${kpi.type.toLowerCase()}`}>
                {kpi.type === 'Churn' ? `${kpi.value}%` : formattedValue(kpi.value)}
              </p>
              <p className="text-[10px] text-neutral-500 mt-2 font-medium leading-normal">{kpi.detail}</p>
            </button>
          );
        })}
      </div>

      {/* Main visual cohort graph */}
      <div className="bg-[#121212] border border-[#242424] rounded-3xl p-6 relative overflow-hidden shadow-xl">
        <div className="absolute top-0 left-0 w-96 h-96 bg-[#4F8CFF]/5 rounded-full blur-[110px] pointer-events-none" />
        
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <h3 className="text-sm font-bold text-white uppercase block">
              Cumulative Expansion Projection
            </h3>
            <span className="text-[10.5px] text-neutral-500 font-semibold block mt-0.5">
              Refinement representing {selectedCompany.name} multi-cohort compounding LTV scale
            </span>
          </div>

          <div className="flex items-center gap-4 text-xs font-semibold">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-1.5 rounded-full bg-blue-400" />
              <span className="text-neutral-400">Compounding Margin</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-1.5 rounded-full bg-emerald-400" />
              <span className="text-neutral-400">Expansion MRR</span>
            </div>
          </div>
        </div>

        {/* Compound Area Charts */}
        <div className="h-72 w-full mt-4" id="cumulative-areachart-stage">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={projectedCumulativeData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="areaLTV" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#4F8CFF" stopOpacity={0.25} />
                  <stop offset="100%" stopColor="#4F8CFF" stopOpacity={0.0} />
                </linearGradient>
                <linearGradient id="areaExpansion" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#22C55E" stopOpacity={0.2} />
                  <stop offset="100%" stopColor="#22C55E" stopOpacity={0.0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: '#8E8E93', fontSize: 11 }} />
              <YAxis axisLine={false} tickLine={false} tick={{ fill: '#8E8E93', fontSize: 10 }} tickFormatter={(v) => `$${v}`} />
              <Tooltip 
                content={({ active, payload }) => {
                  if (active && payload && payload.length) {
                    const data = payload[0].payload;
                    return (
                      <div className="bg-[#121212]/95 border border-[#242424] rounded-2xl p-3 text-xs max-w-xs shadow-xl backdrop-blur-md">
                        <p className="font-bold text-white uppercase text-[10px] tracking-wider mb-2">{data.month} Audit</p>
                        <div className="space-y-1 font-mono">
                          <p className="flex justify-between gap-6">
                            <span className="text-neutral-400">Cumulative LTV:</span>
                            <span className="text-white font-bold">{formattedValue(data.cumulativeLTV)}</span>
                          </p>
                          <p className="flex justify-between gap-6">
                            <span className="text-neutral-400">Expansion MRR:</span>
                            <span className="text-emerald-400 font-bold">{formattedValue(data.expansionMRR)}</span>
                          </p>
                          <p className="flex justify-between gap-6">
                            <span className="text-neutral-400">Client Retention:</span>
                            <span className="text-blue-400 font-bold">{data.retentionRate.toFixed(1)}%</span>
                          </p>
                        </div>
                      </div>
                    );
                  }
                  return null;
                }}
              />
              <Area type="monotone" dataKey="cumulativeLTV" stroke="#4F8CFF" strokeWidth={2} fillOpacity={1} fill="url(#areaLTV)" />
              <Area type="monotone" dataKey="expansionMRR" stroke="#22C55E" strokeWidth={2} fillOpacity={1} fill="url(#areaExpansion)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Cohort retention heat chart summary */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-[#121212] border border-[#242424] rounded-3xl p-6">
          <div className="flex items-center gap-2.5 mb-4">
            <div className="w-8 h-8 rounded-xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center text-orange-400">
              <Target className="w-4.5 h-4.5" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-white block">CAC Recovery Period</h4>
              <span className="text-[10px] text-neutral-500 block">Days required to return marketing outflow</span>
            </div>
          </div>
          
          <div className="space-y-3 font-mono">
            {[
              { cohort: 'Enterprise (Dec 25)', days: 42, score: 98, status: 'Completed' },
              { cohort: 'Product Lead (Feb 26)', days: 65, score: 87, status: 'Completed' },
              { cohort: 'Blended Paid Ads (Jun 26)', days: 98, score: 62, status: 'Active Evaluation' }
            ].map((co) => (
              <div key={co.cohort} className="p-3 bg-[#0A0A0A] border border-[#242424] rounded-xl flex items-center justify-between text-xs">
                <span className="text-neutral-200 font-sans font-bold">{co.cohort}</span>
                <div className="flex items-center gap-4">
                  <span className="text-neutral-400 font-bold">{co.days} days</span>
                  <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${
                    co.score > 80 ? 'bg-emerald-500/10 text-emerald-400' : 'bg-orange-500/10 text-orange-400'
                  }`}>{co.status}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-[#121212] border border-[#242424] rounded-3xl p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2.5 mb-2">
              <div className="w-8 h-8 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400">
                <Activity className="w-4.5 h-4.5" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-white block">Annual Runway Buffer</h4>
                <span className="text-[10px] text-neutral-500 block">Evaluation of capital safety net margins</span>
              </div>
            </div>
            <p className="text-xs leading-relaxed text-neutral-400 my-4">
              With your latest Monthly Income compiled at <span className="text-white font-bold">{formattedValue(28165)}</span> against calculated cost outflows, the workspace maintains an institutional runway of <span className="text-white font-black">24.5 Months</span>.
            </p>
          </div>
          
          <div className="w-full bg-[#0A0A0A] border border-[#242424] rounded-2xl p-3 flex justify-between items-center text-xs">
            <span className="text-neutral-500 font-bold uppercase tracking-wider text-[10px]">Security Tier</span>
            <span className="text-[#4F8CFF] font-extrabold flex items-center gap-1">
              <Award className="w-3.5 h-3.5" />
              AAA Certified
            </span>
          </div>
        </div>
      </div>

    </div>
  );
}
