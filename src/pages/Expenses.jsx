import React, { useState } from 'react';
import { EXPENSES as INITIAL_EXPENSES, VENDORS } from '../data/mockData';
import { Calendar, User, Hash, CreditCard, Tag, AlertCircle, Trash2, Edit2, Search, X, Upload, Download, Plus, FileText, CheckCircle, MapPin } from 'lucide-react';
import ConfirmModal from '../components/ConfirmModal';
import { exportToCSV } from '../utils/exportUtils';
import { useRef } from 'react';
import FileUpload from '../components/FileUpload';

const VENDOR_CATEGORIES = ['Medical Supplies', 'Equipment', 'Cleaning', 'Utilities', 'Others'];

function ExpenseModal({ item, onClose, onSave }) {
  const initialData = {
    date: new Date().toISOString().split('T')[0],
    branch: 'Tubli Branch',
    vendorCategory: '',
    vendor: '',
    invoiceNumber: '',
    amount: '',
    paymentStatus: 'Unpaid',
    attachments: []
  };

  const [form, setForm] = useState(() => {
    if (!item) return initialData;
    return {
      ...initialData,
      ...item,
      attachments: Array.isArray(item.attachments) ? item.attachments : []
    };
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onSave) onSave(form);
  };

  const update = (k, v) => setForm(f => ({ ...f, [k]: v }));

  return (
    <div className="modal-overlay z-[100]" onClick={onClose}>
      <div className="modal-content max-w-2xl bg-white overflow-hidden shadow-2xl animate-scale-in" onClick={e => e.stopPropagation()}>
        {/* Header */}
        <div className="bg-[#F59E0B] px-6 py-6 flex items-center justify-between text-white border-b border-orange-400/20">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center shadow-inner">
              <CreditCard size={24} className="text-white" />
            </div>
            <div>
              <h2 className="font-bold text-xl leading-none">{item ? 'Update Expense Record' : 'Record New Expense'}</h2>
              <p className="text-[10px] text-white/80 uppercase tracking-[0.2em] font-bold mt-1.5">Financial Management</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-xl transition-all text-white/70 hover:text-white">
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-0">
          <div className="max-h-[75vh] overflow-y-auto scrollbar-hide px-6 py-6 space-y-6">
            {/* Transaction Details Section */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 border-l-4 border-primary pl-3">
                <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider">Transaction Details</h3>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                <div className="space-y-1.5">
                  <label className="text-[11px] font-bold text-gray-500 uppercase flex items-center gap-1.5">
                    <Calendar size={13} className="text-primary" /> Expense Date
                  </label>
                  <input 
                    type="date" 
                    required
                    value={form.date} 
                    onChange={e => update('date', e.target.value)} 
                    className="input w-full bg-gray-50/50" 
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[11px] font-bold text-gray-500 uppercase flex items-center gap-1.5">
                    <MapPin size={13} className="text-orange-500" /> Branch
                  </label>
                  <select 
                    value={form.branch} 
                    onChange={e => update('branch', e.target.value)} 
                    className="select w-full bg-gray-50/50 rounded-xl border-gray-200"
                  >
                    <option value="Tubli Branch">Tubli Branch</option>
                    <option value="Manama Branch">Manama Branch</option>
                  </select>
                </div>
                <div className="space-y-1.5">
                  <label className="text-[11px] font-bold text-gray-500 uppercase flex items-center gap-1.5">
                    <FileText size={13} className="text-secondary" /> Invoice Number
                  </label>
                  <input 
                    value={form.invoiceNumber} 
                    onChange={e => update('invoiceNumber', e.target.value)} 
                    placeholder="e.g. INV-2026-001" 
                    className="input w-full font-mono bg-gray-50/50" 
                  />
                </div>
              </div>
            </div>

            {/* Vendor Information Section */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 border-l-4 border-secondary pl-3">
                <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider">Vendor Information</h3>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <label className="text-[11px] font-bold text-gray-500 uppercase flex items-center gap-1.5">
                    <Tag size={13} className="text-indigo-500" /> Category
                  </label>
                  <select 
                    required
                    value={form.vendorCategory} 
                    onChange={e => update('vendorCategory', e.target.value)} 
                    className="select w-full bg-gray-50/50"
                  >
                    <option value="">Select category...</option>
                    {VENDOR_CATEGORIES.map(c => <option key={c}>{c}</option>)}
                  </select>
                </div>
                <div className="space-y-1.5">
                  <label className="text-[11px] font-bold text-gray-500 uppercase flex items-center gap-1.5">
                    <User size={13} className="text-emerald-500" /> Vendor Name
                  </label>
                  <select 
                    required
                    value={form.vendor} 
                    onChange={e => update('vendor', e.target.value)} 
                    className="select w-full bg-gray-50/50"
                  >
                    <option value="">Select vendor...</option>
                    {VENDORS.map(v => <option key={v.id}>{v.name}</option>)}
                  </select>
                </div>
              </div>
            </div>

            {/* Attachments Section */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 border-l-4 border-amber-500 pl-3">
                <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider">Receipts & Documents</h3>
              </div>
              <div className="bg-gray-50/50 p-4 rounded-2xl border border-gray-100">
                <FileUpload 
                  label="Upload Bill or Receipt"
                  value={form.attachments.map(img => ({ url: img, file: { type: 'image/jpeg' } }))}
                  multiple={true}
                  onChange={(newFiles) => update('attachments', newFiles.map(f => f.url))}
                />
              </div>
            </div>

            {/* Payment Summary Section */}
            <div className="bg-gray-50 rounded-2xl p-5 border border-gray-100 flex flex-col md:flex-row gap-6">
              <div className="flex-1 space-y-1.5 focus-within:z-10">
                <label className="text-[11px] font-bold text-gray-500 uppercase flex items-center gap-1.5">
                  Amount (BHD)
                </label>
                <div className="flex items-center bg-white border border-gray-200 rounded-xl overflow-hidden focus-within:ring-2 focus-within:ring-primary/20 focus-within:border-primary transition-all">
                  <span className="px-3 py-2.5 bg-gray-50/50 border-r border-gray-100 text-gray-400 font-bold text-xs shrink-0">BHD</span>
                  <input 
                    type="number" 
                    required
                    step="0.01"
                    value={form.amount} 
                    onChange={e => update('amount', e.target.value)} 
                    placeholder="0.00" 
                    className="w-full px-3 py-2.5 text-lg font-bold text-gray-800 bg-transparent border-none outline-none focus:ring-0" 
                  />
                </div>
              </div>
              <div className="flex-1 space-y-1.5">
                <label className="text-[11px] font-bold text-gray-500 uppercase">Payment Status</label>
                <div className="flex gap-2 p-1 bg-white border border-gray-100 rounded-xl">
                  {['Paid', 'Unpaid'].map(status => (
                    <button
                      key={status}
                      type="button"
                      onClick={() => update('paymentStatus', status)}
                      className={`flex-1 py-2.5 rounded-xl text-xs font-black transition-all duration-300 ${
                        form.paymentStatus === status 
                          ? status === 'Paid' ? 'bg-[#10B981] text-white shadow-lg' : 'bg-[#F43F5E] text-white shadow-lg'
                          : 'bg-gray-50 text-gray-400 hover:bg-gray-100 uppercase tracking-widest'
                      }`}
                    >
                      {status}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="px-8 py-6 bg-gray-50 border-t border-gray-100 flex items-center gap-4">
            <button type="button" onClick={onClose} className="px-8 py-3.5 text-sm font-bold text-gray-400 hover:text-gray-600 transition-colors">Discard</button>
            <button type="submit" className="flex-1 py-4 bg-[#F59E0B] hover:bg-[#D97706] text-white font-bold rounded-2xl shadow-lg shadow-orange-500/20 transition-all active:scale-[0.98]">
              {item ? 'Update Expense' : 'Confirm Expense'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default function Expenses() {
  console.log('--- EXPENSES_MODULE_LOADED_V1 ---');
  const [expenses, setExpenses] = useState(INITIAL_EXPENSES);
  const [search, setSearch] = useState('');
  const [modal, setModal] = useState(null); // null | 'add' | expense_obj
  const [editItem, setEditItem] = useState(null);
  const [confirmDelete, setConfirmDelete] = useState(null);
  const [importing, setImporting] = useState(false);
  const [showImportSuccess, setShowImportSuccess] = useState(false);
  const fileInputRef = useRef(null);

  const filtered = expenses.filter(e =>
    !search || 
    (e.vendor && e.vendor.toLowerCase().includes(search.toLowerCase())) ||
    (e.invoiceNumber && e.invoiceNumber.toLowerCase().includes(search.toLowerCase()))
  );

  const totalUnpaid = expenses.filter(e => e.paymentStatus === 'Unpaid').reduce((a, e) => a + e.amount, 0);
  const totalPaid = expenses.filter(e => e.paymentStatus === 'Paid').reduce((a, e) => a + e.amount, 0);

  const handleSave = (form) => {
    if (editItem) {
      setExpenses(prev => prev.map(e => e.id === editItem.id ? { ...form, id: editItem.id } : e));
    } else {
      setExpenses(prev => [...prev, { ...form, id: Date.now() }]);
    }
    setModal(null);
    setEditItem(null);
  };

  const deleteExpense = () => {
    if (confirmDelete) {
      setExpenses(prev => prev.filter(ex => ex.id !== confirmDelete));
      setConfirmDelete(null);
    }
  };

  const handleExport = () => {
    exportToCSV(expenses, 'Expenses_Report');
  };

  const handleImportClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setImporting(true);
      // Mock processing delay
      setTimeout(() => {
        setImporting(false);
        setShowImportSuccess(true);
        e.target.value = ''; // Reset input
      }, 1500);
    }
  };

  return (
    <div className="space-y-5 animate-fade-in">
      {(modal === 'add' || editItem) && (
        <ExpenseModal item={editItem} onClose={() => { setModal(null); setEditItem(null); }} onSave={handleSave} />
      )}
      <ConfirmModal 
        isOpen={!!confirmDelete}
        title="Remove Expense?"
        message="Are you sure you want to delete this expense record? This will affect your financial reports."
        onConfirm={deleteExpense}
        onCancel={() => setConfirmDelete(null)}
      />

      <ConfirmModal 
        isOpen={showImportSuccess}
        title="Import Successful"
        message="Your expenses data has been processed and imported successfully into the system."
        onConfirm={() => setShowImportSuccess(false)}
        confirmText="Perfect"
        showCancel={false}
      />

      {importing && (
        <div className="fixed inset-0 z-[200] bg-white/60 backdrop-blur-sm flex items-center justify-center">
          <div className="flex flex-col items-center gap-4">
            <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
            <p className="text-sm font-bold text-primary animate-pulse uppercase tracking-widest">Processing Import...</p>
          </div>
        </div>
      )}

      <input 
        type="file" 
        ref={fileInputRef} 
        onChange={handleFileChange} 
        className="hidden" 
        accept=".csv,.xlsx,.xls"
      />

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="section-title text-xl md:text-2xl font-bold">Expenses</h1>
          <p className="section-subtitle text-xs md:text-sm text-gray-400">{expenses.length} total records</p>
        </div>
        <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-2 w-full sm:w-auto mt-2 sm:mt-0">
          <button onClick={() => setModal('add')} className="btn-primary col-span-2 sm:w-auto order-first sm:order-last justify-center py-2.5 text-xs md:text-sm font-bold shadow-md shadow-primary/20 gap-2">
            <Plus size={18} /> New Expense
          </button>
          <button onClick={handleImportClick} className="btn-ghost btn-sm border border-gray-100 justify-center py-2 text-[10px] md:text-sm flex-grow sm:flex-grow-0">
            <Upload size={14} /> Import
          </button>
          <button onClick={handleExport} className="btn-ghost btn-sm border border-gray-100 justify-center py-2 text-[10px] md:text-sm flex-grow sm:flex-grow-0">
            <Download size={14} /> Export
          </button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total Volume', value: (expenses.reduce((a,e)=>a+e.amount,0)/1000).toFixed(1) + 'K', color: 'slate' },
          { label: 'Settled', value: (totalPaid/1000).toFixed(1) + 'K', color: 'emerald' },
          { label: 'Outstanding', value: (totalUnpaid/1000).toFixed(1) + 'K', color: 'rose' },
          { label: 'Recordings', value: expenses.length, color: 'orange' }
        ].map((stat, i) => (
          <div key={i} className={`card border-none shadow-sm ${stat.color === 'slate' ? 'bg-[#F2F4F7]' : stat.color === 'orange' ? 'bg-[#FFF9F2]' : stat.color === 'emerald' ? 'bg-[#F0FDF4]' : 'bg-[#FFF1F2]'} p-6 rounded-[2rem] text-left hover:scale-[1.03] hover:shadow-xl transition-all duration-300 cursor-pointer animate-in fade-in slide-in-from-bottom-4`} style={{ animationDelay: `${i * 100}ms` }}>
             <p className={`text-[11px] font-bold ${stat.color === 'slate' ? 'text-slate-500' : stat.color === 'orange' ? 'text-orange-500' : stat.color === 'emerald' ? 'text-emerald-500' : 'text-rose-500'} uppercase tracking-[0.2em]`}>{stat.label}</p>
             <p className={`text-3xl font-bold ${stat.color === 'slate' ? 'text-slate-900' : stat.color === 'orange' ? 'text-orange-500' : stat.color === 'emerald' ? 'text-emerald-500' : 'text-rose-500'} mt-4 tracking-tight flex items-baseline gap-1`}>
               {stat.label !== 'Recordings' && <span className="text-xs opacity-40 uppercase font-black">BHD</span>}
               {stat.value}
             </p>
          </div>
        ))}
      </div>

      {/* Search & Filtering Area */}
      <div className="card p-3 md:p-4">
        <div className="flex flex-col sm:flex-row items-center gap-3">
          <div className="flex items-center gap-3 bg-gray-50 border border-gray-100 rounded-xl px-4 h-11 w-full sm:max-w-md focus-within:ring-2 focus-within:ring-primary/20 focus-within:border-primary transition-all group">
            <Search size={18} className="text-gray-300 group-focus-within:text-primary transition-colors shrink-0" />
            <input 
              value={search} 
              onChange={e => setSearch(e.target.value)} 
              placeholder="Filter by vendor or invoice..." 
              className="w-full bg-transparent border-none outline-none focus:ring-0 text-sm font-medium text-gray-700 p-0 placeholder:text-gray-300" 
            />
          </div>
          <div className="hidden sm:block">
             <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Total matched: {filtered.length}</span>
          </div>
        </div>
      </div>

      {/* Desktop View: Table */}
      <div className="hidden md:block card p-0 overflow-hidden shadow-sm border-gray-100">
        <div className="table-container">
          <table className="table">
            <thead>
              <tr className="bg-gray-50/50">
                <th className="px-6 py-4">Transaction Date</th>
                <th className="px-6 py-4">Financial Category</th>
                <th className="px-6 py-4 text-left">Entity / Vendor</th>
                <th className="hidden lg:table-cell px-6 py-4">Invoice #</th>
                <th className="px-6 py-4 text-right">Amount (BHD)</th>
                <th className="px-6 py-4 text-center">Status</th>
                <th className="px-6 py-4 text-center">Manage</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filtered.map(e => (
                <tr key={e.id} className="hover:bg-gray-50/30 transition-colors group">
                  <td className="px-6 py-4">
                    <p className="text-xs font-bold text-gray-400">{e.date}</p>
                  </td>
                  <td className="px-6 py-4">
                    <span className="px-2 py-0.5 rounded-lg bg-gray-100 text-gray-500 text-[10px] font-bold uppercase tracking-widest">{e.vendorCategory}</span>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-sm font-bold text-gray-800 tracking-tight">{e.vendor}</p>
                  </td>
                  <td className="hidden lg:table-cell px-6 py-4">
                    <p className="font-mono text-[11px] text-primary bg-primary/5 px-2 py-1 rounded-md inline-block border border-primary/10">{e.invoiceNumber}</p>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <p className="text-sm font-bold text-gray-900">{e.amount.toLocaleString()}</p>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-widest ${e.paymentStatus === 'Paid' ? 'bg-emerald-50 text-emerald-600 border border-emerald-100' : 'bg-rose-50 text-rose-600 border border-rose-100'}`}>
                      {e.paymentStatus}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center justify-center gap-1 opacity-60 group-hover:opacity-100 transition-opacity">
                      <button onClick={() => { setEditItem(e); setModal('edit'); }} className="p-2 rounded-xl text-gray-400 hover:text-secondary hover:bg-orange-50 transition-all">
                        <Edit2 size={15} />
                      </button>
                      <button onClick={() => setConfirmDelete(e.id)} className="p-2 rounded-xl text-gray-400 hover:text-rose-500 hover:bg-rose-50 transition-all">
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Mobile View: Card List */}
      <div className="md:hidden space-y-4">
        {filtered.map(e => (
          <div key={e.id} className="card p-4 space-y-4 relative active:scale-[0.98] transition-all duration-150 border-gray-100 shadow-sm">
            <div className="flex items-start justify-between">
              <div className="space-y-1">
                <span className="text-[10px] font-black text-primary uppercase tracking-[0.2em]">{e.vendorCategory}</span>
                <h3 className="font-bold text-gray-800 text-sm leading-tight">{e.vendor}</h3>
                <p className="text-[10px] text-gray-300 font-mono tracking-tighter">{e.invoiceNumber}</p>
              </div>
              <span className={`px-2 py-1 rounded-lg text-[9px] font-black uppercase tracking-widest border ${e.paymentStatus === 'Paid' ? 'border-emerald-100 text-emerald-600' : 'border-rose-100 text-rose-600'}`}>
                {e.paymentStatus}
              </span>
            </div>

            <div className="flex items-center justify-between py-2 border-y border-gray-50">
               <div className="flex items-center gap-2">
                 <Calendar size={12} className="text-gray-300" />
                 <span className="text-[11px] font-bold text-gray-500">{e.date}</span>
               </div>
               <div className="text-right">
                 <p className="text-xs text-gray-400 font-bold uppercase tracking-widest leading-none mb-1">Total</p>
                 <p className="text-sm font-black text-gray-800"><span className="text-[10px] text-gray-300 mr-1">BHD</span>{e.amount.toLocaleString()}</p>
               </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-1">
                <button onClick={() => { setEditItem(e); setModal('edit'); }} className="w-9 h-9 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center hover:bg-blue-100 transition-all">
                  <Edit2 size={16} />
                </button>
                <button onClick={() => setConfirmDelete(e.id)} className="w-9 h-9 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center hover:bg-rose-100 transition-all">
                  <Trash2 size={16} />
                </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
