import React, { useState } from 'react';
import { SCHEDULES as INITIAL_SCHEDULES, EMPLOYEES } from '../data/mockData';
import { Plus, Trash2, CalendarDays, Clock, X, Check } from 'lucide-react';

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

function ScheduleModal({ onClose, onSave }) {
  const today = new Date().toISOString().split('T')[0];
  const nextMonth = new Date();
  nextMonth.setMonth(nextMonth.getMonth() + 1);
  const nextMonthStr = nextMonth.toISOString().split('T')[0];

  const [form, setForm] = useState({
    branch: 'Tubli',
    employeeId: '',
    startDate: today,
    endDate: nextMonthStr,
    daysOfWeek: ['Sun', 'Tue', 'Thu'],
    startTime: '09:00',
    endTime: '17:00'
  });

  const update = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const toggleDay = (day) => {
    setForm(f => ({
      ...f,
      daysOfWeek: f.daysOfWeek.includes(day)
        ? f.daysOfWeek.filter(d => d !== day)
        : [...f.daysOfWeek, day]
    }));
  };

  const getSelectedDates = () => {
    const start = new Date(form.startDate);
    const end = new Date(form.endDate);
    const dates = [];
    if (isNaN(start.getTime()) || isNaN(end.getTime())) return [];
    
    let current = new Date(start);
    while (current <= end) {
      const dayName = DAYS[current.getDay()];
      if (form.daysOfWeek.includes(dayName)) {
        dates.push(current.toISOString().split('T')[0]);
      }
      current.setDate(current.getDate() + 1);
    }
    return dates;
  };

  const selectedDates = getSelectedDates();
  const employee = EMPLOYEES.find(e => e.id === parseInt(form.employeeId));

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content max-w-2xl" onClick={e => e.stopPropagation()}>
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <h2 className="text-xl font-bold text-gray-800">Create Multi-Day Schedule</h2>
          <button onClick={onClose} className="btn-icon text-gray-400"><X size={20} /></button>
        </div>
        
        <div className="p-6 space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Branch *</label>
              <select value={form.branch} onChange={e => update('branch', e.target.value)} className="input appearance-none bg-[url('data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2224%22%20height%3D%2224%22%20viewBox%3D%220%200%2024%2024%20fill%3D%22none%22%20stroke%3D%22%236b7280%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpolyline%20points%3D%226%209%2012%2015%2018%209%22%3E%3C%2Fpolyline%3E%3C%2Fsvg%3E')] bg-[length:1em_1em] bg-[right_0.75rem_center] bg-no-repeat pr-10">
                <option value="Tubli">Tubli</option>
                <option value="Manama">Manama</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Employee *</label>
              <select value={form.employeeId} onChange={e => update('employeeId', e.target.value)} className="input appearance-none bg-[url('data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2224%22%20height%3D%2224%22%20viewBox%3D%220%200%2024%2024%20fill%3D%22none%22%20stroke%3D%22%236b7280%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpolyline%20points%3D%226%209%2012%2015%2018%209%22%3E%3C%2Fpolyline%3E%3C%2Fsvg%3E')] bg-[length:1em_1em] bg-[right_0.75rem_center] bg-no-repeat pr-10">
                <option value="">Select employee...</option>
                {EMPLOYEES.map(e => <option key={e.id} value={e.id}>{e.name}</option>)}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Start Date *</label>
              <input type="date" value={form.startDate} onChange={e => update('startDate', e.target.value)} className="input" />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">End Date *</label>
              <input type="date" value={form.endDate} onChange={e => update('endDate', e.target.value)} className="input" />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">Days of Week *</label>
            <div className="flex flex-wrap gap-2.5">
              {DAYS.map(day => (
                <button
                  key={day}
                  onClick={() => toggleDay(day)}
                  className={`px-4 py-2.5 rounded-full border text-sm font-medium flex items-center gap-2 transition-all
                    ${form.daysOfWeek.includes(day) 
                      ? 'bg-blue-50 border-blue-600 text-blue-700 shadow-sm' 
                      : 'bg-white border-gray-200 text-gray-600 hover:bg-gray-50'
                    }`}
                >
                  <div className={`w-4 h-4 rounded-full border flex items-center justify-center transition-all
                    ${form.daysOfWeek.includes(day) ? 'bg-blue-600 border-blue-600' : 'bg-white border-gray-300'}`}>
                    {form.daysOfWeek.includes(day) && <Check size={10} className="text-white" />}
                  </div>
                  {day}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Shift Start Time *</label>
              <input type="time" value={form.startTime} onChange={e => update('startTime', e.target.value)} className="input" />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Shift End Time *</label>
              <input type="time" value={form.endTime} onChange={e => update('endTime', e.target.value)} className="input" />
            </div>
          </div>

          <div className="bg-gray-50 p-5 rounded-2xl border border-gray-100 flex gap-4">
             <div className="stat-icon bg-white shadow-sm text-gray-400">
                <CalendarDays size={20} />
             </div>
             <div>
                <p className="font-bold text-gray-800 text-sm">Preview</p>
                <p className="text-gray-500 text-xs mt-1 leading-relaxed">
                  Creating <span className="font-semibold text-gray-900">{selectedDates.length}</span> schedule entries 
                  from <span className="font-semibold text-gray-900">{form.startTime}</span> to <span className="font-semibold text-gray-900">{form.endTime}</span> on selected days 
                  between <span className="font-semibold text-gray-900">{form.startDate}</span> and <span className="font-semibold text-gray-900">{form.endDate}</span>.
                </p>
             </div>
          </div>
        </div>

        <div className="px-6 py-5 border-t border-gray-100 flex justify-end">
          <button 
            disabled={!form.employeeId || selectedDates.length === 0}
            onClick={() => {
              const newSchedules = selectedDates.map(date => ({
                id: Math.random().toString(36).substr(2, 9),
                employeeId: parseInt(form.employeeId),
                employeeName: employee?.name || '',
                date,
                startTime: form.startTime,
                endTime: form.endTime,
                branch: form.branch
              }));
              onSave(newSchedules);
            }} 
            className="btn-secondary px-8 py-3 rounded-xl text-sm font-bold shadow-lg shadow-blue-900/20"
          >
            Create {selectedDates.length} Schedules
          </button>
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
      {modal && <ScheduleModal onClose={() => setModal(false)} onSave={(newSchedules) => { setSchedules(prev => [...prev, ...newSchedules]); setModal(false); }} />}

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
