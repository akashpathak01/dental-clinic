import React, { useState } from 'react';
import { BRANCHES, LABS, PROSTHESIS_TYPES } from '../data/mockData';
import { FlaskConical, Camera, Upload, Plus, X, Clock } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function AddLabCase() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    branch: BRANCHES[0],
    patientNumber: '',
    patientName: '',
    creationDate: new Date().toISOString().split('T')[0],
    teethNumber: '',
    prosthesis: '',
    lab: '',
    pickupDate: '',
    deliveryDate: '',
    notes: '',
  });
  const [images, setImages] = useState([]);
  const [submitted, setSubmitted] = useState(false);

  const update = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const nowTimestamp = () => {
    const now = new Date();
    return now.toLocaleString();
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => navigate('/lab-cases'), 1800);
  };

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] animate-scale-in">
        <div className="w-20 h-20 rounded-full bg-emerald-50 flex items-center justify-center mb-4">
          <svg className="w-10 h-10 text-success" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h2 className="text-xl font-bold text-gray-800 font-heading mb-1">Lab Case Created!</h2>
        <p className="text-gray-500 text-sm">Redirecting to Lab Cases...</p>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto space-y-5 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center gap-3">
        <button onClick={() => navigate(-1)} className="btn-ghost btn-sm self-start sm:self-auto">← Back</button>
        <div>
          <h1 className="section-title text-xl md:text-2xl">Add Lab Case</h1>
          <p className="section-subtitle text-xs md:text-sm">Create a new laboratory case</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Case Info */}
        <div className="card space-y-4">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-7 h-7 rounded-lg bg-primary-50 flex items-center justify-center">
              <FlaskConical size={14} className="text-primary" />
            </div>
            <h3 className="font-semibold text-gray-800 text-sm">Case Information</h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="input-label">Branch *</label>
              <select value={form.branch} onChange={e => update('branch', e.target.value)} className="select" required>
                {BRANCHES.map(b => <option key={b}>{b}</option>)}
              </select>
            </div>
            <div>
              <label className="input-label">Creation Date *</label>
              <input type="date" value={form.creationDate} onChange={e => update('creationDate', e.target.value)} className="input" required />
            </div>
            <div>
              <label className="input-label">Patient Number *</label>
              <input value={form.patientNumber} onChange={e => update('patientNumber', e.target.value)} placeholder="PT-001" className="input" required />
            </div>
            <div>
              <label className="input-label">Patient Name *</label>
              <input value={form.patientName} onChange={e => update('patientName', e.target.value)} placeholder="Full name" className="input" required />
            </div>
            <div>
              <label className="input-label">Teeth Number *</label>
              <input value={form.teethNumber} onChange={e => update('teethNumber', e.target.value)} placeholder="e.g. 21, 22 or Upper full arch" className="input" required />
            </div>
            <div>
              <label className="input-label">Prosthesis Type *</label>
              <select value={form.prosthesis} onChange={e => update('prosthesis', e.target.value)} className="select" required>
                <option value="">Select type...</option>
                {PROSTHESIS_TYPES.map(t => <option key={t}>{t}</option>)}
              </select>
            </div>
            <div className="sm:col-span-2">
              <label className="input-label">Laboratory *</label>
              <select value={form.lab} onChange={e => update('lab', e.target.value)} className="select" required>
                <option value="">Select laboratory...</option>
                {LABS.map(l => <option key={l.id}>{l.name}</option>)}
              </select>
            </div>
          </div>
        </div>

        {/* Lab Logs */}
        <div className="card space-y-4">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-7 h-7 rounded-lg bg-blue-50 flex items-center justify-center">
              <Clock size={14} className="text-secondary" />
            </div>
            <h3 className="font-semibold text-gray-800 text-sm">Lab Case Log</h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="input-label">Pickup Date</label>
              <div className="flex gap-2">
                <input type="date" value={form.pickupDate} onChange={e => update('pickupDate', e.target.value)} className="input flex-1" />
                <button type="button" onClick={() => update('pickupDate', new Date().toISOString().split('T')[0])} className="btn-outline btn-sm flex-shrink-0">Now</button>
              </div>
            </div>
            <div>
              <label className="input-label">Delivery Date</label>
              <div className="flex gap-2">
                <input type="date" value={form.deliveryDate} onChange={e => update('deliveryDate', e.target.value)} className="input flex-1" />
                <button type="button" onClick={() => update('deliveryDate', new Date().toISOString().split('T')[0])} className="btn-outline btn-sm flex-shrink-0">Now</button>
              </div>
            </div>
            <div className="sm:col-span-2">
              <label className="input-label">Notes</label>
              <textarea value={form.notes} onChange={e => update('notes', e.target.value)} rows={3} placeholder="Any special instructions, allergies, or preferences..." className="textarea" />
            </div>
          </div>
        </div>

        {/* Image Upload */}
        <div className="card">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-7 h-7 rounded-lg bg-purple-50 flex items-center justify-center">
              <Camera size={14} className="text-purple-600" />
            </div>
            <h3 className="font-semibold text-gray-800 text-sm">Images</h3>
          </div>
          <div className="flex gap-3 flex-wrap">
            <label className="flex flex-col items-center justify-center gap-2 w-24 h-24 border-2 border-dashed border-gray-200 rounded-xl cursor-pointer hover:border-primary hover:bg-primary-50/30 transition-all duration-200 group">
              <Upload size={20} className="text-gray-300 group-hover:text-primary" />
              <span className="text-xs text-gray-400 group-hover:text-primary">Upload</span>
              <input type="file" accept="image/*" multiple className="hidden" onChange={e => {
                const arr = Array.from(e.target.files).map(f => URL.createObjectURL(f));
                setImages(prev => [...prev, ...arr]);
              }} />
            </label>
            <button type="button" className="flex flex-col items-center justify-center gap-2 w-24 h-24 border-2 border-dashed border-gray-200 rounded-xl cursor-pointer hover:border-primary hover:bg-primary-50/30 transition-all duration-200 group">
              <Camera size={20} className="text-gray-300 group-hover:text-primary" />
              <span className="text-xs text-gray-400 group-hover:text-primary">Camera</span>
            </button>
            {images.map((img, i) => (
              <div key={i} className="relative w-24 h-24 rounded-xl overflow-hidden border border-gray-100 group">
                <img src={img} alt="" className="w-full h-full object-cover" />
                <button
                  type="button"
                  onClick={() => setImages(prev => prev.filter((_, j) => j !== i))}
                  className="absolute top-1 right-1 w-5 h-5 rounded-full bg-danger flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <X size={10} />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row justify-end gap-3 pt-4">
          <button type="button" onClick={() => navigate(-1)} className="btn-ghost w-full sm:w-auto justify-center py-2 text-sm order-2 sm:order-1">Cancel</button>
          <button type="submit" className="btn-primary w-full sm:w-auto justify-center py-2 text-sm order-1 sm:order-2">
            <Plus size={15} /> Create Lab Case
          </button>
        </div>
      </form>
    </div>
  );
}
