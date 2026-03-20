import React, { useState, useRef, useEffect } from 'react';
import { LAB_CASES, LABS } from '../data/mockData';
import { useAuth } from '../context/AuthContext';
import { Search, Filter, Download, Eye, Edit2, Trash2, CheckCircle, FlaskConical, Plus, Calendar, MapPin, Hash, User, Activity, CreditCard, ChevronRight, Clock, Camera, Upload, X as CloseIcon, CheckCircle2 } from 'lucide-react';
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
  const [form, setForm] = useState(caseItem || {
    patientName: '',
    patientNumber: '',
    teethNumber: '',
    prosthesis: '',
    lab: LABS[0].name,
    status: 'Pending',
    paymentStatus: 'Unpaid',
    pickupDate: '',
    deliveryDate: '',
    notes: '',
    branch: 'Tubli Branch',
    images: []
  });
  const [images, setImages] = useState(form.images || []);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({ ...form, images });
  };

  return (
    <div className="modal-overlay z-[100]" onClick={onClose}>
      <div className="modal-content max-w-3xl bg-white overflow-hidden" onClick={e => e.stopPropagation()}>
        <div className="bg-gradient-header px-6 py-5 border-b border-gray-100 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center text-white shadow-soft">
              <FlaskConical size={20} />
            </div>
            <div>
              <h2 className="font-bold text-white text-lg">Lab Case Details</h2>
              <p className="text-xs text-white/80">Manage patient case information</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 text-white/70 hover:text-white hover:bg-white/10 rounded-xl transition-all"><CloseIcon size={20} /></button>
        </div>

        <form onSubmit={handleSubmit} className="p-0">
          <div className="max-h-[75vh] overflow-y-auto scrollbar-hide px-6 py-6 space-y-8">
            
            {/* Section 1: Patient Information */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 border-l-4 border-primary pl-3">
                <h3 className="text-sm font-bold text-gray-800 uppercase tracking-wider">Patient Details</h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <label className="text-[11px] font-bold text-gray-500 uppercase tracking-wide flex items-center gap-1.5">
                    <User size={13} className="text-primary" /> Full Name
                  </label>
                  <input
                    required
                    value={form.patientName}
                    onChange={e => setForm({ ...form, patientName: e.target.value })}
                    placeholder="Enter patient full name"
                    className="input w-full bg-gray-50 border-gray-100"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[11px] font-bold text-gray-500 uppercase tracking-wide flex items-center gap-1.5">
                    <Hash size={13} className="text-secondary" /> File Number / ID
                  </label>
                  <input
                    required
                    value={form.patientNumber}
                    onChange={e => setForm({ ...form, patientNumber: e.target.value })}
                    placeholder="e.g. PT-007"
                    className="input w-full font-mono bg-gray-50 border-gray-100"
                  />
                </div>
                <div className="md:col-span-2 space-y-1.5">
                  <label className="text-[11px] font-bold text-gray-500 uppercase tracking-wide flex items-center gap-1.5">
                    <Activity size={13} className="text-indigo-500" /> Teeth Configuration
                  </label>
                  <input
                    required
                    value={form.teethNumber}
                    onChange={e => setForm({ ...form, teethNumber: e.target.value })}
                    placeholder="e.g. 11, 21, 14 or Upper Arch"
                    className="input w-full bg-gray-50 border-gray-100"
                  />
                </div>
              </div>
            </div>

            {/* Section 2: Clinical Details */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 border-l-4 border-secondary pl-3">
                <h3 className="text-sm font-bold text-gray-800 uppercase tracking-wider">Clinical & Lab Information</h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <label className="text-[11px] font-bold text-gray-500 uppercase tracking-wide">Prosthesis Type</label>
                  <input
                    required
                    value={form.prosthesis}
                    onChange={e => setForm({ ...form, prosthesis: e.target.value })}
                    placeholder="e.g. PFM Crown, Zirconia"
                    className="input w-full bg-gray-50 border-gray-100"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[11px] font-bold text-gray-500 uppercase tracking-wide">Target Laboratory</label>
                  <select
                    value={form.lab}
                    onChange={e => setForm({ ...form, lab: e.target.value })}
                    className="select w-full bg-gray-50 border-gray-100"
                  >
                    {LABS.map(l => <option key={l.id} value={l.name}>{l.name}</option>)}
                  </select>
                </div>
                <div className="space-y-1.5">
                  <label className="text-[11px] font-bold text-gray-500 uppercase tracking-wide">Pickup Date</label>
                  <input
                    type="date"
                    value={form.pickupDate}
                    onChange={e => setForm({ ...form, pickupDate: e.target.value })}
                    className="input w-full bg-gray-50 border-gray-100"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[11px] font-bold text-gray-500 uppercase tracking-wide">Expected Delivery</label>
                  <input
                    type="date"
                    value={form.deliveryDate}
                    onChange={e => setForm({ ...form, deliveryDate: e.target.value })}
                    className="input w-full bg-gray-50 border-gray-100"
                  />
                </div>
              </div>
            </div>

            {/* Section 3: Status & Attachments */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 border-l-4 border-emerald-500 pl-3">
                <h3 className="text-sm font-bold text-gray-800 uppercase tracking-wider">Status & Media</h3>
              </div>
              <div className="space-y-5 bg-gray-50/50 p-4 rounded-2xl border border-gray-100">
                <div className="space-y-2">
                  <label className="text-[11px] font-bold text-gray-500 uppercase tracking-wide block">Case Progress Status</label>
                  <div className="flex flex-wrap gap-2">
                    {['Pending', 'Picked Up', 'In Lab', 'Delivered', 'Completed'].map(s => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => setForm({ ...form, status: s })}
                        className={`px-4 py-2 rounded-xl text-xs font-bold border transition-all ${form.status === s ? 'bg-primary border-primary text-white shadow-md shadow-primary/20 scale-105' : 'bg-white border-gray-100 text-gray-400 hover:border-gray-200'}`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>

                <FileUpload
                  label="Clinical Photos & Documents"
                  value={images.map(img => ({ url: img, file: { type: 'image/jpeg' } }))} // Mapping for the new component structure
                  multiple={true}
                  onChange={(newFiles) => setImages(newFiles.map(f => f.url))}
                />
              </div>
            </div>

            {/* Section 4: Notes */}
            <div className="space-y-2 pb-2">
              <label className="text-[11px] font-bold text-gray-500 uppercase tracking-wide flex items-center gap-1.5">
                <Clock size={13} className="text-amber-500" /> Additional Notes
              </label>
              <textarea
                value={form.notes}
                onChange={e => setForm({ ...form, notes: e.target.value })}
                rows={3}
                className="input w-full py-3 bg-gray-50 border-gray-100 resize-none text-sm"
                placeholder="Enter any special technician instructions or clinical notes..."
              />
            </div>
          </div>

          <div className="px-6 py-5 bg-gray-50 border-t border-gray-100 flex gap-3">
            <button type="button" onClick={onClose} className="btn-ghost flex-1 py-3 text-sm rounded-2xl">Discard</button>
            <button type="submit" className="btn-primary flex-[2] py-3 text-sm rounded-2xl shadow-lg shadow-primary/20">
              {caseItem ? 'Update Case Record' : 'Create Lab Case'}
            </button>
          </div>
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
        <div className="bg-primary px-6 py-5 flex items-center justify-between text-white">
          <div className="flex items-center gap-3">
            <Eye size={20} />
            <h2 className="font-bold text-lg">Case Overview</h2>
          </div>
          <button onClick={onClose} className="p-1 hover:bg-white/10 rounded-lg">✕</button>
        </div>
        <div className="max-h-[75vh] overflow-y-auto scrollbar-hide p-6 space-y-4">
          <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-2xl border border-gray-100">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-lg">
              {caseItem.patientName.charAt(0)}
            </div>
            <div>
              <h3 className="font-bold text-gray-800">{caseItem.patientName}</h3>
              <p className="text-xs font-mono text-primary uppercase">{caseItem.patientNumber}</p>
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            {[
              { label: 'Teeth No.', value: caseItem.teethNumber, icon: Activity },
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

          <div className="pt-2">
            <div className="space-y-1 text-left">
              <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider block mb-1">Payment Status</span>
              <PayBadge status={caseItem.paymentStatus} />
            </div>
          </div>

          <div className="space-y-3 pt-4 border-t border-gray-50">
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
            <div className="space-y-3 pt-4 border-t border-gray-50 mt-4">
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
            <div className="p-4 bg-emerald-50/50 rounded-2xl border border-emerald-100 space-y-3">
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
            <div className="space-y-2 pt-2">
              <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider block">Attachments</span>
              <div className="flex gap-2 flex-wrap">
                {caseItem.images.map((img, i) => (
                  <img key={i} src={img} alt="" className="w-16 h-16 rounded-xl object-cover border border-gray-100 shadow-sm" />
                ))}
              </div>
            </div>
          )}
        </div>
        <div className="p-4 bg-gray-50 border-t border-gray-100 flex justify-end">
          <button onClick={onClose} className="btn-primary px-8 py-2 text-sm rounded-xl">Got it</button>
        </div>
      </div>
    </div>
  );
}

export default function LabCases() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [viewItem, setViewItem] = useState(null);
  const [modal, setModal] = useState(null); // 'add' or 'edit'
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
      // Clear the parameter so it doesn't reopen on refresh
      navigate('/lab-cases', { replace: true });
    }
  }, [location, navigate]);

  const statuses = ['All', 'Pending', 'Picked Up', 'In Lab', 'Delivered', 'Completed'];
  const payStatuses = ['All', 'Paid', 'Unpaid'];

  const filtered = cases.filter(c => {
    const matchSearch = !search || c.patientName.toLowerCase().includes(search.toLowerCase()) || c.patientNumber.toLowerCase().includes(search.toLowerCase());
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
    }
  };

  const handleExport = () => {
    exportToCSV(cases, 'Lab_Cases_Report');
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

  return (
    <div className="space-y-5 animate-fade-in">
      {viewItem && <ViewModal caseItem={viewItem} onClose={() => setViewItem(null)} userRole={user?.role} onUpdateStatus={handleUpdateStatus} />}
      {modal && <LabCaseModal caseItem={editItem} onClose={() => { setModal(null); setEditItem(null); }} onSave={handleSave} />}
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
        <div className="fixed inset-0 z-[200] bg-white/60 backdrop-blur-sm flex items-center justify-center">
          <div className="flex flex-col items-center gap-4 text-center">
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
          <h1 className="section-title text-xl md:text-2xl">Lab Cases</h1>
          <p className="section-subtitle text-xs md:text-sm">{filtered.length} active clinical cases</p>
        </div>
        <div className="grid grid-cols-2 sm:flex gap-2 w-full sm:w-auto">
          {canEdit && (
            <button onClick={() => setModal('add')} className="btn-primary col-span-2 sm:col-span-1 justify-center py-2.5 text-sm shadow-md shadow-primary/20">
              <Plus size={16} /> Add New Case
            </button>
          )}
          <button onClick={handleImportClick} className="btn-ghost btn-sm col-span-1 border border-gray-100 justify-center py-2 text-xs md:text-sm">
            <Upload size={14} /> Import
          </button>
          <button onClick={handleExport} className="btn-ghost btn-sm col-span-1 border border-gray-100 justify-center py-2 text-xs md:text-sm">
            <Download size={14} /> Export
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="card grid grid-cols-1 md:grid-cols-12 gap-4 items-end p-4">
        <div className="md:col-span-6 space-y-1.5">
          <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest pl-1">Search Patient</label>
          <div className="flex items-center gap-3 bg-white border border-gray-200 rounded-xl px-3.5 h-11 w-full focus-within:ring-2 focus-within:ring-primary/20 focus-within:border-primary transition-all">
            <Search size={16} className="text-gray-400 shrink-0" />
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Case ID or Patient Name..."
              className="w-full bg-transparent border-none outline-none focus:ring-0 text-sm p-0"
            />
          </div>
        </div>
        <div className="md:col-span-3 space-y-1.5">
          <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest pl-1">Case Status</label>
          <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)} className="select h-11 text-sm w-full bg-gray-50/50">
            {statuses.map(s => <option key={s}>{s}</option>)}
          </select>
        </div>
        <div className="md:col-span-3 space-y-1.5">
          <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest pl-1">Payment Status</label>
          <select value={payFilter} onChange={e => setPayFilter(e.target.value)} className="select h-11 text-sm w-full bg-gray-50/50">
            {payStatuses.map(s => <option key={s}>{s}</option>)}
          </select>
        </div>
      </div>

      {/* Responsive View: Table for Desktop, Cards for Mobile */}
      <div className="hidden md:block card p-0 overflow-hidden">
        <div className="table-container">
          <table className="table">
            <thead>
              <tr>
                <th className="hidden lg:table-cell px-6">ID #</th>
                <th className="px-6">Patient Name</th>
                <th className="hidden sm:table-cell">Details</th>
                <th className="hidden lg:table-cell text-center">Teeth</th>
                <th>Status</th>
                <th>Payment</th>
                <th className="text-right px-6">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50 text-xs md:text-sm font-medium text-gray-700 font-sans tracking-tight leading-4 antialiased overflow-hidden break-inside-avoid">
              {filtered.length === 0 && (
                <tr><td colSpan={7} className="text-center text-gray-400 py-16">No lab cases matching your search.</td></tr>
              )}
              {filtered.map(c => (
                <tr key={c.id} className="hover:bg-gray-50/50 transition-colors">
                  <td className="px-6 hidden lg:table-cell">
                    <span className="font-mono text-xs text-primary bg-primary/5 px-2 py-1 rounded-md">{c.patientNumber}</span>
                  </td>
                  <td className="px-6">
                    <p className="font-bold text-gray-900">{c.patientName}</p>
                    <p className="md:hidden text-[10px] text-gray-400 mt-0.5">{c.patientNumber}</p>
                  </td>
                  <td className="hidden sm:table-cell">
                    <span className="text-gray-500 font-normal">{c.prosthesis}</span>
                    <span className="block text-[10px] text-gray-400">{c.lab}</span>
                  </td>
                  <td className="hidden lg:table-cell text-center font-mono text-gray-500">{c.teethNumber}</td>
                  <td><StatusBadge status={c.status} /></td>
                  <td><PayBadge status={c.paymentStatus} /></td>
                  <td className="px-6">
                    <div className="flex items-center justify-end gap-1.5">
                      <button onClick={() => setViewItem(c)} className="w-8 h-8 rounded-xl flex items-center justify-center text-gray-400 hover:text-primary hover:bg-primary-50 transition-all">
                        <Eye size={14} />
                      </button>
                      {canEdit && (
                        <>
                          <button onClick={() => { setEditItem(c); setModal('edit'); }} className="w-8 h-8 rounded-xl flex items-center justify-center text-gray-400 hover:text-secondary hover:bg-orange-50 transition-all">
                            <Edit2 size={14} />
                          </button>
                          <button onClick={() => setConfirmDelete(c.id)} className="w-8 h-8 rounded-xl flex items-center justify-center text-gray-400 hover:text-rose-500 hover:bg-rose-50 transition-all">
                            <Trash2 size={14} />
                          </button>
                        </>
                      )}
                      {canMarkPaid && c.paymentStatus === 'Unpaid' && (
                        <button onClick={() => markPaid(c.id)} className="w-8 h-8 rounded-xl flex items-center justify-center text-emerald-500 hover:bg-emerald-50 transition-all">
                          <CheckCircle size={15} />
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

      {/* Mobile Card View (Stacked Layout) */}
      <div className="md:hidden space-y-4">
        {filtered.length === 0 && <div className="card text-center py-10 text-gray-400">No cases found</div>}
        {filtered.map(c => (
          <div key={c.id} className="card p-4 space-y-4 relative overflow-hidden group active:scale-[0.98] transition-transform duration-100">
            <div className="absolute right-0 top-0 w-16 h-16 bg-gradient-to-br from-primary/5 to-transparent rounded-bl-full" />
            
            <div className="flex justify-between items-start relative">
              <div className="space-y-0.5">
                <span className="font-mono text-[10px] text-primary bg-primary/5 px-2 py-0.5 rounded-full">{c.patientNumber}</span>
                <h3 className="font-bold text-gray-800 text-sm">{c.patientName}</h3>
                <p className="text-xs text-secondary font-medium">{c.prosthesis}</p>
              </div>
              <div className="flex flex-col items-end gap-2">
                <StatusBadge status={c.status} />
                <PayBadge status={c.paymentStatus} />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-2">
              <div className="flex items-center gap-2 text-gray-500">
                <FlaskConical size={12} className="text-indigo-400" />
                <span className="text-[11px] font-medium truncate">{c.lab}</span>
              </div>
              <div className="flex items-center gap-2 text-gray-500 justify-end">
                <Activity size={12} className="text-emerald-400" />
                <span className="text-[11px] font-medium">Teeth: {c.teethNumber}</span>
              </div>
            </div>

            <div className="pt-3 border-t border-gray-50 flex items-center justify-between">
              <div className="flex gap-1">
                <button onClick={() => setViewItem(c)} className="btn-icon w-8 h-8 bg-gray-50 text-gray-400 hover:text-primary">
                  <Eye size={14} />
                </button>
                {canEdit && (
                  <>
                    <button onClick={() => { setEditItem(c); setModal('edit'); }} className="btn-icon w-8 h-8 bg-gray-50 text-gray-400 hover:text-secondary">
                      <Edit2 size={14} />
                    </button>
                    <button onClick={() => setConfirmDelete(c.id)} className="btn-icon w-8 h-8 bg-gray-50 text-gray-400 hover:text-rose-500">
                      <Trash2 size={14} />
                    </button>
                  </>
                )}
              </div>
              {canMarkPaid && c.paymentStatus === 'Unpaid' && (
                <button onClick={() => markPaid(c.id)} className="bg-emerald-500 text-white px-3 py-1.5 rounded-xl flex items-center gap-1.5 text-[10px] font-bold shadow-md shadow-emerald-200 active:scale-95 transition-all">
                  <CheckCircle size={12} /> Mark Paid
                </button>
              )}
              <div className="flex items-center gap-1 text-gray-300">
                <span className="text-[10px] font-bold">Details</span>
                <ChevronRight size={12} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
