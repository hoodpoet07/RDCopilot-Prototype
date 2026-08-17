import React, { useState, useEffect, useCallback } from 'react';
import { Navbar } from './components/Navbar';
import { Sidebar, NavTab } from './components/Sidebar';
import { ExecutiveDashboard } from './components/ExecutiveDashboard';
import { AICommandCentre } from './components/AICommandCentre';
import { WaterIntelligence } from './components/WaterIntelligence';
import { GISMapView } from './components/GISMapView';
import { FinanceModule } from './components/FinanceModule';
import { USSDSimulator } from './components/USSDSimulator';
import { WhatsAppSimulator } from './components/WhatsAppSimulator';
import { CitizenServicesModule } from './components/CitizenServicesModule';
import { AuditBlockchainModule } from './components/AuditBlockchainModule';
import { ArchitectureDocs } from './components/ArchitectureDocs';
import { CitizenPortalView } from './components/CitizenPortalView';
import { CouncilLoginModal } from './components/CouncilLoginModal';
import { PortalGateway } from './components/PortalGateway';
import { api } from './services/api';
import {
  DashboardSummary,
  IoTSensor,
  IoTAlert,
  WaterPipelineSegment,
  ServiceRequest,
  BlockchainAuditRecord,
  LandParcel,
  LandApplication,
  RoadAsset,
  CapitalProject,
  WardInfo,
  CouncilAccount,
  InvoiceRecord,
  PaymentRecord,
  BudgetDepartment,
  RevenueSource,
  UserRole,
  LanguageCode,
} from './types';
import { MessageSquare, Smartphone, Globe, ArrowLeft, ArrowLeftRight } from 'lucide-react';

