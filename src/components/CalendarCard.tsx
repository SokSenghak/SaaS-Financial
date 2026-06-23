import { useState, useMemo } from 'react';
import { 
  ChevronLeft, 
  ChevronRight, 
  Calendar as CalendarIcon,
  Clock,
  CheckCircle,
  TrendingUp,
  CreditCard,
  MessageSquare,
  Sparkles
} from 'lucide-react';
import { Company, Currency, CalendarSchedule } from '../types';
import { calendarPayments } from '../data/mockData';
import { motion, AnimatePresence } from 'motion/react';

interface CalendarCardProps {
  selectedCompany: Company;
  selectedCurrency: Currency;
}

export default function CalendarCard({ selectedCompany, selectedCurrency }: CalendarCardProps) {
  // Current local time is 2026-06-22
  const [currentYear, setCurrentYear] = useState(2026);
  const [currentMonth, setCurrentMonth] = useState(5); // 0-indexed, so 5 = June
  const [selectedDay, setSelectedDay] = useState<number | null>(11); // August 11 or June 11 corresponding to $1,434 payout

  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June', 
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const daysOfWeek = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];

  // Total days in June 2026 (30 days)
  const totalDays = 30;
  // Starting day of the week for June 1st 2026 is Monday (which aligns perfectly!)
  const startingDayOffset = 0; 

  // Get active schedule on selected day
  const activeSchedulesOnDay = useMemo(() => {
    if (selectedDay === null) return [];
    return calendarPayments.filter(p => p.day === selectedDay);
  }, [selectedDay]);

  // Convert payout values using selected currency rate
  const formatValue = (val: number) => {
    const rate = selectedCurrency.rate;
    const symbol = selectedCurrency.symbol;
    const converted = Math.round(val * rate);
    return `${symbol}${converted.toLocaleString()}`;
  };

  const handlePrevMonth = () => {
    if (currentMonth === 0) {
      setCurrentMonth(11);
      setCurrentYear(currentYear - 1);
    } else {
      setCurrentMonth(currentMonth - 1);
    }
  };

  const handleNextMonth = () => {
    if (currentMonth === 11) {
      setCurrentMonth(0);
      setCurrentYear(currentYear + 1);
    } else {
      setCurrentMonth(currentMonth + 1);
    }
  };

  return (
    <div className="bg-[#121212] border border-[#242424] rounded-3xl p-6 flex flex-col justify-between shadow-xl relative overflow-hidden h-full min-h-[460px]" id="calendar-widget-container">
      {/* Upper Calendar controls */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <button 
            onClick={handlePrevMonth}
            className="p-1.5 bg-[#0A0A0A] hover:bg-neutral-900 border border-[#242424] rounded-full text-neutral-400 hover:text-white transition-all cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          
          <div className="flex items-center gap-1.5">
            <span className="text-sm font-bold text-white transition-all">
              {monthNames[currentMonth]}, {currentYear}
            </span>
          </div>

          <button 
            onClick={handleNextMonth}
            className="p-1.5 bg-[#0A0A0A] hover:bg-neutral-900 border border-[#242424] rounded-full text-neutral-400 hover:text-white transition-all cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* Days of Week Row */}
        <div className="grid grid-cols-7 gap-1 text-center mb-2">
          {daysOfWeek.map((day, idx) => (
            <span key={idx} className="text-[10px] font-bold text-neutral-500 uppercase py-1">
              {day}
            </span>
          ))}
        </div>

        {/* Calendar Grid Days */}
        <div className="grid grid-cols-7 gap-1">
          {/* Calendar day entries (June 1 - 30) */}
          {Array.from({ length: totalDays }).map((_, idx) => {
            const dayNum = idx + 1;
            const payments = calendarPayments.filter(p => p.day === dayNum);
            const hasPayments = payments.length > 0;
            const hasOverdue = payments.some(p => p.status === 'Overdue');
            const hasUpcoming = payments.some(p => p.status === 'Upcoming');
            const isSelected = selectedDay === dayNum;

            // Patterned blackout days to emulate the exact Stripe style diagonal stripes on weekends
            // Weekends in June 2026 are: 6-7, 13-14, 20-21, 27-28
            const isWeekend = [6, 7, 13, 14, 20, 21, 27, 28].includes(dayNum);

            return (
              <button
                key={dayNum}
                onClick={() => setSelectedDay(dayNum)}
                className={`relative aspect-square rounded-xl text-xs font-semibold flex items-center justify-center cursor-pointer overflow-hidden transition-all duration-150 ${
                  isSelected 
                    ? 'bg-[#3772FF] text-white shadow-xl shadow-blue-500/20 scale-105 z-10' 
                    : isWeekend
                      ? 'bg-neutral-950/45 text-neutral-600 bg-[linear-gradient(45deg,#242424_12%,transparent_12%,transparent_50%,#242424_50%,#242424_62%,transparent_62%,transparent)] bg-[length:6px_6px]'
                      : 'bg-[#18181B] hover:bg-neutral-800 text-neutral-300'
                }`}
              >
                {/* Day Number text value */}
                <span className="relative z-10">{dayNum}</span>

                {/* Tiny payment status indicator tags */}
                {hasPayments && !isSelected && (
                  <span className={`absolute bottom-1 w-1 h-1 rounded-full ${
                    hasOverdue ? 'bg-red-500' : hasUpcoming ? 'bg-amber-400' : 'bg-[#4F8CFF]'
                  }`} />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Detail panel of selected day with interactive feedback */}
      <div className="my-3 border-t border-[#242424]/60 pt-3 flex-1 min-h-[85px]">
        <AnimatePresence mode="wait">
          {activeSchedulesOnDay.length > 0 ? (
            <motion.div 
              key="schedule-list"
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              className="space-y-1.5"
            >
              {activeSchedulesOnDay.map((schedule, i) => (
                <div key={i} className="flex items-center justify-between p-2 bg-[#0A0A0A] border border-[#242424] rounded-xl text-xs">
                  <div className="flex items-center gap-2">
                    <span className={`w-2 h-2 rounded-full ${
                      schedule.status === 'Paid' 
                        ? 'bg-emerald-400' 
                        : 'bg-amber-400 animate-pulse'
                    }`} />
                    <span className="font-semibold text-white truncate max-w-[120px]">{schedule.customer}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-neutral-400">{formatValue(schedule.amount)}</span>
                    <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${
                      schedule.status === 'Paid' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-amber-500/10 text-amber-400'
                    }`}>
                      {schedule.status}
                    </span>
                  </div>
                </div>
              ))}
            </motion.div>
          ) : (
            <motion.div 
              key="no-schedule"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-center py-4 text-[#8E8E93]"
            >
              <span className="text-[11px] block italic">Clear payment ledger on Day {selectedDay || 'selected'}.</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Bottom KPI block matching the screenshot exactly */}
      <div className="bg-[#0A0A0A] border border-[#242424] rounded-2xl p-3 flex items-center justify-between" id="calendar-kpi-footer">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-white/[0.04] border border-[#242424] flex items-center justify-center text-[#4F8CFF]">
            <Clock className="w-4 h-4" />
          </div>
          <div>
            <span className="text-[10px] font-bold text-neutral-500 uppercase tracking-wider block">Est. Daily Net</span>
            <span className="text-lg font-bold text-white tracking-tight" id="calendar-daily-payout-counter">
              {formatValue(1434)}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-1 font-bold text-emerald-400 text-xs px-2 py-0.5 bg-emerald-500/10 rounded-full border border-emerald-500/20">
          <TrendingUp className="w-3.5 h-3.5" />
          <span>+12.4%</span>
        </div>
      </div>
    </div>
  );
}
