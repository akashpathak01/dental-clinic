import React, { useState } from 'react';
import { Wallet, Plus, Search, DollarSign, Users, Download, Eye } from 'lucide-react';
import { EMPLOYEES } from '../data/mockData';

export default function Salaries() {
  const [search, setSearch] = useState('');
  
  // Mock salary data based on employees
  const salaryData = EMPLOYEES.map(emp => ({
    id: emp.id,
    name: emp.name,
    role: emp.role,
    title: emp.jobTitle,
    baseSalary: emp.role === 'dentist' ? 15000 : emp.role === 'admin' ? 20000 : 8000,
    allowances: 1000,
    deductions: 0,
    status: 'Paid',
    lastPaid: '2026-03-01'
  }));

  const filtered = salaryData.filter(s => 
    s.name.toLowerCase().includes(search.toLowerCase()) || 
    s.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="section-title">Salaries & Payroll</h1>
          <p className="section-subtitle">Manage employee compensation and payment statuses</p>
        </div>
        <div className="flex gap-2">
          <button className="btn-outline gap-2">
            <Download size={15} /> Export Payroll
          </button>
          <button className="btn-primary gap-2">
            <Plus size={15} /> Process Payroll
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="card bg-gradient-to-br from-primary to-teal-400 text-white border-none">
          <p className="text-xs font-medium opacity-80 mb-1">Total Monthly Payroll</p>
          <p className="text-2xl font-bold font-heading">SAR 82,500</p>
          <div className="mt-4 flex items-center gap-2 text-[10px] font-bold uppercase tracking-wider bg-white/20 w-fit px-2 py-1 rounded-lg">
            <Wallet size={12} /> March 2026 Batch
          </div>
        </div>
        <div className="card">
          <p className="text-xs text-gray-500 mb-1">Employees Paid</p>
          <div className="flex items-end justify-between">
            <p className="text-2xl font-bold text-gray-800 font-heading">12 / 12</p>
            <div className="w-10 h-10 rounded-xl bg-emerald-50 flex items-center justify-center text-success">
              <Users size={20} />
            </div>
          </div>
          <div className="mt-4 w-full bg-gray-100 h-1.5 rounded-full overflow-hidden">
            <div className="bg-success h-full w-full" />
          </div>
        </div>
        <div className="card">
          <p className="text-xs text-gray-500 mb-1">Awaiting Approval</p>
          <div className="flex items-end justify-between">
            <p className="text-2xl font-bold text-gray-800 font-heading">0</p>
            <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center text-secondary">
              <DollarSign size={20} />
            </div>
          </div>
          <p className="mt-4 text-[10px] text-gray-400 font-medium italic">All entries processed</p>
        </div>
      </div>

      <div className="card">
        <div className="flex items-center justify-between mb-4">
          <div className="relative w-full max-w-xs">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input 
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search employee..." 
              className="input pl-9 text-xs" 
            />
          </div>
        </div>

        <div className="table-wrapper">
          <table className="table">
            <thead>
              <tr>
                <th>Employee</th>
                <th>Role</th>
                <th>Base Salary</th>
                <th>Allowances</th>
                <th>Deductions</th>
                <th>Net Pay</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(s => (
                <tr key={s.id}>
                  <td>
                    <p className="text-xs font-bold text-gray-800">{s.name}</p>
                    <p className="text-[10px] text-gray-500">{s.title}</p>
                  </td>
                  <td><span className="badge badge-gray capitalize">{s.role}</span></td>
                  <td className="text-xs font-medium">SAR {s.baseSalary.toLocaleString()}</td>
                  <td className="text-xs font-medium text-success">+ SAR {s.allowances.toLocaleString()}</td>
                  <td className="text-xs font-medium text-danger">- SAR {s.deductions.toLocaleString()}</td>
                  <td className="text-xs font-bold text-gray-800">SAR {(s.baseSalary + s.allowances - s.deductions).toLocaleString()}</td>
                  <td><span className="badge badge-success">Paid</span></td>
                  <td>
                    <button className="btn-icon w-8 h-8 rounded-lg hover:bg-slate-50">
                      <Eye size={14} className="text-slate-400" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
