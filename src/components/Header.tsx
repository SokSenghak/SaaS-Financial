import React, { useState } from 'react';
import { 
  Search, 
  Bell, 
  ChevronDown, 
  Sparkles, 
  Building2, 
  DollarSign, 
  Check, 
  Sun, 
  Moon,
  Info 
} from 'lucide-react';
import { Company, Currency } from '../types';
import { companies, currencies } from '../data/mockData';
import { motion, AnimatePresence } from 'motion/react';
import { showToast } from '../lib/toast';

interface HeaderProps {
  selectedCompany: Company;
  setSelectedCompany: (c: Company) => void;
  selectedCurrency: Currency;
  setSelectedCurrency: (c: Currency) => void;
  isDarkMode: boolean;
  setIsDarkMode: (dark: boolean) => void;
  onSearch: (query: string) => void;
}

export default function Header({
  selectedCompany,
  setSelectedCompany,
  selectedCurrency,
  setSelectedCurrency,
  isDarkMode,
  setIsDarkMode,
  onSearch
}: HeaderProps) {
  const [showCompanyDropdown, setShowCompanyDropdown] = useState(false);
  const [showCurrencyDropdown, setShowCurrencyDropdown] = useState(false);
  const [showNotificationPanel, setShowNotificationPanel] = useState(false);
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);
  const [searchVal, setSearchVal] = useState('');

  // Sample notifications list
  const [notifications, setNotifications] = useState([
    { id: 1, title: 'Payout Scheduled', text: '$1,434 transfer initiated to Stripe account ending in 8890.', read: false, time: '10m ago' },
    { id: 2, title: 'Overdue Warning', text: 'Acme SaaS Corp invoice INV-2026-005 ($8,750) is 10 days past due.', read: false, time: '2h ago' },
    { id: 3, title: 'Billing Generated', text: 'Supabase Inc monthly database license generated ($14,300).', read: true, time: '2d ago' },
  ]);

  const unreadCount = notifications.filter(n => !n.read).length;

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchVal(e.target.value);
    onSearch(e.target.value);
  };

  const markAllRead = () => {
    setNotifications(notifications.map(n => ({ ...n, read: true })));
  };

  return (
    <header className="w-full flex items-center justify-between gap-4">
      {/* Search Input */}
      <div className="flex-1 max-w-md relative flex items-center">
        <Search className="absolute left-4 w-4 h-4 text-[#8E8E93]" />
        <input 
          id="global-search"
          type="text" 
          value={searchVal}
          onChange={handleSearchChange}
          placeholder="Search projects, invoices, clients, or metadata..." 
          className="w-full bg-[#121212] border border-[#242424] text-white text-sm rounded-full py-2.5 pl-11 pr-4 focus:outline-none focus:border-white transition-all duration-200 placeholder-[#8E8E93]"
        />
      </div>

      {/* Control Widgets & Settings */}
      <div className="flex items-center gap-3">
        
        {/* Company Switcher */}
        <div className="relative">
          <button 
            id="company-switcher-btn"
            onClick={() => {
              setShowCompanyDropdown(!showCompanyDropdown);
              setShowCurrencyDropdown(false);
              setShowNotificationPanel(false);
              setShowProfileDropdown(false);
            }}
            className="flex items-center gap-2 px-4 py-2 bg-[#121212] border border-[#242424] rounded-full hover:border-[#4F8CFF]/50 transition-all text-xs font-semibold text-white cursor-pointer"
          >
            <Building2 className="w-3.5 h-3.5 text-[#4F8CFF]" />
            <span>{selectedCompany.name}</span>
            <ChevronDown className="w-3.5 h-3.5 text-[#8E8E93]" />
          </button>

          <AnimatePresence>
            {showCompanyDropdown && (
              <motion.div 
                id="company-dropdown-list"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="absolute right-0 mt-2 w-56 bg-[#121212] border border-[#242424] rounded-2xl shadow-xl p-2 z-40 overflow-hidden"
              >
                <div className="px-3 py-1.5 text-[10px] uppercase tracking-wider font-semibold text-[#8E8E93]">
                  Select Workspace
                </div>
                <div className="space-y-1">
                  {companies.map((company) => (
                    <button
                      key={company.id}
                      onClick={() => {
                        setSelectedCompany(company);
                        setShowCompanyDropdown(false);
                      }}
                      className={`w-full flex items-center justify-between text-left p-2.5 rounded-xl text-xs font-medium cursor-pointer transition-colors ${
                        company.id === selectedCompany.id 
                          ? 'bg-white/10 text-white' 
                          : 'text-[#8E8E93] hover:bg-white/5 hover:text-white'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <span className={`w-2 h-2 rounded-full bg-gradient-to-r ${company.logoColor}`} />
                        <span>{company.name}</span>
                      </div>
                      {company.id === selectedCompany.id && <Check className="w-3.5 h-3.5 text-emerald-400" />}
                    </button>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Currency Switcher */}
        <div className="relative">
          <button 
            id="currency-switcher-btn"
            onClick={() => {
              setShowCurrencyDropdown(!showCurrencyDropdown);
              setShowCompanyDropdown(false);
              setShowNotificationPanel(false);
              setShowProfileDropdown(false);
            }}
            className="flex items-center gap-2 px-4 py-2 bg-[#121212] border border-[#242424] rounded-full hover:border-white/30 transition-all text-xs font-semibold text-white cursor-pointer"
          >
            <DollarSign className="w-3.5 h-3.5 text-emerald-400" />
            <span>{selectedCurrency.code} ({selectedCurrency.symbol})</span>
            <ChevronDown className="w-3.5 h-3.5 text-[#8E8E93]" />
          </button>

          <AnimatePresence>
            {showCurrencyDropdown && (
              <motion.div 
                id="currency-dropdown-list"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="absolute right-0 mt-2 w-44 bg-[#121212] border border-[#242424] rounded-2xl shadow-xl p-2 z-40 overflow-hidden"
              >
                <div className="px-3 py-1.5 text-[10px] uppercase tracking-wider font-semibold text-[#8E8E93]">
                  Select Currency
                </div>
                <div className="space-y-1">
                  {currencies.map((curr) => (
                    <button
                      key={curr.code}
                      onClick={() => {
                        setSelectedCurrency(curr);
                        setShowCurrencyDropdown(false);
                      }}
                      className={`w-full flex items-center justify-between text-left p-2 rounded-xl text-xs font-medium cursor-pointer transition-colors ${
                        curr.code === selectedCurrency.code 
                          ? 'bg-white/10 text-white' 
                          : 'text-[#8E8E93] hover:bg-white/5 hover:text-white'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <span className="text-emerald-400 font-mono text-center w-4 inline-block">{curr.symbol}</span>
                        <span>{curr.code}</span>
                      </div>
                      {curr.code === selectedCurrency.code && <Check className="w-3.5 h-3.5 text-emerald-400" />}
                    </button>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Theme Toggler */}
        <button
          id="theme-toggler"
          onClick={() => {
            setIsDarkMode(!isDarkMode);
            showToast(`SaaS Dashboard looks premium in Obsidian Midnight Dark mode. Light mode toggle simulated successfully.`, "info");
          }}
          className="p-2.5 rounded-full bg-[#121212] border border-[#242424] text-[#8E8E93] hover:text-white hover:border-white/30 transition-all cursor-pointer"
          title="Toggle UI presets"
        >
          {isDarkMode ? <Sun className="w-4 h-4 text-amber-500" /> : <Moon className="w-4 h-4" />}
        </button>

        {/* Notification Bell */}
        <div className="relative">
          <button 
            id="notification-bell-btn"
            onClick={() => {
              setShowNotificationPanel(!showNotificationPanel);
              setShowCompanyDropdown(false);
              setShowCurrencyDropdown(false);
              setShowProfileDropdown(false);
            }}
            className="p-2.5 rounded-full bg-[#121212] border border-[#242424] text-[#8E8E93] hover:text-white hover:border-white/30 transition-all relative cursor-pointer"
          >
            <Bell className="w-4 h-4" />
            {unreadCount > 0 && (
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full animate-pulse" />
            )}
          </button>

          <AnimatePresence>
            {showNotificationPanel && (
              <motion.div 
                id="notifications-panel"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="absolute right-0 mt-2 w-80 bg-[#121212] border border-[#242424] rounded-2xl shadow-xl p-3 z-40"
              >
                <div className="flex items-center justify-between pb-2 mb-2 border-b border-[#242424]" id="notif-header">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-white">
                    <Sparkles className="w-3.5 h-3.5 text-yellow-400" />
                    <span>Real-time Operations</span>
                  </div>
                  {unreadCount > 0 && (
                    <button 
                      onClick={markAllRead}
                      className="text-[10px] text-blue-400 hover:underline cursor-pointer font-medium"
                    >
                      Clear alerts
                    </button>
                  )}
                </div>

                <div className="space-y-2 max-h-60 overflow-y-auto">
                  {notifications.map((notif) => (
                    <div 
                      key={notif.id}
                      className={`p-2.5 rounded-xl text-xs transition-colors ${
                        notif.read ? 'bg-white/[0.02] text-neutral-400' : 'bg-white/[0.06] text-white border-l-2 border-blue-400'
                      }`}
                    >
                      <div className="flex justify-between font-semibold mb-1">
                        <span>{notif.title}</span>
                        <span className="text-[10px] font-normal text-neutral-500">{notif.time}</span>
                      </div>
                      <p className="text-[11px] leading-relaxed text-neutral-400">{notif.text}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-3 pt-2 text-center border-t border-[#242424]">
                  <span className="text-[10px] font-semibold text-neutral-500 uppercase">Live Sandbox Active</span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Separator Divider */}
        <div className="w-[1px] h-6 bg-[#242424]" />

        {/* User Profile */}
        <div className="relative">
          <button 
            id="user-profile-btn"
            onClick={() => {
              setShowProfileDropdown(!showProfileDropdown);
              setShowCompanyDropdown(false);
              setShowCurrencyDropdown(false);
              setShowNotificationPanel(false);
            }}
            className="flex items-center gap-3 pl-2 pr-4 py-1.5 bg-[#121212] border border-[#242424] rounded-full hover:border-[#242424] hover:bg-neutral-900 duration-200 text-left transition-all cursor-pointer"
          >
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=120" 
                alt="Emma Parson profile"
                referrerPolicy="no-referrer"
                className="w-8 h-8 rounded-full border border-white/20 object-cover"
              />
              <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 rounded-full border-2 border-[#121212]" />
            </div>
            
            <div className="hidden sm:flex flex-col">
              <span className="text-xs font-semibold text-white leading-tight">Emma Parson</span>
              <span className="text-[10px] text-[#8E8E93]">emma.pars@gmail.com</span>
            </div>
            <ChevronDown className="w-3.5 h-3.5 text-[#8E8E93]" />
          </button>

          <AnimatePresence>
            {showProfileDropdown && (
              <motion.div 
                id="profile-dropdown"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="absolute right-0 mt-2 w-48 bg-[#121212] border border-[#242424] rounded-2xl shadow-xl p-2 z-40"
              >
                <div className="px-3 py-2 border-b border-[#242424] mb-1">
                  <p className="text-xs font-bold text-white">Emma Parson</p>
                  <p className="text-[10px] text-[#8E8E93]">Company Administrator</p>
                </div>
                
                <button 
                  onClick={() => {
                    showToast("Account preferences: Role authorized as CFO / Enterprise Owner.", "info");
                    setShowProfileDropdown(false);
                  }}
                  className="w-full text-left px-3 py-2 rounded-xl text-xs font-medium text-[#8E8E93] hover:text-white hover:bg-white/5 transition-all outline-none cursor-pointer"
                >
                  Subscription Plan (Pro)
                </button>
                
                <button 
                  onClick={() => {
                    showToast("Switching company account profiles.", "info");
                    setShowProfileDropdown(false);
                  }}
                  className="w-full text-left px-3 py-2 rounded-xl text-xs font-medium text-[#8E8E93] hover:text-white hover:bg-white/5 transition-all outline-none cursor-pointer text-blue-400"
                >
                  Manage permissions
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </header>
  );
}
