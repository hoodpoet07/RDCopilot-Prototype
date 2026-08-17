import {
  DashboardSummary,
  IoTSensor,
  IoTAlert,
  WaterPipelineSegment,
  ServiceRequest,
  BlockchainAuditRecord,
  AIMessage,
  UserRole,
  LanguageCode,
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
} from '../types';

import {
  fallbackWards,
  fallbackAccounts,
  fallbackInvoices,
  fallbackPayments,
  fallbackDepartments,
  fallbackRevenueSources,
  fallbackSensors,
  fallbackAlerts,
  fallbackPipelineSegments,
  fallbackServiceRequests,
  fallbackLandParcels,
  fallbackLandApplications,
  fallbackRoads,
  fallbackProjects,
  fallbackAuditChain,
  fallbackDashboardSummary,
} from './mockFallbackData';

const API_BASE = '/api';

// In-memory runtime cache ensuring offline/preview resilience
const memoryStore = {
  wards: [...fallbackWards],
  accounts: [...fallbackAccounts],
  invoices: [...fallbackInvoices],
  payments: [...fallbackPayments],
  departments: [...fallbackDepartments],
  revenueSources: [...fallbackRevenueSources],
  sensors: [...fallbackSensors],
  alerts: [...fallbackAlerts],
  pipelineSegments: [...fallbackPipelineSegments],
  serviceRequests: [...fallbackServiceRequests],
  landParcels: [...fallbackLandParcels],
  landApplications: [...fallbackLandApplications],
  roads: [...fallbackRoads],
  projects: [...fallbackProjects],
  auditChain: [...fallbackAuditChain],
};

async function safeFetch<T>(url: string, options?: RequestInit, fallbackData?: T): Promise<T> {
  try {
    const controller = new AbortController();
    const id = setTimeout(() => controller.abort(), 4000);
    const res = await fetch(url, {
      ...options,
      signal: controller.signal,
    });
    clearTimeout(id);
    if (!res.ok) {
      throw new Error(`HTTP Error ${res.status}`);
    }
    return await res.json();
  } catch (err) {
    if (fallbackData !== undefined) {
      return fallbackData;
    }
    throw err;
  }
}

