import React, { useState } from 'react';
import { EXPENSES as INITIAL_EXPENSES, VENDORS } from '../data/mockData';
import { Plus, Trash2, Edit2, Search, X } from 'lucide-react';

const VENDOR_CATEGORIES = ['Medical Supplies', 'Equipment', 'Cleaning', 'Utilities', 'Others'];

function ExpenseModal({ item, onClose, onSave }) {
  const [form, setForm] = useState(item || {
    date: new Date().toISOString().split('T')[0],
    vendorCategory: '',
    vendor: '',
    invoiceNumber: '',
    amount: '',
    paymentStatus: 'Unpaid',
  });
  const update = (k, v) => setForm(f => ({ ...f, [k]: v }));
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <h2 className="font-bold text-gray-800">{item ? 'Edit Expense' : 'Add Expense'}</h2>
          <button onClick={onClose} className="btn-icon text-gray-400"><X size={18} /></button>
        </div>
        <div className="px-6 py-4 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="input-label">Date *</label>
              <input type="date" value={form.date} onChange={e => update('date', e.target.value)} className="input" />
            </div>
            <div>
              <label className="input-label">Invoice Number</label>
              <input value={form.invoiceNumber} onChange={e => update('invoiceNumber', e.target.value)} placeholder="INV-2026-001" className="input" />
            </div>
            <div>
              <label className="input-label">Vendor Category *</label>
              <select value={form.vendorCategory} onChange={e => update('vendorCategory', e.target.value)} className="select">
                <option value="">Select category...</option>
                {VENDOR_CATEGORIES.map(c => <option key={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label className="input-label">Vendor *</label>
              <select value={form.vendor} onChange={e => update('vendor', e.target.value)} className="select">
                <option value="">Select vendor...</option>
                {VENDORS.map(v => <option key={v.id}>{v.name}</option>)}
              </select>
            </div>
            <div>
              <label className="input-label">Amount (SAR) *</label>
              <input type="number" value={form.amount} onChange={e => update('amount', e.target.value)} placeholder="0.00" className="input" />
            </div>
            <div>
              <label className="input-label">Payment Status</label>
              <select value={form.paymentStatus} onChange={e => update('paymentStatus', e.target.value)} className="select">
                <option>Unpaid</option>
                <option>Paid</option>
              </select>
            </div>
          </div>
        </div>
        <div className="px-6 py-4 border-t border-gray-100 flex justify-end gap-3">
          <button onClick={onClose} className="btn-ghost">Cancel</button>
          <button onClick={() => onSave && onSave(form)} className="btn-primary">
            {item ? 'Save Changes' : 'Add Expense'}
          </button>
        </div>
      </div>
    </div>
  );
}

export default function Expenses() {
  const [expenses, setExpenses] = useState(INITIAL_EXPENSES);
  const [search, setSearch] = useState('');
  const [modal, setModal] = useState(null); // null | 'add' | expense_obj
  const [editItem, setEditItem] = useState(null);

  const filtered = expenses.filter(e =>
    !search || e.vendor.toLowerCase().includes(search.toLowerCase()) ||
    e.invoiceNumber.toLowerCase().includes(search.toLowerCase())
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

  return (
    <div className="space-y-5 animate-fade-in">
      {(modal === 'add' || editItem) && (
        <ExpenseModal item={editItem} onClose={() => { setModal(null); setEditItem(null); }} onSave={handleSave} />
      )}

      <div className="flex items-center justify-between">
        <div>
          <h1 className="section-title">Expenses</h1>
          <p className="section-subtitle">{expenses.length} total expenses</p>
        </div>
        <button onClick={() => setModal('add')} className="btn-primary"><Plus size={15} /> Add Expense</button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-3 gap-4">
        <div className="card text-center">
          <p className="text-xs text-gray-500 mb-1">Total Expenses</p>
          <p className="text-2xl font-bold text-gray-800 font-heading">SAR {(expenses.reduce((a,e)=>a+e.amount,0)/1000).toFixed(1)}K</p>
        </div>
        <div className="card text-center">
          <p className="text-xs text-gray-500 mb-1">Paid</p>
          <p className="text-2xl font-bold text-success font-heading">SAR {(totalPaid/1000).toFixed(1)}K</p>
        </div>
        <div className="card text-center">
          <p className="text-xs text-gray-500 mb-1">Unpaid</p>
          <p className="text-2xl font-bold text-danger font-heading">SAR {(totalUnpaid/1000).toFixed(1)}K</p>
        </div>
      </div>

      {/* Search */}
      <div className="card">
        <div className="relative max-w-xs">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search vendor or invoice..." className="input pl-9" />
        </div>
      </div>

      {/* Table */}
      <div className="card p-0 overflow-hidden">
        <div className="table-wrapper">
          <table className="table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Category</th>
                <th>Vendor</th>
                <th>Invoice #</th>
                <th>Amount (SAR)</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(e => (
                <tr key={e.id}>
                  <td className="text-gray-600 text-xs">{e.date}</td>
                  <td><span className="badge badge-gray">{e.vendorCategory}</span></td>
                  <td className="font-medium text-gray-800">{e.vendor}</td>
                  <td className="font-mono text-xs text-primary">{e.invoiceNumber}</td>
                  <td className="font-semibold text-gray-800">{e.amount.toLocaleString()}</td>
                  <td><span className={`badge ${e.paymentStatus === 'Paid' ? 'badge-success' : 'badge-danger'}`}>{e.paymentStatus}</span></td>
                  <td>
                    <div className="flex gap-1">
                      <button onClick={() => { setEditItem(e); setModal('edit'); }} className="btn-icon w-7 h-7 rounded-lg text-gray-500 hover:text-secondary hover:bg-blue-50">
                        <Edit2 size={13} />
                      </button>
                      <button onClick={() => setExpenses(prev => prev.filter(ex => ex.id !== e.id))} className="btn-icon w-7 h-7 rounded-lg text-gray-500 hover:text-danger hover:bg-red-50">
                        <Trash2 size={13} />
                      </button>
                    </div>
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
