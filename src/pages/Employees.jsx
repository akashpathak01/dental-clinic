import React, { useState } from 'react';
import { EMPLOYEES as INITIAL_EMPLOYEES } from '../data/mockData';
import { Plus, Edit2, Trash2, Users, AlertTriangle, X, Download, Upload } from 'lucide-react';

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
  const [form, setForm] = useState(item || { name: '', idNumber: '', jobTitle: '', licenseExpiry: '', visaExpiry: '', startDate: '', role: '' });
  const update = (k, v) => setForm(f => ({ ...f, [k]: v }));
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content max-w-lg" onClick={e => e.stopPropagation()}>
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <h2 className="font-bold text-gray-800">{item ? 'Edit Employee' : 'Add Employee'}</h2>
          <button onClick={onClose} className="btn-icon text-gray-400"><X size={18} /></button>
        </div>
        <div className="px-6 py-4 grid grid-cols-2 gap-4">
          <div className="col-span-2">
            <label className="input-label">Full Name *</label>
            <input value={form.name} onChange={e => update('name', e.target.value)} placeholder="Employee full name" className="input" />
          </div>
          <div>
            <label className="input-label">ID Number *</label>
            <input value={form.idNumber} onChange={e => update('idNumber', e.target.value)} placeholder="SA-10000000" className="input" />
          </div>
          <div>
            <label className="input-label">Job Title *</label>
            <select value={form.jobTitle} onChange={e => update('jobTitle', e.target.value)} className="select">
              <option value="">Select...</option>
              {JOB_TITLES.map(t => <option key={t}>{t}</option>)}
            </select>
          </div>
          <div>
            <label className="input-label">Role *</label>
            <select value={form.role} onChange={e => update('role', e.target.value)} className="select">
              <option value="">Select...</option>
              {ROLES.map(r => <option key={r} className="capitalize">{r}</option>)}
            </select>
          </div>
          <div>
            <label className="input-label">Start Date</label>
            <input type="date" value={form.startDate} onChange={e => update('startDate', e.target.value)} className="input" />
          </div>
          <div>
            <label className="input-label">License Expiry</label>
            <input type="date" value={form.licenseExpiry} onChange={e => update('licenseExpiry', e.target.value)} className="input" />
          </div>
          <div>
            <label className="input-label">Visa Expiry</label>
            <input type="date" value={form.visaExpiry} onChange={e => update('visaExpiry', e.target.value)} className="input" />
          </div>
        </div>
        <div className="px-6 py-4 border-t border-gray-100 flex justify-end gap-3">
          <button onClick={onClose} className="btn-ghost">Cancel</button>
          <button onClick={() => onSave(form)} className="btn-primary">{item ? 'Save Changes' : 'Add Employee'}</button>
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
  const [modal, setModal] = useState(null);
  const [editItem, setEditItem] = useState(null);

  const handleSave = (form) => {
    if (editItem) {
      setEmployees(prev => prev.map(e => e.id === editItem.id ? { ...form, id: editItem.id } : e));
    } else {
      setEmployees(prev => [...prev, { ...form, id: Date.now() }]);
    }
    setModal(null); setEditItem(null);
  };

  return (
    <div className="space-y-5 animate-fade-in">
      {(modal || editItem) && <EmployeeModal item={editItem} onClose={() => { setModal(null); setEditItem(null); }} onSave={handleSave} />}

      <div className="flex items-center justify-between">
        <div>
          <h1 className="section-title">Employees</h1>
          <p className="section-subtitle">{employees.length} team members</p>
        </div>
        <div className="flex gap-2">
          <button className="btn-ghost btn-sm"><Upload size={14} /> Import</button>
          <button className="btn-ghost btn-sm"><Download size={14} /> Export</button>
          <button onClick={() => setModal('add')} className="btn-primary"><Plus size={15} /> Add Employee</button>
        </div>
      </div>

      {/* Expiry Alerts */}
      {employees.some(e => isExpiringSoon(e.licenseExpiry) || isExpiringSoon(e.visaExpiry)) && (
        <div className="card border border-amber-200 bg-amber-50/50">
          <div className="flex items-center gap-2 mb-2">
            <AlertTriangle size={16} className="text-warning" />
            <p className="font-semibold text-amber-800 text-sm">Expiry Alerts</p>
          </div>
          <div className="space-y-1">
            {employees.filter(e => isExpiringSoon(e.licenseExpiry)).map(e => (
              <p key={`lic-${e.id}`} className="text-xs text-amber-700">⚠ {e.name}'s license expires {e.licenseExpiry}</p>
            ))}
            {employees.filter(e => isExpiringSoon(e.visaExpiry)).map(e => (
              <p key={`vis-${e.id}`} className="text-xs text-amber-700">⚠ {e.name}'s visa expires {e.visaExpiry}</p>
            ))}
          </div>
        </div>
      )}

      {/* Table */}
      <div className="card p-0 overflow-hidden">
        <div className="table-wrapper">
          <table className="table">
            <thead>
              <tr>
                <th>Name</th>
                <th>ID Number</th>
                <th>Job Title</th>
                <th>Role</th>
                <th>License Expiry</th>
                <th>Visa Expiry</th>
                <th>Start Date</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {employees.map(e => (
                <tr key={e.id}>
                  <td className="font-medium text-gray-800">{e.name}</td>
                  <td className="font-mono text-xs text-primary">{e.idNumber}</td>
                  <td className="text-gray-600">{e.jobTitle}</td>
                  <td>
                    <span className={`badge text-xs capitalize ${ROLE_COLORS[e.role] || 'badge-gray'}`}>{e.role}</span>
                  </td>
                  <td>
                    <span className={isExpiringSoon(e.licenseExpiry) ? 'text-warning font-medium text-xs' : 'text-gray-500 text-xs'}>
                      {e.licenseExpiry} {isExpiringSoon(e.licenseExpiry) && '⚠'}
                    </span>
                  </td>
                  <td>
                    <span className={isExpiringSoon(e.visaExpiry) ? 'text-warning font-medium text-xs' : 'text-gray-500 text-xs'}>
                      {e.visaExpiry} {isExpiringSoon(e.visaExpiry) && '⚠'}
                    </span>
                  </td>
                  <td className="text-gray-500 text-xs">{e.startDate}</td>
                  <td>
                    <div className="flex gap-1">
                      <button onClick={() => { setEditItem(e); setModal('edit'); }} className="btn-icon w-7 h-7 rounded-lg text-gray-500 hover:text-secondary hover:bg-blue-50">
                        <Edit2 size={13} />
                      </button>
                      <button onClick={() => setEmployees(prev => prev.filter(ee => ee.id !== e.id))} className="btn-icon w-7 h-7 rounded-lg text-gray-500 hover:text-danger hover:bg-red-50">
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
