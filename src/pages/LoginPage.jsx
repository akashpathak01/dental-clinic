import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Activity, Eye, EyeOff, ArrowRight } from 'lucide-react';
import clinicLogo from '../assets/clinic-logo.png';

const DEMO_ACCOUNTS = [
  { role: 'Admin', email: 'admin@dental.com', color: 'bg-teal-500' },
  { role: 'Manager', email: 'manager@dental.com', color: 'bg-blue-500' },
  { role: 'Secretary', email: 'secretary@dental.com', color: 'bg-emerald-500' },
  { role: 'Dentist', email: 'dentist@dental.com', color: 'bg-purple-500' },
  { role: 'Assistant', email: 'assistant@dental.com', color: 'bg-cyan-500' },
  { role: 'Accountant', email: 'accountant@dental.com', color: 'bg-amber-500' },
];

export default function LoginPage() {
  const { login, error, setError } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    await new Promise(r => setTimeout(r, 600));
    const ok = login(email, password);
    setLoading(false);
    if (ok) navigate('/dashboard');
  };

  const quickLogin = async (demoEmail) => {
    setEmail(demoEmail);
    setPassword('pass123');
    setLoading(true);
    await new Promise(r => setTimeout(r, 400));
    const ok = login(demoEmail, 'pass123');
    if (!ok) login(demoEmail, 'admin123') && null;
    // Try admin password
    login(demoEmail === 'admin@dental.com' ? demoEmail : demoEmail, demoEmail === 'admin@dental.com' ? 'admin123' : 'pass123');
    setLoading(false);
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-secondary/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-3/4 left-1/2 w-64 h-64 bg-accent/8 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8 animate-fade-in">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-white shadow-lg shadow-primary/30 mb-4 overflow-hidden">
            <img src={clinicLogo} alt="Clinic Logo" className="w-full h-full object-cover" />
          </div>
          {/* <h1 className="text-3xl font-bold text-white font-heading">DentalERP</h1> */}
          <p className="text-slate-400 text-sm mt-1">Dr. Talal Al-Alawi Dental Center</p>
        </div>

        {/* Login Card */}
        <div className="bg-white/8 backdrop-blur-xl border border-white/10 rounded-3xl p-7 shadow-2xl animate-slide-in">
          <h2 className="text-xl font-bold text-white mb-1 font-heading">Welcome back</h2>
          <p className="text-slate-400 text-sm mb-6">Sign in to continue to your dashboard</p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1.5">Email / Username</label>
              <input
                type="email"
                value={email}
                onChange={e => { setEmail(e.target.value); setError(''); }}
                placeholder="your@email.com"
                required
                className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/15 text-white placeholder-slate-500 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 transition-all duration-200"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1.5">Password</label>
              <div className="relative">
                <input
                  type={showPass ? 'text' : 'password'}
                  value={password}
                  onChange={e => { setPassword(e.target.value); setError(''); }}
                  placeholder="••••••••"
                  required
                  className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/15 text-white placeholder-slate-500 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 transition-all duration-200 pr-12"
                />
                <button
                  type="button"
                  onClick={() => setShowPass(v => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white transition-colors"
                >
                  {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            {error && (
              <div className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-red-500/15 border border-red-500/20 text-red-300 text-sm animate-slide-down">
                <span>⚠</span> {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-gradient-teal text-white font-semibold text-sm hover:opacity-90 transition-all duration-200 shadow-lg shadow-primary/30 active:scale-98 disabled:opacity-60 mt-2"
            >
              {loading ? (
                <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>Sign In <ArrowRight size={16} /></>
              )}
            </button>
          </form>
        </div>

        {/* Demo accounts */}
        <div className="mt-5 animate-fade-in">
          <p className="text-slate-500 text-xs text-center mb-3">Quick demo login</p>
          <div className="grid grid-cols-3 gap-2">
            {DEMO_ACCOUNTS.map(acc => (
              <button
                key={acc.role}
                onClick={() => quickLogin(acc.email)}
                className="flex flex-col items-center gap-1.5 p-2.5 rounded-xl bg-white/6 border border-white/8 hover:bg-white/12 hover:border-white/15 transition-all duration-200 group"
              >
                <div className={`w-7 h-7 rounded-lg ${acc.color} flex items-center justify-center text-white text-xs font-bold group-hover:scale-110 transition-transform duration-200`}>
                  {acc.role[0]}
                </div>
                <span className="text-slate-400 text-xs font-medium group-hover:text-white transition-colors">{acc.role}</span>
              </button>
            ))}
          </div>
          <p className="text-slate-600 text-xs text-center mt-2">Password: admin123 (admin) / pass123 (others)</p>
        </div>
      </div>
    </div>
  );
}
