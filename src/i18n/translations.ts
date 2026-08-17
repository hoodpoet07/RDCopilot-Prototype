import { LanguageCode } from '../types';

export interface TranslationDictionary {
  // Brand & General
  brandName: string;
  brandTagline: string;
  republicText: string;
  councilOps: string;
  citizenDesk: string;
  switchPortal: string;
  exitToGateway: string;
  staffLogin: string;
  lockSession: string;
  askAIBtn: string;
  askAIBrief: string;
  liveTelemetry: string;
  reset: string;
  pipeBurst: string;
  sewerOverflow: string;
  turbiditySpike: string;
  online: string;
  telemetryActive: string;
  wardsLinked: string;
  activeNodes: string;
  verifiedAudit: string;

  // Portal Gateway
  gatewayBadge: string;
  gatewayTitle: string;
  gatewaySubtitle: string;
  councilCardTitle: string;
  councilCardBadge: string;
  councilCardDesc: string;
  selectRoleLabel: string;
  enterWorkspaceBtn: string;
  authenticatingBtn: string;
  citizenCardTitle: string;
  citizenCardBadge: string;
  citizenCardDesc: string;
  selectChannelLabel: string;
  whatsappTitle: string;
  whatsappDesc: string;
  ussdTitle: string;
  ussdDesc: string;
  webDeskTitle: string;
  webDeskDesc: string;
  footerNetwork: string;
  footerPowered: string;

  // Sidebar Menu Items & Categories
  catCoreOps: string;
  catInfraSpatial: string;
  catAdminRevenue: string;
  catGovSecurity: string;
  tabDashboard: string;
  tabAICommand: string;
  tabWaterIoT: string;
  tabGISMap: string;
  tabFinance: string;
  tabCivicServices: string;
  tabAudit: string;
  tabSpecs: string;

  // Executive Dashboard
  dashTitle: string;
  dashSubtitle: string;
  dashHeaderBadge: string;
  kpiRevenueCollected: string;
  kpiRevenueTarget: string;
  kpiArrears: string;
  kpiExpenditure: string;
  kpiBudget: string;
  kpiCollectionRate: string;
  kpiBudgetUtil: string;
  kpiActiveSensors: string;
  kpiCriticalAlerts: string;
  kpiActiveProjects: string;
  kpiOpenTickets: string;
  prioritiesTitle: string;
  prioritiesSubtitle: string;
  priorityP1: string;
  priorityP2: string;
  priorityP3: string;
  viewMap: string;
  viewWater: string;
  viewFinance: string;
  viewProjects: string;
  viewLand: string;

  // AI Command Centre
  aiHeaderTitle: string;
  aiHeaderSubtitle: string;
  aiWelcome: string;
  aiSuggestedPrompt1: string;
  aiSuggestedPrompt2: string;
  aiSuggestedPrompt3: string;
  aiSuggestedPrompt4: string;
  aiSuggestedPrompt5: string;
  aiPlaceholder: string;
  aiSendBtn: string;
  aiThinking: string;
  aiDispatchedNotice: string;

  // USSD Simulator
  ussdHeaderBadge: string;
  ussdHeaderTitle: string;
  ussdHeaderSubtitle: string;
  ussdOneClickTests: string;
  ussdDialCode: string;
  ussdKeypadTitle: string;
  ussdSend: string;
  ussdClear: string;
  ussdEndSession: string;
  ussdStartSession: string;
  ussdDefaultScreen: string;

  // WhatsApp Simulator
  waHeaderBadge: string;
  waHeaderTitle: string;
  waHeaderSubtitle: string;
  waVerifiedBot: string;
  waQuickPillsTitle: string;
  waPlaceholder: string;
  waSend: string;
  waGreeting: string;

  // Citizen Portal View
  citizenPortalTitle: string;
  citizenPortalSubtitle: string;
  lodgeTicketTitle: string;
  checkBalanceTitle: string;
  payRatesTitle: string;
  trackTicketTitle: string;
  myWardTitle: string;
  categoryWater: string;
  categoryRoads: string;
  categorySewer: string;
  categoryWaste: string;
  submitRequestBtn: string;
  recentTicketsTitle: string;
  statusReceived: string;
  statusInProgress: string;
  statusResolved: string;
}

