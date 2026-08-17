import React, { useState } from 'react';
import {
  Smartphone,
  MessageSquare,
  Sparkles,
  User,
  ShieldCheck,
  Send,
  Droplets,
  CreditCard,
  Building,
  FileText,
  AlertTriangle,
  CheckCircle2,
  Clock,
  ArrowRight,
  RefreshCw,
  Search,
  Lock,
} from 'lucide-react';
import { ServiceRequest, WardInfo, LanguageCode } from '../types';
import { getTranslation } from '../i18n/translations';

interface CitizenPortalViewProps {
  requests: ServiceRequest[];
  wards: WardInfo[];
  onOpenUSSD: () => void;
  onOpenWhatsApp: () => void;
  onRefresh: () => void;
  currentLanguage: LanguageCode;
  onSwitchToCouncilLogin: () => void;
}

export const CitizenPortalView: React.FC<CitizenPortalViewProps> = ({
  requests,
  wards,
  onOpenUSSD,
  onOpenWhatsApp,
  onRefresh,
  currentLanguage,
  onSwitchToCouncilLogin,
}) => {
  const [activeSubTab, setActiveSubTab] = useState<'quick-report' | 'my-tickets' | 'pay-rates' | 'ward-updates'>('quick-report');
  
  const t = getTranslation(currentLanguage);

  // Citizen form state
  const [citizenName, setCitizenName] = useState('Tendai Moyo');
  const [phone, setPhone] = useState('+263 77 412 8901');
  const [ward, setWard] = useState(3);
  const [category, setCategory] = useState<'Water' | 'Roads' | 'Health' | 'Refuse' | 'Sewer'>('Water');
  const [description, setDescription] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedSuccess, setSubmittedSuccess] = useState<string | null>(null);

  // Bill payment lookup state
  const [accountNumber, setAccountNumber] = useState('RDC-W03-8821');
  const [billAmount, setBillAmount] = useState('18.50');
  const [paymentSuccess, setPaymentSuccess] = useState(false);

  // Search/Filter tickets
  const [searchFilter, setSearchFilter] = useState('');

  const citizenTickets = requests.filter(
    (r) =>
      r.citizenName?.toLowerCase().includes('tendai') ||
      r.citizenPhone?.includes('412') ||
      r.ward === ward
  );

  const filteredTickets = citizenTickets.filter((t) =>
    searchFilter ? t.description.toLowerCase().includes(searchFilter.toLowerCase()) || t.id.toLowerCase().includes(searchFilter.toLowerCase()) : true
  );

  const handleSubmitReport = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!description.trim()) return;

    setIsSubmitting(true);
    try {
      const response = await fetch('/api/services', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          citizenName,
          citizenPhone: phone,
          ward,
          category,
          description,
          channel: 'Web Citizen Portal',
        }),
      });

      if (response.ok) {
        const data = await response.json();
        setSubmittedSuccess(data.id || 'TICK-SUCCESS');
        setDescription('');
        onRefresh();
      }
    } catch (err) {
      console.error('Failed to submit report', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handlePayBill = (e: React.FormEvent) => {
    e.preventDefault();
    setPaymentSuccess(true);
    setTimeout(() => {
      onRefresh();
    }, 1500);
  };

  const currentWardInfo = wards.find((w) => (w.id === ward || (w as any).ward === ward));

  return (
    <div className="space-y-6 max-w-6xl mx-auto pb-12">
      {/* Citizen Header Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-950 via-slate-900 to-slate-950 border border-emerald-500/30 p-6 sm:p-8 shadow-2xl">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-xs font-semibold">
              <Sparkles className="h-3.5 w-3.5" />
              <span>{currentLanguage === 'sn' ? 'Mukova weVagari veKanzuru' : currentLanguage === 'nd' ? 'Isango Lezakhamizi Zomkhandlu' : 'Dedicated Citizen Self-Service Portal'}</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              {currentLanguage === 'sn' ? 'Titambirei' : currentLanguage === 'nd' ? 'Siyalemukela' : 'Welcome'}, <span className="text-emerald-400">{citizenName}</span>
            </h1>
            <p className="text-sm text-slate-300 max-w-xl">
              {currentLanguage === 'sn'
                ? 'Mhan\'arai pombi dzakuvadzwa, tarisai chikwereti cheKanzuru, bhadharai neEcoCash / OneMoney, kana shandisai USSD (*719#) neWhatsApp.'
                : currentLanguage === 'nd'
                ? 'Bikani amapayipi aphukileyo, hlolani izikweletu zomkhandlu, bhadalani nge-EcoCash / OneMoney, kumbe sebenzisani i-USSD (*719#) le-WhatsApp.'
                : 'Report burst pipes, check council rates, make mobile payments (EcoCash / OneMoney), or interact via offline USSD (*719#) and WhatsApp.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={onOpenWhatsApp}
              className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition flex items-center gap-2 shadow-lg shadow-emerald-950/60 cursor-pointer"
            >
              <MessageSquare className="h-4 w-4" />
              <span>{t.whatsappTitle}</span>
            </button>
            <button
              onClick={onOpenUSSD}
              className="px-4 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-500 text-white text-xs font-bold transition flex items-center gap-2 shadow-lg shadow-amber-950/60 cursor-pointer"
            >
              <Smartphone className="h-4 w-4" />
              <span>{t.ussdTitle}</span>
            </button>
            <button
              onClick={onSwitchToCouncilLogin}
              className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-bold transition flex items-center gap-2 cursor-pointer"
            >
              <Lock className="h-4 w-4 text-emerald-400" />
              <span>{currentLanguage === 'sn' ? 'Kupinda kweVashandi veKanzuru' : currentLanguage === 'nd' ? 'Ukungena Kwabasebenzi Bomkhandlu' : 'Council Staff Login'}</span>
            </button>
          </div>
        </div>

        {/* Ambient glow decoration */}
        <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-emerald-500/10 blur-3xl pointer-events-none" />
      </div>

      {/* Citizen Navigation Tabs */}
      <div className="flex flex-wrap items-center gap-2 border-b border-slate-800 pb-3">
        <button
          onClick={() => setActiveSubTab('quick-report')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-2 cursor-pointer ${
            activeSubTab === 'quick-report'
              ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 shadow-sm'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
          }`}
        >
          <AlertTriangle className="h-4 w-4 text-amber-400" />
          <span>{currentLanguage === 'sn' ? 'Kumhan\'ara Dambudziko' : currentLanguage === 'nd' ? 'Ukubika Inkinga' : 'Report Fault or Issue'}</span>
        </button>
        <button
          onClick={() => setActiveSubTab('my-tickets')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-2 cursor-pointer ${
            activeSubTab === 'my-tickets'
              ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 shadow-sm'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
          }`}
        >
          <FileText className="h-4 w-4 text-cyan-400" />
          <span>{currentLanguage === 'sn' ? `Matikiti Angu (${citizenTickets.length})` : currentLanguage === 'nd' ? `Amathikithi Ami (${citizenTickets.length})` : `My Tickets & Status (${citizenTickets.length})`}</span>
        </button>
        <button
          onClick={() => setActiveSubTab('pay-rates')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-2 cursor-pointer ${
            activeSubTab === 'pay-rates'
              ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 shadow-sm'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
          }`}
        >
          <CreditCard className="h-4 w-4 text-emerald-400" />
          <span>{currentLanguage === 'sn' ? 'Kubhadhara Mutero / Mvura' : currentLanguage === 'nd' ? 'Ukubhadala Imibhadalo / Amanzi' : 'Pay Council Rates / Water'}</span>
        </button>
        <button
          onClick={() => setActiveSubTab('ward-updates')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-2 cursor-pointer ${
            activeSubTab === 'ward-updates'
              ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 shadow-sm'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
          }`}
        >
          <Building className="h-4 w-4 text-purple-400" />
          <span>{currentLanguage === 'sn' ? `Zviziviso zveWadhi ${ward}` : currentLanguage === 'nd' ? `Izaziso zeWadi ${ward}` : `My Ward ${ward} Bulletin`}</span>
        </button>
      </div>

      {/* TAB 1: FAULT REPORTING */}
      {activeSubTab === 'quick-report' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Reporting Form */}
          <div className="lg:col-span-2 rounded-3xl bg-slate-900/90 border border-slate-800 p-6 sm:p-8 shadow-xl">
            <div className="flex items-center justify-between pb-4 border-b border-slate-800 mb-6">
              <div>
                <h2 className="text-lg font-bold text-white">
                  {currentLanguage === 'sn' ? 'Mhan\'arai Dambudziko kuKanzuru' : currentLanguage === 'nd' ? 'Bikani Inkinga kuMkhandlu' : 'Lodge a Direct Civic Report'}
                </h2>
                <p className="text-xs text-slate-400">
                  {currentLanguage === 'sn' ? 'Zvinobva zvaenda kuQueue yemaEngineers eKanzuru pakarepo' : currentLanguage === 'nd' ? 'Kuthunyelwa ngokuphazima kweso kubonjiniyela bomkhandlu' : 'Instantly creates a verified ticket for council rapid-response engineers'}
                </p>
              </div>
              <span className="px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-semibold border border-emerald-500/20">
                Verified Resident
              </span>
            </div>

            {submittedSuccess && (
              <div className="mb-6 p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-200 flex items-start gap-3">
                <CheckCircle2 className="h-5 w-5 text-emerald-400 shrink-0 mt-0.5" />
                <div className="space-y-1 text-xs">
                  <div className="font-bold text-sm text-white">
                    {currentLanguage === 'sn' ? `Chichemo Chanyoreswa: ${submittedSuccess}` : currentLanguage === 'nd' ? `Isikhalazo Sibhalisiwe: ${submittedSuccess}` : `Ticket Created Successfully: ${submittedSuccess}`}
                  </div>
                  <p>
                    {currentLanguage === 'sn'
                      ? 'Dambudziko renyu raendeswa kune vari pabasa reMazowe/Glendale RDC zvakakodzera.'
                      : currentLanguage === 'nd'
                      ? 'Inkinga yenu ithunyelwe kubasebenzi beMazowe/Glendale RDC.'
                      : 'Your issue has been routed to the Glendale / Mazowe municipal engineering queue with high priority.'}
                  </p>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmitReport} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    {currentLanguage === 'sn' ? 'Zita Renyu Rizere' : currentLanguage === 'nd' ? 'Ibizo Lakho Elipheleleyo' : 'Your Full Name'}
                  </label>
                  <input
                    type="text"
                    value={citizenName}
                    onChange={(e) => setCitizenName(e.target.value)}
                    required
                    className="w-full px-3 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white text-xs focus:outline-none focus:border-emerald-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    {currentLanguage === 'sn' ? 'Nhamba dzeRunhare (EcoCash/SMS)' : currentLanguage === 'nd' ? 'Inombolo Zocingo (EcoCash/SMS)' : 'Phone Number (EcoCash/SMS)'}
                  </label>
                  <input
                    type="text"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    required
                    className="w-full px-3 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white text-xs focus:outline-none focus:border-emerald-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    {currentLanguage === 'sn' ? 'Wadhi Iripo' : currentLanguage === 'nd' ? 'IWadi Ekhona' : 'Ward Location'}
                  </label>
                  <select
                    value={ward}
                    onChange={(e) => setWard(Number(e.target.value))}
                    className="w-full px-3 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white text-xs focus:outline-none focus:border-emerald-500"
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((w) => (
                      <option key={w} value={w}>
                        Ward {w} (Mazowe / Glendale Basin)
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    {currentLanguage === 'sn' ? 'Rudzi rweDambudziko' : currentLanguage === 'nd' ? 'Uhlobo lweNkinga' : 'Fault Category'}
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as any)}
                    className="w-full px-3 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white text-xs focus:outline-none focus:border-emerald-500"
                  >
                    <option value="Water">💧 Water / Mvura / Amanzi</option>
                    <option value="Sewer">⚠️ Sewer / Indle</option>
                    <option value="Roads">🚧 Roads & Bridges / Migwagwa</option>
                    <option value="Health">🏥 Health & Sanitation / Utano</option>
                    <option value="Refuse">🗑️ Refuse / Marara / Izibi</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  {currentLanguage === 'sn' ? 'Tsananguro neNzvimbo Chaipo' : currentLanguage === 'nd' ? 'Incazelo leNdawo Yakhona' : 'Description & Exact Landmark'}
                </label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder={currentLanguage === 'sn' ? 'semuenzaniso: Pombi yemvura yaputika pedyo neGlendale Primary School gate...' : currentLanguage === 'nd' ? 'isibonelo: Ipayipi lamanzi eliphukileyo eduze kweGlendale Primary School gate...' : 'e.g. Major water leak near Glendale Primary School gate. Water pouring down the gravel road since this morning.'}
                  rows={4}
                  required
                  className="w-full px-3 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white text-xs focus:outline-none focus:border-emerald-500"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white text-xs font-bold transition flex items-center justify-center gap-2 shadow-lg shadow-emerald-950/50 cursor-pointer disabled:opacity-50"
              >
                <Send className="h-4 w-4" />
                <span>
                  {isSubmitting
                    ? (currentLanguage === 'sn' ? 'Kutumira kuKanzuru...' : currentLanguage === 'nd' ? 'Kuthunyelwa kuMkhandlu...' : 'Submitting to RDC Dispatch...')
                    : (currentLanguage === 'sn' ? 'Tumira Chichemo' : currentLanguage === 'nd' ? 'Thumela Isikhalazo' : 'Submit Civic Report')}
                </span>
              </button>
            </form>
          </div>

          {/* Side Info Cards */}
          <div className="space-y-4">
            <div className="rounded-3xl bg-slate-900/90 border border-slate-800 p-5 shadow-lg space-y-3">
              <div className="flex items-center gap-2 text-emerald-400 font-bold text-xs">
                <ShieldCheck className="h-4 w-4" />
                <span>Zero-Data Citizen Ingress</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                {currentLanguage === 'sn'
                  ? 'Kana musina internet yefoni, munogona kumhan\'ara dambudziko rimwe chetero muchishandisa keypad yefoni yenyu pa *719#.'
                  : currentLanguage === 'nd'
                  ? 'Nxa lingelayo i-internet, lingabika inkinga le lisebenzisa ikhiphedi yocingo lwenu ku-*719#.'
                  : 'If you have no mobile internet, you can submit this exact fault using your basic phone keypad via our zero-rated USSD code.'}
              </p>
              <button
                onClick={onOpenUSSD}
                className="w-full py-2 rounded-xl bg-slate-950 hover:bg-slate-800 text-emerald-400 border border-emerald-500/20 text-xs font-bold transition flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Smartphone className="h-3.5 w-3.5" />
                <span>Dial *719# Simulator</span>
              </button>
            </div>

            <div className="rounded-3xl bg-slate-900/90 border border-slate-800 p-5 shadow-lg space-y-3">
              <div className="flex items-center gap-2 text-cyan-400 font-bold text-xs">
                <MessageSquare className="h-4 w-4" />
                <span>WhatsApp AI Assistant</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                {currentLanguage === 'sn'
                  ? 'Batai bot yedu paWhatsApp muchitaura neChiShona, IsiNdebele, kana English kumhan\'ara matambudziko kana kuona statement.'
                  : currentLanguage === 'nd'
                  ? 'Xhumanani le-bot yethu ku-WhatsApp likhuluma ngesiNdebele, ChiShona, kumbe English ukubika izinkinga kumbe ukuhlola isitatimende.'
                  : 'Chat with our AI bot in Shona, Ndebele, or English to lodge complaints, check council bill balances, or make payments.'}
              </p>
              <button
                onClick={onOpenWhatsApp}
                className="w-full py-2 rounded-xl bg-slate-950 hover:bg-slate-800 text-cyan-400 border border-cyan-500/20 text-xs font-bold transition flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <MessageSquare className="h-3.5 w-3.5" />
                <span>Open WhatsApp Chat</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: MY TICKETS */}
      {activeSubTab === 'my-tickets' && (
        <div className="rounded-3xl bg-slate-900/90 border border-slate-800 p-6 sm:p-8 shadow-xl space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-800">
            <div>
              <h2 className="text-lg font-bold text-white">
                {currentLanguage === 'sn' ? 'Zvichemo Zvamakatumira' : currentLanguage === 'nd' ? 'Izikhalazo Ozithumeleyo' : 'Your Submitted Reports'}
              </h2>
              <p className="text-xs text-slate-400">
                {currentLanguage === 'sn' ? 'Tarisai magadzirirwo ebasa neenguva dzeKanzuru' : currentLanguage === 'nd' ? 'Hlolani ukuphathwa komsebenzi lezikhathi zomkhandlu' : 'Track resolution progress, engineering dispatch, and council timestamps'}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <div className="relative">
                <Search className="h-3.5 w-3.5 text-slate-400 absolute left-3 top-3" />
                <input
                  type="text"
                  placeholder={currentLanguage === 'sn' ? 'Tsvagai tikiti renyu...' : currentLanguage === 'nd' ? 'Dinga ithikithi lakho...' : 'Search your tickets...'}
                  value={searchFilter}
                  onChange={(e) => setSearchFilter(e.target.value)}
                  className="pl-8 pr-3 py-1.5 rounded-xl bg-slate-950 border border-slate-800 text-white text-xs focus:outline-none focus:border-emerald-500"
                />
              </div>
              <button
                onClick={onRefresh}
                className="p-2 rounded-xl bg-slate-950 border border-slate-800 text-slate-300 hover:text-white cursor-pointer"
                title="Refresh Tickets"
              >
                <RefreshCw className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="space-y-3">
            {filteredTickets.length > 0 ? (
              filteredTickets.map((t) => (
                <div
                  key={t.id}
                  className="p-4 rounded-2xl bg-slate-950 border border-slate-800 hover:border-slate-700 transition flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="space-y-1.5 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono font-bold text-xs text-emerald-400">{t.id}</span>
                      <span className="px-2 py-0.5 rounded-full bg-slate-800 text-[10px] font-semibold text-slate-300">
                        Ward {t.ward}
                      </span>
                      <span className="px-2 py-0.5 rounded-full bg-cyan-500/10 text-[10px] font-semibold text-cyan-300 border border-cyan-500/20">
                        {t.category}
                      </span>
                      <span className="px-2 py-0.5 rounded-full bg-slate-800 text-[10px] font-mono text-slate-400">
                        {t.channel}
                      </span>
                    </div>
                    <p className="text-xs text-slate-200">{t.description}</p>
                    <div className="text-[11px] text-slate-400 flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      <span>{t.createdAt ? new Date(t.createdAt).toLocaleString() : 'Recent'}</span>
                    </div>
                  </div>

                  <div className="shrink-0 flex items-center gap-2">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-bold ${
                        t.status === 'Resolved'
                          ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                          : t.status === 'In Progress'
                          ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                          : 'bg-red-500/20 text-red-300 border border-red-500/30'
                      }`}
                    >
                      {t.status}
                    </span>
                  </div>
                </div>
              ))
            ) : (
              <div className="p-8 text-center text-slate-400 space-y-2">
                <FileText className="h-8 w-8 text-slate-600 mx-auto" />
                <div className="text-xs font-semibold text-slate-300">
                  {currentLanguage === 'sn' ? 'Hapana matikiti awanikwa' : currentLanguage === 'nd' ? 'Akulamathikithi atholakeleyo' : 'No tickets found'}
                </div>
                <p className="text-[11px] text-slate-400 max-w-sm mx-auto">
                  {currentLanguage === 'sn'
                    ? 'Hapana zvichemo zviripo zvinoenderana nefilter iyi.'
                    : currentLanguage === 'nd'
                    ? 'Akulazikhalazo ezikhona ezihambelana lalokhu.'
                    : 'You have not submitted any active tickets matching this filter.'}
                </p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 3: PAY RATES */}
      {activeSubTab === 'pay-rates' && (
        <div className="max-w-2xl mx-auto rounded-3xl bg-slate-900/90 border border-slate-800 p-6 sm:p-8 shadow-xl space-y-6">
          <div>
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <CreditCard className="h-5 w-5 text-emerald-400" />
              {currentLanguage === 'sn' ? 'Bhadhara Mutero weKanzuru neMvura' : currentLanguage === 'nd' ? 'Bhadala Imibhadalo Yomkhandlu Lamanzi' : 'Pay Municipal Rates & Water Bill'}
            </h2>
            <p className="text-xs text-slate-400 mt-1">
              Direct mobile payment gateway for Mazowe / Glendale Council accounts
            </p>
          </div>

          {paymentSuccess ? (
            <div className="p-6 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-200 text-center space-y-3">
              <CheckCircle2 className="h-10 w-10 text-emerald-400 mx-auto" />
              <div className="text-base font-bold text-white">
                {currentLanguage === 'sn' ? 'Kubhadhara Kwabudirira!' : currentLanguage === 'nd' ? 'Ukubhadala Kuhambe Kuhle!' : 'Payment Completed Successfully!'}
              </div>
              <p className="text-xs">
                USD ${billAmount} has been credited to account {accountNumber}. Receipt SMS sent to {phone}.
              </p>
              <button
                onClick={() => setPaymentSuccess(false)}
                className="px-4 py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold cursor-pointer"
              >
                {currentLanguage === 'sn' ? 'Bhadhara zvimwe' : currentLanguage === 'nd' ? 'Bhadala okunye' : 'Make Another Payment'}
              </button>
            </div>
          ) : (
            <form onSubmit={handlePayBill} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  {currentLanguage === 'sn' ? 'Account Number yeKanzuru' : currentLanguage === 'nd' ? 'Inombolo ye-Account Yomkhandlu' : 'Council Account Number'}
                </label>
                <input
                  type="text"
                  value={accountNumber}
                  onChange={(e) => setAccountNumber(e.target.value)}
                  required
                  className="w-full px-3 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white font-mono text-xs focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    {currentLanguage === 'sn' ? 'Mari Inodiwa (USD)' : currentLanguage === 'nd' ? 'Imali Efunekayo (USD)' : 'Amount Due (USD)'}
                  </label>
                  <input
                    type="text"
                    value={billAmount}
                    onChange={(e) => setBillAmount(e.target.value)}
                    required
                    className="w-full px-3 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white font-mono text-xs focus:outline-none focus:border-emerald-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    {currentLanguage === 'sn' ? 'Nzira Yekubhadhara' : currentLanguage === 'nd' ? 'Indlela Yokubhadala' : 'Payment Method'}
                  </label>
                  <select className="w-full px-3 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white text-xs focus:outline-none focus:border-emerald-500">
                    <option value="ecocash">EcoCash USD / ZiG</option>
                    <option value="onemoney">OneMoney</option>
                    <option value="innbucks">InnBucks</option>
                    <option value="card">Visa / Mastercard</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  {currentLanguage === 'sn' ? 'Nhamba dzeEcoCash' : currentLanguage === 'nd' ? 'Inombolo ze-EcoCash' : 'EcoCash Phone Number'}
                </label>
                <input
                  type="text"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  required
                  className="w-full px-3 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white text-xs focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1 flex items-center justify-between">
                  <span>{currentLanguage === 'sn' ? 'EcoCash PIN Yekupa Mvumo' : currentLanguage === 'nd' ? 'I-PIN ye-EcoCash Yokugunyaza' : 'EcoCash PIN / Passcode Authorization'}</span>
                  <span className="text-[10px] text-emerald-400">Required for Settlement</span>
                </label>
                <input
                  type="password"
                  required
                  placeholder="Enter 4-digit mobile PIN or account password"
                  className="w-full px-3 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white font-mono text-xs focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between text-[11px] text-slate-400">
                <span className="flex items-center gap-1 text-emerald-400">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  256-Bit Encrypted Secure Gateway
                </span>
                <span>PIN Verified via Mobile Switch</span>
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition flex items-center justify-center gap-2 shadow-lg shadow-emerald-950/50 cursor-pointer"
              >
                <CreditCard className="h-4 w-4" />
                <span>
                  {currentLanguage === 'sn'
                    ? `Simbisa PIN neKubhadhara ($${billAmount} USD)`
                    : currentLanguage === 'nd'
                    ? `Qinisekisa i-PIN uBhadale ($${billAmount} USD)`
                    : `Verify PIN & Settle Rates ($${billAmount} USD)`}
                </span>
              </button>
            </form>
          )}
        </div>
      )}

      {/* TAB 4: WARD BULLETIN */}
      {activeSubTab === 'ward-updates' && (
        <div className="rounded-3xl bg-slate-900/90 border border-slate-800 p-6 sm:p-8 shadow-xl space-y-4">
          <div className="pb-4 border-b border-slate-800">
            <h2 className="text-lg font-bold text-white">
              {currentLanguage === 'sn' ? `Zviziviso zveWadhi ${ward}` : currentLanguage === 'nd' ? `Izaziso zeWadi ${ward}` : `Ward ${ward} Community Bulletin & Councilor Notice`}
            </h2>
            <p className="text-xs text-slate-400">
              Official public alerts and infrastructure maintenance notices for your area
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-2">
              <div className="flex justify-between items-center text-xs font-bold text-white">
                <span className="text-emerald-400">💧 Scheduled Water Maintenance</span>
                <span className="text-slate-400 font-mono text-[10px]">Ward 3 & 4</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                Council engineering crews are upgrading the Dzivare pressure trunk valve this Thursday from 08:00 to 14:00. Please store adequate water.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-2">
              <div className="flex justify-between items-center text-xs font-bold text-white">
                <span className="text-cyan-400">🏥 Rural Mobile Clinic Schedule</span>
                <span className="text-slate-400 font-mono text-[10px]">Dzivare Health Post</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                Childhood immunization and free blood pressure screenings will be hosted at the community hall every Tuesday.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
