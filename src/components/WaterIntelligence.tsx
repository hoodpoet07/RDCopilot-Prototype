import React, { useState } from 'react';
import {
  Droplets,
  Activity,
  AlertOctagon,
  AlertTriangle,
  RefreshCw,
  Gauge,
  Sliders,
  CheckCircle2,
  Zap,
  ArrowRight,
  ShieldCheck,
  Radio,
  Send,
} from 'lucide-react';
import { IoTSensor, IoTAlert, WaterPipelineSegment } from '../types';

interface WaterIntelligenceProps {
  sensors: IoTSensor[];
  alerts: IoTAlert[];
  segments: WaterPipelineSegment[];
  onSimulate: (scenario: 'PIPE_BURST' | 'SEWER_OVERFLOW' | 'WATER_QUALITY_ALERT' | 'LOW_PRESSURE' | 'PUMP_FAILURE' | 'RESET') => void;
  isSimulating: boolean;
}

export const WaterIntelligence: React.FC<WaterIntelligenceProps> = ({
  sensors,
  alerts,
  segments,
  onSimulate,
  isSimulating,
}) => {
  const [selectedSensor, setSelectedSensor] = useState<IoTSensor | null>(null);
  const [dispatchedAlerts, setDispatchedAlerts] = useState<string[]>([]);

  const waterSensors = sensors.filter((s) => s.type === 'FLOW' || s.type === 'PRESSURE' || s.type === 'PUMP');
  const sewerSensors = sensors.filter((s) => s.type === 'SEWER_LEVEL');
  const qualitySensors = sensors.filter((s) => s.type === 'WATER_QUALITY');

  // Key segment W-03 to W-04
  const w3 = sensors.find((s) => s.id === 'W-03');
  const w4 = sensors.find((s) => s.id === 'W-04');
  const keySegment = segments.find((p) => p.id === 'W-03_W-04');
  const hasBurst = keySegment?.status === 'LEAK_DETECTED' || (w4 && w4.status === 'CRITICAL');

  const handleDispatchPlumber = (alertId: string) => {
    setDispatchedAlerts((prev) => [...prev, alertId]);
  };

  return (
    <div className="space-y-6">
      {/* Header with Live Simulation Controls */}
      <div className="rounded-2xl bg-gradient-to-r from-slate-900 via-slate-900 to-cyan-950/40 p-6 border border-slate-800 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-cyan-400">
            <Radio className="h-4 w-4 animate-pulse" />
            IoT Telemetry & Hydraulic Intelligence
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mt-1">
            Water, Sewer & Quality Network
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-2xl">
            Real-time differential flow telemetry, sewer surcharge early-warning sensors, and water quality spectrometry across 10 rural council wards.
          </p>
        </div>

        {/* Simulator Button Group */}
        <div className="flex flex-wrap items-center gap-2 bg-slate-950/80 p-2 rounded-xl border border-slate-800">
          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider px-2">
            Simulate Incident:
          </span>
          <button
            onClick={() => onSimulate('PIPE_BURST')}
            disabled={isSimulating}
            className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-red-500/20 hover:bg-red-500/30 text-red-300 border border-red-500/40 transition cursor-pointer"
          >
            🚨 Pipe Burst (Ward 4)
          </button>
          <button
            onClick={() => onSimulate('SEWER_OVERFLOW')}
            disabled={isSimulating}
            className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/40 transition cursor-pointer"
          >
            ⚠️ Sewer Surcharge (Ward 6)
          </button>
          <button
            onClick={() => onSimulate('WATER_QUALITY_ALERT')}
            disabled={isSimulating}
            className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 border border-cyan-500/40 transition cursor-pointer"
          >
            🧪 Turbidity Spike (Ward 4)
          </button>
          <button
            onClick={() => onSimulate('RESET')}
            disabled={isSimulating}
            className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-200 transition flex items-center gap-1 cursor-pointer"
          >
            <RefreshCw className={`h-3 w-3 ${isSimulating ? 'animate-spin' : ''}`} />
            Reset Baseline
          </button>
        </div>
      </div>

      {/* Hydraulic Pipeline Visualizer */}
      <div className="rounded-2xl bg-slate-900/90 border border-slate-800 p-6 shadow-md">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 mb-4 pb-3 border-b border-slate-800">
          <div>
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              <Activity className="h-4 w-4 text-cyan-400" />
              Dzivare Ward 4 Reticulation Schematic (Live Hydraulic Differential)
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              Differential algorithm: <code className="text-cyan-300 font-mono">Net Loss = Upstream (W-03) - Downstream (W-04)</code>
            </p>
          </div>
          {hasBurst ? (
            <span className="px-3 py-1 rounded-full bg-red-500/20 text-red-300 border border-red-500/40 text-xs font-bold animate-pulse flex items-center gap-1.5">
              <AlertOctagon className="h-3.5 w-3.5" />
              HYDRAULIC LOSS DETECTED: {((w3?.readings.flowRateLpm || 82) - (w4?.readings.flowRateLpm || 20)).toFixed(1)} L/min
            </span>
          ) : (
            <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-xs font-semibold flex items-center gap-1.5">
              <CheckCircle2 className="h-3.5 w-3.5" />
              Hydraulic Equilibrium Nominal
            </span>
          )}
        </div>

        {/* Pipeline Nodes Flow */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 pt-2">
          {/* Node 1: Reservoir */}
          <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span>Source Reservoir</span>
                <span className="text-cyan-400 font-semibold">Ward 1</span>
              </div>
              <div className="text-sm font-bold text-white mt-2">Mazowe Main Reservoir</div>
              <p className="text-xs text-slate-400 mt-1">Capacity: 4.5M Litres (Level: 88%)</p>
            </div>
            <div className="mt-4 pt-2 border-t border-slate-800 text-[11px] text-emerald-400 font-semibold">
              Operating Normally
            </div>
          </div>

          {/* Node 2: Upstream Sensor W-03 */}
          <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span>Upstream Node (W-03)</span>
                <span className="text-cyan-400 font-semibold">Ward 4 Entry</span>
              </div>
              <div className="text-sm font-bold text-white mt-2">Dzivare Basin Inflow</div>
              <div className="mt-3 space-y-1 text-xs">
                <div className="flex justify-between text-slate-300">
                  <span>Flow Rate:</span>
                  <span className="font-mono font-bold text-emerald-400">{w3?.readings.flowRateLpm || 82} L/min</span>
                </div>
                <div className="flex justify-between text-slate-300">
                  <span>Terminal Pressure:</span>
                  <span className="font-mono font-bold text-white">{w3?.readings.pressureBar || 4.1} bar</span>
                </div>
              </div>
            </div>
            <div className="mt-4 pt-2 border-t border-slate-800 text-[11px] text-slate-400">
              Sensor Node: SonarFlow-Pro
            </div>
          </div>

          {/* Node 3: Segment / Differential Zone */}
          <div
            className={`p-4 rounded-xl border flex flex-col justify-between transition-all ${
              hasBurst
                ? 'bg-red-950/30 border-red-500/60 shadow-lg shadow-red-950/50'
                : 'bg-slate-950/80 border-slate-800'
            }`}
          >
            <div>
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span>Trunk Pipe Segment</span>
                <span className={hasBurst ? 'text-red-400 font-bold' : 'text-slate-400'}>1.8 km</span>
              </div>
              <div className="text-sm font-bold text-white mt-2">W-03 → W-04 Trunk Line</div>
              <div className="mt-3 space-y-1 text-xs">
                <div className="flex justify-between text-slate-300">
                  <span>Differential Loss:</span>
                  <span className={`font-mono font-bold ${hasBurst ? 'text-red-400' : 'text-emerald-400'}`}>
                    {hasBurst ? `${((w3?.readings.flowRateLpm || 82) - (w4?.readings.flowRateLpm || 20)).toFixed(1)} L/min` : '3.0 L/min'}
                  </span>
                </div>
                <div className="flex justify-between text-slate-300">
                  <span>Pipe Status:</span>
                  <span className={`font-semibold ${hasBurst ? 'text-red-400 animate-pulse' : 'text-emerald-400'}`}>
                    {hasBurst ? 'PIPE BURST / LEAK' : 'IN INTEGRITY'}
                  </span>
                </div>
              </div>
            </div>
            {hasBurst && (
              <button
                onClick={() => onSimulate('RESET')}
                className="mt-4 w-full py-1.5 rounded-lg bg-red-600 hover:bg-red-500 text-white text-[11px] font-bold shadow transition cursor-pointer"
              >
                Isolate Zone Valve V-402
              </button>
            )}
          </div>

          {/* Node 4: Downstream Sensor W-04 */}
          <div
            className={`p-4 rounded-xl border flex flex-col justify-between transition-all ${
              hasBurst
                ? 'bg-red-950/20 border-red-500/50'
                : 'bg-slate-950/80 border-slate-800'
            }`}
          >
            <div>
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span>Downstream Node (W-04)</span>
                <span className="text-cyan-400 font-semibold">Clinic Offtake</span>
              </div>
              <div className="text-sm font-bold text-white mt-2">Dzivare Rural Health Clinic</div>
              <div className="mt-3 space-y-1 text-xs">
                <div className="flex justify-between text-slate-300">
                  <span>Flow Rate:</span>
                  <span className={`font-mono font-bold ${hasBurst ? 'text-red-400' : 'text-emerald-400'}`}>
                    {w4?.readings.flowRateLpm || 79} L/min
                  </span>
                </div>
                <div className="flex justify-between text-slate-300">
                  <span>Pressure:</span>
                  <span className={`font-mono font-bold ${hasBurst ? 'text-red-400' : 'text-white'}`}>
                    {w4?.readings.pressureBar || 3.9} bar
                  </span>
                </div>
              </div>
            </div>
            <div className="mt-4 pt-2 border-t border-slate-800 text-[11px] text-slate-400">
              Impact: 4,280 Households
            </div>
          </div>
        </div>
      </div>

      {/* Grid: Active Anomalies vs Quality & Sewer Subsystems */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Active Alarms Stream (2 Cols) */}
        <div className="lg:col-span-2 space-y-4">
          <div className="rounded-2xl bg-slate-900/90 border border-slate-800 p-5 shadow-md">
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <AlertOctagon className="h-5 w-5 text-red-400" />
                <h2 className="text-base font-bold text-white">Active Infrastructure Anomalies</h2>
              </div>
              <span className="text-xs font-semibold text-slate-400">
                {alerts.filter((a) => a.status === 'ACTIVE').length} Triggered
              </span>
            </div>

            <div className="space-y-3">
              {alerts
                .filter((a) => a.status === 'ACTIVE')
                .map((alt) => {
                  const isDispatched = dispatchedAlerts.includes(alt.id);
                  const isBurst = alt.type === 'PIPE_BURST';

                  return (
                    <div
                      key={alt.id}
                      className={`p-4 rounded-xl border transition ${
                        alt.severity === 'CRITICAL'
                          ? 'bg-red-950/20 border-red-500/40'
                          : 'bg-amber-950/20 border-amber-500/40'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-900 text-slate-300 font-bold border border-slate-800">
                              {alt.sensorId}
                            </span>
                            <span className="text-xs font-bold text-white">{alt.title}</span>
                          </div>
                          <p className="text-xs text-slate-300 mt-1.5 leading-relaxed">
                            {alt.description}
                          </p>
                          <div className="mt-2 text-[11px] text-cyan-300 bg-slate-950/80 p-2 rounded border border-slate-800">
                            <strong>Recommended Action:</strong> {alt.suggestedAction}
                          </div>
                        </div>

                        <button
                          onClick={() => handleDispatchPlumber(alt.id)}
                          disabled={isDispatched}
                          className={`px-3 py-1.5 rounded-lg text-xs font-bold transition shrink-0 cursor-pointer ${
                            isDispatched
                              ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                              : 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-md shadow-emerald-500/20'
                          }`}
                        >
                          {isDispatched ? 'Dispatched' : 'Dispatch Team'}
                        </button>
                      </div>
                    </div>
                  );
                })}
            </div>
          </div>

          {/* Sewer Network Telemetry Card */}
          <div className="rounded-2xl bg-slate-900/90 border border-slate-800 p-5 shadow-md">
            <h2 className="text-base font-bold text-white flex items-center gap-2 mb-3">
              <Activity className="h-4 w-4 text-amber-400" />
              Sewerage Trunk Surcharge Monitoring
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {sewerSensors.map((s) => {
                const isCrit = (s.readings.sewerLevelPercent || 0) >= 80;
                return (
                  <div
                    key={s.id}
                    className={`p-3 rounded-xl border ${
                      isCrit ? 'bg-amber-950/20 border-amber-500/40' : 'bg-slate-950/70 border-slate-800'
                    }`}
                  >
                    <div className="flex justify-between text-xs text-slate-400">
                      <span className="font-mono font-bold text-white">{s.id}</span>
                      <span>Ward {s.ward}</span>
                    </div>
                    <div className="text-xs font-semibold text-slate-200 mt-1">{s.name}</div>
                    <div className="mt-2 text-xl font-bold font-mono text-white">
                      {s.readings.sewerLevelPercent}%
                    </div>
                    <div className="text-[10px] text-slate-400 mt-1">
                      Status: <span className={isCrit ? 'text-amber-400 font-bold' : 'text-emerald-400'}>{s.status}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right 1 Col: Water Quality Spectrometry Node WQ-04 */}
        <div className="space-y-4">
          <div className="rounded-2xl bg-slate-900/90 border border-slate-800 p-5 shadow-md">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <Droplets className="h-5 w-5 text-cyan-400" />
                <div>
                  <h3 className="text-sm font-bold text-white">Water Quality Node (WQ-04)</h3>
                  <p className="text-[11px] text-slate-400">Ward 4 Dzivare Community Kiosk</p>
                </div>
              </div>
              <span className="px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-400 text-[10px] font-mono border border-cyan-500/20">
                SpectroNode
              </span>
            </div>

            {/* Quality Parameters */}
            {qualitySensors.map((wq) => (
              <div key={wq.id} className="mt-4 space-y-3">
                {/* Turbidity */}
                <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800">
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-400">Turbidity (NTU)</span>
                    <span className="text-slate-400 text-[10px]">Std: &lt; 5.0 NTU</span>
                  </div>
                  <div className="mt-1 flex items-baseline justify-between">
                    <span
                      className={`text-xl font-bold font-mono ${
                        (wq.readings.turbidityNtu || 0) > 5 ? 'text-red-400 animate-pulse' : 'text-emerald-400'
                      }`}
                    >
                      {wq.readings.turbidityNtu} NTU
                    </span>
                    <span className="text-xs text-slate-400 font-medium">
                      {(wq.readings.turbidityNtu || 0) > 5 ? 'Elevated' : 'Clear'}
                    </span>
                  </div>
                </div>

                {/* pH */}
                <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800">
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-400">pH Level</span>
                    <span className="text-slate-400 text-[10px]">Std: 6.5 - 8.5</span>
                  </div>
                  <div className="mt-1 flex items-baseline justify-between">
                    <span
                      className={`text-xl font-bold font-mono ${
                        (wq.readings.ph || 7.0) < 6.5 || (wq.readings.ph || 7.0) > 8.5
                          ? 'text-amber-400'
                          : 'text-emerald-400'
                      }`}
                    >
                      {wq.readings.ph}
                    </span>
                    <span className="text-xs text-slate-400 font-medium">
                      {(wq.readings.ph || 7.0) < 6.5 ? 'Acidic Tendency' : 'Neutral Safe'}
                    </span>
                  </div>
                </div>

                {/* Chlorine */}
                <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800">
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-400">Free Residual Chlorine</span>
                    <span className="text-slate-400 text-[10px]">Std: 0.2 - 2.0 mg/L</span>
                  </div>
                  <div className="mt-1 flex items-baseline justify-between">
                    <span
                      className={`text-xl font-bold font-mono ${
                        (wq.readings.chlorineMgL || 0.5) < 0.2 ? 'text-amber-400' : 'text-emerald-400'
                      }`}
                    >
                      {wq.readings.chlorineMgL} mg/L
                    </span>
                    <span className="text-xs text-slate-400 font-medium">
                      {(wq.readings.chlorineMgL || 0.5) < 0.2 ? 'Low Disinfection' : 'Disinfected'}
                    </span>
                  </div>
                </div>

                {/* Safe Note */}
                <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-[11px] text-slate-400 leading-relaxed">
                  <strong className="text-cyan-300">Council Quality Protocol:</strong> Telemetry provides early warning. Statutory chemical and bacteriological validation is conducted via certified public health grab assay.
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
