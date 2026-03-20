import React, { useState, useRef, useEffect } from 'react';
import { LAB_CASES, LABS } from '../data/mockData';
import { useAuth } from '../context/AuthContext';
import { Search, Filter, Download, Eye, Edit2, Trash2, CheckCircle, FlaskConical, Plus, Calendar, MapPin, Hash, User, Activity, CreditCard, ChevronRight, Clock, Camera, Upload, X as CloseIcon, CheckCircle2, ArrowUpRight, ArrowDownLeft, Layers } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import { format } from 'date-fns';
import ConfirmModal from '../components/ConfirmModal';
import { exportToCSV } from '../utils/exportUtils';
import FileUpload from '../components/FileUpload';

function StatusBadge({ status }) {
  const map = {
    'Pending': 'bg-amber-50 text-amber-600 border-amber-100',
    'Picked Up': 'bg-blue-50 text-blue-600 border-blue-100',
    'In Lab': 'bg-indigo-50 text-indigo-600 border-indigo-100',
    'Delivered': 'bg-emerald-50 text-emerald-600 border-emerald-100',
    'Completed': 'bg-teal-50 text-teal-600 border-teal-100',
  };
  return (
    <span className={`px-2.5 py-0.5 rounded-full text-[10px] md:text-xs font-semibold border ${map[status] || 'bg-gray-50 text-gray-600 border-gray-100'}`}>
      {status}
    </span>
  );
}

function PayBadge({ status }) {
  return (
    <span className={`px-2.5 py-0.5 rounded-full text-[10px] md:text-xs font-semibold border ${status === 'Paid' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' : 'bg-rose-50 text-rose-600 border-rose-100'}`}>
      {status}
    </span>
  );
}

