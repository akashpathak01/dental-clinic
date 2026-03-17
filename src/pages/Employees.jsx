import React, { useState } from 'react';
import { BRANCHES, EMPLOYEES as INITIAL_EMPLOYEES } from '../data/mockData';
import { Plus, Search, Filter, Download, Eye, Edit2, Trash2, CheckCircle, User, Activity, MapPin, Hash, Phone, Mail, Clock, Calendar, X, AlertCircle, Users, AlertTriangle, Upload } from 'lucide-react';
import ConfirmModal from '../components/ConfirmModal';
import { exportToCSV } from '../utils/exportUtils';
import { useRef } from 'react';
import FileUpload from '../components/FileUpload';

const ROLES = ['admin', 'manager', 'secretary', 'dentist', 'assistant', 'accountant'];
const JOB_TITLES = ['Chief Dentist', 'Dentist', 'Dental Assistant', 'Clinic Manager', 'Secretary', 'Accountant', 'Receptionist', 'Lab Technician'];

const ROLE_COLORS = {
  admin: 'bg-teal-100 text-teal-700',
  manager: 'bg-blue-100 text-blue-700',
  secretary: 'bg-emerald-100 text-emerald-700',
  dentist: 'bg-purple-100 text-purple-700',
  assistant: 'bg-cyan-100 text-cyan-700',
  accountant: 'bg-amber-100 text-amber-700',
};

