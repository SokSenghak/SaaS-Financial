import { useState, useMemo } from 'react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  ResponsiveContainer, 
  Cell,
  LineChart,
  Line
} from 'recharts';
import { 
  TrendingUp, 
  Download, 
  Calendar,
  Sparkles,
  Layers,
  ArrowUpRight,
  Filter
} from 'lucide-react';
import { Company, Currency, RevenueDataPoint } from '../types';
import { 
  yearlyRevenueData, 
  monthlyRevenueData, 
  weeklyRevenueData 
} from '../data/mockData';
import { motion, AnimatePresence } from 'motion/react';
import { showToast } from '../lib/toast';

interface RevenueCardProps {
  selectedCompany: Company;
  selectedCurrency: Currency;
}

type Timeframe = 'Weekly' | 'Monthly' | 'Yearly' | 'Custom Range';

export default function RevenueCard({ selectedCompany, selectedCurrency }: RevenueCardProps) {
  const [timeframe, setTimeframe] = useState<Timeframe>('Yearly');
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  // Generate beautiful sparkline data for Growth Velocity (last 30 days traction index)
  const sparklineData = useMemo(() => {
    const basePoints = [
      41, 44, 38, 48, 52, 46, 54, 58, 51, 62, 
      66, 60, 68, 73, 67, 72, 79, 74, 82, 88, 
      81, 89, 94, 87, 96, 102, 95, 107, 114, 126
    ];
    return basePoints.map((val, index) => ({
      day: index + 1,
      v: val
    }));
  }, []);

  // Derive charts data based on active timeframe
  const activeData = useMemo(() => {
    switch (timeframe) {
      case 'Weekly':
        return weeklyRevenueData;
      case 'Monthly':
        return monthlyRevenueData;
      case 'Yearly':
      default:
        return yearlyRevenueData;
    }
  }, [timeframe]);

  // Convert numbers based on currency selection rate
  const formatValue = (val: number) => {
    const rate = selectedCurrency.rate;
    const symbol = selectedCurrency.symbol;
    const converted = Math.round(val * rate);
    return `${symbol}${converted.toLocaleString()}`;
  };

  // Derive total sum
  const totalSum = useMemo(() => {
    if (timeframe === 'Yearly') {
      // Return specific $28,165 as total for September context if yearly, otherwise sum active
      return 28165;
    }
    return activeData.reduce((acc, curr) => acc + curr.revenue, 0);
  }, [activeData, timeframe]);

  const prevPeriodValue = useMemo(() => {
    if (timeframe === 'Yearly') return 24280;
    return Math.round(totalSum * 0.91);
  }, [totalSum, timeframe]);

  const growthPct = useMemo(() => {
    if (timeframe === 'Yearly') return '+8.3%';
    const pct = ((totalSum - prevPeriodValue) / prevPeriodValue) * 100;
    return `+${pct.toFixed(1)}%`;
  }, [totalSum, prevPeriodValue, timeframe]);

  // Export CSV Helper
  const handleExportCSV = () => {
    const headers = ['Label', 'Revenue', 'Previous Revenue', 'Forecast'];
    const rows = activeData.map(d => [
      d.label,
      Math.round(d.revenue * selectedCurrency.rate),
      Math.round(d.prevRevenue * selectedCurrency.rate),
      Math.round(d.forecast * selectedCurrency.rate)
    ]);
    const csvContent = "data:text/csv;charset=utf-8," 
      + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `${selectedCompany.name.toLowerCase().replace(/ /g, '_')}_revenue_report_${timeframe.toLowerCase()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleExportPDF = () => {
    showToast(`Generating high-fidelity SaaS financial PDF compilation for ${selectedCompany.name} (${selectedCurrency.code}). This has been requested for asynchronous compile.`, "success");
  };

  return (
    <div className="bg-[#121212] border border-[#242424] rounded-3xl p-6 relative overflow-hidden shadow-xl" id="revenue-overview-container">
      {/* Background radial highlight */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-blue-500/10 rounded-full blur-[100px] pointer-events-none" />
      
      {/* Header controls layout */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div>
          <span className="text-xs font-semibold text-neutral-400 tracking-wider uppercase block">Company Performance</span>
          <h2 className="text-2xl font-bold text-white mt-1">Revenue</h2>
        </div>

        {/* Timeframe selector controls */}
        <div className="flex items-center gap-1.5 p-1 bg-[#0A0A0A] rounded-full border border-[#242424] overflow-hidden" id="timeframe-controls">
          {(['Weekly', 'Monthly', 'Yearly', 'Custom Range'] as Timeframe[]).map((tf) => (
            <button
              id={`btn-timeframe-${tf.toLowerCase().replace(' ', '-')}`}
              key={tf}
              onClick={() => setTimeframe(tf)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold cursor-pointer transition-all duration-200 ${
                timeframe === tf 
                  ? 'bg-white text-[#0A0A0A] shadow-md' 
                  : 'text-[#8E8E93] hover:text-white'
              }`}
            >
              {tf}
            </button>
          ))}
        </div>

        {/* Action triggers */}
        <div className="flex items-center gap-2">
          <button
            id="export-pdf-trigger"
            onClick={handleExportPDF}
            className="p-2 bg-[#0A0A0A] hover:bg-neutral-900 border border-[#242424] rounded-full text-neutral-300 hover:text-white transition-all cursor-pointer"
            title="Export analytical PDF report"
          >
            <Layers className="w-4 h-4" />
          </button>
          <button
            id="export-csv-trigger"
            onClick={handleExportCSV}
            className="flex items-center gap-1 px-3 py-2 bg-[#0A0A0A] hover:bg-neutral-900 border border-[#242424] rounded-full text-xs font-semibold text-neutral-300 hover:text-white transition-all cursor-pointer"
            title="Download Excel CSV dataset"
          >
            <Download className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Export CSV</span>
          </button>
        </div>
      </div>

      {/* Numerical Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 mb-8 items-center pb-2">
        {/* Left Side: Revenue Numbers */}
        <div className="md:col-span-7 flex flex-col justify-center">
          <span className="text-[11px] font-bold text-neutral-400 uppercase tracking-wider block mb-1">Total revenue</span>
          <div className="flex items-baseline gap-3 flex-wrap">
            <span className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight leading-none" id="total-revenue-summary-counter">
              {formatValue(totalSum)}
            </span>
            <div className="flex items-center gap-1 px-2.5 py-1 bg-emerald-500/10 text-emerald-400 rounded-full text-xs font-bold border border-emerald-500/20">
              <TrendingUp className="w-3 h-3" />
              <span>{growthPct}</span>
            </div>
          </div>
          <span className="text-xs text-neutral-500 font-semibold mt-1">
            vs {formatValue(prevPeriodValue)} last period
          </span>
        </div>

        {/* Right Side: Growth Velocity Sparkline Component */}
        <div className="md:col-span-5 bg-[#18181A]/90 border border-[#28282B] rounded-2xl p-4 flex items-center justify-between gap-4 shadow-xl relative overflow-hidden" id="growth-velocity-widget">
          {/* Subtle accent highlight gradient behind the sparkline info */}
          <div className="absolute top-0 right-0 w-24 h-24 bg-blue-500/5 rounded-full blur-2xl pointer-events-none" />
          
          <div className="space-y-1">
            <div className="flex items-center gap-1.5 text-[10px] font-bold text-neutral-400 uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5 text-blue-400" />
              <span>Growth Velocity</span>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-bold font-mono text-white tracking-tight leading-none">
                +14.8%
              </span>
              <div className="flex items-center text-[10px] text-emerald-400 font-bold bg-emerald-500/10 border border-emerald-500/10 px-1.5 py-0.5 rounded-md">
                <ArrowUpRight className="w-3 h-3 mr-0.5" />
                <span>3.2% acc.</span>
              </div>
            </div>
            <p className="text-[10px] text-neutral-500 font-medium">
              30-day compound momentum index
            </p>
          </div>

          <div className="h-12 w-28 shrink-0" id="growth-velocity-sparkline">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={sparklineData}>
                <Line 
                  type="monotone" 
                  dataKey="v" 
                  stroke="#4F8CFF" 
                  strokeWidth={2} 
                  dot={false}
                  isAnimationActive={true}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Main Bar Chart Visualization */}
      <div className="h-72 w-full mt-4" id="revenue-barchart-stage">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart 
            data={activeData} 
            margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
            onMouseMove={(state) => {
              if (state && state.activeTooltipIndex !== undefined) {
                setHoveredIndex(state.activeTooltipIndex);
              }
            }}
            onMouseLeave={() => setHoveredIndex(null)}
          >
            <defs>
              {/* Slate Gradient & Blue highlights */}
              <linearGradient id="greyBarGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#2E2E32" stopOpacity={0.85} />
                <stop offset="100%" stopColor="#1C1C1E" stopOpacity={1} />
              </linearGradient>
              <linearGradient id="activeBlueGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#7DA9FF" stopOpacity={1} />
                <stop offset="100%" stopColor="#3772FF" stopOpacity={1} />
              </linearGradient>
              <linearGradient id="highlightBorderGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#A5C4FF" />
                <stop offset="100%" stopColor="#4F8CFF" />
              </linearGradient>
            </defs>

            <XAxis 
              dataKey="label" 
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#8E8E93', fontSize: 11, fontWeight: 'medium' }}
              dy={10}
            />
            <YAxis 
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#8E8E93', fontSize: 10 }}
              tickFormatter={(v) => `${selectedCurrency.symbol}${Math.round(v * selectedCurrency.rate)}`}
              dx={-8}
            />
            <Tooltip 
              cursor={{ fill: 'rgba(255, 255, 255, 0.02)', radius: 12 }}
              content={({ active, payload }) => {
                if (active && payload && payload.length) {
                  const data = payload[0].payload as RevenueDataPoint;
                  return (
                    <div className="bg-[#121212]/95 border border-[#242424] rounded-2xl p-3 shadow-2xl backdrop-blur-md">
                      <p className="text-[10px] text-neutral-400 uppercase tracking-wider font-bold mb-1">{data.label} Period</p>
                      <div className="space-y-1 font-mono">
                        <p className="text-xs text-white flex justify-between gap-6">
                          <span className="font-semibold font-sans">Revenue:</span> 
                          <span className="font-bold text-[#4F8CFF]">{formatValue(data.revenue)}</span>
                        </p>
                        <p className="text-[11px] text-neutral-400 flex justify-between gap-6">
                          <span className="font-sans">Comparison:</span> 
                          <span>{formatValue(data.prevRevenue)}</span>
                        </p>
                        <p className="text-[11px] text-neutral-500 flex justify-between gap-6">
                          <span className="font-sans">Predictive Target:</span> 
                          <span>{formatValue(data.forecast)}</span>
                        </p>
                      </div>
                    </div>
                  );
                }
                return null;
              }}
            />
            <Bar 
              dataKey="revenue" 
              radius={[10, 10, 0, 0]} 
              maxBarSize={44}
            >
              {activeData.map((entry, index) => {
                // Highlight September (index 2 in yearly dataset) or any active clicked index to emulate custom designer bubble
                const isHighlight = timeframe === 'Yearly' ? index === 2 : entry.revenue === Math.max(...activeData.map(d => d.revenue));
                
                return (
                  <Cell 
                    key={`cell-${index}`} 
                    fill={isHighlight ? 'url(#activeBlueGrad)' : 'url(#greyBarGrad)'}
                    stroke={isHighlight ? '#7DA9FF' : '#242424'}
                    strokeWidth={1}
                    className="transition-all duration-300"
                  />
                );
              })}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Floating Highlight Pill indicator strictly matching the beautiful Stripe layout illustration */}
      {timeframe === 'Yearly' && (
        <div className="hidden lg:flex flex-col items-center absolute md:bottom-28 lg:bottom-[138px] left-[32.5%] xl:left-[30.5%] z-10 pointer-events-none scale-90 sm:scale-100">
          <div className="bg-[#4F8CFF] text-[#0A0A0A] text-[10px] font-extrabold px-2.5 py-1 rounded-full shadow-lg flex items-center gap-1 border border-white/20">
            <span>+12%</span>
          </div>
          <div className="w-[1.5px] h-10 bg-gradient-to-b from-[#4F8CFF] to-transparent" />
        </div>
      )}
      
      {/* Bottom context caption */}
      <div className="mt-4 flex items-center justify-between border-t border-[#242424]/60 pt-4" id="revenue-overview-meta">
        <div className="flex items-center gap-2 text-xs text-[#8E8E93]">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
          <span>Updates automatically with Stripe & Linear telemetry hook</span>
        </div>
        <div className="text-[11px] font-mono text-[#8E8E93]">
          Ref: UTC-07 Fiscal Tracker
        </div>
      </div>
    </div>
  );
}
