import React from 'react';
import {
  BookOpen,
  CheckCircle2,
  Cpu,
  Layers,
  ShieldCheck,
  Radio,
  Smartphone,
  MessageSquare,
  Lock,
  Server,
  Zap,
} from 'lucide-react';

export const ArchitectureDocs: React.FC = () => {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="rounded-2xl bg-gradient-to-r from-slate-900 via-slate-900 to-slate-800 p-6 border border-slate-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-400">
            <BookOpen className="h-4 w-4" />
            Hackathon Documentation & Architectural Blueprint
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mt-1">
            Rural District Copilot Architecture & Roadmap
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-2xl">
            A comprehensive, transparent technical breakdown distinguishing what is fully built in this MVP, what uses high-fidelity simulation, and what maps to production deployment.
          </p>
        </div>
      </div>

      {/* 3-Column Status Breakdown */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Col 1: Fully Built in MVP */}
        <div className="rounded-2xl bg-slate-900/90 border border-emerald-500/40 p-5 shadow-md space-y-3">
          <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm">
            <CheckCircle2 className="h-5 w-5" />
            <span>[MVP] Fully Implemented</span>
          </div>
          <p className="text-xs text-slate-400">
            Live, functioning application code running in full-stack container:
          </p>
          <ul className="space-y-2 text-xs text-slate-200">
            <li className="flex items-start gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 mt-1.5 shrink-0" />
              <span><strong>AI Command Centre</strong>: Gemini 2.5 Flash + deterministic safe tool registry.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 mt-1.5 shrink-0" />
              <span><strong>Multilingual Processing</strong>: Native support for English, ChiShona, and IsiNdebele.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 mt-1.5 shrink-0" />
              <span><strong>Hydraulic Differential Engine</strong>: Pipe burst, sewer surcharge, and turbidity anomaly detectors.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 mt-1.5 shrink-0" />
              <span><strong>Interactive GIS Map</strong>: Leaflet-powered layer controls for 10 Wards.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 mt-1.5 shrink-0" />
              <span><strong>Tamper-Evident Ledger</strong>: SHA-256 cryptographic chain with live verification.</span>
            </li>
          </ul>
        </div>

        {/* Col 2: High-Fidelity Simulated */}
        <div className="rounded-2xl bg-slate-900/90 border border-amber-500/40 p-5 shadow-md space-y-3">
          <div className="flex items-center gap-2 text-amber-400 font-bold text-sm">
            <Radio className="h-5 w-5" />
            <span>[SIMULATED] Functional Adapters</span>
          </div>
          <p className="text-xs text-slate-400">
            Emulated using real backend data architecture without requiring physical telco modems:
          </p>
          <ul className="space-y-2 text-xs text-slate-200">
            <li className="flex items-start gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-amber-400 mt-1.5 shrink-0" />
              <span><strong>USSD Gateway (*719#)</strong>: State machine matching Zimbabwe telco dialer protocols.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-amber-400 mt-1.5 shrink-0" />
              <span><strong>WhatsApp Webhook</strong>: Full JSON payload receiver and interactive message interface.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-amber-400 mt-1.5 shrink-0" />
              <span><strong>EcoCash & InnBucks Provider</strong>: MockPaymentProvider with real balance deduction.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-amber-400 mt-1.5 shrink-0" />
              <span><strong>IoT Telemetry Sensors</strong>: SonarFlow ultrasonic nodes with injection triggers.</span>
            </li>
          </ul>
        </div>

        {/* Col 3: Production Roadmap */}
        <div className="rounded-2xl bg-slate-900/90 border border-cyan-500/40 p-5 shadow-md space-y-3">
          <div className="flex items-center gap-2 text-cyan-400 font-bold text-sm">
            <Server className="h-5 w-5" />
            <span>[PRODUCTION] Hardware Deployment</span>
          </div>
          <p className="text-xs text-slate-400">
            Path to scaling across Zimbabwe's 60 Rural District Councils:
          </p>
          <ul className="space-y-2 text-xs text-slate-200">
            <li className="flex items-start gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 mt-1.5 shrink-0" />
              <span><strong>Telco Aggregation</strong>: SMPP binding with Econet, NetOne, and Telecel for *719#.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 mt-1.5 shrink-0" />
              <span><strong>LoRaWAN Gateways</strong>: Solar-powered base stations installed at water treatment plants.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 mt-1.5 shrink-0" />
              <span><strong>ZIMRA & Ministry Sync</strong>: Automated fiscal tax invoicing and national dashboard reporting.</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Safety & Anti-Hallucination Architecture */}
      <div className="rounded-2xl bg-slate-900/90 border border-slate-800 p-6 shadow-md space-y-4">
        <h2 className="text-base font-bold text-white flex items-center gap-2">
          <ShieldCheck className="h-5 w-5 text-emerald-400" />
          Anti-Hallucination & AI Safety Implementation
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-slate-300">
          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
            <div className="font-bold text-white uppercase tracking-wider text-[11px]">
              1. Strict Tool Whitelist vs Arbitrary SQL
            </div>
            <p className="leading-relaxed text-slate-400">
              The AI is never allowed to execute arbitrary SQL or raw database mutations. All interactions flow through typed service methods (<code>get_revenue_summary</code>, <code>get_iot_water_status</code>, <code>get_cross_department_intelligence</code>).
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
            <div className="font-bold text-white uppercase tracking-wider text-[11px]">
              2. Human Officer Sign-Off for Statutory Decisions
            </div>
            <p className="leading-relaxed text-slate-400">
              Council land allocations, building approvals, and contractor disbursements cannot be authorized autonomously. The AI presents structured proposals with explicit confirmation dialogs.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
