import {
  WardInfo,
  CouncilAccount,
  InvoiceRecord,
  PaymentRecord,
  BudgetDepartment,
  RevenueSource,
  IoTSensor,
  IoTAlert,
  WaterPipelineSegment,
  ServiceRequest,
  LandParcel,
  LandApplication,
  RoadAsset,
  CapitalProject,
  UserProfile,
} from '../src/types';
import { auditLedger } from './auditChain';

export interface DatabaseState {
  users: UserProfile[];
  wards: WardInfo[];
  accounts: CouncilAccount[];
  invoices: InvoiceRecord[];
  payments: PaymentRecord[];
  departments: BudgetDepartment[];
  revenueSources: RevenueSource[];
  sensors: IoTSensor[];
  alerts: IoTAlert[];
  pipelineSegments: WaterPipelineSegment[];
  serviceRequests: ServiceRequest[];
  landParcels: LandParcel[];
  landApplications: LandApplication[];
  roads: RoadAsset[];
  projects: CapitalProject[];
}

function initializeDatabase(): DatabaseState {
  const wards: WardInfo[] = [
    { id: 1, name: 'Ward 1 - Chiweshe Central', councillor: 'Cllr. T. Mombeshora', population: 14200, households: 2840, areaKm2: 120, centerLat: -17.321, centerLng: 30.984, activeIssuesCount: 4, collectionRatePercent: 78 },
    { id: 2, name: 'Ward 2 - Mazowe North', councillor: 'Cllr. E. Shumba', population: 16800, households: 3360, areaKm2: 145, centerLat: -17.345, centerLng: 31.021, activeIssuesCount: 3, collectionRatePercent: 82 },
    { id: 3, name: 'Ward 3 - Glendale Rural', councillor: 'Cllr. P. Nyathi', population: 12500, households: 2500, areaKm2: 98, centerLat: -17.362, centerLng: 31.054, activeIssuesCount: 2, collectionRatePercent: 69 },
    { id: 4, name: 'Ward 4 - Dzivare & Chitepo Basin', councillor: 'Cllr. C. Mutsvangwa', population: 21400, households: 4280, areaKm2: 180, centerLat: -17.388, centerLng: 31.082, activeIssuesCount: 11, collectionRatePercent: 64 },
    { id: 5, name: 'Ward 5 - Rosa Mission Area', councillor: 'Cllr. A. Sithole', population: 9800, households: 1960, areaKm2: 85, centerLat: -17.412, centerLng: 31.115, activeIssuesCount: 2, collectionRatePercent: 74 },
    { id: 6, name: 'Ward 6 - Musana Highfields', councillor: 'Cllr. G. Chikwanha', population: 18900, households: 3780, areaKm2: 160, centerLat: -17.435, centerLng: 31.148, activeIssuesCount: 9, collectionRatePercent: 58 },
    { id: 7, name: 'Ward 7 - Glendale East Growth Point', councillor: 'Cllr. M. Dube', population: 24500, households: 4900, areaKm2: 110, centerLat: -17.458, centerLng: 31.182, activeIssuesCount: 14, collectionRatePercent: 72 },
    { id: 8, name: 'Ward 8 - Nyabira Resettlement', councillor: 'Cllr. B. Marufu', population: 13200, households: 2640, areaKm2: 210, centerLat: -17.481, centerLng: 31.215, activeIssuesCount: 5, collectionRatePercent: 61 },
    { id: 9, name: 'Ward 9 - Concession Farming Belt', councillor: 'Cllr. L. Maphosa', population: 15600, households: 3120, areaKm2: 240, centerLat: -17.505, centerLng: 31.248, activeIssuesCount: 4, collectionRatePercent: 88 },
    { id: 10, name: 'Ward 10 - Bare River Commons', councillor: 'Cllr. S. Gumbo', population: 11100, households: 2220, areaKm2: 130, centerLat: -17.528, centerLng: 31.282, activeIssuesCount: 3, collectionRatePercent: 70 },
  ];

  const accounts: CouncilAccount[] = [
    { id: 'RDC-1024', residentName: 'Tendai Mukamuri', nationalId: '63-189240-X-48', phone: '+263772123456', ward: 4, propertyAddress: 'Stand 412, Ward 4 Dzivare', propertyType: 'Residential', outstandingBalance: 84.50, currency: 'USD', lastPaymentDate: '2026-06-12', lastPaymentAmount: 40.00, status: 'Active' },
    { id: 'RDC-1025', residentName: 'Kudzai Ndlovu', nationalId: '08-442190-Y-12', phone: '+263773987654', ward: 7, propertyAddress: 'Shop 14, Glendale East Commercial Centre', propertyType: 'Commercial', outstandingBalance: 320.00, currency: 'USD', lastPaymentDate: '2026-05-18', lastPaymentAmount: 150.00, status: 'Arrears' },
    { id: 'RDC-1026', residentName: 'Chipo Machakaire', nationalId: '29-551230-T-33', phone: '+263774567890', ward: 6, propertyAddress: 'Plot 88, Musana Farmlands', propertyType: 'Agricultural', outstandingBalance: 145.00, currency: 'USD', lastPaymentDate: '2026-07-02', lastPaymentAmount: 50.00, status: 'Active' },
    { id: 'RDC-1027', residentName: 'Farai Gwekwerere', nationalId: '63-998811-A-19', phone: '+263775112233', ward: 4, propertyAddress: 'Stand 108, Chitepo Basin', propertyType: 'Residential', outstandingBalance: 210.00, currency: 'USD', lastPaymentDate: '2026-04-10', lastPaymentAmount: 30.00, status: 'Arrears' },
    { id: 'RDC-1028', residentName: 'Sekai Moyo', nationalId: '47-332211-B-82', phone: '+263776334455', ward: 2, propertyAddress: 'Plot 4, Mazowe North', propertyType: 'Commercial', outstandingBalance: 0.00, currency: 'USD', lastPaymentDate: '2026-08-01', lastPaymentAmount: 180.00, status: 'Active' },
    { id: 'RDC-1029', residentName: 'Simbarashe Zhou', nationalId: '12-776655-C-54', phone: '+263777889900', ward: 7, propertyAddress: 'Stand 905, Glendale Growth Point', propertyType: 'Residential', outstandingBalance: 45.00, currency: 'USD', lastPaymentDate: '2026-07-20', lastPaymentAmount: 45.00, status: 'Active' },
  ];

  const invoices: InvoiceRecord[] = [
    { id: 'INV-2026-089', accountId: 'RDC-1024', residentName: 'Tendai Mukamuri', ward: 4, amount: 45.00, description: 'Council Rates & Water Service Fee - August 2026', dueDate: '2026-08-31', status: 'Unpaid', createdDate: '2026-08-01' },
    { id: 'INV-2026-078', accountId: 'RDC-1024', residentName: 'Tendai Mukamuri', ward: 4, amount: 39.50, description: 'Council Rates & Refuse Fee - July 2026', dueDate: '2026-07-31', status: 'Overdue', createdDate: '2026-07-01' },
    { id: 'INV-2026-092', accountId: 'RDC-1025', residentName: 'Kudzai Ndlovu', ward: 7, amount: 320.00, description: 'Commercial Trading Licence & Market Fee - Q3 2026', dueDate: '2026-08-15', status: 'Overdue', createdDate: '2026-07-15' },
    { id: 'INV-2026-095', accountId: 'RDC-1026', residentName: 'Chipo Machakaire', ward: 6, amount: 145.00, description: 'Agricultural Development Levy 2026', dueDate: '2026-09-15', status: 'Unpaid', createdDate: '2026-08-05' },
  ];

  const payments: PaymentRecord[] = [
    { id: 'PAY-00028', accountId: 'RDC-1028', residentName: 'Sekai Moyo', amount: 180.00, channel: 'WhatsApp', provider: 'EcoCash', reference: 'ECO-94821034', timestamp: '2026-08-01T10:14:22Z', status: 'Completed', auditHash: 'b4a8e291f948c21a6e038d81029471ab67839210cfa823194012ab990145ef12' },
    { id: 'PAY-00029', accountId: 'RDC-1029', residentName: 'Simbarashe Zhou', amount: 45.00, channel: 'USSD', provider: 'EcoCash', reference: 'ECO-94821190', timestamp: '2026-08-05T14:30:10Z', status: 'Completed', auditHash: 'c7f91048201948ba9201947cbfa0192847291048ca0192847291048cbfa01928' },
    { id: 'PAY-00030', accountId: 'RDC-1026', residentName: 'Chipo Machakaire', amount: 50.00, channel: 'Web Portal', provider: 'InnBucks', reference: 'INN-20260810-77', timestamp: '2026-08-10T09:05:44Z', status: 'Completed', auditHash: 'd8a0192847102948ca0192847291048ca0192847291048cbfa0192847102948' },
  ];

  const departments: BudgetDepartment[] = [
    { department: 'Water & Sanitation Services', allocatedUSD: 450000, spentUSD: 412000, utilizationRatePercent: 91.5, status: 'Warning', headOfDepartment: 'Eng. P. Mutasa' },
    { department: 'Roads & Civil Infrastructure', allocatedUSD: 600000, spentUSD: 645000, utilizationRatePercent: 107.5, status: 'Overbudget', headOfDepartment: 'Eng. K. Sibanda' },
    { department: 'Governance & Administration', allocatedUSD: 280000, spentUSD: 215000, utilizationRatePercent: 76.8, status: 'Normal', headOfDepartment: 'Mrs. F. Nyoni' },
    { department: 'Spatial Planning & Land Management', allocatedUSD: 220000, spentUSD: 165000, utilizationRatePercent: 75.0, status: 'Normal', headOfDepartment: 'Mr. T. Ruzvidzo' },
    { department: 'Health, Environment & Waste', allocatedUSD: 310000, spentUSD: 248000, utilizationRatePercent: 80.0, status: 'Normal', headOfDepartment: 'Dr. M. Chitiyo' },
    { department: 'Housing & Community Services', allocatedUSD: 190000, spentUSD: 135000, utilizationRatePercent: 71.0, status: 'Normal', headOfDepartment: 'Ms. R. Nduna' },
  ];

  const revenueSources: RevenueSource[] = [
    { name: 'Property Rates & Assessment', targetUSD: 750000, collectedUSD: 592500, performancePercent: 79.0, category: 'Rates' },
    { name: 'Water Consumption & Metering', targetUSD: 480000, collectedUSD: 374400, performancePercent: 78.0, category: 'Service Charges' },
    { name: 'Commercial Licences & Permits', targetUSD: 320000, collectedUSD: 268800, performancePercent: 84.0, category: 'Licences' },
    { name: 'Market Stall & Bus Rank Fees', targetUSD: 190000, collectedUSD: 114000, performancePercent: 60.0, category: 'Market Fees' }, // Underperforming
    { name: 'Development & Subdivision Levies', targetUSD: 260000, collectedUSD: 223600, performancePercent: 86.0, category: 'Development Levies' },
    { name: 'Refuse Collection & Waste Surcharge', targetUSD: 150000, collectedUSD: 108000, performancePercent: 72.0, category: 'Service Charges' },
  ];

  // IoT Network (Water, Sewer, Quality)
  const sensors: IoTSensor[] = [
    // Water network line: Reservoir -> Pump -> W-01 -> W-02 -> W-03 -> W-04 (Ward 4) -> W-05 -> W-06 -> W-07
    { id: 'W-01', name: 'Main Reservoir Outflow Sensor', type: 'FLOW', ward: 1, locationName: 'Central Dam Reservoir Header', lat: -17.324, lng: 30.988, status: 'NORMAL', batteryPercent: 96, lastUpdated: new Date().toISOString(), readings: { flowRateLpm: 120, pressureBar: 4.8 } },
    { id: 'W-02', name: 'Booster Pump Station Sensor', type: 'PUMP', ward: 2, locationName: 'Mazowe North Booster', lat: -17.349, lng: 31.025, status: 'NORMAL', batteryPercent: 92, lastUpdated: new Date().toISOString(), readings: { pumpRpm: 2850, pumpStatus: 'RUNNING', pressureBar: 4.5, flowRateLpm: 115 } },
    { id: 'W-03', name: 'Dzivare Trunk Line Upstream', type: 'FLOW', ward: 4, locationName: 'Ward 4 Upper Trunk Junction', lat: -17.382, lng: 31.076, status: 'NORMAL', batteryPercent: 88, lastUpdated: new Date().toISOString(), readings: { flowRateLpm: 82, pressureBar: 4.1 } },
    { id: 'W-04', name: 'Dzivare Trunk Line Downstream', type: 'FLOW', ward: 4, locationName: 'Ward 4 Dzivare Clinic Offtake', lat: -17.391, lng: 31.085, status: 'NORMAL', batteryPercent: 85, lastUpdated: new Date().toISOString(), readings: { flowRateLpm: 79, pressureBar: 3.9 } },
    { id: 'W-05', name: 'Musana Sub-Main Meter', type: 'PRESSURE', ward: 6, locationName: 'Musana Commercial Loop', lat: -17.432, lng: 31.144, status: 'NORMAL', batteryPercent: 91, lastUpdated: new Date().toISOString(), readings: { flowRateLpm: 65, pressureBar: 3.4 } },
    { id: 'W-06', name: 'Glendale Growth Point Inflow', type: 'FLOW', ward: 7, locationName: 'Glendale East Junction A', lat: -17.455, lng: 31.179, status: 'NORMAL', batteryPercent: 89, lastUpdated: new Date().toISOString(), readings: { flowRateLpm: 94, pressureBar: 3.7 } },
    { id: 'W-07', name: 'Nyabira Terminal Feeder', type: 'WATER_LEVEL', ward: 8, locationName: 'Nyabira Elevated Storage Tank', lat: -17.478, lng: 31.210, status: 'NORMAL', batteryPercent: 94, lastUpdated: new Date().toISOString(), readings: { waterLevelPercent: 78, pressureBar: 3.2, flowRateLpm: 45 } },

    // Sewer Sensors
    { id: 'S-014', name: 'Musana Trunk Sewer Manhole', type: 'SEWER_LEVEL', ward: 6, locationName: 'Musana High Density Manhole #14', lat: -17.438, lng: 31.152, status: 'NORMAL', batteryPercent: 87, lastUpdated: new Date().toISOString(), readings: { sewerLevelPercent: 42, sewerFlowLpm: 35, overflowDetected: false } },
    { id: 'S-015', name: 'Glendale Industrial Sewer Line', type: 'SEWER_LEVEL', ward: 7, locationName: 'Glendale Abattoir Trunk S-15', lat: -17.462, lng: 31.187, status: 'NORMAL', batteryPercent: 90, lastUpdated: new Date().toISOString(), readings: { sewerLevelPercent: 38, sewerFlowLpm: 48, overflowDetected: false } },
    { id: 'S-018', name: 'Dzivare Basin Sewer Collector', type: 'SEWER_LEVEL', ward: 4, locationName: 'Dzivare Wetland Buffer Collector', lat: -17.395, lng: 31.089, status: 'NORMAL', batteryPercent: 84, lastUpdated: new Date().toISOString(), readings: { sewerLevelPercent: 44, sewerFlowLpm: 28, overflowDetected: false } },

    // Water Quality Sensors
    { id: 'WQ-01', name: 'Central Treatment Plant Effluent', type: 'WATER_QUALITY', ward: 1, locationName: 'Treatment Plant Lab Node', lat: -17.326, lng: 30.990, status: 'NORMAL', batteryPercent: 98, lastUpdated: new Date().toISOString(), readings: { ph: 7.2, turbidityNtu: 1.6, tdsPpm: 310, temperatureC: 22.4, chlorineMgL: 0.65 } },
    { id: 'WQ-04', name: 'Dzivare Community Water Point', type: 'WATER_QUALITY', ward: 4, locationName: 'Ward 4 Community Borehole & Kiosk', lat: -17.389, lng: 31.084, status: 'NORMAL', batteryPercent: 86, lastUpdated: new Date().toISOString(), readings: { ph: 7.1, turbidityNtu: 1.8, tdsPpm: 325, temperatureC: 23.1, chlorineMgL: 0.55 } },
    { id: 'WQ-07', name: 'Glendale East Reticulation Outlet', type: 'WATER_QUALITY', ward: 7, locationName: 'Glendale Clinic Tap Kiosk', lat: -17.459, lng: 31.183, status: 'NORMAL', batteryPercent: 91, lastUpdated: new Date().toISOString(), readings: { ph: 7.3, turbidityNtu: 1.4, tdsPpm: 295, temperatureC: 21.8, chlorineMgL: 0.60 } },
  ];

  const pipelineSegments: WaterPipelineSegment[] = [
    { id: 'W-01_W-02', fromSensor: 'W-01', toSensor: 'W-02', ward: 1, lengthMeters: 4200, pipeMaterial: 'Ductile Iron', diameterMm: 300, status: 'NORMAL', upstreamFlow: 120, downstreamFlow: 115, differentialLpm: 5 },
    { id: 'W-02_W-03', fromSensor: 'W-02', toSensor: 'W-03', ward: 2, lengthMeters: 5100, pipeMaterial: 'uPVC Class 16', diameterMm: 250, status: 'NORMAL', upstreamFlow: 115, downstreamFlow: 82, differentialLpm: 33 },
    { id: 'W-03_W-04', fromSensor: 'W-03', toSensor: 'W-04', ward: 4, lengthMeters: 1800, pipeMaterial: 'HDPE PN10', diameterMm: 160, status: 'NORMAL', upstreamFlow: 82, downstreamFlow: 79, differentialLpm: 3 },
    { id: 'W-04_W-05', fromSensor: 'W-04', toSensor: 'W-05', ward: 4, lengthMeters: 6200, pipeMaterial: 'uPVC Class 12', diameterMm: 160, status: 'NORMAL', upstreamFlow: 79, downstreamFlow: 65, differentialLpm: 14 },
    { id: 'W-05_W-06', fromSensor: 'W-05', toSensor: 'W-06', ward: 6, lengthMeters: 3900, pipeMaterial: 'Ductile Iron', diameterMm: 200, status: 'NORMAL', upstreamFlow: 65, downstreamFlow: 94, differentialLpm: -29 },
    { id: 'W-06_W-07', fromSensor: 'W-06', toSensor: 'W-07', ward: 7, lengthMeters: 4500, pipeMaterial: 'HDPE PN12', diameterMm: 160, status: 'NORMAL', upstreamFlow: 94, downstreamFlow: 45, differentialLpm: 49 },
  ];

  const alerts: IoTAlert[] = [];

  const serviceRequests: ServiceRequest[] = [
    { id: 'WTR-2026-00418', channel: 'USSD', category: 'Water', ward: 4, locationDetails: 'Near Dzivare Clinic, Stand 102', description: 'Low water pressure at community tap for 3 days', citizenName: 'Esnath Muzenda', citizenPhone: '+263771445566', status: 'Triaged', priority: 'MEDIUM', createdAt: '2026-08-16T08:30:00Z', updatedAt: '2026-08-16T09:00:00Z' },
    { id: 'WTR-2026-00419', channel: 'WhatsApp', category: 'Water', ward: 4, locationDetails: 'Dzivare Shopping Centre Main Tap', description: 'Water appears slightly murky/cloudy since morning', citizenName: 'Patience Gumbo', citizenPhone: '+263772889900', status: 'Received', priority: 'HIGH', createdAt: '2026-08-17T07:15:00Z', updatedAt: '2026-08-17T07:15:00Z' },
    { id: 'RD-2026-00104', channel: 'Web', category: 'Roads', ward: 7, locationDetails: 'Glendale-Bindura Road km 14', description: 'Severe pothole cluster damaging vehicles near school gate', citizenName: 'C. Shava', citizenPhone: '+263773112233', status: 'In Progress', priority: 'HIGH', createdAt: '2026-08-14T11:20:00Z', updatedAt: '2026-08-15T08:00:00Z', assignedOfficer: 'Eng. K. Sibanda' },
    { id: 'SWR-2026-00088', channel: 'WhatsApp', category: 'Sewerage', ward: 6, locationDetails: 'Musana High Density Stand 48', description: 'Strong foul odor and wet ground near manhole #14', citizenName: 'John Marowa', citizenPhone: '+263775667788', status: 'Triaged', priority: 'HIGH', createdAt: '2026-08-17T06:45:00Z', updatedAt: '2026-08-17T07:00:00Z' },
    { id: 'LND-2026-00052', channel: 'Walk-in', category: 'Land', ward: 4, locationDetails: 'Dzivare Extension Boundary', description: 'Boundary beacon encroachment dispute between stand 304 and 305', citizenName: 'M. Sibanda', citizenPhone: '+263776990011', status: 'Received', priority: 'LOW', createdAt: '2026-08-12T14:00:00Z', updatedAt: '2026-08-12T14:00:00Z' },
  ];

  const landParcels: LandParcel[] = [
    { id: 'LND-P-0401', parcelNumber: 'DZ-RES-401', ward: 4, areaHectares: 0.12, zoning: 'Residential', status: 'Allocated', currentOccupant: 'Tendai Mukamuri', coordinates: [-17.388, 31.082] },
    { id: 'LND-P-0402', parcelNumber: 'DZ-COM-402', ward: 4, areaHectares: 0.45, zoning: 'Commercial', status: 'Available', coordinates: [-17.385, 31.079] },
    { id: 'LND-P-0403', parcelNumber: 'DZ-AGR-403', ward: 4, areaHectares: 4.20, zoning: 'Agricultural', status: 'Pending Application', coordinates: [-17.392, 31.088] },
    { id: 'LND-P-0701', parcelNumber: 'GL-COM-701', ward: 7, areaHectares: 0.80, zoning: 'Commercial', status: 'Allocated', currentOccupant: 'Glendale Traders Co-op', coordinates: [-17.458, 31.182] },
    { id: 'LND-P-0702', parcelNumber: 'GL-RES-702', ward: 7, areaHectares: 0.15, zoning: 'Residential', status: 'Available', coordinates: [-17.452, 31.176] },
    { id: 'LND-P-0601', parcelNumber: 'MS-RES-601', ward: 6, areaHectares: 0.20, zoning: 'Residential', status: 'Under Dispute', currentOccupant: 'Under Council Review', coordinates: [-17.435, 31.148] },
  ];

  const landApplications: LandApplication[] = [
    { id: 'LAP-2026-031', applicantName: 'Tafadzwa Chiwara', nationalId: '63-229988-K-09', phone: '+263778112233', ward: 4, parcelType: 'Residential', status: 'Pending Review', submittedDate: '2026-07-10', daysPending: 38, notes: 'Awaiting District Surveyor site beacon verification' },
    { id: 'LAP-2026-032', applicantName: 'Mercy Sithole', nationalId: '08-112233-M-44', phone: '+263779445566', ward: 7, parcelType: 'Commercial', status: 'Inspection Scheduled', submittedDate: '2026-07-22', daysPending: 26, notes: 'Environmental impact assessment submitted' },
    { id: 'LAP-2026-033', applicantName: 'Blessed Moyo', nationalId: '47-990011-L-72', phone: '+263771998877', ward: 2, parcelType: 'Smallholding', status: 'Council Approval Pending', submittedDate: '2026-07-05', daysPending: 43, notes: 'Tabled for next Full Council Committee session' },
  ];

  const roads: RoadAsset[] = [
    { id: 'RD-01', name: 'Chiweshe Highway Arterial (A11 Link)', ward: 1, lengthKm: 28.5, surfaceType: 'Tarred', condition: 'Fair', potholeCount: 14, drainageStatus: 'Clear', lastInspectionDate: '2026-07-20' },
    { id: 'RD-04', name: 'Dzivare Basin Clinic Access Road', ward: 4, lengthKm: 8.2, surfaceType: 'Gravel', condition: 'Poor', potholeCount: 42, drainageStatus: 'Partially Blocked', lastInspectionDate: '2026-08-02' },
    { id: 'RD-06', name: 'Musana Agricultural Feeder Corridor', ward: 6, lengthKm: 14.0, surfaceType: 'Earth', condition: 'Poor', potholeCount: 68, drainageStatus: 'Collapsed', lastInspectionDate: '2026-07-15' },
    { id: 'RD-07', name: 'Glendale Growth Point Central Loop', ward: 7, lengthKm: 6.4, surfaceType: 'Tarred', condition: 'Fair', potholeCount: 23, drainageStatus: 'Clear', lastInspectionDate: '2026-08-10' },
  ];

  const projects: CapitalProject[] = [
    { id: 'PRJ-2026-01', title: 'Ward 4 Dzivare Piped Water Reticulation & Kiosk Project', ward: 4, department: 'Water & Sanitation Services', budgetUSD: 140000, spentUSD: 118000, startDate: '2026-02-01', targetCompletionDate: '2026-08-30', completionPercent: 75, status: 'On Track', delayDays: 0, contractor: 'ZimAqua Engineering Ltd' },
    { id: 'PRJ-2026-02', title: 'Ward 7 Glendale East Growth Point Surfacing & Drainage', ward: 7, department: 'Roads & Civil Infrastructure', budgetUSD: 280000, spentUSD: 310000, startDate: '2026-01-15', targetCompletionDate: '2026-07-30', completionPercent: 62, status: 'Critical Delay', delayDays: 18, contractor: 'Mashonaland Civils Consortium' },
    { id: 'PRJ-2026-03', title: 'Ward 6 Musana Solar Borehole and Water Kiosk Grid', ward: 6, department: 'Water & Sanitation Services', budgetUSD: 85000, spentUSD: 79000, startDate: '2026-03-10', targetCompletionDate: '2026-09-15', completionPercent: 88, status: 'On Track', delayDays: 0, contractor: 'SunTech Power Zim' },
    { id: 'PRJ-2026-04', title: 'Ward 2 Mazowe North Grain Silo Access Bridge Rehabilitation', ward: 2, department: 'Roads & Civil Infrastructure', budgetUSD: 120000, spentUSD: 95000, startDate: '2026-04-01', targetCompletionDate: '2026-08-15', completionPercent: 80, status: 'Delayed', delayDays: 7, contractor: 'Valley Bridges & Culverts' },
  ];

  const users: UserProfile[] = [
    { id: 'USR-001', name: 'Chief Executive Officer', email: 'ceo@dareai-council.gov.zw', role: 'Council Management', department: 'Executive Directorate' },
    { id: 'USR-002', name: 'Eng. P. Mutasa', email: 'water@dareai-council.gov.zw', role: 'Water Officer', department: 'Water & Sanitation Services' },
    { id: 'USR-003', name: 'Mrs. F. Nyoni', email: 'finance@dareai-council.gov.zw', role: 'Finance Officer', department: 'Governance & Administration' },
    { id: 'USR-004', name: 'Mr. T. Ruzvidzo', email: 'land@dareai-council.gov.zw', role: 'Land Officer', department: 'Spatial Planning & Land Management' },
    { id: 'USR-005', name: 'Eng. K. Sibanda', email: 'roads@dareai-council.gov.zw', role: 'Roads Officer', department: 'Roads & Civil Infrastructure' },
    { id: 'USR-006', name: 'Tendai Mukamuri', email: 'tendai.m@gmail.com', role: 'Citizen', department: 'Ward 4 Resident', ward: 4, phone: '+263772123456' },
  ];

  // Record initial audit seeds
  auditLedger.recordAction('INIT-BUDGET-2026', 'Finance Director', 'Finance Officer', 'ANNUAL_BUDGET_ADOPTION', 'Full Council approved annual budget of US$2,050,000');
  auditLedger.recordAction('INIT-PAY-00028', 'EcoCash Webhook Provider', 'Automated Gateway', 'PAYMENT_RECEIPT', 'Payment of US$180.00 for RDC-1028 credited');
  auditLedger.recordAction('INIT-PAY-00029', 'USSD Gateway Provider', 'Automated Gateway', 'PAYMENT_RECEIPT', 'Payment of US$45.00 for RDC-1029 credited');

  return {
    users,
    wards,
    accounts,
    invoices,
    payments,
    departments,
    revenueSources,
    sensors,
    alerts,
    pipelineSegments,
    serviceRequests,
    landParcels,
    landApplications,
    roads,
    projects,
  };
}

export const db: DatabaseState = initializeDatabase();

export function resetDatabaseToNormal(): void {
  const fresh = initializeDatabase();
  db.sensors = fresh.sensors;
  db.alerts = [];
  db.pipelineSegments = fresh.pipelineSegments;
}
