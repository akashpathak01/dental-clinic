import React, { useState } from 'react';
import { SCHEDULES as INITIAL_SCHEDULES, EMPLOYEES } from '../data/mockData';
import { Plus, Trash2, CalendarDays, Clock, X } from 'lucide-react';

function ScheduleModal({ onClose, onSave }) {
  const [form, setForm] = useState({ employeeId: '', date: '', startTime: '08:00', endTime: '16:00' });
  const update = (k, v) => setForm(f => ({ ...f, [k]: v }));
  const employee = EMPLOYEES.find(e => e.id === parseInt(form.employeeId));
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content max-w-sm" onClick={e => e.stopPropagation()}>
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <h2 className="font-bold text-gray-800">Assign Schedule</h2>
          <button onClick={onClose} className="btn-icon text-gray-400"><X size={18} /></button>
        </div>
        <div className="px-6 py-4 space-y-4">
          <div>
            <label className="input-label">Employee *</label>
            <select value={form.employeeId} onChange={e => update('employeeId', e.target.value)} className="select">
              <option value="">Select employee...</option>
              {EMPLOYEES.map(e => <option key={e.id} value={e.id}>{e.name} ({e.jobTitle})</option>)}
            </select>
          </div>
          <div>
            <label className="input-label">Date *</label>
            <input type="date" value={form.date} onChange={e => update('date', e.target.value)} className="input" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="input-label text-xs">Start Time</label>
              <input type="time" value={form.startTime} onChange={e => update('startTime', e.target.value)} className="input text-sm" />
            </div>
            <div>
              <label className="input-label text-xs">End Time</label>
              <input type="time" value={form.endTime} onChange={e => update('endTime', e.target.value)} className="input text-sm" />
            </div>
          </div>
        </div>
        <div className="px-6 py-4 border-t border-gray-100 flex justify-end gap-3">
          <button onClick={onClose} className="btn-ghost">Cancel</button>
          <button onClick={() => {
            if (!form.employeeId || !form.date) return;
            onSave({ ...form, id: Date.now(), employeeName: employee?.name || '' });
          }} className="btn-primary">Assign Schedule</button>
        </div>
      </div>
    </div>
  );
}

export default function Schedule() {
  const [schedules, setSchedules] = useState(INITIAL_SCHEDULES);
  const [modal, setModal] = useState(false);
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);

  const daySchedules = schedules.filter(s => s.date === selectedDate);
  const uniqueDates = [...new Set(schedules.map(s => s.date))].sort();

  return (
    <div className="space-y-5 animate-fade-in">
      {modal && <ScheduleModal onClose={() => setModal(false)} onSave={(s) => { setSchedules(prev => [...prev, s]); setModal(false); }} />}

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="section-title text-xl md:text-2xl">Schedule</h1>
          <p className="section-subtitle text-xs md:text-sm">Employee working hours assignment</p>
        </div>
        <button onClick={() => setModal(true)} className="btn-primary w-full sm:w-auto justify-center py-2 text-sm">
          <Plus size={15} /> Assign Schedule
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-5">
        {/* Date sidebar */}
        <div className="card lg:col-span-1">
          <h3 className="font-semibold text-gray-800 text-sm mb-3">Scheduled Dates</h3>
          <div className="space-y-1">
            {uniqueDates.map(d => (
              <button key={d} onClick={() => setSelectedDate(d)}
                className={`w-full text-left px-3 py-2.5 rounded-xl text-sm transition-all duration-200 flex items-center gap-2 ${
                  selectedDate === d ? 'bg-primary text-white' : 'text-gray-600 hover:bg-gray-100'
                }`}>
                <CalendarDays size={14} />
                {d}
                <span className={`ml-auto text-xs rounded-full px-1.5 py-0.5 ${selectedDate === d ? 'bg-white/20 text-white' : 'bg-gray-100 text-gray-500'}`}>
                  {schedules.filter(s => s.date === d).length}
                </span>
              </button>
            ))}
          </div>
          <div>
            <label className="input-label mt-3">Jump to date</label>
            <input type="date" value={selectedDate} onChange={e => setSelectedDate(e.target.value)} className="input" />
          </div>
        </div>

        {/* Schedule entries */}
        <div className="lg:col-span-3 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-gray-800 text-sm">{selectedDate} — {daySchedules.length} shifts</h3>
          </div>
          {daySchedules.length === 0 && (
            <div className="card text-center py-12 text-gray-400">
              <CalendarDays size={32} className="mx-auto mb-2 opacity-30" />
              <p className="text-sm">No schedule for this date</p>
            </div>
          )}
          {daySchedules.map(s => {
            const emp = EMPLOYEES.find(e => e.id === s.employeeId);
            return (
              <div key={s.id} className="card card-hover flex flex-col sm:flex-row sm:items-center gap-4">
                <div className="flex items-center gap-4 flex-1 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-gradient-teal flex items-center justify-center text-white text-sm font-bold flex-shrink-0">
                    {(s.employeeName || emp?.name || '?').split(' ').map(w => w[0]).join('').slice(0, 2)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-gray-800 text-sm truncate">{s.employeeName || emp?.name}</p>
                    <p className="text-xs text-gray-500">{emp?.jobTitle}</p>
                  </div>
                </div>
                <div className="flex items-center justify-between sm:justify-end gap-3 pt-3 sm:pt-0 border-t sm:border-t-0 border-gray-100">
                  <div className="flex items-center gap-1.5 text-xs text-gray-600">
                    <Clock size={14} className="text-primary" />
                    <span className="font-medium whitespace-nowrap">{s.startTime} → {s.endTime}</span>
                  </div>
                  <button onClick={() => setSchedules(prev => prev.filter(ss => ss.id !== s.id))} className="btn-icon w-8 h-8 rounded-lg text-gray-400 hover:text-danger hover:bg-red-50">
                    <Trash2 size={13} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
