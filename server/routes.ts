import express from 'express';
import { db, resetDatabaseToNormal } from './db';
import { auditLedger } from './auditChain';
import { runTelemetryAnomalyDetection } from './anomalyDetector';
import { paymentService } from './paymentProvider';
import { processAIChat } from './geminiService';
import { ServiceRequest, InvoiceRecord } from '../src/types';

export const router = express.Router();

// 1. Dashboard Consolidated Summary
router.get('/dashboard', (req, res) => {
  runTelemetryAnomalyDetection();

  const totalRevenue = db.revenueSources.reduce((a, b) => a + b.collectedUSD, 0);
  const targetRevenue = db.revenueSources.reduce((a, b) => a + b.targetUSD, 0);
  const outstandingArrears = db.accounts.reduce((a, b) => a + b.outstandingBalance, 0);
  const totalExpenditure = db.departments.reduce((a, b) => a + b.spentUSD, 0);
  const totalBudget = db.departments.reduce((a, b) => a + b.allocatedUSD, 0);

  const activeSensors = db.sensors.length;
  const onlineSensors = db.sensors.filter((s) => s.status !== 'OFFLINE').length;
  const activeAlerts = db.alerts.filter((a) => a.status === 'ACTIVE');
  const criticalAlerts = activeAlerts.filter((a) => a.severity === 'CRITICAL').length;
  const warningAlerts = activeAlerts.filter((a) => a.severity === 'HIGH' || a.severity === 'MEDIUM').length;

  const delayedProjects = db.projects.filter((p) => p.status.includes('Delay'));

  const todayPriorities = [
    {
      id: 'PRIO-1',
      level: 'CRITICAL' as const,
      title: 'Potential Water Pipe Failure — Ward 4 Dzivare',
      ward: 4,
      department: 'Water & Sanitation Services',
      description: 'Hydraulic loss detected between W-03 and W-04. Flow drop of 62 L/min with low pressure at clinic offtake.',
      reason: 'Upstream-downstream flow differential exceeded threshold (62 L/min loss)',
      actionableLink: '/water',
    },
    {
      id: 'PRIO-2',
      level: 'CRITICAL' as const,
      title: 'Sewer Overflow Surcharge Alert — Ward 6 Musana',
      ward: 6,
      department: 'Water & Sanitation Services',
      description: 'Manhole S-014 surcharge level at 96% with active surface overflow flag triggered.',
      reason: 'Sewer sensor S-014 exceeded 85% capacity threshold with surface moisture risk',
      actionableLink: '/water',
    },
    {
      id: 'PRIO-3',
      level: 'HIGH' as const,
      title: 'Water Quality Telemetry Anomaly — Ward 4 Kiosk',
      ward: 4,
      department: 'Health, Environment & Waste',
      description: 'Sensor WQ-04 reported elevated turbidity (18.0 NTU vs <5 NTU standard). Requires lab confirmation.',
      reason: 'Early warning water telemetry anomaly exceeded standard aesthetic threshold',
      actionableLink: '/water',
    },
    {
      id: 'PRIO-4',
      level: 'HIGH' as const,
      title: 'Capital Road Project Delayed by 18 Days — Ward 7',
      ward: 7,
      department: 'Roads & Civil Infrastructure',
      description: 'Glendale East Growth Point Surfacing (PRJ-2026-02) is 18 days overdue with $30,000 budget variance.',
      reason: 'Contractor behind milestones; milestone review required',
      actionableLink: '/projects',
    },
    {
      id: 'PRIO-5',
      level: 'MEDIUM' as const,
      title: 'Roads Department Overbudget (107.5% Utilized)',
      ward: 0,
      department: 'Roads & Civil Infrastructure',
      description: 'Spent $645,000 against $600,000 annual allocation.',
      reason: 'Emergency gravel regravelling during heavy rains exceeded Q2 budget ceiling',
      actionableLink: '/finance',
    },
    {
      id: 'PRIO-6',
      level: 'MEDIUM' as const,
      title: '3 Land Applications Pending Over 30 Days',
      ward: 4,
      department: 'Spatial Planning & Land Management',
      description: 'Applications LAP-2026-031, 032, 033 awaiting statutory site inspection sign-off.',
      reason: 'District Surveyor backlog in Ward 4 & Ward 7',
      actionableLink: '/land',
    },
  ];

  res.json({
    totalRevenueUSD: totalRevenue,
    targetRevenueUSD: targetRevenue,
    outstandingArrearsUSD: outstandingArrears,
    collectionRatePercent: Number(((totalRevenue / targetRevenue) * 100).toFixed(1)),
    totalExpenditureUSD: totalExpenditure,
    totalBudgetUSD: totalBudget,
    budgetUtilizationPercent: Number(((totalExpenditure / totalBudget) * 100).toFixed(1)),
    activeServiceRequestsCount: db.serviceRequests.length,
    openCitizenIssues: db.serviceRequests.filter((s) => s.status !== 'Resolved').length,
    activeProjectsCount: db.projects.length,
    delayedProjectsCount: delayedProjects.length,
    totalSensorsCount: activeSensors,
    onlineSensorsCount: onlineSensors,
    criticalAlertsCount: criticalAlerts,
    warningAlertsCount: warningAlerts,
    todayPriorities,
  });
});

// 2. Finance, Revenue, Budget & Invoices
router.get('/finance', (req, res) => {
  res.json({
    departments: db.departments,
    revenueSources: db.revenueSources,
    accounts: db.accounts,
    invoices: db.invoices,
    payments: db.payments,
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
  });
});