function LabCaseModal({ caseItem, onClose, onSave }) {
  const isEdit = !!caseItem;
  const [form, setForm] = useState(caseItem || {
    patientName: '',
    patientNumber: '',
    teethNumber: '',
    prosthesis: '',
    lab: LABS[0].name,
    status: 'Pending',
    paymentStatus: 'Unpaid',
    createdAt: format(new Date(), 'yyyy-MM-dd'),
    branch: 'Tubli Branch',
    totalCost: '',
    images: []
  });
  const [images, setImages] = useState(form.images || []);
  const [logs, setLogs] = useState(caseItem?.logs || [
    { type: 'Pickup', status: 'SENT TO LAB', date: 'Mar 19, 2026, 9:48 AM', id: 1 },
    { type: 'Delivery', status: 'RECEIVED FROM LAB', date: 'Mar 19, 2026, 9:49 AM', id: 2 }
  ]);
  const [payments, setPayments] = useState(caseItem?.payments || [
    { date: '3/18/2026', amount: '20.00', method: 'Bank Transfer', status: 'Paid', recordedBy: 'Admin User' }
  ]);
  const [newLog, setNewLog] = useState({
    type: 'Pickup',
    date: format(new Date(), "yyyy-MM-dd'T'HH:mm"),
    notes: ''
  });

  const handleAddLog = () => {
    if (!newLog.date) return;
    const logEntry = {
      id: Date.now(),
      type: newLog.type,
      status: newLog.type === 'Pickup' ? 'SENT TO LAB' : 'RECEIVED FROM LAB',
      date: format(new Date(newLog.date), 'MMM d, yyyy, h:mm a'),
      notes: newLog.notes
    };
    setLogs(prev => [...prev, logEntry]);
    setNewLog({
      type: 'Pickup',
      date: format(new Date(), "yyyy-MM-dd'T'HH:mm"),
      notes: ''
    });
  };

  const handleDeleteLog = (id) => {
    setLogs(prev => prev.filter(l => l.id !== id));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({ ...form, images, logs, payments });
  };

  const PROSTHESIS_TYPES = ["Crown", "Bridge", "Denture", "Implant", "Veneer", "Inlay/Onlay", "Other"];

  return (
    <div className="modal-overlay z-[100]" onClick={onClose}>
      <div className="modal-content max-w-2xl bg-white flex flex-col max-h-[95vh] overflow-hidden rounded-[2rem] shadow-2xl" onClick={e => e.stopPropagation()}>
        {/* Modal Header */}
        <div className="px-8 py-6 border-b border-gray-100 flex items-center justify-between font-sans shrink-0">
          <h2 className="font-bold text-gray-900 text-2xl">{isEdit ? 'Edit Lab Case' : 'Create New Lab Case'}</h2>
          <button onClick={onClose} className="p-2 text-gray-400 hover:text-gray-600 rounded-xl transition-all hover:bg-gray-50"><CloseIcon size={24} /></button>
        </div>

        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-8 font-sans scrollbar-hide space-y-10">
          {/* Main Form Section */}
          <div className="space-y-8 text-left">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6">
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-700 block pl-1">Patient Number *</label>
                <input
                  required
                  value={form.patientNumber}
                  onChange={e => setForm({ ...form, patientNumber: e.target.value })}
                  placeholder="e.g. PT-001"
                  className="input w-full h-12 rounded-2xl border-gray-200 focus:ring-orange-500/20 focus:border-orange-500 text-sm font-medium"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-700 block pl-1">Patient Name *</label>
                <input
                  required
                  value={form.patientName}
                  onChange={e => setForm({ ...form, patientName: e.target.value })}
                  placeholder="Enter name"
                  className="input w-full h-12 rounded-2xl border-gray-200 focus:ring-orange-500/20 focus:border-orange-500 text-sm font-medium"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-700 block pl-1">Creation Date *</label>
                <div className="relative">
                  <input
                    type="date"
                    required
                    value={form.createdAt}
                    onChange={e => setForm({ ...form, createdAt: e.target.value })}
                    className="input w-full h-12 rounded-2xl border-gray-200 focus:ring-orange-500/20 focus:border-orange-500 text-sm font-medium pr-10"
                  />
                  <Calendar className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-700 block pl-1">Teeth Number</label>
                <input
                  value={form.teethNumber}
                  onChange={e => setForm({ ...form, teethNumber: e.target.value })}
                  placeholder="e.g. 11, 21"
                  className="input w-full h-12 rounded-2xl border-gray-200 focus:ring-orange-500/20 focus:border-orange-500 text-sm font-medium"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-700 block pl-1">Branch *</label>
                <div className="relative">
                  <select 
                    value={form.branch} 
                    onChange={e => setForm({ ...form, branch: e.target.value })}
                    className="input h-12 w-full appearance-none bg-no-repeat rounded-2xl border-gray-200 focus:ring-orange-500/20 focus:border-orange-500 text-sm font-medium pr-10"
                  >
                    <option value="Tubli Branch">Tubli Branch</option>
                    <option value="Manama Branch">Manama Branch</option>
                  </select>
                  <ChevronRight className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 rotate-90" size={18} />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-700 block pl-1">Prosthesis Type *</label>
                <div className="relative">
                  <select 
                    value={form.prosthesis} 
                    onChange={e => setForm({ ...form, prosthesis: e.target.value })}
                    className="input h-12 w-full appearance-none bg-no-repeat rounded-2xl border-gray-200 focus:ring-orange-500/20 focus:border-orange-500 text-sm font-medium pr-10"
                  >
                    <option value="">Select type</option>
                    {PROSTHESIS_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
                  </select>
                  <ChevronRight className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 rotate-90" size={18} />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-700 block pl-1">Case Status *</label>
                <div className="relative">
                  <select 
                    value={form.status} 
                    onChange={e => setForm({ ...form, status: e.target.value })}
                    className="input h-12 w-full appearance-none bg-no-repeat rounded-2xl border-gray-200 focus:ring-orange-500/20 focus:border-orange-500 text-sm font-medium pr-10"
                  >
                    {['Pending', 'Picked Up', 'In Lab', 'Delivered', 'Completed'].map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                  <ChevronRight className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 rotate-90" size={18} />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-700 block pl-1">Total Cost (BHD)</label>
                <input
                  type="number"
                  step="0.001"
                  value={form.totalCost}
                  onChange={e => setForm({ ...form, totalCost: e.target.value })}
                  placeholder="0.000"
                  className="input w-full h-12 rounded-2xl border-gray-200 focus:ring-orange-500/20 focus:border-orange-500 text-sm font-medium"
                />
              </div>
            </div>

            {/* Upload Section */}
            <div className="space-y-4">
              <label className="text-xs font-bold text-gray-700 flex items-center gap-2 pl-1">
                <span className="text-orange-500">📎</span> Case Documents & Images
              </label>
              <div className="border-2 border-dashed border-gray-200 rounded-[2rem] p-10 flex flex-col items-center justify-center text-center space-y-4 relative bg-gray-50/40 hover:bg-gray-50/60 transition-colors group">
                <div className="w-14 h-14 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center shadow-inner group-hover:scale-110 transition-transform">
                  <Upload size={24} />
                </div>
                <div>
                  <p className="text-sm font-bold text-gray-800 tracking-tight">Click to upload or drag and drop</p>
                  <p className="text-[11px] text-gray-400 mt-1 font-medium italic">image/*, application/pdf, .doc, .docx (Max 10MB per file)</p>
                  <p className="text-[11px] text-blue-600 font-bold mt-2 uppercase tracking-widest">{images.length} / 10 files uploaded</p>
                </div>
                <input 
                  type="file" 
                  multiple 
                  className="hidden" 
                  id="modal-file-upload" 
                  onChange={(e) => {
                    const files = Array.from(e.target.files);
                    setImages(prev => [...prev, ...files.map(f => URL.createObjectURL(f))]);
                  }}
                />
                <label htmlFor="modal-file-upload" className="absolute inset-0 cursor-pointer" />
              </div>
            </div>

            <div className="flex justify-end pt-2">
              <button type="submit" className="px-10 py-4 rounded-2xl font-bold bg-orange-500 hover:bg-orange-600 text-white transition-all shadow-xl shadow-orange-200 hover:shadow-orange-300 active:scale-95 flex items-center gap-2">
                Save Case
              </button>
            </div>
          </div>

          {isEdit && (
            <div className="space-y-10 border-t border-gray-100 pt-10 mt-6 text-left">
              {/* Case Logs & History */}
              <div className="space-y-8">
                 <div className="flex items-center gap-3">
                   <div className="w-10 h-10 rounded-full bg-indigo-50 text-indigo-600 flex items-center justify-center shadow-sm">
                     <Clock size={20} />
                   </div>
                   <h3 className="font-bold text-gray-900 text-xl tracking-tight">Case Logs & History</h3>
                 </div>

                 <div className="bg-gray-50/80 p-5 rounded-3xl border border-gray-100/50">
                   <p className="text-xs font-medium text-gray-500">Case created on <span className="text-gray-900 font-bold">3/18/2026, 1:26:16 AM</span> by <span className="text-orange-500 font-bold hover:underline cursor-pointer">Admin User</span></p>
                 </div>

                 <div className="space-y-4">
                    {logs.map(log => (
                      <div key={log.id} className="flex items-center justify-between p-5 rounded-[2rem] border border-gray-100 bg-white shadow-sm hover:shadow-md transition-all group">
                        <div className="flex items-center gap-5">
                           <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shadow-sm ${log.type === 'Pickup' ? 'bg-indigo-50 text-indigo-600' : 'bg-orange-50 text-orange-600'}`}>
                             {log.type === 'Pickup' ? <ArrowUpRight size={22} /> : <ArrowDownLeft size={22} />}
                           </div>
                           <div className="space-y-1">
                              <div className="flex items-center gap-3">
                                <p className="font-bold text-gray-900 text-base">{log.type}</p>
                                <span className="bg-gray-100 px-3 py-1 rounded-xl text-[10px] font-bold text-gray-500 uppercase tracking-wider border border-gray-200/50">{log.status}</span>
                              </div>
                              <p className="text-xs text-gray-400 font-medium">{log.date}</p>
                           </div>
                        </div>
                        <button 
                          type="button" 
                          onClick={() => handleDeleteLog(log.id)}
                          className="p-2.5 text-rose-400 hover:text-rose-600 hover:bg-rose-50 rounded-2xl transition-all opacity-0 group-hover:opacity-100 shadow-sm border border-transparent hover:border-rose-100"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    ))}
                 </div>

                 {/* Add Log Form */}
                 <div className="bg-gray-50/50 p-8 rounded-[2.5rem] border border-gray-100 space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                       <div className="space-y-2">
                          <label className="text-[11px] font-bold text-gray-400 uppercase tracking-widest pl-1">Type</label>
                          <div className="relative">
                            <select 
                              value={newLog.type}
                              onChange={e => setNewLog({ ...newLog, type: e.target.value })}
                              className="input h-12 py-0 text-sm w-full rounded-2xl appearance-none pr-10"
                            >
                              <option value="Pickup">Pickup</option>
                              <option value="Delivery">Delivery</option>
                            </select>
                            <ChevronRight className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 rotate-90" size={16} />
                          </div>
                       </div>
                       <div className="space-y-2">
                          <label className="text-[11px] font-bold text-gray-400 uppercase tracking-widest pl-1">Date & Time</label>
                          <input 
                            type="datetime-local" 
                            className="input h-12 py-0 text-sm w-full rounded-2xl" 
                            value={newLog.date}
                            onChange={e => setNewLog({ ...newLog, date: e.target.value })}
                          />
                       </div>
                       <div className="space-y-2">
                          <label className="text-[11px] font-bold text-gray-400 uppercase tracking-widest pl-1">Notes</label>
                          <input 
                            placeholder="Optional notes..." 
                            className="input h-12 text-sm w-full rounded-2xl" 
                            value={newLog.notes}
                            onChange={e => setNewLog({ ...newLog, notes: e.target.value })}
                          />
                       </div>
                    </div>
                    <button 
                      type="button" 
                      onClick={handleAddLog}
                      className="w-full py-4 rounded-2xl bg-orange-500 hover:bg-orange-600 text-white font-bold shadow-xl shadow-orange-200 transition-all active:scale-[0.98]"
                    >
                      Add Log Entry
                    </button>
                  </div>
              </div>

              {/* Payment History Section */}
              <div className="space-y-8">
                 <div className="flex items-center justify-between">
                   <div className="flex items-center gap-3">
                     <div className="w-10 h-10 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center shadow-sm">
                       <CreditCard size={20} />
                     </div>
                     <h3 className="font-bold text-gray-900 text-xl tracking-tight">Payment History</h3>
                   </div>
                 </div>

                 <div className="overflow-hidden border border-gray-100 rounded-[2rem] bg-white shadow-lg shadow-gray-50 overflow-x-auto">
                    <table className="w-full text-left">
                       <thead>
                          <tr className="bg-gray-50/60">
                             {['Date', 'Amount', 'Method', 'Status', 'Recorded By', 'Actions'].map(h => <th key={h} className="px-6 py-5 text-[11px] font-bold text-gray-400 uppercase tracking-widest">{h}</th>)}
                          </tr>
                     </thead>
                     <tbody className="divide-y divide-gray-50">
                       {payments.map((p, i) => (
                         <tr key={i} className="hover:bg-gray-50/40 transition-colors group">
                           <td className="px-6 py-6 text-xs font-semibold text-gray-600 flex items-center gap-2">
                             <Calendar size={14} className="text-gray-300" />
                             {p.date}
                           </td>
                           <td className="px-6 py-6">
                             <div className="space-y-1">
                               <p className="font-bold text-gray-900 tracking-tight">BHD {p.amount}</p>
                               <p className="text-[10px] text-gray-400 font-medium">Remaining: BHD 0.00</p>
                             </div>
                           </td>
                           <td className="px-6 py-6">
                             <span className="px-3 py-1.5 rounded-xl bg-gray-50 text-[10px] font-bold text-gray-600 border border-gray-100">
                               {p.method}
                             </span>
                           </td>
                           <td className="px-6 py-6">
                             <span className={`px-4 py-1.5 rounded-full text-[10px] font-bold tracking-wider ${p.status === 'Paid' ? 'bg-[#1C3756] text-white' : 'bg-rose-50 text-rose-600 border border-rose-100'}`}>
                               {p.status}
                             </span>
                           </td>
                           <td className="px-6 py-6">
                             <div className="flex items-center gap-2">
                               <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-[10px] font-bold text-gray-500 border border-white shadow-sm">
                                 {p.recordedBy.charAt(0)}
                               </div>
                               <div>
                                 <p className="text-[11px] font-bold text-gray-700">{p.recordedBy}</p>
                                 <p className="text-[10px] text-gray-400 mt-0.5 italic">Batch payment.</p>
                               </div>
                             </div>
                           </td>
                           <td className="px-6 py-6">
                             <div className="flex items-center gap-3 opacity-0 group-hover:opacity-100 transition-opacity">
                               <button type="button" title="Edit Payment" className="p-2 text-indigo-500 bg-indigo-50/50 hover:bg-indigo-50 rounded-xl transition-all border border-transparent hover:border-indigo-100"><Edit2 size={14} /></button>
                               <button type="button" title="Delete Payment" className="p-2 text-rose-500 bg-rose-50/50 hover:bg-rose-50 rounded-xl transition-all border border-transparent hover:border-rose-100"><Trash2 size={14} /></button>
                             </div>
                           </td>
                         </tr>
                       ))}
                     </tbody>
                    </table>
                 </div>
              </div>
            </div>
          )}
        </form>
      </div>
    </div>
  );
}

function ViewModal({ caseItem, onClose, userRole, onUpdateStatus }) {
  if (!caseItem) return null;
  return (
    <div className="modal-overlay z-[100]" onClick={onClose}>
      <div className="modal-content max-w-lg bg-white overflow-hidden" onClick={e => e.stopPropagation()}>
        <div className="bg-primary px-6 py-5 flex items-center justify-between text-white font-sans">
          <div className="flex items-center gap-3">
            <Eye size={20} />
            <h2 className="font-bold text-lg">Case Overview</h2>
          </div>
          <button onClick={onClose} className="p-1 hover:bg-white/10 rounded-lg">✕</button>
        </div>
        <div className="max-h-[75vh] overflow-y-auto scrollbar-hide p-6 space-y-4 font-sans text-left">
          <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-2xl border border-gray-100">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-lg">
              {(caseItem.patientName || 'P').charAt(0)}
            </div>
            <div>
              <h3 className="font-bold text-gray-800">{caseItem.patientName}</h3>
              <p className="text-xs font-mono text-primary uppercase">{caseItem.patientNumber}</p>
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            {[
              { label: 'Teeth No.', value: caseItem.teethNumber, icon: Activity },
              { label: 'Total Cost', value: caseItem.totalCost ? `BHD ${caseItem.totalCost}` : '—', icon: CreditCard },
              { label: 'Laboratory', value: caseItem.lab, icon: FlaskConical },
              { label: 'Prosthesis', value: caseItem.prosthesis, icon: FlaskConical },
              { label: 'Created', value: caseItem.createdAt, icon: Calendar },
              { label: 'Pickup', value: caseItem.pickupDate || '—', icon: Clock },
              { label: 'Delivery', value: caseItem.deliveryDate || '—', icon: Clock },
            ].map(item => (
              <div key={item.label} className="space-y-1">
                <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">{item.label}</span>
                <p className="text-sm font-medium text-gray-700 flex items-center gap-1.5">
                   {item.value}
                </p>
              </div>
            ))}
          </div>

          <div className="pt-2 text-left">
            <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider block mb-1">Payment Status</span>
            <PayBadge status={caseItem.paymentStatus} />
          </div>

          <div className="space-y-3 pt-4 border-t border-gray-50 text-left">
            <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider block">Workflow Status</span>
            <div className="flex flex-wrap gap-2">
              {['Pending', 'Picked Up', 'In Lab', 'Delivered', 'Completed'].map(s => {
                const isAllowed = ['admin', 'manager'].includes(userRole) || 
                                 (userRole === 'secretary' && ['Pending', 'Picked Up'].includes(s)) ||
                                 (userRole === 'assistant' && ['Picked Up', 'In Lab', 'Delivered'].includes(s)) ||
                                 (userRole === 'dentist' && s === 'Completed');
                const isCurrent = caseItem.status === s;
                return (
                  <button
                    key={s}
                    disabled={!isAllowed || isCurrent}
                    onClick={() => onUpdateStatus(caseItem.id, s)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all border ${isCurrent ? 'bg-primary border-primary text-white shadow-md' : isAllowed ? 'bg-white border-gray-200 text-gray-600 hover:border-primary hover:text-primary cursor-pointer' : 'bg-gray-50 border-gray-100 text-gray-400 cursor-not-allowed opacity-50'}`}
                  >
                    {s}
                  </button>
                )
              })}
            </div>
          </div>

          {caseItem.timeline && caseItem.timeline.length > 0 && (
            <div className="space-y-3 pt-4 border-t border-gray-50 mt-4 text-left">
              <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider block">Case Timeline</span>
              <div className="space-y-3 pl-2">
                {caseItem.timeline.map((event, i) => (
                  <div key={i} className="relative pl-4 border-l-2 border-gray-100">
                    <div className="absolute -left-[5px] top-1.5 w-2 h-2 rounded-full bg-primary ring-4 ring-white" />
                    <p className="text-sm font-bold text-gray-700 leading-tight">{event.status}</p>
                    <p className="text-[10px] text-gray-400 font-mono mt-0.5">{event.date}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {caseItem.paymentStatus === 'Paid' && (
            <div className="p-4 bg-emerald-50/50 rounded-2xl border border-emerald-100 space-y-3 text-left">
              <div className="flex items-center gap-2 border-l-2 border-emerald-500 pl-2">
                <h4 className="text-[11px] font-bold text-emerald-800 uppercase tracking-wider">Payment Information</h4>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <p className="text-[9px] text-emerald-600 font-bold uppercase">Payment ID</p>
                  <p className="text-xs font-mono font-bold text-gray-700">#PAY-99283</p>
                </div>
                <div>
                  <p className="text-[9px] text-emerald-600 font-bold uppercase">Invoice No.</p>
                  <p className="text-xs font-bold text-gray-700">INV-22485</p>
                </div>
                <div>
                  <p className="text-[9px] text-emerald-600 font-bold uppercase">Payment Date</p>
                  <p className="text-xs font-bold text-gray-700">2026-03-10</p>
                </div>
              </div>
            </div>
          )}

          {caseItem.images && caseItem.images.length > 0 && (
            <div className="space-y-2 pt-2 text-left">
              <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider block">Attachments</span>
              <div className="flex gap-2 flex-wrap">
                {caseItem.images.map((img, i) => (
                  <img key={i} src={img} alt="" className="w-16 h-16 rounded-xl object-cover border border-gray-100 shadow-sm" />
                ))}
              </div>
            </div>
          )}
        </div>
        <div className="p-4 bg-gray-50 border-t border-gray-100 flex justify-end font-sans">
          <button onClick={onClose} className="btn-primary px-8 py-2 text-sm rounded-xl">Got it</button>
        </div>
      </div>
    </div>
  );
}

function BatchPaymentModal({ selectedItems, onClose, onSave }) {
  const [form, setForm] = useState({
    amount: '0.00',
    method: 'Cash',
    notes: '',
    files: []
  });

  const totalPaid = selectedItems.reduce((acc, item) => acc + (item.paymentStatus === 'Paid' ? parseFloat(item.totalCost || 20) : 0), 0);
  const totalDue = selectedItems.reduce((acc, item) => acc + (item.paymentStatus === 'Unpaid' ? parseFloat(item.totalCost || 20) : 0), 0);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(form);
  };

  return (
    <div className="modal-overlay z-[100]" onClick={onClose}>
      <div className="modal-content max-w-xl bg-white overflow-hidden rounded-[2rem] shadow-2xl flex flex-col max-h-[95vh]" onClick={e => e.stopPropagation()}>
        <div className="px-8 py-6 border-b border-gray-100 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-4">
             <div className="w-12 h-12 rounded-2xl bg-orange-50 text-orange-500 flex items-center justify-center shadow-sm">
                <Layers size={24} />
             </div>
             <div>
                <h2 className="font-bold text-gray-900 text-2xl tracking-tight">Batch Payment</h2>
                <p className="text-xs text-gray-400 font-medium mt-0.5 tracking-wide uppercase">Processing payment for {selectedItems.length} selected items</p>
             </div>
          </div>
          <button onClick={onClose} className="p-2 text-gray-400 hover:text-gray-600 rounded-xl hover:bg-gray-50 transition-all"><CloseIcon size={24} /></button>
        </div>

        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-8 font-sans scrollbar-hide space-y-8 text-left">
           <div className="grid grid-cols-2 gap-4 bg-gray-50/50 p-6 rounded-[2rem] border border-gray-100/50">
              <div className="space-y-1">
                 <p className="text-[11px] font-bold text-gray-400 uppercase tracking-widest pl-1">Total Previously Paid</p>
                 <p className="text-2xl font-bold text-emerald-500 tracking-tight">BHD {totalPaid.toFixed(2)}</p>
              </div>
              <div className="space-y-1 border-l border-gray-100 pl-6">
                 <p className="text-[11px] font-bold text-gray-400 uppercase tracking-widest pl-1">Total Due for Selected</p>
                 <p className="text-2xl font-bold text-rose-500 tracking-tight">BHD {totalDue.toFixed(2)}</p>
              </div>
           </div>

           <div className="space-y-6">
              <div className="space-y-2">
                 <label className="text-xs font-bold text-gray-800 block pl-1">Total Payment Amount (BHD) *</label>
                 <div className="relative">
                    <input 
                      required
                      type="number"
                      step="0.001"
                      value={form.amount}
                      onChange={e => setForm({ ...form, amount: e.target.value })}
                      className="input h-14 w-full rounded-2xl border-gray-200 focus:ring-orange-500/20 focus:border-orange-500 font-bold text-gray-700"
                    />
                    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                       <CreditCard size={18} />
                    </div>
                 </div>
              </div>

              <div className="space-y-2">
                 <label className="text-xs font-bold text-gray-800 block pl-1">Payment Method *</label>
                 <div className="relative">
                    <select 
                      value={form.method}
                      onChange={e => setForm({ ...form, method: e.target.value })}
                      className="input h-14 w-full appearance-none rounded-2xl border-gray-200 focus:ring-orange-500/20 focus:border-orange-500 font-medium text-gray-700 pr-10"
                    >
                       <option value="Cash">Cash</option>
                       <option value="Card">Card</option>
                       <option value="Bank Transfer">Bank Transfer</option>
                    </select>
                    <ChevronRight className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 rotate-90" size={18} />
                 </div>
              </div>

              <div className="space-y-2">
                 <label className="text-xs font-bold text-gray-800 block pl-1">Notes (Optional)</label>
                 <textarea 
                   rows="3"
                   placeholder="Add any reference numbers or details..."
                   className="input py-4 w-full rounded-2xl border-gray-200 focus:ring-orange-500/20 focus:border-orange-500 text-sm"
                   value={form.notes}
                   onChange={e => setForm({ ...form, notes: e.target.value })}
                 />
              </div>

              <div className="space-y-4">
                 <label className="text-xs font-bold text-gray-800 block pl-1 flex items-center gap-2">
                    <span className="text-orange-500">📄</span> Batch Payment Documents & Receipts
                 </label>
                 <div className="border-2 border-dashed border-gray-100 rounded-[2rem] p-8 flex flex-col items-center justify-center text-center space-y-3 bg-gray-50/30 hover:bg-gray-50/60 transition-colors relative group">
                    <div className="w-12 h-12 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center shadow-inner group-hover:scale-110 transition-transform">
                       <Upload size={22} />
                    </div>
                    <div>
                       <p className="text-sm font-bold text-gray-800">Click to upload or drag and drop</p>
                       <p className="text-[10px] text-gray-400 mt-0.5 font-medium italic">PDF, JPG, PNG, DOCX, TXT (Max 10MB)</p>
                    </div>
                    <input type="file" className="absolute inset-0 opacity-0 cursor-pointer" multiple />
                 </div>
                 <p className="text-[10px] text-gray-400 italic text-center">These files will be attached to all payment records created in this batch.</p>
              </div>
           </div>

           <div className="flex justify-end pt-4">
              <button type="submit" className="w-full py-5 rounded-[2rem] bg-orange-500 hover:bg-orange-600 text-white font-bold shadow-xl shadow-orange-200 transition-all active:scale-95 flex items-center justify-center gap-2 text-lg">
                 Process Batch Payment
              </button>
           </div>
        </form>
      </div>
    </div>
  );
}

export default function LabCases() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [viewItem, setViewItem] = useState(null);
  const [modal, setModal] = useState(null); // 'add' or 'edit'
  const [showBatchModal, setShowBatchModal] = useState(false);
  const [selectedIDs, setSelectedIDs] = useState([]);
  const [editItem, setEditItem] = useState(null);
  const [cases, setCases] = useState(LAB_CASES);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [payFilter, setPayFilter] = useState('All');
  const [confirmDelete, setConfirmDelete] = useState(null); // id of case to delete
  const [importing, setImporting] = useState(false);
  const [showImportSuccess, setShowImportSuccess] = useState(false);
  const fileInputRef = useRef(null);
  const location = useLocation();

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    if (params.get('action') === 'add') {
      setModal('add');
      navigate('/lab-cases', { replace: true });
    }
  }, [location, navigate]);

  const statuses = ['All', 'Pending', 'Picked Up', 'In Lab', 'Delivered', 'Completed'];
  const payStatuses = ['All', 'Paid', 'Unpaid'];

  const filtered = cases.filter(c => {
    const matchSearch = !search || (c.patientName || '').toLowerCase().includes(search.toLowerCase()) || (c.patientNumber || '').toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === 'All' || c.status === statusFilter;
    const matchPay = payFilter === 'All' || c.paymentStatus === payFilter;
    return matchSearch && matchStatus && matchPay;
  });

  const canEdit = ['admin', 'manager', 'secretary'].includes(user?.role);
  const canMarkPaid = ['admin', 'manager', 'accountant'].includes(user?.role);

  const handleUpdateStatus = (id, newStatus) => {
    setCases(prev => prev.map(c => {
      if (c.id === id) {
        const today = format(new Date(), 'yyyy-MM-dd');
        const newTimeline = [...(c.timeline || []), { status: newStatus, date: today }];
        const updated = { ...c, status: newStatus, timeline: newTimeline };
        if (viewItem?.id === id) setViewItem(updated);
        return updated;
      }
      return c;
    }));
  };

  const handleSave = (form) => {
    if (editItem) {
      setCases(prev => prev.map(c => c.id === editItem.id ? { ...form, id: editItem.id } : c));
    } else {
      setCases(prev => [{ ...form, id: Date.now(), createdAt: format(new Date(), 'yyyy-MM-dd') }, ...prev]);
    }
    setModal(null);
    setEditItem(null);
  };

  const markPaid = (id) => {
    setCases(prev => prev.map(c => c.id === id ? { ...c, paymentStatus: 'Paid' } : c));
  };

  const deleteCase = () => {
    if (confirmDelete) {
      setCases(prev => prev.filter(c => c.id !== confirmDelete));
      setConfirmDelete(null);
      setSelectedIDs(prev => prev.filter(id => id !== confirmDelete));
    }
  };

  const toggleSelect = (id) => {
    setSelectedIDs(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]);
  };

  const toggleSelectAll = () => {
    const allFilteredIDs = filtered.map(c => c.id);
    if (selectedIDs.length === allFilteredIDs.length) {
      setSelectedIDs([]);
    } else {
      setSelectedIDs(allFilteredIDs);
    }
  };

  const handleBatchSave = (paymentData) => {
    setCases(prev => prev.map(c => {
      if (selectedIDs.includes(c.id)) {
        return {
          ...c,
          paymentStatus: 'Paid',
          payments: [
            ...(c.payments || []),
            { 
              date: format(new Date(), 'M/d/yyyy'), 
              amount: paymentData.amount, 
              method: paymentData.method, 
              status: 'Paid', 
              recordedBy: user?.name || 'Admin User' 
            }
          ]
        };
      }
      return c;
    }));
    setShowBatchModal(false);
    setSelectedIDs([]);
  };

  const handleImportClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setImporting(true);
      setTimeout(() => {
        setImporting(false);
        setShowImportSuccess(true);
        e.target.value = '';
      }, 1500);
    }
  };

  const handleExport = () => {
    exportToCSV(cases, 'Lab_Cases_Report');
  };

  return (
    <div className="space-y-6 animate-fade-in text-left font-sans">
      {viewItem && <ViewModal caseItem={viewItem} onClose={() => setViewItem(null)} userRole={user?.role} onUpdateStatus={handleUpdateStatus} />}
      {modal && <LabCaseModal caseItem={editItem} onClose={() => { setModal(null); setEditItem(null); }} onSave={handleSave} />}
      {showBatchModal && <BatchPaymentModal selectedItems={cases.filter(c => selectedIDs.includes(c.id))} onClose={() => setShowBatchModal(false)} onSave={handleBatchSave} />}
      
      <ConfirmModal 
        isOpen={!!confirmDelete}
        title="Delete Lab Case?"
        message="Are you sure you want to remove this medical case? This action cannot be undone."
        onConfirm={deleteCase}
        onCancel={() => setConfirmDelete(null)}
        confirmText="Yes, Delete"
      />

      <ConfirmModal 
        isOpen={showImportSuccess}
        title="Import Successful"
        message="Laboratory cases have been successfully imported and registered in the clinical workflow."
        onConfirm={() => setShowImportSuccess(false)}
        confirmText="Perfect"
        showCancel={false}
      />

      {importing && (
        <div className="fixed inset-0 z-[200] bg-white/60 backdrop-blur-sm flex items-center justify-center text-center">
          <div className="flex flex-col items-center gap-4">
            <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
            <p className="text-sm font-bold text-primary animate-pulse uppercase tracking-widest">Importing Medical Cases...</p>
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

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="section-title text-2xl font-bold text-gray-900 font-heading">Lab Cases</h1>
          <p className="text-gray-500 text-sm mt-0.5">Track dental prosthesis cases and deliveries</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
           <select className="btn-ghost border border-gray-200 text-xs font-semibold py-2 px-4 rounded-xl bg-white focus:ring-2 focus:ring-primary/20 appearance-none bg-[url('data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2224%22%20height%3D%2224%22%20viewBox%3D%220%200%2024%2024%20fill%3D%22none%22%20stroke%3D%22%236b7280%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpolyline%20points%3D%226%209%2012%2015%2018%209%22%3E%3C%2Fpolyline%3E%3C%2Fsvg%3E')] bg-[length:1em_1em] bg-[right_0.75rem_center] bg-no-repeat pr-10 min-w-[140px]">
              <option>All Branches</option>
           </select>
           <button onClick={handleExport} className="btn-ghost border border-gray-200 text-xs font-semibold py-2 px-4 rounded-xl flex items-center gap-2 bg-white">
              <Download size={14} className="text-gray-600" /> Export Excel
           </button>
           <button onClick={handleExport} className="btn-ghost border border-gray-200 text-xs font-semibold py-2 px-4 rounded-xl flex items-center gap-2 bg-white">
              <Download size={14} className="text-gray-600" /> Export PDF
           </button>
        </div>
      </div>

      {/* Filters & Actions Card */}
      <div className="card border-t-4 border-t-orange-500 shadow-lg p-6">
        <h3 className="text-sm font-bold text-gray-800 mb-5 pl-1">Filters & Actions</h3>
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="flex-1 relative text-left">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input 
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search by patient name or number..." 
              className="input pl-12 h-12 rounded-2xl border-gray-200 focus:ring-orange-500/20 focus:border-orange-500 w-full" 
            />
          </div>
          <div className="grid grid-cols-2 lg:flex gap-4">
            <select 
              value={statusFilter} 
              onChange={e => setStatusFilter(e.target.value)}
              className="input h-12 w-full lg:min-w-[160px] appearance-none bg-[url('data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2224%22%20height%3D%2224%22%20viewBox%3D%220%200%2024%2024%20fill%3D%22none%22%20stroke%3D%22%236b7280%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpolyline%20points%3D%226%209%2012%2015%2018%209%22%3E%3C%2Fpolyline%3E%3C%2Fsvg%3E')] bg-[length:1em_1em] bg-[right_0.75rem_center] bg-no-repeat pr-10"
            >
              <option value="All">All Status</option>
              {statuses.filter(s => s !== 'All').map(s => <option key={s} value={s}>{s}</option>)}
            </select>
            <select 
              value={payFilter} 
              onChange={e => setPayFilter(e.target.value)}
              className="input h-12 w-full lg:min-w-[160px] appearance-none bg-[url('data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2224%22%20height%3D%2224%22%20viewBox%3D%220%200%2024%2024%20fill%3D%22none%22%20stroke%3D%22%236b7280%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpolyline%20points%3D%226%209%2012%2015%2018%209%22%3E%3C%2Fpolyline%3E%3C%2Fsvg%3E')] bg-[length:1em_1em] bg-[right_0.75rem_center] bg-no-repeat pr-10"
            >
              <option value="All">All Payment</option>
              {payStatuses.filter(s => s !== 'All').map(s => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>
          {selectedIDs.length > 0 && (
            <button 
              onClick={() => setShowBatchModal(true)}
              className="px-8 h-12 rounded-2xl bg-[#1C3756] hover:bg-[#152a42] text-white font-bold transition-all shadow-lg flex items-center justify-center gap-2 animate-in slide-in-from-right-4"
            >
              <Layers size={18} />
              Batch Pay ({selectedIDs.length})
            </button>
          )}
          <button 
            onClick={() => setModal('add')} 
            className="btn-primary h-12 px-8 rounded-2xl bg-orange-500 hover:bg-orange-600 font-bold whitespace-nowrap shadow-lg shadow-orange-200 flex items-center justify-center gap-2"
          >
            <Plus size={20} /> New Case
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'TOTAL CASES', value: cases.length, color: 'slate' },
          { label: 'PENDING', value: cases.filter(c => c.status === 'Pending').length, color: 'orange' },
          { label: 'COMPLETE', value: cases.filter(c => c.status === 'Completed').length, color: 'emerald' },
          { label: 'UNPAID CASES', value: cases.filter(c => c.paymentStatus === 'Unpaid').length, color: 'rose' }
        ].map(stat => (
          <div key={stat.label} className={`card border-none shadow-sm ${stat.color === 'slate' ? 'bg-[#F2F4F7]' : stat.color === 'orange' ? 'bg-[#FFF9F2]' : stat.color === 'emerald' ? 'bg-[#F0FDF4]' : 'bg-[#FFF1F2]'} p-6 rounded-3xl text-left`}>
             <p className={`text-[11px] font-bold ${stat.color === 'slate' ? 'text-slate-500' : stat.color === 'orange' ? 'text-orange-500' : stat.color === 'emerald' ? 'text-emerald-500' : 'text-rose-500'} uppercase tracking-widest`}>{stat.label}</p>
             <p className={`text-4xl font-bold ${stat.color === 'slate' ? 'text-slate-900' : stat.color === 'orange' ? 'text-orange-500' : stat.color === 'emerald' ? 'text-emerald-500' : 'text-rose-500'} mt-3`}>{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Table */}
      <div className="card p-0 overflow-hidden border-gray-100 shadow-sm rounded-3xl mt-6">
        <div className="table-container">
          <table className="table w-full">
            <thead>
              <tr className="bg-gray-50/50">
                <th className="w-14 text-center px-4">
                  <input 
                    type="checkbox" 
                    className="w-5 h-5 rounded-full border-gray-300 text-primary focus:ring-primary cursor-pointer transition-all active:scale-90" 
                    checked={filtered.length > 0 && selectedIDs.length === filtered.length}
                    onChange={toggleSelectAll}
                  />
                </th>
                <th className="px-6 py-4 text-[11px] font-bold text-gray-500 uppercase text-left">Patient Name</th>
                <th className="px-6 py-4 text-[11px] font-bold text-gray-500 uppercase text-left">Prosthesis</th>
                <th className="px-6 py-4 text-[11px] font-bold text-gray-500 uppercase text-left">Status</th>
                <th className="px-6 py-4 text-[11px] font-bold text-gray-500 uppercase text-left">Amount Due</th>
                <th className="px-6 py-4 text-[11px] font-bold text-gray-500 uppercase text-left">Payment</th>
                <th className="px-6 py-4 text-[11px] font-bold text-gray-500 uppercase text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50 text-left">
              {filtered.length === 0 && (
                <tr><td colSpan={7} className="text-center text-gray-400 py-20 font-medium">No lab cases matching your criteria found.</td></tr>
              )}
              {filtered.map(c => (
                <tr key={c.id} className={`transition-colors group ${selectedIDs.includes(c.id) ? 'bg-orange-50/30' : 'hover:bg-gray-50/30'}`}>
                  <td className="text-center px-4 py-6">
                    <input 
                      type="checkbox" 
                      className="w-5 h-5 rounded-full border-gray-300 text-primary focus:ring-primary cursor-pointer transition-all active:scale-90" 
                      checked={selectedIDs.includes(c.id)}
                      onChange={() => toggleSelect(c.id)}
                    />
                  </td>
                  <td className="px-6 py-6 cursor-pointer" onClick={() => setViewItem(c)}>
                    <p className="font-bold text-gray-900 text-sm tracking-tight">{c.patientNumber}</p>
                    <p className="text-[11px] text-gray-500 mt-1 font-medium">{c.patientName}</p>
                  </td>
                  <td className="px-6 py-6" onClick={() => setViewItem(c)}>
                    <span className="bg-gray-100 px-3 py-1 rounded-xl text-[10px] font-bold text-gray-600 border border-gray-200/50">{c.prosthesis}</span>
                    <span className="block text-[10px] text-gray-400 mt-2 font-medium">{c.branch}</span>
                  </td>
                  <td className="px-6 py-6">
                     <span className={`px-3 py-1.5 rounded-2xl text-[10px] font-bold border ${c.status === 'Completed' ? 'bg-teal-50 text-teal-600 border-teal-100' : 'bg-orange-50 text-orange-600 border-orange-100'}`}>
                        {c.status}
                     </span>
                  </td>
                  <td className="px-6 py-6">
                    <p className="font-bold text-gray-900 text-sm">BHD 0.00</p>
                    <p className="text-[10px] text-gray-400 mt-1 font-medium">Total: BHD {c.totalCost || '20.00'}</p>
                  </td>
                  <td className="px-6 py-6">
                     <div className="flex flex-col items-start gap-1">
                        <span className={`px-4 py-1 rounded-2xl text-[10px] font-bold ${c.paymentStatus === 'Paid' ? 'bg-[#1C3756] text-white' : 'bg-rose-50 text-rose-600 border border-rose-100'}`}>
                          {c.paymentStatus}
                        </span>
                        <p className="text-[10px] text-gray-400 mt-1 font-mono font-medium">3/18/2026</p>
                     </div>
                  </td>
                  <td className="px-6 py-6 text-right">
                    <div className="flex items-center justify-end gap-3 transition-opacity">
                      <button onClick={() => setViewItem(c)} title="View Detail" className="p-2 text-gray-400 hover:text-primary hover:bg-gray-50 rounded-xl transition-all border border-gray-100 shadow-sm bg-white">
                        <Eye size={15} />
                      </button>
                      <button onClick={() => { setEditItem(c); setModal('edit'); }} title="Edit Case" className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition-all border border-gray-100 shadow-sm bg-white">
                        <Edit2 size={15} />
                      </button>
                      <button onClick={() => setConfirmDelete(c.id)} title="Delete Case" className="p-2 text-gray-400 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition-all border border-gray-100 shadow-sm bg-white">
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
    </div>
  );
}
