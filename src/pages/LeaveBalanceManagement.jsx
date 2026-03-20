import React, { useState, useMemo } from 'react';
import { LEAVE_BALANCES as INITIAL_BALANCES, EMPLOYEES } from '../data/mockData';
import { useAuth } from '../context/AuthContext';
import { 
  ShieldCheck, 
  Search, 
  Edit2, 
  X, 
  Save, 
  ChevronLeft, 
  Plus, 
  Calendar, 
  Clock, 
  Info,
  ChevronDown
} from 'lucide-react';

const LEAVE_TYPES = [
  { id: 'annual', label: 'Annual Leave', color: 'primary' },
  { id: 'sick', label: 'Sick Leave', color: 'rose' },
  { id: 'relativesDeath', label: 'Relatives Death Leave', color: 'slate' },
  { id: 'hajj', label: 'Hajj Leave', color: 'emerald' },
  { id: 'marriage', label: 'Marriage Leave', color: 'indigo' },
  { id: 'others', label: 'Others', color: 'orange' },
];

const COLORS = {
  primary: 'text-primary bg-primary/5 border-primary/10',
  rose: 'text-rose-500 bg-rose-50 border-rose-100',
  slate: 'text-slate-500 bg-slate-50 border-slate-100',
  emerald: 'text-emerald-500 bg-emerald-50 border-emerald-100',
  indigo: 'text-indigo-500 bg-indigo-50 border-indigo-100',
  orange: 'text-orange-500 bg-orange-50 border-orange-100',
};

const ACCENT_COLORS = {
  primary: 'bg-primary',
  rose: 'bg-rose-500',
  slate: 'bg-slate-500',
  emerald: 'bg-emerald-500',
  indigo: 'bg-indigo-500',
  orange: 'bg-orange-500',
};