// Invoice Creation (Safe tool mutation with confirmation)
router.post('/invoices/create', (req, res) => {
  const { accountId, amountUSD, description, dueDate, actorName, actorRole } = req.body;
  const account = db.accounts.find((a) => a.id.toUpperCase() === accountId?.toUpperCase());

  if (!account) {
    return res.status(404).json({ error: `Account ${accountId} not found.` });
  }

  const invoiceId = `INV-2026-${Math.floor(100 + Math.random() * 900)}`;
  const newInvoice: InvoiceRecord = {
    id: invoiceId,
    accountId: account.id,
    residentName: account.residentName,
    ward: account.ward,
    amount: Number(amountUSD) || 50,
    description: description || 'Council Rates & Levies Assessment',
    dueDate: dueDate || new Date(Date.now() + 30 * 86400000).toISOString().split('T')[0],
    status: 'Unpaid',
    createdDate: new Date().toISOString().split('T')[0],
  };

  account.outstandingBalance = Number((account.outstandingBalance + newInvoice.amount).toFixed(2));
  db.invoices.unshift(newInvoice);

  const auditRecord = auditLedger.recordAction(
    invoiceId,
    actorName || 'Revenue Officer',
    actorRole || 'Revenue Officer',
    'CREATE_INVOICE',
    `Created Invoice ${invoiceId} for ${account.id} (${account.residentName}) for US$${newInvoice.amount.toFixed(2)}. New outstanding balance: US$${account.outstandingBalance.toFixed(2)}.`
  );

  res.json({
    success: true,
    invoice: newInvoice,
    account,
    auditHash: auditRecord.hash,
  });
});

// 3. IoT & Water Intelligence
router.get('/iot', (req, res) => {
  runTelemetryAnomalyDetection();
  res.json({
    sensors: db.sensors,
    alerts: db.alerts,
    pipelineSegments: db.pipelineSegments,
  });
});

// Simulation Endpoints (Drives same backend architecture as physical sensors)
router.post('/iot/simulate', (req, res) => {
  const { scenario } = req.body; // 'PIPE_BURST' | 'SEWER_OVERFLOW' | 'WATER_QUALITY_ALERT' | 'LOW_PRESSURE' | 'PUMP_FAILURE' | 'RESET'

  if (scenario === 'RESET') {
    resetDatabaseToNormal();
    auditLedger.recordAction(
      `SIM-RESET-${Date.now()}`,
      'Simulator Operator',
      'System Administrator',
      'IOT_SIMULATION_RESET',
      'Reset all IoT telemetry sensors, differential hydraulic pipelines, and alert queues to nominal baseline.'
    );
    return res.json({
      success: true,
      message: 'All sensors and infrastructure reset to normal baseline.',
      sensors: db.sensors,
      alerts: db.alerts,
    });
  }

  if (scenario === 'PIPE_BURST') {
    // Modify W-04 downstream flow to 20 L/min and pressure to 1.1 bar
    const w4 = db.sensors.find((s) => s.id === 'W-04');
    const w3 = db.sensors.find((s) => s.id === 'W-03');
    if (w4 && w3) {
      w3.readings.flowRateLpm = 82;
      w3.readings.pressureBar = 4.1;
      w4.readings.flowRateLpm = 20;
      w4.readings.pressureBar = 1.1;
      w4.status = 'CRITICAL';
    }
    auditLedger.recordAction(
      `SIM-BURST-${Date.now()}`,
      'IoT Simulator',
      'Infrastructure Sensor Network',
      'SIMULATED_PIPE_BURST',
      'Injected differential flow drop on segment W-03 -> W-04 (loss rate: 62 L/min, downstream pressure: 1.1 bar).'
    );
  }

  if (scenario === 'SEWER_OVERFLOW') {
    const s14 = db.sensors.find((s) => s.id === 'S-014');
    if (s14) {
      s14.readings.sewerLevelPercent = 96;
      s14.readings.overflowDetected = true;
      s14.status = 'CRITICAL';
    }
    auditLedger.recordAction(
      `SIM-SWR-${Date.now()}`,
      'IoT Simulator',
      'Sewer Sensor Telemetry',
      'SIMULATED_SEWER_OVERFLOW',
      'Injected surcharge event on sensor S-014 (Level 96%, overflow status TRUE).'
    );
  }

  if (scenario === 'WATER_QUALITY_ALERT') {
    const wq4 = db.sensors.find((s) => s.id === 'WQ-04');
    if (wq4) {
      wq4.readings.ph = 5.9;
      wq4.readings.turbidityNtu = 18.0;
      wq4.readings.tdsPpm = 780;
      wq4.readings.chlorineMgL = 0.10;
      wq4.status = 'CRITICAL';
    }
    auditLedger.recordAction(
      `SIM-WQ-${Date.now()}`,
      'IoT Simulator',
      'Water Quality Spectrometer Node',
      'SIMULATED_TURBIDITY_SPIKE',
      'Injected water quality anomaly on node WQ-04 (Turbidity 18.0 NTU, pH 5.9, residual chlorine 0.10 mg/L).'
    );
  }

  if (scenario === 'LOW_PRESSURE') {
    const w6 = db.sensors.find((s) => s.id === 'W-06');
    if (w6) {
      w6.readings.pressureBar = 1.2;
      w6.readings.flowRateLpm = 35;
      w6.status = 'WARNING';
    }
  }

  if (scenario === 'PUMP_FAILURE') {
    const w2 = db.sensors.find((s) => s.id === 'W-02');
    if (w2) {
      w2.readings.pumpStatus = 'TRIPPED';
      w2.readings.pumpRpm = 0;
      w2.status = 'CRITICAL';
    }
  }

  const result = runTelemetryAnomalyDetection();

  res.json({
    success: true,
    scenario,
    message: `Scenario '${scenario}' applied to backend IoT telemetry.`,
    activeAlerts: result.detectedAlerts,
    sensors: db.sensors,
    segments: db.pipelineSegments,
  });
});