export const translations: Record<LanguageCode, TranslationDictionary> = {
  en: {
    brandName: 'RDCopilot',
    brandTagline: 'Smarter Councils. Connected Communities. • Republic of Zimbabwe',
    republicText: 'Republic of Zimbabwe',
    councilOps: 'Council Operations',
    citizenDesk: 'Citizen Civic Desk',
    switchPortal: 'Switch Portal',
    exitToGateway: 'Exit to Portal Gateway',
    staffLogin: 'Council Staff Login',
    lockSession: 'Lock Session',
    askAIBtn: 'Ask AI: What needs attention?',
    askAIBrief: 'AI Brief',
    liveTelemetry: 'Live Telemetry Injections:',
    reset: 'Reset',
    pipeBurst: 'Pipe Burst',
    sewerOverflow: 'Sewer Surcharge',
    turbiditySpike: 'Turbidity Spike',
    online: 'ONLINE',
    telemetryActive: 'Council Telemetry',
    wardsLinked: '10 Wards Linked',
    activeNodes: '13 Active Nodes',
    verifiedAudit: 'SHA-256 Verified',

    gatewayBadge: 'Unified Municipal Access Gateway',
    gatewayTitle: 'Select Your Operating Portal',
    gatewaySubtitle: 'Choose whether to access the internal Council Operations Suite or public Citizen Civic Channels.',
    councilCardTitle: 'Council Management',
    councilCardBadge: 'Restricted Staff Access',
    councilCardDesc: 'Autonomous operational workspace for Council Executives, Engineers, Treasury, and Spatial Planners.',
    selectRoleLabel: 'Select Staff Clearance / Role:',
    enterWorkspaceBtn: 'Enter Council Operations Workspace',
    authenticatingBtn: 'Authenticating Clearance...',
    citizenCardTitle: 'Citizen Civic Access',
    citizenCardBadge: 'Public Resident Portal',
    citizenCardDesc: 'Direct public engagement channels for fault reporting, rates enquiry, EcoCash payments, and ticket tracking.',
    selectChannelLabel: 'Select Your Preferred Citizen Channel:',
    whatsappTitle: 'WhatsApp Civic Assistant',
    whatsappDesc: 'Interactive conversational AI in Shona, Ndebele & English for bills, leaks & refuse reports.',
    ussdTitle: 'USSD Dialler (*719#)',
    ussdDesc: 'Accessible from any 2G/feature mobile phone with PIN-protected EcoCash rate payments.',
    webDeskTitle: 'Citizen Self-Service Web Desk',
    webDeskDesc: 'Browser-based ticket submission, balance verification, and ward public updates.',
    footerNetwork: 'RDCopilot Active Network: 10 Rural Wards • 13 IoT Telemetry Nodes • SHA-256 Ledger Verified',
    footerPowered: 'Powered by RDCopilot Core Engine • Multi-Channel Digital Governance',

    catCoreOps: 'Core Operations',
    catInfraSpatial: 'Infrastructure & Spatial',
    catAdminRevenue: 'Administration & Revenue',
    catGovSecurity: 'Governance & Security',
    tabDashboard: 'Executive Overview',
    tabAICommand: 'AI Command Centre',
    tabWaterIoT: 'Water & IoT Telemetry',
    tabGISMap: 'GIS Spatial Intelligence',
    tabFinance: 'Finance & Revenue',
    tabCivicServices: 'Civic Services & Land',
    tabAudit: 'SHA-256 Audit Trail',
    tabSpecs: 'System Blueprint & Specs',

    dashTitle: 'Executive Operating Dashboard',
    dashSubtitle: 'Live multi-ward situational awareness, cross-department telemetry, and AI synthesized priorities.',
    dashHeaderBadge: 'RDCopilot Municipal Operations',
    kpiRevenueCollected: 'Total Revenue Collected',
    kpiRevenueTarget: 'Annual Revenue Target',
    kpiArrears: 'Outstanding Rates Arrears',
    kpiExpenditure: 'Total Budget Expenditure',
    kpiBudget: 'Total Approved Budget',
    kpiCollectionRate: 'Collection Performance',
    kpiBudgetUtil: 'Budget Utilization',
    kpiActiveSensors: 'Active IoT Sensors',
    kpiCriticalAlerts: 'Critical Alerts',
    kpiActiveProjects: 'Capital Projects',
    kpiOpenTickets: 'Open Citizen Tickets',
    prioritiesTitle: 'Executive Priorities & AI Synthesized Directives',
    prioritiesSubtitle: 'Autonomous cross-correlation across hydraulic telemetry, sanitation sensors, finance ledgers, and citizen reports.',
    priorityP1: 'Critical P1',
    priorityP2: 'High P2',
    priorityP3: 'Medium P3',
    viewMap: 'View on GIS Map',
    viewWater: 'Inspect Water IoT',
    viewFinance: 'Review Finance',
    viewProjects: 'Review Projects',
    viewLand: 'Inspect Land Registry',

    aiHeaderTitle: 'AI Municipal Command Centre',
    aiHeaderSubtitle: 'Autonomous operational reasoning for Rural District Councils. Grounded in real-time sensor streams and council ledgers.',
    aiWelcome: `Welcome to **RDCopilot**. I am the autonomous operating intelligence for Rural District Councils.

I continuously analyze live telemetry across our **10 Wards**, including **differential hydraulic sensors, sewer overflow detectors, water quality nodes, financial ledgers, and citizen USSD/WhatsApp reports**.

How can I assist you today? Select a prompt below or type your query in English, ChiShona, or IsiNdebele.`,
    aiSuggestedPrompt1: '⚡ What needs my attention today?',
    aiSuggestedPrompt2: '🌱 Are there any environmental problems right now?',
    aiSuggestedPrompt3: '🚰 What happened to the water network in Ward 4?',
    aiSuggestedPrompt4: '🏗️ Which capital projects are delayed and overbudget?',
    aiSuggestedPrompt5: '🇿🇼 Ndiratidze mari yakaunganidzwa mwedzi uno',
    aiPlaceholder: 'Ask RDCopilot anything (e.g. "What needs my attention today?", "Check Ward 4 leak")...',
    aiSendBtn: 'Send Command',
    aiThinking: 'Synthesizing council data & telemetry...',
    aiDispatchedNotice: 'AI recommendation dispatched to operational triage.',

    ussdHeaderBadge: 'Inclusive Citizen Gateway • Low-Bandwidth / 2G USSD',
    ussdHeaderTitle: 'USSD Interactive Simulator (*719#)',
    ussdHeaderSubtitle: 'Empowers rural citizens on basic feature phones (2G/GSM) without internet data to pay council bills via EcoCash/InnBucks, check rate balances, and lodge water & road faults.',
    ussdOneClickTests: 'One-Click Tests:',
    ussdDialCode: 'Dial Code:',
    ussdKeypadTitle: 'GSM Mobile Keypad Simulator',
    ussdSend: 'Send',
    ussdClear: 'Clear',
    ussdEndSession: 'End Call',
    ussdStartSession: 'Dial *719#',
    ussdDefaultScreen: `RDCOPILOT RURAL DISTRICT COUNCIL (*719#)
1. Pay Council Bill
2. Check Balance
3. Report Road Problem
4. Report Water Problem
5. Report Sewer Problem
6. Report Waste Problem
7. Track Request
8. Language / Mutauro

Reply with option number:`,

    waHeaderBadge: 'Conversational Citizen Desk • Meta WhatsApp Cloud API',
    waHeaderTitle: 'WhatsApp Civic Assistant Simulator',
    waHeaderSubtitle: 'Simulates the resident experience on WhatsApp. Citizens can query statements, log burst pipes with GPS, and receive instant multilingual guidance.',
    waVerifiedBot: 'RDCopilot Verified Civic Desk',
    waQuickPillsTitle: 'Sample Citizen Prompts:',
    waPlaceholder: 'Type a message in English, ChiShona, or IsiNdebele...',
    waSend: 'Send',
    waGreeting: `Hello! 👋 Welcome to *RDCopilot Official Civic Care Desk*.

I can help you with:
1. 🚰 *Reporting Water, Sewer, or Road Faults*
2. 📄 *Checking Statement & Outstanding Balance*
3. 🔍 *Tracking Service Tickets*
4. ℹ️ *Council Rates Guidelines & Secure Portal Links*

🔒 *Security Notice:* In compliance with municipal financial regulations, automated payments cannot be processed directly via plain chat messages without authentication. You can check your statement here or pay via the authenticated Citizen Portal or USSD (*719#) with your EcoCash PIN.

How may I assist you today? You can reply in English, ChiShona, or IsiNdebele.`,

    citizenPortalTitle: 'Citizen Self-Service Civic Portal',
    citizenPortalSubtitle: 'Lodge fault reports, check property rate balances, and verify community project status directly.',
    lodgeTicketTitle: 'Lodge a Civic Fault / Report',
    checkBalanceTitle: 'Council Account & Rates',
    payRatesTitle: 'Pay Rates with EcoCash',
    trackTicketTitle: 'Track Existing Ticket',
    myWardTitle: 'My Ward Telemetry & Projects',
    categoryWater: 'Water Supply & Leaks',
    categoryRoads: 'Roads & Bridges',
    categorySewer: 'Sewerage & Sanitation',
    categoryWaste: 'Refuse & Waste Collection',
    submitRequestBtn: 'Submit Civic Service Ticket',
    recentTicketsTitle: 'Recent Community Reports in Your Ward',
    statusReceived: 'Received',
    statusInProgress: 'In Progress',
    statusResolved: 'Resolved',
  },

  sn: {
    brandName: 'RDCopilot',
    brandTagline: 'Kanzuru Dzakachenjera. Nharaunda Dzakabatana. • Nyika yeZimbabwe',
    republicText: 'Nyika yeZimbabwe',
    councilOps: 'Mabasa eKanzuru',
    citizenDesk: 'Dhesiki reVagari',
    switchPortal: 'Shandura Nzvimbo',
    exitToGateway: 'Dzokera kuGedhi reKupinda',
    staffLogin: 'Kupinda kweVashandi',
    lockSession: 'Kiira Nguva Yenyu',
    askAIBtn: 'Bvunza AI: Chii chinoda kuitwa nhasi?',
    askAIBrief: 'AI Pfupiso',
    liveTelemetry: 'Kupinza Ongororo yeSensor:',
    reset: 'Dzoserazve',
    pipeBurst: 'Pombi Yaputika',
    sewerOverflow: 'Kufashukira kweSewer',
    turbiditySpike: 'Mvura ine Tsvina',
    online: 'ZVIKUSHANDA',
    telemetryActive: 'Masensa eKanzuru',
    wardsLinked: 'Mawadhi 10 Akabatana',
    activeNodes: 'Masensa 13 Ari Kushanda',
    verifiedAudit: 'Yakasimbiswa neSHA-256',

    gatewayBadge: 'Gedhi Guru reKupinda muKanzuru',
    gatewayTitle: 'Sarudzai Nzvimbo Yamunoda Kushandisa',
    gatewaySubtitle: 'Sarudzai pakati pekupinda mumabasa evakuru veKanzuru kana nzira dzeVagari vemunharaunda.',
    councilCardTitle: 'Mabasa eVakuru veKanzuru',
    councilCardBadge: 'Vashandi veKanzuru Chete',
    councilCardDesc: 'Nzvimbo yemabasa eCEO, maInjeniyan eMvura, Vabati veMari, neVarongi veMinda neZvivakwa.',
    selectRoleLabel: 'Sarudzai Basa Renyu muKanzuru:',
    enterWorkspaceBtn: 'Pindai muHofisi yeKanzuru',
    authenticatingBtn: 'Kutarisa mvumo yenyu...',
    citizenCardTitle: 'Kupinda kweVagari',
    citizenCardBadge: 'Hofisi yeRuzhinji',
    citizenCardDesc: 'Nzira dzevagari dzekuzivisa pombi dzaputika, kutarisa chikwereti chemitero, kubhadhara neEcoCash, nekutsvaga matikiti.',
    selectChannelLabel: 'Sarudzai Nzira Yamunoda Kushandisa seMugari:',
    whatsappTitle: 'Mubatsiri wepaWhatsApp',
    whatsappDesc: 'Hurukuro neAI muChiShona kana English yekuzivisa mvura, marara, nemitero yenyu.',
    ussdTitle: 'Kudaira paFoni (*719# USSD)',
    ussdDesc: 'Inoshanda panharembozha dzose kunyangwe musina data, ichikubvumidzai kubhadhara nePIN yeEcoCash.',
    webDeskTitle: 'Dhesiki reVagari paInternet',
    webDeskDesc: 'Kunyorera zvichemo, kuona balance yeimba yenyu, nekuona zvirikuitika muwadhi menyu.',
    footerNetwork: 'RDCopilot Masensa: Mawadhi 10 • Masensa eIoT 13 • Zvinyorwa zveSHA-256 Zvakachengeteka',
    footerPowered: 'Inofambiswa neRDCopilot Core Engine • Hutongi hweDigital muZimbabwe',

    catCoreOps: 'Mabasa Makuru',
    catInfraSpatial: 'Zvivakwa neMinda',
    catAdminRevenue: 'Hutongi neMari',
    catGovSecurity: 'Chengetedzo neAudit',
    tabDashboard: 'Ongororo yeVakuru',
    tabAICommand: 'Nzvimbo yeAI Command',
    tabWaterIoT: 'Mvura neMasensa eIoT',
    tabGISMap: 'Mepu yeGIS yeKanzuru',
    tabFinance: 'Mari neMitero',
    tabCivicServices: 'Mabasa eVagari neMinda',
    tabAudit: 'Zvinyorwa zveSHA-256 Audit',
    tabSpecs: 'Zvirongwa zveSystem',

    dashTitle: 'Dhidhibhodhi reVakuru veKanzuru',
    dashSubtitle: 'Kuona zvese zviri kuitika mumawadhi ose gumi, masensa emvura, mari yakabhadharwa, nezvinoda kukurumidza kuitwa.',
    dashHeaderBadge: 'RDCopilot Mabasa eKanzuru',
    kpiRevenueCollected: 'Mari Yese Yakaunganidzwa',
    kpiRevenueTarget: 'Chinangwa cheMari yeGore',
    kpiArrears: 'Zvikwereti Zvevagari Zvakasara',
    kpiExpenditure: 'Mari Yakashandiswa',
    kpiBudget: 'Budget Yakatenderwa',
    kpiCollectionRate: 'Mwero weKutora Mari',
    kpiBudgetUtil: 'Kushandiswa kweBudget',
    kpiActiveSensors: 'Masensa eIoT Ari Kushanda',
    kpiCriticalAlerts: 'Yambiro Dzinotyisa',
    kpiActiveProjects: 'Mapurojekiti Ari Kuitwa',
    kpiOpenTickets: 'Matikiti eVagari Akazaruka',
    prioritiesTitle: 'Zvinonyanya Kukosha Kuitwa Nhasi (AI Synthesis)',
    prioritiesSubtitle: 'Kuongorora kwakadzama kweAI pamasensa emvura, sewer, mari, nezvichemo zvevagari vemunharaunda.',
    priorityP1: 'P1 - Chakaipisisa',
    priorityP2: 'P2 - Chinokosha',
    priorityP3: 'P3 - Zvakajairika',
    viewMap: 'Ona paMepu yeGIS',
    viewWater: 'Ongorora Mvura neIoT',
    viewFinance: 'Ongorora Mari',
    viewProjects: 'Ongorora Purojekiti',
    viewLand: 'Ongorora ZveMinda',

    aiHeaderTitle: 'Hofisi yeAI yeHutongi hweKanzuru',
    aiHeaderSubtitle: 'Njere dzeAI dzinobatsira vashandi vekanzuru nekuongorora masensa emvura, migwagwa, nemari iripo panguva ino.',
    aiWelcome: `Mauya ku **RDCopilot**. Ndini njere yeAI inobatsira kutonga Kanzuru dzeMatunhu muZimbabwe.

Ndinoramba ndichiongorora masensa mumawadhi edu gumi (**Mawadhi 10**), kusanganisira **kurasika kwemvura mupombi, kufashukira kwesewer, hutsanana hwemvura, mari yakaunganidzwa, nezvichemo zvevagari paUSSD neWhatsApp**.

Ndingakubatsirai nei nhasi? Sarudzai mibvunzo iri pazasi kana kunyora nemutauro weChiShona, IsiNdebele kana English.`,
    aiSuggestedPrompt1: '⚡ Chii chinonyanya kuda kuitwa nhasi muKanzuru?',
    aiSuggestedPrompt2: '🌱 Pane matambudziko emvura kana sewer aripo iyezvino?',
    aiSuggestedPrompt3: '🚰 Chii chaitika kupombi yemvura muWard 4?',
    aiSuggestedPrompt4: '🏗️ Ndeapi mapurojekiti akanonoka uye adarika budget?',
    aiSuggestedPrompt5: '🇿🇼 Ndiratidze mari yakaunganidzwa mwedzi uno',
    aiPlaceholder: 'Bvunza RDCopilot chero chipi zvacho (semuenzaniso: "Chii chinoda kuitwa nhasi?", "Tarisa mvura yekuWard 4")...',
    aiSendBtn: 'Tumira Mubvunzo',
    aiThinking: 'Kuongorora data nemasensa ekanzuru...',
    aiDispatchedNotice: 'Zano reAI ratumirwa kuvashandi vebasa.',

    ussdHeaderBadge: 'Kupinda kweVagari Vose • USSD Inoshanda Pasina Data',
    ussdHeaderTitle: 'Kudaira kweFoni paUSSD (*719#)',
    ussdHeaderSubtitle: 'Inobvumidza vagari vekumamisha vane nharembozha dzekare (2G/GSM) kubhadhara mitero neEcoCash, kutarisa zvavanokwereta, nekuzivisa pombi dzaputika pasina data.',
    ussdOneClickTests: 'Miedzo yeKukasika:',
    ussdDialCode: 'Kodhi yeKudaira:',
    ussdKeypadTitle: 'Bhatani reNharembozha',
    ussdSend: 'Tumira',
    ussdClear: 'Dzima',
    ussdEndSession: 'Dzima Foni',
    ussdStartSession: 'Daira *719#',
    ussdDefaultScreen: `RDCOPILOT KANZURU YEMATUNHU (*719#)
1. Bhadhara Mutero weKanzuru
2. Tarisa Chikwereti / Balance
3. Zivisa Dambudziko reMugwagwa
4. Zivisa Dambudziko reMvura
5. Zivisa Dambudziko reSewer
6. Zivisa Marara Asina Kutakurwa
7. Tsvaga Tikiti Renyu
8. Shandura Mutauro

Pindurai nenhamba yenyu:`,

    waHeaderBadge: 'Dhesiki reVagari paWhatsApp • Meta Cloud API',
    waHeaderTitle: 'Mubatsiri weVagari paWhatsApp',
    waHeaderSubtitle: 'Inoratidza maitiro anonzwika nemugari paWhatsApp. Vagari vanogona kutarisa ma bills, kuzivisa mvura yadonha neGPS, vachiwana rubatsiro rweChiShona neNdebele.',
    waVerifiedBot: 'RDCopilot Hofisi Yechokwadi yeVagari',
    waQuickPillsTitle: 'Mienzaniso yeMibvunzo:',
    waPlaceholder: 'Nyorai meseji muChiShona, IsiNdebele kana English...',
    waSend: 'Tumira',
    waGreeting: `Mhoroi! 👋 Mauya ku *RDCopilot Hofisi Yepamutemo yeVagari*.

Ndinogona kukubatsirai nezvinotevera:
1. 🚰 *Kuzivisa Matambudziko eMvura, Sewer, kana Migwagwa*
2. 📄 *Kutarisa Chikwereti reMitero neZvakabhadharwa*
3. 🔍 *Kutsvaga Tikiti renyu reChichemo*
4. ℹ️ *Mitemo yeKanzuru neNzira dzeKubhadhara dzakachengeteka*

🔒 *Yambiro yeChengetedzo:* Maererano nemitemo yezvemari yekanzuru, kubhadhara mari hakuitwe paWhatsApp pasina PIN yenyu. Munogona kuona zvamunokwereta pano mobhadhara zvakachengeteka paUSSD (*719#) kana paCitizen Portal nePIN yeEcoCash.

Ndingakubatsirai nei nhasi? Munogona kupindura muChiShona, IsiNdebele kana English.`,

    citizenPortalTitle: 'Dhesiki reVagari paInternet',
    citizenPortalSubtitle: 'Nyoresai zvichemo zvenyu, tarisai chikwereti cheimba yenyu, nekuona zvirongwa zvemunharaunda.',
    lodgeTicketTitle: 'Nyoresa Chichemo / Dambudziko',
    checkBalanceTitle: 'Account Yenyu yeKanzuru neMitero',
    payRatesTitle: 'Bhadhara Mitero neEcoCash',
    trackTicketTitle: 'Tsvaga Tikiti renyu',
    myWardTitle: 'Zvirikuitika muWadhi Yenyu',
    categoryWater: 'Mvura nePombi Dzaputika',
    categoryRoads: 'Migwagwa neMabhiriji',
    categorySewer: 'Sewer neHutsanana',
    categoryWaste: 'Kutakurwa kweMarara',
    submitRequestBtn: 'Tumira Tikiti reChichemo',
    recentTicketsTitle: 'Zvichemo Zvichangonyorwa muWadhi Menyu',
    statusReceived: 'Yatambirwa',
    statusInProgress: 'Irikugadziriswa',
    statusResolved: 'Yagadziriswa',
  },

  nd: {
    brandName: 'RDCopilot',
    brandTagline: 'Amakhansili Abalekileyo. Imiphakathi Ebumbeneyo. • Ilizwe leZimbabwe',
    republicText: 'Ilizwe leZimbabwe',
    councilOps: 'Imisebenzi Yomkhandlu',
    citizenDesk: 'Ideski Lezakhamuzi',
    switchPortal: 'Shintsha Isikhungo',
    exitToGateway: 'Buyela Esangweni Lokungena',
    staffLogin: 'Ukungena Kwabasebenzi',
    lockSession: 'Vala Isikhathi Sakho',
    askAIBtn: 'Buza i-AI: Yini edinga ukunakwa lamuhla?',
    askAIBrief: 'I-AI Efingqiweyo',
    liveTelemetry: 'Ukufaka Ukuhlola Kwezinzwa:',
    reset: 'Hlela',
    pipeBurst: 'Ukwephuka Kwepayipi',
    sewerOverflow: 'Ukuchichima Kwendle',
    turbiditySpike: 'Ukungcola Kwamanzi',
    online: 'KUSEBENZA',
    telemetryActive: 'Izinzwa Zomkhandlu',
    wardsLinked: 'Amawadi angu-10 Ahlanganisiwe',
    activeNodes: 'Izinzwa ezingu-13 Ezisebenzayo',
    verifiedAudit: 'Kugunyazwe nge-SHA-256',

    gatewayBadge: 'Isango Eliyinhloko Lokungena Emkhandlwini',
    gatewayTitle: 'Khethani Isikhungo Enifuna Ukusisebenzisa',
    gatewaySubtitle: 'Khethani phakathi kokungena emisebenzini yomkhandlu kumbe eziteshini zezakhamuzi zomphakathi.',
    councilCardTitle: 'Abaphathi Bomkhandlu',
    councilCardBadge: 'Abasebenzi Bomkhandlu Kuphela',
    councilCardDesc: 'Indawo yokusebenzela i-CEO, onjiniyela bamanzi, abaphathi bezemali, labahleli bomhlaba lezakhiwo.',
    selectRoleLabel: 'Khethani Umsebenzi Wenu Emkhandlwini:',
    enterWorkspaceBtn: 'Ngenani Ehofisini Yomkhandlu',
    authenticatingBtn: 'Ukuhlola imvume yenu...',
    citizenCardTitle: 'Ukungena Kwesakhamuzi',
    citizenCardBadge: 'Ihofisi Yomphakathi',
    citizenCardDesc: 'Iziteshi zomphakathi zokubika amapayipi aphukileyo, ukubheka izikweletu zentela, ukubhadala nge-EcoCash, lokulandelela amatikiti.',
    selectChannelLabel: 'Khethani Indlela Efuna Ukuyisebenzisa:',
    whatsappTitle: 'Umsizi we-WhatsApp',
    whatsappDesc: 'Ingxoxo le-AI ngesiNdebele, ChiShona loba English yokubika amanzi, izibi, lentela yenu.',
    ussdTitle: 'Ukutshaya eFoni (*719# USSD)',
    ussdDesc: 'Isebenza kumafoni wonke kungela data, ikuvumela ukubhadala nge-PIN yakho ye-EcoCash.',
    webDeskTitle: 'Ideski Lezakhamuzi ku-Internet',
    webDeskDesc: 'Ukufaka izikhalazo, ukubona i-balance yendlu yakho, lokubona okwenzakala ewadini yakho.',
    footerNetwork: 'RDCopilot Izinzwa: Amawadi 10 • Izinzwa ze-IoT 13 • Amarekhodi e-SHA-256 Avikelweyo',
    footerPowered: 'Inikwe amandla yi-RDCopilot Core Engine • Ukubusa Kwe-Digital eZimbabwe',

    catCoreOps: 'Imisebenzi Emqoka',
    catInfraSpatial: 'Izakhiwo Lomhlaba',
    catAdminRevenue: 'Ukuphatha Lemali',
    catGovSecurity: 'Ezokuphepha Le-Audit',
    tabDashboard: 'Ukubuka Kwabaphathi',
    tabAICommand: 'Isikhungo Se-AI Command',
    tabWaterIoT: 'Amanzi Lezinzwa ze-IoT',
    tabGISMap: 'Imephu ye-GIS Yomkhandlu',
    tabFinance: 'Imali Lentela',
    tabCivicServices: 'Imisebenzi Yabantu Lomhlaba',
    tabAudit: 'Amarekhodi e-SHA-256 Audit',
    tabSpecs: 'Izincazelo Zohlelo',

    dashTitle: 'Ideshibhodi Yabaphathi Bomkhandlu',
    dashSubtitle: 'Ukubona konke okwenzakala eziwadini zonke ezilitshumi, izinzwa zamanzi, imali ekhokhiweyo, lezinto ezidinga ukwenziwa ngokuphazima kweso.',
    dashHeaderBadge: 'RDCopilot Imisebenzi Yomkhandlu',
    kpiRevenueCollected: 'Imali Yonke Eqoqiweyo',
    kpiRevenueTarget: 'Umgomo Wemali Womnyaka',
    kpiArrears: 'Izikweletu Zezakhamuzi Eziseleyo',
    kpiExpenditure: 'Imali Esetshenzisiweyo',
    kpiBudget: 'Isabelomali Esivunyelweyo',
    kpiCollectionRate: 'Isilinganiso Sokuqoqa',
    kpiBudgetUtil: 'Ukusetshenziswa Kwesabelomali',
    kpiActiveSensors: 'Izinzwa ze-IoT Ezisebenzayo',
    kpiCriticalAlerts: 'Izexwayiso Ezibucayi',
    kpiActiveProjects: 'Amaphrojekthi Asebenzayo',
    kpiOpenTickets: 'Amatikhithi Ezakhamuzi Avulekileyo',
    prioritiesTitle: 'Okudinga Ukunakwa Lamuhla (AI Synthesis)',
    prioritiesSubtitle: 'Ukuhlaziya okujulileyo kwe-AI ezinzweni zamanzi, indle, imali, lezikhalazo zezakhamuzi zomphakathi.',
    priorityP1: 'P1 - Kubucayi Kakhulu',
    priorityP2: 'P2 - Kuqakathekile',
    priorityP3: 'P3 - Okujwayelekileyo',
    viewMap: 'Bona eMephini ye-GIS',
    viewWater: 'Hlola Amanzi le-IoT',
    viewFinance: 'Hlola Imali',
    viewProjects: 'Hlola Iphrojekthi',
    viewLand: 'Hlola Ezemhlaba',

    aiHeaderTitle: 'Isikhungo Se-AI Sokubusa Komkhandlu',
    aiHeaderSubtitle: 'Ubuhlakani be-AI obusiza abasebenzi bomkhandlu ngokuhlola izinzwa zamanzi, imigwaqo, lemali ekhona ngalesi sikhathi.',
    aiWelcome: `Siyalemukela ku- **RDCopilot**. Ngingubuhlakani be-AI obusiza ukuphatha Amakhansili Ezigaba eZimbabwe.

Ngihlaziya ngokuqhubekayo izinzwa eziwadini zethu ezilitshumi (**Amawadi 10**), kuhlanganise **ukuvuza kwamanzi emaphayiphini, ukuchichima kwendle, ukuhlanzeka kwamanzi, imali eqoqiweyo, lezikhalazo zezakhamuzi ku-USSD le-WhatsApp**.

Ngingalisiza ngani lamuhla? Khethani imibuzo elandelayo kumbe libhale ngesiNdebele, ChiShona loba English.`,
    aiSuggestedPrompt1: '⚡ Yini edinga ukunakwa kakhulu lamuhla Emkhandlwini?',
    aiSuggestedPrompt2: '🌱 Kulezinkinga zamanzi kumbe indle ezikhona njengamanje?',
    aiSuggestedPrompt3: '🚰 Kwenzakalani epayiphini lamanzi ku-Ward 4?',
    aiSuggestedPrompt4: '🏗️ Ngimaphi amaphrojekthi abambezelekileyo adlula isabelomali?',
    aiSuggestedPrompt5: '🇿🇼 Ngitshengise imali eqoqwe yinyanga le',
    aiPlaceholder: 'Buza i-RDCopilot noma yini (isibonelo: "Yini edinga ukunakwa lamuhla?", "Hlola amanzi e-Ward 4")...',
    aiSendBtn: 'Thumela Umbuzo',
    aiThinking: 'Ukuhlaziya idatha lezinzwa zomkhandlu...',
    aiDispatchedNotice: 'Icebo le-AI lithunyelwe kubasebenzi bomsebenzi.',

    ussdHeaderBadge: 'Ukungena Kwesakhamuzi Sonke • USSD Esebenza Ngaphandle Kwedatha',
    ussdHeaderTitle: 'Ukutshaya kweFoni nge-USSD (*719#)',
    ussdHeaderSubtitle: 'Ivumela izakhamuzi ezisemakhaya ezilamafoni amadala (2G/GSM) ukubhadala intela nge-EcoCash, ukuhlola izikweletu, lokubika amapayipi aphukileyo kungela data.',
    ussdOneClickTests: 'Ukuhlola Okusheshayo:',
    ussdDialCode: 'Ikhodi Yokutshaya:',
    ussdKeypadTitle: 'Ibhathoni Yefoni',
    ussdSend: 'Thumela',
    ussdClear: 'Sula',
    ussdEndSession: 'Vala Ifoni',
    ussdStartSession: 'Tshaya *719#',
    ussdDefaultScreen: `RDCOPILOT UMKHANDLU WEZIGABA (*719#)
1. Bhadala Imbhadalo Yomkhandlu
2. Hlola Isikweletu / Balance
3. Bika Inkinga Yomgwaqo
4. Bika Inkinga Yamanzi
5. Bika Inkinga Yendle
6. Bika Izibi Ezingathathwanga
7. Landelela Ithikithi Lakho
8. Shintsha Ulimi

Phendula ngenombolo yakho:`,

    waHeaderBadge: 'Ideski Lezakhamuzi ku-WhatsApp • Meta Cloud API',
    waHeaderTitle: 'Umsizi Wezakhamuzi ku-WhatsApp',
    waHeaderSubtitle: 'Kutshengisa indlela isakhamuzi esizizwa ngayo ku-WhatsApp. Izakhamuzi zingahlola izikweletu, zibike amanzi aphukileyo nge-GPS, zithole usizo ngesiNdebele le-ChiShona.',
    waVerifiedBot: 'RDCopilot Ihofisi Yeqiniso Lezakhamuzi',
    waQuickPillsTitle: 'Izibonelo Zemibuzo:',
    waPlaceholder: 'Bhalani umlayezo ngesiNdebele, ChiShona loba English...',
    waSend: 'Thumela',
    waGreeting: `Salibonani! 👋 Siyalemukela ku- *RDCopilot Ihofisi Esemthethweni Yezakhamuzi*.

Ngingalisiza ngalokhu okulandelayo:
1. 🚰 *Ukubika Izinkinga Zamanzi, Indle, loba Imigwaqo*
2. 📄 *Ukuhlola Isikweletu Lentela Ekhokhiweyo*
3. 🔍 *Ukulandelela Ithikithi Lesikhalazo Sakho*
4. ℹ️ *Imithetho Yomkhandlu Lendlela Zokubhadala Ezivikelekileyo*

🔒 *Isixwayiso Sokuphepha:* Ngokwemithetho yezemali yomkhandlu, ukubhadala imali akwenziwa ku-WhatsApp kungela PIN yakho. Lingabona izikweletu zenu lapha libhadale ngokuvikelekileyo ku-USSD (*719#) kumbe ku-Citizen Portal nge-PIN ye-EcoCash.

Ngingalisiza ngani lamuhla? Lingaphendula ngesiNdebele, ChiShona loba English.`,

    citizenPortalTitle: 'Ideski Lezakhamuzi ku-Internet',
    citizenPortalSubtitle: 'Fakani izikhalazo zenu, hlolani izikweletu zendlu yenu, libone amaphrojekthi omphakathi.',
    lodgeTicketTitle: 'Faka Isikhalazo / Inkinga',
    checkBalanceTitle: 'I-akhawunti Yakho Yomkhandlu Lentela',
    payRatesTitle: 'Bhadala Intela nge-EcoCash',
    trackTicketTitle: 'Landelela Ithikithi Lakho',
    myWardTitle: 'Okwenzakala eWadini Yakho',
    categoryWater: 'Amanzi Lamapayipi Aphukileyo',
    categoryRoads: 'Imigwaqo Lamabhuloho',
    categorySewer: 'Indle Lokuhlanzeka',
    categoryWaste: 'Ukuthuthwa Kwezibi',
    submitRequestBtn: 'Thumela Ithikithi Lesikhalazo',
    recentTicketsTitle: 'Izikhalazo Ezisanda Kufakwa eWadini Yenu',
    statusReceived: 'Kwamukelwe',
    statusInProgress: 'Kuyalungiswa',
    statusResolved: 'Kulungisiwe',
  },
};

export function getTranslation(lang: LanguageCode): TranslationDictionary {
  return translations[lang] || translations.en;
}
