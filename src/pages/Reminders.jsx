import React from 'react';
import { Bell, AlertTriangle, Calendar, Clock, CheckCircle2 } from 'lucide-react';

export default function Reminders() {
  const reminders = [
    { id: 1, title: 'Medical License Renewal', description: 'Dr. Ahmed Al-Rashid license expires in 30 days.', type: 'critical', date: '2026-04-15' },
    { id: 2, title: 'Equipment Service', description: 'Main xray machine scheduled for maintenance.', type: 'warning', date: '2026-03-25' },
    { id: 3, title: 'Staff Training', description: 'New hygiene protocols workshop for all assistants.', type: 'info', date: '2026-03-22' },
    { id: 4, title: 'Vendor Payment', description: 'Invoice #INV-2026-042 due for MedSupply Co.', type: 'warning', date: '2026-03-20' },
  ];

  const getTypeStyle = (type) => {
    switch (type) {
      case 'critical': return 'bg-red-50 border-red-100 text-red-700';
      case 'warning': return 'bg-amber-50 border-amber-100 text-amber-700';
      case 'info': return 'bg-blue-50 border-blue-100 text-blue-700';
      default: return 'bg-gray-50 border-gray-100 text-gray-700';
    }
  };

  const getIcon = (type) => {
    switch (type) {
      case 'critical': return <AlertTriangle size={20} className="text-danger" />;
      case 'warning': return <Clock size={20} className="text-warning" />;
      case 'info': return <Bell size={20} className="text-secondary" />;
      default: return <Bell size={20} className="text-gray-400" />;
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="section-title">Reminders & Alerts</h1>
          <p className="section-subtitle">Manage system notifications and critical deadlines</p>
        </div>
        <button className="btn-primary">
          <CheckCircle2 size={15} /> Mark All as Read
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {reminders.map((reminder) => (
          <div key={reminder.id} className={`card flex items-start gap-4 border ${getTypeStyle(reminder.type)} transition-all duration-200 hover:shadow-md`}>
            <div className={`p-3 rounded-xl bg-white shadow-sm`}>
              {getIcon(reminder.type)}
            </div>
            <div className="flex-1">
              <div className="flex items-center justify-between mb-1">
                <h3 className="font-bold text-sm tracking-tight">{reminder.title}</h3>
                <span className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider opacity-60">
                  <Calendar size={10} /> {reminder.date}
                </span>
              </div>
              <p className="text-xs opacity-80 leading-relaxed font-medium">
                {reminder.description}
              </p>
            </div>
            <button className="btn-ghost btn-sm p-1 hover:bg-white/50">
              <CheckCircle2 size={16} className="opacity-40" />
            </button>
          </div>
        ))}
      </div>

      <div className="card bg-gradient-sidebar text-white shadow-xl shadow-slate-200">
        <h3 className="font-bold mb-4 flex items-center gap-2">
          <Bell size={18} className="text-primary" /> Notification Settings
        </h3>
        <div className="space-y-4">
          {[
            { label: 'License Expiry Alerts', desc: 'Notify via email 60 days before expiry', active: true },
            { label: 'Inventory Low Stock', desc: 'Notify admin when supplies reach minimum levels', active: true },
            { label: 'Unpaid Expense Reminders', desc: 'Weekly summary of pending bills', active: false },
          ].map((setting, i) => (
            <div key={i} className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/5">
              <div>
                <p className="text-sm font-semibold">{setting.label}</p>
                <p className="text-[10px] text-slate-400">{setting.desc}</p>
              </div>
              <div className={`w-10 h-5 rounded-full p-1 transition-colors cursor-pointer ${setting.active ? 'bg-primary' : 'bg-slate-700'}`}>
                <div className={`w-3 h-3 bg-white rounded-full transition-transform ${setting.active ? 'translate-x-5' : 'translate-x-0'}`} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
