import React, { useState, useMemo } from 'react';
import { 
  Users, 
  Search, 
  Plus, 
  Trash2, 
  ExternalLink, 
  Mail, 
  CheckCircle, 
  Clock, 
  Loader, 
  UserPlus, 
  PhoneCall, 
  Building2,
  Sparkles,
  Award
} from 'lucide-react';
import { Company, Currency } from '../../types';
import { initialInvoices } from '../../data/mockData';
import { motion, AnimatePresence } from 'motion/react';
import { showToast } from '../../lib/toast';

interface CustomersViewProps {
  selectedCompany: Company;
  selectedCurrency: Currency;
}

interface ClientListItem {
  id: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  contractValue: number;
  status: 'Active' | 'Paused' | 'Pending';
  joinedDate: string;
}

export default function CustomersView({ selectedCompany, selectedCurrency }: CustomersViewProps) {
  const [clients, setClients] = useState<ClientListItem[]>([
    { id: 'C-01', name: 'James Morrison', email: 'james.m@dub.co', phone: '+1 (555) 234-9842', company: 'Dub.co', contractValue: 12000, status: 'Active', joinedDate: '2025-10-14' },
    { id: 'C-02', name: 'Alice Chen', email: 'billing@clerk.dev', phone: '+1 (555) 831-9042', company: 'Clerk Inc', contractValue: 24500, status: 'Active', joinedDate: '2025-11-22' },
    { id: 'C-03', name: 'Gavin Miller', email: 'gavin@sentry.io', phone: '+1 (555) 450-1093', company: 'Sentry.io', contractValue: 9800, status: 'Pending', joinedDate: '2026-03-01' },
    { id: 'C-04', name: 'Marcus Vance', email: 'finance@resend.com', phone: '+1 (555) 880-3842', company: 'Resend', contractValue: 36000, status: 'Active', joinedDate: '2025-12-05' },
    { id: 'C-05', name: 'Clara Oswald', email: 'clara@neondb.org', phone: '+1 (555) 912-3904', company: 'NeonDB', contractValue: 8400, status: 'Paused', joinedDate: '2026-05-18' }
  ]);

  const [searchQuery, setSearchQuery] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  
  // States for new client
  const [newName, setNewName] = useState('');
  const [newEmail, setNewEmail] = useState('');
  const [newCompany, setNewCompany] = useState('');
  const [newVal, setNewVal] = useState('');

  const formatValue = (val: number) => {
    return `${selectedCurrency.symbol}${Math.round(val * selectedCurrency.rate).toLocaleString()}`;
  };

  const handleDeleteClient = (id: string) => {
    setClients(prev => prev.filter(c => c.id !== id));
  };

  const handleToggleStatus = (id: string) => {
    setClients(prev => prev.map(c => {
      if (c.id === id) {
        const next: 'Active' | 'Paused' | 'Pending' = c.status === 'Active' ? 'Paused' : c.status === 'Paused' ? 'Pending' : 'Active';
        return { ...c, status: next };
      }
      return c;
    }));
  };

  const handleCreateClient = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim() || !newCompany.trim()) return;

    const valueNum = parseFloat(newVal) || 5000;
    const newCli: ClientListItem = {
      id: `C-0${clients.length + 1}`,
      name: newName,
      email: newEmail || `${newName.toLowerCase().replace(/ /g, '')}@${newCompany.toLowerCase().replace(/[^a-z0-9]/g, '')}.com`,
      phone: '+1 (555) 123-4567',
      company: newCompany,
      contractValue: valueNum,
      status: 'Active',
      joinedDate: new Date().toISOString().split('T')[0]
    };

    setClients(prev => [...prev, newCli]);
    setNewName('');
    setNewEmail('');
    setNewCompany('');
    setNewVal('');
    setShowAddModal(false);
  };

  const filteredClients = useMemo(() => {
    return clients.filter(c => 
      c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.email.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [clients, searchQuery]);

  return (
    <div className="space-y-6 animate-slice-left" id="customers-view-panel">
      
      {/* Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold text-neutral-400 tracking-wider uppercase block">Client Relationships Directory</span>
          <h2 className="text-2xl font-bold text-white mt-1">SaaS CRM Directory</h2>
        </div>

        <button
          onClick={() => setShowAddModal(!showAddModal)}
          className="flex items-center gap-2 px-4 py-2.5 bg-[#3772FF] hover:bg-blue-600 rounded-full text-xs font-semibold text-white transition-all cursor-pointer"
        >
          <UserPlus className="w-4 h-4" />
          <span>Add Custom Client</span>
        </button>
      </div>

      {/* Manual Client creator form */}
      <AnimatePresence>
        {showAddModal && (
          <motion.form 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            onSubmit={handleCreateClient}
            className="p-5 bg-[#121212] border border-white/10 rounded-2xl space-y-4 overflow-hidden"
          >
            <div className="px-1 text-xs font-bold text-white flex items-center gap-1.5 uppercase tracking-wider">
              <Sparkles className="w-4 h-4 text-emerald-400" />
              <span>Enroll New Accounts</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div>
                <label className="text-[10px] text-neutral-400 font-bold uppercase block mb-1">Contractor Full Name</label>
                <input 
                  type="text" 
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  placeholder="e.g. Rachel Green" 
                  required
                  className="w-full bg-[#0A0A0A] border border-[#242424] text-xs text-white p-2.5 rounded-xl outline-none focus:border-[#4F8CFF]"
                />
              </div>

              <div>
                <label className="text-[10px] text-neutral-400 font-bold uppercase block mb-1">Corporate Domain name</label>
                <input 
                  type="text" 
                  value={newCompany}
                  onChange={(e) => setNewCompany(e.target.value)}
                  placeholder="e.g. Vercel Co" 
                  required
                  className="w-full bg-[#0A0A0A] border border-[#242424] text-xs text-white p-2.5 rounded-xl outline-none focus:border-[#4F8CFF]"
                />
              </div>

              <div>
                <label className="text-[10px] text-neutral-400 font-bold uppercase block mb-1">Official Billing Email</label>
                <input 
                  type="email" 
                  value={newEmail}
                  onChange={(e) => setNewEmail(e.target.value)}
                  placeholder="e.g. rachel@vercel.com" 
                  className="w-full bg-[#0A0A0A] border border-[#242424] text-xs text-white p-2.5 rounded-xl outline-none focus:border-[#4F8CFF]"
                />
              </div>

              <div>
                <label className="text-[10px] text-neutral-400 font-bold uppercase block mb-1">Contract Lifetime value ($ USD)</label>
                <input 
                  type="number" 
                  value={newVal}
                  onChange={(e) => setNewVal(e.target.value)}
                  placeholder="e.g. 15000" 
                  className="w-full bg-[#0A0A0A] border border-[#242424] text-xs text-white p-2.5 rounded-xl outline-none focus:border-[#4F8CFF]"
                />
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button 
                type="button"
                onClick={() => setShowAddModal(false)}
                className="px-4 py-2 bg-neutral-900 border border-[#242424] text-neutral-400 hover:text-white text-xs rounded-xl cursor-pointer"
              >
                Dismiss
              </button>
              <button 
                type="submit"
                className="px-4 py-2 bg-[#3772FF] hover:bg-blue-600 text-white text-xs font-bold rounded-xl cursor-pointer"
              >
                Enroll CRM
              </button>
            </div>
          </motion.form>
        )}
      </AnimatePresence>

      {/* Controls */}
      <div className="bg-[#121212] border border-[#242424] rounded-3xl p-6 shadow-xl leading-normal">
        
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div className="relative flex items-center max-w-xs w-full">
            <Search className="absolute left-3.5 w-4 h-4 text-[#8E8E93]" />
            <input 
              type="text" 
              placeholder="Search clients by name, corporate, email..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#0A0A0A] border border-[#242424] text-xs text-white pl-10 pr-4 py-2.5 rounded-full outline-none focus:border-white transition-all placeholder-[#8E8E93]"
            />
          </div>

          <div className="text-[10px] font-bold text-[#8E8E93] uppercase tracking-wider">
            Total Enrolled: <span className="text-white font-black">{filteredClients.length} Profiles</span>
          </div>
        </div>

        {/* Dense visual layout list */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <AnimatePresence mode="popLayout">
            {filteredClients.map((cli) => {
              const initials = cli.name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
              
              const statusColors = {
                Active: 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20',
                Paused: 'bg-red-500/10 text-red-400 border border-red-500/20',
                Pending: 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
              };

              return (
                <motion.div
                  key={cli.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="bg-[#0A0A0A]/60 border border-[#242424] rounded-2xl p-5 hover:border-neutral-500 transition-all flex flex-col justify-between"
                >
                  <div className="space-y-4">
                    {/* Upper row */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2.5">
                        <div className="w-9 h-9 rounded-xl bg-[#121212] border border-[#242424] text-neutral-300 font-extrabold flex items-center justify-center text-xs">
                          {initials}
                        </div>
                        <div>
                          <h4 className="text-xs font-bold text-white block leading-snug">{cli.name}</h4>
                          <span className="text-[10px] text-neutral-500 flex items-center gap-1">
                            <Building2 className="w-3 h-3" />
                            <span>{cli.company}</span>
                          </span>
                        </div>
                      </div>

                      <button
                        onClick={() => handleToggleStatus(cli.id)}
                        className={`px-2 py-0.5 rounded text-[9.5px] font-bold uppercase cursor-pointer ${statusColors[cli.status]}`}
                      >
                        {cli.status}
                      </button>
                    </div>

                    {/* Metadata body */}
                    <div className="space-y-1.5 font-mono text-[10.5px] leading-relaxed text-neutral-400">
                      <p className="flex justify-between">
                        <span className="text-neutral-600">Email:</span>
                        <span className="text-white truncate max-w-[150px]">{cli.email}</span>
                      </p>
                      <p className="flex justify-between">
                        <span className="text-neutral-600">Contract LTV:</span>
                        <span className="text-emerald-400 font-bold">{formatValue(cli.contractValue)}</span>
                      </p>
                      <p className="flex justify-between">
                        <span className="text-neutral-600">Enrolled:</span>
                        <span>{cli.joinedDate}</span>
                      </p>
                    </div>
                  </div>

                  <div className="border-t border-[#242424]/60 pt-3 mt-4 flex items-center justify-between text-[11px]">
                    <button 
                      onClick={() => showToast(`Calling securely via corporate trunk route to ${cli.phone}`, "info")}
                      className="text-neutral-400 hover:text-white flex items-center gap-1 font-semibold cursor-pointer"
                    >
                      <PhoneCall className="w-3.5 h-3.5 text-blue-400" />
                      <span>Call Client</span>
                    </button>

                    <button
                      onClick={() => handleDeleteClient(cli.id)}
                      className="text-neutral-600 hover:text-red-500 transition-colors cursor-pointer"
                      title="De-authenticate client profile"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

      </div>

    </div>
  );
}
