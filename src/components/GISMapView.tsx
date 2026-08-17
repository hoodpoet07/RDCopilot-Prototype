import React, { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import {
  MapPin,
  Layers,
  Droplets,
  AlertTriangle,
  Radio,
  Building,
  Eye,
  Info,
  Maximize2,
  CheckCircle2,
  Activity,
  Zap,
  RefreshCw,
  Flame,
} from 'lucide-react';
import { IoTSensor, WardInfo, ServiceRequest, CapitalProject, WaterPipelineSegment } from '../types';

interface GISMapViewProps {
  sensors: IoTSensor[];
  wards: WardInfo[];
  requests: ServiceRequest[];
  projects: CapitalProject[];
  segments: WaterPipelineSegment[];
  onSelectSensor?: (sensor: IoTSensor) => void;
  onSimulate?: (scenario: 'PIPE_BURST' | 'SEWER_OVERFLOW' | 'WATER_QUALITY_ALERT' | 'LOW_PRESSURE' | 'PUMP_FAILURE' | 'RESET') => void;
  isSimulating?: boolean;
}

// Robust helper to extract coordinates from various property naming conventions
const getWardCoords = (w: any): [number, number] | null => {
  const lat = w?.lat ?? w?.centerLat ?? w?.latitude;
  const lng = w?.lng ?? w?.centerLng ?? w?.longitude;
  if (typeof lat === 'number' && !isNaN(lat) && typeof lng === 'number' && !isNaN(lng)) {
    return [lat, lng];
  }
  return null;
};

const getSensorCoords = (s: any): [number, number] | null => {
  const lat = s?.lat ?? s?.location?.lat ?? s?.latitude;
  const lng = s?.lng ?? s?.location?.lng ?? s?.longitude;
  if (typeof lat === 'number' && !isNaN(lat) && typeof lng === 'number' && !isNaN(lng)) {
    return [lat, lng];
  }
  return null;
};

const getProjectCoords = (p: any, wards: WardInfo[]): [number, number] | null => {
  const lat = p?.lat ?? p?.latitude;
  const lng = p?.lng ?? p?.longitude;
  if (typeof lat === 'number' && !isNaN(lat) && typeof lng === 'number' && !isNaN(lng)) {
    return [lat, lng];
  }
  // Fallback to ward centroid
  const wardObj = wards.find((w) => (w.id === p.ward || (w as any).ward === p.ward));
  if (wardObj) {
    const wCoords = getWardCoords(wardObj);
    if (wCoords) return [wCoords[0] + 0.003, wCoords[1] + 0.003];
  }
  return null;
};

// Helper to create high-tech custom SVG map icons for different sensor types
const createSensorIcon = (sensor: IoTSensor) => {
  const isCritical = sensor.status === 'CRITICAL';
  const isWarning = sensor.status === 'WARNING';
  
  let baseColor = '#06b6d4'; // default cyan (water flow/pressure)
  let iconSvg = '';

  if (sensor.type === 'SEWER_LEVEL' || sensor.type === 'SEWER_FLOW') {
    baseColor = isCritical ? '#ef4444' : isWarning ? '#f59e0b' : '#a855f7'; // Purple / Surcharge
    iconSvg = `
      <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
        <circle cx="12" cy="12" r="10"/>
        <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/>
        <path d="M2 12h20"/>
      </svg>
    `;
  } else if (sensor.type === 'WATER_QUALITY') {
    baseColor = isCritical ? '#ef4444' : isWarning ? '#f59e0b' : '#10b981'; // Emerald / Quality
    iconSvg = `
      <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
        <path d="M22 12h-4l-3 9L9 3l-3 9H2"/>
      </svg>
    `;
  } else {
    // Water Flow / Pressure / Level
    baseColor = isCritical ? '#ef4444' : isWarning ? '#f59e0b' : '#06b6d4';
    iconSvg = `
      <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
        <path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z"/>
      </svg>
    `;
  }

  const html = `
    <div style="position: relative; display: flex; flex-direction: column; align-items: center; cursor: pointer;">
      ${isCritical ? `<div style="position: absolute; top: 0; width: 34px; height: 34px; border-radius: 50%; background: ${baseColor}; opacity: 0.4; animation: ping 1.5s cubic-bezier(0, 0, 0.2, 1) infinite;"></div>` : ''}
      <div style="
        width: 30px; 
        height: 30px; 
        border-radius: 50%; 
        background: #090d16; 
        border: 2px solid ${baseColor}; 
        color: ${baseColor}; 
        display: flex; 
        align-items: center; 
        justify-content: center; 
        box-shadow: 0 4px 10px rgba(0,0,0,0.6), 0 0 12px ${baseColor}55;
        transition: transform 0.2s ease;
      ">
        ${iconSvg}
      </div>
      <div style="
        margin-top: -3px; 
        background: ${baseColor}; 
        color: #ffffff; 
        font-family: monospace; 
        font-size: 8px; 
        font-weight: 800; 
        padding: 1px 4px; 
        border-radius: 4px; 
        letter-spacing: 0.5px;
        box-shadow: 0 2px 4px rgba(0,0,0,0.5);
      ">
        ${sensor.id}
      </div>
    </div>
  `;

  return L.divIcon({
    className: 'custom-iot-marker',
    html,
    iconSize: [34, 44],
    iconAnchor: [17, 22],
  });
};

export const GISMapView: React.FC<GISMapViewProps> = ({
  sensors = [],
  wards = [],
  requests = [],
  projects = [],
  segments = [],
  onSelectSensor,
  onSimulate,
  isSimulating = false,
}) => {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<any>(null);
  const layersRef = useRef<{ [key: string]: any }>({});

  const [activeLayers, setActiveLayers] = useState({
    wards: true,
    waterSensors: true,
    sewerSensors: true,
    qualitySensors: true,
    pipelines: true,
    projects: true,
    citizenTickets: true,
    densityHeatmap: true,
  });

  const [selectedEntity, setSelectedEntity] = useState<{
    type: 'SENSOR' | 'WARD' | 'PROJECT' | 'TICKET' | 'SEGMENT' | 'CLUSTER';
    data: any;
  } | null>(null);

  // Initialize Leaflet Map
  useEffect(() => {
    if (!mapContainerRef.current || mapInstanceRef.current) return;

    // Center on Mazowe / Glendale / Concession basin, Zimbabwe
    const map = L.map(mapContainerRef.current, {
      center: [-17.42, 31.12],
      zoom: 11,
      zoomControl: true,
    });

    // High-contrast clean basemap
    L.tileLayer(
      'https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png',
      {
        attribution: '&copy; <a href="https://carto.com/">CARTO</a> &copy; OpenStreetMap',
        maxZoom: 19,
      }
    ).addTo(map);

    mapInstanceRef.current = map;

    // Trigger map invalidation on next tick to adapt to container layout
    const timer = setTimeout(() => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.invalidateSize();
      }
    }, 200);

    return () => {
      clearTimeout(timer);
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, []);

  // Update Layers dynamically
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map) return;

    // Clear previous layer groups safely
    Object.values(layersRef.current).forEach((layer) => {
      if (layer && map.hasLayer(layer)) {
        map.removeLayer(layer);
      }
    });
    layersRef.current = {};

    // 1. Citizen Density Heatmap & Cluster Rings
    if (activeLayers.densityHeatmap) {
      const heatGroup = L.layerGroup();
      
      wards.forEach((w) => {
        const wardNum = (w as any).ward ?? w.id;
        const coords = getWardCoords(w);
        if (!coords) return;

        const wardTickets = requests.filter((r) => r.ward === wardNum);
        const ticketCount = wardTickets.length;
        if (ticketCount === 0) return;

        const heatColor = ticketCount >= 5 ? '#ef4444' : ticketCount >= 3 ? '#f59e0b' : '#06b6d4';
        const heatRadius = Math.min(3200, 1400 + ticketCount * 300);
        const heatOpacity = Math.min(0.35, 0.12 + ticketCount * 0.04);

        // Outer halo circle
        const outerHalo = L.circle(coords, {
          color: heatColor,
          fillColor: heatColor,
          fillOpacity: heatOpacity * 0.5,
          radius: heatRadius * 1.3,
          weight: 0,
        });
        heatGroup.addLayer(outerHalo);

        // Core density circle
        const innerCircle = L.circle(coords, {
          color: heatColor,
          fillColor: heatColor,
          fillOpacity: heatOpacity,
          radius: heatRadius,
          weight: 1.5,
          dashArray: '3, 6',
        });

        innerCircle.on('click', () => {
          setSelectedEntity({
            type: 'CLUSTER',
            data: {
              ward: wardNum,
              wardName: w.name,
              totalReports: ticketCount,
              tickets: wardTickets,
              lat: coords[0],
              lng: coords[1],
            },
          });
        });
        heatGroup.addLayer(innerCircle);

        // Cluster Count Badge
        const clusterBadge = L.marker([coords[0] + 0.008, coords[1] - 0.008], {
          icon: L.divIcon({
            className: 'cluster-count-badge',
            html: `
              <div style="
                background: ${heatColor}; 
                color: #ffffff; 
                font-weight: 800; 
                font-size: 10px; 
                width: 24px; 
                height: 24px; 
                border-radius: 50%; 
                display: flex; 
                align-items: center; 
                justify-content: center; 
                border: 2px solid #0f172a; 
                box-shadow: 0 2px 6px rgba(0,0,0,0.5);
              ">
                ${ticketCount}
              </div>
            `,
            iconSize: [24, 24],
            iconAnchor: [12, 12],
          }),
        });

        clusterBadge.on('click', () => {
          setSelectedEntity({
            type: 'CLUSTER',
            data: {
              ward: wardNum,
              wardName: w.name,
              totalReports: ticketCount,
              tickets: wardTickets,
              lat: coords[0],
              lng: coords[1],
            },
          });
        });
        heatGroup.addLayer(clusterBadge);
      });

      heatGroup.addTo(map);
      layersRef.current.densityHeatmap = heatGroup;
    }

    // 2. Wards Layer
    if (activeLayers.wards) {
      const wardGroup = L.layerGroup();
      wards.forEach((w) => {
        const coords = getWardCoords(w);
        if (!coords) return;

        const circle = L.circle(coords, {
          color: '#10b981',
          fillColor: '#10b981',
          fillOpacity: 0.05,
          radius: 2600,
          weight: 1.2,
          dashArray: '4, 6',
        });
        circle.on('click', () => {
          setSelectedEntity({ type: 'WARD', data: w });
        });
        wardGroup.addLayer(circle);

        // Ward center label marker
        const wardLabel = L.marker(coords, {
          icon: L.divIcon({
            className: 'ward-custom-badge',
            html: `<div style="background: rgba(15,23,42,0.9); color: #34d399; font-weight: 700; font-size: 11px; padding: 2px 8px; border-radius: 9999px; border: 1px solid rgba(52,211,153,0.4); box-shadow: 0 2px 6px rgba(0,0,0,0.4); white-space: nowrap;">${w.name}</div>`,
            iconSize: [80, 20],
            iconAnchor: [40, 10],
          }),
        });
        wardLabel.on('click', () => {
          setSelectedEntity({ type: 'WARD', data: w });
        });
        wardGroup.addLayer(wardLabel);
      });
      wardGroup.addTo(map);
      layersRef.current.wards = wardGroup;
    }

    // 3. Pipeline Segments
    if (activeLayers.pipelines) {
      const pipeGroup = L.layerGroup();
      segments.forEach((seg) => {
        // Resolve coordinates from connected sensors if not explicitly present
        let polyCoords: [number, number][] = (seg as any).coordinates;
        if (!polyCoords || polyCoords.length === 0) {
          const fromSensor = sensors.find((s) => s.id === seg.fromSensor);
          const toSensor = sensors.find((s) => s.id === seg.toSensor);
          if (fromSensor && toSensor) {
            const fCoords = getSensorCoords(fromSensor);
            const tCoords = getSensorCoords(toSensor);
            if (fCoords && tCoords) {
              polyCoords = [fCoords, tCoords];
            }
          }
        }

        if (!polyCoords || polyCoords.length < 2) return;

        const isLeak = seg.status === 'LEAK_DETECTED';
        const color = isLeak ? '#ef4444' : '#06b6d4';
        const polyline = L.polyline(polyCoords, {
          color,
          weight: isLeak ? 6 : 4,
          opacity: 0.85,
          dashArray: isLeak ? '8, 8' : undefined,
        });
        polyline.on('click', () => {
          setSelectedEntity({ type: 'SEGMENT', data: seg });
        });
        pipeGroup.addLayer(polyline);
      });
      pipeGroup.addTo(map);
      layersRef.current.pipelines = pipeGroup;
    }

    // 4. Custom IoT Sensors Layer (Water, Sewer, Quality)
    if (activeLayers.waterSensors || activeLayers.sewerSensors || activeLayers.qualitySensors) {
      const sensorGroup = L.layerGroup();
      sensors.forEach((s) => {
        const coords = getSensorCoords(s);
        if (!coords) return;

        const isSewer = s.type === 'SEWER_LEVEL' || s.type === 'SEWER_FLOW';
        const isQuality = s.type === 'WATER_QUALITY';
        const isWater = !isSewer && !isQuality;

        if (isSewer && !activeLayers.sewerSensors) return;
        if (isQuality && !activeLayers.qualitySensors) return;
        if (isWater && !activeLayers.waterSensors) return;

        const customMarker = L.marker(coords, {
          icon: createSensorIcon(s),
        });

        customMarker.on('click', () => {
          setSelectedEntity({ type: 'SENSOR', data: s });
          if (onSelectSensor) onSelectSensor(s);
        });

        sensorGroup.addLayer(customMarker);
      });
      sensorGroup.addTo(map);
      layersRef.current.sensors = sensorGroup;
    }

    // 5. Delayed Capital Projects
    if (activeLayers.projects) {
      const projGroup = L.layerGroup();
      projects.forEach((p) => {
        const coords = getProjectCoords(p, wards);
        if (!coords) return;

        const isDelayed = p.status.includes('Delay');
        const projMarker = L.marker(coords, {
          icon: L.divIcon({
            className: 'proj-badge',
            html: `<div style="background: ${isDelayed ? '#dc2626' : '#059669'}; color: white; font-weight: bold; font-size: 10px; padding: 3px 6px; border-radius: 6px; border: 1px solid white; box-shadow: 0 2px 6px rgba(0,0,0,0.5); white-space: nowrap;">🏗️ ${p.title.slice(0, 16)}</div>`,
            iconSize: [120, 24],
            iconAnchor: [60, 12],
          }),
        });
        projMarker.on('click', () => {
          setSelectedEntity({ type: 'PROJECT', data: p });
        });
        projGroup.addLayer(projMarker);
      });
      projGroup.addTo(map);
      layersRef.current.projects = projGroup;
    }

    // 6. Citizen Tickets Layer (Individual points)
    if (activeLayers.citizenTickets) {
      const ticketGroup = L.layerGroup();
      requests.forEach((t) => {
        const wardObj = wards.find((w) => (w.id === t.ward || (w as any).ward === t.ward));
        if (!wardObj) return;

        const wCoords = getWardCoords(wardObj);
        if (!wCoords) return;

        // Deterministic pseudo-offset using ticket ID hash
        const hashSeed = (t.id || 'REQ').split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
        const offsetLat = ((hashSeed % 100) / 100 - 0.5) * 0.018;
        const offsetLng = (((hashSeed * 7) % 100) / 100 - 0.5) * 0.018;

        const catColor = t.category === 'Water' ? '#06b6d4' : t.category === 'Roads' ? '#f59e0b' : t.category === 'Health' ? '#ec4899' : '#a855f7';

        const ticketMarker = L.circleMarker([wCoords[0] + offsetLat, wCoords[1] + offsetLng], {
          radius: 6,
          color: '#ffffff',
          weight: 1.5,
          fillColor: catColor,
          fillOpacity: 0.85,
        });

        ticketMarker.on('click', () => {
          setSelectedEntity({ type: 'TICKET', data: t });
        });

        ticketGroup.addLayer(ticketMarker);
      });
      ticketGroup.addTo(map);
      layersRef.current.tickets = ticketGroup;
    }
  }, [activeLayers, sensors, wards, requests, projects, segments]);

  const toggleLayer = (layerName: keyof typeof activeLayers) => {
    setActiveLayers((prev) => ({ ...prev, [layerName]: !prev[layerName] }));
  };

  return (
    <div className="space-y-4">
      {/* Map Control Bar */}
      <div className="rounded-2xl bg-slate-900/90 border border-slate-800 p-4 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-xl bg-teal-500/10 text-teal-400">
            <MapPin className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-white tracking-tight flex items-center gap-2">
              Spatial Intelligence & GIS Layer Control
              <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-mono">
                LIVE GPS
              </span>
            </h2>
            <p className="text-xs text-slate-400">
              Mazowe / Glendale / Concession basin • 10 Wards • Water IoT, Sewer Nodes & Request Heatmaps
            </p>
          </div>
        </div>

        {/* Toggle Pills */}
        <div className="flex flex-wrap items-center gap-1.5 bg-slate-950 p-1.5 rounded-xl border border-slate-800">
          <button
            onClick={() => toggleLayer('densityHeatmap')}
            className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition cursor-pointer flex items-center gap-1 ${
              activeLayers.densityHeatmap ? 'bg-orange-500/20 text-orange-300 border border-orange-500/30' : 'text-slate-500'
            }`}
          >
            <Flame className="h-3 w-3" />
            Density Heatmap
          </button>
          <button
            onClick={() => toggleLayer('wards')}
            className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition cursor-pointer ${
              activeLayers.wards ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30' : 'text-slate-500'
            }`}
          >
            Wards 1-10
          </button>
          <button
            onClick={() => toggleLayer('waterSensors')}
            className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition cursor-pointer ${
              activeLayers.waterSensors ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30' : 'text-slate-500'
            }`}
          >
            Water IoT
          </button>
          <button
            onClick={() => toggleLayer('sewerSensors')}
            className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition cursor-pointer ${
              activeLayers.sewerSensors ? 'bg-purple-500/20 text-purple-300 border border-purple-500/30' : 'text-slate-500'
            }`}
          >
            Sewer Nodes
          </button>
          <button
            onClick={() => toggleLayer('qualitySensors')}
            className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition cursor-pointer ${
              activeLayers.qualitySensors ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30' : 'text-slate-500'
            }`}
          >
            Quality Nodes
          </button>
          <button
            onClick={() => toggleLayer('pipelines')}
            className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition cursor-pointer ${
              activeLayers.pipelines ? 'bg-blue-500/20 text-blue-300 border border-blue-500/30' : 'text-slate-500'
            }`}
          >
            Pipelines
          </button>
          <button
            onClick={() => toggleLayer('projects')}
            className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition cursor-pointer ${
              activeLayers.projects ? 'bg-red-500/20 text-red-300 border border-red-500/30' : 'text-slate-500'
            }`}
          >
            Projects
          </button>
          <button
            onClick={() => toggleLayer('citizenTickets')}
            className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition cursor-pointer ${
              activeLayers.citizenTickets ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30' : 'text-slate-500'
            }`}
          >
            Citizen Signals
          </button>
        </div>
      </div>

      {/* GIS Live Simulation Strip */}
      {onSimulate && (
        <div className="rounded-xl bg-slate-900/60 border border-slate-800/80 px-4 py-2.5 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2 text-slate-300 font-medium">
            <Zap className="h-4 w-4 text-amber-400" />
            <span className="font-bold text-white">Trigger GIS Spatial Simulations:</span>
            <span className="text-slate-400 hidden sm:inline">Inject real-time anomalies to see live map updates</span>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => onSimulate('PIPE_BURST')}
              disabled={isSimulating}
              className="px-3 py-1 rounded-lg bg-red-500/20 hover:bg-red-500/30 text-red-300 border border-red-500/40 font-bold transition flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
            >
              <AlertTriangle className="h-3.5 w-3.5" />
              Simulate Burst Pipe (Ward 3/4)
            </button>
            <button
              onClick={() => onSimulate('SEWER_OVERFLOW')}
              disabled={isSimulating}
              className="px-3 py-1 rounded-lg bg-purple-500/20 hover:bg-purple-500/30 text-purple-300 border border-purple-500/40 font-bold transition flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
            >
              <Droplets className="h-3.5 w-3.5" />
              Simulate Sewer Overflow (Ward 7)
            </button>
            <button
              onClick={() => onSimulate('WATER_QUALITY_ALERT')}
              disabled={isSimulating}
              className="px-3 py-1 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-500/40 font-bold transition flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
            >
              <Activity className="h-3.5 w-3.5" />
              Simulate Turbidity Spike (Ward 4)
            </button>
            <button
              onClick={() => onSimulate('RESET')}
              disabled={isSimulating}
              className="px-3 py-1 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-500/40 font-bold transition flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              Reset GIS State
            </button>
          </div>
        </div>
      )}

      {/* Map + Inspector Drawer Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
        {/* Leaflet Map Frame (3 Cols) */}
        <div className="lg:col-span-3 rounded-2xl bg-slate-950 border border-slate-800 p-1 shadow-2xl relative">
          <div ref={mapContainerRef} className="w-full h-[560px] rounded-xl z-0" />

          {/* Map Legend Overlay */}
          <div className="absolute bottom-4 left-4 bg-slate-900/90 backdrop-blur-md border border-slate-800 rounded-xl p-3 text-[11px] text-slate-300 space-y-1.5 shadow-lg z-[400] max-w-xs">
            <div className="font-bold text-white flex items-center gap-1.5 mb-1">
              <Layers className="h-3.5 w-3.5 text-teal-400" />
              <span>GIS Layer Legend</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-cyan-400 border border-white" />
              <span>Water Flow/Pressure Node</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-purple-500 border border-white" />
              <span>Sewer Manhole Level / Surcharge</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 border border-white" />
              <span>Water Quality Spectrometer (NTU/pH)</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-red-500 animate-ping" />
              <span>Critical Pipe Burst / Emergency</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-orange-500/80" />
              <span>Citizen Request Density Cluster</span>
            </div>
          </div>
        </div>

        {/* Right 1 Col: Entity Inspector Drawer */}
        <div className="rounded-2xl bg-slate-900/90 border border-slate-800 p-5 shadow-xl flex flex-col justify-between h-[560px] overflow-y-auto">
          {selectedEntity ? (
            <div className="space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-400">
                  {selectedEntity.type} Inspector
                </span>
                <button
                  onClick={() => setSelectedEntity(null)}
                  className="text-xs text-slate-400 hover:text-white cursor-pointer"
                >
                  Clear
                </button>
              </div>

              {/* SENSOR INSPECTOR */}
              {selectedEntity.type === 'SENSOR' && (
                <div className="space-y-3 text-xs">
                  <div className="flex justify-between">
                    <span className="text-slate-400">Sensor ID:</span>
                    <span className="font-mono font-bold text-white">{selectedEntity.data.id}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Sensor Type:</span>
                    <span className="font-bold text-cyan-300">{selectedEntity.data.type}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Name:</span>
                    <span className="font-semibold text-slate-200">{selectedEntity.data.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Ward:</span>
                    <span className="text-cyan-400 font-semibold">Ward {selectedEntity.data.ward}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Status:</span>
                    <span
                      className={`font-bold ${
                        selectedEntity.data.status === 'CRITICAL'
                          ? 'text-red-400'
                          : selectedEntity.data.status === 'WARNING'
                          ? 'text-amber-400'
                          : 'text-emerald-400'
                      }`}
                    >
                      {selectedEntity.data.status}
                    </span>
                  </div>

                  {/* Telemetry Readings Box */}
                  <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-2 mt-2">
                    <div className="font-semibold text-slate-300 text-[11px] uppercase">Telemetry Snapshot</div>
                    {selectedEntity.data.readings?.flowRateLpm !== undefined && (
                      <div className="flex justify-between text-slate-300">
                        <span>Flow Rate:</span>
                        <span className="font-mono text-emerald-400 font-bold">{selectedEntity.data.readings.flowRateLpm} L/min</span>
                      </div>
                    )}
                    {selectedEntity.data.readings?.pressureBar !== undefined && (
                      <div className="flex justify-between text-slate-300">
                        <span>Pressure:</span>
                        <span className="font-mono text-white font-bold">{selectedEntity.data.readings.pressureBar} bar</span>
                      </div>
                    )}
                    {selectedEntity.data.readings?.turbidityNtu !== undefined && (
                      <div className="flex justify-between text-slate-300">
                        <span>Turbidity:</span>
                        <span className="font-mono text-cyan-400 font-bold">{selectedEntity.data.readings.turbidityNtu} NTU</span>
                      </div>
                    )}
                    {selectedEntity.data.readings?.ph !== undefined && (
                      <div className="flex justify-between text-slate-300">
                        <span>pH Level:</span>
                        <span className="font-mono text-emerald-400 font-bold">{selectedEntity.data.readings.ph}</span>
                      </div>
                    )}
                    {selectedEntity.data.readings?.sewerLevelPercent !== undefined && (
                      <div className="flex justify-between text-slate-300">
                        <span>Sewer Surcharge:</span>
                        <span className="font-mono text-purple-400 font-bold">{selectedEntity.data.readings.sewerLevelPercent}%</span>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* CLUSTER INSPECTOR */}
              {selectedEntity.type === 'CLUSTER' && (
                <div className="space-y-3 text-xs">
                  <div className="flex items-center gap-2">
                    <Flame className="h-4 w-4 text-orange-400" />
                    <h3 className="text-base font-bold text-white">Ward {selectedEntity.data.ward} Request Cluster</h3>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Total Active Reports:</span>
                    <span className="font-bold text-orange-400 font-mono text-sm">{selectedEntity.data.totalReports} Tickets</span>
                  </div>
                  <div className="mt-3 space-y-2 max-h-56 overflow-y-auto pr-1">
                    <div className="text-[11px] font-semibold text-slate-400 uppercase">Recent Signals:</div>
                    {selectedEntity.data.tickets.map((t: ServiceRequest) => (
                      <div key={t.id} className="p-2.5 rounded-lg bg-slate-950 border border-slate-800 space-y-1">
                        <div className="flex justify-between font-mono font-bold text-[11px]">
                          <span className="text-cyan-400">{t.id}</span>
                          <span className="text-amber-400">{t.category}</span>
                        </div>
                        <p className="text-[11px] text-slate-300">{t.description}</p>
                        <div className="flex justify-between text-[10px] text-slate-400">
                          <span>{t.citizenName}</span>
                          <span className="text-emerald-400">{t.status}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* WARD INSPECTOR */}
              {selectedEntity.type === 'WARD' && (
                <div className="space-y-3 text-xs">
                  <h3 className="text-base font-bold text-white">{selectedEntity.data.name}</h3>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Councilor:</span>
                    <span className="text-slate-200 font-semibold">{selectedEntity.data.councillor || selectedEntity.data.councilor}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Population:</span>
                    <span className="text-white font-mono">{selectedEntity.data.population?.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Households:</span>
                    <span className="text-white font-mono">{selectedEntity.data.households?.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Active Issues:</span>
                    <span className="text-amber-400 font-semibold">{selectedEntity.data.activeIssuesCount || 0} issues</span>
                  </div>
                </div>
              )}

              {/* PROJECT INSPECTOR */}
              {selectedEntity.type === 'PROJECT' && (
                <div className="space-y-3 text-xs">
                  <h3 className="text-sm font-bold text-white">{selectedEntity.data.title}</h3>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Contractor:</span>
                    <span className="text-slate-200">{selectedEntity.data.contractor}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Status:</span>
                    <span className="text-red-400 font-bold">{selectedEntity.data.status}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Delay:</span>
                    <span className="text-red-400 font-mono font-bold">{selectedEntity.data.delayDays} Days Overdue</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Budget vs Spent:</span>
                    <span className="text-white font-mono">${selectedEntity.data.spentUSD?.toLocaleString()} / ${selectedEntity.data.budgetUSD?.toLocaleString()}</span>
                  </div>
                </div>
              )}

              {/* TICKET INSPECTOR */}
              {selectedEntity.type === 'TICKET' && (
                <div className="space-y-3 text-xs">
                  <div className="flex justify-between font-mono font-bold text-cyan-400">
                    <span>{selectedEntity.data.id}</span>
                    <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-200">{selectedEntity.data.channel}</span>
                  </div>
                  <p className="text-slate-300 leading-relaxed bg-slate-950 p-2.5 rounded-lg border border-slate-800">
                    "{selectedEntity.data.description}"
                  </p>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Citizen:</span>
                    <span className="text-slate-200">{selectedEntity.data.citizenName}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Category:</span>
                    <span className="text-amber-400 font-semibold">{selectedEntity.data.category}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Status:</span>
                    <span className="text-emerald-400 font-semibold">{selectedEntity.data.status}</span>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center h-full text-center p-4 text-slate-400 space-y-2">
              <Info className="h-8 w-8 text-slate-600" />
              <div className="text-xs font-semibold text-slate-300">Click any GIS Element</div>
              <p className="text-[11px] text-slate-400 max-w-xs">
                Select a ward boundary, IoT sensor (Water / Sewer / Quality), density cluster ring, pipeline segment, or citizen signal.
              </p>
            </div>
          )}

          <div className="pt-3 border-t border-slate-800 text-[10px] text-slate-400 text-center">
            Rural District Copilot Spatial Intelligence • EPSG:4326 WGS84
          </div>
        </div>
      </div>
    </div>
  );
};
