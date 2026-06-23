import { useState, useMemo } from 'react';
import { 
  PieChart, 
  Pie, 
  Cell, 
  ResponsiveContainer 
} from 'recharts';
import { 
  DollarSign, 
  Sparkles,
  Info,
  TrendingDown,
  ArrowUpRight,
  TrendingUp,
  Tag
} from 'lucide-react';
import { Company, Currency, ExpenseCategory } from '../types';
import { expenseCategories } from '../data/mockData';
import { motion, AnimatePresence } from 'motion/react';

interface SpendingCardProps {
  selectedCompany: Company;
  selectedCurrency: Currency;
}

export default function SpendingCard({ selectedCompany, selectedCurrency }: SpendingCardProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [timeframe, setTimeframe] = useState<'30 Days' | '90 Days' | 'Yearly'>('30 Days');

  // Convert category amounts using currency rate
  const convertedCategories = useMemo(() => {
    const rate = selectedCurrency.rate;
    return expenseCategories.map(cat => ({
      ...cat,
      amount: Math.round(cat.amount * rate)
    }));
  }, [selectedCurrency]);

  const totalSpending = useMemo(() => {
    return convertedCategories.reduce((acc, curr) => acc + curr.amount, 0);
  }, [convertedCategories]);

  return (
    <div className="bg-[#121212] border border-[#242424] rounded-3xl p-6 flex flex-col justify-between shadow-xl relative overflow-hidden h-full min-h-[460px]" id="spending-analytics-widget">
      {/* Upper Layout */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <div>
            <span className="text-[10px] font-bold text-neutral-500 uppercase tracking-wider block">Outflows Distribution</span>
            <h3 className="text-sm font-bold text-white mt-0.5">Spending</h3>
          </div>

          {/* Timeframe picker */}
          <div className="relative">
            <select
              id="spending-timeframe-picker"
              value={timeframe}
              onChange={(e) => setTimeframe(e.target.value as any)}
              className="bg-[#0A0A0A] border border-[#242424] text-[#8E8E93] hover:text-white text-[10px] font-semibold rounded-full px-3 py-1.5 focus:outline-none focus:border-neutral-500 transition-all cursor-pointer"
            >
              <option value="30 Days">Last 30 Days</option>
              <option value="90 Days">Last 90 Days</option>
              <option value="Yearly">This Fiscal Year</option>
            </select>
          </div>
        </div>

        {/* Donut Chart Visualization with centered total and hover readout */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 my-4">
          <div className="w-44 h-44 relative flex items-center justify-center shrink-0">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={convertedCategories}
                  cx="50%"
                  cy="50%"
                  innerRadius={55}
                  outerRadius={75}
                  paddingAngle={4}
                  dataKey="amount"
                  onMouseEnter={(_, index) => setActiveIndex(index)}
                  onMouseLeave={() => setActiveIndex(null)}
                >
                  {convertedCategories.map((entry, index) => (
                    <Cell 
                      key={`cell-${index}`} 
                      fill={entry.color} 
                      className="cursor-pointer outline-none transition-opacity duration-200"
                      style={{
                        opacity: activeIndex === null || activeIndex === index ? 1 : 0.4,
                        filter: activeIndex === index ? 'drop-shadow(0 4px 12px rgba(255,255,255,0.05))' : 'none'
                      }}
                    />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>

            {/* Absolute Centered text Displaying Total spending */}
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span className="text-[10px] uppercase font-bold text-neutral-500 tracking-wider">Total</span>
              <span className="text-lg font-black text-white tracking-tight leading-none mt-0.5" id="total-spending-donut-counter">
                {selectedCurrency.symbol}{totalSpending.toLocaleString()}
              </span>
              <span className="text-[9px] text-[#22C55E] mt-1 font-bold flex items-center gap-0.5">
                <TrendingDown className="w-2.5 h-2.5" />
                <span>6% down</span>
              </span>
            </div>
          </div>

          {/* Interactive Legends with hovered states */}
          <div className="flex-1 space-y-1.5 w-full">
            {convertedCategories.map((category, index) => {
              const isHovered = activeIndex === index;
              return (
                <div
                  key={category.name}
                  onMouseEnter={() => setActiveIndex(index)}
                  onMouseLeave={() => setActiveIndex(null)}
                  className={`flex items-center justify-between p-1.5 rounded-xl transition-all duration-150 ${
                    isHovered ? 'bg-white/5' : ''
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <span 
                      className="w-2.5 h-2.5 rounded-full shrink-0 transition-transform" 
                      style={{ 
                        backgroundColor: category.color,
                        transform: isHovered ? 'scale(1.2)' : 'none' 
                      }} 
                    />
                    <span className={`text-[11px] font-medium transition-colors ${
                      isHovered ? 'text-white' : 'text-neutral-400'
                    }`}>
                      {category.name}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 text-right">
                    <span className="text-[11px] font-mono font-bold text-white">
                      {selectedCurrency.symbol}{category.amount.toLocaleString()}
                    </span>
                    <span className="text-[9.5px] font-mono text-neutral-500 font-semibold">
                      ({category.percentage}%)
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Footer dynamic intelligence highlight box matching look-and-feel of image */}
      <div className="bg-[#0A0A0A] border border-[#242424] rounded-2xl p-3 flex items-start gap-2.5 mt-3">
        <div className="w-7 h-7 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center shrink-0 mt-0.5">
          <Info className="w-3.5 h-3.5 text-emerald-400" />
        </div>
        <div>
          <p className="text-[10px] leading-relaxed text-neutral-400 font-medium">
            Most expenses are allocated towards <span className="text-white font-bold">Operations</span> and <span className="text-white font-bold">Marketing</span>. Internet & Telephone costs remains fully flat with zero variance.
          </p>
        </div>
      </div>
    </div>
  );
}
