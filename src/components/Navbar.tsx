import React from 'react';
import {
  Radio,
  Sparkles,
  RefreshCw,
  Globe,
  UserCheck,
  Zap,
  Lock,
  ArrowLeftRight,
  LogOut,
} from 'lucide-react';
import { UserRole, LanguageCode } from '../types';
import { getTranslation } from '../i18n/translations';

interface NavbarProps {
  currentRole: UserRole;
  onRoleChange: (role: UserRole) => void;
  currentLanguage: LanguageCode;
  onLanguageChange: (lang: LanguageCode) => void;
  activeAlertsCount: number;
  onSimulateClick: (scenario: 'PIPE_BURST' | 'SEWER_OVERFLOW' | 'WATER_QUALITY_ALERT' | 'RESET') => void;
  onNavigateToAI: () => void;
  isSimulating: boolean;
  onOpenLoginModal: () => void;
  isAuthenticatedCouncil: boolean;
  onCouncilLogout: () => void;
  onReturnToGateway: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentRole,
  onRoleChange,
  currentLanguage,
  onLanguageChange,
  activeAlertsCount,
  onSimulateClick,
  onNavigateToAI,
  isSimulating,
  onOpenLoginModal,
  isAuthenticatedCouncil,
  onCouncilLogout,
  onReturnToGateway,
}) => {
  const isCitizenRole = currentRole === 'Citizen';
  const t = getTranslation(currentLanguage);

  const getLocalizedRoleName = (role: UserRole) => {
    if (role === 'Citizen') return t.citizenDesk;
    if (role === 'Council Management') {
      return currentLanguage === 'sn' ? 'Mukuru weKanzuru (CEO)' : currentLanguage === 'nd' ? 'Umphathi Womkhandlu' : 'Council Executive';
    }
    if (role === 'Water Officer') {
      return currentLanguage === 'sn' ? 'Mukuru weZvemvura' : currentLanguage === 'nd' ? 'Umphathi Wezamanzi' : 'Water & Civil Officer';
    }
    if (role === 'Finance Officer') {
      return currentLanguage === 'sn' ? 'Mukuru weZvemari' : currentLanguage === 'nd' ? 'Umphathi Wezemali' : 'Chief Financial Officer';
    }
    if (role === 'Administrator') {
      return currentLanguage === 'sn' ? 'Mutariri weSystem' : currentLanguage === 'nd' ? 'Umlawuli Wehlelo' : 'System Administrator';
    }
    return role;
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-800/80 bg-slate-950/90 backdrop-blur-md px-6 py-4 sm:px-8">
      <div className="flex items-center justify-between gap-4">
        {/* Left: Branding & Status Badge */}
        <div className="flex items-center gap-3.5">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-tr from-emerald-600 to-teal-500 shadow-md shadow-emerald-950/40">
            <Radio className="h-6 w-6 text-white animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2.5">
              <span className="text-2xl font-black tracking-tight text-white flex items-center gap-0.5 font-sans">
                <span>RD</span>
                <span className="text-emerald-400">Copilot</span>
              </span>
              <span className="rounded-md bg-emerald-500/10 px-2 py-0.5 text-xs font-semibold text-emerald-400 border border-emerald-500/20">
                {isCitizenRole ? t.citizenDesk : t.councilOps}
              </span>
            </div>
            <p className="hidden text-xs text-slate-400 sm:block">
              {t.brandTagline}
            </p>
          </div>
        </div>

        {/* Center: Quick Simulation & AI Quick-Launch (Visible for Council Staff) */}
        {!isCitizenRole && (
          <div className="hidden xl:flex items-center gap-2 bg-slate-900/90 p-1.5 rounded-2xl border border-slate-800">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 px-2 flex items-center gap-1.5">
              <Zap className="h-3.5 w-3.5 text-amber-400" />
              {t.liveTelemetry}
            </span>
            <button
              onClick={() => onSimulateClick('PIPE_BURST')}
              disabled={isSimulating}
              className="px-3 py-1.5 text-xs rounded-xl font-semibold bg-red-500/10 hover:bg-red-500/20 text-red-300 border border-red-500/30 transition-all cursor-pointer"
              title="Simulate Pipe Burst on Dzivare Trunk W-03 to W-04"
            >
              {t.pipeBurst}
            </button>
            <button
              onClick={() => onSimulateClick('SEWER_OVERFLOW')}
              disabled={isSimulating}
              className="px-3 py-1.5 text-xs rounded-xl font-semibold bg-amber-500/10 hover:bg-amber-500/20 text-amber-300 border border-amber-500/30 transition-all cursor-pointer"
              title="Simulate Sewer Overflow at Musana Manhole S-014"
            >
              {t.sewerOverflow}
            </button>
            <button
              onClick={() => onSimulateClick('WATER_QUALITY_ALERT')}
              disabled={isSimulating}
              className="px-3 py-1.5 text-xs rounded-xl font-semibold bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 transition-all cursor-pointer"
              title="Simulate Turbidity Spike at WQ-04"
            >
              {t.turbiditySpike}
            </button>
            <button
              onClick={() => onSimulateClick('RESET')}
              disabled={isSimulating}
              className="px-2.5 py-1.5 text-xs rounded-xl font-medium bg-slate-800 hover:bg-slate-700 text-slate-300 transition-all flex items-center gap-1 cursor-pointer"
              title="Reset telemetry to normal"
            >
              <RefreshCw className={`h-3 w-3 ${isSimulating ? 'animate-spin' : ''}`} />
              {t.reset}
            </button>
          </div>
        )}

        {/* Right: Controls & Role Switcher */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          {/* AI Attention Quick Trigger */}
          {!isCitizenRole && (
            <button
              onClick={onNavigateToAI}
              className="relative flex items-center gap-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 px-3.5 py-2 text-xs font-bold text-white shadow-md shadow-emerald-950/50 transition cursor-pointer"
            >
              <Sparkles className="h-4 w-4" />
              <span className="hidden md:inline">{t.askAIBtn}</span>
              <span className="md:hidden">{t.askAIBrief}</span>
              {activeAlertsCount > 0 && (
                <span className="flex h-4 min-w-4 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white px-1 animate-bounce">
                  {activeAlertsCount}
                </span>
              )}
            </button>
          )}

          {/* Language Switcher */}
          <div className="relative flex items-center rounded-xl bg-slate-900 border border-slate-800 px-2.5 py-1.5">
            <Globe className="h-4 w-4 text-slate-400 mr-2" />
            <select
              value={currentLanguage}
              onChange={(e) => onLanguageChange(e.target.value as LanguageCode)}
              aria-label="Select Application Language"
              className="bg-transparent text-xs text-slate-200 font-bold focus:outline-none cursor-pointer"
            >
              <option value="en" className="bg-slate-900 text-white">English (EN)</option>
              <option value="sn" className="bg-slate-900 text-white">ChiShona (SN)</option>
              <option value="nd" className="bg-slate-900 text-white">IsiNdebele (ND)</option>
            </select>
          </div>

          {/* Switch Portal / Return to Gateway */}
          <button
            onClick={onReturnToGateway}
            className="flex items-center gap-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 px-3 py-2 text-xs font-semibold text-slate-300 hover:text-white transition cursor-pointer"
            title="Switch between Council Management and Citizen Portals"
          >
            <ArrowLeftRight className="h-3.5 w-3.5 text-slate-400" />
            <span className="hidden sm:inline">{t.switchPortal}</span>
          </button>

          {/* Role Badging / Session Controls */}
          {isCitizenRole ? (
            <button
              onClick={onOpenLoginModal}
              className="flex items-center gap-1.5 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/30 px-3 py-2 text-xs font-bold text-emerald-300 transition cursor-pointer"
            >
              <Lock className="h-3.5 w-3.5 text-emerald-400" />
              <span className="hidden sm:inline">{t.staffLogin}</span>
              <span className="sm:hidden">Staff</span>
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <div className="flex items-center rounded-xl bg-slate-900 border border-slate-800 px-3 py-1.5">
                <UserCheck className="h-4 w-4 text-emerald-400 mr-2" />
                <span className="text-xs text-slate-200 font-bold max-w-[130px] sm:max-w-[160px] truncate">
                  {getLocalizedRoleName(currentRole)}
                </span>
              </div>
              <button
                onClick={onCouncilLogout}
                className="p-2 rounded-xl bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/20 transition cursor-pointer"
                title={t.lockSession}
              >
                <LogOut className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
