import React from 'react';
import { User, Lock, Bell, Database, Globe, Shield, CreditCard, HelpCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Settings() {
  const { user } = useAuth();

  const settingsGroups = [
    {
      title: 'Account Settings',
      items: [
        { icon: User, label: 'Profile Information', desc: 'Update your name, email and photo' },
        { icon: Lock, label: 'Password & Security', desc: 'Change password and enable 2FA' },
        { icon: Bell, label: 'Notifications', desc: 'Configure how you receive alerts' },
      ]
    },
    {
      title: 'Clinic Administration',
      items: [
        { icon: Database, label: 'Data Management', desc: 'Backup and export clinic data' },
        { icon: Globe, label: 'Branch Settings', desc: 'Manage branch locations and hours' },
        { icon: Shield, label: 'Role Permissions', desc: 'Define access for different user roles' },
      ]
    },
    {
      title: 'Preferences',
      items: [
        { icon: CreditCard, label: 'Subscription & Billing', desc: 'Manage your SaaS plan and invoices' },
        { icon: HelpCircle, label: 'Support & Help', desc: 'Access documentation and contact support' },
      ]
    }
  ];

  return (
    <div className="space-y-6 animate-fade-in max-w-4xl mx-auto">
      <div>
        <h1 className="section-title">Settings</h1>
        <p className="section-subtitle">Manage your account and platform configurations</p>
      </div>

      <div className="card flex items-center gap-6 bg-gradient-to-r from-primary to-accent text-white border-none shadow-lg shadow-teal-100/50">
        <div className="w-20 h-20 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center text-3xl font-bold border border-white/30">
          {user?.avatar}
        </div>
        <div>
          <h2 className="text-xl font-bold">{user?.name}</h2>
          <p className="text-white/80 text-sm font-medium capitalize">{user?.role} • {user?.branch}</p>
          <button className="mt-3 px-4 py-1.5 bg-white text-primary text-xs font-bold rounded-lg hover:bg-slate-50 transition-colors">
            Edit Profile
          </button>
        </div>
      </div>

      <div className="space-y-8 mt-8">
        {settingsGroups.map((group, i) => (
          <div key={i} className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400 ml-1">{group.title}</h3>
            <div className="grid grid-cols-1 gap-3">
              {group.items.map((item, j) => (
                <div key={j} className="card card-hover flex items-center gap-4 cursor-pointer">
                  <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400">
                    <item.icon size={20} />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-bold text-slate-800">{item.label}</p>
                    <p className="text-xs text-slate-500">{item.desc}</p>
                  </div>
                  <div className="text-slate-300">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      
      <div className="pt-6 pb-12 flex justify-center">
        <p className="text-xs text-slate-400">DentalERP v1.4.2 • Licensed to {user?.branch}</p>
      </div>
    </div>
  );
}
