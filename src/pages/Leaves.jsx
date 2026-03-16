import React, { useState } from 'react';
import { LEAVE_REQUESTS as INITIAL, EMPLOYEES } from '../data/mockData';
import { useAuth } from '../context/AuthContext';
import { ClipboardList, Check, X, Plus } from 'lucide-react';

const LEAVE_TYPES = ['Annual', 'Sick', 'Emergency', 'Unpaid', 'Maternity/Paternity'];

function RequestModal({ onClose, onSave, user }) {
  const [form, setForm] = useState({ type: 'Annual', from: '', to: '', reason: '' });
  const update = (k, v) => setForm(f => ({ ...f, [k]: v }));
  const days = form.from && form.to ? Math.max(1, Math.round((new Date(form.to) - new Date(form.from)) / (1000 * 60 * 60 * 24)) + 1) : 0;
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content max-w-sm" onClick={e => e.stopPropagation()}>
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <h2 className="font-bold text-gray-800">Request Leave</h2>
          <button onClick={onClose} className="btn-icon text-gray-400"><X size={18} /></button>
        </div>
        <div className="px-6 py-4 space-y-4">
          <div>
            <label className="input-label">Leave Type</label>
            <select value={form.type} onChange={e => update('type', e.target.value)} className="select">
              {LEAVE_TYPES.map(t => <option key={t}>{t}</option>)}
            </select>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="input-label text-xs">From *</label>
              <input type="date" value={form.from} onChange={e => update('from', e.target.value)} className="input text-sm" />
            </div>
            <div>
              <label className="input-label text-xs">To *</label>
              <input type="date" value={form.to} onChange={e => update('to', e.target.value)} className="input text-sm" />
            </div>
          </div>
          {days > 0 && <p className="text-xs text-primary font-medium">{days} day{days > 1 ? 's' : ''} requested</p>}
          <div>
            <label className="input-label">Reason</label>
            <textarea rows={3} value={form.reason} onChange={e => update('reason', e.target.value)} className="textarea" placeholder="Optional..." />
          </div>
        </div>
        <div className="px-6 py-4 border-t border-gray-100 flex justify-end gap-3">
          <button onClick={onClose} className="btn-ghost">Cancel</button>
          <button onClick={() => {
            onSave({ ...form, employeeName: user.name, role: user.role, employeeId: user.id, days, status: 'Pending', id: Date.now() });
          }} className="btn-primary">Submit Request</button>
        </div>
      </div>
    </div>
  );
}

export default function Leaves() {
  const { user } = useAuth();
  const [leaves, setLeaves] = useState(INITIAL);
  const [modal, setModal] = useState(false);

  const canApprove = ['admin', 'manager'].includes(user?.role);
  const isEmployee = ['secretary', 'dentist', 'assistant', 'accountant'].includes(user?.role);

  const myLeaves = isEmployee ? leaves.filter(l => l.employeeId === user?.id) : leaves;

  const approve = (id) => setLeaves(prev => prev.map(l => l.id === id ? { ...l, status: 'Approved' } : l));
  const reject = (id) => setLeaves(prev => prev.map(l => l.id === id ? { ...l, status: 'Rejected' } : l));

  const STATUS_STYLES = {
    Pending: 'badge-warning',
    Approved: 'badge-success',
    Rejected: 'badge-danger',
  };

  return (
    <div className="space-y-5 animate-fade-in">
      {modal && <RequestModal user={user} onClose={() => setModal(false)} onSave={(req) => { setLeaves(prev => [...prev, req]); setModal(false); }} />}

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="section-title text-xl md:text-2xl">{canApprove ? 'Leave Requests' : 'My Leave Requests'}</h1>
          <p className="section-subtitle text-xs md:text-sm">{leaves.filter(l => l.status === 'Pending').length} pending requests</p>
        </div>
        {isEmployee && (
          <button onClick={() => setModal(true)} className="btn-primary w-full sm:w-auto justify-center py-2 text-sm">
            <Plus size={15} /> Request Leave
          </button>
        )}
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {[
          { label: 'Pending', count: leaves.filter(l => l.status === 'Pending').length, color: 'text-warning', bg: 'bg-amber-50' },
          { label: 'Approved', count: leaves.filter(l => l.status === 'Approved').length, color: 'text-success', bg: 'bg-emerald-50' },
          { label: 'Rejected', count: leaves.filter(l => l.status === 'Rejected').length, color: 'text-danger', bg: 'bg-red-50' },
        ].map(s => (
          <div key={s.label} className={`card text-center ${s.bg}`}>
            <p className={`text-2xl font-bold font-heading ${s.color}`}>{s.count}</p>
            <p className="text-xs text-gray-500 mt-0.5">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Leave Cards */}
      <div className="space-y-3">
        {myLeaves.map(l => (
          <div key={l.id} className="card card-hover flex flex-col sm:flex-row sm:items-center gap-4">
            <div className="flex items-center gap-4 flex-1 min-w-0">
              <div className="w-10 h-10 rounded-xl bg-primary-50 flex items-center justify-center flex-shrink-0">
                <ClipboardList size={16} className="text-primary" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <p className="font-semibold text-gray-800 text-sm truncate">{l.employeeName}</p>
                  <span className="badge badge-gray text-[10px] sm:text-xs capitalize flex-shrink-0">{l.role}</span>
                </div>
                <p className="text-xs text-gray-500 mt-0.5">{l.type} leave • {l.from} to {l.to} ({l.days} days)</p>
                {l.reason && <p className="text-xs text-gray-400 mt-0.5 truncate">{l.reason}</p>}
              </div>
            </div>
            <div className="flex items-center justify-between sm:justify-end gap-2 pt-3 sm:pt-0 border-t sm:border-t-0 border-gray-100">
              <span className={`badge ${STATUS_STYLES[l.status]} text-xs`}>{l.status}</span>
              {canApprove && l.status === 'Pending' && (
                <div className="flex gap-2">
                  <button onClick={() => approve(l.id)} className="btn-icon w-8 h-8 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-success" title="Approve">
                    <Check size={15} />
                  </button>
                  <button onClick={() => reject(l.id)} className="btn-icon w-8 h-8 rounded-xl bg-red-50 hover:bg-red-100 text-danger" title="Reject">
                    <X size={15} />
                  </button>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
