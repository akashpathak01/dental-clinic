import React, { useState } from 'react';
import { LABS as INITIAL_LABS } from '../data/mockData';
import { Plus, Search, Filter, Download, Eye, Edit2, Trash2, Mail, Phone, MapPin, Globe, X, FlaskConical, Upload, CheckCircle } from 'lucide-react';
import ConfirmModal from '../components/ConfirmModal';
import { exportToCSV } from '../utils/exportUtils';
import { useRef } from 'react';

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
  console.log('--- LABORATORIES_MODULE_LOADED_V1 ---');
  const [labs, setLabs] = useState(INITIAL_LABS);
  const [modal, setModal] = useState(null);
  const [editItem, setEditItem] = useState(null);
  const [confirmDelete, setConfirmDelete] = useState(null);
  const [importing, setImporting] = useState(false);
  const [showImportSuccess, setShowImportSuccess] = useState(false);
  const fileInputRef = useRef(null);

  const handleSave = (form) => {
    if (editItem) {
      setLabs(prev => prev.map(l => l.id === editItem.id ? { ...form, id: editItem.id } : l));
    } else {
      setLabs(prev => [...prev, { ...form, id: Date.now() }]);
    }
    setModal(null);
    setEditItem(null);
  };

  const deleteLab = () => {
    if (confirmDelete) {
      setLabs(prev => prev.filter(l => l.id !== confirmDelete));
      setConfirmDelete(null);
    }
  };

  const handleExport = () => {
    exportToCSV(labs, 'Laboratories_List');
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
        <LabModal item={editItem} onClose={() => { setModal(null); setEditItem(null); }} onSave={handleSave} />
      )}
      <ConfirmModal 
        isOpen={!!confirmDelete}
        title="Remove Laboratory?"
        message="Deleting this laboratory will remove it from all case assignments. Continue?"
        onConfirm={deleteLab}
        onCancel={() => setConfirmDelete(null)}
      />

      <ConfirmModal 
        isOpen={showImportSuccess}
        title="Laboratories Imported"
        message="The laboratory records have been successfully imported and synchronized with the system."
        onConfirm={() => setShowImportSuccess(false)}
        confirmText="Acknowledged"
        showCancel={false}
      />

      {importing && (
        <div className="fixed inset-0 z-[200] bg-white/60 backdrop-blur-sm flex items-center justify-center">
          <div className="flex flex-col items-center gap-4">
            <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
            <p className="text-sm font-bold text-primary animate-pulse uppercase tracking-widest text-center">Syncing Laboratory Data...</p>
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
          <h1 className="section-title text-xl md:text-2xl">Laboratories</h1>
          <p className="section-subtitle text-xs md:text-sm">{labs.length} laboratories registered</p>
        </div>
        <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-2 w-full sm:w-auto mt-2 sm:mt-0">
          <button onClick={handleImportClick} className="btn-ghost btn-sm justify-center py-2 text-[10px] md:text-sm flex-grow sm:flex-grow-0"><Upload size={14} /> Import</button>
          <button onClick={handleExport} className="btn-ghost btn-sm justify-center py-2 text-[10px] md:text-sm flex-grow sm:flex-grow-0"><Download size={14} /> Export</button>
          <button onClick={() => setModal('add')} className="btn-primary col-span-2 sm:w-auto justify-center py-2 text-xs md:text-sm">
            <Plus size={16} /> Add Lab
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {labs.map(l => (
          <div key={l.id} className="card card-hover">
            <div className="flex items-start justify-between mb-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-teal flex items-center justify-center">
                <FlaskConical size={18} className="text-white" />
              </div>
              <div className="flex gap-1">
                        <button onClick={() => { setEditItem(l); setModal('edit'); }} className="btn-icon w-8 h-8 rounded-xl text-gray-400 hover:text-secondary hover:bg-orange-50">
                          <Edit2 size={14} />
                        </button>
                        <button onClick={() => setConfirmDelete(l.id)} className="btn-icon w-8 h-8 rounded-xl text-gray-400 hover:text-rose-500 hover:bg-rose-50">
                          <Trash2 size={14} />
                        </button>
              </div>
            </div>
            <h3 className="font-semibold text-gray-800 mb-2">{l.name}</h3>
            <div className="space-y-1.5">
              <div className="flex items-center gap-2 text-sm text-gray-500">
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-500">
                <Mail size={13} className="text-primary" /> {l.email}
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
