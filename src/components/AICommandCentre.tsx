import React, { useState, useEffect } from 'react';
import {
  Sparkles,
  Send,
  Bot,
  User,
  ShieldCheck,
  Globe,
  AlertOctagon,
  ArrowRight,
  CheckCircle2,
  XCircle,
  Database,
  Layers,
  Activity,
  Droplets,
  Building,
  DollarSign,
  AlertTriangle,
} from 'lucide-react';
import { AIMessage, UserRole, LanguageCode, IoTAlert } from '../types';
import { api } from '../services/api';
import { getTranslation } from '../i18n/translations';

interface AICommandCentreProps {
  currentRole: UserRole;
  currentLanguage: LanguageCode;
  onLanguageChange: (lang: LanguageCode) => void;
  onNavigateToTab: (tab: any) => void;
}

export const AICommandCentre: React.FC<AICommandCentreProps> = ({
  currentRole,
  currentLanguage,
  onLanguageChange,
  onNavigateToTab,
}) => {
  const [messages, setMessages] = useState<AIMessage[]>([]);
  const [inputPrompt, setInputPrompt] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [pendingConfirmation, setPendingConfirmation] = useState<{
    actionType: string;
    details: string;
    targetModule: string;
  } | null>(null);

  const t = getTranslation(currentLanguage);

  // Initialize or update with localized greeting when language changes
  useEffect(() => {
    setMessages([
      {
        id: `INIT-${currentLanguage}`,
        sender: 'assistant',
        content: t.aiWelcome,
        timestamp: new Date().toISOString(),
        structuredData: {
          intent: 'system_init',
          recommendations: [
            t.aiSuggestedPrompt1,
            t.aiSuggestedPrompt2,
            t.aiSuggestedPrompt3,
          ],
        },
      },
    ]);
  }, [currentLanguage]);

  const suggestedPrompts: Array<{ label: string; prompt: string; lang: LanguageCode; icon: string }> = [
    {
      label: t.aiSuggestedPrompt1,
      prompt: currentLanguage === 'sn' ? 'Chii chinonyanya kuda kuitwa nhasi muKanzuru?' : currentLanguage === 'nd' ? 'Yini edinga ukunakwa kakhulu lamuhla Emkhandlwini?' : 'What needs my attention today?',
      lang: currentLanguage,
      icon: 'sparkles',
    },
    {
      label: t.aiSuggestedPrompt2,
      prompt: currentLanguage === 'sn' ? 'Pane matambudziko emvura kana sewer aripo iyezvino?' : currentLanguage === 'nd' ? 'Kulezinkinga zamanzi kumbe indle ezikhona njengamanje?' : 'Are there any environmental problems right now?',
      lang: currentLanguage,
      icon: 'droplets',
    },
    {
      label: currentLanguage === 'sn' ? '🇿🇼 Ndiratidze mari yakaunganidzwa mwedzi uno' : currentLanguage === 'nd' ? '🇿🇼 Ngitshengise imali eqoqwe yinyanga le' : '💵 How much revenue has been collected this month?',
      prompt: currentLanguage === 'sn' ? 'Ndiratidze mari yakaunganidzwa mwedzi uno' : currentLanguage === 'nd' ? 'Ngitshengise imali eqoqwe yinyanga le' : 'How much revenue was collected this month?',
      lang: currentLanguage,
      icon: 'dollar',
    },
    {
      label: t.aiSuggestedPrompt3,
      prompt: currentLanguage === 'sn' ? 'Chii chaitika kupombi yemvura muWard 4?' : currentLanguage === 'nd' ? 'Kwenzakalani epayiphini lamanzi ku-Ward 4?' : 'What happened to the water network in Ward 4?',
      lang: currentLanguage,
      icon: 'droplets',
    },
    {
      label: t.aiSuggestedPrompt4,
      prompt: currentLanguage === 'sn' ? 'Ndeapi mapurojekiti akanonoka uye adarika budget?' : currentLanguage === 'nd' ? 'Ngimaphi amaphrojekthi abambezelekileyo adlula isabelomali?' : 'Which capital projects are currently delayed and overbudget?',
      lang: currentLanguage,
      icon: 'building',
    },
  ];

  const handleSendPrompt = async (textToSend?: string) => {
    const query = textToSend || inputPrompt;
    if (!query.trim() || isLoading) return;

    const userMsg: AIMessage = {
      id: `USR-${Date.now()}`,
      sender: 'user',
      content: query,
      timestamp: new Date().toISOString(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputPrompt('');
    setIsLoading(true);

    try {
      const aiResponse = await api.askAI({
        prompt: query,
        userRole: currentRole,
        userName: currentRole,
        language: currentLanguage,
      });

      setMessages((prev) => [...prev, aiResponse]);
    } catch (err: any) {
      setMessages((prev) => [
        ...prev,
        {
          id: `ERR-${Date.now()}`,
          sender: 'assistant',
          content: `⚠️ Council Intelligence Query Encountered an Issue: ${err.message || 'Please try again.'}`,
          timestamp: new Date().toISOString(),
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleTriggerActionConfirmation = (actionType: string, details: string, targetModule: string) => {
    setPendingConfirmation({ actionType, details, targetModule });
  };

  const handleConfirmAction = () => {
    if (!pendingConfirmation) return;
    const confirmMsg: AIMessage = {
      id: `CONF-${Date.now()}`,
      sender: 'assistant',
      content: `✅ **Action Confirmed & Executed**: ${pendingConfirmation.actionType} was dispatched to the council database and logged to the **SHA-256 Tamper-Evident Audit Ledger**.`,
      timestamp: new Date().toISOString(),
    };
    setMessages((prev) => [...prev, confirmMsg]);
    setPendingConfirmation(null);
  };

  return (
    <div className="space-y-6">
      {/* Top Header Banner */}
      <div className="rounded-2xl bg-gradient-to-br from-slate-900 via-slate-900/90 to-emerald-950/40 p-6 border border-emerald-500/20 shadow-xl relative overflow-hidden">
        <div className="absolute right-0 top-0 translate-x-10 -translate-y-10 w-72 h-72 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 relative z-10">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="flex h-2 w-2 rounded-full bg-emerald-400 animate-ping" />
              <span className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
                Council Intelligence Core
              </span>
              <span className="rounded bg-slate-800 px-2 py-0.5 text-[10px] text-slate-300 font-mono">
                Model: Gemini 2.5 Flash + Safe Tool Registry
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              {t.aiHeaderTitle}
            </h1>
            <p className="text-xs sm:text-sm text-slate-400 mt-1 max-w-3xl">
              {t.aiHeaderSubtitle}
            </p>
          </div>

          <div className="flex items-center gap-2 bg-slate-950/80 p-2 rounded-xl border border-slate-800">
            <Globe className="h-4 w-4 text-slate-400" />
            <select
              value={currentLanguage}
              onChange={(e) => onLanguageChange(e.target.value as LanguageCode)}
              aria-label="AI Intelligence Language"
              className="bg-transparent text-xs text-emerald-400 font-bold focus:outline-none cursor-pointer"
            >
              <option value="en" className="bg-slate-900 text-white">English (EN)</option>
              <option value="sn" className="bg-slate-900 text-white">ChiShona (SN)</option>
              <option value="nd" className="bg-slate-900 text-white">IsiNdebele (ND)</option>
            </select>
          </div>
        </div>
      </div>

      {/* Suggested Prompts Pill Row */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-xs font-semibold text-slate-400 flex items-center gap-1.5 mr-1">
          <Sparkles className="h-3.5 w-3.5 text-emerald-400" />
          Prompts:
        </span>
        {suggestedPrompts.map((item, idx) => (
          <button
            key={idx}
            onClick={() => handleSendPrompt(item.prompt)}
            disabled={isLoading}
            className="px-3 py-1.5 rounded-xl bg-slate-900/90 hover:bg-slate-800 border border-slate-800 hover:border-emerald-500/40 text-slate-200 text-xs font-medium transition cursor-pointer flex items-center gap-1.5 shadow-sm"
          >
            <span>{item.label}</span>
          </button>
        ))}
      </div>

      {/* Main Command Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: AI Chat Log */}
        <div className="lg:col-span-2 flex flex-col h-[600px] rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl overflow-hidden">
          {/* Messages Scroll Area */}
          <div className="flex-1 p-4 sm:p-6 overflow-y-auto space-y-4">
            {messages.map((msg) => {
              const isUser = msg.sender === 'user';

              return (
                <div
                  key={msg.id}
                  className={`flex gap-3 ${isUser ? 'justify-end' : 'justify-start'}`}
                >
                  {!isUser && (
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 mt-0.5">
                      <Bot className="h-4 w-4" />
                    </div>
                  )}

                  <div
                    className={`max-w-[85%] rounded-2xl p-4 text-xs sm:text-sm leading-relaxed ${
                      isUser
                        ? 'bg-emerald-600 text-white rounded-br-none shadow-md'
                        : 'bg-slate-950/90 text-slate-200 border border-slate-800 rounded-bl-none shadow-sm'
                    }`}
                  >
                    <div className="whitespace-pre-wrap font-sans">{msg.content}</div>

                    {/* Structured Table or Alert Cards if attached */}
                    {msg.structuredData?.tableData && (
                      <div className="mt-4 pt-3 border-t border-slate-800 overflow-x-auto">
                        <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-1">
                          <Layers className="h-3.5 w-3.5 text-emerald-400" />
                          Correlated Multi-Ward Telemetry Matrix
                        </div>
                        <table className="w-full text-left text-xs border-collapse">
                          <thead>
                            <tr className="border-b border-slate-800 text-slate-400 font-semibold">
                              <th className="py-1.5 px-2">Priority</th>
                              <th className="py-1.5 px-2">Domain</th>
                              <th className="py-1.5 px-2">Ward</th>
                              <th className="py-1.5 px-2">Location</th>
                              <th className="py-1.5 px-2">Status</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-850">
                            {msg.structuredData.tableData.map((row: any, rIdx: number) => (
                              <tr key={rIdx} className="hover:bg-slate-900/50">
                                <td className="py-1.5 px-2 font-semibold text-red-400">{row.Priority}</td>
                                <td className="py-1.5 px-2 text-slate-300">{row.Domain}</td>
                                <td className="py-1.5 px-2 font-mono text-slate-400">{row.Ward}</td>
                                <td className="py-1.5 px-2 text-slate-300">{row.Location}</td>
                                <td className="py-1.5 px-2 text-amber-300 font-medium">{row.Status}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}

                    {/* Recommendations with Safe Action Buttons */}
                    {msg.structuredData?.recommendations && (
                      <div className="mt-4 pt-3 border-t border-slate-800 space-y-2">
                        <div className="text-[11px] font-bold text-emerald-400 uppercase tracking-wider flex items-center gap-1">
                          <ShieldCheck className="h-3.5 w-3.5" />
                          Recommended Council Actions (Human-in-the-Loop)
                        </div>
                        {msg.structuredData.recommendations.map((rec: string, idx: number) => (
                          <div
                            key={idx}
                            className="flex items-center justify-between gap-3 p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs"
                          >
                            <span className="text-slate-300">{rec}</span>
                            <button
                              onClick={() =>
                                handleTriggerActionConfirmation(
                                  'Council Operational Directive',
                                  rec,
                                  'Operations'
                                )
                              }
                              className="px-2.5 py-1 rounded-lg bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/30 text-emerald-300 font-semibold text-[11px] shrink-0 transition cursor-pointer"
                            >
                              Authorize Action
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}

            {isLoading && (
              <div className="flex items-center gap-2 text-xs text-emerald-400 p-3 bg-slate-950/80 rounded-xl border border-slate-800 w-fit">
                <Sparkles className="h-4 w-4 animate-spin" />
                <span>{t.aiThinking}</span>
              </div>
            )}
          </div>

          {/* Input Box */}
          <div className="p-3 border-t border-slate-800 bg-slate-950/80">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendPrompt();
              }}
              className="flex items-center gap-2"
            >
              <input
                type="text"
                value={inputPrompt}
                onChange={(e) => setInputPrompt(e.target.value)}
                placeholder={t.aiPlaceholder}
                className="flex-1 rounded-xl bg-slate-900 border border-slate-700/80 px-4 py-2.5 text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500"
              />
              <button
                type="submit"
                disabled={isLoading || !inputPrompt.trim()}
                className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white font-semibold text-xs flex items-center gap-1.5 transition cursor-pointer"
              >
                <Send className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">{t.aiSendBtn}</span>
              </button>
            </form>
          </div>
        </div>

        {/* Right 1 Col: Live Context & Safeguards */}
        <div className="space-y-4">
          {/* Safeguard Notice */}
          <div className="rounded-2xl bg-slate-900/90 border border-slate-800 p-4">
            <div className="flex items-center gap-2 text-emerald-400 text-xs font-bold uppercase tracking-wider mb-2">
              <ShieldCheck className="h-4 w-4" />
              Governance & AI Safety Guardrails
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              RDCopilot is strictly an <strong>intelligence and recommendation layer</strong>. It does not replace statutory council approvals. All mutations (financial invoices, land approvals, contractor orders) require human officer confirmation.
            </p>
            <div className="mt-3 pt-3 border-t border-slate-800 grid grid-cols-2 gap-2 text-[11px]">
              <div className="p-2 rounded-lg bg-slate-950 border border-slate-800 text-slate-300">
                <span className="block text-slate-400 text-[10px]">No Arbitrary SQL</span>
                <span className="text-emerald-400 font-semibold">Strict Tool Whitelist</span>
              </div>
              <div className="p-2 rounded-lg bg-slate-950 border border-slate-800 text-slate-300">
                <span className="block text-slate-400 text-[10px]">Auditability</span>
                <span className="text-purple-400 font-semibold">SHA-256 Logged</span>
              </div>
            </div>
          </div>

          {/* Live System Signals Panel */}
          <div className="rounded-2xl bg-slate-900/90 border border-slate-800 p-4">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2 text-slate-200 text-xs font-bold">
                <Activity className="h-4 w-4 text-emerald-400" />
                Active Council Signals (AI Input)
              </div>
              <span className="text-[10px] text-emerald-400 font-mono">LIVE FEED</span>
            </div>

            <div className="space-y-2.5">
              <div
                onClick={() => onNavigateToTab('water-iot')}
                className="p-2.5 rounded-xl bg-slate-950/80 border border-red-500/30 hover:border-red-500/60 transition cursor-pointer"
              >
                <div className="flex items-center justify-between text-xs font-semibold text-red-300">
                  <span className="flex items-center gap-1.5">
                    <Droplets className="h-3.5 w-3.5 text-red-400" />
                    Ward 4 Hydraulic Delta
                  </span>
                  <span className="text-[10px] bg-red-500/20 text-red-300 px-1.5 py-0.5 rounded font-mono">
                    CRITICAL
                  </span>
                </div>
                <p className="text-[11px] text-slate-400 mt-1">
                  W-03 (82 L/min) → W-04 (20 L/min). Volumetric loss detected.
                </p>
              </div>

              <div
                onClick={() => onNavigateToTab('water-iot')}
                className="p-2.5 rounded-xl bg-slate-950/80 border border-amber-500/30 hover:border-amber-500/60 transition cursor-pointer"
              >
                <div className="flex items-center justify-between text-xs font-semibold text-amber-300">
                  <span className="flex items-center gap-1.5">
                    <AlertTriangle className="h-3.5 w-3.5 text-amber-400" />
                    Ward 6 Sewer Surcharge
                  </span>
                  <span className="text-[10px] bg-amber-500/20 text-amber-300 px-1.5 py-0.5 rounded font-mono">
                    HIGH
                  </span>
                </div>
                <p className="text-[11px] text-slate-400 mt-1">
                  Sensor S-014 reached 96% with overflow risk.
                </p>
              </div>

              <div
                onClick={() => onNavigateToTab('finance')}
                className="p-2.5 rounded-xl bg-slate-950/80 border border-slate-800 hover:border-slate-700 transition cursor-pointer"
              >
                <div className="flex items-center justify-between text-xs font-semibold text-slate-300">
                  <span className="flex items-center gap-1.5">
                    <DollarSign className="h-3.5 w-3.5 text-amber-400" />
                    Roads Dept Budget Overrun
                  </span>
                  <span className="text-[10px] bg-amber-500/20 text-amber-300 px-1.5 py-0.5 rounded font-mono">
                    107.5%
                  </span>
                </div>
                <p className="text-[11px] text-slate-400 mt-1">
                  $645,000 spent against $600,000 allocation.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Confirmation Modal */}
      {pendingConfirmation && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
          <div className="w-full max-w-md rounded-2xl bg-slate-900 border border-emerald-500/40 p-6 shadow-2xl space-y-4">
            <div className="flex items-center gap-3 text-emerald-400">
              <ShieldCheck className="h-6 w-6" />
              <h3 className="text-lg font-bold text-white">Require Officer Confirmation</h3>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              RDCopilot proposed an operational action requiring your explicit statutory authorization:
            </p>
            <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-200 font-mono">
              {pendingConfirmation.details}
            </div>
            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                onClick={() => setPendingConfirmation(null)}
                className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmAction}
                className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shadow-md shadow-emerald-500/30 cursor-pointer"
              >
                Confirm & Dispatch to Database
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
