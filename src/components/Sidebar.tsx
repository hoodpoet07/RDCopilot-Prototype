import React from 'react';
import {
  LayoutDashboard,
  Sparkles,
  Droplets,
  MapPin,
  Banknote,
  Building2,
  FileCheck,
  BookOpen,
} from 'lucide-react';
import { LanguageCode } from '../types';
import { getTranslation } from '../i18n/translations';

export type NavTab =
  | 'dashboard'
  | 'ai-command'
  | 'water-iot'
  | 'gis-map'
  | 'finance'
  | 'civic-services'
  | 'audit'
  | 'architecture'
  | 'ussd'
  | 'whatsapp';

interface SidebarProps {
  activeTab: NavTab;
  onTabChange: (tab: NavTab) => void;
  activeAlertsCount: number;
  openRequestsCount: number;
  currentLanguage: LanguageCode;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  onTabChange,
  activeAlertsCount,
  openRequestsCount,
  currentLanguage,
}) => {
  const t = getTranslation(currentLanguage);

  // Council Management sidebar items ONLY (no public citizen channels here)
  const menuItems: Array<{
    id: NavTab;
    label: string;
    icon: React.ReactNode;
    badge?: number | string;
    badgeColor?: string;
    category: string;
  }> = [
    {
      id: 'dashboard',
      label: t.tabDashboard,
      icon: <LayoutDashboard className="h-4 w-4" />,
      category: t.catCoreOps,
    },
    {
      id: 'ai-command',
      label: t.tabAICommand,
      icon: <Sparkles className="h-4 w-4 text-emerald-400" />,
      badge: 'Flagship',
      badgeColor: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30',
      category: t.catCoreOps,
    },
    {
      id: 'water-iot',
      label: t.tabWaterIoT,
      icon: <Droplets className="h-4 w-4 text-cyan-400" />,
      badge: activeAlertsCount > 0 ? activeAlertsCount : undefined,
      badgeColor: 'bg-red-500 text-white',
      category: t.catInfraSpatial,
    },
    {
      id: 'gis-map',
      label: t.tabGISMap,
      icon: <MapPin className="h-4 w-4 text-teal-400" />,
      category: t.catInfraSpatial,
    },
    {
      id: 'finance',
      label: t.tabFinance,
      icon: <Banknote className="h-4 w-4 text-amber-400" />,
      category: t.catAdminRevenue,
    },
    {
      id: 'civic-services',
      label: t.tabCivicServices,
      icon: <Building2 className="h-4 w-4 text-indigo-400" />,
      badge: openRequestsCount > 0 ? openRequestsCount : undefined,
      badgeColor: 'bg-indigo-500/30 text-indigo-200',
      category: t.catAdminRevenue,
    },
    {
      id: 'audit',
      label: t.tabAudit,
      icon: <FileCheck className="h-4 w-4 text-purple-400" />,
      badge: 'Verified',
      badgeColor: 'bg-purple-500/20 text-purple-300 border-purple-500/30',
      category: t.catGovSecurity,
    },
    {
      id: 'architecture',
      label: t.tabSpecs,
      icon: <BookOpen className="h-4 w-4 text-slate-400" />,
      category: t.catGovSecurity,
    },
  ];

  const categories = Array.from(new Set(menuItems.map((i) => i.category)));

  return (
    <aside className="w-64 shrink-0 border-r border-slate-800/80 bg-slate-950/70 p-4 hidden md:flex flex-col justify-between overflow-y-auto">
      <div className="space-y-6">
        {categories.map((cat) => (
          <div key={cat}>
            <div className="px-3 pb-1.5 text-[11px] font-bold tracking-wider uppercase text-slate-400">
              {cat}
            </div>
            <div className="space-y-1">
              {menuItems
                .filter((item) => item.category === cat)
                .map((item) => {
                  const isActive = activeTab === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => onTabChange(item.id)}
                      className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-medium transition-all cursor-pointer ${
                        isActive
                          ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 shadow-sm font-semibold'
                          : 'text-slate-300 hover:bg-slate-900 hover:text-white'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        {item.icon}
                        <span>{item.label}</span>
                      </div>
                      {item.badge && (
                        <span
                          className={`text-[10px] px-2 py-0.5 rounded-full font-semibold border ${
                            item.badgeColor || 'bg-slate-800 text-slate-300 border-slate-700'
                          }`}
                        >
                          {item.badge}
                        </span>
                      )}
                    </button>
                  );
                })}
            </div>
          </div>
        ))}
      </div>

      <div className="pt-4 border-t border-slate-800/60 text-[11px] text-slate-400 space-y-1">
        <div className="flex items-center justify-between">
          <span>{t.telemetryActive}</span>
          <span className="text-emerald-400 font-mono font-bold">{t.online}</span>
        </div>
        <div className="flex items-center justify-between">
          <span>Wards</span>
          <span className="text-slate-300 font-mono">10 Wards</span>
        </div>
        <div className="flex items-center justify-between">
          <span>Ledger</span>
          <span className="text-purple-400 font-mono">SHA-256</span>
        </div>
      </div>
    </aside>
  );
};
