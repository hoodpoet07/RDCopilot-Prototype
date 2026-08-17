import React, { useState } from 'react';
import {
  ShieldAlert,
  Lock,
  User,
  KeyRound,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  Building2,
  Eye,
  EyeOff,
} from 'lucide-react';
import { UserRole } from '../types';

interface CouncilLoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginSuccess: (role: UserRole) => void;
}

export const CouncilLoginModal: React.FC<CouncilLoginModalProps> = ({
  isOpen,
  onClose,
  onLoginSuccess,
}) => {
  const [selectedRole, setSelectedRole] = useState<UserRole>('Council Management');
  const [username, setUsername] = useState('admin.mazowe');
  const [passcode, setPasscode] = useState('••••••••');
  const [showPassword, setShowPassword] = useState(false);
  const [isAuthenticating, setIsAuthenticating] = useState(false);

  if (!isOpen) return null;

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsAuthenticating(true);

    setTimeout(() => {
      setIsAuthenticating(false);
      onLoginSuccess(selectedRole);
      onClose();
    }, 600);
  };

  const roles: Array<{ role: UserRole; title: string; desc: string; badge: string }> = [
    {
      role: 'Council Management',
      title: 'Council Executive / CEO',
      desc: 'Full operational control, fiscal dashboards, GIS telemetry, and AI command center.',
      badge: 'Executive',
    },
    {
      role: 'Water Officer',
      title: 'Water & Infrastructure Officer',
      desc: 'Pressure sensors, burst pipe simulations, hydraulic telemetry, and repair dispatch.',
      badge: 'Engineering',
    },
    {
      role: 'Finance Officer',
      title: 'Chief Financial Officer',
      desc: 'Revenue collections, budget allocations, EcoCash reconciliations, and billing ledgers.',
      badge: 'Treasury',
    },
    {
      role: 'Administrator',
      title: 'System & Security Administrator',
      desc: 'Immutable SHA-256 blockchain audit logs, procurement integrity, and tamper verification.',
      badge: 'Super Admin',
    },
    {
      role: 'Project Manager',
      title: 'Capital Works & Land Project Manager',
      desc: 'Infrastructure projects, contractor SLA tracking, and land parcel allocations.',
      badge: 'Operations',
    },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
      <div className="relative w-full max-w-lg rounded-3xl bg-slate-900 border border-slate-800 p-6 sm:p-8 shadow-2xl space-y-6">
        {/* Header */}
        <div className="flex items-start justify-between border-b border-slate-800 pb-4">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
              <Lock className="h-6 w-6" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white tracking-tight">Council Security & Access Portal</h2>
              <p className="text-xs text-slate-400">Restricted municipal staff authentication & clearance</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white text-xs font-bold px-2 py-1 rounded-lg bg-slate-800 cursor-pointer"
          >
            ✕
          </button>
        </div>

        {/* Role Picker */}
        <div className="space-y-2">
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-400">
            Select Staff Clearance Level
          </label>
          <div className="grid grid-cols-1 gap-2 max-h-48 overflow-y-auto pr-1">
            {roles.map((r) => (
              <button
                key={r.role}
                type="button"
                onClick={() => {
                  setSelectedRole(r.role);
                  if (r.role === 'Council Management') setUsername('admin.mazowe');
                  else if (r.role === 'Water Officer') setUsername('eng.chaminuka');
                  else if (r.role === 'Finance Officer') setUsername('cfo.revenue');
                  else if (r.role === 'Project Manager') setUsername('projects.lead');
                  else setUsername('sec.auditor');
                }}
                className={`p-3 rounded-2xl border text-left transition flex items-start justify-between gap-3 cursor-pointer ${
                  selectedRole === r.role
                    ? 'bg-emerald-500/10 border-emerald-500/40 shadow-sm'
                    : 'bg-slate-950 border-slate-800/80 hover:border-slate-700'
                }`}
              >
                <div>
                  <div className="text-xs font-bold text-white flex items-center gap-2">
                    <span>{r.title}</span>
                    <span className="text-[9px] px-1.5 py-0.5 rounded bg-slate-800 text-slate-300 font-mono">
                      {r.badge}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-400 mt-0.5">{r.desc}</p>
                </div>
                <div
                  className={`h-4 w-4 rounded-full border flex items-center justify-center shrink-0 mt-0.5 ${
                    selectedRole === r.role ? 'border-emerald-400 bg-emerald-400' : 'border-slate-600'
                  }`}
                >
                  {selectedRole === r.role && <div className="h-1.5 w-1.5 rounded-full bg-slate-950" />}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Credentials Form */}
        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">Council Staff ID / Email</label>
            <div className="relative">
              <User className="h-4 w-4 text-slate-400 absolute left-3 top-3" />
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
                className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white text-xs font-mono focus:outline-none focus:border-emerald-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">Security Passcode / Token</label>
            <div className="relative">
              <KeyRound className="h-4 w-4 text-slate-400 absolute left-3 top-3" />
              <input
                type={showPassword ? 'text' : 'password'}
                value={passcode}
                onChange={(e) => setPasscode(e.target.value)}
                required
                className="w-full pl-9 pr-9 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white text-xs font-mono focus:outline-none focus:border-emerald-500"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-3 text-slate-400 hover:text-white cursor-pointer"
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>

          <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between text-[11px] text-slate-400">
            <span className="flex items-center gap-1 text-emerald-400">
              <ShieldCheck className="h-3.5 w-3.5" />
              SHA-256 Audit Logged
            </span>
            <span>Security Zone: Mazowe RDC Internal</span>
          </div>

          <button
            type="submit"
            disabled={isAuthenticating}
            className="w-full py-3 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white text-xs font-bold transition flex items-center justify-center gap-2 shadow-lg shadow-emerald-950/50 cursor-pointer disabled:opacity-50"
          >
            <span>{isAuthenticating ? 'Authenticating Clearance...' : `Sign In as ${selectedRole}`}</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </form>
      </div>
    </div>
  );
};
