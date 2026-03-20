import React, { useState } from 'react';
import { LEAVE_REQUESTS as INITIAL } from '../data/mockData';
import { useAuth } from '../context/AuthContext';
import { 
  ClipboardList, 
  Check, 
  X, 
  Plus, 
  Clock, 
  CheckCircle2, 
  XCircle, 
  FileText,
  AlertCircle,
  MessageSquare,
  ChevronRight,
  Calendar
} from 'lucide-react';

const LEAVE_TYPES = ['Annual', 'Sick', 'Emergency', 'Unpaid', 'Maternity/Paternity'];

function RequestModal({ onClose, onSave, user }) {
  const [form, setForm] = useState({ type: 'Annual', from: '', to: '', reason: '', branch: 'Manama Branch' });
  const update = (k, v) => setForm(f => ({ ...f, [k]: v }));
  const days = form.from && form.to ? Math.max(1, Math.round((new Date(form.to) - new Date(form.from)) / (1000 * 60 * 60 * 24)) + 1) : 0;
  
  const BRANCHES = ['Manama Branch', 'Tubli Branch'];

  return (
    <div className="modal-overlay z-[100]" onClick={onClose}>
      <div className="modal-content max-w-lg bg-white overflow-hidden shadow-2xl animate-scale-in" onClick={e => e.stopPropagation()}>
        <div className="bg-sidebar px-8 py-6 flex items-center justify-between text-white border-b border-white/5">
          <h2 className="font-bold text-xl tracking-tight">Request Leave</h2>
          <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-xl transition-all text-white/70 hover:text-white">
            <X size={20} />
          </button>
        </div>
        <div className="p-8 space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-[11px] font-bold text-gray-500 uppercase mb-2 block tracking-widest">Leave Type</label>
              <select value={form.type} onChange={e => update('type', e.target.value)} className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-2xl text-sm font-semibold text-gray-700 focus:outline-none focus:ring-2 focus:ring-primary/20">
                {LEAVE_TYPES.map(t => <option key={t}>{t}</option>)}
              </select>
            </div>
            <div>
              <label className="text-[11px] font-bold text-gray-500 uppercase mb-2 block tracking-widest">Branch</label>
              <select value={form.branch} onChange={e => update('branch', e.target.value)} className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-2xl text-sm font-semibold text-gray-700 focus:outline-none focus:ring-2 focus:ring-primary/20">
                {BRANCHES.map(b => <option key={b}>{b}</option>)}
              </select>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-[11px] font-bold text-gray-500 uppercase mb-2 block tracking-widest">From Date</label>
              <input type="date" value={form.from} onChange={e => update('from', e.target.value)} className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-2xl text-sm font-semibold text-gray-700 focus:outline-none focus:ring-2 focus:ring-primary/20" />
            </div>
            <div>
              <label className="text-[11px] font-bold text-gray-500 uppercase mb-2 block tracking-widest">To Date</label>
              <input type="date" value={form.to} onChange={e => update('to', e.target.value)} className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-2xl text-sm font-semibold text-gray-700 focus:outline-none focus:ring-2 focus:ring-primary/20" />
            </div>
          </div>
          {days > 0 && (
            <div className="bg-primary/5 border border-primary/10 rounded-2xl px-4 py-3 flex items-center gap-3">
              <Clock size={16} className="text-primary" />
              <p className="text-sm text-primary font-bold">{days} day{days > 1 ? 's' : ''} requested</p>
            </div>
          )}
          <div>
            <label className="text-[11px] font-bold text-gray-500 uppercase mb-2 block tracking-widest">Reason for Leave</label>
            <textarea rows={3} value={form.reason} onChange={e => update('reason', e.target.value)} className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-2xl text-sm font-semibold text-gray-700 focus:outline-none focus:ring-2 focus:ring-primary/20" placeholder="Please provide a brief reason..." />
          </div>
        </div>
        <div className="px-8 py-6 bg-gray-50/50 border-t border-gray-100 flex justify-end gap-4">
          <button onClick={onClose} className="px-6 py-3 rounded-2xl font-bold text-gray-500 hover:bg-gray-100 transition-all text-sm">Cancel</button>
          <button onClick={() => {
            onSave({ ...form, employeeName: user.name, role: user.role, employeeId: user.id, days, status: 'Pending', id: Date.now() });
          }} className="bg-primary hover:bg-primary-dark text-white px-8 py-3 rounded-2xl shadow-lg shadow-primary/20 font-black text-sm transition-all active:scale-95">Submit Request</button>
        </div>
      </div>
    </div>
  );
}

