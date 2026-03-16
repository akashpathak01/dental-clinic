import React, { useState, useRef, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { ROLE_NAV, BRANCHES } from '../data/mockData';
import * as Icons from 'lucide-react';
import clinicLogo from '../assets/clinic-logo.png';

const Icon = ({ name, size = 18, className = '' }) => {
  const LucideIcon = Icons[name];
  if (!LucideIcon) return null;
  return <LucideIcon size={size} className={className} />;
};

// Sidebar
function Sidebar({ collapsed, onToggle, mobileOpen, onMobileClose }) {
  const { user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const navItems = ROLE_NAV[user?.role] || [];

  const ROLE_BADGE_COLORS = {
    admin: 'bg-primary text-white',
    manager: 'bg-secondary text-white',
    secretary: 'bg-emerald-500 text-white',
    dentist: 'bg-purple-500 text-white',
    assistant: 'bg-cyan-500 text-white',
    accountant: 'bg-amber-500 text-white',
  };

  return (
    <>
      {/* Mobile Overlay */}
      {mobileOpen && (
        <div 
          className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-40 lg:hidden transition-opacity duration-300"
          onClick={onMobileClose}
        />
      )}

      <aside
        className={`fixed top-0 left-0 h-full bg-sidebar z-50 flex flex-col transition-all duration-300 
          ${mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
          ${collapsed ? 'lg:w-16' : 'lg:w-64'} w-64`}
      >
        {/* Logo */}
        <div className="flex items-center gap-3 px-4 py-5 border-b border-white/10">
          <div className="w-9 h-9 rounded-xl bg-white flex items-center justify-center flex-shrink-0 overflow-hidden">
            <img src={clinicLogo} alt="Logo" className="w-full h-full object-cover" />
          </div>
          <div className={`${collapsed ? 'lg:hidden' : 'block'} animate-fade-in`}>
            <p className="text-white font-bold text-sm font-heading">DentalERP</p>
            <p className="text-slate-400 text-[10px] leading-tight">Dr. Talal Al-Alawi Dental Center</p>
          </div>
          <button
            onClick={onToggle}
            className="hidden lg:flex ml-auto text-slate-400 hover:text-white transition-colors p-1 rounded-lg hover:bg-white/10"
          >
            <Icon name={collapsed ? 'ChevronRight' : 'ChevronLeft'} size={16} />
          </button>
          <button
            onClick={onMobileClose}
            className="lg:hidden ml-auto text-slate-400 hover:text-white transition-colors p-1 rounded-lg hover:bg-white/10"
          >
            <Icon name="X" size={18} />
          </button>
        </div>

        {/* User info */}
        <div className={`${collapsed ? 'lg:hidden' : 'block'} px-4 py-3 border-b border-white/10 animate-fade-in`}>
          <div className="flex items-center gap-3">
            <div className={`w-9 h-9 rounded-xl flex items-center justify-center text-xs font-bold flex-shrink-0 ${ROLE_BADGE_COLORS[user?.role] || 'bg-gray-500 text-white'}`}>
              {user?.avatar}
            </div>
            <div className="min-w-0">
              <p className="text-white text-xs font-semibold truncate">{user?.name}</p>
              <p className="text-slate-400 text-xs capitalize">{user?.role}</p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto scrollbar-hide py-3 px-2">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <button
                key={item.path}
                onClick={() => {
                  navigate(item.path);
                  if (window.innerWidth < 1024) onMobileClose();
                }}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 mb-0.5 group ${
                  isActive
                    ? 'bg-primary text-white shadow-lg shadow-primary/30'
                    : 'text-slate-400 hover:bg-white/8 hover:text-white'
                }`}
                title={collapsed ? item.label : ''}
              >
                <span className={`flex-shrink-0 transition-transform duration-200 group-hover:scale-110 ${isActive ? 'text-white' : ''}`}>
                  <Icon name={item.icon} size={18} />
                </span>
                <span className={`${collapsed ? 'lg:hidden' : 'block'} animate-fade-in truncate`}>{item.label}</span>
                {!collapsed && isActive && (
                  <span className="ml-auto w-1.5 h-1.5 rounded-full bg-white/70 lg:block hidden" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Bottom */}
        <div className="px-2 py-3 border-t border-white/10">
          <button
            onClick={() => {
              navigate('/settings');
              if (window.innerWidth < 1024) onMobileClose();
            }}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-slate-400 hover:bg-white/8 hover:text-white transition-all duration-200 mb-0.5"
          >
            <Icon name="Settings" size={18} />
            <span className={`${collapsed ? 'lg:hidden' : 'block'}`}>Settings</span>
          </button>
        </div>
      </aside>
    </>
  );
}

// Topbar
function Topbar({ sidebarCollapsed, onMenuToggle }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [branch, setBranch] = useState(user?.branch || BRANCHES[0]);
  const [showProfile, setShowProfile] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [search, setSearch] = useState('');
  const dropdownRef = useRef(null);
  const notifRef = useRef(null);

  useEffect(() => {
    function handler(e) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) setShowProfile(false);
      if (notifRef.current && !notifRef.current.contains(e.target)) setShowNotifications(false);
    }
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const lMargin = sidebarCollapsed ? 'lg:ml-16' : 'lg:ml-64';

  const notifications = [
    { id: 1, text: "Lab case PT-001 is ready for pickup", time: "2 min ago", icon: 'FlaskConical', color: 'text-primary' },
    { id: 2, text: "Dr. Khalid's license expires in 30 days", time: "1 hour ago", icon: 'AlertTriangle', color: 'text-warning' },
    { id: 3, text: "Leave request from Fatima Hassan", time: "3 hours ago", icon: 'ClipboardList', color: 'text-secondary' },
    { id: 4, text: "Monthly report is available", time: "Yesterday", icon: 'BarChart3', color: 'text-success' },
  ];

  return (
    <header className={`fixed top-0 right-0 ${lMargin} left-0 h-16 bg-white/90 backdrop-blur-md border-b border-gray-100 z-30 flex items-center px-4 md:px-5 gap-2 md:gap-4 transition-all duration-300`}>
      <button
        onClick={onMenuToggle}
        className="lg:hidden p-1.5 text-gray-500 hover:bg-gray-100 rounded-lg flex-shrink-0"
      >
        <Icon name="Menu" size={18} />
      </button>

      {/* Branch selector */}
      <div className="hidden sm:flex items-center gap-2">
        <Icon name="MapPin" size={15} className="text-primary flex-shrink-0" />
        <select
          value={branch}
          onChange={e => setBranch(e.target.value)}
          className="text-sm font-medium text-gray-700 bg-transparent border-none outline-none cursor-pointer appearance-none pr-5"
          style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%230EA5A4'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'%3E%3C/path%3E%3C/svg%3E\")", backgroundRepeat: 'no-repeat', backgroundPosition: 'right 0px center', backgroundSize: '14px' }}
        >
          {BRANCHES.map(b => <option key={b}>{b}</option>)}
        </select>
      </div>

      <div className="hidden sm:block h-5 w-px bg-gray-200" />

      {/* Search */}
      <div className="relative flex-1 max-w-[120px] sm:max-w-sm">
        <Icon name="Search" size={14} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400" />
        <input
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Search..."
          className="w-full pl-8 pr-3 py-1.5 text-xs sm:text-sm rounded-xl border border-gray-200 bg-gray-50/70 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary focus:bg-white transition-all duration-200 placeholder-gray-400"
        />
      </div>

      <div className="flex items-center gap-1 md:gap-2 ml-auto">
        {/* Notifications */}
        <div className="relative" ref={notifRef}>
          <button
            onClick={() => setShowNotifications(v => !v)}
            className="btn-icon relative hover:bg-gray-100 p-2"
          >
            <Icon name="Bell" size={18} className="text-gray-600" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-danger border border-white" />
          </button>
          {showNotifications && (
            <div className="absolute right-0 top-12 w-[280px] sm:w-80 bg-white rounded-2xl shadow-lg border border-gray-100 animate-slide-down overflow-hidden">
              <div className="px-4 py-3 border-b border-gray-100 flex items-center justify-between">
                <p className="font-semibold text-gray-800 text-sm">Notifications</p>
                <span className="badge badge-primary text-[10px]">4 new</span>
              </div>
              <div className="divide-y divide-gray-50 max-h-72 overflow-y-auto">
                {notifications.map(n => (
                  <div key={n.id} className="flex items-start gap-3 px-4 py-3 hover:bg-gray-50 transition-colors cursor-pointer">
                    <div className={`mt-0.5 ${n.color}`}>
                      <Icon name={n.icon} size={16} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-gray-700 leading-snug">{n.text}</p>
                      <p className="text-xs text-gray-400 mt-0.5">{n.time}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="px-4 py-2.5 border-t border-gray-100 text-center">
                <button className="text-xs text-primary font-medium hover:underline">View all</button>
              </div>
            </div>
          )}
        </div>

        {/* Profile */}
        <div className="relative" ref={dropdownRef}>
          <button
            onClick={() => setShowProfile(v => !v)}
            className="flex items-center gap-2 md:gap-2.5 pl-2 pr-2 md:pr-3 py-1.5 rounded-xl hover:bg-gray-100 transition-all duration-200"
          >
            <div className="w-8 h-8 rounded-xl bg-gradient-teal flex items-center justify-center text-white text-xs font-bold">
              {user?.avatar}
            </div>
            <div className="hidden md:block text-left">
              <p className="text-sm font-semibold text-gray-800 leading-none">{user?.name?.split(' ')[0]}</p>
              <p className="text-xs text-gray-500 capitalize">{user?.role}</p>
            </div>
            <Icon name="ChevronDown" size={14} className={`text-gray-400 transition-transform duration-200 ${showProfile ? 'rotate-180' : ''}`} />
          </button>
          {showProfile && (
            <div className="absolute right-0 top-12 w-48 sm:w-52 bg-white rounded-2xl shadow-lg border border-gray-100 animate-slide-down overflow-hidden">
              <div className="px-4 py-3 border-b border-gray-100">
                <p className="font-semibold text-gray-800 text-sm">{user?.name}</p>
                <p className="text-xs text-gray-500 capitalize truncate">{user?.role} • {user?.branch}</p>
              </div>
              {[
                { label: 'Profile', icon: 'User', action: () => navigate('/settings', { state: { openModal: 'profile' } }) },
                { label: 'Change Password', icon: 'Lock', action: () => navigate('/settings', { state: { openModal: 'security' } }) },
              ].map(item => (
                <button
                  key={item.label}
                  onClick={() => { item.action(); setShowProfile(false); }}
                  className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 transition-colors text-left"
                >
                  <Icon name={item.icon} size={15} className="text-gray-400" />
                  {item.label}
                </button>
              ))}
              <div className="border-t border-gray-100">
                <button
                  onClick={() => { logout(); navigate('/login'); }}
                  className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-danger hover:bg-red-50 transition-colors text-left"
                >
                  <Icon name="LogOut" size={15} className="text-danger" />
                  Logout
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

// Main Layout
export default function Layout({ children }) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background flex overflow-x-hidden">
      <Sidebar 
        collapsed={collapsed} 
        onToggle={() => setCollapsed(v => !v)} 
        mobileOpen={mobileOpen}
        onMobileClose={() => setMobileOpen(false)}
      />
      <div className={`flex-1 flex flex-col transition-all duration-300 
        ${collapsed ? 'lg:ml-16' : 'lg:ml-64'} ml-0
      `}>
        <Topbar 
          sidebarCollapsed={collapsed} 
          onMenuToggle={() => setMobileOpen(true)}
        />
        <main className="flex-1 mt-16 p-3 md:p-5 overflow-x-hidden animate-fade-in">
          {children}
        </main>
      </div>
    </div>
  );
}