export const api = {
  async getDashboard(): Promise<DashboardSummary> {
    const totalRev = memoryStore.revenueSources.reduce((a, b) => a + b.collectedUSD, 0);
    const targetRev = memoryStore.revenueSources.reduce((a, b) => a + b.targetUSD, 0);
    const totalExp = memoryStore.departments.reduce((a, b) => a + b.spentUSD, 0);
    const totalBud = memoryStore.departments.reduce((a, b) => a + b.allocatedUSD, 0);

    const calculatedSummary: DashboardSummary = {
      ...fallbackDashboardSummary,
      totalRevenueUSD: totalRev,
      targetRevenueUSD: targetRev,
      totalExpenditureUSD: totalExp,
      totalBudgetUSD: totalBud,
      activeServiceRequestsCount: memoryStore.serviceRequests.length,
      openCitizenIssues: memoryStore.serviceRequests.filter((r) => r.status !== 'Resolved').length,
      totalSensorsCount: memoryStore.sensors.length,
      onlineSensorsCount: memoryStore.sensors.filter((s) => s.status !== 'OFFLINE').length,
      criticalAlertsCount: memoryStore.alerts.filter((a) => a.severity === 'CRITICAL').length,
    };

    return safeFetch<DashboardSummary>(`${API_BASE}/dashboard`, undefined, calculatedSummary);
  },

  async getFinance(): Promise<{
    departments: BudgetDepartment[];
    revenueSources: RevenueSource[];
    accounts: CouncilAccount[];
    invoices: InvoiceRecord[];
    payments: PaymentRecord[];
    forecast: Array<{ month: string; actual: number | null; forecast: number }>;
  }> {
    const fallbackFinance = {
      departments: memoryStore.departments,
      revenueSources: memoryStore.revenueSources,
      accounts: memoryStore.accounts,
      invoices: memoryStore.invoices,
      payments: memoryStore.payments,
      forecast: [
        { month: 'Mar 2026', actual: 182000, forecast: 180000 },
        { month: 'Apr 2026', actual: 195000, forecast: 190000 },
        { month: 'May 2026', actual: 210000, forecast: 205000 },
        { month: 'Jun 2026', actual: 228000, forecast: 220000 },
        { month: 'Jul 2026', actual: 245000, forecast: 240000 },
        { month: 'Aug 2026', actual: 216700, forecast: 255000 },
        { month: 'Sep 2026 (Est)', actual: null, forecast: 268000 },
        { month: 'Oct 2026 (Est)', actual: null, forecast: 280000 },
        { month: 'Nov 2026 (Est)', actual: null, forecast: 295000 },
      ],
    };

    return safeFetch(`${API_BASE}/finance`, undefined, fallbackFinance);
  },

  async createInvoice(payload: {
    accountId: string;
    amountUSD: number;
    description: string;
    dueDate?: string;
    actorName: string;
    actorRole: string;
  }): Promise<{ success: boolean; invoice: InvoiceRecord; account: CouncilAccount; auditHash: string }> {
    const newInv: InvoiceRecord = {
      id: `INV-2026-${Math.floor(100 + Math.random() * 900)}`,
      accountId: payload.accountId,
      residentName: payload.actorName || 'Resident',
      ward: 4,
      amount: payload.amountUSD || 50,
      description: payload.description || 'Council Rates Assessment',
      dueDate: payload.dueDate || '2026-09-30',
      status: 'Unpaid',
      createdDate: new Date().toISOString().split('T')[0],
    };

    const acc = memoryStore.accounts.find((a) => a.id === payload.accountId) || memoryStore.accounts[0];
    acc.outstandingBalance = Number((acc.outstandingBalance + newInv.amount).toFixed(2));
    memoryStore.invoices.unshift(newInv);

    const fallbackResult = {
      success: true,
      invoice: newInv,
      account: acc,
      auditHash: `sha256-inv-${Date.now()}`,
    };

    return safeFetch(
      `${API_BASE}/invoices/create`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      },
      fallbackResult
    );
  },

  async getIoT(): Promise<{
    sensors: IoTSensor[];
    alerts: IoTAlert[];
    pipelineSegments: WaterPipelineSegment[];
  }> {
    const fallbackIoT = {
      sensors: memoryStore.sensors,
      alerts: memoryStore.alerts,
      pipelineSegments: memoryStore.pipelineSegments,
    };
    return safeFetch(`${API_BASE}/iot`, undefined, fallbackIoT);
  },

  async simulateIoTEvidence(
    scenario: 'PIPE_BURST' | 'SEWER_OVERFLOW' | 'WATER_QUALITY_ALERT' | 'LOW_PRESSURE' | 'PUMP_FAILURE' | 'RESET'
  ): Promise<{
    success: boolean;
    scenario: string;
    message: string;
    activeAlerts: IoTAlert[];
    sensors: IoTSensor[];
  }> {
    // Apply simulation to local state as well
    if (scenario === 'RESET') {
      memoryStore.sensors = [...fallbackSensors];
      memoryStore.alerts = [...fallbackAlerts];
    } else if (scenario === 'PIPE_BURST') {
      const w4 = memoryStore.sensors.find((s) => s.id === 'W-04');
      const w3 = memoryStore.sensors.find((s) => s.id === 'W-03');
      if (w4 && w3) {
        w3.readings.flowRateLpm = 82;
        w3.readings.pressureBar = 4.1;
        w4.readings.flowRateLpm = 20;
        w4.readings.pressureBar = 1.1;
        w4.status = 'CRITICAL';
      }
    } else if (scenario === 'SEWER_OVERFLOW') {
      const s14 = memoryStore.sensors.find((s) => s.id === 'S-014');
      if (s14) {
        s14.readings.sewerLevelPercent = 96;
        s14.readings.overflowDetected = true;
        s14.status = 'CRITICAL';
      }
    } else if (scenario === 'WATER_QUALITY_ALERT') {
      const wq4 = memoryStore.sensors.find((s) => s.id === 'WQ-04');
      if (wq4) {
        wq4.readings.ph = 5.9;
        wq4.readings.turbidityNtu = 18.0;
        wq4.readings.tdsPpm = 780;
        wq4.readings.chlorineMgL = 0.1;
        wq4.status = 'CRITICAL';
      }
    }

    const fallbackSim = {
      success: true,
      scenario,
      message: `Scenario '${scenario}' applied to IoT telemetry.`,
      activeAlerts: memoryStore.alerts,
      sensors: memoryStore.sensors,
    };

    return safeFetch(
      `${API_BASE}/iot/simulate`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ scenario }),
      },
      fallbackSim
    );
  },

  async getServices(): Promise<ServiceRequest[]> {
    return safeFetch(`${API_BASE}/services`, undefined, memoryStore.serviceRequests);
  },

  async createServiceRequest(
    payload: Partial<ServiceRequest>
  ): Promise<{ success: boolean; serviceRequest: ServiceRequest }> {
    const prefix = payload.category === 'Water' ? 'WTR' : payload.category === 'Roads' ? 'RD' : 'REQ';
    const newReq: ServiceRequest = {
      id: `${prefix}-2026-${Math.floor(10000 + Math.random() * 90000)}`,
      channel: payload.channel || 'Web',
      category: payload.category || 'Water',
      ward: payload.ward || 4,
      locationDetails: payload.locationDetails || 'Mazowe Ward Area',
      description: payload.description || 'Citizen civic issue logged',
      citizenName: payload.citizenName || 'Resident',
      citizenPhone: payload.citizenPhone || '+263770000000',
      status: 'Received',
      priority: payload.priority || 'MEDIUM',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    memoryStore.serviceRequests.unshift(newReq);

    return safeFetch(
      `${API_BASE}/services`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      },
      { success: true, serviceRequest: newReq }
    );
  },

  async updateServiceStatus(
    id: string,
    status: string,
    assignedOfficer?: string
  ): Promise<{ success: boolean; serviceRequest: ServiceRequest }> {
    const item = memoryStore.serviceRequests.find((s) => s.id === id);
    if (item) {
      item.status = status as any;
      if (assignedOfficer) item.assignedOfficer = assignedOfficer;
      item.updatedAt = new Date().toISOString();
    }

    return safeFetch(
      `${API_BASE}/services/${id}`,
      {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status, assignedOfficer }),
      },
      { success: true, serviceRequest: item || memoryStore.serviceRequests[0] }
    );
  },

  async sendUSSD(payload: {
    sessionId: string;
    input: string;
    step?: string;
    sessionState?: any;
    language?: string;
  }): Promise<{
    text: string;
    nextStep: string;
    sessionState: any;
    isSessionEnd: boolean;
    createdRequest?: ServiceRequest;
    paymentResult?: any;
  }> {
    const fallbackUSSD = {
      text: `RURAL DISTRICT COUNCIL (*719#)\n1. Report Fault\n2. Check Balance & Pay\n3. Track Ticket\n4. Language / Mutauro`,
      nextStep: 'MAIN_MENU',
      sessionState: { step: 'MAIN_MENU', language: 'en', data: {} },
      isSessionEnd: false,
    };

    return safeFetch(
      `${API_BASE}/ussd/session`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      },
      fallbackUSSD
    );
  },

  async sendWhatsApp(payload: {
    message: string;
    senderPhone: string;
    senderName: string;
  }): Promise<{
    reply: string;
    senderPhone: string;
    timestamp: string;
    structuredPayload?: any;
  }> {
    const fallbackWhatsApp = {
      reply: `Hello ${payload.senderName}!\n\nThank you for reaching out to Rural District Council Civic Desk.\n\nYour message: "${payload.message}" has been received by our automated assistant.\n\nTo report a fault or query your statement, you can reply directly. For secure bill settlement with your PIN, please use USSD (*719#) or the Citizen Portal.`,
      senderPhone: payload.senderPhone,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    return safeFetch(
      `${API_BASE}/whatsapp/message`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      },
      fallbackWhatsApp
    );
  },

  async processPayment(payload: {
    accountId: string;
    amountUSD: number;
    phone: string;
    channel: 'USSD' | 'WhatsApp' | 'Web Portal';
    provider: 'EcoCash' | 'InnBucks' | 'OneMoney' | 'ZimSwitch';
  }): Promise<any> {
    const acc = memoryStore.accounts.find((a) => a.id === payload.accountId) || memoryStore.accounts[0];
    acc.outstandingBalance = Math.max(0, Number((acc.outstandingBalance - payload.amountUSD).toFixed(2)));

    const newPayment: PaymentRecord = {
      id: `PAY-${Math.floor(10000 + Math.random() * 90000)}`,
      accountId: acc.id,
      residentName: acc.residentName,
      amount: payload.amountUSD,
      channel: payload.channel,
      provider: payload.provider,
      reference: `${payload.provider.toUpperCase().slice(0, 3)}-${Math.floor(10000000 + Math.random() * 90000000)}`,
      timestamp: new Date().toISOString(),
      status: 'Completed',
      auditHash: `sha256-pay-${Date.now()}`,
    };

    memoryStore.payments.unshift(newPayment);

    const fallbackPay = {
      success: true,
      transactionId: newPayment.id,
      reference: newPayment.reference,
      accountId: acc.id,
      amountUSD: payload.amountUSD,
      newBalanceUSD: acc.outstandingBalance,
      auditHash: newPayment.auditHash,
    };

    return safeFetch(
      `${API_BASE}/payments`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      },
      fallbackPay
    );
  },

  async getAuditLedger(): Promise<{
    chain: BlockchainAuditRecord[];
    verification: { isValid: boolean; totalBlocks: number; brokenBlockIndex?: number };
  }> {
    const fallbackAudit = {
      chain: memoryStore.auditChain,
      verification: { isValid: true, totalBlocks: memoryStore.auditChain.length },
    };
    return safeFetch(`${API_BASE}/audit`, undefined, fallbackAudit);
  },

  async verifyAuditChain(): Promise<{ isValid: boolean; totalBlocks: number; verifiedAt: string }> {
    const fallbackVerify = {
      isValid: true,
      totalBlocks: memoryStore.auditChain.length,
      verifiedAt: new Date().toISOString(),
    };
    return safeFetch(
      `${API_BASE}/audit/verify`,
      { method: 'POST' },
      fallbackVerify
    );
  },

  async getLandData(): Promise<{
    parcels: LandParcel[];
    applications: LandApplication[];
  }> {
    const fallbackLand = {
      parcels: memoryStore.landParcels,
      applications: memoryStore.landApplications,
    };
    return safeFetch(`${API_BASE}/land`, undefined, fallbackLand);
  },

  async getRoads(): Promise<RoadAsset[]> {
    return safeFetch(`${API_BASE}/roads`, undefined, memoryStore.roads);
  },

  async getProjects(): Promise<CapitalProject[]> {
    return safeFetch(`${API_BASE}/projects`, undefined, memoryStore.projects);
  },

  async getWards(): Promise<WardInfo[]> {
    return safeFetch(`${API_BASE}/wards`, undefined, memoryStore.wards);
  },

  async askAI(payload: {
    prompt: string;
    userRole: UserRole;
    userName: string;
    ward?: number;
    language: LanguageCode;
  }): Promise<AIMessage> {
    const fallbackAI: AIMessage = {
      id: `AI-${Date.now()}`,
      sender: 'assistant',
      content: `### Executive Operational Summary\n\n1. **Critical Water Infrastructure Alert**: Dzivare trunk line (W-03 to W-04) indicates differential flow loss of 62 L/min.\n2. **Sanitation Surcharge**: Musana trunk manhole (S-014) is at 96% surcharge.\n3. **Fiscal Utilization**: Roads department is 107.5% utilized against annual allocation.\n4. **Actionable Directive**: Isolate Valve V-042, dispatch Ward 4 rapid repair unit with HDPE coupler, and review contractor milestones.`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    return safeFetch(
      `${API_BASE}/ai/chat`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      },
      fallbackAI
    );
  },
};
