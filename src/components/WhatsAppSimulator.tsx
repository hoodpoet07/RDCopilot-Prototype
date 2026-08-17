import React, { useState, useEffect } from 'react';
import {
  MessageSquare,
  Send,
  CheckCheck,
  Paperclip,
  Smile,
  ShieldCheck,
  CheckCircle2,
  Droplets,
  DollarSign,
  Sparkles,
  Lock,
  ExternalLink,
  HelpCircle,
} from 'lucide-react';
import { api } from '../services/api';
import { LanguageCode } from '../types';
import { getTranslation } from '../i18n/translations';

interface WhatsAppSimulatorProps {
  currentLanguage?: LanguageCode;
  onTicketLogged?: () => void;
  onPaymentCompleted?: () => void;
  onNavigateToPortalPayments?: () => void;
}

interface ChatBubble {
  id: string;
  sender: 'citizen' | 'bot';
  text: string;
  timestamp: string;
  structuredPayload?: any;
}

export const WhatsAppSimulator: React.FC<WhatsAppSimulatorProps> = ({
  currentLanguage = 'en' as LanguageCode,
  onTicketLogged,
  onPaymentCompleted,
  onNavigateToPortalPayments,
}) => {
  const activeLang: LanguageCode = currentLanguage || 'en';
  const t = getTranslation(activeLang);

  const getGreeting = (lang: LanguageCode) => {
    if (lang === 'sn') {
      return `Mhoroi! 👋 Titambirei ku *RDCopilot Kanzuru Yematunhu - Citizen Care Desk*.\n\nNdinogona kukubatsirai ne:\n1. 🚰 *Kumhan'ara Mvura, Sewer, kana Migwagwa Yakakuvadzwa*\n2. 📄 *Kutarisa Statement neChikwereti cheMutero*\n3. 🔍 *Kutsvaga Tikiti renyu*\n4. ℹ️ *Nzira dzekubhadhara mutero zvakachengeteka*\n\n🔒 *Chenjedzo yekuchengetedzeka:* Maererano nemitemo yemari, kubhadhara kunoda PIN yembozha (EcoCash) kunoitwa zvakachengeteka paCitizen Portal kana paUSSD (*719#).\n\nNdingakubatsirai nei nhasi? Munogona kupindura neChiShona, IsiNdebele, kana English.`;
    } else if (lang === 'nd') {
      return `Salibonani! 👋 Siyalemukela ku *RDCopilot Umkhandlu Wezigaba - Citizen Care Desk*.\n\nNginganisiza nge:\n1. 🚰 *Ukubika Amanzi, Indle, kumbe Imigwaqo Eyaphukileyo*\n2. 📄 *Ukuhlola Isitatimende leZikweletu Zomkhandlu*\n3. 🔍 *Ukulandelela Ithikithi Lakho*\n4. ℹ️ *Indlela Zokubhadala Ngokuphephileyo*\n\n🔒 *Isixwayiso Sokuphepha:* Imibhadalo edinga i-PIN ye-EcoCash yenziwa ngokuphepha ku-Citizen Portal kumbe nge-USSD (*719#).\n\nNginganisiza ngani lamuhla? Ungaphendula ngesiNdebele, ChiShona, kumbe English.`;
    }
    return `Hello! 👋 Welcome to *RDCopilot Rural District Council Civic Care Desk*.\n\nI can help you with:\n1. 🚰 *Reporting Water, Sewer, or Road Faults*\n2. 📄 *Checking Statement & Outstanding Balance*\n3. 🔍 *Tracking Service Tickets*\n4. ℹ️ *Council Rates Guidelines & Secure Portal Links*\n\n🔒 *Security Notice:* In compliance with municipal financial regulations, automated payments requiring PIN verification are securely authenticated via the Citizen Portal or USSD (*719#).\n\nHow may I assist you today? You can reply in English, ChiShona, or IsiNdebele.`;
  };

  const [messages, setMessages] = useState<ChatBubble[]>([
    {
      id: 'WA-1',
      sender: 'bot',
      text: getGreeting(activeLang),
      timestamp: '09:15 AM',
    },
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  useEffect(() => {
    setMessages([
      {
        id: `WA-INIT-${activeLang}`,
        sender: 'bot',
        text: getGreeting(activeLang),
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      },
    ]);
  }, [activeLang]);

  const quickPrompts = activeLang === 'sn'
    ? [
        'Ndiratidze mari yebill rangu reKanzuru',
        'Ndingabhare sei mutero zvakachengeteka?',
        'Kumhan\'ara pombi yemvura yaputika pedyo neDzivare Clinic',
        'Kune makomba makuru mumugwagwa muWard 7',
        'Mvura iri kubuda ine tsvina muWard 4',
      ]
    : activeLang === 'nd'
    ? [
        'Ngitshengise isikweletu sami somkhandlu',
        'Ndingabhadala njani imibhadalo ngokuphephileyo?',
        'Ukubika ipayipi lamanzi eliphukileyo eduze kweDzivare Clinic',
        'Kulemigodi emikhulu emgwaqweni ku-Ward 7',
        'Amanzi aphuma elezibi ku-Ward 4',
      ]
    : [
        'Check my council rates balance',
        'How do I pay my council rates safely?',
        'Report water pipe burst near Dzivare Clinic',
        'Report severe potholes in Ward 7',
        'Mvura iri kubuda ine tsvina muWard 4',
      ];

  const handleSendMessage = async (customText?: string) => {
    const textToSend = customText || inputText;
    if (!textToSend.trim() || isTyping) return;

    const newMsg: ChatBubble = {
      id: `WA-${Date.now()}`,
      sender: 'citizen',
      text: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, newMsg]);
    setInputText('');
    setIsTyping(true);

    try {
      const res = await api.sendWhatsApp({
        message: textToSend,
        senderPhone: '+263772123456',
        senderName: 'Tendai Mukamuri',
      });

      setMessages((prev) => [
        ...prev,
        {
          id: `WA-RESP-${Date.now()}`,
          sender: 'bot',
          text: res.reply,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          structuredPayload: res.structuredPayload,
        },
      ]);

      if (res.structuredPayload?.type === 'TICKET_CREATED' && onTicketLogged) {
        onTicketLogged();
      }
    } catch (err: any) {
      setMessages((prev) => [
        ...prev,
        {
          id: `WA-ERR-${Date.now()}`,
          sender: 'bot',
          text: `⚠️ Service temporarily unavailable. Please try again.`,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="rounded-2xl bg-gradient-to-r from-slate-900 via-slate-900 to-green-950/40 p-6 border border-slate-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-green-400">
            <MessageSquare className="h-4 w-4" />
            Citizen Omnichannel Gateway • Meta Cloud API Webhook
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mt-1">
            WhatsApp Council Civic Assistant
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-2xl">
            Interactive AI citizen desk handling multimodal complaints, balance lookups, and multilingual civic guidance on Zimbabwe's most popular messaging network.
          </p>
        </div>
      </div>

      {/* WhatsApp Client Container */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left 8 Cols: WhatsApp Web Simulator Box */}
        <div className="lg:col-span-8 rounded-2xl bg-slate-900/95 border border-slate-800 shadow-2xl overflow-hidden flex flex-col h-[600px]">
          {/* Top Bar */}
          <div className="px-4 py-3 bg-[#1f2c34] border-b border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="relative flex h-10 w-10 items-center justify-center rounded-full bg-emerald-600 font-bold text-white shadow">
                RDC
                <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full bg-green-500 ring-2 ring-[#1f2c34]" />
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="text-sm font-bold text-white">RDCopilot Council Care</span>
                  <CheckCircle2 className="h-4 w-4 text-green-400 fill-green-500/20" />
                </div>
                <span className="text-[11px] text-green-400 font-medium">Official Council Verified Account • Online</span>
              </div>
            </div>

            <div className="flex items-center gap-2 text-xs text-slate-400">
              <span className="hidden sm:inline bg-slate-800/80 px-2.5 py-1 rounded-lg text-[11px] font-mono border border-slate-700">
                Meta Cloud API
              </span>
            </div>
          </div>

          {/* Messages Feed */}
          <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-[#0b141a]/90 bg-opacity-95">
            {messages.map((msg) => {
              const isCitizen = msg.sender === 'citizen';
              return (
                <div
                  key={msg.id}
                  className={`flex flex-col ${isCitizen ? 'items-end' : 'items-start'}`}
                >
                  <div
                    className={`max-w-[85%] sm:max-w-[75%] rounded-2xl p-3.5 text-xs sm:text-sm leading-relaxed shadow-md ${
                      isCitizen
                        ? 'bg-[#005c4b] text-white rounded-tr-none'
                        : 'bg-[#202c33] text-slate-100 rounded-tl-none border border-slate-800/60'
                    }`}
                  >
                    <div className="whitespace-pre-wrap font-sans">{msg.text}</div>

                    {/* Structured payload if returned */}
                    {msg.structuredPayload && (
                      <div className="mt-3 pt-2.5 border-t border-slate-700/60 text-xs">
                        {msg.structuredPayload.type === 'TICKET_CREATED' && (
                          <div className="p-2.5 rounded-xl bg-slate-900/80 border border-green-500/40 text-green-300 space-y-1">
                            <div className="font-bold flex items-center gap-1">
                              <CheckCircle2 className="h-3.5 w-3.5" />
                              Official Ticket Logged: {msg.structuredPayload.ticketId}
                            </div>
                            <div className="text-[11px] text-slate-300">
                              Ward {msg.structuredPayload.ward} • Priority {msg.structuredPayload.priority}
                            </div>
                          </div>
                        )}

                        {msg.structuredPayload.type === 'BALANCE_INQUIRY' && (
                          <div className="p-2.5 rounded-xl bg-slate-900/80 border border-emerald-500/40 text-emerald-300 space-y-2">
                            <div className="font-bold flex items-center justify-between">
                              <span>Account: {msg.structuredPayload.accountId}</span>
                              <span>Due: US${msg.structuredPayload.outstandingBalanceUSD?.toFixed(2)}</span>
                            </div>
                            <div className="text-[11px] text-slate-300">
                              Status: {msg.structuredPayload.status} • Ward {msg.structuredPayload.ward}
                            </div>
                            {onNavigateToPortalPayments && (
                              <button
                                onClick={onNavigateToPortalPayments}
                                className="w-full py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-[11px] flex items-center justify-center gap-1 cursor-pointer"
                              >
                                <ExternalLink className="h-3 w-3" />
                                Pay via Secure Citizen Portal
                              </button>
                            )}
                          </div>
                        )}
                      </div>
                    )}

                    <div className="mt-1 flex items-center justify-end gap-1 text-[10px] text-slate-400">
                      <span>{msg.timestamp}</span>
                      {isCitizen && <CheckCheck className="h-3.5 w-3.5 text-cyan-400" />}
                    </div>
                  </div>
                </div>
              );
            })}

            {isTyping && (
              <div className="flex items-center gap-1.5 p-2 bg-[#202c33] rounded-xl text-slate-400 text-xs w-fit">
                <span className="h-1.5 w-1.5 rounded-full bg-green-400 animate-bounce" />
                <span className="h-1.5 w-1.5 rounded-full bg-green-400 animate-bounce delay-150" />
                <span className="h-1.5 w-1.5 rounded-full bg-green-400 animate-bounce delay-300" />
                <span className="ml-1 text-[11px] text-green-300">Council Care is typing...</span>
              </div>
            )}
          </div>

          {/* Quick Prompts Bar */}
          <div className="p-2 bg-[#1f2c34] border-t border-slate-800 flex items-center gap-1.5 overflow-x-auto">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider shrink-0 px-1">
              Quick:
            </span>
            {quickPrompts.map((qp, idx) => (
              <button
                key={idx}
                onClick={() => handleSendMessage(qp)}
                className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-[11px] shrink-0 border border-slate-700 transition cursor-pointer"
              >
                {qp}
              </button>
            ))}
          </div>

          {/* Input Box */}
          <div className="p-3 bg-[#1f2c34] border-t border-slate-800 flex items-center gap-2">
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') handleSendMessage();
              }}
              placeholder={currentLanguage === 'sn' ? 'Nyorai meseji muChiShona kana English...' : currentLanguage === 'nd' ? 'Bhala umlayezo ngesiNdebele kumbe English...' : 'Type a civic message in English, ChiShona, or IsiNdebele...'}
              className="flex-1 rounded-xl bg-[#2a3942] border border-slate-700/60 px-4 py-2.5 text-xs sm:text-sm text-white placeholder-slate-400 focus:outline-none focus:border-green-500"
            />
            <button
              onClick={() => handleSendMessage()}
              disabled={isTyping || !inputText.trim()}
              className="p-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white transition cursor-pointer"
            >
              <Send className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Right 4 Cols: System Explainer */}
        <div className="lg:col-span-4 space-y-4">
          <div className="rounded-2xl bg-slate-900/90 border border-slate-800 p-5 shadow-md space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-green-400">
              <ShieldCheck className="h-4 w-4" />
              Multilingual Omnichannel Ingress
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              WhatsApp accounts for over 85% of mobile internet traffic in Zimbabwe. RDCopilot's bot automatically understands informal street colloquialisms and native vernacular (ChiShona and IsiNdebele).
            </p>
            <div className="pt-2 border-t border-slate-800 space-y-2 text-xs text-slate-300">
              <div className="flex items-center justify-between p-2 rounded-lg bg-slate-950 border border-slate-800">
                <span className="text-slate-400">Natural Shona Parsing</span>
                <span className="text-green-400 font-semibold">Active</span>
              </div>
              <div className="flex items-center justify-between p-2 rounded-lg bg-slate-950 border border-slate-800">
                <span className="text-slate-400">Natural Ndebele Parsing</span>
                <span className="text-green-400 font-semibold">Active</span>
              </div>
              <div className="flex items-center justify-between p-2 rounded-lg bg-slate-950 border border-slate-800">
                <span className="text-slate-400">Automated Ticket Routing</span>
                <span className="text-cyan-400 font-semibold">Ward Linked</span>
              </div>
            </div>
          </div>

          <div className="rounded-2xl bg-slate-900/90 border border-slate-800 p-5 shadow-md space-y-2">
            <h3 className="text-xs font-bold text-white flex items-center gap-1.5">
              <HelpCircle className="h-3.5 w-3.5 text-cyan-400" />
              Try Sending These Messages:
            </h3>
            <ul className="text-xs text-slate-400 space-y-1.5 list-disc list-inside">
              <li><span className="text-slate-200">"Pombi yadonha mvura muWard 4 pedyo neclinic"</span></li>
              <li><span className="text-slate-200">"Kulepayipi elidabukileyo eWadi 4"</span></li>
              <li><span className="text-slate-200">"How much do I owe for my water rates?"</span></li>
              <li><span className="text-slate-200">"Check my account RDC-1024"</span></li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
