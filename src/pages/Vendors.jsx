import React, { useState } from 'react';
import { VENDORS as INITIAL_VENDORS } from '../data/mockData';
import { Plus, Search, Filter, Download, Eye, Edit2, Trash2, Mail, Phone, MapPin, Globe, X, Upload, Store, Tag, CheckCircle } from 'lucide-react';
import ConfirmModal from '../components/ConfirmModal';
import FileUpload from '../components/FileUpload';
import { exportToCSV } from '../utils/exportUtils';
import { useRef } from 'react';

const CATEGORIES = [
  'Materials', 'Repair', 'Service', 'Groceries', 'Cleaning', 
  'Electricity & Water Bills', 'Phone Bills', 'Rent', 'Equipment Purchase', 'Others'
];

const CATEGORY_COLORS = {
  'Materials': 'bg-teal-50 text-teal-700',
  'Repair': 'bg-blue-50 text-blue-700',
  'Service': 'bg-indigo-50 text-indigo-700',
  'Groceries': 'bg-emerald-50 text-emerald-700',
  'Cleaning': 'bg-purple-50 text-purple-700',
  'Electricity & Water Bills': 'bg-amber-50 text-amber-700',
  'Phone Bills': 'bg-sky-50 text-sky-700',
  'Rent': 'bg-rose-50 text-rose-700',
  'Equipment Purchase': 'bg-orange-50 text-orange-700',
  'Others': 'bg-gray-100 text-gray-600',
};

