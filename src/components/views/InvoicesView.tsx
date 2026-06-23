import React, { useState, useMemo, useRef } from 'react';
import { 
  FileText, 
  Search, 
  Plus, 
  Trash2, 
  Calendar, 
  DollarSign, 
  Filter, 
  Mail, 
  CheckCircle, 
  Clock, 
  AlertTriangle,
  UploadCloud,
  Loader,
  ExternalLink,
  ChevronDown,
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { Company, Currency, Invoice, InvoiceStatus } from '../../types';
import { initialInvoices } from '../../data/mockData';
import { motion, AnimatePresence } from 'motion/react';
import { showToast } from '../../lib/toast';

interface InvoicesViewProps {
  selectedCompany: Company;
  selectedCurrency: Currency;
}

export default function InvoicesView({ selectedCompany, selectedCurrency }: InvoicesViewProps) {
  const [invoices, setInvoices] = useState<Invoice[]>(initialInvoices);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<'All' | 'Paid' | 'Pending' | 'Unpaid' | 'Overdue'>('All');
  
  // OCR processing states
  const [isOCRProcessing, setIsOCRProcessing] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // New manual invoice creator states
  const [showAddForm, setShowAddForm] = useState(false);
  const [newClientName, setNewClientName] = useState('');
  const [newAmount, setNewAmount] = useState('');
  const [newCategory, setNewCategory] = useState('Marketing Consult');
  const [newDueDate, setNewDueDate] = useState('2026-07-20');

  // Convert values based on rate
  const formatValue = (val: number) => {
    const rate = selectedCurrency.rate;
    const symbol = selectedCurrency.symbol;
    const converted = Math.round(val * rate);
    return `${symbol}${converted.toLocaleString()}`;
  };

  // Toggle statuses
  const cycleInvoiceStatus = (id: string) => {
    setInvoices(prev => prev.map(inv => {
      if (inv.id === id) {
        const chain: { [key in InvoiceStatus]: InvoiceStatus } = {
          Paid: 'Pending',
          Pending: 'Unpaid',
          Unpaid: 'Overdue',
          Overdue: 'Paid'
        };
        return { ...inv, status: chain[inv.status] };
      }
      return inv;
    }));
  };

  // Send reminder email to customers
  const sendReminder = (invoice: Invoice) => {
    showToast(`Sending secure automated payment reminder via Resend queue to ${invoice.customerName} (${invoice.email || 'billing@enterprise.io'}) for ${formatValue(invoice.amount)}.`, "success");
  };

  // Delete invoice
  const deleteInvoice = (id: string) => {
    setInvoices(prev => prev.filter(i => i.id !== id));
  };

  const handleAddNewInvoice = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newClientName.trim() || !newAmount) return;

    const parsedAmount = parseFloat(newAmount) || 1200;
    const newInv: Invoice = {
      id: `INV-2026-${Math.floor(100 + Math.random() * 899)}`,
      customerName: newClientName,
      email: `billing@${newClientName.toLowerCase().replace(/[^a-z0-9]/g, '')}.com`,
      amount: parsedAmount,
      dueDate: newDueDate || '2026-07-28',
      status: 'Pending',
      category: newCategory,
      dateCreated: '2026-06-22'
    };

    setInvoices(prev => [newInv, ...prev]);
    setNewClientName('');
    setNewAmount('');
    setShowAddForm(false);
  };

  // OCR files upload drag & drop
  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") setDragActive(true);
    else if (e.type === "dragleave") setDragActive(false);
  };

  const processOCRFile = async (file: File) => {
    if (!file) return;
    setIsOCRProcessing(true);
    try {
      const res = await fetch('/api/invoice/ocr', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ fileName: file.name, fileSize: file.size })
      });
      const data = await res.json();
      if (data.success && data.invoice) {
        const ocrInv: Invoice = {
          ...data.invoice,
          id: `OCR-${Math.floor(1000 + Math.random() * 9000)}`,
          customerName: file.name.substring(0, file.name.lastIndexOf('.')) || data.invoice.customerName
        };
        setInvoices(prev => [ocrInv, ...prev]);
        showToast(`Document scanned! Loaded digital ledger parameters for ${ocrInv.customerName}.`, "success");
      }
    } catch {
      // Offline fallback
      const fallbackOCR: Invoice = {
        id: `OCR-${Math.floor(100 + Math.random() * 899)}`,
        customerName: file.name.split('.')[0] || "Ingested Client",
        email: "operations@ingest.app",
        amount: Math.floor(1400 + Math.random() * 6000),
        dueDate: "2026-07-25",
        status: "Pending",
        category: "Cloud Resource Ingestion",
        dateCreated: "2026-06-22"
      };
      setInvoices(prev => [fallbackOCR, ...prev]);
      showToast(`Document scanned (Simulated model response for "${file.name}")`, "info");
    } finally {
      setIsOCRProcessing(false);
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processOCRFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      processOCRFile(e.target.files[0]);
    }
  };

  // Filter lists
  const filteredInvoices = useMemo(() => {
    return invoices.filter(inv => {
      const matchesSearch = inv.customerName.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            inv.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            inv.category.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesFilter = activeFilter === 'All' || inv.status === activeFilter;
      return matchesSearch && matchesFilter;
    });
  }, [invoices, searchQuery, activeFilter]);

  // Derived calculations
  const summaryMetrics = useMemo(() => {
    const total = invoices.length;
    const paid = invoices.filter(i => i.status === 'Paid').length;
    const overdue = invoices.filter(i => i.status === 'Overdue').length;
    const volume = invoices.reduce((sum, curr) => sum + curr.amount, 0);
    return { total, paid, overdue, volume };
  }, [invoices]);

  return (
    <div className="space-y-6 animate-slice-left" id="invoices-view-panel">
      
      {/* Top Title Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold text-neutral-400 tracking-wider uppercase block">Receivables & Ledger Files</span>
          <h2 className="text-2xl font-bold text-white mt-1">Invoice Management</h2>
        </div>

        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="flex items-center gap-2 px-4 py-2.5 bg-[#3772FF] hover:bg-blue-600 rounded-full text-xs font-semibold text-white transition-all cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Create Custom Invoice</span>
        </button>
      </div>

      {/* Manual Creation Form Dropdown */}
      <AnimatePresence>
        {showAddForm && (
          <motion.form 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            onSubmit={handleAddNewInvoice}
            className="p-5 bg-[#121212] border border-white/10 rounded-2xl space-y-4 overflow-hidden"
          >
            <div className="px-1 text-xs font-bold text-white flex items-center gap-1.5 uppercase tracking-wider">
              <Sparkles className="w-4 h-4 text-blue-400" />
              <span>Invoice Specifications Builder</span>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div>
                <label className="text-[10px] text-neutral-400 font-bold uppercase block mb-1">Customer Name</label>
                <input 
                  type="text" 
                  value={newClientName}
                  onChange={(e) => setNewClientName(e.target.value)}
                  placeholder="e.g. Dub.co" 
                  required
                  className="w-full bg-[#0A0A0A] border border-[#242424] text-xs text-white p-2.5 rounded-xl outline-none focus:border-[#4F8CFF]"
                />
              </div>

              <div>
                <label className="text-[10px] text-neutral-400 font-bold uppercase block mb-1">Billing Amount ($ USD)</label>
                <input 
                  type="number" 
                  value={newAmount}
                  onChange={(e) => setNewAmount(e.target.value)}
                  placeholder="e.g. 5400" 
                  required
                  className="w-full bg-[#0A0A0A] border border-[#242424] text-xs text-white p-2.5 rounded-xl outline-none focus:border-[#4F8CFF]"
                />
              </div>

              <div>
                <label className="text-[10px] text-neutral-400 font-bold uppercase block mb-1">Category / Project</label>
                <input 
                  type="text" 
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value)}
                  placeholder="e.g. Cloud Infrastructure" 
                  className="w-full bg-[#0A0A0A] border border-[#242424] text-xs text-white p-2.5 rounded-xl outline-none focus:border-[#4F8CFF]"
                />
              </div>

              <div>
                <label className="text-[10px] text-neutral-400 font-bold uppercase block mb-1">Due Date</label>
                <input 
                  type="date" 
                  value={newDueDate}
                  onChange={(e) => setNewDueDate(e.target.value)}
                  className="w-full bg-[#0A0A0A] border border-[#242424] text-xs text-white p-2.5 rounded-xl outline-none focus:border-[#4F8CFF]"
                />
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button 
                type="button"
                onClick={() => setShowAddForm(false)}
                className="px-4 py-2 bg-neutral-900 border border-[#242424] text-neutral-400 hover:text-white text-xs rounded-xl cursor-pointer"
              >
                Cancel
              </button>
              <button 
                type="submit"
                className="px-4 py-2 bg-[#3772FF] hover:bg-blue-600 text-white text-xs font-bold rounded-xl cursor-pointer"
              >
                Insert Ledger
              </button>
            </div>
          </motion.form>
        )}
      </AnimatePresence>

      {/* KPI summaries row */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4" id="ledger-summaries-grid">
        <div className="p-4 bg-[#121212] border border-[#242424] rounded-2xl">
          <span className="text-[10px] uppercase font-bold text-neutral-500 tracking-wider">Total Ledger Volume</span>
          <p className="text-2xl font-black text-white mt-1">{formatValue(summaryMetrics.volume)}</p>
        </div>
        <div className="p-4 bg-[#121212] border border-[#242424] rounded-2xl">
          <span className="text-[10px] uppercase font-bold text-neutral-500 tracking-wider">Active Invoices</span>
          <p className="text-2xl font-black text-white mt-1">{summaryMetrics.total}</p>
        </div>
        <div className="p-4 bg-[#121212] border border-[#242424] rounded-2xl">
          <span className="text-[10px] uppercase font-bold text-neutral-500 tracking-wider">Fully Settled</span>
          <p className="text-2xl font-black text-emerald-400 mt-1">{summaryMetrics.paid}</p>
        </div>
        <div className="p-4 bg-[#121212] border border-[#242424] rounded-2xl">
          <span className="text-[10px] uppercase font-bold text-neutral-500 tracking-wider">Immediate Hazard</span>
          <p className="text-2xl font-black text-red-500 mt-1">{summaryMetrics.overdue}</p>
        </div>
      </div>

      {/* OCR file drop zone */}
      <div 
        onDragEnter={handleDrag} 
        onDragOver={handleDrag} 
        onDragLeave={handleDrag} 
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
        className={`border-2 border-dashed rounded-3xl p-6 text-center cursor-pointer transition-colors flex flex-col items-center justify-center gap-2 ${
          dragActive 
            ? 'border-[#4F8CFF] bg-[#4F8CFF]/5 text-white' 
            : 'border-[#242424] text-neutral-400 hover:bg-white/[0.01]'
        }`}
        id="ledger-ocr-uploader"
      >
        <input 
          type="file" 
          ref={fileInputRef} 
          onChange={handleFileInputChange} 
          className="hidden" 
          accept=".pdf,.png,.jpg,.jpeg,.csv" 
        />
        {isOCRProcessing ? (
          <div className="flex items-center gap-2">
            <Loader className="w-5 h-5 animate-spin text-[#4F8CFF]" />
            <span className="text-sm font-semibold text-white animate-pulse">Running Optical Heuristics OCR Engine...</span>
          </div>
        ) : (
          <>
            <UploadCloud className="w-6 h-6 text-[#4F8CFF]" />
            <span className="text-sm font-semibold text-neutral-200">Drag & Drop Invoice Files (PDF, Images, CSV)</span>
            <p className="text-xs text-neutral-500 leading-normal max-w-md">Our integrated OCR engine parses customer records, due dates, and totals to dynamically mount items on the workspace board.</p>
          </>
        )}
      </div>

      {/* Main filter, search, and list panel */}
      <div className="bg-[#121212] border border-[#242424] rounded-3xl p-6 shadow-xl leading-normal">
        
        {/* Controls block */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6">
          <div className="relative flex items-center max-w-xs w-full">
            <Search className="absolute left-3.5 w-4 h-4 text-[#8E8E93]" />
            <input 
              type="text" 
              placeholder="Filter by customer, ID, category..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#0A0A0A] border border-[#242424] text-xs text-white pl-10 pr-4 py-2 rounded-full outline-none focus:border-white transition-all placeholder-[#8E8E93]"
            />
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {(['All', 'Paid', 'Pending', 'Unpaid', 'Overdue'] as const).map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold cursor-pointer transition-all ${
                  activeFilter === filter 
                    ? 'bg-white text-[#0A0A0A]' 
                    : 'text-neutral-400 hover:text-white'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        {/* Dense Wide Board */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[700px]">
            <thead>
              <tr className="border-b border-[#242424] text-neutral-400 text-[10px] font-bold uppercase tracking-wider">
                <th className="py-3 px-4">Invoice ID</th>
                <th className="py-3 px-4">Customer Name</th>
                <th className="py-3 px-4">Category</th>
                <th className="py-3 px-4">Due Date</th>
                <th className="py-3 px-4">Amount</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#242424]/40">
              <AnimatePresence mode="popLayout">
                {filteredInvoices.map((inv) => {
                  const statusColors = {
                    Paid: 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20',
                    Pending: 'bg-amber-500/10 text-amber-400 border border-amber-500/20',
                    Unpaid: 'bg-neutral-500/10 text-neutral-400 border border-neutral-500/20',
                    Overdue: 'bg-red-500/10 text-red-500 border border-red-500/20'
                  };

                  return (
                    <motion.tr
                      key={inv.id}
                      layout
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="hover:bg-white/[0.01] transition-colors"
                    >
                      <td className="py-4 px-4 font-mono text-xs font-bold text-neutral-400">
                        {inv.id}
                      </td>
                      <td className="py-4 px-4 text-xs font-bold text-white">
                        <div>
                          <div>{inv.customerName}</div>
                          <span className="text-[10px] text-neutral-500 font-normal">{inv.email || 'billing@enterprise.com'}</span>
                        </div>
                      </td>
                      <td className="py-4 px-4 text-xs text-neutral-400 font-medium">
                        {inv.category}
                      </td>
                      <td className="py-4 px-4 text-xs font-mono text-neutral-400">
                        <div className="flex items-center gap-1.5">
                          <Calendar className="w-3.5 h-3.5 text-neutral-500" />
                          <span>{inv.dueDate}</span>
                        </div>
                      </td>
                      <td className="py-4 px-4 text-xs font-mono font-bold text-white">
                        {formatValue(inv.amount)}
                      </td>
                      <td className="py-4 px-4">
                        <button
                          onClick={() => cycleInvoiceStatus(inv.id)}
                          className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase cursor-pointer transition-all ${statusColors[inv.status]}`}
                          title="Click to toggle status"
                        >
                          {inv.status}
                        </button>
                      </td>
                      <td className="py-4 px-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => sendReminder(inv)}
                            className="p-1 px-2.5 bg-neutral-900 border border-[#242424] hover:border-neutral-700 text-neutral-300 hover:text-white rounded-lg text-[10px] font-bold flex items-center gap-1 cursor-pointer transition-colors"
                            title="Queue automated billing reminder email"
                          >
                            <Mail className="w-3 h-3 text-blue-400" />
                            <span>Remind</span>
                          </button>
                          
                          <button
                            onClick={() => deleteInvoice(inv.id)}
                            className="p-1.5 bg-[#0A0A0A] hover:bg-red-500/10 hover:text-red-500 border border-[#242424] hover:border-red-500/20 rounded-lg text-neutral-500 cursor-pointer transition-all"
                            title="Remove ledger invoice entry"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </motion.tr>
                  );
                })}
              </AnimatePresence>
            </tbody>
          </table>
        </div>

        {filteredInvoices.length === 0 && (
          <div className="text-center py-10 text-neutral-500 font-medium text-xs">
            No matching invoices matched the current parameters.
          </div>
        )}

      </div>
    </div>
  );
}
