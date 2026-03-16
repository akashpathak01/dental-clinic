import React, { useState, useEffect } from 'react';
import { Bell, AlertTriangle, Calendar, Clock, CheckCircle2, Info, Settings as SettingsIcon, Trash2 } from 'lucide-react';
import { EMPLOYEES } from '../data/mockData';

export default function Reminders() {
  const [reminders, setReminders] = useState([
    { id: 'rem-1', title: 'Equipment Service', description: 'Main xray machine scheduled for maintenance.', type: 'warning', date: '2026-03-25' },
    { id: 'rem-2', title: 'Staff Training', description: 'New hygiene protocols workshop for all assistants.', type: 'info', date: '2026-03-22' },
    { id: 'rem-3', title: 'Vendor Payment', description: 'Invoice #INV-2026-042 due for MedSupply Co.', type: 'warning', date: '2026-03-20' },
  ]);

  const [settings, setSettings] = useState([
    { id: 's1', label: 'License Expiry Alerts', desc: 'Notify via email 60 days before expiry', active: true },
    { id: 's2', label: 'Inventory Low Stock', desc: 'Notify admin when supplies reach minimum levels', active: true },
    { id: 's3', label: 'Unpaid Expense Reminders', desc: 'Weekly summary of pending bills', active: false },
  ]);

  // Generate dynamic reminders from actual data (Employee Expiries)
  useEffect(() => {
    const today = new Date();
    const expiryReminders = [];

    EMPLOYEES.forEach(emp => {
      // Check License Expiry
      if (emp.licenseExpiry && emp.licenseExpiry !== 'N/A') {
        const expDate = new Date(emp.licenseExpiry);
        const diffDays = Math.ceil((expDate - today) / (1000 * 60 * 60 * 24));
        
        if (diffDays <= 60 && diffDays > 0) {
          expiryReminders.push({
            id: `exp-lic-${emp.id}`,
            title: 'Medical License Renewal',
            description: `${emp.name} license expires in ${diffDays} days (${emp.licenseExpiry}).`,
            type: diffDays <= 30 ? 'critical' : 'warning',
            date: emp.licenseExpiry
          });
        }
      }

      // Check Visa Expiry
      if (emp.visaExpiry && emp.visaExpiry !== 'N/A') {
        const expDate = new Date(emp.visaExpiry);
        const diffDays = Math.ceil((expDate - today) / (1000 * 60 * 60 * 24));
        
        if (diffDays <= 60 && diffDays > 0) {
          expiryReminders.push({
            id: `exp-visa-${emp.id}`,
            title: 'Visa Expiry Alert',
            description: `${emp.name}'s visa is expiring in ${diffDays} days. Please document renewal.`,
            type: diffDays <= 15 ? 'critical' : 'warning',
            date: emp.visaExpiry
          });
        }
      }
    });

    setReminders(prev => {
      // Merge initial mock with dynamic, avoiding duplicates if any
      const existingIds = new Set(prev.map(r => r.id));
      const newReminders = expiryReminders.filter(r => !existingIds.has(r.id));
      return [...newReminders, ...prev];
    });
  }, []);

  const markRead = (id) => {
    setReminders(prev => prev.filter(r => r.id !== id));
  };

  const markAllRead = () => {
    setReminders([]);
  };

  const toggleSetting = (id) => {
    setSettings(prev => prev.map(s => s.id === id ? { ...s, active: !s.active } : s));
  };

  const getTypeStyle = (type) => {
    switch (type) {
      case 'critical': return 'bg-rose-50 border-rose-100 text-rose-700';
      case 'warning': return 'bg-amber-50 border-amber-100 text-amber-700';
      case 'info': return 'bg-blue-50 border-blue-100 text-blue-700';
      default: return 'bg-gray-50 border-gray-100 text-gray-700';
    }
  };

  const getIcon = (type) => {
    switch (type) {
      case 'critical': return <AlertTriangle size={20} className="text-rose-500" />;
      case 'warning': return <Clock size={20} className="text-amber-500" />;
      case 'info': return <Bell size={20} className="text-blue-500" />;
      default: return <Bell size={20} className="text-gray-400" />;
    }
  };

  return (
    <div className="space-y-6 animate-fade-in max-w-5xl mx-auto pb-10">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="section-title text-xl md:text-2xl flex items-center gap-3">
             Reminders & System Alerts
          </h1>
          <p className="section-subtitle text-xs md:text-sm">Stay updated on critical license expiries and operational tasks</p>
        </div>
        {reminders.length > 0 && (
          <button 
            onClick={markAllRead}
            className="btn-primary w-full sm:w-auto justify-center py-2.5 text-sm shadow-lg shadow-primary/20 transition-all hover:scale-105 active:scale-95"
          >
            <CheckCircle2 size={16} /> Mark All as Read
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 gap-4">
        {reminders.length === 0 ? (
          <div className="card py-16 flex flex-col items-center justify-center text-center space-y-4 border-2 border-dashed border-gray-100">
            <div className="w-16 h-16 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-500">
              <CheckCircle2 size={32} />
            </div>
            <div>
              <h3 className="font-bold text-gray-800 tracking-tight">System Clear</h3>
              <p className="text-sm text-gray-400 max-w-xs mx-auto">All alerts have been processed. Your dental center is operating smoothly.</p>
            </div>
          </div>
        ) : (
          reminders.map((reminder) => (
            <div key={reminder.id} className={`card flex flex-col sm:flex-row items-start gap-4 border ${getTypeStyle(reminder.type)} transition-all duration-200 hover:shadow-lg group relative overflow-hidden`}>
              {/* Importance Indicator Strip */}
              <div className={`absolute left-0 top-0 bottom-0 w-1.5 ${
                reminder.type === 'critical' ? 'bg-rose-500' : 
                reminder.type === 'warning' ? 'bg-amber-500' : 'bg-blue-500'
              }`} />
              
              <div className="flex items-start gap-4 flex-1">
                <div className={`p-3 rounded-2xl bg-white shadow-soft flex-shrink-0 relative`}>
                  {getIcon(reminder.type)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-1.5">
                    <h3 className="font-bold text-gray-800 tracking-tight truncate">{reminder.title}</h3>
                    <div className="flex items-center gap-2">
                      <span className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-widest opacity-40">
                        <Calendar size={10} /> {reminder.date}
                      </span>
                    </div>
                  </div>
                  <p className="text-xs opacity-80 leading-relaxed font-medium line-clamp-2 sm:line-clamp-none">
                    {reminder.description}
                  </p>
                </div>
              </div>
              
              <div className="flex sm:flex-col items-center justify-end w-full sm:w-auto pt-3 sm:pt-0 border-t sm:border-t-0 border-black/5 sm:border-none gap-2">
                <button 
                  onClick={() => markRead(reminder.id)}
                  className="btn-ghost p-2.5 rounded-xl hover:bg-white/60 text-gray-400 hover:text-emerald-500 transition-colors group-hover:opacity-100"
                  title="Mark as Read"
                >
                  <CheckCircle2 size={18} />
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      <div className="card bg-gradient-sidebar text-white shadow-2xl shadow-primary/10 overflow-hidden relative border-none">
        <div className="absolute right-0 top-0 w-64 h-64 bg-white/5 rounded-full -mr-32 -mt-32 blur-3xl pointer-events-none" />
        
        <h3 className="font-bold mb-6 flex items-center gap-3 relative z-10 px-1">
          <div className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center border border-white/10 shadow-inner">
            <SettingsIcon size={16} className="text-primary" />
          </div>
          <span className="text-base">System Notification Settings</span>
        </h3>
        
        <div className="space-y-3 relative z-10">
          {settings.map((setting) => (
            <div 
              key={setting.id} 
              onClick={() => toggleSetting(setting.id)}
              className="flex items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all cursor-pointer group backdrop-blur-sm"
            >
              <div className="flex items-center gap-4">
                <div className={`w-11 h-11 rounded-xl flex items-center justify-center transition-all shadow-sm ${setting.active ? 'bg-primary/20 text-primary border border-primary/20' : 'bg-white/5 text-white/40 border border-white/5'}`}>
                  <Bell size={18} />
                </div>
                <div>
                  <p className="text-sm font-bold tracking-tight text-white">{setting.label}</p>
                  <p className="text-[10px] text-white/50 font-medium">{setting.desc}</p>
                </div>
              </div>
              <div className={`w-12 h-6 rounded-full p-1 transition-all duration-300 relative shadow-inner ${setting.active ? 'bg-primary' : 'bg-slate-700'}`}>
                <div className={`w-4 h-4 bg-white rounded-full shadow-lg transition-transform duration-300 ${setting.active ? 'translate-x-6' : 'translate-x-0'}`} />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-col items-center justify-center p-6 text-center space-y-2 opacity-30 grayscale pointer-events-none">
        <Info size={16} />
        <p className="text-[10px] uppercase font-bold tracking-widest">End of Notification Registry</p>
      </div>
    </div>
  );
}