function VendorModal({ item, onClose, onSave }) {
  const initialData = { 
    name: '', 
    contactPerson: '', 
    phone: '', 
    email: '', 
    categories: [], 
    address: '', 
    documents: [] 
  };

  const [form, setForm] = useState(() => {
    if (!item) return initialData;
    return {
      ...initialData,
      ...item,
      categories: Array.isArray(item.categories) ? item.categories : [item.category].filter(Boolean)
    };
  });

  const update = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const toggleCategory = (cat) => {
    setForm(f => {
      const exists = f.categories.includes(cat);
      if (exists) return { ...f, categories: f.categories.filter(c => c !== cat) };
      return { ...f, categories: [...f.categories, cat] };
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({ ...form, category: form.categories[0] || 'Others' });
  };

  return (
    <div className="modal-overlay z-[100]" onClick={onClose}>
      <div className="modal-content max-w-2xl max-h-[90vh] flex flex-col bg-white overflow-hidden rounded-[2rem] shadow-2xl animate-scale-in" onClick={e => e.stopPropagation()}>
        {/* Header */}
        <div className="px-8 py-6 border-b border-gray-100 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-4">
             <div className="w-12 h-12 rounded-2xl bg-orange-50 text-orange-500 flex items-center justify-center shadow-sm">
                <Store size={24} />
             </div>
             <div>
                <h2 className="font-bold text-gray-900 text-2xl tracking-tight">{item ? 'Update Vendor Detail' : 'Add New Vendor'}</h2>
                <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mt-0.5">Supplier Management</p>
             </div>
          </div>
          <button onClick={onClose} className="p-2 text-gray-400 hover:text-gray-600 rounded-xl hover:bg-gray-50 transition-all"><X size={24} /></button>
        </div>

        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-8 font-sans scrollbar-hide space-y-8 text-left">
           {/* Section: Basic Info */}
           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                 <label className="text-[11px] font-bold text-gray-500 uppercase tracking-wider block pl-1">Vendor Name *</label>
                 <div className="relative">
                    <input 
                      required
                      value={form.name}
                      onChange={e => update('name', e.target.value)}
                      placeholder="e.g. Al-Noor Est. for Medical Services"
                      className="input h-14 w-full rounded-2xl border-gray-200 focus:ring-orange-500/20 focus:border-orange-500 font-bold text-gray-700 shadow-sm"
                    />
                 </div>
              </div>
              <div className="space-y-2">
                 <label className="text-[11px] font-bold text-gray-500 uppercase tracking-wider block pl-1">Contact Person</label>
                 <div className="relative group">
                    <input 
                      value={form.contactPerson}
                      onChange={e => update('contactPerson', e.target.value)}
                      placeholder="Contact name"
                      className="input h-14 w-full rounded-2xl border-gray-200 focus:ring-orange-500/20 focus:border-orange-500 px-4 group-focus-within:bg-white bg-gray-50/30 transition-all"
                    />
                 </div>
              </div>
           </div>

           {/* Section: Categories */}
           <div className="space-y-3">
              <label className="text-[11px] font-bold text-gray-500 uppercase tracking-wider block pl-1">Categories (Optional)</label>
              <div className="bg-gray-50/50 rounded-[2rem] border border-gray-100 p-6">
                 <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-y-4 gap-x-2">
                    {CATEGORIES.map(cat => (
                       <label key={cat} className="flex items-center gap-3 cursor-pointer group select-none">
                          <div className="relative">
                             <input 
                               type="checkbox"
                               className="peer hidden"
                               checked={form.categories.includes(cat)}
                               onChange={() => toggleCategory(cat)}
                             />
                             <div className="w-5 h-5 rounded-md border-2 border-gray-300 peer-checked:bg-primary peer-checked:border-primary transition-all duration-200 flex items-center justify-center group-hover:border-primary">
                                <CheckCircle size={14} className={`text-white transition-opacity ${form.categories.includes(cat) ? 'opacity-100' : 'opacity-0'}`} />
                             </div>
                          </div>
                          <span className={`text-[13px] font-medium transition-colors ${form.categories.includes(cat) ? 'text-gray-900 font-bold' : 'text-gray-500 group-hover:text-primary'}`}>{cat}</span>
                       </label>
                    ))}
                 </div>
              </div>
           </div>

           {/* Section: Contact Info */}
           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                 <label className="text-[11px] font-bold text-gray-500 uppercase tracking-wider block pl-1 flex items-center gap-2">
                    <Phone size={12} className="text-gray-400"/> Phone
                 </label>
                 <input 
                    value={form.phone} 
                    onChange={e => update('phone', e.target.value)} 
                    placeholder="17592291" 
                    className="input h-14 w-full rounded-2xl border-gray-200 focus:ring-orange-500/20 focus:border-orange-500 shadow-sm" 
                 />
              </div>
              <div className="space-y-2">
                 <label className="text-[11px] font-bold text-gray-500 uppercase tracking-wider block pl-1 flex items-center gap-2">
                    <Mail size={12} className="text-gray-400"/> Email
                 </label>
                 <input 
                    type="email"
                    value={form.email} 
                    onChange={e => update('email', e.target.value)} 
                    placeholder="example@mail.com" 
                    className="input h-14 w-full rounded-2xl border-gray-200 focus:ring-orange-500/20 focus:border-orange-500 shadow-sm" 
                 />
              </div>
           </div>

           {/* Section: Address */}
           <div className="space-y-2">
              <label className="text-[11px] font-bold text-gray-500 uppercase tracking-wider block pl-1 flex items-center gap-2">
                 <MapPin size={12} className="text-gray-400"/> Address
              </label>
              <input 
                 value={form.address} 
                 onChange={e => update('address', e.target.value)} 
                 placeholder="Main building, 3rd Floor, Manama" 
                 className="input h-14 w-full rounded-2xl border-gray-200 focus:ring-orange-500/20 focus:border-orange-500 shadow-sm" 
              />
           </div>

           {/* Section: Documents */}
           <div className="space-y-3">
              <label className="text-[11px] font-bold text-gray-500 uppercase tracking-wider block pl-1">Documents (Optional)</label>
              <div className="bg-white border-2 border-dashed border-gray-100 rounded-[2rem] p-1 shadow-sm overflow-hidden min-h-[160px] flex items-center justify-center bg-gray-50/20 group hover:border-orange-200 transition-colors">
                 <div className="w-full">
                    <FileUpload 
                      label="Click to upload or drag and drop"
                      value={form.documents.map(d => ({ url: d, file: { type: 'application/pdf' } }))}
                      multiple={true}
                      onChange={(newFiles) => update('documents', newFiles.map(f => f.url))}
                    />
                 </div>
              </div>
           </div>

           {/* Footer */}
           <div className="pt-4 flex items-center justify-between border-t border-gray-100 mt-8">
              <button type="button" onClick={onClose} className="px-8 py-3 text-sm font-bold text-gray-400 hover:text-gray-600 transition-all">Discard</button>
              <button type="submit" className="px-12 py-4 bg-[#F59E0B] hover:bg-[#D97706] text-white font-bold rounded-2xl shadow-lg shadow-orange-500/20 transition-all active:scale-[0.98]">
                Save
              </button>
           </div>
        </form>
      </div>
    </div>
  );
}

export default function Vendors() {
  const [vendors, setVendors] = useState(INITIAL_VENDORS);
  const [modal, setModal] = useState(null);
  const [editItem, setEditItem] = useState(null);
  const [confirmDelete, setConfirmDelete] = useState(null);
  const [catFilter, setCatFilter] = useState('All');
  const [importing, setImporting] = useState(false);
  const [showImportSuccess, setShowImportSuccess] = useState(false);
  const fileInputRef = useRef(null);

  const filtered = vendors.filter(v => catFilter === 'All' || v.category === catFilter);

  const handleSave = (form) => {
    if (editItem) {
      setVendors(prev => prev.map(v => v.id === editItem.id ? { ...form, id: editItem.id } : v));
    } else {
      setVendors(prev => [...prev, { ...form, id: Date.now() }]);
    }
    setModal(null);
    setEditItem(null);
  };

  const deleteVendor = () => {
    if (confirmDelete) {
      setVendors(prev => prev.filter(v => v.id !== confirmDelete));
      setConfirmDelete(null);
    }
  };

  const handleExport = () => {
    exportToCSV(vendors, 'Vendors_Report');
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
        <VendorModal item={editItem} onClose={() => { setModal(null); setEditItem(null); }} onSave={handleSave} />
      )}
      <ConfirmModal 
        isOpen={!!confirmDelete}
        title="Remove Vendor?"
        message="Are you sure you want to remove this vendor from your database?"
        onConfirm={deleteVendor}
        onCancel={() => setConfirmDelete(null)}
      />

      <ConfirmModal 
        isOpen={showImportSuccess}
        title="Vendors Imported"
        message="Your vendor database has been successfully updated with the imported data."
        onConfirm={() => setShowImportSuccess(false)}
        confirmText="Done"
        showCancel={false}
      />

      {importing && (
        <div className="fixed inset-0 z-[200] bg-white/60 backdrop-blur-sm flex items-center justify-center">
          <div className="flex flex-col items-center gap-4">
            <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
            <p className="text-sm font-bold text-primary animate-pulse uppercase tracking-widest text-center">Importing Vendors...</p>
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
          <h1 className="section-title text-xl md:text-2xl">Vendors</h1>
          <p className="section-subtitle text-xs md:text-sm">{vendors.length} vendors registered</p>
        </div>
        <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-2 w-full sm:w-auto mt-2 sm:mt-0">
          <button onClick={handleImportClick} className="btn-ghost btn-sm justify-center py-2 text-[10px] md:text-sm flex-grow sm:flex-grow-0"><Upload size={14} /> Import</button>
          <button onClick={handleExport} className="btn-ghost btn-sm justify-center py-2 text-[10px] md:text-sm flex-grow sm:flex-grow-0"><Download size={14} /> Export</button>
          <button onClick={() => setModal('add')} className="btn-primary col-span-2 sm:w-auto justify-center py-2 text-xs md:text-sm">
            <Plus size={16} /> Add Vendor
          </button>
        </div>
      </div>

      {/* Category Filter */}
      <div className="flex gap-2 flex-wrap">
        {['All', ...CATEGORIES].map(c => (
          <button key={c} onClick={() => setCatFilter(c)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 ${catFilter === c ? 'bg-primary text-white shadow-sm' : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'}`}>
            {c}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map(v => (
          <div key={v.id} className="card card-hover">
            <div className="flex items-start justify-between mb-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-blue flex items-center justify-center">
                <Store size={18} className="text-white" />
              </div>
              <div className="flex gap-1">
                        <button onClick={() => { setEditItem(v); setModal('edit'); }} className="btn-icon w-8 h-8 rounded-xl text-gray-400 hover:text-secondary hover:bg-orange-50">
                          <Edit2 size={14} />
                        </button>
                        <button onClick={() => setConfirmDelete(v.id)} className="btn-icon w-8 h-8 rounded-xl text-gray-400 hover:text-rose-500 hover:bg-rose-50">
                          <Trash2 size={14} />
                        </button>
              </div>
            </div>
            <h3 className="font-semibold text-gray-800 mb-2">{v.name}</h3>
            <div className="mb-3">
              <span className={`badge text-xs ${CATEGORY_COLORS[v.category] || 'badge-gray'}`}>
                <Tag size={10} /> {v.category}
              </span>
            </div>
            <div className="space-y-1.5">
              <div className="flex items-center gap-2 text-sm text-gray-500"><Phone size={13} className="text-primary" /> {v.phone}</div>
              <div className="flex items-center gap-2 text-sm text-gray-500"><Mail size={13} className="text-primary" /> {v.email}</div>
            </div>
          </div>
        ))}
        <button onClick={() => setModal('add')} className="card card-hover border-2 border-dashed border-gray-200 flex flex-col items-center justify-center gap-2 min-h-36 text-gray-400 hover:border-primary hover:text-primary transition-all duration-200">
          <Plus size={20} />
          <span className="text-sm font-medium">Add Vendor</span>
        </button>
      </div>
    </div>
  );
}
