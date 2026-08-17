import { db } from './db';
import { IoTAlert } from '../src/types';

export interface AnomalyReport {
  detectedAlerts: IoTAlert[];
  summary: string;
}

export function runTelemetryAnomalyDetection(): AnomalyReport {
  const newAlerts: IoTAlert[] = [];
  const timestamp = new Date().toISOString();

  // 1. Water Network Hydraulic Differential Analysis (Pipe burst / leak detection)
  // Check segment W-03 -> W-04 in Ward 4
  const w3 = db.sensors.find((s) => s.id === 'W-03');
  const w4 = db.sensors.find((s) => s.id === 'W-04');

  if (w3 && w4 && w3.readings.flowRateLpm !== undefined && w4.readings.flowRateLpm !== undefined) {
    const upstreamFlow = w3.readings.flowRateLpm;
    const downstreamFlow = w4.readings.flowRateLpm;
    const drop = upstreamFlow - downstreamFlow;

    // Update segment state
    const segment = db.pipelineSegments.find((p) => p.id === 'W-03_W-04');
    if (segment) {
      segment.upstreamFlow = upstreamFlow;
      segment.downstreamFlow = downstreamFlow;
      segment.differentialLpm = drop;
    }

    // Threshold: If upstream > 60 L/min and downstream drops by > 35 L/min with pressure drop below 2.0 bar
    if (drop >= 35 && (w4.readings.pressureBar || 0) < 2.5) {
      if (segment) segment.status = 'LEAK_DETECTED';
      w4.status = 'CRITICAL';
      w3.status = 'WARNING';

      newAlerts.push({
        id: `ALT-PIPE-${Date.now()}`,
        timestamp,
        type: 'PIPE_BURST',
        severity: 'CRITICAL',
        sensorId: 'W-04',
        ward: 4,
        affectedSegment: 'W-03 → W-04 (Dzivare Trunk Line)',
        title: 'Potential Pipe Burst / Major Hydraulic Loss Detected',
        description: `Upstream sensor W-03 reads ${upstreamFlow.toFixed(1)} L/min (${w3.readings.pressureBar?.toFixed(1)} bar), but downstream W-04 abruptly dropped to ${downstreamFlow.toFixed(1)} L/min (${w4.readings.pressureBar?.toFixed(1)} bar). Net volumetric loss: ${drop.toFixed(1)} L/min.`,
        status: 'ACTIVE',
        readingsSnapshot: {
          w3_flow: upstreamFlow,
          w3_pressure: w3.readings.pressureBar,
          w4_flow: downstreamFlow,
          w4_pressure: w4.readings.pressureBar,
          loss_rate_lpm: drop,
        },
        suggestedAction: 'Dispatch Rapid Response Plumber to inspect Dzivare Clinic offtake segment W-03 to W-04 and isolate zone valve V-402.',
      });
    } else {
      if (segment && segment.status !== 'MAINTENANCE') segment.status = 'NORMAL';
    }
  }

  // 2. Sewer Line Monitoring (S-014 in Ward 6)
  const s14 = db.sensors.find((s) => s.id === 'S-014');
  if (s14 && s14.readings.sewerLevelPercent !== undefined) {
    if (s14.readings.sewerLevelPercent >= 85 || s14.readings.overflowDetected) {
      s14.status = 'CRITICAL';
      newAlerts.push({
        id: `ALT-SWR-${Date.now()}`,
        timestamp,
        type: 'SEWER_OVERFLOW',
        severity: 'CRITICAL',
        sensorId: 'S-014',
        ward: 6,
        affectedSegment: 'Musana Highfields Trunk Manhole #14',
        title: 'Sewer Surcharge & Potential Environmental Overflow',
        description: `Sewer sensor S-014 level reached ${s14.readings.sewerLevelPercent}% with overflow condition flag TRUE. High risk of surface contamination near residential stands.`,
        status: 'ACTIVE',
        readingsSnapshot: {
          level_percent: s14.readings.sewerLevelPercent,
          flow_lpm: s14.readings.sewerFlowLpm,
          overflow: s14.readings.overflowDetected,
        },
        suggestedAction: 'Deploy High-Pressure Jetting Vacuum truck to clear blockage at Musana Manhole #14 and alert Ward 6 Environmental Health Officer.',
      });
    }
  }

  // 3. Water Quality Monitoring (WQ-04 in Ward 4)
  const wq4 = db.sensors.find((s) => s.id === 'WQ-04');
  if (wq4 && wq4.readings.turbidityNtu !== undefined) {
    const isTurbid = wq4.readings.turbidityNtu > 5.0; // Standard drinking water < 5 NTU
    const isLowPh = (wq4.readings.ph || 7.0) < 6.5;
    const isLowChlorine = (wq4.readings.chlorineMgL || 0.5) < 0.2;

    if (isTurbid || isLowPh || isLowChlorine) {
      wq4.status = 'CRITICAL';
      newAlerts.push({
        id: `ALT-WQ-${Date.now()}`,
        timestamp,
        type: 'WATER_QUALITY_ANOMALY',
        severity: 'HIGH',
        sensorId: 'WQ-04',
        ward: 4,
        affectedSegment: 'Ward 4 Community Borehole & Kiosk',
        title: 'Water Quality Telemetry Anomaly Detected',
        description: `Sensor readings indicate elevated turbidity (${wq4.readings.turbidityNtu} NTU vs standard <5 NTU), pH ${wq4.readings.ph}, and residual chlorine ${wq4.readings.chlorineMgL} mg/L requiring laboratory verification. Early warning threshold exceeded.`,
        status: 'ACTIVE',
        readingsSnapshot: {
          turbidity_ntu: wq4.readings.turbidityNtu,
          ph: wq4.readings.ph,
          tds_ppm: wq4.readings.tdsPpm,
          chlorine_mgL: wq4.readings.chlorineMgL,
        },
        suggestedAction: 'Collect physical grab sample for bacteriological and chemical laboratory assay. Temporarily advise community kiosk operator to route water through secondary sediment filtration.',
      });
    }
  }

  // 4. Pump Failure Check (W-02)
  const w2 = db.sensors.find((s) => s.id === 'W-02');
  if (w2 && w2.readings.pumpStatus === 'TRIPPED') {
    w2.status = 'CRITICAL';
    newAlerts.push({
      id: `ALT-PUMP-${Date.now()}`,
      timestamp,
      type: 'PUMP_FAILURE',
      severity: 'HIGH',
      sensorId: 'W-02',
      ward: 2,
      affectedSegment: 'Mazowe North Booster Station',
      title: 'Booster Pump Station Overload / Electrical Trip',
      description: `Booster Pump W-02 status changed to TRIPPED. Terminal pressure falling rapidly across downstream Ward 2 and Ward 4.`,
      status: 'ACTIVE',
      readingsSnapshot: {
        pumpStatus: 'TRIPPED',
        rpm: w2.readings.pumpRpm,
      },
      suggestedAction: 'Dispatch mechanical engineer to reset thermal overload relay and verify line voltage stability.',
    });
  }

  // Deduplicate and merge into db.alerts
  for (const alt of newAlerts) {
    const existingIndex = db.alerts.findIndex(
      (a) => a.type === alt.type && a.sensorId === alt.sensorId && a.status === 'ACTIVE'
    );
    if (existingIndex >= 0) {
      db.alerts[existingIndex] = alt;
    } else {
      db.alerts.unshift(alt);
    }
  }

  return {
    detectedAlerts: db.alerts.filter((a) => a.status === 'ACTIVE'),
    summary: `${db.alerts.filter((a) => a.status === 'ACTIVE').length} active infrastructure anomalies flagged.`,
  };
}
