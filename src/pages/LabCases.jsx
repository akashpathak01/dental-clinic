import React, { useState } from 'react';
import { LAB_CASES, LABS } from '../data/mockData';
import { useAuth } from '../context/AuthContext';
import { Search, Filter, Download, Eye, Edit2, Trash2, CheckCircle, FlaskConical, Plus } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

function StatusBadge({ status }) {
  const map = {
    'Pending': 'badge-warning',
    'In Progress': 'badge-info',
    'Sent to Lab': 'badge-primary',
    'Delivered': 'badge-success',
    'Completed': 'badge-success',
  };
  return <span className={`badge ${map[status] || 'badge-gray'}`}>{status}</span>;
}

function PayBadge({ status }) {
  return <span className={`badge ${status === 'Paid' ? 'badge-success' : 'badge-danger'}`}>{status}</span>;
}

function ViewModal({ caseItem, onClose }) {
  if (!caseItem) return null;
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content max-w-lg" onClick={e => e.stopPropagation()}>
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-primary-50 flex items-center justify-center">
              <FlaskConical size={16} className="text-primary" />
            </div>
            <div>
              <h2 className="font-bold text-gray-800 text-base">Lab Case Details</h2>
              <p className="text-xs text-gray-500">{caseItem.patientNumber}</p>
            </div>
          </div>
          <button onClick={onClose} className="btn-icon text-gray-400 hover:text-gray-600">✕</button>
        </div>
        <div className="px-6 py-4 space-y-3">
          {[
            ['Patient', caseItem.patientName],
            ['Patient Number', caseItem.patientNumber],
            ['Teeth Number', caseItem.teethNumber],
            ['Prosthesis', caseItem.prosthesis],
            ['Laboratory', caseItem.lab],
            ['Branch', caseItem.branch],
            ['Created', caseItem.createdAt],
            ['Pickup Date', caseItem.pickupDate || '—'],
            ['Delivery Date', caseItem.deliveryDate || '—'],
          ].map(([k, v]) => (
            <div key={k} className="flex gap-3">
              <span className="text-sm text-gray-500 w-32 flex-shrink-0">{k}</span>
              <span className="text-sm font-medium text-gray-800">{v}</span>
            </div>
          ))}
          <div className="flex gap-3">
            <span className="text-sm text-gray-500 w-32">Status</span>
            <StatusBadge status={caseItem.status} />
          </div>
          <div className="flex gap-3">
            <span className="text-sm text-gray-500 w-32">Payment</span>
            <PayBadge status={caseItem.paymentStatus} />
          </div>
          {caseItem.notes && (
            <div className="flex gap-3">
              <span className="text-sm text-gray-500 w-32">Notes</span>
              <span className="text-sm text-gray-700">{caseItem.notes}</span>
            </div>
          )}
        </div>
        <div className="px-6 py-4 border-t border-gray-100 flex justify-end">
          <button onClick={onClose} className="btn-outline">Close</button>
        </div>
      </div>
    </div>
  );
}

export default function LabCases() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [payFilter, setPayFilter] = useState('All');
  const [viewItem, setViewItem] = useState(null);
  const [cases, setCases] = useState(LAB_CASES);

  const statuses = ['All', 'Pending', 'In Progress', 'Sent to Lab', 'Delivered', 'Completed'];
  const payStatuses = ['All', 'Paid', 'Unpaid'];

  const filtered = cases.filter(c => {
    const matchSearch = !search || c.patientName.toLowerCase().includes(search.toLowerCase()) || c.patientNumber.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === 'All' || c.status === statusFilter;
    const matchPay = payFilter === 'All' || c.paymentStatus === payFilter;
    return matchSearch && matchStatus && matchPay;
  });

  const canEdit = ['admin', 'manager', 'secretary'].includes(user?.role);
  const canMarkPaid = ['admin', 'manager', 'accountant'].includes(user?.role);

  const markPaid = (id) => {
    setCases(prev => prev.map(c => c.id === id ? { ...c, paymentStatus: 'Paid' } : c));
  };

  const deleteCase = (id) => {
    if (confirm('Delete this lab case?')) {
      setCases(prev => prev.filter(c => c.id !== id));
    }
  };

  return (
    <div className="space-y-5 animate-fade-in">
      {viewItem && <ViewModal caseItem={viewItem} onClose={() => setViewItem(null)} />}

      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="section-title">Lab Cases</h1>
          <p className="section-subtitle">{filtered.length} cases found</p>
        </div>
        <div className="flex gap-2">
          {canEdit && (
            <button onClick={() => navigate('/add-lab-case')} className="btn-primary">
              <Plus size={15} /> Add Case
            </button>
          )}
          <button className="btn-outline gap-2">
            <Download size={15} /> Export
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="card flex flex-wrap gap-3">
        <div className="relative flex-1 min-w-48">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search patient name or number..."
            className="input pl-9"
          />
        </div>
        <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)} className="select w-auto">
          {statuses.map(s => <option key={s}>{s}</option>)}
        </select>
        <select value={payFilter} onChange={e => setPayFilter(e.target.value)} className="select w-auto">
          {payStatuses.map(s => <option key={s}>{s}</option>)}
        </select>
      </div>

      {/* Table */}
      <div className="card p-0 overflow-hidden">
        <div className="table-wrapper">
          <table className="table">
            <thead>
              <tr>
                <th>Patient #</th>
                <th>Patient Name</th>
                <th>Teeth No.</th>
                <th>Prosthesis</th>
                <th>Laboratory</th>
                <th>Status</th>
                <th>Payment</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 && (
                <tr><td colSpan={8} className="text-center text-gray-400 py-10">No cases found</td></tr>
              )}
              {filtered.map(c => (
                <tr key={c.id}>
                  <td className="font-mono text-xs font-medium text-primary">{c.patientNumber}</td>
                  <td className="font-medium text-gray-800">{c.patientName}</td>
                  <td className="text-gray-600 text-xs">{c.teethNumber}</td>
                  <td>
                    <span className="badge badge-gray">{c.prosthesis}</span>
                  </td>
                  <td className="text-gray-600 text-xs">{c.lab}</td>
                  <td><StatusBadge status={c.status} /></td>
                  <td><PayBadge status={c.paymentStatus} /></td>
                  <td>
                    <div className="flex items-center gap-1">
                      <button onClick={() => setViewItem(c)} className="btn-icon w-7 h-7 rounded-lg text-gray-500 hover:text-primary hover:bg-primary-50" title="View">
                        <Eye size={14} />
                      </button>
                      {canEdit && (
                        <>
                          <button className="btn-icon w-7 h-7 rounded-lg text-gray-500 hover:text-secondary hover:bg-blue-50" title="Edit">
                            <Edit2 size={14} />
                          </button>
                          <button onClick={() => deleteCase(c.id)} className="btn-icon w-7 h-7 rounded-lg text-gray-500 hover:text-danger hover:bg-red-50" title="Delete">
                            <Trash2 size={14} />
                          </button>
                        </>
                      )}
                      {canMarkPaid && c.paymentStatus === 'Unpaid' && (
                        <button onClick={() => markPaid(c.id)} className="btn-icon w-7 h-7 rounded-lg text-gray-500 hover:text-success hover:bg-emerald-50" title="Mark Paid">
                          <CheckCircle size={14} />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
