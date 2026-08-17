import React, { useState } from 'react';
import {
  Building2,
  Users,
  ShieldCheck,
  Smartphone,
  MessageSquare,
  Lock,
  ArrowRight,
  Radio,
  Globe,
  CheckCircle2,
} from 'lucide-react';
import { UserRole, LanguageCode } from '../types';
import { getTranslation } from '../i18n/translations';

interface PortalGatewayProps {
  onSelectCouncil: (role: UserRole) => void;
  onSelectCitizenChannel: (channel: 'whatsapp' | 'ussd' | 'web') => void;
  currentLanguage: LanguageCode;
  onLanguageChange: (lang: LanguageCode) => void;
}

export const PortalGateway: React.FC<PortalGatewayProps> = ({
  onSelectCouncil,
  onSelectCitizenChannel,
  currentLanguage,
  onLanguageChange,
}) => {
  const [selectedRole, setSelectedRole] = useState<UserRole>('Council Management');
  const [isAuthenticating, setIsAuthenticating] = useState(false);
  const t = getTranslation(currentLanguage);

  const councilRoles: Array<{
    role: UserRole;
    title: string;
    desc: string;
    badge: string;
    icon: string;
  }> = [
    {
      role: 'Council Management',
      title:
        currentLanguage === 'sn'
          ? 'Mukuru weKanzuru / CEO'
          : currentLanguage === 'nd'
          ? 'Umphathi Womkhandlu / CEO'
          : 'Council Executive / CEO',
      desc:
        currentLanguage === 'sn'
          ? 'Kutonga mabasa ese ekanzuru, kubvumidza mabhajeti, kuongorora masensa, neGIS.'
          : currentLanguage === 'nd'
          ? 'Ukuphatha yonke imisebenzi yomkhandlu, ukuvumela izabelomali, le-GIS.'
          : 'Full operational control, executive AI briefing, budget approvals, and GIS telemetry.',
      badge: 'Executive',
      icon: '👑',
    },
    {
      role: 'Water Officer',
      title:
        currentLanguage === 'sn'
          ? 'Injeniyan yeZvemvura neZvivakwa'
          : currentLanguage === 'nd'
          ? 'Injiniyela Wezamanzi Lezakhiwo'
          : 'Water & Civil Infrastructure',
      desc:
        currentLanguage === 'sn'
          ? 'Kuongorora masensa emvura, pombi dzaputika, sewer, nepombi dzemadhiramu.'
          : currentLanguage === 'nd'
          ? 'Ukuhlola izinzwa zamanzi, amapayipi aphukileyo, indle, lempompi.'
          : 'Hydraulic sensors, burst pipe differential monitoring, pump telemetry, and work orders.',
      badge: 'Engineering',
      icon: '💧',
    },
    {
      role: 'Finance Officer',
      title:
        currentLanguage === 'sn'
          ? 'Mukuru weZvemari neHutsinye (CFO)'
          : currentLanguage === 'nd'
          ? 'Umphathi Wezemali Lomcebo (CFO)'
          : 'Chief Financial Officer & Treasury',
      desc:
        currentLanguage === 'sn'
          ? 'Mari yemitero inopinda, bhajeti yedhipatimendi, EcoCash, nezvikwereti.'
          : currentLanguage === 'nd'
          ? 'Imali yentela engenayo, isabelomali somnyango, i-EcoCash, lezikweletu.'
          : 'Revenue collections, department budgets, EcoCash reconcilement, and billing ledgers.',
      badge: 'Treasury',
      icon: '💳',
    },
    {
      role: 'Administrator',
      title:
        currentLanguage === 'sn'
          ? 'Mutariri weChengetedzo neSystem'
          : currentLanguage === 'nd'
          ? 'Umlawuli Wezokuphepha Lehlelo'
          : 'Security & System Administrator',
      desc:
        currentLanguage === 'sn'
          ? 'Zvinyorwa zveSHA-256 blockchain, mvumo dzevashandi, neutano hwehurongwa.'
          : currentLanguage === 'nd'
          ? 'Amarekhodi e-SHA-256 blockchain, izimvume zabasebenzi, lokusebenza kohlelo.'
          : 'Immutable SHA-256 blockchain audit trail, user access roles, and system health.',
      badge: 'Super Admin',
      icon: '🛡️',
    },
    {
      role: 'Project Manager',
      title:
        currentLanguage === 'sn'
          ? 'Mabasa eKuvaka neMinda'
          : currentLanguage === 'nd'
          ? 'Imisebenzi Yokwakha Lomhlaba'
          : 'Capital Works & Spatial Land',
      desc:
        currentLanguage === 'sn'
          ? 'Mapurojekiti emigwagwa, makondirakiti, nekugoverwa kweminda muGIS.'
          : currentLanguage === 'nd'
          ? 'Amaphrojekthi emigwaqo, osonkontileka, lokwabiwa komhlaba ku-GIS.'
          : 'Infrastructure projects, contractor SLA tracking, and GIS land parcel allocations.',
      badge: 'Operations',
      icon: '🗺️',
    },
  ];

  const handleCouncilLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsAuthenticating(true);
    setTimeout(() => {
      setIsAuthenticating(false);
      onSelectCouncil(selectedRole);
    }, 450);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col justify-between selection:bg-emerald-500 selection:text-white">
      {/* Top Taller Header */}
      <header className="w-full border-b border-slate-800/80 bg-slate-950/90 backdrop-blur-md px-6 py-5 sm:px-8">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3.5">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-tr from-emerald-600 to-teal-500 shadow-lg shadow-emerald-950/50">
              <Radio className="h-6 w-6 text-white animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-2xl font-black tracking-tight text-white font-sans">
                  RD<span className="text-emerald-400">Copilot</span>
                </span>
                <span className="rounded-md bg-emerald-500/10 px-2 py-0.5 text-xs font-semibold text-emerald-400 border border-emerald-500/20">
                  {t.councilOps}
                </span>
              </div>
              <p className="text-xs text-slate-400">
                {t.brandTagline}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Language Selector */}
            <div className="flex items-center rounded-xl bg-slate-900 border border-slate-800 px-3 py-1.5 shadow-sm">
              <Globe className="h-4 w-4 text-slate-400 mr-2" />
              <select
                value={currentLanguage}
                onChange={(e) => onLanguageChange(e.target.value as LanguageCode)}
                aria-label="Select System Language"
                className="bg-transparent text-xs text-slate-200 font-bold focus:outline-none cursor-pointer"
              >
                <option value="en" className="bg-slate-900 text-white">English (EN)</option>
                <option value="sn" className="bg-slate-900 text-white">ChiShona (SN)</option>
                <option value="nd" className="bg-slate-900 text-white">IsiNdebele (ND)</option>
              </select>
            </div>
          </div>
        </div>
      </header>

      {/* Main Gateway Interface */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-6 sm:p-8 lg:p-12 flex flex-col justify-center">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold mb-3">
            <ShieldCheck className="h-3.5 w-3.5" />
            <span>{t.gatewayBadge}</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            {t.gatewayTitle}
          </h1>
          <p className="mt-2 text-sm text-slate-400">
            {t.gatewaySubtitle}
          </p>
        </div>

        {/* Two Core Options */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto w-full">
          {/* Card 1: Council Management */}
          <div className="rounded-3xl border border-slate-800 bg-slate-900/90 p-6 sm:p-8 flex flex-col justify-between shadow-2xl relative overflow-hidden group hover:border-slate-700 transition-all">
            <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-15 transition-opacity">
              <Building2 className="h-32 w-32 text-emerald-400" />
            </div>

            <div className="relative z-10 space-y-5">
              <div className="flex items-center justify-between">
                <div className="p-3 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-400">
                  <Building2 className="h-7 w-7" />
                </div>
                <span className="text-xs px-2.5 py-1 rounded-full font-bold bg-slate-800 text-slate-300 border border-slate-700">
                  {t.councilCardBadge}
                </span>
              </div>

              <div>
                <h2 className="text-xl font-bold text-white tracking-tight">
                  {t.councilCardTitle}
                </h2>
                <p className="text-xs text-slate-400 mt-1">
                  {t.councilCardDesc}
                </p>
              </div>

              {/* Role Selection */}
              <form onSubmit={handleCouncilLogin} className="space-y-4 pt-2">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                    {t.selectRoleLabel}
                  </label>
                  <div className="space-y-2">
                    {councilRoles.map((r) => {
                      const isSelected = selectedRole === r.role;
                      return (
                        <div
                          key={r.role}
                          onClick={() => setSelectedRole(r.role)}
                          className={`p-3 rounded-xl border transition-all cursor-pointer flex items-center justify-between ${
                            isSelected
                              ? 'bg-emerald-500/15 border-emerald-500/50 text-white shadow-sm'
                              : 'bg-slate-950/60 border-slate-800/80 text-slate-300 hover:bg-slate-800/60'
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <span className="text-lg">{r.icon}</span>
                            <div>
                              <div className="text-xs font-bold text-slate-100 flex items-center gap-2">
                                {r.title}
                                <span className="text-[10px] px-1.5 py-0.5 rounded font-mono bg-slate-800 text-slate-300">
                                  {r.badge}
                                </span>
                              </div>
                              <div className="text-[11px] text-slate-400 line-clamp-1">{r.desc}</div>
                            </div>
                          </div>
                          {isSelected && <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />}
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={isAuthenticating}
                    className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold text-sm shadow-lg shadow-emerald-950/50 transition flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Lock className="h-4 w-4" />
                    <span>{isAuthenticating ? t.authenticatingBtn : t.enterWorkspaceBtn}</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </form>
            </div>
          </div>

          {/* Card 2: Citizen Civic Access */}
          <div className="rounded-3xl border border-slate-800 bg-slate-900/90 p-6 sm:p-8 flex flex-col justify-between shadow-2xl relative overflow-hidden group hover:border-slate-700 transition-all">
            <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-15 transition-opacity">
              <Users className="h-32 w-32 text-teal-400" />
            </div>

            <div className="relative z-10 space-y-5">
              <div className="flex items-center justify-between">
                <div className="p-3 rounded-2xl bg-teal-500/15 border border-teal-500/30 text-teal-400">
                  <Users className="h-7 w-7" />
                </div>
                <span className="text-xs px-2.5 py-1 rounded-full font-bold bg-teal-500/10 text-teal-300 border border-teal-500/20">
                  {t.citizenCardBadge}
                </span>
              </div>

              <div>
                <h2 className="text-xl font-bold text-white tracking-tight">
                  {t.citizenCardTitle}
                </h2>
                <p className="text-xs text-slate-400 mt-1">
                  {t.citizenCardDesc}
                </p>
              </div>

              {/* Citizen Channel Selector */}
              <div className="space-y-3 pt-2">
                <div className="text-xs font-semibold text-slate-300 mb-2">
                  {t.selectChannelLabel}
                </div>

                {/* Option A: WhatsApp Simulator */}
                <div
                  onClick={() => onSelectCitizenChannel('whatsapp')}
                  className="p-4 rounded-2xl border border-green-500/30 bg-green-500/5 hover:bg-green-500/15 transition-all cursor-pointer flex items-center justify-between group/item"
                >
                  <div className="flex items-center gap-3.5">
                    <div className="p-3 rounded-xl bg-green-500/20 text-green-400">
                      <MessageSquare className="h-6 w-6" />
                    </div>
                    <div>
                      <div className="text-sm font-bold text-white flex items-center gap-2">
                        {t.whatsappTitle}
                        <span className="text-[10px] px-1.5 py-0.5 rounded bg-green-500/20 text-green-300 font-semibold">
                          Meta API
                        </span>
                      </div>
                      <div className="text-xs text-slate-400 mt-0.5">
                        {t.whatsappDesc}
                      </div>
                    </div>
                  </div>
                  <ArrowRight className="h-5 w-5 text-green-400 group-hover/item:translate-x-1 transition-transform shrink-0" />
                </div>

                {/* Option B: USSD Simulator */}
                <div
                  onClick={() => onSelectCitizenChannel('ussd')}
                  className="p-4 rounded-2xl border border-orange-500/30 bg-orange-500/5 hover:bg-orange-500/15 transition-all cursor-pointer flex items-center justify-between group/item"
                >
                  <div className="flex items-center gap-3.5">
                    <div className="p-3 rounded-xl bg-orange-500/20 text-orange-400">
                      <Smartphone className="h-6 w-6" />
                    </div>
                    <div>
                      <div className="text-sm font-bold text-white flex items-center gap-2">
                        {t.ussdTitle}
                        <span className="text-[10px] px-1.5 py-0.5 rounded bg-orange-500/20 text-orange-300 font-semibold font-mono">
                          Zero-Data
                        </span>
                      </div>
                      <div className="text-xs text-slate-400 mt-0.5">
                        {t.ussdDesc}
                      </div>
                    </div>
                  </div>
                  <ArrowRight className="h-5 w-5 text-orange-400 group-hover/item:translate-x-1 transition-transform shrink-0" />
                </div>

                {/* Option C: Web Citizen Portal */}
                <div
                  onClick={() => onSelectCitizenChannel('web')}
                  className="p-4 rounded-2xl border border-slate-800 bg-slate-950/60 hover:bg-slate-800/80 transition-all cursor-pointer flex items-center justify-between group/item"
                >
                  <div className="flex items-center gap-3.5">
                    <div className="p-3 rounded-xl bg-slate-800 text-slate-300">
                      <Globe className="h-6 w-6" />
                    </div>
                    <div>
                      <div className="text-sm font-bold text-white">
                        {t.webDeskTitle}
                      </div>
                      <div className="text-xs text-slate-400 mt-0.5">
                        {t.webDeskDesc}
                      </div>
                    </div>
                  </div>
                  <ArrowRight className="h-5 w-5 text-slate-400 group-hover/item:translate-x-1 transition-transform shrink-0" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer Operating Telemetry Bar */}
      <footer className="w-full border-t border-slate-800/80 bg-slate-950/80 px-6 py-4">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4 text-xs text-slate-400">
          <div className="flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span className="font-semibold text-slate-300">{t.footerNetwork}</span>
          </div>

          <div className="text-slate-400">
            {t.footerPowered}
          </div>
        </div>
      </footer>
    </div>
  );
};