function EmployeeModal({ item, onClose, onSave }) {
  const [form, setForm] = useState(item || { 
    name: '', idNumber: '', jobTitle: '', licenseExpiry: '', visaExpiry: '', startDate: '', role: '',
    documents: []
  });
  const update = (k, v) => setForm(f => ({ ...f, [k]: v }));
  return (
    <div className="modal-overlay z-[100]" onClick={onClose}>
      <div className="modal-content max-w-2xl bg-white overflow-hidden shadow-2xl animate-scale-in" onClick={e => e.stopPropagation()}>
        {/* Header */}
        <div className="bg-gradient-header px-6 py-5 flex items-center justify-between text-white border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center shadow-soft">
              <Users size={20} />
            </div>
            <div>
              <h2 className="font-bold text-lg leading-tight">{item ? 'Edit Employee Record' : 'Add New Employee'}</h2>
              <p className="text-[10px] text-white/80 uppercase tracking-widest font-bold">Staff Management</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-xl transition-all text-white/70 hover:text-white">
            <X size={20} />
          </button>
        </div>

        <div className="max-h-[75vh] overflow-y-auto scrollbar-hide px-6 py-6 space-y-8">
          {/* Identity Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 border-l-4 border-primary pl-3">
              <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider">Identity Details</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="md:col-span-2 space-y-1.5">
                <label className="text-[11px] font-bold text-gray-500 uppercase flex items-center gap-1.5">
                  <User size={13} className="text-primary" /> Full Name *
                </label>
                <input value={form.name} onChange={e => update('name', e.target.value)} placeholder="e.g. Dr. Sarah Connor" className="input w-full bg-gray-50/50" />
              </div>
              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-gray-500 uppercase flex items-center gap-1.5">
                  <Hash size={13} className="text-secondary" /> ID Number *
                </label>
                <input value={form.idNumber} onChange={e => update('idNumber', e.target.value)} placeholder="e.g. SA-10000000" className="input w-full font-mono bg-gray-50/50" />
              </div>
              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-gray-500 uppercase flex items-center gap-1.5">
                  <Calendar size={13} className="text-emerald-500" /> Start Date
                </label>
                <input type="date" value={form.startDate} onChange={e => update('startDate', e.target.value)} className="input w-full bg-gray-50/50" />
              </div>
            </div>
          </div>

          {/* Job Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 border-l-4 border-secondary pl-3">
              <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider">Employment Information</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-gray-500 uppercase flex items-center gap-1.5">
                  <Activity size={13} className="text-indigo-500" /> Job Title *
                </label>
                <select value={form.jobTitle} onChange={e => update('jobTitle', e.target.value)} className="select w-full bg-gray-50/50">
                  <option value="">Select job title...</option>
                  {JOB_TITLES.map(t => <option key={t}>{t}</option>)}
                </select>
              </div>
              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-gray-500 uppercase flex items-center gap-1.5">
                  <Users size={13} className="text-amber-500" /> System Role *
                </label>
                <select value={form.role} onChange={e => update('role', e.target.value)} className="select w-full bg-gray-50/50 capitalize">
                  <option value="">Select system role...</option>
                  {ROLES.map(r => <option key={r} value={r}>{r}</option>)}
                </select>
              </div>
            </div>
          </div>

          {/* Documents & Expiries */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 border-l-4 border-amber-500 pl-3">
              <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider">Documents & Credentials</h3>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">
              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-gray-500 uppercase flex items-center gap-1.5">
                  <AlertCircle size={13} className="text-rose-500" /> License Expiry
                </label>
                <input type="date" value={form.licenseExpiry} onChange={e => update('licenseExpiry', e.target.value)} className="input w-full bg-gray-50/50 text-gray-700" />
              </div>
              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-gray-500 uppercase flex items-center gap-1.5">
                  <AlertCircle size={13} className="text-rose-500" /> Visa Expiry
                </label>
                <input type="date" value={form.visaExpiry} onChange={e => update('visaExpiry', e.target.value)} className="input w-full bg-gray-50/50 text-gray-700" />
              </div>
            </div>

            <div className="bg-gray-50/50 p-4 rounded-2xl border border-gray-100">
              <FileUpload 
                label="Upload ID Data & Documents"
                value={form.documents?.map(img => ({ url: img, file: { type: 'image/jpeg' } })) || []}
                multiple={true}
                onChange={(newFiles) => update('documents', newFiles.map(f => f.url))}
              />
            </div>
          </div>
        </div>

        <div className="px-6 py-5 bg-gray-50 border-t border-gray-100 flex gap-3">
          <button type="button" onClick={onClose} className="btn-ghost flex-1 py-3 text-sm rounded-2xl">Discard</button>
          <button onClick={() => onSave(form)} className="btn-primary flex-[2] py-3 text-sm rounded-2xl shadow-lg shadow-primary/20">
            {item ? 'Save Employee Info' : 'Confirm & Add Employee'}
          </button>
        </div>
      </div>
    </div>
  );
}

function isExpiringSoon(dateStr) {
  if (!dateStr || dateStr === 'N/A') return false;
  const diff = (new Date(dateStr) - new Date()) / (1000 * 60 * 60 * 24);
  return diff <= 60 && diff >= 0;
}

export default function Employees() {
  const [employees, setEmployees] = useState(INITIAL_EMPLOYEES);
  const [search, setSearch] = useState('');
  const [modal, setModal] = useState(null); // 'add' or 'edit'
  const [editItem, setEditItem] = useState(null);
  const [confirmDelete, setConfirmDelete] = useState(null);
  const [importing, setImporting] = useState(false);
  const [showImportSuccess, setShowImportSuccess] = useState(false);
  const fileInputRef = useRef(null);

  const handleSave = (form) => {
    if (editItem) {
      setEmployees(prev => prev.map(e => e.id === editItem.id ? { ...form, id: editItem.id } : e));
    } else {
      setEmployees(prev => [...prev, { ...form, id: Date.now() }]);
    }
    setModal(null);
    setEditItem(null);
  };

  const deleteEmployee = () => {
    if (confirmDelete) {
      setEmployees(prev => prev.filter(e => e.id !== confirmDelete));
      setConfirmDelete(null);
    }
  };

  const handleExport = () => {
    exportToCSV(employees, 'Employees_List');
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
      {(modal === 'add' || editItem) && (
        <EmployeeModal item={editItem} onClose={() => { setModal(null); setEditItem(null); }} onSave={handleSave} />
      )}
      <ConfirmModal 
        isOpen={!!confirmDelete}
        title="Delete Employee?"
        message="This action will remove the employee record permanently. Do you wish to continue?"
        onConfirm={deleteEmployee}
        onCancel={() => setConfirmDelete(null)}
      />

      <ConfirmModal 
        isOpen={showImportSuccess}
        title="Sync Complete"
        message="Employee records have been successfully imported and matched in the system database."
        onConfirm={() => setShowImportSuccess(false)}
        confirmText="Done"
        showCancel={false}
      />

      {importing && (
        <div className="fixed inset-0 z-[200] bg-white/60 backdrop-blur-sm flex items-center justify-center">
          <div className="flex flex-col items-center gap-4 text-center">
            <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
            <p className="text-sm font-bold text-primary animate-pulse uppercase tracking-widest">Processing Staff Records...</p>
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

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="section-title text-xl md:text-2xl">Employees</h1>
          <p className="section-subtitle text-xs md:text-sm">{employees.length} team members</p>
        </div>
        <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-2 w-full sm:w-auto mt-2 sm:mt-0">
          <button onClick={() => setModal('add')} className="btn-primary col-span-2 sm:w-auto order-first sm:order-last justify-center py-2.5 text-xs md:text-sm shadow-md shadow-primary/20">
            <Plus size={18} /> Add Employee
          </button>
          <button onClick={handleImportClick} className="btn-ghost btn-sm border border-gray-100 justify-center py-2 text-[10px] md:text-sm flex-grow sm:flex-grow-0"><Upload size={14} /> Import</button>
          <button onClick={handleExport} className="btn-ghost btn-sm border border-gray-100 justify-center py-2 text-[10px] md:text-sm flex-grow sm:flex-grow-0"><Download size={14} /> Export</button>
        </div>
      </div>

      {/* Expiry Alerts */}
      {employees.some(e => isExpiringSoon(e.licenseExpiry) || isExpiringSoon(e.visaExpiry)) && (
        <div className="card border border-amber-200 bg-amber-50/50 p-4">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-8 h-8 rounded-lg bg-amber-100 flex items-center justify-center text-amber-600">
              <AlertTriangle size={18} />
            </div>
            <p className="font-bold text-amber-900 text-sm">Expiry Alerts</p>
          </div>
          <div className="space-y-2">
            {employees.filter(e => isExpiringSoon(e.licenseExpiry)).map(e => (
              <div key={`lic-${e.id}`} className="flex items-center gap-2 text-xs text-amber-700 bg-white/50 p-2 rounded-lg border border-amber-100/50">
                <div className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                <span><span className="font-bold">{e.name}</span>'s license expires <span className="font-mono">{e.licenseExpiry}</span></span>
              </div>
            ))}
            {employees.filter(e => isExpiringSoon(e.visaExpiry)).map(e => (
              <div key={`vis-${e.id}`} className="flex items-center gap-2 text-xs text-amber-700 bg-white/50 p-2 rounded-lg border border-amber-100/50">
                <div className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                <span><span className="font-bold">{e.name}</span>'s visa expires <span className="font-mono">{e.visaExpiry}</span></span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Desktop View: Table */}
      <div className="hidden md:block card p-0 overflow-hidden shadow-sm border-gray-100">
        <div className="table-container">
          <table className="table">
            <thead>
              <tr className="bg-gray-50/50">
                <th className="px-6 py-4">Employee Name</th>
                <th className="hidden lg:table-cell px-6 py-4">ID Number</th>
                <th className="px-6 py-4">Job Title</th>
                <th className="px-6 py-4">Role</th>
                <th className="hidden xl:table-cell px-6 py-4">Expiries</th>
                <th className="hidden lg:table-cell px-6 py-4">Joined</th>
                <th className="px-6 py-4 text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50 text-sm">
              {employees.map(e => (
                <tr key={e.id} className="hover:bg-gray-50/30 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-primary/5 flex items-center justify-center text-primary font-bold text-xs shadow-inner">
                        {e.name.charAt(0)}
                      </div>
                      <p className="font-bold text-gray-800 tracking-tight">{e.name}</p>
                    </div>
                  </td>
                  <td className="hidden lg:table-cell px-6 py-4 font-mono text-[11px] text-gray-400">{e.idNumber}</td>
                  <td className="px-6 py-4 text-gray-600 font-medium">{e.jobTitle}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${ROLE_COLORS[e.role] || 'bg-gray-100 text-gray-600'}`}>
                      {e.role}
                    </span>
                  </td>
                  <td className="hidden xl:table-cell px-6 py-4">
                    <div className="space-y-1">
                      <p className={`text-[10px] font-bold ${isExpiringSoon(e.licenseExpiry) ? 'text-rose-500' : 'text-gray-400'}`}>LIC: {e.licenseExpiry}</p>
                      <p className={`text-[10px] font-bold ${isExpiringSoon(e.visaExpiry) ? 'text-rose-500' : 'text-gray-400'}`}>VIS: {e.visaExpiry}</p>
                    </div>
                  </td>
                  <td className="hidden lg:table-cell px-6 py-4 text-xs text-gray-400">{e.startDate}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center justify-center gap-1">
                      <button onClick={() => { setEditItem(e); setModal('edit'); }} className="p-2 rounded-xl text-gray-400 hover:text-secondary hover:bg-orange-50 transition-all">
                        <Edit2 size={15} />
                      </button>
                      <button onClick={() => setConfirmDelete(e.id)} className="p-2 rounded-xl text-gray-400 hover:text-rose-500 hover:bg-rose-50 transition-all">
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

      {/* Mobile View: Card List */}
      <div className="md:hidden space-y-4">
        {employees.map(e => (
          <div key={e.id} className="card p-4 space-y-4 relative group active:scale-[0.98] transition-all duration-150 border-gray-100 shadow-sm">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-primary/10 flex items-center justify-center text-primary font-bold text-sm">
                  {e.name.charAt(0)}
                </div>
                <div>
                  <h3 className="font-bold text-gray-800 text-sm leading-tight">{e.name}</h3>
                  <p className="text-[10px] text-gray-400 font-mono mt-0.5">{e.idNumber}</p>
                </div>
              </div>
              <span className={`px-2 py-0.5 rounded-lg text-[10px] font-bold uppercase tracking-widest ${ROLE_COLORS[e.role] || 'bg-gray-100 text-gray-600'}`}>
                {e.role}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-4 pb-2 border-b border-gray-50">
              <div className="space-y-0.5">
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Job Title</p>
                <p className="text-xs font-bold text-gray-700">{e.jobTitle}</p>
              </div>
              <div className="space-y-0.5 text-right">
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Joined</p>
                <p className="text-xs font-bold text-gray-700">{e.startDate}</p>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-1">
                {(isExpiringSoon(e.licenseExpiry) || isExpiringSoon(e.visaExpiry)) && (
                   <div className="flex flex-wrap gap-2">
                     {isExpiringSoon(e.licenseExpiry) && <span className="text-[9px] font-bold text-rose-500 bg-rose-50 px-1.5 py-0.5 rounded flex items-center gap-1"><AlertCircle size={10} /> LIC: {e.licenseExpiry}</span>}
                     {isExpiringSoon(e.visaExpiry) && <span className="text-[9px] font-bold text-rose-500 bg-rose-50 px-1.5 py-0.5 rounded flex items-center gap-1"><AlertCircle size={10} /> VIS: {e.visaExpiry}</span>}
                   </div>
                )}
                {!isExpiringSoon(e.licenseExpiry) && !isExpiringSoon(e.visaExpiry) && (
                  <p className="text-[10px] text-gray-400 flex items-center gap-1"><CheckCircle size={10} className="text-emerald-500" /> All credentials valid</p>
                )}
              </div>
              <div className="flex gap-2">
                <button onClick={() => { setEditItem(e); setModal('edit'); }} className="w-9 h-9 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center hover:bg-blue-100 transition-all">
                  <Edit2 size={16} />
                </button>
                <button onClick={() => setConfirmDelete(e.id)} className="w-9 h-9 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center hover:bg-rose-100 transition-all">
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
            
            <div className="absolute right-0 bottom-0 p-1 opacity-[0.03] pointer-events-none group-hover:opacity-[0.08] transition-opacity">
               <Users size={60} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
