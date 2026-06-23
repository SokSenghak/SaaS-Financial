/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import RevenueCard from './components/RevenueCard';
import CalendarCard from './components/CalendarCard';
import AIWidget from './components/AIWidget';
import SpendingCard from './components/SpendingCard';
import InvoiceCard from './components/InvoiceCard';
import { Company, Currency } from './types';
import { companies, currencies } from './data/mockData';
import { Menu, X, Terminal, ArrowUpRight, TrendingUp, Layers } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// New specialized dashboards
import AnalyticsView from './components/views/AnalyticsView';
import InvoicesView from './components/views/InvoicesView';
import ReportsView from './components/views/ReportsView';
import CalendarView from './components/views/CalendarView';
import CustomersView from './components/views/CustomersView';
import SettingsView from './components/views/SettingsView';
import AuthView from './components/views/AuthView';
import ToastContainer from './components/ToastContainer';

export default function App() {
  const [activeTab, setActiveTab] = useState('Dashboard');
  const [selectedCompany, setSelectedCompany] = useState<Company>(companies[0]);
  const [selectedCurrency, setSelectedCurrency] = useState<Currency>(currencies[0]);
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  
  // Authentication simulation states
  const [isAuthenticated, setIsAuthenticated] = useState(true);
  const [userEmail, setUserEmail] = useState('emma.parson@enterprise.io');

  // Mobile drawer state
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    setIsAuthenticated(false);
    setActiveTab('Dashboard');
  };

  return (
    <div className="h-screen w-screen bg-[#0A0A0A] text-white flex select-none overflow-hidden antialiased font-sans">
      
      {/* 1. DESKTOP PERMANENT LEFT SIDEBAR */}
      <div className="hidden md:block h-screen shrink-0 z-20 border-r border-[#242424]/40">
        <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} onLogout={handleLogout} />
      </div>

      {/* 2. MOBILE SIDEBAR DRAWER */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            {/* Backdrop slide-out */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 bg-black z-40 md:hidden"
            />
            {/* Drawer menu content container */}
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed inset-y-0 left-0 w-80 bg-[#121212] z-50 p-6 flex flex-col justify-between border-r border-[#242424] md:hidden"
            >
              <div>
                <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center gap-3">
                    <span className="w-3 h-3 rounded-full bg-blue-500 animate-pulse" />
                    <span className="text-sm font-bold tracking-wider uppercase">Drawer System</span>
                  </div>
                  <button 
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="p-1.5 rounded-full bg-[#0A0A0A] hover:bg-neutral-800 border border-[#242424] text-neutral-400"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
                
                {/* Embedded narrow sidebar elements inside the slide sheet */}
                <div className="flex justify-center">
                  <Sidebar activeTab={activeTab} setActiveTab={(tab) => {
                    setActiveTab(tab);
                    setIsMobileMenuOpen(false);
                  }} onLogout={() => {
                    handleLogout();
                    setIsMobileMenuOpen(false);
                  }} />
                </div>
              </div>

              {/* Secure sandbox caption */}
              <div className="text-center pt-4 border-t border-[#242424]/60 text-[10px] text-neutral-500 font-mono tracking-widest uppercase">
                Enterprise Co-Pilot Cloud Access
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* 3. MAIN APP PANEL WRAPPER */}
      <div className="flex-1 flex flex-col h-screen overflow-hidden">
        
        {/* Header (contains search, currency and company states) */}
        <div className="flex items-center w-full sticky top-0 z-30 py-4 px-6 bg-[#0A0A0A]/90 backdrop-blur-md border-b border-[#242424]/40 shrink-0">
          {/* Mobile hamburger menu toggle */}
          <button
            id="mobile-menu-toggle"
            onClick={() => setIsMobileMenuOpen(true)}
            className="md:hidden mr-4 p-2.5 rounded-xl bg-[#121212] border border-[#242424] text-[#8E8E93] hover:text-white shrink-0"
          >
            <Menu className="w-5 h-5" />
          </button>
          
          <div className="flex-1">
            <Header 
              selectedCompany={selectedCompany}
              setSelectedCompany={setSelectedCompany}
              selectedCurrency={selectedCurrency}
              setSelectedCurrency={setSelectedCurrency}
              isDarkMode={isDarkMode}
              setIsDarkMode={setIsDarkMode}
              onSearch={setSearchQuery}
            />
          </div>
        </div>

        {/* Scrollable Container for dashboard main content & footer */}
        <div className="flex-1 overflow-y-auto" id="main-scrollable-content">
          {/* 4. MAIN CONTENT ROUTE GRIDS */}
          <main className="flex-1 p-6 space-y-6 max-w-7xl mx-auto w-full" id="root-dashboard-panel">
          
          {!isAuthenticated ? (
            <AuthView 
              userEmail={userEmail}
              isAuthenticated={isAuthenticated}
              setIsAuthenticated={setIsAuthenticated}
              onLoginSuccess={(email) => {
                setUserEmail(email);
                setIsAuthenticated(true);
              }}
            />
          ) : (
            <>
              {activeTab === 'Dashboard' && (
                <>
                  {/* Floating subtle introduction banner to show Vercel/Linear top quality aesthetics */}
                  <div className="flex items-center justify-between p-4 rounded-xl bg-gradient-to-r from-blue-500/10 via-emerald-500/5 to-transparent border border-[#242424] overflow-hidden" id="dashboard-welcome-ticker">
                    <div className="flex items-center gap-3">
                      <div className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-ping" />
                      <p className="text-xs text-neutral-400 leading-none">
                        Workspace synced with Stripe & telemetry feeds. <span className="text-white font-bold">1 Overdue Ledger</span> requires CFO attention.
                      </p>
                    </div>
                    <div className="hidden sm:flex items-center gap-1.5 font-mono text-[10px] text-neutral-500 font-bold uppercase tracking-wider">
                      <span>Telemetry Node Active</span>
                      <Terminal className="w-3.5 h-3.5 text-blue-400" />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 w-full">
                    {/* ROW 1: REVENUE CHART CARD (takes 8 cols) & CALENDAR CARD (takes 4 cols) */}
                    <div className="lg:col-span-8 w-full">
                      <RevenueCard 
                        selectedCompany={selectedCompany} 
                        selectedCurrency={selectedCurrency} 
                      />
                    </div>
                    
                    <div className="lg:col-span-4 w-full">
                      <CalendarCard 
                        selectedCompany={selectedCompany} 
                        selectedCurrency={selectedCurrency} 
                      />
                    </div>
                  </div>

                  {/* ROW 2: AI ASSISTANT, SPENDING ANALYTICS AND INVOICE LEDGERS */}
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full">
                    {/* AI Financial Assistant Widget */}
                    <div className="w-full">
                      <AIWidget 
                        selectedCompany={selectedCompany} 
                        selectedCurrency={selectedCurrency} 
                      />
                    </div>

                    {/* Spending Chart donut container */}
                    <div className="w-full">
                      <SpendingCard 
                        selectedCompany={selectedCompany} 
                        selectedCurrency={selectedCurrency} 
                      />
                    </div>

                    {/* Invoices searchable ledger directory */}
                    <div className="md:col-span-2 lg:col-span-1 w-full">
                      <InvoiceCard 
                        selectedCompany={selectedCompany} 
                        selectedCurrency={selectedCurrency} 
                      />
                    </div>
                  </div>
                </>
              )}

              {activeTab === 'Analytics' && (
                <AnalyticsView 
                  selectedCompany={selectedCompany}
                  selectedCurrency={selectedCurrency}
                />
              )}

              {activeTab === 'Invoices' && (
                <InvoicesView 
                  selectedCompany={selectedCompany}
                  selectedCurrency={selectedCurrency}
                />
              )}

              {activeTab === 'Reports' && (
                <ReportsView 
                  selectedCompany={selectedCompany}
                  selectedCurrency={selectedCurrency}
                />
              )}

              {activeTab === 'Calendar' && (
                <CalendarView 
                  selectedCompany={selectedCompany}
                  selectedCurrency={selectedCurrency}
                />
              )}

              {activeTab === 'Customers' && (
                <CustomersView 
                  selectedCompany={selectedCompany}
                  selectedCurrency={selectedCurrency}
                />
              )}

              {activeTab === 'Settings' && (
                <SettingsView 
                  selectedCompany={selectedCompany}
                  selectedCurrency={selectedCurrency}
                  setSelectedCurrency={setSelectedCurrency}
                />
              )}
            </>
          )}

        </main>

        {/* Footer info ribbon */}
        <footer className="py-6 px-8 border-t border-[#242424]/40 flex flex-col sm:flex-row items-center justify-between text-[#8E8E93] text-[10px] uppercase font-bold tracking-wider mt-8">
          <div>
            Built with Google AI Studio & Gemini Integration
          </div>
          <div className="flex items-center gap-1 mt-1 sm:mt-0">
            <span>Stripe Connect Heuristics Enabled</span>
          </div>
        </footer>
        </div>
      </div>
      <ToastContainer />
    </div>
  );
}

