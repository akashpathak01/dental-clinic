import React, { useState } from 'react';
import { REVENUE_DATA } from '../data/mockData';
import {
  BarChart, Bar, LineChart, Line,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from 'recharts';
import { 
  TrendingUp, 
  DollarSign, 
  Activity, 
  ChevronDown,
  Download,
  FileText
} from 'lucide-react';

const analyticsData = REVENUE_DATA.map(r => ({
  ...r,
  costs: r.expenses + r.salaries,
  profit: r.revenue - (r.expenses + r.salaries),
  margin: (((r.revenue - (r.expenses + r.salaries)) / r.revenue) * 100).toFixed(1)
}));

const KPICard = ({ title, value, icon: Icon, borderColor }) => (
  <div className={`bg-white p-6 rounded-2xl shadow-sm border border-gray-100 ${borderColor} border-l-[6px] flex items-center gap-4`}>
    <div className="w-12 h-12 rounded-2xl bg-gray-50 flex items-center justify-center text-gray-800">
      <Icon size={24} />
    </div>
    <div>
      <p className="text-[11px] font-black text-gray-400 uppercase tracking-widest">{title}</p>
      <p className="text-2xl font-black text-gray-900 mt-1 tracking-tight">{value}</p>
    </div>
  </div>
);

export default function FinancialAnalytics() {
  const [activeTab, setActiveTab] = useState('Overview');
  const tabs = ['Overview', 'Revenue Tracking', 'Expense Analysis', 'Payments Tracking'];

  const [revForm, setRevForm] = useState({ month: 'Mar', year: '2026', amount: '', branch: 'Tubli Branch' });
  const [salForm, setSalForm] = useState({ month: 'Mar', year: '2026', amount: '', branch: 'Tubli Branch' });

  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const years = ['2024', '2025', '2026', '2027'];

  const latest = analyticsData[analyticsData.length - 1];

  return (
    <div className="space-y-6 animate-fade-in pb-10">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-black text-gray-900 tracking-tight leading-none">Financial Analytics</h1>
          <p className="text-sm text-gray-500 mt-2 font-medium uppercase tracking-widest">Advanced revenue, expense, and payment tracking</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative min-w-[160px]">
            <select className="appearance-none w-full bg-white border border-gray-100 rounded-xl px-4 py-2.5 text-sm font-bold text-gray-700 focus:outline-none focus:ring-2 focus:ring-primary/10 transition-all cursor-pointer">
              <option>All Branches</option>
              <option>Manama Branch</option>
              <option>Tubli Branch</option>
            </select>
            <ChevronDown size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
          </div>
          <button className="bg-orange-600 hover:bg-orange-700 text-white px-6 py-2.5 rounded-xl shadow-lg shadow-orange-200 font-bold text-sm transition-all active:scale-95 leading-none">
            Custom Report
          </button>
        </div>
      </div>

      {/* Tabs & Export */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2 p-1.5 bg-gray-100/50 rounded-2xl w-fit">
          {tabs.map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-2 rounded-xl text-xs font-bold transition-all ${
                activeTab === tab 
                ? 'bg-blue-900 text-white shadow-lg' 
                : 'text-gray-500 hover:text-gray-900 hover:bg-white/50'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
        <button className="flex items-center gap-2 px-4 py-2 border border-gray-200 rounded-xl text-xs font-bold text-gray-600 hover:bg-gray-50 transition-all">
          <FileText size={16} /> Export PDF
        </button>
      </div>

      {/* KPI Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <KPICard title="Total Revenue" value={`BHD ${latest.revenue.toLocaleString()}`} icon={DollarSign} borderColor="border-blue-900" />
        <KPICard title="Total Costs" value={`BHD ${latest.costs.toLocaleString()}`} icon={TrendingUp} borderColor="border-orange-500" />
        <KPICard title="Net Profit" value={`BHD ${latest.profit.toLocaleString()}`} icon={TrendingUp} borderColor="border-emerald-500" />
        <KPICard title="Profit Margin" value={`${latest.margin}%`} icon={Activity} borderColor="border-amber-400" />
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-sm border-t-4 border-t-blue-900">
          <h3 className="text-lg font-black text-gray-800 mb-8">Revenue vs Expenses (2026)</h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={analyticsData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F3F4F6" />
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 11, fontWeight: 700, fill: '#9CA3AF' }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 11, fontWeight: 700, fill: '#9CA3AF' }} tickFormatter={v => `BHD ${v/1000}K`} />
                <Tooltip contentStyle={{ borderRadius: 16, border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                <Legend wrapperStyle={{ fontSize: 12, fontWeight: 700, paddingTop: 20 }} />
                <Bar dataKey="revenue" name="Revenue" fill="#1E3A8A" radius={[6, 6, 0, 0]} />
                <Bar dataKey="costs" name="Expenses" fill="#F97316" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-sm border-t-4 border-t-emerald-500">
          <h3 className="text-lg font-black text-gray-800 mb-8">Profit Trend (2026)</h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={analyticsData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F3F4F6" />
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 11, fontWeight: 700, fill: '#9CA3AF' }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 11, fontWeight: 700, fill: '#9CA3AF' }} tickFormatter={v => `BHD ${v/1000}K`} />
                <Tooltip contentStyle={{ borderRadius: 16, border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                <Line type="monotone" dataKey="profit" name="Net Profit" stroke="#10B981" strokeWidth={4} dot={{ r: 6, fill: '#10B981', strokeWidth: 3, stroke: '#fff' }} activeDot={{ r: 8 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Recording Forms Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-8">
        {/* Record Monthly Revenue */}
        <div className="bg-white rounded-[2rem] border border-gray-100 shadow-sm overflow-hidden border-t-4 border-t-blue-900">
          <div className="bg-gray-50/50 px-8 py-4 border-b border-gray-100">
            <h3 className="text-lg font-black text-blue-900 leading-none">Record Monthly Revenue</h3>
          </div>
          <div className="p-8 space-y-6">
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-gray-400 uppercase tracking-widest px-1">Month</label>
                <div className="relative">
                  <select 
                    value={revForm.month}
                    onChange={e => setRevForm({...revForm, month: e.target.value})}
                    className="appearance-none w-full bg-white border border-gray-100 rounded-xl px-4 py-2.5 text-sm font-bold text-gray-700 focus:ring-2 focus:ring-blue-900/10 cursor-pointer"
                  >
                    {months.map(m => <option key={m}>{m}</option>)}
                  </select>
                  <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                </div>
              </div>
              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-gray-400 uppercase tracking-widest px-1">Year</label>
                <div className="relative">
                  <input 
                    type="text"
                    value={revForm.year}
                    onChange={e => setRevForm({...revForm, year: e.target.value})}
                    className="w-full bg-white border border-gray-100 rounded-xl px-4 py-2.5 text-sm font-bold text-gray-700 focus:ring-2 focus:ring-blue-900/10"
                  />
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-gray-400 uppercase tracking-widest px-1 text-blue-900/50">Amount (BHD)</label>
                <input 
                  type="number"
                  placeholder="Enter amount"
                  value={revForm.amount}
                  onChange={e => setRevForm({...revForm, amount: e.target.value})}
                  className="w-full bg-white border border-gray-100 rounded-xl px-4 py-2.5 text-sm font-bold text-gray-700 focus:ring-2 focus:ring-blue-900/10 placeholder:text-gray-300"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-gray-400 uppercase tracking-widest px-1">Branch</label>
                <div className="relative">
                  <select 
                    value={revForm.branch}
                    onChange={e => setRevForm({...revForm, branch: e.target.value})}
                    className="appearance-none w-full bg-white border border-gray-100 rounded-xl px-4 py-2.5 text-sm font-bold text-gray-700 focus:ring-2 focus:ring-blue-900/10 cursor-pointer text-gray-400"
                  >
                    <option>Tubli Branch</option>
                    <option>Manama Branch</option>
                  </select>
                  <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                </div>
              </div>
            </div>
            <button className="w-full bg-blue-900 hover:bg-blue-950 text-white py-4 rounded-xl font-black text-sm transition-all shadow-lg shadow-blue-900/20 active:scale-[0.98]">
              Save Revenue
            </button>
          </div>
        </div>

        {/* Record Monthly Salaries */}
        <div className="bg-white rounded-[2rem] border border-gray-100 shadow-sm overflow-hidden border-t-4 border-t-orange-500">
          <div className="bg-orange-50/30 px-8 py-4 border-b border-gray-100">
            <h3 className="text-lg font-black text-orange-600 leading-none">Record Monthly Salaries</h3>
          </div>
          <div className="p-8 space-y-6">
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-gray-400 uppercase tracking-widest px-1">Month</label>
                <div className="relative">
                  <select 
                    value={salForm.month}
                    onChange={e => setSalForm({...salForm, month: e.target.value})}
                    className="appearance-none w-full bg-white border border-gray-100 rounded-xl px-4 py-2.5 text-sm font-bold text-gray-700 focus:ring-2 focus:ring-orange-500/10 cursor-pointer"
                  >
                    {months.map(m => <option key={m}>{m}</option>)}
                  </select>
                  <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                </div>
              </div>
              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-gray-400 uppercase tracking-widest px-1">Year</label>
                <div className="relative">
                  <input 
                    type="text"
                    value={salForm.year}
                    onChange={e => setSalForm({...salForm, year: e.target.value})}
                    className="w-full bg-white border border-gray-100 rounded-xl px-4 py-2.5 text-sm font-bold text-gray-700 focus:ring-2 focus:ring-orange-500/10"
                  />
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-gray-400 uppercase tracking-widest px-1 text-orange-600/50">Total Amount (BHD)</label>
                <input 
                  type="number"
                  placeholder="Enter amount"
                  value={salForm.amount}
                  onChange={e => setSalForm({...salForm, amount: e.target.value})}
                  className="w-full bg-white border border-gray-100 rounded-xl px-4 py-2.5 text-sm font-bold text-gray-700 focus:ring-2 focus:ring-orange-500/10 placeholder:text-gray-300"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-gray-400 uppercase tracking-widest px-1">Branch</label>
                <div className="relative">
                  <select 
                    value={salForm.branch}
                    onChange={e => setSalForm({...salForm, branch: e.target.value})}
                    className="appearance-none w-full bg-white border border-gray-100 rounded-xl px-4 py-2.5 text-sm font-bold text-gray-700 focus:ring-2 focus:ring-orange-500/10 cursor-pointer text-gray-400"
                  >
                    <option>Tubli Branch</option>
                    <option>Manama Branch</option>
                  </select>
                  <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                </div>
              </div>
            </div>
            <button className="w-full bg-orange-600 hover:bg-orange-700 text-white py-4 rounded-xl font-black text-sm transition-all shadow-lg shadow-orange-500/20 active:scale-[0.98]">
              Save Salaries
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