export function App() {
  // Navigation & Portal Mode: 'gateway' | 'council' | 'citizen'
  const [portalMode, setPortalMode] = useState<'gateway' | 'council' | 'citizen'>('gateway');
  const [activeTab, setActiveTab] = useState<NavTab>('dashboard');
  const [currentRole, setCurrentRole] = useState<UserRole>('Council Management');
  const [currentLanguage, setCurrentLanguage] = useState<LanguageCode>('en');
  const [isSimulating, setIsSimulating] = useState(false);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [isAuthenticatedCouncil, setIsAuthenticatedCouncil] = useState(false);

  // Core Data States
  const [summary, setSummary] = useState<DashboardSummary | null>(null);
  const [sensors, setSensors] = useState<IoTSensor[]>([]);
  const [alerts, setAlerts] = useState<IoTAlert[]>([]);
  const [segments, setSegments] = useState<WaterPipelineSegment[]>([]);
  const [requests, setRequests] = useState<ServiceRequest[]>([]);
  const [departments, setDepartments] = useState<BudgetDepartment[]>([]);
  const [revenueSources, setRevenueSources] = useState<RevenueSource[]>([]);
  const [accounts, setAccounts] = useState<CouncilAccount[]>([]);
  const [invoices, setInvoices] = useState<InvoiceRecord[]>([]);
  const [payments, setPayments] = useState<PaymentRecord[]>([]);
  const [forecast, setForecast] = useState<Array<{ month: string; actual: number | null; forecast: number }>>([]);
  const [auditChain, setAuditChain] = useState<BlockchainAuditRecord[]>([]);
  const [auditVerification, setAuditVerification] = useState<{ isValid: boolean; totalBlocks: number }>({
    isValid: true,
    totalBlocks: 0,
  });
  const [parcels, setParcels] = useState<LandParcel[]>([]);
  const [applications, setApplications] = useState<LandApplication[]>([]);
  const [roads, setRoads] = useState<RoadAsset[]>([]);
  const [projects, setProjects] = useState<CapitalProject[]>([]);
  const [wards, setWards] = useState<WardInfo[]>([]);

  // Master Data Refresh
  const loadAllData = useCallback(async () => {
    try {
      const [
        dashData,
        iotData,
        servData,
        finData,
        auditData,
        landData,
        roadsData,
        projData,
        wardsData,
      ] = await Promise.all([
        api.getDashboard(),
        api.getIoT(),
        api.getServices(),
        api.getFinance(),
        api.getAuditLedger(),
        api.getLandData(),
        api.getRoads(),
        api.getProjects(),
        api.getWards(),
      ]);

      setSummary(dashData);
      setSensors(iotData.sensors);
      setAlerts(iotData.alerts);
      setSegments(iotData.pipelineSegments);
      setRequests(servData);
      setDepartments(finData.departments);
      setRevenueSources(finData.revenueSources);
      setAccounts(finData.accounts);
      setInvoices(finData.invoices);
      setPayments(finData.payments);
      setForecast(finData.forecast);
      setAuditChain(auditData.chain);
      setAuditVerification(auditData.verification);
      setParcels(landData.parcels);
      setApplications(landData.applications);
      setRoads(roadsData);
      setProjects(projData);
      setWards(wardsData);
    } catch (err) {
      console.error('Failed to refresh council data:', err);
    }
  }, []);

  useEffect(() => {
    loadAllData();
    const interval = setInterval(loadAllData, 6000);
    return () => clearInterval(interval);
  }, [loadAllData]);

  // Quick Simulation Handler
  const handleSimulateScenario = async (
    scenario: 'PIPE_BURST' | 'SEWER_OVERFLOW' | 'WATER_QUALITY_ALERT' | 'LOW_PRESSURE' | 'PUMP_FAILURE' | 'RESET'
  ) => {
    setIsSimulating(true);
    try {
      await api.simulateIoTEvidence(scenario);
      await loadAllData();
    } catch (err: any) {
      alert(`Simulation failed: ${err.message}`);
    } finally {
      setIsSimulating(false);
    }
  };

  // Gateway Actions
  const handleSelectCouncilFromGateway = (role: UserRole) => {
    setCurrentRole(role);
    setIsAuthenticatedCouncil(true);
    setPortalMode('council');
    setActiveTab('dashboard');
  };

  const handleSelectCitizenChannelFromGateway = (channel: 'whatsapp' | 'ussd' | 'web') => {
    setCurrentRole('Citizen');
    setPortalMode('citizen');
    if (channel === 'whatsapp') {
      setActiveTab('whatsapp');
    } else if (channel === 'ussd') {
      setActiveTab('ussd');
    } else {
      setActiveTab('dashboard');
    }
  };

  const handleRoleChange = (role: UserRole) => {
    if (role === 'Citizen') {
      setCurrentRole('Citizen');
      setPortalMode('citizen');
    } else {
      if (!isAuthenticatedCouncil) {
        setIsLoginModalOpen(true);
      } else {
        setCurrentRole(role);
        setPortalMode('council');
      }
    }
  };

  const handleLoginSuccess = (role: UserRole) => {
    setIsAuthenticatedCouncil(true);
    setCurrentRole(role);
    setPortalMode('council');
    setActiveTab('dashboard');
  };

  const handleCouncilLogout = () => {
    setIsAuthenticatedCouncil(false);
    setPortalMode('gateway');
  };

  const activeAlertsCount = alerts.filter((a) => a.status === 'ACTIVE').length;
  const openRequestsCount = requests.filter((r) => r.status !== 'Resolved' && r.status !== 'Closed').length;

  // View 1: Portal Gateway / Login Selection Screen
  if (portalMode === 'gateway') {
    return (
      <PortalGateway
        onSelectCouncil={handleSelectCouncilFromGateway}
        onSelectCitizenChannel={handleSelectCitizenChannelFromGateway}
        currentLanguage={currentLanguage}
        onLanguageChange={setCurrentLanguage}
      />
    );
  }

  // View 2: Citizen Interface
  if (portalMode === 'citizen' || currentRole === 'Citizen') {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-emerald-500 selection:text-white">
        {/* Taller AppBar */}
        <Navbar
          currentRole="Citizen"
          onRoleChange={handleRoleChange}
          currentLanguage={currentLanguage}
          onLanguageChange={setCurrentLanguage}
          activeAlertsCount={activeAlertsCount}
          onSimulateClick={handleSimulateScenario}
          onNavigateToAI={() => {}}
          isSimulating={isSimulating}
          onOpenLoginModal={() => setIsLoginModalOpen(true)}
          isAuthenticatedCouncil={isAuthenticatedCouncil}
          onCouncilLogout={handleCouncilLogout}
          onReturnToGateway={() => setPortalMode('gateway')}
        />

        {/* Citizen Sub-Navigation & Channel Switcher */}
        <div className="bg-slate-900/90 border-b border-slate-800 px-6 py-3">
          <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <button
                onClick={() => setPortalMode('gateway')}
                className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-white font-semibold transition bg-slate-800/80 px-2.5 py-1.5 rounded-lg cursor-pointer"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>Exit to Portal Gateway</span>
              </button>
              <span className="text-xs text-slate-400">Citizen Access Channel:</span>
            </div>

            {/* Quick Channel Switching Pills */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => setActiveTab('whatsapp')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer ${
                  activeTab === 'whatsapp'
                    ? 'bg-green-500 text-white shadow-md shadow-green-950/50'
                    : 'bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white'
                }`}
              >
                <MessageSquare className="h-3.5 w-3.5" />
                <span>WhatsApp Assistant</span>
              </button>
              <button
                onClick={() => setActiveTab('ussd')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer ${
                  activeTab === 'ussd'
                    ? 'bg-orange-500 text-white shadow-md shadow-orange-950/50'
                    : 'bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white'
                }`}
              >
                <Smartphone className="h-3.5 w-3.5" />
                <span>USSD (*719#)</span>
              </button>
              <button
                onClick={() => setActiveTab('dashboard')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer ${
                  activeTab === 'dashboard'
                    ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                    : 'bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white'
                }`}
              >
                <Globe className="h-3.5 w-3.5" />
                <span>Citizen Web Desk</span>
              </button>
            </div>
          </div>
        </div>

        {/* Citizen Content Router */}
        <div className="flex-1 p-4 sm:p-6 lg:p-8 bg-slate-950 overflow-y-auto">
          {activeTab === 'ussd' ? (
            <div className="max-w-4xl mx-auto space-y-6">
              <div className="flex items-center justify-between bg-slate-900/80 border border-slate-800 p-4 rounded-2xl">
                <div>
                  <h3 className="text-sm font-bold text-white flex items-center gap-2">
                    <Smartphone className="h-4 w-4 text-orange-400" />
                    USSD Interactive Dialler (*719#)
                  </h3>
                  <p className="text-xs text-slate-400">Zero-data low-bandwidth GSM protocol simulation for all mobile phones</p>
                </div>
                <button
                  onClick={() => setActiveTab('whatsapp')}
                  className="text-xs text-green-400 hover:underline font-semibold cursor-pointer"
                >
                  Switch to WhatsApp Assistant →
                </button>
              </div>
              <USSDSimulator currentLanguage={currentLanguage} onServiceCreated={loadAllData} onPaymentCompleted={loadAllData} />
            </div>
          ) : activeTab === 'whatsapp' ? (
            <div className="max-w-4xl mx-auto space-y-6">
              <div className="flex items-center justify-between bg-slate-900/80 border border-slate-800 p-4 rounded-2xl">
                <div>
                  <h3 className="text-sm font-bold text-white flex items-center gap-2">
                    <MessageSquare className="h-4 w-4 text-green-400" />
                    WhatsApp Municipal Assistant
                  </h3>
                  <p className="text-xs text-slate-400">Meta WhatsApp Cloud API integration with multi-language AI assistant</p>
                </div>
                <button
                  onClick={() => setActiveTab('ussd')}
                  className="text-xs text-orange-400 hover:underline font-semibold cursor-pointer"
                >
                  Switch to USSD (*719#) →
                </button>
              </div>
              <WhatsAppSimulator currentLanguage={currentLanguage} onTicketLogged={loadAllData} onPaymentCompleted={loadAllData} />
            </div>
          ) : (
            <CitizenPortalView
              requests={requests}
              wards={wards}
              onOpenUSSD={() => setActiveTab('ussd')}
              onOpenWhatsApp={() => setActiveTab('whatsapp')}
              onRefresh={loadAllData}
              currentLanguage={currentLanguage}
              onSwitchToCouncilLogin={() => setIsLoginModalOpen(true)}
            />
          )}
        </div>

        <CouncilLoginModal
          isOpen={isLoginModalOpen}
          onClose={() => setIsLoginModalOpen(false)}
          onLoginSuccess={handleLoginSuccess}
        />
      </div>
    );
  }

  // View 3: Council Management Suite (strictly council operations, no citizen access channels in sidebar)
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-emerald-500 selection:text-white">
      {/* Taller Universal Navbar */}
      <Navbar
        currentRole={currentRole}
        onRoleChange={handleRoleChange}
        currentLanguage={currentLanguage}
        onLanguageChange={setCurrentLanguage}
        activeAlertsCount={activeAlertsCount}
        onSimulateClick={handleSimulateScenario}
        onNavigateToAI={() => setActiveTab('ai-command')}
        isSimulating={isSimulating}
        onOpenLoginModal={() => setIsLoginModalOpen(true)}
        isAuthenticatedCouncil={isAuthenticatedCouncil}
        onCouncilLogout={handleCouncilLogout}
        onReturnToGateway={() => setPortalMode('gateway')}
      />

      {/* Council Operational Workspace */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Structural Sidebar (Council Only) */}
        <Sidebar
          activeTab={activeTab}
          onTabChange={setActiveTab}
          activeAlertsCount={activeAlertsCount}
          openRequestsCount={openRequestsCount}
        />

        {/* Main Operational Stage */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 bg-slate-950">
          <div className="max-w-7xl mx-auto">
            {activeTab === 'dashboard' && (
              <ExecutiveDashboard
                summary={summary}
                currentRole={currentRole}
                onNavigateToTab={setActiveTab}
                onRunSimulation={handleSimulateScenario}
              />
            )}

            {activeTab === 'ai-command' && (
              <AICommandCentre
                currentRole={currentRole}
                currentLanguage={currentLanguage}
                onLanguageChange={setCurrentLanguage}
                onNavigateToTab={setActiveTab}
              />
            )}

            {activeTab === 'water-iot' && (
              <WaterIntelligence
                sensors={sensors}
                alerts={alerts}
                segments={segments}
                onSimulate={handleSimulateScenario}
                isSimulating={isSimulating}
              />
            )}

            {activeTab === 'gis-map' && (
              <GISMapView
                sensors={sensors}
                wards={wards}
                requests={requests}
                projects={projects}
                segments={segments}
                onSelectSensor={() => {}}
                onSimulate={handleSimulateScenario}
                isSimulating={isSimulating}
              />
            )}

            {activeTab === 'finance' && (
              <FinanceModule
                departments={departments}
                revenueSources={revenueSources}
                accounts={accounts}
                invoices={invoices}
                payments={payments}
                forecast={forecast}
                currentRole={currentRole}
                onRefreshData={loadAllData}
              />
            )}

            {activeTab === 'civic-services' && (
              <CitizenServicesModule
                requests={requests}
                parcels={parcels}
                applications={applications}
                roads={roads}
                projects={projects}
                currentRole={currentRole}
                onRefresh={loadAllData}
              />
            )}

            {activeTab === 'audit' && (
              <AuditBlockchainModule
                chain={auditChain}
                verification={auditVerification}
                onRefresh={loadAllData}
              />
            )}

            {activeTab === 'architecture' && <ArchitectureDocs />}
          </div>
        </main>
      </div>

      {/* Council Security Login Modal */}
      <CouncilLoginModal
        isOpen={isLoginModalOpen}
        onClose={() => setIsLoginModalOpen(false)}
        onLoginSuccess={handleLoginSuccess}
      />
    </div>
  );
}

export default App;
