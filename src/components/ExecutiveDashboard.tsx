import React from 'react';
import {
  DollarSign,
  TrendingUp,
  AlertOctagon,
  Droplets,
  Building,
  CheckCircle2,
  Clock,
  ArrowUpRight,
  Sparkles,
  Smartphone,
  MessageSquare,
  Radio,
  FileText,
  AlertTriangle,
} from 'lucide-react';
import { DashboardSummary, UserRole, LanguageCode } from '../types';
import { getTranslation } from '../i18n/translations';

interface ExecutiveDashboardProps {
  summary: DashboardSummary | null;
  currentRole: UserRole;
  onNavigateToTab: (tab: any) => void;
  onRunSimulation: (scenario: any) => void;
  currentLanguage: LanguageCode;
}

export const ExecutiveDashboard: React.FC<ExecutiveDashboardProps> = ({
  summary,
  currentRole,
  onNavigateToTab,
  onRunSimulation,
  currentLanguage,
}) => {
  const t = getTranslation(currentLanguage);

  if (!summary) {
    return (
      <div className="flex h-64 items-center justify-center text-slate-400">
        <div className="flex items-center gap-2">
          <div className="h-5 w-5 animate-spin rounded-full border-2 border-emerald-500 border-t-transparent" />
          <span>Loading Council Executive Overview...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <div className="rounded-2xl bg-gradient-to-r from-slate-900 via-slate-900/90 to-emerald-950/40 p-6 border border-slate-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-400">
            <span className="flex h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            {t.dashHeaderBadge}
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mt-1">
            {t.dashTitle}
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            {t.dashSubtitle}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => onNavigateToTab('ai-command')}
            className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold text-xs shadow-lg shadow-emerald-500/20 flex items-center gap-2 transition cursor-pointer"
          >
            <Sparkles className="h-4 w-4" />
            <span>{t.tabAICommand}</span>
          </button>
        </div>
      </div>

      {/* Primary KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Revenue */}
        <div
          onClick={() => onNavigateToTab('finance')}
          className="rounded-2xl bg-slate-900/90 border border-slate-800 p-5 hover:border-emerald-500/40 transition cursor-pointer shadow-sm relative overflow-hidden group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400">{t.kpiRevenueCollected}</span>
            <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-400 group-hover:scale-110 transition">
              <DollarSign className="h-4 w-4" />
            </div>
          </div>
          <div className="mt-3">
            <div className="text-2xl font-bold text-white tracking-tight">
              ${summary.totalRevenueUSD.toLocaleString()}
            </div>
            <div className="mt-1 flex items-center justify-between text-xs text-slate-400">
              <span>{t.kpiRevenueTarget}: ${summary.targetRevenueUSD.toLocaleString()}</span>
              <span className="font-semibold text-emerald-400">{summary.collectionRatePercent}%</span>
            </div>
            <div className="mt-2 h-1.5 w-full rounded-full bg-slate-800 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-emerald-500 to-teal-400 rounded-full"
                style={{ width: `${Math.min(100, summary.collectionRatePercent)}%` }}
              />
            </div>
          </div>
        </div>

        {/* Budget Utilization */}
        <div
          onClick={() => onNavigateToTab('finance')}
          className="rounded-2xl bg-slate-900/90 border border-slate-800 p-5 hover:border-amber-500/40 transition cursor-pointer shadow-sm relative overflow-hidden group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400">{t.kpiExpenditure}</span>
            <div className="p-2 rounded-xl bg-amber-500/10 text-amber-400 group-hover:scale-110 transition">
              <TrendingUp className="h-4 w-4" />
            </div>
          </div>
          <div className="mt-3">
            <div className="text-2xl font-bold text-white tracking-tight">
              ${summary.totalExpenditureUSD.toLocaleString()}
            </div>
            <div className="mt-1 flex items-center justify-between text-xs text-slate-400">
              <span>{t.kpiBudget}: ${summary.totalBudgetUSD.toLocaleString()}</span>
              <span className="font-semibold text-amber-400">{summary.budgetUtilizationPercent}%</span>
            </div>
            <div className="mt-2 h-1.5 w-full rounded-full bg-slate-800 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-amber-500 to-orange-400 rounded-full"
                style={{ width: `${Math.min(100, summary.budgetUtilizationPercent)}%` }}
              />
            </div>
          </div>
        </div>

        {/* IoT Infrastructure Telemetry */}
        <div
          onClick={() => onNavigateToTab('water-iot')}
          className="rounded-2xl bg-slate-900/90 border border-slate-800 p-5 hover:border-cyan-500/40 transition cursor-pointer shadow-sm relative overflow-hidden group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400">{t.kpiActiveSensors}</span>
            <div className="p-2 rounded-xl bg-cyan-500/10 text-cyan-400 group-hover:scale-110 transition">
              <Radio className="h-4 w-4" />
            </div>
          </div>
          <div className="mt-3">
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-bold text-white tracking-tight">
                {summary.onlineSensorsCount}/{summary.totalSensorsCount}
              </span>
              <span className="text-xs text-emerald-400 font-semibold">{t.online}</span>
            </div>
            <div className="mt-2 flex items-center gap-2 text-xs">
              {summary.criticalAlertsCount > 0 ? (
                <span className="px-2 py-0.5 rounded bg-red-500/20 text-red-300 border border-red-500/30 font-semibold flex items-center gap-1">
                  <AlertOctagon className="h-3 w-3" />
                  {summary.criticalAlertsCount} {t.kpiCriticalAlerts}
                </span>
              ) : (
                <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-semibold">
                  {t.online}
                </span>
              )}
              {summary.warningAlertsCount > 0 && (
                <span className="px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 font-semibold">
                  {summary.warningAlertsCount} Warning
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Citizen Engagement Requests */}
        <div
          onClick={() => onNavigateToTab('civic-services')}
          className="rounded-2xl bg-slate-900/90 border border-slate-800 p-5 hover:border-indigo-500/40 transition cursor-pointer shadow-sm relative overflow-hidden group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400">{t.kpiOpenTickets}</span>
            <div className="p-2 rounded-xl bg-indigo-500/10 text-indigo-400 group-hover:scale-110 transition">
              <MessageSquare className="h-4 w-4" />
            </div>
          </div>
          <div className="mt-3">
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-bold text-white tracking-tight">
                {summary.openCitizenIssues}
              </span>
              <span className="text-xs text-slate-400">{t.kpiOpenTickets}</span>
            </div>
            <div className="mt-1 flex items-center gap-2 text-[11px] text-slate-400">
              <span className="flex items-center gap-1 text-orange-400">
                <Smartphone className="h-3 w-3" /> USSD
              </span>
              <span>•</span>
              <span className="flex items-center gap-1 text-green-400">
                <MessageSquare className="h-3 w-3" /> WhatsApp
              </span>
              <span>•</span>
              <span className="text-indigo-300">Web</span>
            </div>
          </div>
        </div>
      </div>

      {/* AI PRIORITIES: What Needs Attention Today */}
      <div className="rounded-2xl bg-slate-900/90 border border-emerald-500/30 p-6 shadow-lg">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-slate-800">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-400">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white tracking-tight">
                {t.prioritiesTitle}
              </h2>
              <p className="text-xs text-slate-400">
                {t.prioritiesSubtitle}
              </p>
            </div>
          </div>

          <button
            onClick={() => onNavigateToTab('ai-command')}
            className="text-xs font-semibold text-emerald-400 hover:text-emerald-300 flex items-center gap-1 cursor-pointer"
          >
            <span>{t.tabAICommand}</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="mt-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {summary.todayPriorities.map((item) => {
            const isCrit = item.level === 'CRITICAL';
            const isHigh = item.level === 'HIGH';

            return (
              <div
                key={item.id}
                onClick={() => {
                  if (item.actionableLink.includes('water')) onNavigateToTab('water-iot');
                  else if (item.actionableLink.includes('finance')) onNavigateToTab('finance');
                  else if (item.actionableLink.includes('land')) onNavigateToTab('civic-services');
                  else if (item.actionableLink.includes('projects')) onNavigateToTab('civic-services');
                }}
                className={`rounded-xl p-4 border transition-all cursor-pointer ${
                  isCrit
                    ? 'bg-red-950/20 border-red-500/40 hover:border-red-500/70'
                    : isHigh
                    ? 'bg-amber-950/20 border-amber-500/40 hover:border-amber-500/70'
                    : 'bg-slate-950/60 border-slate-800 hover:border-slate-700'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span
                    className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border ${
                      isCrit
                        ? 'bg-red-500/20 text-red-300 border-red-500/30'
                        : isHigh
                        ? 'bg-amber-500/20 text-amber-300 border-amber-500/30'
                        : 'bg-slate-800 text-slate-300 border-slate-700'
                    }`}
                  >
                    {isCrit ? t.priorityP1 : isHigh ? t.priorityP2 : t.priorityP3}
                  </span>
                  <span className="text-[11px] text-slate-400 font-medium">
                    {item.ward > 0 ? `Ward ${item.ward}` : 'Council-Wide'}
                  </span>
                </div>

                <h3 className="text-sm font-bold text-white line-clamp-1">{item.title}</h3>
                <p className="text-xs text-slate-300 mt-1.5 line-clamp-2 leading-relaxed">
                  {item.description}
                </p>

                <div className="mt-3 pt-2 border-t border-slate-800/80 flex items-center justify-between text-[11px]">
                  <span className="text-slate-400 truncate max-w-[170px]">{item.department}</span>
                  <span className="text-emerald-400 font-semibold flex items-center gap-0.5">
                    {t.viewWater} <ArrowUpRight className="h-3 w-3" />
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Quick Interactive Jump Links */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <button
          onClick={() => onNavigateToTab('gis-map')}
          className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 hover:border-teal-500/40 text-left transition cursor-pointer"
        >
          <div className="flex items-center gap-2 text-teal-400 mb-1">
            <Droplets className="h-4 w-4" />
            <span className="text-xs font-bold uppercase tracking-wider">{t.tabGISMap}</span>
          </div>
          <p className="text-xs text-slate-300">Spatial telemetry across 10 wards</p>
        </button>

        <button
          onClick={() => onNavigateToTab('water-iot')}
          className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 hover:border-cyan-500/40 text-left transition cursor-pointer"
        >
          <div className="flex items-center gap-2 text-cyan-400 mb-1">
            <Radio className="h-4 w-4" />
            <span className="text-xs font-bold uppercase tracking-wider">{t.tabWaterIoT}</span>
          </div>
          <p className="text-xs text-slate-300">Hydraulic differential sensors & leaks</p>
        </button>

        <button
          onClick={() => onNavigateToTab('finance')}
          className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 hover:border-amber-500/40 text-left transition cursor-pointer"
        >
          <div className="flex items-center gap-2 text-amber-400 mb-1">
            <DollarSign className="h-4 w-4" />
            <span className="text-xs font-bold uppercase tracking-wider">{t.tabFinance}</span>
          </div>
          <p className="text-xs text-slate-300">Rates, departmental budget & ledgers</p>
        </button>

        <button
          onClick={() => onNavigateToTab('audit')}
          className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 hover:border-purple-500/40 text-left transition cursor-pointer"
        >
          <div className="flex items-center gap-2 text-purple-400 mb-1">
            <FileText className="h-4 w-4" />
            <span className="text-xs font-bold uppercase tracking-wider">{t.tabAudit}</span>
          </div>
          <p className="text-xs text-slate-300">SHA-256 tamper-evident ledger</p>
        </button>
      </div>
    </div>
  );
};
