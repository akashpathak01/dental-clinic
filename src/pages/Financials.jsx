import React, { useState } from 'react';
import { REVENUE_DATA, EXPENSE_CATEGORIES } from '../data/mockData';
import {
  AreaChart, Area, BarChart, Bar, LineChart, Line,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from 'recharts';
import { Plus, TrendingUp, DollarSign, Wallet, X, Calendar, FileText, Activity } from 'lucide-react';

const profitData = REVENUE_DATA.map(r => ({ ...r, profit: r.revenue - r.expenses - r.salaries }));

function EntryModal({ title, onClose, onSave }) {
  const [form, setForm] = useState({ date: new Date().toISOString().split('T')[0], amount: '', description: '' });
  
  const isRevenue = title.includes('Revenue');
  const Icon = isRevenue ? TrendingUp : Activity;
  
  return (
    <div className="modal-overlay z-[100]" onClick={onClose}>
      <div className="modal-content max-w-lg bg-white overflow-hidden shadow-2xl animate-scale-in" onClick={e => e.stopPropagation()}>
        <div className="bg-gradient-header px-6 py-5 flex items-center justify-between text-white border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center shadow-soft">
              <Icon size={20} />
            </div>
            <div>
              <h2 className="font-bold text-lg leading-tight">{title}</h2>
              <p className="text-[10px] text-white/80 uppercase tracking-widest font-bold">Financial Record</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-xl transition-all text-white/70 hover:text-white">
            <X size={20} />
          </button>
        </div>

        <div className="p-6 space-y-6">
          <div className="space-y-4">
            <div className={`flex items-center gap-2 border-l-4 ${isRevenue ? 'border-emerald-500' : 'border-rose-500'} pl-3`}>
              <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider">Transaction Details</h3>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="space-y-1.5 focus-within:z-10 md:col-span-2">
                <label className="text-[11px] font-bold text-gray-500 uppercase flex items-center gap-1.5">
                  Amount (SAR) *
                </label>
                <div className="flex items-center bg-white border border-gray-200 rounded-xl overflow-hidden focus-within:ring-2 focus-within:ring-primary/20 focus-within:border-primary transition-all">
                  <span className="px-3 py-3 bg-gray-50/50 border-r border-gray-100 text-gray-400 font-bold text-xs shrink-0">SAR</span>
                  <input 
                    type="number" 
                    required
                    step="0.01"
                    value={form.amount} 
                    onChange={e => setForm(f => ({ ...f, amount: e.target.value }))} 
                    placeholder="0.00" 
                    className="w-full px-4 py-3 text-lg font-bold text-gray-800 bg-transparent border-none outline-none focus:ring-0" 
                  />
                </div>
              </div>
              
              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-gray-500 uppercase flex items-center gap-1.5">
                  <Calendar size={13} className="text-primary" /> Entry Date *
                </label>
                <input 
                  type="date" 
                  required
                  value={form.date} 
                  onChange={e => setForm(f => ({ ...f, date: e.target.value }))} 
                  className="input w-full bg-gray-50/50 py-3" 
                />
              </div>
            </div>
          </div>

          <div className="space-y-4">
             <div className="flex items-center gap-2 border-l-4 border-amber-500 pl-3">
              <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider">Additional Information</h3>
            </div>
            <div className="space-y-1.5">
              <label className="text-[11px] font-bold text-gray-500 uppercase flex items-center gap-1.5">
                <FileText size={13} className="text-amber-500" /> Description & Notes
              </label>
              <textarea 
                rows={4} 
                value={form.description} 
                onChange={e => setForm(f => ({ ...f, description: e.target.value }))} 
                className="input w-full bg-gray-50/50 py-3 resize-none text-sm placeholder:text-gray-400" 
                placeholder="Enter details about this financial entry... (Optional)" 
              />
            </div>
          </div>
        </div>

        <div className="px-6 py-5 bg-gray-50 border-t border-gray-100 flex gap-3">
          <button type="button" onClick={onClose} className="btn-ghost flex-1 py-3 text-sm rounded-2xl">Discard</button>
          <button onClick={() => { onSave && onSave(form); onClose(); }} className="btn-primary flex-[2] py-3 text-sm rounded-2xl shadow-lg shadow-primary/20">
            Save Financial Entry
          </button>
        </div>
      </div>
    </div>
  );
}

export default function Financials() {
  const [modal, setModal] = useState(null);
  const latestMonth = REVENUE_DATA[REVENUE_DATA.length - 1];
  const profit = latestMonth.revenue - latestMonth.expenses - latestMonth.salaries;

  return (
    <div className="space-y-5 animate-fade-in">
      {modal && <EntryModal title={modal} onClose={() => setModal(null)} />}

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="section-title text-xl md:text-2xl">Financial Module</h1>
          <p className="section-subtitle text-xs md:text-sm">Revenue, expenses & profit analysis</p>
        </div>
        <div className="flex gap-2 w-full sm:w-auto">
          <button onClick={() => setModal('Add Revenue Entry')} className="btn-primary flex-1 sm:flex-none justify-center py-2 text-sm"><Plus size={15} /> Revenue</button>
          <button onClick={() => setModal('Add Salary Entry')} className="btn-outline flex-1 sm:flex-none justify-center py-2 text-sm"><Plus size={15} /> Salary</button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="card card-hover relative overflow-hidden">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs text-gray-500 mb-1">Monthly Revenue</p>
              <p className="text-2xl font-bold text-gray-800 font-heading">SAR {(latestMonth.revenue/1000).toFixed(0)}K</p>
              <p className="text-xs text-emerald-600 mt-1 font-medium">↑ 6.2% vs last month</p>
            </div>
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center">
              <TrendingUp size={20} className="text-white" />
            </div>
          </div>
        </div>
        <div className="card card-hover">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs text-gray-500 mb-1">Monthly Expenses + Salaries</p>
              <p className="text-2xl font-bold text-gray-800 font-heading">SAR {((latestMonth.expenses + latestMonth.salaries)/1000).toFixed(0)}K</p>
            </div>
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-red-400 to-red-600 flex items-center justify-center">
              <DollarSign size={20} className="text-white" />
            </div>
          </div>
        </div>
        <div className="card card-hover">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs text-gray-500 mb-1">Net Profit</p>
              <p className="text-2xl font-bold text-gray-800 font-heading">SAR {(profit/1000).toFixed(0)}K</p>
              <p className="text-xs text-emerald-600 mt-1 font-medium">↑ 8.1% margin improvement</p>
            </div>
            <div className="w-12 h-12 rounded-xl bg-gradient-teal flex items-center justify-center">
              <Wallet size={20} className="text-white" />
            </div>
          </div>
        </div>
      </div>

      {/* Profit formula */}
      <div className="card bg-gradient-card border border-primary/10">
        <p className="text-sm text-gray-600 font-medium mb-1">Profit Calculation</p>
        <div className="text-xs text-gray-500 flex flex-wrap items-center gap-y-1">
          <span className="whitespace-nowrap">Profit = Revenue − Expenses − Salaries</span>
          <span className="hidden sm:inline mx-2 text-gray-300">|</span>
          <div className="font-mono text-primary break-all sm:break-normal">
            {latestMonth.revenue.toLocaleString()} − {latestMonth.expenses.toLocaleString()} − {latestMonth.salaries.toLocaleString()} = <strong className="text-primary-700">{profit.toLocaleString()} SAR</strong>
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="card">
          <h3 className="font-semibold text-gray-800 text-sm mb-1">Revenue Trend</h3>
          <p className="text-xs text-gray-500 mb-4">Last 6 months</p>
          <ResponsiveContainer width="100%" height={window.innerWidth < 640 ? 180 : 220}>
            <AreaChart data={REVENUE_DATA} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="fin-rev" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#2F5D90" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#2F5D90" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="month" tick={{ fontSize: 10, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 10, fill: '#9ca3af' }} axisLine={false} tickLine={false} tickFormatter={v => `${v/1000}K`} />
              <Tooltip contentStyle={{ borderRadius: 12, fontSize: 11 }} />
              <Area type="monotone" dataKey="revenue" stroke="#2F5D90" strokeWidth={2.5} fill="url(#fin-rev)" name="Revenue" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="card">
          <h3 className="font-semibold text-gray-800 text-sm mb-1">Profit Graph</h3>
          <p className="text-xs text-gray-500 mb-4">Net profit after all deductions</p>
          <ResponsiveContainer width="100%" height={window.innerWidth < 640 ? 180 : 220}>
            <LineChart data={profitData} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="month" tick={{ fontSize: 10, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 10, fill: '#9ca3af' }} axisLine={false} tickLine={false} tickFormatter={v => `${v/1000}K`} />
              <Tooltip contentStyle={{ borderRadius: 12, fontSize: 11 }} />
              <Line type="monotone" dataKey="profit" stroke="#10B981" strokeWidth={2.5} dot={{ fill: '#10B981', r: 4 }} name="Profit" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="card">
        <h3 className="font-semibold text-gray-800 text-sm mb-1">Revenue vs Expenses vs Salaries</h3>
        <p className="text-xs text-gray-500 mb-4">Full breakdown by month</p>
        <ResponsiveContainer width="100%" height={260}>
          <BarChart data={REVENUE_DATA} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 11, fill: '#9ca3af' }} axisLine={false} tickLine={false} tickFormatter={v => `${v/1000}K`} />
            <Tooltip contentStyle={{ borderRadius: 12, fontSize: 12 }} formatter={v => `SAR ${v.toLocaleString()}`} />
            <Legend wrapperStyle={{ fontSize: 11 }} />
            <Bar dataKey="revenue" fill="#2F5D90" radius={[4, 4, 0, 0]} name="Revenue" />
            <Bar dataKey="expenses" fill="#EF4444" radius={[4, 4, 0, 0]} name="Expenses" />
            <Bar dataKey="salaries" fill="#F58220" radius={[4, 4, 0, 0]} name="Salaries" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
