import React, { useState } from 'react';
import {
  Building2,
  MapPin,
  FileCheck,
  Clock,
  CheckCircle2,
  AlertTriangle,
  Send,
  Plus,
  ArrowUpRight,
  ShieldCheck,
  UserCheck,
  Sparkles,
} from 'lucide-react';
import {
  ServiceRequest,
  LandParcel,
  LandApplication,
  RoadAsset,
  CapitalProject,
  UserRole,
} from '../types';
import { api } from '../services/api';

interface CitizenServicesModuleProps {
  requests: ServiceRequest[];
  parcels: LandParcel[];
  applications: LandApplication[];
  roads: RoadAsset[];
  projects: CapitalProject[];
  currentRole: UserRole;
  onRefresh: () => void;
}

export const CitizenServicesModule: React.FC<CitizenServicesModuleProps> = ({
  requests,
  parcels,
  applications,
  roads,
  projects,
  currentRole,
  onRefresh,
}) => {
  const [activeSubTab, setActiveSubTab] = useState<'REQUESTS' | 'LAND' | 'PROJECTS' | 'ROADS'>('REQUESTS');
  const [selectedTicket, setSelectedTicket] = useState<ServiceRequest | null>(null);
  const [newStatus, setNewStatus] = useState('In Progress');
  const [assignedOfficer, setAssignedOfficer] = useState('Eng. P. Mutasa');
  const [isUpdating, setIsUpdating] = useState(false);

  const handleUpdateTicketStatus = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedTicket || isUpdating) return;

    setIsUpdating(true);
    try {
      await api.updateServiceStatus(selectedTicket.id, newStatus, assignedOfficer);
      setSelectedTicket(null);
      onRefresh();
    } catch (err: any) {
      alert(`Update failed: ${err.message}`);
    } finally {
      setIsUpdating(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="rounded-2xl bg-gradient-to-r from-slate-900 via-slate-900 to-indigo-950/40 p-6 border border-slate-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-indigo-400">
            <Building2 className="h-4 w-4" />
            Civic Operations, Land Registry & Public Works
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mt-1">
            Citizen Services, Land & Capital Projects
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 mt-1">
            Omnichannel citizen complaint triage, statutory land applications, housing registries, and road capital project execution.
          </p>
        </div>
      </div>

      {/* Sub-Tabs Selector */}
      <div className="flex items-center gap-2 border-b border-slate-800 pb-2">
        <button
          onClick={() => setActiveSubTab('REQUESTS')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
            activeSubTab === 'REQUESTS' ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/30' : 'text-slate-400 hover:text-white'
          }`}
        >
          Citizen Service Requests ({requests.length})
        </button>
        <button
          onClick={() => setActiveSubTab('LAND')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
            activeSubTab === 'LAND' ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/30' : 'text-slate-400 hover:text-white'
          }`}
        >
          Land Parcels & Applications ({applications.length})
        </button>
        <button
          onClick={() => setActiveSubTab('PROJECTS')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
            activeSubTab === 'PROJECTS' ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/30' : 'text-slate-400 hover:text-white'
          }`}
        >
          Capital Projects ({projects.length})
        </button>
        <button
          onClick={() => setActiveSubTab('ROADS')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
            activeSubTab === 'ROADS' ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/30' : 'text-slate-400 hover:text-white'
          }`}
        >
          Road Infrastructure Network ({roads.length})
        </button>
      </div>

      {/* TAB 1: CITIZEN SERVICE REQUESTS */}
      {activeSubTab === 'REQUESTS' && (
        <div className="rounded-2xl bg-slate-900/90 border border-slate-800 p-5 shadow-md">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-950 text-slate-400 uppercase tracking-wider font-semibold">
                <tr>
                  <th className="p-3">Ticket ID</th>
                  <th className="p-3">Channel</th>
                  <th className="p-3">Category</th>
                  <th className="p-3">Ward & Location</th>
                  <th className="p-3">Description</th>
                  <th className="p-3">Citizen Contact</th>
                  <th className="p-3">Priority</th>
                  <th className="p-3">Status</th>
                  <th className="p-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {requests.map((r) => {
                  const isCrit = r.priority === 'CRITICAL';
                  const isHigh = r.priority === 'HIGH';
                  return (
                    <tr key={r.id} className="hover:bg-slate-800/40">
                      <td className="p-3 font-mono font-bold text-cyan-400">{r.id}</td>
                      <td className="p-3">
                        <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-300 font-mono text-[10px]">
                          {r.channel}
                        </span>
                      </td>
                      <td className="p-3 font-semibold text-white">{r.category}</td>
                      <td className="p-3 text-slate-300">
                        <span className="font-semibold text-emerald-400">Ward {r.ward}</span> • {r.locationDetails}
                      </td>
                      <td className="p-3 text-slate-300 max-w-xs truncate">{r.description}</td>
                      <td className="p-3 text-slate-400">
                        {r.citizenName} <span className="font-mono text-[10px]">({r.citizenPhone})</span>
                      </td>
                      <td className="p-3">
                        <span
                          className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                            isCrit ? 'bg-red-500/20 text-red-300' : isHigh ? 'bg-amber-500/20 text-amber-300' : 'bg-slate-800 text-slate-300'
                          }`}
                        >
                          {r.priority}
                        </span>
                      </td>
                      <td className="p-3">
                        <span
                          className={`px-2 py-0.5 rounded text-[10px] font-semibold ${
                            r.status === 'Resolved'
                              ? 'bg-emerald-500/20 text-emerald-300'
                              : r.status === 'In Progress'
                              ? 'bg-cyan-500/20 text-cyan-300'
                              : 'bg-slate-800 text-slate-300'
                          }`}
                        >
                          {r.status}
                        </span>
                      </td>
                      <td className="p-3 text-right">
                        <button
                          onClick={() => setSelectedTicket(r)}
                          className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold transition cursor-pointer"
                        >
                          Manage
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 2: LAND APPLICATIONS */}
      {activeSubTab === 'LAND' && (
        <div className="rounded-2xl bg-slate-900/90 border border-slate-800 p-5 shadow-md space-y-4">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-950 text-slate-400 uppercase tracking-wider font-semibold">
                <tr>
                  <th className="p-3">App ID</th>
                  <th className="p-3">Applicant Name</th>
                  <th className="p-3">Parcel Size & Type</th>
                  <th className="p-3">Ward</th>
                  <th className="p-3">Days Pending</th>
                  <th className="p-3">Assigned Surveyor</th>
                  <th className="p-3">Statutory Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {applications.map((app, index) => {
                  const isBacklog = app.daysPending >= 30;
                  return (
                    <tr key={app.id || `app-${index}`} className="hover:bg-slate-800/40">
                      <td className="p-3 font-mono font-bold text-amber-400">{app.id}</td>
                      <td className="p-3 font-semibold text-white">{app.applicantName}</td>
                      <td className="p-3 text-slate-300">
                        <span className="font-semibold text-amber-300">{app.parcelType}</span> • <span className="text-slate-400">{app.nationalId}</span>
                      </td>
                      <td className="p-3 text-cyan-400 font-semibold">Ward {app.ward}</td>
                      <td className="p-3 font-mono">
                        <span className={isBacklog ? 'text-red-400 font-bold' : 'text-slate-300'}>
                          {app.daysPending} Days {isBacklog && '⚠️'}
                        </span>
                      </td>
                      <td className="p-3 text-slate-400 max-w-xs truncate">{app.notes || 'Under review'}</td>
                      <td className="p-3">
                        <span className="px-2 py-0.5 rounded bg-amber-500/10 text-amber-300 border border-amber-500/30 text-[10px] font-semibold">
                          {app.status}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 3: CAPITAL PROJECTS */}
      {activeSubTab === 'PROJECTS' && (
        <div className="rounded-2xl bg-slate-900/90 border border-slate-800 p-5 shadow-md">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {projects.map((p, index) => {
              const isDelay = p.status.includes('Delay');
              return (
                <div
                  key={p.id || `proj-${index}`}
                  className={`p-4 rounded-xl border ${
                    isDelay ? 'bg-red-950/20 border-red-500/40' : 'bg-slate-950/80 border-slate-800'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-mono font-bold text-cyan-400">{p.id}</span>
                    <span className="font-semibold text-slate-400">Ward {p.ward}</span>
                  </div>
                  <h3 className="text-sm font-bold text-white mt-2">{p.title}</h3>
                  <p className="text-xs text-slate-400 mt-1">Contractor: {p.contractor}</p>
                  
                  <div className="mt-3 space-y-1.5 text-xs">
                    <div className="flex justify-between text-slate-300">
                      <span>Progress:</span>
                      <span className="font-mono font-bold text-emerald-400">{p.completionPercent}%</span>
                    </div>
                    <div className="flex justify-between text-slate-300">
                      <span>Budget:</span>
                      <span className="font-mono text-white">${p.spentUSD.toLocaleString()} / ${p.budgetUSD.toLocaleString()}</span>
                    </div>
                    {isDelay && (
                      <div className="flex justify-between text-red-400 font-bold">
                        <span>Delay:</span>
                        <span>{p.delayDays} Days Overdue</span>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 4: ROADS */}
      {activeSubTab === 'ROADS' && (
        <div className="rounded-2xl bg-slate-900/90 border border-slate-800 p-5 shadow-md">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-950 text-slate-400 uppercase tracking-wider font-semibold">
                <tr>
                  <th className="p-3">Road ID</th>
                  <th className="p-3">Corridor Name</th>
                  <th className="p-3">Ward</th>
                  <th className="p-3">Length (KM)</th>
                  <th className="p-3">Surface</th>
                  <th className="p-3">Condition Rating</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {roads.map((rd, index) => (
                  <tr key={rd.id || `rd-${index}`} className="hover:bg-slate-800/40">
                    <td className="p-3 font-mono font-bold text-cyan-400">{rd.id}</td>
                    <td className="p-3 font-semibold text-white">{rd.name}</td>
                    <td className="p-3 text-emerald-400 font-semibold">Ward {rd.ward}</td>
                    <td className="p-3 font-mono text-slate-300">{rd.lengthKm} km</td>
                    <td className="p-3 text-slate-400">{rd.surfaceType}</td>
                    <td className="p-3">
                      <span
                        className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                          rd.condition === 'Poor' || rd.condition === 'Impassable' ? 'bg-red-500/20 text-red-300' : 'bg-emerald-500/20 text-emerald-300'
                        }`}
                      >
                        {rd.condition}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* MANAGE TICKET MODAL */}
      {selectedTicket && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4">
          <div className="w-full max-w-md rounded-2xl bg-slate-900 border border-indigo-500/40 p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="text-base font-bold text-white">Manage Ticket #{selectedTicket.id}</h3>
              <button onClick={() => setSelectedTicket(null)} className="text-slate-400 hover:text-white cursor-pointer">
                ✕
              </button>
            </div>

            <form onSubmit={handleUpdateTicketStatus} className="space-y-4 text-xs">
              <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
                <div className="text-slate-400">Citizen Description:</div>
                <div className="text-white font-medium">{selectedTicket.description}</div>
              </div>

              <div>
                <label className="block text-slate-400 mb-1 font-semibold">Update Status</label>
                <select
                  value={newStatus}
                  onChange={(e) => setNewStatus(e.target.value)}
                  className="w-full rounded-xl bg-slate-950 border border-slate-800 px-3 py-2 text-white focus:outline-none focus:border-indigo-500 cursor-pointer"
                >
                  <option value="Received">Received</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Dispatched">Dispatched to Maintenance</option>
                  <option value="Resolved">Resolved</option>
                  <option value="Closed">Closed</option>
                </select>
              </div>

              <div>
                <label className="block text-slate-400 mb-1 font-semibold">Assigned Council Officer</label>
                <input
                  type="text"
                  value={assignedOfficer}
                  onChange={(e) => setAssignedOfficer(e.target.value)}
                  className="w-full rounded-xl bg-slate-950 border border-slate-800 px-3 py-2 text-white focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setSelectedTicket(null)}
                  className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isUpdating}
                  className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold shadow-md shadow-indigo-500/20 cursor-pointer"
                >
                  {isUpdating ? 'Updating...' : 'Update & Log Audit'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
