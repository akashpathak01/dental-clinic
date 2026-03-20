import React, { useState, useMemo } from 'react';
import { LAB_PAYMENTS as INITIAL_PAYMENTS, LABS, LAB_CASES } from '../data/mockData';
import { useAuth } from '../context/AuthContext';
import { Search, Plus, Eye, Edit2, Trash2, Calendar, CreditCard, ChevronRight, X, FileText, CheckCircle2, FlaskConical } from 'lucide-react';
import { format } from 'date-fns';
import FileUpload from '../components/FileUpload';

function StatusBadge({ status }) {
  return (
    <span className="px-2.5 py-0.5 rounded-full text-[10px] md:text-xs font-semibold bg-emerald-50 text-emerald-600 border border-emerald-100">
      {status}
    </span>
  );
}

function AddPaymentModal({ onClose, onSave }) {
  const [form, setForm] = useState({
    labId: '',
    invoiceNumber: '',
    paymentDate: format(new Date(), 'yyyy-MM-dd'),
    totalAmount: '',
    selectedCases: [],
    attachment: null
  });

  const selectedLab = LABS.find(l => l.id === parseInt(form.labId));

  const availableCases = useMemo(() => {
    if (!form.labId) return [];
    return LAB_CASES.filter(c => 
      c.lab === selectedLab?.name && 
      c.status === 'Completed' && 
      c.paymentStatus === 'Unpaid'
    );
  }, [form.labId, selectedLab]);

  const toggleCase = (caseId) => {
    setForm(prev => ({
      ...prev,
      selectedCases: prev.selectedCases.includes(caseId)
        ? prev.selectedCases.filter(id => id !== caseId)
        : [...prev.selectedCases, caseId]
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (form.selectedCases.length === 0) {
      alert("Please select at least one lab case.");
      return;
    }
    onSave({
      ...form,
      id: Date.now(),
      labName: selectedLab.name,
      caseCount: form.selectedCases.length,
    });
  };

  return (
    <div className="modal-overlay z-[100]" onClick={onClose}>
      <div className="modal-content w-[95%] sm:max-w-2xl bg-white overflow-hidden max-h-[95vh] flex flex-col" onClick={e => e.stopPropagation()}>
        <div className="bg-gradient-header px-5 py-4 md:px-6 md:py-5 border-b border-gray-100 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 md:w-10 md:h-10 rounded-xl md:rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center text-white shadow-soft">
              <CreditCard size={18} className="md:w-[20px]" />
            </div>
            <div>
              <h2 className="font-bold text-white text-base md:text-lg tracking-tight">Add Lab Payment</h2>
              <p className="text-[10px] md:text-xs text-white/80">Record a new payment for multiple cases</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 text-white/70 hover:text-white hover:bg-white/10 rounded-xl transition-all"><X size={20} /></button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6 overflow-y-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="space-y-1.5">
              <label className="text-[11px] font-bold text-gray-500 uppercase tracking-wide">Select Laboratory</label>
              <select
                required
                value={form.labId}
                onChange={e => setForm({ ...form, labId: e.target.value, selectedCases: [] })}
                className="select w-full bg-gray-50 border-gray-100"
              >
                <option value="">Select Lab...</option>
                {LABS.map(l => <option key={l.id} value={l.id}>{l.name}</option>)}
              </select>
            </div>
            <div className="space-y-1.5">
              <label className="text-[11px] font-bold text-gray-500 uppercase tracking-wide">Invoice Number</label>
              <input
                required
                value={form.invoiceNumber}
                onChange={e => setForm({ ...form, invoiceNumber: e.target.value })}
                placeholder="e.g. INV-224"
                className="input w-full bg-gray-50 border-gray-100"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-[11px] font-bold text-gray-500 uppercase tracking-wide">Payment Date</label>
              <input
                type="date"
                required
                value={form.paymentDate}
                onChange={e => setForm({ ...form, paymentDate: e.target.value })}
                className="input w-full bg-gray-50 border-gray-100"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-[11px] font-bold text-gray-500 uppercase tracking-wide">Total Amount (SAR)</label>
              <input
                type="number"
                required
                value={form.totalAmount}
                onChange={e => setForm({ ...form, totalAmount: e.target.value })}
                placeholder="0.00"
                className="input w-full bg-gray-50 border-gray-100"
              />
            </div>
          </div>

          <div className="space-y-3">
            <label className="text-[11px] font-bold text-gray-500 uppercase tracking-wide block">Select Lab Cases (Unpaid & Completed)</label>
            <div className="max-h-48 overflow-y-auto border border-gray-100 rounded-2xl bg-gray-50 divide-y divide-gray-100">
              {form.labId ? (
                availableCases.length > 0 ? (
                  availableCases.map(c => (
                    <label key={c.id} className="flex items-center gap-3 p-3 hover:bg-white transition-colors cursor-pointer group">
                      <input
                        type="checkbox"
                        checked={form.selectedCases.includes(c.id)}
                        onChange={() => toggleCase(c.id)}
                        className="w-4 h-4 rounded border-gray-300 text-primary focus:ring-primary/20"
                      />
                      <div className="flex-1 min-w-0 py-0.5">
                        <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-2">
                          <p className="text-sm font-bold text-gray-800 truncate">{c.patientName}</p>
                          <span className="text-[10px] font-mono text-gray-400 font-normal">{c.patientNumber}</span>
                        </div>
                        <p className="text-[10px] text-gray-500">{c.prosthesis} • {c.deliveryDate}</p>
                      </div>
                      <div className="text-right">
                        <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-100">Completed</span>
                      </div>
                    </label>
                  ))
                ) : (
                  <div className="p-8 text-center text-gray-400 text-xs">No unpaid completed cases found for this lab.</div>
                )
              ) : (
                <div className="p-8 text-center text-gray-400 text-xs">Please select a lab first.</div>
              )}
            </div>
            {form.selectedCases.length > 0 && (
              <p className="text-[10px] font-bold text-primary uppercase">{form.selectedCases.length} cases selected</p>
            )}
          </div>

          <div className="p-4 bg-gray-50/50 rounded-2xl border border-gray-100">
            <FileUpload
              label="Payment Attachment / Invoice Copy"
              value={form.attachment}
              onChange={(val) => setForm(prev => ({ ...prev, attachment: val }))}
            />
          </div>

          <div className="pt-2 flex flex-col sm:flex-row gap-3">
            <button type="button" onClick={onClose} className="btn-ghost w-full sm:flex-1 py-3 text-sm rounded-2xl order-2 sm:order-1">Cancel</button>
            <button type="submit" className="btn-primary w-full sm:flex-[2] py-3 text-sm rounded-2xl shadow-lg shadow-primary/20 order-1 sm:order-2">
              Record Payment
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

function ViewPaymentModal({ payment, onClose }) {
  if (!payment) return null;
  return (
    <div className="modal-overlay z-[100]" onClick={onClose}>
      <div className="modal-content w-[95%] sm:max-w-xl bg-white overflow-hidden max-h-[95vh] flex flex-col" onClick={e => e.stopPropagation()}>
        <div className="bg-primary px-5 py-4 md:px-6 md:py-5 flex items-center justify-between text-white">
          <div className="flex items-center gap-3">
            <Eye size={18} className="md:w-[20px]" />
            <h2 className="font-bold text-base md:text-lg">Payment Details</h2>
          </div>
          <button onClick={onClose} className="p-1 hover:bg-white/10 rounded-lg"><X size={20} /></button>
        </div>
        <div className="p-4 md:p-6 space-y-6 overflow-y-auto">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 bg-gray-50 rounded-2xl border border-gray-100">
            <div>
              <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider mb-0.5">Payment ID</p>
              <h3 className="font-mono font-bold text-primary text-sm sm:text-base">#{payment.id.toString().slice(-6)}</h3>
            </div>
            <div className="sm:text-right">
              <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider mb-0.5">Total Amount</p>
              <h3 className="text-base sm:text-lg font-bold text-gray-900">{payment.totalAmount} SAR</h3>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="space-y-1">
              <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider block">Laboratory</span>
              <p className="text-sm font-bold text-gray-800 flex items-center gap-2"><FlaskConical size={14} className="text-indigo-400" /> {payment.labName}</p>
            </div>
            <div className="space-y-1">
              <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider block">Invoice Number</span>
              <p className="text-sm font-bold text-gray-800 flex items-center gap-2"><FileText size={14} className="text-amber-500" /> {payment.invoiceNumber}</p>
            </div>
            <div className="space-y-1">
              <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider block">Payment Date</span>
              <p className="text-sm font-bold text-gray-800 flex items-center gap-2"><Calendar size={14} className="text-primary" /> {payment.paymentDate}</p>
            </div>
            <div className="space-y-1">
              <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider block">Cases Linked</span>
              <p className="text-sm font-bold text-gray-800 flex items-center gap-2"><CheckCircle2 size={14} className="text-emerald-500" /> {payment.caseCount} Cases</p>
            </div>
          </div>

          {payment.attachment && (
            <div className="space-y-2">
              <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider block">Invoice Attachment</span>
              <img src={payment.attachment.url} alt="Invoice" className="w-full h-48 object-cover rounded-2xl border border-gray-100 shadow-sm" />
            </div>
          )}
        </div>
        <div className="p-4 bg-gray-50 border-t border-gray-100 flex justify-end">
          <button onClick={onClose} className="btn-primary w-full sm:w-auto px-8 py-2.5 text-sm rounded-xl">Close</button>
        </div>
      </div>
    </div>
  );
}

export default function LabPayments() {
  const { user } = useAuth();
  const [payments, setPayments] = useState(INITIAL_PAYMENTS);
  const [search, setSearch] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [viewPayment, setViewPayment] = useState(null);

  const filtered = payments.filter(p => 
    p.labName.toLowerCase().includes(search.toLowerCase()) || 
    p.invoiceNumber.toLowerCase().includes(search.toLowerCase())
  );

  const canCreate = ['admin', 'accountant'].includes(user?.role);

  const handleSavePayment = (newPayment) => {
    setPayments(prev => [newPayment, ...prev]);
    setShowAddModal(false);
    // In a real app we would update the LAB_CASES here
    // But since it's mock data we'll just show success
    alert(`Payment recorded! ${newPayment.caseCount} cases updated to Paid.`);
  };

  return (
    <div className="space-y-5 animate-fade-in">
      {showAddModal && <AddPaymentModal onClose={() => setShowAddModal(false)} onSave={handleSavePayment} />}
      {viewPayment && <ViewPaymentModal payment={viewPayment} onClose={() => setViewPayment(null)} />}

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="section-title text-xl md:text-2xl">Lab Payments</h1>
          <p className="section-subtitle text-xs md:text-sm">{filtered.length} total payment records</p>
        </div>
        {canCreate && (
          <button onClick={() => setShowAddModal(true)} className="btn-primary w-full sm:w-auto py-2.5 px-5 text-sm shadow-md shadow-primary/20">
            <Plus size={16} /> New Payment
          </button>
        )}
      </div>

      <div className="card flex items-center gap-3 p-4">
        <Search size={18} className="text-gray-400 shrink-0" />
        <input
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Search by Lab or Invoice #..."
          className="w-full bg-transparent border-none outline-none focus:ring-0 text-sm p-0"
        />
      </div>

      {/* Desktop Table View */}
      <div className="hidden md:block card p-0 overflow-hidden">
        <div className="table-container">
          <table className="table">
            <thead>
              <tr>
                <th className="px-6 text-left">ID #</th>
                <th className="text-left">Laboratory</th>
                <th className="text-left">Invoice #</th>
                <th className="text-left">Date</th>
                <th className="text-left">Amount</th>
                <th className="text-center">Cases</th>
                <th className="text-right px-6">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 && (
                <tr><td colSpan={7} className="text-center text-gray-400 py-16">No payment records found.</td></tr>
              )}
              {filtered.map(p => (
                <tr key={p.id} className="hover:bg-gray-50/50 transition-colors">
                  <td className="px-6 font-mono text-xs text-primary">#{p.id.toString().slice(-6)}</td>
                  <td className="font-bold text-gray-900">{p.labName}</td>
                  <td className="text-gray-500">{p.invoiceNumber}</td>
                  <td className="text-gray-500">{p.paymentDate}</td>
                  <td className="font-bold text-gray-900">{p.totalAmount} SAR</td>
                  <td className="text-center">
                    <span className="bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full text-[10px] font-bold">{p.caseCount}</span>
                  </td>
                  <td className="px-6">
                    <div className="flex items-center justify-end gap-1.5">
                      <button onClick={() => setViewPayment(p)} className="w-8 h-8 rounded-xl flex items-center justify-center text-gray-400 hover:text-primary hover:bg-primary-50 transition-all">
                        <Eye size={14} />
                      </button>
                      {canCreate && (
                        <button className="w-8 h-8 rounded-xl flex items-center justify-center text-gray-400 hover:text-secondary hover:bg-orange-50 transition-all">
                          <Edit2 size={14} />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Mobile Card View */}
      <div className="md:hidden space-y-4">
        {filtered.length === 0 && <div className="card text-center py-10 text-gray-400">No payment records found</div>}
        {filtered.map(p => (
          <div key={p.id} className="card p-4 space-y-4 relative overflow-hidden active:scale-[0.98] transition-transform duration-100">
             <div className="absolute right-0 top-0 w-16 h-16 bg-gradient-to-br from-primary/5 to-transparent rounded-bl-full" />
             
             <div className="flex justify-between items-start relative">
                <div className="space-y-1">
                  <span className="font-mono text-[10px] text-primary bg-primary/5 px-2 py-0.5 rounded-full">#{p.id.toString().slice(-6)}</span>
                  <h3 className="font-bold text-gray-800 text-sm mt-1">{p.labName}</h3>
                  <div className="flex items-center gap-2 text-gray-500">
                    <FileText size={12} className="text-amber-500" />
                    <span className="text-[11px] font-medium">Inv: {p.invoiceNumber}</span>
                  </div>
                </div>
                <div className="text-right space-y-2">
                  <p className="text-sm font-bold text-primary">{p.totalAmount} SAR</p>
                  <div className="flex items-center gap-1.5 justify-end">
                    <Calendar size={12} className="text-gray-400" />
                    <span className="text-[10px] text-gray-500">{p.paymentDate}</span>
                  </div>
                </div>
             </div>

             <div className="pt-3 border-t border-gray-50 flex items-center justify-between">
                <div className="flex items-center gap-2">
                   <div className="px-2 py-0.5 rounded-lg bg-gray-100 text-[10px] font-bold text-gray-600">
                      {p.caseCount} Case(s)
                   </div>
                   <StatusBadge status="Paid" />
                </div>
                <div className="flex gap-2">
                  <button onClick={() => setViewPayment(p)} className="btn-icon w-8 h-8 bg-gray-50 text-gray-400 hover:text-primary transition-colors">
                    <Eye size={14} />
                  </button>
                  {canCreate && (
                    <button className="btn-icon w-8 h-8 bg-gray-50 text-gray-400 hover:text-secondary transition-colors">
                      <Edit2 size={14} />
                    </button>
                  )}
                </div>
             </div>
          </div>
        ))}
      </div>
    </div>
  );
}
