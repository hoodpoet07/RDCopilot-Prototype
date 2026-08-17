import React, { useState, useEffect } from 'react';
import {
  Smartphone,
  PhoneCall,
  PhoneOff,
  RotateCcw,
  Send,
  Zap,
  CheckCircle2,
  ShieldCheck,
  Globe,
  Radio,
  FileCheck,
} from 'lucide-react';
import { api } from '../services/api';
import { LanguageCode } from '../types';
import { getTranslation } from '../i18n/translations';

interface USSDSimulatorProps {
  currentLanguage?: LanguageCode;
  onServiceCreated?: () => void;
  onPaymentCompleted?: () => void;
}

export const USSDSimulator: React.FC<USSDSimulatorProps> = ({
  currentLanguage = 'en' as LanguageCode,
  onServiceCreated,
  onPaymentCompleted,
}) => {
  const activeLang: LanguageCode = currentLanguage || 'en';
  const t = getTranslation(activeLang);
  
  const getInitialScreenText = (lang: LanguageCode) => {
    if (lang === 'sn') {
      return 'RDCOPILOT KANZURU YEMATUNHU\nBaya *719# kutanga session';
    } else if (lang === 'nd') {
      return 'RDCOPILOT UMKHANDLU WEZIGABA\nQofa *719# ukuze uqalise';
    }
    return 'RDCOPILOT RURAL DISTRICT COUNCIL\nDial *719# to begin session';
  };

  const [screenText, setScreenText] = useState(getInitialScreenText(activeLang));
  const [dialerInput, setDialerInput] = useState('*719#');
  const [isSessionActive, setIsSessionActive] = useState(false);
  const [sessionState, setSessionState] = useState<any>({ step: 'MAIN_MENU', data: { language: activeLang } });
  const [isLoading, setIsLoading] = useState(false);
  const [lastAuditNotice, setLastAuditNotice] = useState<string | null>(null);

  // Update initial screen when language changes and session is idle
  useEffect(() => {
    if (!isSessionActive) {
      setScreenText(getInitialScreenText(activeLang));
      setSessionState({ step: 'MAIN_MENU', data: { language: activeLang } });
    }
  }, [activeLang, isSessionActive]);

  const startOrSendUSSD = async (inputVal: string) => {
    if (!inputVal.trim() || isLoading) return;
    setIsLoading(true);

    try {
      const response = await api.sendUSSD({
        sessionId: 'USSD-SIM-01',
        input: inputVal,
        sessionState: { ...sessionState, data: { ...sessionState.data, language: currentLanguage } },
        language: currentLanguage,
      });

      setScreenText(response.text);
      setSessionState(response.sessionState);
      setIsSessionActive(!response.isSessionEnd);
      setDialerInput('');

      if (response.createdRequest) {
        setLastAuditNotice(`Service Ticket #${response.createdRequest.id} created in Ward ${response.createdRequest.ward}`);
        if (onServiceCreated) onServiceCreated();
      }

      if (response.paymentResult) {
        setLastAuditNotice(`Payment Ref #${response.paymentResult.reference} verified via SHA-256 Ledger (Hash: ${response.paymentResult.auditHash?.slice(0, 16)}...)`);
        if (onPaymentCompleted) onPaymentCompleted();
      }
    } catch (err: any) {
      setScreenText(`Session Error: ${err.message || 'Connection lost'}`);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeypadPress = (val: string) => {
    setDialerInput((prev) => prev + val);
  };

  const handleClear = () => {
    setDialerInput('');
  };

  const handleEndCall = () => {
    setIsSessionActive(false);
    setSessionState({ step: 'MAIN_MENU', data: { language: activeLang } });
    setScreenText(getInitialScreenText(activeLang));
    setDialerInput('*719#');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="rounded-2xl bg-gradient-to-r from-slate-900 via-slate-900 to-orange-950/40 p-6 border border-slate-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-orange-400">
            <Smartphone className="h-4 w-4" />
            Inclusive Citizen Gateway • Low-Bandwidth / 2G USSD
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mt-1">
            USSD Interactive Simulator (*719#)
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-2xl">
            {currentLanguage === 'sn'
              ? 'Inobatsira vagari vekumaruwa vane mafoni madiki (2G/GSM) asina internet kubhadhara mutero weKanzuru neEcoCash/InnBucks, kuongorora zvikwereti, uye kumhan\'ara pombi dzedhaka nemakomba emumigwagwa.'
              : currentLanguage === 'nd'
              ? 'Inceda izakhamizi zasemaphandleni ezisebenzisa omakhalekhukhwini abancane (2G/GSM) abangelayo i-internet ukubhadala imibhadalo yomkhandlu nge-EcoCash/InnBucks, ukuhlola izikweletu, lokubika amapayipi aphukileyo lemigwaqo eyonakeleyo.'
              : 'Empowers rural citizens on basic feature phones (2G/GSM) without internet data to pay council bills via EcoCash/InnBucks, check rate balances, and lodge water & road faults.'}
          </p>
        </div>

        {/* Quick Test Shortcuts */}
        <div className="flex flex-wrap items-center gap-2 bg-slate-950 p-2 rounded-xl border border-slate-800">
          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider px-1">
            One-Click Tests:
          </span>
          <button
            onClick={() => {
              setDialerInput('*719#');
              startOrSendUSSD('*719#');
            }}
            className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-orange-500/20 text-orange-300 border border-orange-500/30 hover:bg-orange-500/30 cursor-pointer"
          >
            Dial *719#
          </button>
          <button
            onClick={async () => {
              await startOrSendUSSD('1');
            }}
            className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-slate-800 text-slate-200 hover:bg-slate-700 cursor-pointer"
          >
            1. {currentLanguage === 'sn' ? 'Bhadhara' : currentLanguage === 'nd' ? 'Bhadala' : 'Pay Bill'}
          </button>
          <button
            onClick={async () => {
              await startOrSendUSSD('4');
            }}
            className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-slate-800 text-slate-200 hover:bg-slate-700 cursor-pointer"
          >
            4. {currentLanguage === 'sn' ? 'Mvura' : currentLanguage === 'nd' ? 'Amanzi' : 'Water Issue'}
          </button>
        </div>
      </div>

      {lastAuditNotice && (
        <div className="p-4 rounded-xl bg-purple-950/40 border border-purple-500/40 text-purple-200 text-xs font-medium flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-purple-400" />
            <span>{lastAuditNotice}</span>
          </div>
          <button onClick={() => setLastAuditNotice(null)} className="text-slate-400 hover:text-white cursor-pointer">
            ✕
          </button>
        </div>
      )}

      {/* Handset Frame & Workflow Explainer */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left 5 Cols: Handset Graphic Simulator */}
        <div className="lg:col-span-5 flex justify-center">
          <div className="w-80 rounded-[36px] bg-gradient-to-b from-slate-800 to-slate-950 p-5 shadow-2xl border-4 border-slate-700 shadow-orange-950/20">
            {/* Phone Earpiece */}
            <div className="mx-auto h-1.5 w-16 rounded-full bg-slate-600 mb-4" />

            {/* Monochrome / Backlit Screen */}
            <div className="rounded-2xl bg-[#98b898] p-4 shadow-inner border-2 border-[#7a9a7a] min-h-[220px] flex flex-col justify-between font-mono text-slate-900">
              <div className="flex justify-between items-center text-[10px] font-bold border-b border-[#7a9a7a] pb-1 mb-2">
                <span>Econet / NetOne</span>
                <span className="flex items-center gap-1">
                  <Radio className="h-2.5 w-2.5 animate-pulse" /> 2G GSM
                </span>
              </div>

              <div className="whitespace-pre-wrap text-xs font-bold leading-snug flex-1">
                {isLoading ? (currentLanguage === 'sn' ? 'Kutumira Chikumbiro cheUSSD...\nMirai zvishoma...' : currentLanguage === 'nd' ? 'Kuthunyelwa Isicelo se-USSD...\nManelani kancane...' : 'Sending USSD Request...\nPlease wait...') : screenText}
              </div>

              <div className="mt-2 pt-1 border-t border-[#7a9a7a] flex justify-between items-center text-[10px]">
                <span>RDCopilot USSD Gateway</span>
                <span>*719#</span>
              </div>
            </div>

            {/* Input Dial Bar */}
            <div className="mt-3 flex items-center gap-2">
              <input
                type="text"
                value={dialerInput}
                onChange={(e) => setDialerInput(e.target.value)}
                placeholder={currentLanguage === 'sn' ? 'Nyora sarudzo (senge 1)...' : currentLanguage === 'nd' ? 'Faka okukhethileyo (njenge 1)...' : 'Enter choice (e.g. 1)...'}
                className="flex-1 rounded-xl bg-slate-900 border border-slate-700 px-3 py-2 text-center text-sm font-mono font-bold text-white focus:outline-none focus:border-orange-500"
              />
              <button
                onClick={() => startOrSendUSSD(dialerInput)}
                disabled={isLoading || !dialerInput.trim()}
                className="px-3 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition flex items-center gap-1 cursor-pointer"
              >
                <Send className="h-3.5 w-3.5" />
                <span>Send</span>
              </button>
            </div>

            {/* Keypad Grid */}
            <div className="mt-4 grid grid-cols-3 gap-2">
              {['1', '2', '3', '4', '5', '6', '7', '8', '9', '*', '0', '#'].map((key) => (
                <button
                  key={key}
                  onClick={() => handleKeypadPress(key)}
                  className="h-10 rounded-xl bg-slate-800/90 hover:bg-slate-700 active:bg-slate-600 text-white font-bold text-sm shadow border border-slate-700 transition cursor-pointer flex flex-col items-center justify-center"
                >
                  <span>{key}</span>
                </button>
              ))}
            </div>

            {/* Call Action Bar */}
            <div className="mt-3 grid grid-cols-2 gap-2">
              <button
                onClick={() => startOrSendUSSD(dialerInput || '*719#')}
                className="py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex items-center justify-center gap-1.5 shadow transition cursor-pointer"
              >
                <PhoneCall className="h-3.5 w-3.5" />
                <span>{currentLanguage === 'sn' ? 'Baya / Tumira' : currentLanguage === 'nd' ? 'Qofa / Thumela' : 'Dial / Send'}</span>
              </button>
              <button
                onClick={handleEndCall}
                className="py-2.5 rounded-xl bg-red-600 hover:bg-red-500 text-white text-xs font-bold flex items-center justify-center gap-1.5 shadow transition cursor-pointer"
              >
                <PhoneOff className="h-3.5 w-3.5" />
                <span>{currentLanguage === 'sn' ? 'Pedza Session' : currentLanguage === 'nd' ? 'Vala i-Session' : 'End Session'}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Right 7 Cols: Architecture & Citizen Value Explainer */}
        <div className="lg:col-span-7 space-y-4">
          <div className="rounded-2xl bg-slate-900/90 border border-slate-800 p-5 shadow-md">
            <h2 className="text-base font-bold text-white flex items-center gap-2 mb-2">
              <Zap className="h-4 w-4 text-orange-400" />
              Why USSD is Mission-Critical for Zimbabwe Rural District Councils
            </h2>
            <p className="text-xs text-slate-300 leading-relaxed">
              Over 60% of rural Zimbabwean citizens rely on standard 2G feature phones without smartphone access or internet mobile data bundles. RDCopilot's native USSD gateway ensures <strong>zero digital exclusion</strong>.
            </p>

            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
                <div className="font-bold text-emerald-400 flex items-center gap-1.5 mb-1">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  Instant Bill Settlement
                </div>
                <p className="text-slate-400 text-[11px]">
                  Integrates directly with EcoCash & InnBucks. Transactions automatically update council accounts and record cryptographic audit hashes.
                </p>
              </div>

              <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
                <div className="font-bold text-cyan-400 flex items-center gap-1.5 mb-1">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  Crowdsourced Infrastructure Reports
                </div>
                <p className="text-slate-400 text-[11px]">
                  Citizens report water bursts and road potholes in under 60 seconds without traveling to town council offices.
                </p>
              </div>
            </div>
          </div>

          {/* Demonstration Sequence */}
          <div className="rounded-2xl bg-slate-900/90 border border-slate-800 p-5 shadow-md">
            <h3 className="text-sm font-bold text-white mb-3">
              Suggested Judge Demonstration Steps:
            </h3>
            <ol className="space-y-2 text-xs text-slate-300 list-decimal list-inside">
              <li>
                Click <span className="text-orange-300 font-semibold font-mono">Dial *719#</span> on the phone to start.
              </li>
              <li>
                Type <span className="text-orange-300 font-semibold font-mono">1</span> to select Bill Payment.
              </li>
              <li>
                Enter Account <span className="text-orange-300 font-semibold font-mono">RDC-1024</span> (Tendai Mukamuri, Ward 4).
              </li>
              <li>
                Enter payment amount <span className="text-orange-300 font-semibold font-mono">25</span> and press Send.
              </li>
              <li>
                Type <span className="text-orange-300 font-semibold font-mono">1</span> to confirm. Notice instant balance deduction and SHA-256 block ledger creation!
              </li>
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
};
