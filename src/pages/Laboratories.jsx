import React, { useState } from 'react';
import { LABS as INITIAL_LABS } from '../data/mockData';
import { Plus, Edit2, Trash2, Building2, Phone, Mail, X, Download, Upload } from 'lucide-react';

function LabModal({ item, onClose, onSave }) {
  const [form, setForm] = useState(item || { name: '', phone: '', email: '' });
  const update = (k, v) => setForm(f => ({ ...f, [k]: v }));
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content max-w-sm" onClick={e => e.stopPropagation()}>
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <h2 className="font-bold text-gray-800">{item ? 'Edit Laboratory' : 'Add Laboratory'}</h2>
          <button onClick={onClose} className="btn-icon text-gray-400"><X size={18} /></button>
        </div>
        <div className="px-6 py-4 space-y-4">
          <div>
            <label className="input-label">Lab Name *</label>
            <input value={form.name} onChange={e => update('name', e.target.value)} placeholder="Laboratory name" className="input" />
          </div>
          <div>
            <label className="input-label">Phone</label>
            <input value={form.phone} onChange={e => update('phone', e.target.value)} placeholder="+966-11-xxxxxxx" className="input" />
          </div>
          <div>
            <label className="input-label">Email</label>
            <input type="email" value={form.email} onChange={e => update('email', e.target.value)} placeholder="lab@example.com" className="input" />
          </div>
        </div>
        <div className="px-6 py-4 border-t border-gray-100 flex justify-end gap-3">
          <button onClick={onClose} className="btn-ghost">Cancel</button>
          <button onClick={() => onSave(form)} className="btn-primary">{item ? 'Save' : 'Add Laboratory'}</button>
        </div>
      </div>
    </div>
  );
}

export default function Laboratories() {
  const [labs, setLabs] = useState(INITIAL_LABS);
  const [modal, setModal] = useState(null);
  const [editItem, setEditItem] = useState(null);

  const handleSave = (form) => {
    if (editItem) {
      setLabs(prev => prev.map(l => l.id === editItem.id ? { ...form, id: editItem.id } : l));
    } else {
      setLabs(prev => [...prev, { ...form, id: Date.now() }]);
    }
    setModal(null); setEditItem(null);
  };

  return (
    <div className="space-y-5 animate-fade-in">
      {(modal || editItem) && <LabModal item={editItem} onClose={() => { setModal(null); setEditItem(null); }} onSave={handleSave} />}

      <div className="flex items-center justify-between">
        <div>
          <h1 className="section-title">Laboratories</h1>
          <p className="section-subtitle">{labs.length} laboratories registered</p>
        </div>
        <div className="flex gap-2">
          <button className="btn-ghost btn-sm"><Upload size={14} /> Import</button>
          <button className="btn-ghost btn-sm"><Download size={14} /> Export</button>
          <button onClick={() => setModal('add')} className="btn-primary"><Plus size={15} /> Add Lab</button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {labs.map(lab => (
          <div key={lab.id} className="card card-hover">
            <div className="flex items-start justify-between mb-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-teal flex items-center justify-center">
                <Building2 size={18} className="text-white" />
              </div>
              <div className="flex gap-1">
                <button onClick={() => { setEditItem(lab); setModal('edit'); }} className="btn-icon w-7 h-7 rounded-lg text-gray-400 hover:text-secondary hover:bg-blue-50">
                  <Edit2 size={13} />
                </button>
                <button onClick={() => setLabs(prev => prev.filter(l => l.id !== lab.id))} className="btn-icon w-7 h-7 rounded-lg text-gray-400 hover:text-danger hover:bg-red-50">
                  <Trash2 size={13} />
                </button>
              </div>
            </div>
            <h3 className="font-semibold text-gray-800 mb-2">{lab.name}</h3>
            <div className="space-y-1.5">
              <div className="flex items-center gap-2 text-sm text-gray-500">
                <Phone size={13} className="text-primary" /> {lab.phone}
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-500">
                <Mail size={13} className="text-primary" /> {lab.email}
              </div>
            </div>
          </div>
        ))}
        {/* Add card */}
        <button onClick={() => setModal('add')} className="card card-hover border-2 border-dashed border-gray-200 flex flex-col items-center justify-center gap-2 min-h-32 text-gray-400 hover:border-primary hover:text-primary transition-all duration-200">
          <Plus size={20} />
          <span className="text-sm font-medium">Add Laboratory</span>
        </button>
      </div>
    </div>
  );
}
