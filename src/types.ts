export type UserRole =
  | 'Administrator'
  | 'Council Management'
  | 'Finance Officer'
  | 'Revenue Officer'
  | 'Water Officer'
  | 'Roads Officer'
  | 'Land Officer'
  | 'Planning Officer'
  | 'Housing Officer'
  | 'Project Manager'
  | 'Citizen';

export type LanguageCode = 'en' | 'sn' | 'nd';

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  department: string;
  ward?: number;
  phone?: string;
}

export interface WardInfo {
  id: number;
  name: string;
  councillor: string;
  population: number;
  households: number;
  areaKm2: number;
  centerLat: number;
  centerLng: number;
  activeIssuesCount: number;
  collectionRatePercent: number;
}

export interface CouncilAccount {
  id: string; // e.g. RDC-1024
  residentName: string;
  nationalId: string;
  phone: string;
  ward: number;
  propertyAddress: string;
  propertyType: 'Residential' | 'Commercial' | 'Agricultural' | 'Institutional';
  outstandingBalance: number;
  currency: 'USD';
  lastPaymentDate?: string;
  lastPaymentAmount?: number;
  status: 'Active' | 'Arrears' | 'Suspended';
}

export interface InvoiceRecord {
  id: string;
  accountId: string;
  residentName: string;
  ward: number;
  amount: number;
  description: string;
  dueDate: string;
  status: 'Paid' | 'Unpaid' | 'Overdue';
  createdDate: string;
}

export interface PaymentRecord {
  id: string;
  accountId: string;
  residentName: string;
  amount: number;
  channel: 'USSD' | 'WhatsApp' | 'Web Portal' | 'Council Cash Office' | 'Bank Transfer';
  provider: 'EcoCash' | 'InnBucks' | 'OneMoney' | 'ZimSwitch' | 'Cash';
  reference: string;
  timestamp: string;
  status: 'Completed' | 'Pending' | 'Failed';
  auditHash: string;
}

export interface BudgetDepartment {
  department: string;
  allocatedUSD: number;
  spentUSD: number;
  utilizationRatePercent: number;
  status: 'Normal' | 'Warning' | 'Overbudget';
  headOfDepartment: string;
}

export interface RevenueSource {
  name: string;
  targetUSD: number;
  collectedUSD: number;
  performancePercent: number;
  category: 'Rates' | 'Licences' | 'Permits' | 'Service Charges' | 'Development Levies' | 'Market Fees';
}

// IoT & Infrastructure
export type SensorType = 'FLOW' | 'PRESSURE' | 'WATER_LEVEL' | 'PUMP' | 'WATER_QUALITY' | 'SEWER_LEVEL' | 'SEWER_FLOW';
export type SensorStatus = 'NORMAL' | 'WARNING' | 'CRITICAL' | 'OFFLINE';

export interface IoTSensor {
  id: string; // e.g. W-01, WQ-04, S-014
  name: string;
  type: SensorType;
  ward: number;
  locationName: string;
  lat: number;
  lng: number;
  status: SensorStatus;
  batteryPercent: number;
  lastUpdated: string;
  readings: {
    flowRateLpm?: number;
    pressureBar?: number;
    waterLevelPercent?: number;
    pumpRpm?: number;
    pumpStatus?: 'RUNNING' | 'TRIPPED' | 'OFF';
    ph?: number;
    turbidityNtu?: number;
    tdsPpm?: number;
    temperatureC?: number;
    chlorineMgL?: number;
    sewerLevelPercent?: number;
    sewerFlowLpm?: number;
    overflowDetected?: boolean;
  };
  connectedTo?: string; // Segment downstream link
}

export interface IoTAlert {
  id: string;
  timestamp: string;
  type: 'PIPE_BURST' | 'SEWER_OVERFLOW' | 'WATER_QUALITY_ANOMALY' | 'LOW_PRESSURE' | 'PUMP_FAILURE';
  severity: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW';
  sensorId: string;
  ward: number;
  affectedSegment?: string;
  title: string;
  description: string;
  status: 'ACTIVE' | 'ACKNOWLEDGED' | 'INVESTIGATING' | 'RESOLVED';
  readingsSnapshot: Record<string, any>;
  suggestedAction: string;
}