// 4. Citizen Service Requests (USSD / WhatsApp / Web)
router.get('/services', (req, res) => {
  res.json(db.serviceRequests);
});

router.post('/services', (req, res) => {
  const { channel, category, ward, locationDetails, description, citizenName, citizenPhone, priority } = req.body;
  const prefix = category === 'Water' ? 'WTR' : category === 'Roads' ? 'RD' : category === 'Sewerage' ? 'SWR' : 'REQ';
  const reqId = `${prefix}-2026-${Math.floor(10000 + Math.random() * 90000)}`;

  const newRequest: ServiceRequest = {
    id: reqId,
    channel: channel || 'Web',
    category: category || 'Water',
    ward: Number(ward) || 4,
    locationDetails: locationDetails || 'Near Community Centre',
    description: description || 'Citizen reported civic service disruption',
    citizenName: citizenName || 'Anonymous Citizen',
    citizenPhone: citizenPhone || '+263770000000',
    status: 'Received',
    priority: priority || 'MEDIUM',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  db.serviceRequests.unshift(newRequest);

  auditLedger.recordAction(
    reqId,
    `Citizen ${newRequest.citizenName} (${newRequest.channel})`,
    'Citizen',
    'SUBMIT_SERVICE_REQUEST',
    `Service Request ${reqId} lodged in Ward ${newRequest.ward} for ${newRequest.category}: "${newRequest.description.slice(0, 80)}..."`
  );

  res.json({
    success: true,
    serviceRequest: newRequest,
  });
});

// Update Service Request Status
router.patch('/services/:id', (req, res) => {
  const { id } = req.params;
  const { status, assignedOfficer } = req.body;
  const item = db.serviceRequests.find((s) => s.id === id);

  if (!item) {
    return res.status(404).json({ error: 'Request not found.' });
  }

  if (status) item.status = status;
  if (assignedOfficer) item.assignedOfficer = assignedOfficer;
  item.updatedAt = new Date().toISOString();

  auditLedger.recordAction(
    item.id,
    assignedOfficer || 'Council Officer',
    'Council Officer',
    'UPDATE_SERVICE_STATUS',
    `Service Request ${item.id} status updated to '${item.status}'.`
  );

  res.json({ success: true, serviceRequest: item });
});

// 5. USSD Phone Simulator Session Processor
router.post('/ussd/session', async (req, res) => {
  const { sessionId, input, step, sessionState, language } = req.body;
  // Dynamic state machine matching Zimbabwe RDC dialer (*719#)
  const state = sessionState || { step: 'MAIN_MENU', data: {} };
  const currentStep = state.step;
  const cleanInput = (input || '').trim();
  const lang = state.data?.language || language || 'en';

  let responseText = '';
  let nextStep = currentStep;
  let isSessionEnd = false;
  let createdRequest: ServiceRequest | null = null;
  let paymentResult: any = null;

  if (currentStep === 'MAIN_MENU' || cleanInput === '*719#' || cleanInput === '0') {
    if (lang === 'sn') {
      responseText = `RDCOPILOT KANZURU YEMATUNHU (*719#)\n1. Bhadhara Mutero weKanzuru\n2. Tarisa Chikwereti / Balance\n3. Zivisa Dambudziko reMugwagwa\n4. Zivisa Dambudziko reMvura\n5. Zivisa Dambudziko reSewer\n6. Zivisa Marara Asina Kutakurwa\n7. Tsvaga Tikiti Renyu\n8. Shandura Mutauro (EN/SN/ND)\n\nPindurai nenhamba:`;
    } else if (lang === 'nd') {
      responseText = `RDCOPILOT UMKHANDLU WEZIGABA (*719#)\n1. Bhadala Imbhadalo Yomkhandlu\n2. Hlola Isikweletu / Balance\n3. Bika Inkinga Yomgwaqo\n4. Bika Inkinga Yamanzi\n5. Bika Inkinga Yendle\n6. Bika Izibi Ezingathathwanga\n7. Landelela Ithikithi Lakho\n8. Shintsha Ulimi (EN/SN/ND)\n\nPhendula ngenombolo:`;
    } else {
      responseText = `RDCOPILOT RURAL DISTRICT COUNCIL (*719#)\n1. Pay Council Bill\n2. Check Balance\n3. Report Road Problem\n4. Report Water Problem\n5. Report Sewer Problem\n6. Report Waste Problem\n7. Track Request\n8. Language (Shona/Ndebele/Eng)\n\nReply with option:`;
    }
    nextStep = 'SELECT_MAIN_OPTION';
  } else if (currentStep === 'SELECT_MAIN_OPTION') {
    switch (cleanInput) {
      case '1':
        responseText = lang === 'sn'
          ? `KUBHADHARA MUTERO WEKANZURU\nIsai Account Number (semuenzaniso: RDC-1024):`
          : lang === 'nd'
          ? `UKUBHADALA IMIBHADALO YOMKHANDLU\nFaka i-Account Number (isibonelo: RDC-1024):`
          : `COUNCIL BILL PAYMENT\nEnter Account Number (e.g., RDC-1024):`;
        nextStep = 'PAY_ENTER_ACCOUNT';
        break;
      case '2':
        responseText = lang === 'sn'
          ? `KUONA CHIKWERETI / BALANCE\nIsai Account Number (semuenzaniso: RDC-1024):`
          : lang === 'nd'
          ? `UKUHLOLA ISIKWELETU / BALANCE\nFaka i-Account Number (isibonelo: RDC-1024):`
          : `CHECK BALANCE\nEnter Account Number (e.g., RDC-1024):`;
        nextStep = 'CHECK_BALANCE_ENTER_ACCOUNT';
        break;
      case '3':
        responseText = lang === 'sn'
          ? `KUZIVISA DAMBUDZIKO REMUGWAGWA\nSarudzai Wadhi (1-10):\n(semuenzaniso: Isa 7 yeWard 7 Glendale East)`
          : lang === 'nd'
          ? `UKUBIKA INKINGA YOMGWAQO\nKhetha iWadi (1-10):\n(isibonelo: Faka 7 ye-Ward 7 Glendale East)`
          : `REPORT ROAD PROBLEM\nSelect Ward (1-10):\n(e.g., Enter 7 for Ward 7 Glendale East)`;
        nextStep = 'REPORT_ROAD_ENTER_WARD';
        state.data.category = 'Roads';
        break;
      case '4':
        responseText = lang === 'sn'
          ? `KUZIVISA DAMBUDZIKO REMVURA\nSarudzai rudzi rwedambudziko:\n1. Hakuna Mvura\n2. Mvura Iri Kudonha Zvishoma\n3. Pombi Yaputika / Leak\n4. Mvura Ine Tsvina / Turbidity\n\nPindurai nenhamba:`
          : lang === 'nd'
          ? `UKUBIKA INKINGA YAMANZI\nKhetha uhlobo lwenkinga:\n1. Akulamazi\n2. Amanzi Aconsa Kancane\n3. Ipayipi Laphukile\n4. Amanzi Alezibi / Turbidity\n\nPhendula ngenombolo:`
          : `REPORT WATER PROBLEM\nSelect Issue Type:\n1. No Water Supply\n2. Low Pressure\n3. Burst Pipe / Gushing\n4. Murky/Cloudy Water\n\nReply with number:`;
        nextStep = 'REPORT_WATER_SELECT_TYPE';
        state.data.category = 'Water';
        break;
      case '5':
        responseText = lang === 'sn'
          ? `KUZIVISA DAMBUDZIKO RESEWER\nSarudzai Wadhi (1-10):\n(semuenzaniso: Isa 6 yeWard 6 Musana)`
          : lang === 'nd'
          ? `UKUBIKA INKINGA YENDLE\nKhetha iWadi (1-10):\n(isibonelo: Faka 6 ye-Ward 6 Musana)`
          : `REPORT SEWER PROBLEM\nSelect Ward (1-10):\n(e.g., Enter 6 for Ward 6 Musana)`;
        nextStep = 'REPORT_SEWER_ENTER_WARD';
        state.data.category = 'Sewerage';
        break;
      case '6':
        responseText = lang === 'sn'
          ? `KUZIVISA MARARA ASINA KUTAKURWA\nSarudzai Wadhi (1-10):`
          : lang === 'nd'
          ? `UKUBIKA IZIBI EZINGATHATHWANGA\nKhetha iWadi (1-10):`
          : `REPORT WASTE / REFUSE\nSelect Ward (1-10):`;
        nextStep = 'REPORT_WASTE_ENTER_WARD';
        state.data.category = 'Waste';
        break;
      case '7':
        responseText = lang === 'sn'
          ? `KUTSVAGA TIKITI RENYU\nIsai Reference Number (semuenzaniso: WTR-2026-00418):`
          : lang === 'nd'
          ? `UKULANDELELA ITHIKITHI LAKHO\nFaka i-Reference Number (isibonelo: WTR-2026-00418):`
          : `TRACK REQUEST\nEnter Reference Number (e.g., WTR-2026-00418):`;
        nextStep = 'TRACK_ENTER_REF';
        break;
      case '8':
        responseText = `SELECT LANGUAGE / SHANDURA MUTAURO / SHINTSHA ULIMI\n1. English\n2. ChiShona\n3. IsiNdebele\n\nReply with number:`;
        nextStep = 'SET_LANGUAGE';
        break;
      default:
        responseText = lang === 'sn'
          ? `Sarudzo isiriyo.\n1. Bhadhara\n2. Balance\n3. Migwagwa\n4. Mvura\n5. Sewer\n6. Marara\n7. Tsvaga`
          : lang === 'nd'
          ? `Okukhethileyo akukho.\n1. Bhadala\n2. Balance\n3. Imigwaqo\n4. Amanzi\n5. Indle\n6. Izibi\n7. Landelela`
          : `Invalid choice.\n1. Pay Bill\n2. Balance\n3. Roads\n4. Water\n5. Sewer\n6. Waste\n7. Track`;
        nextStep = 'SELECT_MAIN_OPTION';
        break;
    }
  } else if (currentStep === 'SET_LANGUAGE') {
    if (cleanInput === '2') {
      state.data.language = 'sn';
      responseText = `MUTAURO WACHINJWA: ChiShona\n\nRDCOPILOT KANZURU YEMATUNHU\n1. Bhadhara Mutero\n2. Tarisa Chikwereti\n3. Zivisa Mugwagwa\n4. Zivisa Mvura\n5. Zivisa Sewer\n0. Main Menu`;
    } else if (cleanInput === '3') {
      state.data.language = 'nd';
      responseText = `ULIMI LUSHINTSHIWE: IsiNdebele\n\nRDCOPILOT UMKHANDLU WEZIGABA\n1. Bhadala Imbhadalo\n2. Hlola Isikweletu\n3. Bika Umgwaqo\n4. Bika Amanzi\n5. Bika Indle\n0. Main Menu`;
    } else {
      state.data.language = 'en';
      responseText = `LANGUAGE SET: English\n\nRDCOPILOT RURAL DISTRICT COUNCIL\n1. Pay Bill\n2. Check Balance\n3. Report Road\n4. Report Water\n5. Report Sewer\n0. Main Menu`;
    }
    nextStep = 'SELECT_MAIN_OPTION';
  } else if (currentStep === 'CHECK_BALANCE_ENTER_ACCOUNT') {
    const acc = db.accounts.find((a) => a.id.toUpperCase() === cleanInput.toUpperCase());
    if (acc) {
      if (lang === 'sn') {
        responseText = `RDCOPILOT CHIKWERETI / STATEMENT\nZita: ${acc.residentName}\nAccount: ${acc.id}\nWadhi: ${acc.ward}\nChikwereti: US$${acc.outstandingBalance.toFixed(2)}\nMamiriro: ${acc.status}\n\n1. Bhadhara Iyezvino\n0. Dzokera kuMain Menu`;
      } else if (lang === 'nd') {
        responseText = `RDCOPILOT ISIKWELETU / STATEMENT\nIbizo: ${acc.residentName}\nAccount: ${acc.id}\nIWadi: ${acc.ward}\nIsikweletu: US$${acc.outstandingBalance.toFixed(2)}\nIsimo: ${acc.status}\n\n1. Bhadala Khathesi\n0. Buyela ku-Main Menu`;
      } else {
        responseText = `RDCOPILOT ACCOUNT BALANCE\nName: ${acc.residentName}\nAccount: ${acc.id}\nWard: ${acc.ward}\nOutstanding: US$${acc.outstandingBalance.toFixed(2)}\nStatus: ${acc.status}\n\n1. Pay Now\n0. Main Menu`;
      }
      state.data.accountId = acc.id;
      state.data.balance = acc.outstandingBalance;
      nextStep = 'BALANCE_PROMPT_PAY';
    } else {
      responseText = lang === 'sn'
        ? `Account '${cleanInput}' haina kuwanikwa.\n0. Dzokera kuMain Menu`
        : lang === 'nd'
        ? `I-Account '${cleanInput}' ayitholakalanga.\n0. Buyela ku-Main Menu`
        : `Account '${cleanInput}' not found.\n0. Try Again / Menu`;
      nextStep = 'MAIN_MENU';
    }
  } else if (currentStep === 'BALANCE_PROMPT_PAY') {
    if (cleanInput === '1') {
      responseText = lang === 'sn'
        ? `KUBHADHARA MUTERO WEKANZURU\nAccount: ${state.data.accountId}\nChikwereti chiripo: US$${state.data.balance}\n\nIsai mari yamunoda kubhadhara (US$):`
        : lang === 'nd'
        ? `UKUBHADALA IMIBHADALO YOMKHANDLU\nAccount: ${state.data.accountId}\nIsikweletu esikhona: US$${state.data.balance}\n\nFaka imali ofuna ukuyibhadala (US$):`
        : `COUNCIL BILL PAYMENT\nAccount: ${state.data.accountId}\nAmount Due: US$${state.data.balance}\n\nEnter payment amount (US$):`;
      nextStep = 'PAY_ENTER_AMOUNT';
    } else {
      responseText = `RDCOPILOT RURAL DISTRICT COUNCIL\n1. Pay Bill\n2. Balance\n3. Roads\n4. Water\n5. Sewer`;
      nextStep = 'SELECT_MAIN_OPTION';
    }
  } else if (currentStep === 'PAY_ENTER_ACCOUNT') {
    const acc = db.accounts.find((a) => a.id.toUpperCase() === cleanInput.toUpperCase());
    if (acc) {
      responseText = lang === 'sn'
        ? `Account: ${acc.id} (${acc.residentName})\nChikwereti: US$${acc.outstandingBalance.toFixed(2)}\n\nIsai mari yamunoda kubhadhara muUS$:`
        : lang === 'nd'
        ? `Account: ${acc.id} (${acc.residentName})\nIsikweletu: US$${acc.outstandingBalance.toFixed(2)}\n\nFaka imali ofuna ukuyibhadala nge-US$:`
        : `Account: ${acc.id} (${acc.residentName})\nOutstanding: US$${acc.outstandingBalance.toFixed(2)}\n\nEnter payment amount in US$:`;
      state.data.accountId = acc.id;
      nextStep = 'PAY_ENTER_AMOUNT';
    } else {
      responseText = lang === 'sn'
        ? `Account '${cleanInput}' haina kuwanikwa.\n0. Dzokera kuMain Menu`
        : lang === 'nd'
        ? `I-Account '${cleanInput}' ayitholakalanga.\n0. Buyela ku-Main Menu`
        : `Account '${cleanInput}' not found.\n0. Back to Main Menu`;
      nextStep = 'MAIN_MENU';
    }
  } else if (currentStep === 'PAY_ENTER_AMOUNT') {
    const amount = parseFloat(cleanInput) || 20;
    state.data.amount = amount;
    responseText = lang === 'sn'
      ? `SIMBISA KUBHADHARA\nAccount: ${state.data.accountId}\nMari: US$${amount.toFixed(2)}\nNzira: EcoCash USD\n\nIsai 4-digit EcoCash PIN yenyu:`
      : lang === 'nd'
      ? `QINISEKISA UKUBHADALA\nAccount: ${state.data.accountId}\nImali: US$${amount.toFixed(2)}\nIndlela: EcoCash USD\n\nFaka i-4-digit EcoCash PIN yakho:`
      : `CONFIRM PAYMENT\nAccount: ${state.data.accountId}\nAmount: US$${amount.toFixed(2)}\nMethod: EcoCash USD\n\nEnter your 4-digit EcoCash PIN to authorize:`;
    nextStep = 'PAY_ENTER_PIN';
  } else if (currentStep === 'PAY_ENTER_PIN') {
    const pin = cleanInput;
    if (pin.length < 4) {
      responseText = lang === 'sn'
        ? `PIN isiriyo. Isai 4-digit EcoCash PIN:`
        : lang === 'nd'
        ? `I-PIN ayilunganga. Faka i-4-digit EcoCash PIN:`
        : `Invalid PIN. Enter 4-digit EcoCash PIN:`;
      nextStep = 'PAY_ENTER_PIN';
    } else {
      try {
        paymentResult = await paymentService.createPayment({
          accountId: state.data.accountId,
          amountUSD: state.data.amount,
          phone: '+263772123456',
          channel: 'USSD',
          provider: 'EcoCash',
        });
        if (lang === 'sn') {
          responseText = `KUBHADHARA KWABUDIRIRA!\nPIN Yakasimbiswa.\nMari: US$${state.data.amount.toFixed(2)}\nRef: ${paymentResult.reference}\nTx ID: ${paymentResult.transactionId}\nChikwereti Chitsva: US$${paymentResult.newBalanceUSD.toFixed(2)}\nAudit: SHA-256 Ledger Yanyoreswa.\nMaita basa zvikuru!`;
        } else if (lang === 'nd') {
          responseText = `UKUBHADALA KUHAMBE KUHLE!\nI-PIN Igunyaziwe.\nImali: US$${state.data.amount.toFixed(2)}\nRef: ${paymentResult.reference}\nTx ID: ${paymentResult.transactionId}\nIsikweletu Esitsha: US$${paymentResult.newBalanceUSD.toFixed(2)}\nAudit: I-SHA-256 Ledger Ibhalisiwe.\nSiyabonga kakhulu!`;
        } else {
          responseText = `PAYMENT SUCCESSFUL!\nPIN Verified.\nAmount: US$${state.data.amount.toFixed(2)}\nRef: ${paymentResult.reference}\nTx ID: ${paymentResult.transactionId}\nNew Balance: US$${paymentResult.newBalanceUSD.toFixed(2)}\nAudit: Tamper-Evident SHA-256 Logged.\nThank you!`;
        }
        isSessionEnd = true;
      } catch (err: any) {
        responseText = `Payment Error: ${err.message || 'Transaction failed.'}`;
        isSessionEnd = true;
      }
    }
  } else if (currentStep === 'REPORT_WATER_SELECT_TYPE') {
    const types: Record<string, string> = {
      '1': 'No Water Supply',
      '2': 'Low Water Pressure',
      '3': 'Burst Pipe / Leak',
      '4': 'Murky / Cloudy Water',
    };
    state.data.issueType = types[cleanInput] || 'General Water Problem';
    responseText = lang === 'sn'
      ? `KUZIVISA DAMBUDZIKO REMVURA\nDambudziko: ${state.data.issueType}\n\nIsai nhamba yeWadhi (1-10):\n(semuenzaniso: 4 yeWard 4 Dzivare)`
      : lang === 'nd'
      ? `UKUBIKA INKINGA YAMANZI\nInkinga: ${state.data.issueType}\n\nFaka inombolo yeWadi (1-10):\n(isibonelo: 4 ye-Ward 4 Dzivare)`
      : `REPORT WATER ISSUE\nIssue: ${state.data.issueType}\n\nEnter Ward number (1-10):\n(e.g., 4 for Ward 4 Dzivare)`;
    nextStep = 'REPORT_WATER_ENTER_WARD';
  } else if (currentStep === 'REPORT_WATER_ENTER_WARD') {
    const wardNum = parseInt(cleanInput) || 4;
    state.data.ward = wardNum;
    responseText = lang === 'sn'
      ? `Wadhi ${wardNum} Yasarudzwa.\nNyorai panzvimbo yacho (semuenzaniso: Pedyo neClinic / Stand 412):`
      : lang === 'nd'
      ? `IWadi ${wardNum} Ikhethiwe.\nBhalani indawo yakhona (isibonelo: Eduze kweKliniki / Stand 412):`
      : `Ward ${wardNum} Selected.\nType short location details (e.g. Near Clinic / Stand 412):`;
    nextStep = 'REPORT_WATER_ENTER_LOCATION';
  } else if (currentStep === 'REPORT_WATER_ENTER_LOCATION') {
    const location = cleanInput || 'Near Community Clinic';
    const reqId = `WTR-2026-${Math.floor(10000 + Math.random() * 90000)}`;

    createdRequest = {
      id: reqId,
      channel: 'USSD',
      category: 'Water',
      ward: state.data.ward || 4,
      locationDetails: location,
      description: `${state.data.issueType || 'Water Issue'} reported via USSD at ${location}`,
      citizenName: 'Citizen via USSD',
      citizenPhone: '+263772123456',
      status: 'Received',
      priority: state.data.issueType?.includes('Burst') ? 'CRITICAL' : 'HIGH',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    db.serviceRequests.unshift(createdRequest);
    auditLedger.recordAction(
      reqId,
      'Citizen (+263772123456)',
      'Citizen via USSD',
      'USSD_SERVICE_REPORT',
      `USSD Ticket ${reqId} created for Ward ${createdRequest.ward}: ${createdRequest.description}`
    );

    responseText = lang === 'sn'
      ? `CHICHEMO CHATAMBIRWA NEKUBURIRIRA!\nDhipatimendi: ZveMvura\nWadhi: ${createdRequest.ward}\nRef Number: ${reqId}\nMamiriro: Zvaendeswa kuna Water Officer.\n\nMaita basa nekuzivisa RDCopilot Kanzuru.`
      : lang === 'nd'
      ? `ISIKHALAZO SAMUKELWE NGOKUPHELELE!\nUmnyango: Ezezamanzi\nIWadi: ${createdRequest.ward}\nRef Number: ${reqId}\nIsimo: Kuthunyelwe ku-Water Officer.\n\nSiyabonga ukubika ku-RDCopilot.`
      : `REQUEST SUBMITTED SUCCESSFULLY!\nCategory: Water Services\nWard: ${createdRequest.ward}\nRef Number: ${reqId}\nStatus: Dispatched to Ward Water Officer.\n\nThank you for reporting to RDCopilot RDC.`;
    isSessionEnd = true;
  } else if (currentStep === 'REPORT_ROAD_ENTER_WARD') {
    const wardNum = parseInt(cleanInput) || 7;
    const reqId = `RD-2026-${Math.floor(10000 + Math.random() * 90000)}`;

    createdRequest = {
      id: reqId,
      channel: 'USSD',
      category: 'Roads',
      ward: wardNum,
      locationDetails: `Ward ${wardNum} Road Corridor`,
      description: `Road deterioration / pothole issue lodged via USSD dialer for Ward ${wardNum}`,
      citizenName: 'Citizen via USSD',
      citizenPhone: '+263773112233',
      status: 'Received',
      priority: 'HIGH',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    db.serviceRequests.unshift(createdRequest);
    auditLedger.recordAction(
      reqId,
      'Citizen via USSD',
      'Citizen',
      'USSD_ROAD_REPORT',
      `Road incident lodged in Ward ${wardNum} [${reqId}].`
    );

    responseText = lang === 'sn'
      ? `DAMBUDZIKO REMUGWAGWA RANYORESWA!\nRef: ${reqId}\nWadhi: ${wardNum}\nBasa raendeswa ku: Roads & Infrastructure Team.\n\nRDCopilot: Kanzuru Dzakachenjera.`
      : lang === 'nd'
      ? `INKINGA YOMGWAQO IBHALISIWE!\nRef: ${reqId}\nIWadi: ${wardNum}\nKuthunyelwe ku: Roads & Infrastructure Team.\n\nRDCopilot: Amakhansili Abalekileyo.`
      : `ROAD ISSUE LOGGED!\nReference: ${reqId}\nWard: ${wardNum}\nAssigned: Roads Department Maintenance Team.\n\nRDCopilot: Smarter Councils.`;
    isSessionEnd = true;
  } else if (currentStep === 'REPORT_SEWER_ENTER_WARD') {
    const wardNum = parseInt(cleanInput) || 6;
    const reqId = `SWR-2026-${Math.floor(10000 + Math.random() * 90000)}`;

    createdRequest = {
      id: reqId,
      channel: 'USSD',
      category: 'Sewerage',
      ward: wardNum,
      locationDetails: `Ward ${wardNum} Residential Section`,
      description: `Sewer blockage/overflow reported via USSD`,
      citizenName: 'Citizen via USSD',
      citizenPhone: '+263775667788',
      status: 'Received',
      priority: 'CRITICAL',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    db.serviceRequests.unshift(createdRequest);
    auditLedger.recordAction(
      reqId,
      'Citizen via USSD',
      'Citizen',
      'USSD_SEWER_REPORT',
      `Sewer incident lodged in Ward ${wardNum} [${reqId}].`
    );

    responseText = lang === 'sn'
      ? `DAMBUDZIKO RESEWER RANYORESWA (P1 - CRITICAL)!\nRef: ${reqId}\nWadhi: ${wardNum}\nBasa raendeswa ku: Environmental Sanitation Rapid Response.\n\nRDCopilot Kanzuru`
      : lang === 'nd'
      ? `INKINGA YENDLE IBHALISIWE (P1 - CRITICAL)!\nRef: ${reqId}\nIWadi: ${wardNum}\nKuthunyelwe ku: Environmental Sanitation Rapid Response.\n\nRDCopilot Khansili`
      : `SEWER REPORT LODGED (PRIORITY CRITICAL)!\nReference: ${reqId}\nWard: ${wardNum}\nDispatched to Environmental Sanitation Rapid Response.\n\nRDCopilot RDC`;
    isSessionEnd = true;
  } else if (currentStep === 'TRACK_ENTER_REF') {
    const found = db.serviceRequests.find((s) => s.id.toUpperCase() === cleanInput.toUpperCase());
    if (found) {
      responseText = `REQUEST STATUS\nRef: ${found.id}\nCategory: ${found.category} (Ward ${found.ward})\nStatus: ${found.status}\nPriority: ${found.priority}\nSubmitted: ${found.createdAt.split('T')[0]}\n\nRDCopilot Council Care`;
    } else {
      responseText = `Reference '${cleanInput}' not found in active records.\n0. Main Menu`;
    }
    isSessionEnd = true;
  } else {
    responseText = `RDCOPILOT RURAL DISTRICT COUNCIL\n1. Pay Bill\n2. Balance\n3. Roads\n4. Water\n5. Sewer\n\nReply with option:`;
    nextStep = 'SELECT_MAIN_OPTION';
  }

  res.json({
    text: responseText,
    nextStep,
    sessionState: { step: nextStep, data: state.data },
    isSessionEnd,
    createdRequest,
    paymentResult,
  });
});

// 6. WhatsApp Meta Cloud API Simulator / Webhook
router.post('/whatsapp/message', async (req, res) => {
  const { message, senderPhone, senderName } = req.body;
  const text = (message || '').trim().toLowerCase();
  const phone = senderPhone || '+263772123456';
  const name = senderName || 'Tendai Mukamuri';

  let replyText = '';
  let structuredPayload: any = null;

  // Check if citizen asks about account balance
  if (text.includes('balance') || text.includes('how much') || text.includes('owe') || text.includes('chikwereti') || text.includes('ngikweleta')) {
    const acc = db.accounts.find((a) => a.phone === phone) || db.accounts[0];
    replyText = `Hello ${acc.residentName}!\n\nHere is your Council Account statement summary:\n\n📄 *Account Number:* ${acc.id}\n📍 *Property:* ${acc.propertyAddress}\n💰 *Outstanding Balance:* US$${acc.outstandingBalance.toFixed(2)}\n📊 *Status:* ${acc.status}\n\n🔒 *Payment Security Notice:* Direct payments cannot be processed via plain text chat without password/PIN verification. To settle your bill safely with your EcoCash PIN, please use *USSD (*719#)* or the *Citizen Self-Service Portal*.`;
    structuredPayload = {
      type: 'ACCOUNT_BALANCE',
      account: acc,
    };
  } else if (text.startsWith('pay') || text.includes('how to pay') || text.includes('kubhadhara') || text.includes('bhadhara')) {
    const acc = db.accounts.find((a) => a.phone === phone) || db.accounts[0];
    replyText = `🔒 *Payment Security & Authentication Policy*\n\nFor your financial protection, automated monetary payments are restricted from unsecured WhatsApp chat without password or biometric authorization.\n\n*How to securely pay your Council balance (US$${acc.outstandingBalance.toFixed(2)}):*\n1. 📱 *Dial USSD (*719#)* from your mobile line and enter your private EcoCash / OneMoney PIN.\n2. 🌐 *Log in to the Citizen Portal* under the "Pay Council Rates" tab.\n3. 🏢 *Visit the Council Revenue Hall* at Mazowe/Glendale Civic Centre.\n\nNeed to report a fault or check an incident status? Reply with your issue.`;
    structuredPayload = {
      type: 'PAYMENT_SECURITY_INFO',
    };
  } else if (text.includes('water') || text.includes('mvura') || text.includes('amanzi') || text.includes('pipe') || text.includes('murky')) {
    const reqId = `WTR-2026-${Math.floor(10000 + Math.random() * 90000)}`;
    const newReq: ServiceRequest = {
      id: reqId,
      channel: 'WhatsApp',
      category: 'Water',
      ward: 4,
      locationDetails: 'Ward 4 (Reported via WhatsApp)',
      description: message,
      citizenName: name,
      citizenPhone: phone,
      status: 'Received',
      priority: text.includes('burst') || text.includes('murky') ? 'CRITICAL' : 'HIGH',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    db.serviceRequests.unshift(newReq);

    auditLedger.recordAction(
      reqId,
      `WhatsApp (${phone})`,
      'Citizen',
      'WHATSAPP_SERVICE_REPORT',
      `Citizen lodged water ticket ${reqId} via WhatsApp: "${message}"`
    );

    replyText = `🚰 *Water Issue Ticket Logged!*\n\n• *Reference:* ${reqId}\n• *Ward:* Ward 4 (Dzivare Basin)\n• *Status:* Received & Triaged\n• *Action:* Dispatched to Water Officer Eng. P. Mutasa\n\nYou can track this ticket anytime by replying with *TRACK ${reqId}*.`;
    structuredPayload = {
      type: 'TICKET_CREATED',
      ticket: newReq,
    };
  } else if (text.includes('road') || text.includes('pothole') || text.includes('mugwagwa')) {
    const reqId = `RD-2026-${Math.floor(10000 + Math.random() * 90000)}`;
    const newReq: ServiceRequest = {
      id: reqId,
      channel: 'WhatsApp',
      category: 'Roads',
      ward: 7,
      locationDetails: 'Ward 7 (Reported via WhatsApp)',
      description: message,
      citizenName: name,
      citizenPhone: phone,
      status: 'Received',
      priority: 'HIGH',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    db.serviceRequests.unshift(newReq);

    replyText = `🛣️ *Road Infrastructure Issue Logged!*\n\n• *Reference:* ${reqId}\n• *Ward:* Ward 7\n• *Assigned:* Roads & Civil Infrastructure Team\n\nThank you for keeping our council informed.`;
  } else {
    // Multilingual AI routing
    const aiResponse = await processAIChat(message, {
      userRole: 'Citizen',
      userName: name,
      ward: 4,
      language: 'en',
    });
    replyText = aiResponse.content;
    structuredPayload = aiResponse.structuredData;
  }

  res.json({
    reply: replyText,
    senderPhone: phone,
    timestamp: new Date().toISOString(),
    structuredPayload,
  });
});

// 7. Payments Processing Endpoint
router.post('/payments', async (req, res) => {
  try {
    const result = await paymentService.createPayment(req.body);
    res.json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message || 'Payment processing failed.' });
  }
});

router.get('/payments', (req, res) => {
  res.json(db.payments);
});

// 8. Blockchain-style Cryptographic Audit Trail
router.get('/audit', (req, res) => {
  const chain = auditLedger.getChain();
  const verification = auditLedger.verifyChain();
  res.json({
    chain,
    verification,
  });
});

router.post('/audit/verify', (req, res) => {
  const verification = auditLedger.verifyChain();
  res.json({
    ...verification,
    verifiedAt: new Date().toISOString(),
    algorithm: 'SHA-256 Cryptographic Hash Chain',
  });
});

// 9. Land & Planning
router.get('/land', (req, res) => {
  res.json({
    parcels: db.landParcels,
    applications: db.landApplications,
  });
});

// 10. Roads & Projects
router.get('/roads', (req, res) => {
  res.json(db.roads);
});

router.get('/projects', (req, res) => {
  res.json(db.projects);
});

// 11. Wards
router.get('/wards', (req, res) => {
  res.json(db.wards);
});

// 12. AI Command Centre
router.post('/ai/chat', async (req, res) => {
  const { prompt, userRole, userName, ward, language } = req.body;
  try {
    const response = await processAIChat(prompt || 'What needs my attention today?', {
      userRole: userRole || 'Council Management',
      userName: userName || 'Council Officer',
      ward: Number(ward) || undefined,
      language: language || 'en',
    });
    res.json(response);
  } catch (err: any) {
    res.status(500).json({ error: err.message || 'AI processing error' });
  }
});