function ActionModal({ onClose, onConfirm, employeeName, action }) {
  const [comment, setComment] = useState('');
  const isApprove = action === 'Approved';

  return (
    <div className="modal-overlay z-[110]" onClick={onClose}>
      <div className="modal-content max-w-md bg-white rounded-3xl overflow-hidden shadow-2xl animate-scale-in" onClick={e => e.stopPropagation()}>
        <div className={`h-2 ${isApprove ? 'bg-emerald-500' : 'bg-red-500'}`} />
        <div className="p-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-black text-gray-800 tracking-tight">{isApprove ? 'Approve Request' : 'Reject Request'}</h2>
            <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-xl transition-all text-gray-400">
              <X size={20} />
            </button>
          </div>
          
          <p className="text-gray-500 font-medium mb-8 leading-relaxed">
            You are about to <span className={`font-black uppercase tracking-wider ${isApprove ? 'text-emerald-500' : 'text-red-500'}`}>{isApprove ? 'approve' : 'reject'}</span> the leave request for <span className="text-gray-800 font-bold">{employeeName}</span>.
          </p>

          <div className="space-y-2 mb-8">
            <label className="text-[11px] font-black text-gray-400 uppercase tracking-[0.2em]">Comments (Optional)</label>
            <textarea 
              value={comment}
              onChange={e => setComment(e.target.value)}
              className="w-full px-5 py-4 bg-gray-50 border border-gray-100 rounded-2xl text-sm font-semibold text-gray-700 focus:outline-none focus:ring-4 focus:ring-gray-100 focus:bg-white transition-all resize-none"
              placeholder="Add a note..."
              rows={4}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <button 
              onClick={onClose}
              className="px-6 py-4 rounded-2xl font-black text-gray-500 bg-gray-50 hover:bg-gray-100 transition-all text-sm tracking-wide"
            >
              Cancel
            </button>
            <button 
              onClick={() => onConfirm(comment)}
              className={`${isApprove ? 'bg-emerald-600 hover:bg-emerald-700 shadow-emerald-200' : 'bg-red-600 hover:bg-red-700 shadow-red-200'} text-white px-6 py-4 rounded-2xl shadow-xl font-black text-sm tracking-wide transition-all active:scale-95`}
            >
              Confirm {isApprove ? 'Approve' : 'Reject'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Leaves() {
  const { user } = useAuth();
  const [leaves, setLeaves] = useState(INITIAL);
  const [modal, setModal] = useState(false);
  const [actionModal, setActionModal] = useState(null); // { id, name, action }

  const canApprove = ['admin', 'manager'].includes(user?.role);
  const isEmployee = ['secretary', 'dentist', 'assistant', 'accountant'].includes(user?.role);

  const myLeaves = isEmployee ? leaves.filter(l => l.employeeId === user?.id) : leaves;

  const handleAction = (comment) => {
    const { id, action } = actionModal;
    setLeaves(prev => prev.map(l => l.id === id ? { ...l, status: action, adminComment: comment } : l));
    setActionModal(null);
  };

  const STATUS_CONFIG = {
    Pending: { badge: 'bg-amber-100 text-amber-600', dot: 'bg-amber-400', icon: <Clock size={14} /> },
    Approved: { badge: 'bg-emerald-100 text-emerald-600', dot: 'bg-emerald-400', icon: <CheckCircle2 size={14} /> },
    Rejected: { badge: 'bg-red-100 text-red-600', dot: 'bg-red-400', icon: <XCircle size={14} /> },
  };

  const STATS = [
    { label: 'Pending', count: leaves.filter(l => l.status === 'Pending').length, color: 'text-amber-500', accent: 'bg-amber-500', icon: <Clock size={24} /> },
    { label: 'Approved', count: leaves.filter(l => l.status === 'Approved').length, color: 'text-emerald-500', accent: 'bg-emerald-500', icon: <CheckCircle2 size={24} /> },
    { label: 'Rejected', count: leaves.filter(l => l.status === 'Rejected').length, color: 'text-red-500', accent: 'bg-red-500', icon: <XCircle size={24} /> },
  ];

  const EMPLOYEE_BALANCES = isEmployee ? [
    { label: 'Annual Leave', count: 30, color: 'text-primary', accent: 'bg-primary', icon: <Calendar size={24} /> },
    { label: 'Sick Leave', count: 15, color: 'text-rose-500', accent: 'bg-rose-500', icon: <AlertCircle size={24} /> },
  ] : [];

  const ALL_STATS = [...STATS, ...EMPLOYEE_BALANCES];

  return (
    <div className="space-y-6 animate-fade-in pb-10">
      {modal && <RequestModal user={user} onClose={() => setModal(false)} onSave={(req) => { setLeaves(prev => [...prev, req]); setModal(false); }} />}
      
      {actionModal && (
        <ActionModal 
          onClose={() => setActionModal(null)} 
          onConfirm={handleAction}
          employeeName={actionModal.name}
          action={actionModal.action}
        />
      )}

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-gray-800 tracking-tight leading-none">{canApprove ? 'Leave Requests' : 'My Leave Requests'}</h1>
          <p className="text-sm text-gray-500 mt-1.5 font-medium">{leaves.filter(l => l.status === 'Pending').length} pending requests</p>
        </div>
        {isEmployee && (
          <button onClick={() => setModal(true)} className="btn-primary flex items-center gap-2 px-8 py-3 rounded-2xl shadow-xl shadow-primary/20 font-bold text-sm transform transition-transform hover:scale-105 active:scale-95 leading-none">
            <Plus size={18} /> Request Leave
          </button>
        )}
      </div>

      {/* Stats */}
      <div className={`grid grid-cols-1 sm:grid-cols-3 ${isEmployee ? 'lg:grid-cols-5' : 'lg:grid-cols-3'} gap-6 mb-8`}>
        {ALL_STATS.map(s => (
          <div key={s.label} className={`group bg-white p-6 rounded-[2rem] border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-500 relative overflow-hidden`}>
            <div className={`absolute top-0 right-0 w-24 h-24 ${s.accent} opacity-[0.03] rounded-full -mr-12 -mt-12 group-hover:scale-150 transition-transform duration-700`} />
            <div className="flex items-center gap-4 relative z-10">
              <div className={`w-14 h-14 rounded-2xl ${s.accent} bg-opacity-10 flex items-center justify-center ${s.color}`}>
                {s.icon}
              </div>
              <div className="text-center flex-1">
                <p className="text-4xl font-black text-gray-800 tracking-tighter">{s.count}</p>
                <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mt-1">{s.label}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Leave Cards */}
      <div className="space-y-4">
        {myLeaves.map((l, index) => (
          <div 
             key={l.id} 
             className="bg-white rounded-[2rem] p-6 border border-gray-100 shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col lg:flex-row lg:items-center gap-6 group animate-slide-up"
             style={{ animationDelay: `${index * 50}ms` }}
          >
            <div className="flex items-center gap-5 flex-1 min-w-0">
              <div className="w-16 h-16 rounded-[1.5rem] bg-orange-100/50 flex items-center justify-center flex-shrink-0 text-orange-500">
                <FileText size={24} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-3 mb-1">
                  <p className="font-extrabold text-gray-800 text-lg tracking-tight truncate">{l.employeeName}</p>
                  <span className="px-3 py-1 bg-gray-50 text-gray-400 text-[10px] font-black uppercase tracking-widest rounded-full">{l.role}</span>
                </div>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-gray-500 font-medium">
                   <div className="flex items-center gap-1.5 capitalize">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                      {l.type} Leave
                   </div>
                   <div className="flex items-center gap-1.5">
                      <Calendar size={14} className="text-gray-400" />
                      {l.from} to {l.to} ({l.days} days)
                   </div>
                </div>
                {l.reason && (
                  <div className="mt-3 flex items-start gap-2 bg-gray-50/50 p-3 rounded-2xl group-hover:bg-white transition-colors">
                    <MessageSquare size={14} className="text-gray-300 mt-0.5" />
                    <p className="text-xs text-gray-500 leading-relaxed font-medium italic">"{l.reason}"</p>
                  </div>
                )}
              </div>
            </div>

            <div className="flex items-center justify-between lg:justify-end gap-6 pt-5 lg:pt-0 border-t lg:border-t-0 border-gray-50">
              <div className={`px-4 py-2 rounded-2xl flex items-center gap-2 text-xs font-black tracking-wide uppercase ${STATUS_CONFIG[l.status].badge}`}>
                {STATUS_CONFIG[l.status].icon}
                {l.status}
              </div>
              
              {canApprove && l.status === 'Pending' && (
                <div className="flex gap-2">
                  <button 
                    onClick={() => setActionModal({ id: l.id, name: l.employeeName, action: 'Approved' })}
                    className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 hover:bg-emerald-600 hover:text-white transition-all shadow-sm flex items-center justify-center active:scale-95"
                    title="Approve"
                  >
                    <Check size={20} strokeWidth={3} />
                  </button>
                  <button 
                    onClick={() => setActionModal({ id: l.id, name: l.employeeName, action: 'Rejected' })}
                    className="w-12 h-12 rounded-2xl bg-red-50 text-red-600 hover:bg-red-600 hover:text-white transition-all shadow-sm flex items-center justify-center active:scale-95"
                    title="Reject"
                  >
                    <X size={20} strokeWidth={3} />
                  </button>
                </div>
              )}
              
              <div className="hidden lg:block text-gray-200 group-hover:text-gray-400 transition-colors">
                <ChevronRight size={20} />
              </div>
            </div>
          </div>
        ))}

        {myLeaves.length === 0 && (
          <div className="py-20 text-center animate-fade-in">
             <div className="w-20 h-20 bg-gray-50 rounded-[2rem] flex items-center justify-center mx-auto mb-6 text-gray-300">
                <AlertCircle size={40} />
             </div>
             <h3 className="text-xl font-bold text-gray-400">No leave requests found</h3>
             <p className="text-sm text-gray-400 mt-2 font-medium">All caught up! No requests need your attention.</p>
          </div>
        )}
      </div>
    </div>
  );
}