export interface WaterPipelineSegment {
  id: string; // e.g. W-03_W-04
  fromSensor: string;
  toSensor: string;
  ward: number;
  lengthMeters: number;
  pipeMaterial: string;
  diameterMm: number;
  status: 'NORMAL' | 'LEAK_DETECTED' | 'MAINTENANCE';
  upstreamFlow: number;
  downstreamFlow: number;
  differentialLpm: number;
}

// Citizen Service Requests
export interface ServiceRequest {
  id: string; // e.g. WTR-2026-00421
  channel: 'USSD' | 'WhatsApp' | 'Web' | 'Walk-in';
  category: 'Water' | 'Roads' | 'Sewerage' | 'Waste' | 'Housing' | 'Land' | 'Governance';
  ward: number;
  locationDetails: string;
  description: string;
  citizenName: string;
  citizenPhone: string;
  status: 'Received' | 'Triaged' | 'In Progress' | 'Resolved' | 'Closed';
  priority: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW';
  createdAt: string;
  updatedAt: string;
  assignedOfficer?: string;
  aiCorrelatedAlertId?: string;
}

// Land & Planning
export interface LandParcel {
  id: string;
  parcelNumber: string;
  ward: number;
  areaHectares: number;
  zoning: 'Residential' | 'Commercial' | 'Agricultural' | 'Industrial' | 'Civic';
  status: 'Allocated' | 'Available' | 'Under Dispute' | 'Pending Application';
  currentOccupant?: string;
  coordinates: [number, number];
}

export interface LandApplication {
  id: string;
  applicantName: string;
  nationalId: string;
  phone: string;
  ward: number;
  parcelType: 'Residential' | 'Commercial' | 'Smallholding';
  status: 'Pending Review' | 'Inspection Scheduled' | 'Council Approval Pending' | 'Approved' | 'Declined';
  submittedDate: string;
  daysPending: number;
  notes: string;
}

// Roads
export interface RoadAsset {
  id: string;
  name: string;
  ward: number;
  lengthKm: number;
  surfaceType: 'Tarred' | 'Gravel' | 'Earth';
  condition: 'Good' | 'Fair' | 'Poor' | 'Impassable';
  potholeCount: number;
  drainageStatus: 'Clear' | 'Partially Blocked' | 'Collapsed';
  lastInspectionDate: string;
}

// Projects
export interface CapitalProject {
  id: string;
  title: string;
  ward: number;
  department: string;
  budgetUSD: number;
  spentUSD: number;
  startDate: string;
  targetCompletionDate: string;
  completionPercent: number;
  status: 'On Track' | 'Delayed' | 'Critical Delay' | 'Completed';
  delayDays: number;
  contractor: string;
}

// Blockchain-style Audit
export interface BlockchainAuditRecord {
  blockIndex: number;
  transactionId: string;
  actor: string;
  actorRole: string;
  action: string;
  details: string;
  timestamp: string;
  previousHash: string;
  hash: string;
  verified: boolean;
}

// AI Structures
export interface AIMessage {
  id: string;
  sender: 'user' | 'assistant' | 'system';
  content: string;
  language?: LanguageCode;
  timestamp: string;
  structuredData?: {
    intent?: string;
    toolUsed?: string;
    requiresConfirmation?: boolean;
    proposedAction?: {
      actionType: string;
      parameters: Record<string, any>;
      summary: string;
    };
    alerts?: IoTAlert[];
    tableData?: Array<Record<string, any>>;
    recommendations?: string[];
    correlationSummary?: {
      ward: number;
      signals: string[];
      conclusion: string;
      recommendedPriority: string;
    };
  };
}

export interface DashboardSummary {
  totalRevenueUSD: number;
  targetRevenueUSD: number;
  outstandingArrearsUSD: number;
  collectionRatePercent: number;
  totalExpenditureUSD: number;
  totalBudgetUSD: number;
  budgetUtilizationPercent: number;
  activeServiceRequestsCount: number;
  openCitizenIssues: number;
  activeProjectsCount: number;
  delayedProjectsCount: number;
  totalSensorsCount: number;
  onlineSensorsCount: number;
  criticalAlertsCount: number;
  warningAlertsCount: number;
  todayPriorities: Array<{
    id: string;
    level: 'CRITICAL' | 'HIGH' | 'MEDIUM';
    title: string;
    ward: number;
    department: string;
    description: string;
    reason: string;
    actionableLink: string;
  }>;
}
