import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, LineChart, Line } from 'recharts';
import { FileText, Download, Filter, BarChart3, TrendingUp, PieChart as PieChartIcon } from 'lucide-react';
import { REVENUE_DATA, PROSTHESIS_STATS } from '../data/mockData';

export default function Reports() {
  const reports = [
    { title: 'Monthly Revenue Report', date: 'March 2026', type: 'Financial', icon: TrendingUp, color: 'text-primary', bg: 'bg-primary-50' },
    { title: 'Laboratory Case Analytics', date: 'Q1 2026', type: 'Operational', icon: BarChart3, color: 'text-secondary', bg: 'bg-orange-50' },
    { title: 'Employee Performance', date: 'March 2026', type: 'HR', icon: FileText, color: 'text-emerald-500', bg: 'bg-emerald-50' },
    { title: 'Expense Breakdown', date: 'March 2026', type: 'Financial', icon: PieChartIcon, color: 'text-secondary', bg: 'bg-orange-50' },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="section-title text-xl md:text-2xl">Reports & Analytics</h1>
          <p className="section-subtitle text-xs md:text-sm">Generate and download clinic performance reports</p>
        </div>
        <button className="btn-primary w-full sm:w-auto justify-center py-2 text-sm">
          <Download size={15} /> Export All Data
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {reports.map((report, i) => (
          <div key={i} className="card card-hover cursor-pointer group">
            <div className={`w-12 h-12 rounded-xl ${report.bg} flex items-center justify-center mb-4 transition-transform group-hover:scale-110`}>
              <report.icon size={24} className={report.color} />
            </div>
            <h3 className="font-semibold text-gray-800 text-sm mb-1">{report.title}</h3>
            <p className="text-xs text-gray-500 mb-4">{report.type} • {report.date}</p>
            <button className="text-primary text-xs font-semibold flex items-center gap-1 hover:underline">
              <Download size={12} /> Download PDF
            </button>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-semibold text-gray-800">Operational Growth</h3>
            <button className="btn-ghost btn-sm text-xs"><Filter size={12} /> Filter</button>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={REVENUE_DATA}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
              <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94a3b8' }} />
              <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94a3b8' }} />
              <Tooltip 
                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
              />
              <Legend verticalAlign="top" align="right" iconType="circle" />
              <Line type="monotone" dataKey="revenue" stroke="#2F5D90" strokeWidth={3} dot={{ r: 4, fill: '#2F5D90' }} activeDot={{ r: 6 }} />
              <Line type="monotone" dataKey="expenses" stroke="#F58220" strokeWidth={3} dot={{ r: 4, fill: '#F58220' }} activeDot={{ r: 6 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="card">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-semibold text-gray-800">Prosthesis Volume</h3>
            <button className="btn-ghost btn-sm text-xs"><Filter size={12} /> Filter</button>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={PROSTHESIS_STATS}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94a3b8' }} />
              <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94a3b8' }} />
              <Tooltip 
                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                cursor={{ fill: '#f8fafc' }}
              />
              <Bar dataKey="value" fill="#2F5D90" radius={[4, 4, 0, 0]} barSize={40} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
