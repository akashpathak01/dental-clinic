import React from 'react';
import { useAuth } from '../context/AuthContext';
import {
  REVENUE_DATA, EXPENSE_CATEGORIES, PROSTHESIS_STATS, LAB_CASES, EXPENSES, LEAVE_REQUESTS
} from '../data/mockData';
import {
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from 'recharts';
import {
  FlaskConical, Receipt, TrendingUp, DollarSign, AlertCircle,
  CheckCircle2, Clock, ArrowUpRight, Plus, Users, Activity
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const COLORS = ['#2F5D90', '#F58220', '#A5C3DF', '#10B981', '#F59E0B', '#EF4444'];

function StatCard({ icon: Icon, label, value, change, color, gradient }) {
  return (
    <div className={`card card-hover relative overflow-hidden`}>
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-gray-500 font-medium mb-1">{label}</p>
          <p className="text-2xl font-bold text-gray-800 font-heading">{value}</p>
          {change && (
            <p className="text-xs text-emerald-600 flex items-center gap-0.5 mt-1 font-medium">
              <ArrowUpRight size={12} /> {change}
            </p>
          )}
        </div>
        <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${gradient}`}>
          <Icon size={20} className="text-white" />
        </div>
      </div>
      <div className={`absolute bottom-0 left-0 right-0 h-1 ${gradient} opacity-30 rounded-b-2xl`} />
    </div>
  );
}

function AdminDashboard() {
  const navigate = useNavigate();
  const pendingCases = LAB_CASES.filter(c => ['Pending', 'In Progress', 'Sent to Lab'].includes(c.status)).length;
  const unpaidCases = LAB_CASES.filter(c => c.paymentStatus === 'Unpaid').length;
  const totalUnpaidExpenses = EXPENSES.filter(e => e.paymentStatus === 'Unpaid').reduce((a, e) => a + e.amount, 0);
  const monthlyIncome = 94000;
  const monthlyExpenses = 52000;
  const profit = monthlyIncome - monthlyExpenses - 19000;

  const profitData = REVENUE_DATA.map(r => ({ ...r, profit: r.revenue - r.expenses - r.salaries }));

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="section-title text-xl md:text-2xl">Admin Dashboard</h1>
          <p className="section-subtitle text-xs md:text-sm">Overview of clinic operations • March 2026</p>
        </div>
        <div className="flex flex-wrap gap-2 w-full sm:w-auto">
          <button onClick={() => navigate('/lab-cases?action=add')} className="btn-primary flex-1 sm:flex-none justify-center py-2 text-xs md:text-sm">
            <Plus size={15} /> Add Case
          </button>
          <button onClick={() => navigate('/expenses')} className="btn-outline flex-1 sm:flex-none justify-center py-2 text-xs md:text-sm">
            <Plus size={15} /> Add Expense
          </button>
        </div>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-3 md:gap-4">
        <StatCard icon={Clock} label="Pending Lab Cases" value={pendingCases} change="+2 this week" gradient="bg-gradient-teal" />
        <StatCard icon={AlertCircle} label="Unpaid Lab Cases" value={unpaidCases} gradient="bg-gradient-to-br from-amber-400 to-orange-500" />
        <StatCard icon={Receipt} label="Unpaid Expenses" value={`BHD ${(totalUnpaidExpenses/1000).toFixed(0)}K`} gradient="bg-gradient-to-br from-red-400 to-red-600" />
        <StatCard icon={TrendingUp} label="Monthly Income" value={`BHD ${(monthlyIncome/1000).toFixed(0)}K`} change="+6.2%" gradient="bg-gradient-to-br from-emerald-400 to-emerald-600" />
        <StatCard icon={DollarSign} label="Monthly Expenses" value={`BHD ${(monthlyExpenses/1000).toFixed(0)}K`} gradient="bg-gradient-to-br from-blue-400 to-blue-600" />
        <StatCard icon={Activity} label="Net Profit" value={`BHD ${(profit/1000).toFixed(0)}K`} change="+8.1%" gradient="bg-gradient-to-br from-purple-400 to-purple-600" />
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Revenue vs Expenses */}
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-semibold text-gray-800 text-sm">Revenue vs Expenses</h3>
              <p className="text-xs text-gray-500">Last 6 months trend</p>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={REVENUE_DATA} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="rev" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#2F5D90" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#2F5D90" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="exp" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#EF4444" stopOpacity={0.12} />
                  <stop offset="95%" stopColor="#EF4444" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#9ca3af' }} axisLine={false} tickLine={false} tickFormatter={v => `${v/1000}K`} />
              <Tooltip formatter={v => [`BHD ${v.toLocaleString()}`, '']} contentStyle={{ borderRadius: 12, border: '1px solid #f0f0f0', fontSize: 12 }} />
              <Area type="monotone" dataKey="revenue" stroke="#2F5D90" strokeWidth={2} fill="url(#rev)" name="Revenue" />
              <Area type="monotone" dataKey="expenses" stroke="#EF4444" strokeWidth={2} fill="url(#exp)" name="Expenses" />
              <Legend wrapperStyle={{ fontSize: 11 }} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Profit Graph */}
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-semibold text-gray-800 text-sm">Monthly Profit</h3>
              <p className="text-xs text-gray-500">After expenses & salaries</p>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={profitData} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="profitGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#2F5D90" />
                  <stop offset="100%" stopColor="#F58220" />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#9ca3af' }} axisLine={false} tickLine={false} tickFormatter={v => `${v/1000}K`} />
              <Tooltip formatter={v => [`BHD ${v.toLocaleString()}`, 'Profit']} contentStyle={{ borderRadius: 12, border: '1px solid #f0f0f0', fontSize: 12 }} />
              <Bar dataKey="profit" fill="url(#profitGrad)" radius={[6, 6, 0, 0]} name="Profit" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Charts Row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Expense Categories */}
        <div className="card">
          <h3 className="font-semibold text-gray-800 text-sm mb-1">Expense Categories</h3>
          <p className="text-xs text-gray-500 mb-4">Distribution by type</p>
          <div className="flex flex-col sm:flex-row items-center gap-6 sm:gap-4">
            <div className="w-full sm:w-1/2 flex justify-center">
              <ResponsiveContainer width="100%" height={160}>
                <PieChart>
                  <Pie data={EXPENSE_CATEGORIES} cx="50%" cy="50%" innerRadius={45} outerRadius={70} paddingAngle={3} dataKey="value">
                    {EXPENSE_CATEGORIES.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                  </Pie>
                  <Tooltip formatter={v => [`${v}%`, '']} contentStyle={{ borderRadius: 12, fontSize: 12 }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="w-full sm:flex-1 space-y-2">
              {EXPENSE_CATEGORIES.map((c, i) => (
                <div key={i} className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ background: c.color }} />
                    <span className="text-gray-600">{c.name}</span>
                  </div>
                  <span className="font-semibold text-gray-800">{c.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Prosthesis Types */}
        <div className="card">
          <h3 className="font-semibold text-gray-800 text-sm mb-1">Prosthesis Types</h3>
          <p className="text-xs text-gray-500 mb-4">Case distribution this month</p>
          <div className="flex flex-col sm:flex-row items-center gap-6 sm:gap-4">
            <div className="w-full sm:w-1/2 flex justify-center">
              <ResponsiveContainer width="100%" height={160}>
                <PieChart>
                  <Pie data={PROSTHESIS_STATS} cx="50%" cy="50%" innerRadius={45} outerRadius={70} paddingAngle={3} dataKey="value">
                    {PROSTHESIS_STATS.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                  </Pie>
                  <Tooltip formatter={v => [`${v}%`, '']} contentStyle={{ borderRadius: 12, fontSize: 12 }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="w-full sm:flex-1 space-y-2">
              {PROSTHESIS_STATS.map((c, i) => (
                <div key={i} className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ background: c.color }} />
                    <span className="text-gray-600">{c.name}</span>
                  </div>
                  <span className="font-semibold text-gray-800">{c.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Recent Cases & Pending Leaves */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Recent Lab Cases */}
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-gray-800 text-sm">Recent Lab Cases</h3>
            <button onClick={() => navigate('/lab-cases')} className="text-xs text-primary font-medium hover:underline">View all</button>
          </div>
          <div className="space-y-2">
            {LAB_CASES.slice(0, 4).map(c => (
              <div key={c.id} className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-gray-50 transition-colors">
                <div className="w-8 h-8 rounded-xl bg-primary-50 flex items-center justify-center flex-shrink-0">
                  <FlaskConical size={14} className="text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-800 truncate">{c.patientName}</p>
                  <p className="text-xs text-gray-500">{c.prosthesis} • {c.lab}</p>
                </div>
                <div className="flex flex-col items-end gap-1">
                  <StatusBadge status={c.status} />
                  <PayBadge status={c.paymentStatus} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Pending Leave Requests */}
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-gray-800 text-sm">Pending Leave Requests</h3>
            <button onClick={() => navigate('/leaves')} className="text-xs text-primary font-medium hover:underline">Manage</button>
          </div>
          <div className="space-y-2">
            {LEAVE_REQUESTS.filter(l => l.status === 'Pending').map(l => (
              <div key={l.id} className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-gray-50 transition-colors">
                <div className="w-8 h-8 rounded-xl bg-amber-50 flex items-center justify-center flex-shrink-0">
                  <Users size={14} className="text-amber-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-800">{l.employeeName}</p>
                  <p className="text-xs text-gray-500">{l.type} • {l.from} to {l.to}</p>
                </div>
                <span className="badge badge-warning">{l.days}d</span>
              </div>
            ))}
            {LEAVE_REQUESTS.filter(l => l.status === 'Pending').length === 0 && (
              <p className="text-sm text-gray-400 text-center py-4">No pending requests</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function StatusBadge({ status }) {
  const map = {
    'Pending': 'badge-warning',
    'In Progress': 'badge-info',
    'Sent to Lab': 'badge-primary',
    'Delivered': 'badge-success',
    'Completed': 'badge-success',
  };
  return <span className={`badge ${map[status] || 'badge-gray'} text-xs py-0.5 px-2`}>{status}</span>;
}

function PayBadge({ status }) {
  return <span className={`badge ${status === 'Paid' ? 'badge-success' : 'badge-danger'} text-xs py-0.5 px-2`}>{status}</span>;
}

// Manager Dashboard
function ManagerDashboard() {
  const navigate = useNavigate();
  const pending = LAB_CASES.filter(c => ['Pending', 'In Progress'].includes(c.status)).length;
  const unpaid = LAB_CASES.filter(c => c.paymentStatus === 'Unpaid').length;
  const expenses = EXPENSES.reduce((a, e) => a + e.amount, 0);

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="section-title">Manager Dashboard</h1>
        <p className="section-subtitle">Monitor clinic operations • March 2026</p>
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={Clock} label="Pending Cases" value={pending} gradient="bg-gradient-teal" />
        <StatCard icon={AlertCircle} label="Unpaid Lab Cases" value={unpaid} gradient="bg-gradient-to-br from-amber-400 to-orange-500" />
        <StatCard icon={Receipt} label="Monthly Expenses" value={`BHD ${(expenses/1000).toFixed(0)}K`} gradient="bg-gradient-to-br from-red-400 to-red-600" />
        <StatCard icon={TrendingUp} label="Monthly Income" value="BHD 94K" change="+6.2%" gradient="bg-gradient-to-br from-emerald-400 to-emerald-600" />
      </div>
      <div className="card">
        <h3 className="font-semibold text-gray-800 text-sm mb-4">Revenue vs Expenses</h3>
        <ResponsiveContainer width="100%" height={240}>
          <AreaChart data={REVENUE_DATA} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="rev2" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#2F5D90" stopOpacity={0.15} />
                <stop offset="95%" stopColor="#2F5D90" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 11, fill: '#9ca3af' }} axisLine={false} tickLine={false} tickFormatter={v => `${v/1000}K`} />
            <Tooltip contentStyle={{ borderRadius: 12, border: '1px solid #f0f0f0', fontSize: 12 }} />
            <Area type="monotone" dataKey="revenue" stroke="#2F5D90" strokeWidth={2} fill="url(#rev2)" name="Revenue" />
            <Area type="monotone" dataKey="expenses" stroke="#EF4444" strokeWidth={2} fill="none" name="Expenses" />
            <Legend wrapperStyle={{ fontSize: 11 }} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

// Secretary Dashboard
function SecretaryDashboard() {
  const navigate = useNavigate();
  const today = LAB_CASES.filter(c => c.status !== 'Completed').length;
  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="section-title">Secretary Dashboard</h1>
          <p className="section-subtitle">Daily clinic operations • March 2026</p>
        </div>
        <button onClick={() => navigate('/lab-cases?action=add')} className="btn-primary">
          <Plus size={15} /> New Lab Case
        </button>
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
        <StatCard icon={FlaskConical} label="Active Cases" value={today} gradient="bg-gradient-teal" />
        <StatCard icon={AlertCircle} label="Pending Cases" value={5} gradient="bg-gradient-to-br from-amber-400 to-orange-500" />
        <StatCard icon={CheckCircle2} label="Completed Today" value={3} gradient="bg-gradient-to-br from-emerald-400 to-emerald-600" />
      </div>
      <div className="card">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-gray-800 text-sm">Today's Cases</h3>
          <button onClick={() => navigate('/lab-cases')} className="text-xs text-primary font-medium hover:underline">View all</button>
        </div>
        <div className="space-y-2">
          {LAB_CASES.slice(0, 5).map(c => (
            <div key={c.id} className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-gray-50 transition-colors">
              <div className="w-8 h-8 rounded-xl bg-primary-50 flex items-center justify-center">
                <FlaskConical size={14} className="text-primary" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-800 truncate">{c.patientName}</p>
                <p className="text-xs text-gray-500">{c.patientNumber} • {c.prosthesis}</p>
              </div>
              <StatusBadge status={c.status} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// Dentist / Assistant Dashboard
function ClinicalDashboard({ role }) {
  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="section-title">{role === 'dentist' ? 'Dentist' : 'Dental Assistant'} Dashboard</h1>
        <p className="section-subtitle">My cases and schedule • March 2026</p>
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
        <StatCard icon={FlaskConical} label="My Active Cases" value={4} gradient="bg-gradient-teal" />
        <StatCard icon={Clock} label="Pending Review" value={2} gradient="bg-gradient-to-br from-amber-400 to-orange-500" />
        <StatCard icon={CheckCircle2} label="Completed This Month" value={18} gradient="bg-gradient-to-br from-emerald-400 to-emerald-600" />
      </div>
      <div className="card">
        <h3 className="font-semibold text-gray-800 text-sm mb-4">My Cases</h3>
        <div className="space-y-2">
          {LAB_CASES.filter(c => c.status !== 'Completed').slice(0, 4).map(c => (
            <div key={c.id} className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-gray-50 transition-colors">
              <div className="w-8 h-8 rounded-xl bg-primary-50 flex items-center justify-center">
                <FlaskConical size={14} className="text-primary" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-800">{c.patientName}</p>
                <p className="text-xs text-gray-500">{c.prosthesis} • {c.teethNumber}</p>
              </div>
              <StatusBadge status={c.status} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// Accountant Dashboard
function AccountantDashboard() {
  const profitData = REVENUE_DATA.map(r => ({ ...r, profit: r.revenue - r.expenses - r.salaries }));
  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="section-title">Accountant Dashboard</h1>
        <p className="section-subtitle">Financial overview • March 2026</p>
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
        <StatCard icon={TrendingUp} label="Monthly Revenue" value="BHD 94K" change="+6.2%" gradient="bg-gradient-to-br from-emerald-400 to-emerald-600" />
        <StatCard icon={Receipt} label="Monthly Expenses" value="BHD 52K" gradient="bg-gradient-to-br from-red-400 to-red-600" />
        <StatCard icon={DollarSign} label="Net Profit" value="BHD 23K" change="+8.1%" gradient="bg-gradient-teal" />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="card">
          <h3 className="font-semibold text-gray-800 text-sm mb-4">Revenue vs Expenses</h3>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={REVENUE_DATA} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="rev3" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#0EA5A4" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#0EA5A4" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#9ca3af' }} axisLine={false} tickLine={false} tickFormatter={v => `${v/1000}K`} />
              <Tooltip contentStyle={{ borderRadius: 12, fontSize: 12 }} />
              <Area type="monotone" dataKey="revenue" stroke="#0EA5A4" strokeWidth={2} fill="url(#rev3)" name="Revenue" />
              <Area type="monotone" dataKey="expenses" stroke="#EF4444" strokeWidth={2} fill="none" name="Expenses" />
              <Legend wrapperStyle={{ fontSize: 11 }} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        <div className="card">
          <h3 className="font-semibold text-gray-800 text-sm mb-4">Monthly Profit</h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={profitData} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="profitGrad2" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#2F5D90" />
                  <stop offset="100%" stopColor="#4B86BF" />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#9ca3af' }} axisLine={false} tickLine={false} tickFormatter={v => `${v/1000}K`} />
              <Tooltip contentStyle={{ borderRadius: 12, fontSize: 12 }} />
              <Bar dataKey="profit" fill="url(#profitGrad2)" radius={[6, 6, 0, 0]} name="Profit" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

export default function Dashboard() {
  const { user } = useAuth();
  if (user?.role === 'admin') return <AdminDashboard />;
  if (user?.role === 'manager') return <ManagerDashboard />;
  if (user?.role === 'secretary') return <SecretaryDashboard />;
  if (user?.role === 'dentist' || user?.role === 'assistant') return <ClinicalDashboard role={user.role} />;
  if (user?.role === 'accountant') return <AccountantDashboard />;
  return <div>Dashboard loading...</div>;
}
