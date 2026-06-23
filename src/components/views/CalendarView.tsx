import React, { useState, useMemo } from 'react';
import { 
  ChevronLeft, 
  ChevronRight, 
  Calendar as CalendarIcon, 
  Clock, 
  Plus, 
  TrendingUp, 
  CreditCard,
  CheckCircle,
  AlertTriangle
} from 'lucide-react';
import { Company, Currency, CalendarSchedule } from '../../types';
import { calendarPayments } from '../../data/mockData';
import { motion, AnimatePresence } from 'motion/react';

interface CalendarViewProps {
  selectedCompany: Company;
  selectedCurrency: Currency;
}

export default function CalendarView({ selectedCompany, selectedCurrency }: CalendarViewProps) {
  const [currentYear, setCurrentYear] = useState(2026);
  const [currentMonth, setCurrentMonth] = useState(5); // June
  const [selectedDay, setSelectedDay] = useState<number | null>(24); // default active selection

  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June', 
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const daysOfWeek = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

  const daysInJune = 30;

  const formatValue = (val: number) => {
    return `${selectedCurrency.symbol}${Math.round(val * selectedCurrency.rate).toLocaleString()}`;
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

  const activePayments = useMemo(() => {
    if (selectedDay === null) return [];
    return calendarPayments.filter(p => p.day === selectedDay);
  }, [selectedDay]);

  return (
    <div className="space-y-6 animate-slice-left" id="calendar-view-panel">
      
      {/* Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold text-neutral-400 tracking-wider uppercase block">Corporate Payout Timetable</span>
          <h2 className="text-2xl font-bold text-white mt-1">SaaS Calendar Ledger</h2>
        </div>

        <div className="flex items-center gap-1.5 px-3 py-1.5 bg-white/5 border border-white/5 rounded-full text-xs font-semibold text-neutral-300">
          <Clock className="w-4 h-4 text-emerald-400 animate-pulse" />
          <span>June Active Billing Loop Running</span>
        </div>
      </div>

      {/* Grid: Left - Large Calendar view, Right - Day Schedule Detail pane */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 w-full">
        
        {/* Large Calendar (8 cols) */}
        <div className="lg:col-span-8 bg-[#121212] border border-[#242424] rounded-3xl p-6 shadow-xl">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-sm font-bold text-white uppercase block">
              {monthNames[currentMonth]} {currentYear} Ledger
            </h3>

            <div className="flex gap-2">
              <button 
                onClick={handlePrevMonth}
                className="p-1.5 bg-[#0A0A0A] hover:bg-neutral-900 border border-[#242424] rounded-full text-neutral-400 hover:text-white cursor-pointer transition-all"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button 
                onClick={handleNextMonth}
                className="p-1.5 bg-[#0A0A0A] hover:bg-neutral-900 border border-[#242424] rounded-full text-neutral-400 hover:text-white cursor-pointer transition-all"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Weekday indicator columns */}
          <div className="grid grid-cols-7 gap-2 text-center text-[10px] font-bold text-neutral-500 uppercase pb-2 mb-2 border-b border-[#242424]/60">
            {daysOfWeek.map((d) => (
              <span key={d} className="truncate">{d.substring(0, 3)}</span>
            ))}
          </div>

          {/* Grid Layout of Days */}
          <div className="grid grid-cols-7 gap-2">
            {Array.from({ length: daysInJune }).map((_, idx) => {
              const dayNum = idx + 1;
              const payments = calendarPayments.filter(p => p.day === dayNum);
              const hasPayments = payments.length > 0;
              const isSelected = selectedDay === dayNum;
              const isWeekend = [6, 7, 13, 14, 20, 21, 27, 28].includes(dayNum);

              return (
                <button
                  key={dayNum}
                  onClick={() => setSelectedDay(dayNum)}
                  className={`aspect-square relative rounded-2xl flex flex-col items-start justify-between p-2 cursor-pointer transition-all duration-150 text-left outline-none ${
                    isSelected 
                      ? 'bg-blue-600 text-white shadow-xl shadow-blue-500/10 scale-[1.03] z-10' 
                      : isWeekend
                        ? 'bg-neutral-950/45 text-neutral-600 bg-[linear-gradient(45deg,#242424_10%,transparent_10%,transparent_50%,#242424_50%,#242424_60%,transparent_60%,transparent)] bg-[length:8px_8px]'
                        : 'bg-[#0A0A0A] hover:bg-neutral-800 border border-[#242424]/40 hover:border-neutral-700 text-neutral-300'
                  }`}
                >
                  <span className="text-xs font-bold">{dayNum}</span>

                  <div className="w-full flex justify-end">
                    {hasPayments && (
                      <span className={`w-2 h-2 rounded-full ${
                        isSelected 
                          ? 'bg-white' 
                          : payments.some(p => p.status === 'Upcoming') ? 'bg-amber-400 animate-pulse' : 'bg-emerald-400'
                      }`} />
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Day Detail panel (4 cols) */}
        <div className="lg:col-span-4 flex flex-col justify-between gap-6">
          
          {/* Active Ledger item detail */}
          <div className="bg-[#121212] border border-[#242424] rounded-3xl p-6 flex-1 shadow-xl flex flex-col justify-between min-h-[280px]">
            <div>
              <div className="flex items-center gap-2 mb-4 border-b border-[#242424] pb-3">
                <CalendarIcon className="w-4.5 h-4.5 text-[#4F8CFF]" />
                <h4 className="text-xs font-bold text-white uppercase block">
                  Day {selectedDay} Schedule
                </h4>
              </div>

              <div className="space-y-3">
                {activePayments.length > 0 ? (
                  activePayments.map((schedule, idx) => (
                    <div key={idx} className="p-3 bg-[#0A0A0A] border border-[#242424] rounded-xl space-y-2">
                      <div className="flex justify-between items-center text-xs">
                        <span className="font-bold text-white">{schedule.customer}</span>
                        <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${
                          schedule.status === 'Paid' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-amber-500/10 text-amber-400'
                        }`}>
                          {schedule.status}
                        </span>
                      </div>
                      <div className="flex justify-between items-center text-[11px] font-mono leading-none">
                        <span className="text-neutral-500">Value:</span>
                        <span className="text-blue-400 font-extrabold">{formatValue(schedule.amount)}</span>
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="text-xs italic text-neutral-500 text-center py-6">
                    Clear payment ledger on this date. No automatic payouts are scheduled.
                  </p>
                )}
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-[#242424]/60 bg-[#0A0A0A] p-3 rounded-2xl flex items-center justify-between text-xs">
              <span className="text-neutral-500 font-bold uppercase tracking-wider text-[10px]">Active Buffer</span>
              <span className="text-emerald-400 font-extrabold">+12.4% health rating</span>
            </div>
          </div>

          {/* Quick billing tips */}
          <div className="bg-[#121212] border border-[#242424] rounded-3xl p-6 shadow-xl space-y-1.5">
            <span className="text-[10px] uppercase font-bold text-neutral-500 block">Stripe Ledger Recommendation</span>
            <h4 className="text-xs font-bold text-white">Consolidate payouts weekly</h4>
            <p className="text-[11px] leading-relaxed text-neutral-400">
              Merging transaction receipts into single Friday sweeps reduces standard banking transfer penalties by up to 14%.
            </p>
          </div>

        </div>

      </div>

    </div>
  );
}