export default function LeaveBalanceManagement() {
  const { user } = useAuth();
  const [balances, setBalances] = useState(INITIAL_BALANCES);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedEmployeeId, setSelectedEmployeeId] = useState('');
  const [currentView, setCurrentView] = useState('list'); // 'list' or 'edit'
  const [editingEmployee, setEditingEmployee] = useState(null);
  const [editFormData, setEditFormData] = useState(null);

  const filteredBalances = useMemo(() => {
    return balances.filter(b => 
      b.employeeName.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [balances, searchTerm]);

  const handleEdit = (id) => {
    const emp = EMPLOYEES.find(e => e.id === id);
    const bal = balances.find(b => b.employeeId === id) || {
      annual: { total: 0, used: 0, remaining: 0 },
      sick: { total: 0, used: 0, remaining: 0 },
      relativesDeath: { total: 0, used: 0, remaining: 0 },
      hajj: { total: 0, used: 0, remaining: 0 },
      marriage: { total: 0, used: 0, remaining: 0 },
      others: { total: 0, used: 0, remaining: 0 },
    };
    if (emp) {
      setEditingEmployee(emp);
      setEditFormData({ ...bal });
      setSelectedEmployeeId(id);
      setCurrentView('edit');
      window.scrollTo(0, 0);
    }
  };

  const handleSaveBalance = () => {
    setBalances(prev => prev.map(b => 
      b.employeeId === editingEmployee.id ? { ...editFormData, employeeId: b.employeeId, employeeName: b.employeeName } : b
    ));
    setCurrentView('list');
    setEditingEmployee(null);
    setEditFormData(null);
  };

  const updateEditForm = (type, field, value) => {
    const numValue = parseInt(value) || 0;
    setEditFormData(prev => {
      const updatedType = { ...prev[type], [field]: numValue };
      updatedType.remaining = Math.max(0, updatedType.total - updatedType.used);
      return { ...prev, [type]: updatedType };
    });
  };

  const myBalance = useMemo(() => {
    return balances.find(b => b.employeeId === user?.id) || null;
  }, [balances, user]);

  if (currentView === 'edit') {
    return (
      <div className="space-y-6 animate-fade-in pb-10">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button 
               onClick={() => { setCurrentView('list'); setEditingEmployee(null); }}
               className="w-10 h-10 rounded-2xl bg-white border border-gray-100 shadow-sm flex items-center justify-center text-gray-500 hover:text-primary transition-all active:scale-95"
            >
              <ChevronLeft size={20} />
            </button>
            <div>
              <h1 className="text-2xl font-black text-gray-800 tracking-tight leading-none">Edit Employee Balances</h1>
              <p className="text-sm text-gray-500 mt-1.5 font-medium">Adjust leave entitlements for {editingEmployee?.name}</p>
            </div>
          </div>
          <button 
             onClick={handleSaveBalance}
             className="bg-[#F59E0B] hover:bg-[#D97706] text-white px-10 py-3.5 rounded-2xl shadow-lg shadow-orange-500/20 flex items-center gap-2 font-black text-sm transition-all active:scale-95"
          >
            <Save size={18} /> Save Balances
          </button>
        </div>

        <div className="card p-8 border-none shadow-sm bg-white">
          <div className="mb-8 max-w-sm">
            <label className="text-[11px] font-bold text-gray-500 uppercase mb-2 block tracking-widest">Select Employee</label>
            <div className="bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 flex items-center justify-between opacity-80">
               <span className="text-sm font-semibold text-gray-600">{editingEmployee?.name}</span>
               <ChevronDown size={16} className="text-gray-300" />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {LEAVE_TYPES.map(type => (
              <div key={type.id} className="bg-white rounded-3xl p-6 border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] transition-all duration-300">
                <div className="flex items-center gap-3 mb-6">
                  <div className={`w-1.5 h-6 rounded-full ${ACCENT_COLORS[type.color]}`} />
                  <h3 className="font-extrabold text-gray-800 text-sm tracking-tight">{type.label}</h3>
                </div>
                
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest leading-none">Total Days</label>
                    <input 
                      type="number" 
                      value={editFormData[type.id].total} 
                      onChange={(e) => updateEditForm(type.id, 'total', e.target.value)}
                      className="w-full px-3 py-2.5 bg-gray-50/50 border border-gray-100 rounded-xl text-sm font-bold text-gray-700 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:bg-white transition-all"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest leading-none">Used Days</label>
                    <input 
                      type="number" 
                      value={editFormData[type.id].used} 
                      onChange={(e) => updateEditForm(type.id, 'used', e.target.value)}
                      className="w-full px-3 py-2.5 bg-gray-50/50 border border-gray-100 rounded-xl text-sm font-bold text-gray-700 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:bg-white transition-all"
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between pt-5 border-t border-gray-50">
                  <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">Remaining:</span>
                  <span className={`text-2xl font-black ${editFormData[type.id].remaining > 0 ? 'text-[#0EA5A4]' : 'text-gray-300'} transition-colors`}>
                    {editFormData[type.id].remaining}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in pb-10">
      {/* Header */}
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary shadow-inner">
          <ShieldCheck size={28} />
        </div>
        <div>
          <h1 className="text-2xl font-black text-gray-800 tracking-tight leading-none">Leave Balance Management</h1>
          <p className="text-sm text-gray-500 mt-1.5 font-medium">Manage and adjust leave balances for all employees</p>
        </div>
      </div>

      {/* Top Selector Card */}
      <div className="card p-6 border-none shadow-sm bg-white overflow-visible">
        <h2 className="text-sm font-bold text-gray-800 mb-4">Edit Employee Balances</h2>
        <div className="space-y-1.5 relative">
          <label className="text-[11px] font-bold text-gray-400 uppercase">Select Employee</label>
          <div className="relative group">
            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
              <Search size={18} />
            </div>
            <select 
              value={selectedEmployeeId}
              onChange={(e) => handleEdit(parseInt(e.target.value))}
              className="w-full pl-12 pr-10 py-3 bg-gray-50 border border-gray-100 rounded-2xl text-sm font-medium text-gray-600 appearance-none focus:outline-none focus:ring-2 focus:ring-primary/20 focus:bg-white transition-all cursor-pointer"
            >
              <option value="">Search and select an employee...</option>
              {EMPLOYEES.map(emp => (
                <option key={emp.id} value={emp.id}>{emp.name}</option>
              ))}
            </select>
            <div className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
              <ChevronDown size={18} />
            </div>
          </div>
        </div>
      </div>

      {/* Main Table Card */}
      <div className="card p-0 overflow-hidden border-none shadow-sm bg-white">
        <div className="px-6 py-5 border-b border-gray-50 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <h2 className="text-sm font-bold text-gray-800">All Employee Balances (Remaining Days)</h2>
          <div className="relative flex-1 max-w-xs">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input 
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              placeholder="Filter by name..."
              className="w-full pl-9 pr-3 py-2 bg-gray-50 border border-gray-100 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all font-medium"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-gray-50/50">
                <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">Employee Name</th>
                <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest text-center">Annual</th>
                <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest text-center">Sick</th>
                <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest text-center">Relatives Death</th>
                <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest text-center">Hajj</th>
                <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest text-center">Marriage</th>
                <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest text-center">Others</th>
                <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filteredBalances.map((b) => (
                <tr key={b.employeeId} className="hover:bg-gray-50 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary text-xs font-bold">
                        {b.employeeName.charAt(0)}
                      </div>
                      <span className="text-sm font-bold text-gray-700">{b.employeeName}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <span className={`inline-flex items-center justify-center w-9 h-9 rounded-full text-xs font-black ${b.annual.remaining > 0 ? 'bg-primary text-white shadow-lg shadow-primary/20 animate-pulse-slow' : 'bg-gray-100 text-gray-400'}`}>
                      {b.annual.remaining}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <span className={`inline-flex items-center justify-center w-7 h-7 rounded-lg text-xs font-black ${b.sick.remaining > 0 ? 'bg-rose-500 text-white shadow-lg shadow-rose-200' : 'bg-gray-50 text-gray-300'}`}>
                      {b.sick.remaining}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-center text-xs font-bold text-gray-400">{b.relativesDeath.remaining}</td>
                  <td className="px-6 py-4 text-center text-xs font-bold text-gray-400">{b.hajj.remaining}</td>
                  <td className="px-6 py-4 text-center text-xs font-bold text-gray-400">{b.marriage.remaining}</td>
                  <td className="px-6 py-4 text-center text-xs font-bold text-gray-400">{b.others.remaining}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <button 
                         onClick={() => handleEdit(b.employeeId)}
                         className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-bold text-gray-500 hover:text-primary hover:bg-primary/5 transition-all"
                      >
                        <Edit2 size={14} /> Edit
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* My Leave Balances Section */}
      <div className="pt-4 border-t border-dashed border-gray-200">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-black text-gray-800 tracking-tight leading-none">My Leave Balances</h1>
            <p className="text-sm text-gray-500 mt-1.5 font-medium">Track your available time off and history</p>
          </div>
          <button className="btn-primary flex items-center gap-2 px-6 py-3 rounded-2xl shadow-xl shadow-primary/20 font-bold text-sm transform transition-transform hover:scale-105 active:scale-95">
            <Plus size={18} /> Request Leave
          </button>
        </div>

        {myBalance ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-white rounded-[2.5rem] p-8 border border-gray-100 shadow-sm relative overflow-hidden group hover:shadow-xl transition-all duration-500">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-700" />
              <div className="relative z-10">
                <span className="text-[10px] font-black text-primary uppercase tracking-[0.2em] mb-4 block">Annual Leave</span>
                <div className="flex items-baseline gap-2 mb-6">
                  <span className="text-6xl font-black text-gray-800 tracking-tighter">{myBalance.annual.remaining}</span>
                  <span className="text-xl font-bold text-gray-300">days</span>
                </div>
                <div className="flex items-center gap-2 text-gray-400">
                  <Clock size={14} className="text-primary" />
                  <span className="text-xs font-bold uppercase tracking-widest opacity-60">Accrues 2.5 days/month</span>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-[2.5rem] p-8 border border-gray-100 shadow-sm relative overflow-hidden group hover:shadow-xl transition-all duration-500">
              <div className="absolute top-0 right-0 w-32 h-32 bg-rose-500/5 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-700" />
              <div className="relative z-10 border-t-4 border-rose-500 pt-1">
                <span className="text-[10px] font-black text-rose-500 uppercase tracking-[0.2em] mb-4 block">Sick Leave</span>
                <div className="flex items-baseline gap-2 mb-6">
                  <span className="text-6xl font-black text-gray-800 tracking-tighter">{myBalance.sick.remaining}</span>
                  <span className="text-xl font-bold text-gray-300">days</span>
                </div>
                <div className="flex items-center gap-2 text-gray-400">
                  <Clock size={14} className="text-rose-500" />
                  <span className="text-xs font-bold uppercase tracking-widest opacity-60">Accrues 1.25 days/month</span>
                </div>
              </div>
            </div>

            <div className="bg-gray-50/80 backdrop-blur-md rounded-[2.5rem] p-8 border border-gray-100 shadow-sm flex flex-col items-center justify-center text-center relative overflow-hidden group">
               <div className="w-16 h-16 rounded-2xl bg-white shadow-inner flex items-center justify-center text-gray-400 mb-4 group-hover:scale-110 transition-transform duration-500">
                  <Calendar size={32} />
               </div>
               <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-2">Next Auto-Increment</p>
               <h3 className="text-2xl font-black text-gray-800 tracking-tight">April 1, 2026</h3>
            </div>
          </div>
        ) : (
          <div className="card bg-gray-50 border-dashed border-2 border-gray-200 p-10 text-center">
            <Info className="mx-auto text-gray-300 mb-3" size={40} />
            <p className="text-gray-400 font-bold uppercase tracking-widest text-xs">No balance records found for your account</p>
          </div>
        )}
      </div>
    </div>
  );
}
