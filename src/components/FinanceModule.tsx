import React, { useState } from 'react';
import {
  DollarSign,
  TrendingUp,
  CreditCard,
  FileText,
  AlertTriangle,
  CheckCircle2,
  Plus,
  ArrowUpRight,
  ShieldCheck,
  Building,
  UserCheck,
} from 'lucide-react';
import {
  BudgetDepartment,
  RevenueSource,
  CouncilAccount,
  InvoiceRecord,
  PaymentRecord,
  UserRole,
} from '../types';
import { api } from '../services/api';

interface FinanceModuleProps {
  departments: BudgetDepartment[];
  revenueSources: RevenueSource[];
  accounts: CouncilAccount[];
  invoices: InvoiceRecord[];
  payments: PaymentRecord[];
  forecast: Array<{ month: string; actual: number | null; forecast: number }>;
  currentRole: UserRole;
  onRefreshData: () => void;
}

export const FinanceModule: React.FC<FinanceModuleProps> = ({
  departments,
  revenueSources,
  accounts,
  invoices,
  payments,
  forecast,
  currentRole,
  onRefreshData,
}) => {
  const [activeTab, setActiveTab] = useState<'REVENUE' | 'BUDGET' | 'ACCOUNTS' | 'INVOICES' | 'PAYMENTS'>('REVENUE');
  const [showCreateInvoiceModal, setShowCreateInvoiceModal] = useState(false);
  const [selectedAccountId, setSelectedAccountId] = useState(accounts[0]?.id || 'RDC-1024');
  const [invoiceAmount, setInvoiceAmount] = useState('65.00');
  const [invoiceDesc, setInvoiceDesc] = useState('Quarterly Council Rates & Sanitation Assessment');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successNotice, setSuccessNotice] = useState<string | null>(null);

  const totalCollected = revenueSources.reduce((a, b) => a + b.collectedUSD, 0);
  const totalTarget = revenueSources.reduce((a, b) => a + b.targetUSD, 0);
  const collectionRate = ((totalCollected / totalTarget) * 100).toFixed(1);

  const totalBudget = departments.reduce((a, b) => a + b.allocatedUSD, 0);
  const totalSpent = departments.reduce((a, b) => a + b.spentUSD, 0);
  const budgetUtilization = ((totalSpent / totalBudget) * 100).toFixed(1);

  const totalArrears = accounts.reduce((a, b) => a + b.outstandingBalance, 0);

  const handleCreateInvoice = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedAccountId || !invoiceAmount || isSubmitting) return;

    setIsSubmitting(true);
    try {
      const res = await api.createInvoice({
        accountId: selectedAccountId,
        amountUSD: parseFloat(invoiceAmount),
        description: invoiceDesc,
        actorName: currentRole,
        actorRole: currentRole,
      });

      setSuccessNotice(`Invoice ${res.invoice.id} created and logged to SHA-256 Ledger (Hash: ${res.auditHash.slice(0, 16)}...)`);
      setShowCreateInvoiceModal(false);
      onRefreshData();
    } catch (err: any) {
      alert(`Invoice creation error: ${err.message}`);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="rounded-2xl bg-gradient-to-r from-slate-900 via-slate-900 to-amber-950/40 p-6 border border-slate-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-400">
            <DollarSign className="h-4 w-4" />
            Financial Intelligence & Revenue Operations
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mt-1">
            Finance, Rates & Expenditure Control
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 mt-1">
            Real-time collection tracking, departmental budget limits, ratepayer ledgers, and revenue forecasting.
          </p>
        </div>

        <button
          onClick={() => setShowCreateInvoiceModal(true)}
          className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-white font-bold text-xs shadow-lg shadow-amber-500/20 flex items-center gap-2 transition cursor-pointer"
        >
          <Plus className="h-4 w-4" />
          <span>Issue Council Assessment</span>
        </button>
      </div>

      {successNotice && (
        <div className="p-4 rounded-xl bg-emerald-950/40 border border-emerald-500/40 text-emerald-300 text-xs font-medium flex items-center justify-between">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-emerald-400" />
            <span>{successNotice}</span>
          </div>
          <button onClick={() => setSuccessNotice(null)} className="text-slate-400 hover:text-white cursor-pointer">
            Dismiss
          </button>
        </div>
      )}

      {/* Primary KPI Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total Collected */}
        <div className="rounded-2xl bg-slate-900/90 border border-slate-800 p-5 shadow-sm">
          <div className="text-xs font-semibold text-slate-400">Total Revenue Collected</div>
          <div className="mt-2 text-2xl font-bold text-white tracking-tight">
            ${totalCollected.toLocaleString()}
          </div>
          <div className="mt-1 flex items-center justify-between text-xs text-slate-400">
            <span>Target: ${totalTarget.toLocaleString()}</span>
            <span className="font-semibold text-emerald-400">{collectionRate}%</span>
          </div>
          <div className="mt-2 h-1.5 w-full rounded-full bg-slate-800 overflow-hidden">
            <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${collectionRate}%` }} />
          </div>
        </div>

        {/* Total Budget Expended */}
        <div className="rounded-2xl bg-slate-900/90 border border-slate-800 p-5 shadow-sm">
          <div className="text-xs font-semibold text-slate-400">Budget Expended (YTD)</div>
          <div className="mt-2 text-2xl font-bold text-white tracking-tight">
            ${totalSpent.toLocaleString()}
          </div>
          <div className="mt-1 flex items-center justify-between text-xs text-slate-400">
            <span>Ceiling: ${totalBudget.toLocaleString()}</span>
            <span className="font-semibold text-amber-400">{budgetUtilization}%</span>
          </div>
          <div className="mt-2 h-1.5 w-full rounded-full bg-slate-800 overflow-hidden">
            <div className="h-full bg-amber-500 rounded-full" style={{ width: `${budgetUtilization}%` }} />
          </div>
        </div>

        {/* Outstanding Arrears */}
        <div className="rounded-2xl bg-slate-900/90 border border-slate-800 p-5 shadow-sm">
          <div className="text-xs font-semibold text-slate-400">Outstanding Arrears (All Wards)</div>
          <div className="mt-2 text-2xl font-bold text-red-400 tracking-tight">
            ${totalArrears.toLocaleString()}
          </div>
          <div className="mt-1 text-xs text-slate-400">
            Across {accounts.length} monitored ratepayer accounts
          </div>
        </div>

        {/* Highest Performing Revenue Stream */}
        <div className="rounded-2xl bg-slate-900/90 border border-slate-800 p-5 shadow-sm">
          <div className="text-xs font-semibold text-slate-400">Top Revenue Source</div>
          <div className="mt-2 text-lg font-bold text-white truncate">
            Commercial Licences
          </div>
          <div className="mt-1 text-xs text-emerald-400 font-semibold">
            84.0% Collection Rate ($268.8k)
          </div>
        </div>
      </div>

      {/* Sub-Tabs Selector */}
      <div className="flex items-center gap-2 border-b border-slate-800 pb-2">
        <button
          onClick={() => setActiveTab('REVENUE')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
            activeTab === 'REVENUE' ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30' : 'text-slate-400 hover:text-white'
          }`}
        >
          Revenue Sources ({revenueSources.length})
        </button>
        <button
          onClick={() => setActiveTab('BUDGET')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
            activeTab === 'BUDGET' ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30' : 'text-slate-400 hover:text-white'
          }`}
        >
          Departmental Budgets ({departments.length})
        </button>
        <button
          onClick={() => setActiveTab('ACCOUNTS')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
            activeTab === 'ACCOUNTS' ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30' : 'text-slate-400 hover:text-white'
          }`}
        >
          Ratepayer Accounts ({accounts.length})
        </button>
        <button
          onClick={() => setActiveTab('INVOICES')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
            activeTab === 'INVOICES' ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30' : 'text-slate-400 hover:text-white'
          }`}
        >
          Assessments & Invoices ({invoices.length})
        </button>
        <button
          onClick={() => setActiveTab('PAYMENTS')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
            activeTab === 'PAYMENTS' ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30' : 'text-slate-400 hover:text-white'
          }`}
        >
          Payments Received ({payments.length})
        </button>
      </div>

      {/* TAB CONTENT: REVENUE SOURCES */}
      {activeTab === 'REVENUE' && (
        <div className="rounded-2xl bg-slate-900/90 border border-slate-800 p-5 shadow-md">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-950 text-slate-400 uppercase tracking-wider font-semibold">
                <tr>
                  <th className="p-3">Revenue Stream</th>
                  <th className="p-3">Category</th>
                  <th className="p-3 text-right">Target (USD)</th>
                  <th className="p-3 text-right">Collected (USD)</th>
                  <th className="p-3 text-right">Performance</th>
                  <th className="p-3">Progress</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {revenueSources.map((r, index) => (
                  <tr key={r.name || `rev-${index}`} className="hover:bg-slate-800/40">
                    <td className="p-3 font-bold text-white">{r.name}</td>
                    <td className="p-3 text-slate-400">{r.category}</td>
                    <td className="p-3 text-right font-mono text-slate-300">${r.targetUSD.toLocaleString()}</td>
                    <td className="p-3 text-right font-mono font-bold text-emerald-400">${r.collectedUSD.toLocaleString()}</td>
                    <td className="p-3 text-right font-mono font-bold">
                      <span
                        className={`px-2 py-0.5 rounded ${
                          r.performancePercent >= 80
                            ? 'bg-emerald-500/20 text-emerald-300'
                            : r.performancePercent >= 70
                            ? 'bg-amber-500/20 text-amber-300'
                            : 'bg-red-500/20 text-red-300'
                        }`}
                      >
                        {r.performancePercent.toFixed(1)}%
                      </span>
                    </td>
                    <td className="p-3 w-40">
                      <div className="h-2 w-full rounded-full bg-slate-800 overflow-hidden">
                        <div
                          className={`h-full rounded-full ${
                            r.performancePercent >= 80 ? 'bg-emerald-500' : r.performancePercent >= 70 ? 'bg-amber-500' : 'bg-red-500'
                          }`}
                          style={{ width: `${Math.min(100, r.performancePercent)}%` }}
                        />
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB CONTENT: BUDGETS */}
      {activeTab === 'BUDGET' && (
        <div className="rounded-2xl bg-slate-900/90 border border-slate-800 p-5 shadow-md">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-950 text-slate-400 uppercase tracking-wider font-semibold">
                <tr>
                  <th className="p-3">Council Department</th>
                  <th className="p-3">Head of Department</th>
                  <th className="p-3 text-right">Allocation (USD)</th>
                  <th className="p-3 text-right">Spent (USD)</th>
                  <th className="p-3 text-right">Remaining (USD)</th>
                  <th className="p-3 text-right">Utilization</th>
                  <th className="p-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {departments.map((d, index) => {
                  const isOver = d.status === 'Overbudget';
                  const isWarn = d.status === 'Warning';
                  return (
                    <tr key={d.department || `dept-${index}`} className="hover:bg-slate-800/40">
                      <td className="p-3 font-bold text-white">{d.department}</td>
                      <td className="p-3 text-slate-400">{d.headOfDepartment}</td>
                      <td className="p-3 text-right font-mono text-slate-300">${d.allocatedUSD.toLocaleString()}</td>
                      <td className="p-3 text-right font-mono font-bold text-white">${d.spentUSD.toLocaleString()}</td>
                      <td className="p-3 text-right font-mono text-slate-400">
                        ${(d.allocatedUSD - d.spentUSD).toLocaleString()}
                      </td>
                      <td className="p-3 text-right font-mono font-bold">
                        <span
                          className={`px-2 py-0.5 rounded ${
                            isOver ? 'bg-red-500/20 text-red-300' : isWarn ? 'bg-amber-500/20 text-amber-300' : 'bg-emerald-500/20 text-emerald-300'
                          }`}
                        >
                          {d.utilizationRatePercent.toFixed(1)}%
                        </span>
                      </td>
                      <td className="p-3">
                        <span
                          className={`px-2 py-0.5 rounded text-[11px] font-bold ${
                            isOver ? 'text-red-400 bg-red-500/10' : isWarn ? 'text-amber-400 bg-amber-500/10' : 'text-emerald-400 bg-emerald-500/10'
                          }`}
                        >
                          {d.status}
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

      {/* TAB CONTENT: RATEPAYER ACCOUNTS */}
      {activeTab === 'ACCOUNTS' && (
        <div className="rounded-2xl bg-slate-900/90 border border-slate-800 p-5 shadow-md">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-950 text-slate-400 uppercase tracking-wider font-semibold">
                <tr>
                  <th className="p-3">Account Number</th>
                  <th className="p-3">Ratepayer Name</th>
                  <th className="p-3">Ward & Address</th>
                  <th className="p-3">Category</th>
                  <th className="p-3 text-right">Outstanding (USD)</th>
                  <th className="p-3">Last Payment</th>
                  <th className="p-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {accounts.map((acc, index) => (
                  <tr key={acc.id || `acc-${index}`} className="hover:bg-slate-800/40">
                    <td className="p-3 font-mono font-bold text-amber-400">{acc.id}</td>
                    <td className="p-3 font-semibold text-white">{acc.residentName}</td>
                    <td className="p-3 text-slate-300">
                      <span className="font-semibold text-cyan-400">Ward {acc.ward}</span> • {acc.propertyAddress}
                    </td>
                    <td className="p-3 text-slate-400">{acc.propertyType}</td>
                    <td className="p-3 text-right font-mono font-bold">
                      <span className={acc.outstandingBalance > 0 ? 'text-red-400' : 'text-emerald-400'}>
                        ${acc.outstandingBalance.toFixed(2)}
                      </span>
                    </td>
                    <td className="p-3 text-slate-400">
                      {acc.lastPaymentDate ? `${acc.lastPaymentDate} ($${acc.lastPaymentAmount})` : 'None Recorded'}
                    </td>
                    <td className="p-3">
                      <span
                        className={`px-2 py-0.5 rounded text-[11px] font-bold ${
                          acc.status === 'Arrears' ? 'bg-red-500/20 text-red-300' : 'bg-emerald-500/20 text-emerald-300'
                        }`}
                      >
                        {acc.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB CONTENT: INVOICES & ASSESSMENTS */}
      {activeTab === 'INVOICES' && (
        <div className="rounded-2xl bg-slate-900/90 border border-slate-800 p-5 shadow-md">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-950 text-slate-400 uppercase tracking-wider font-semibold">
                <tr>
                  <th className="p-3">Invoice Number</th>
                  <th className="p-3">Account & Ratepayer</th>
                  <th className="p-3">Description</th>
                  <th className="p-3 text-right">Amount (USD)</th>
                  <th className="p-3">Issued Date</th>
                  <th className="p-3">Due Date</th>
                  <th className="p-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {invoices.map((inv, index) => {
                  const isPaid = inv.status === 'Paid';
                  const isOverdue = inv.status === 'Overdue';
                  return (
                    <tr key={inv.id || `inv-${index}`} className="hover:bg-slate-800/40">
                      <td className="p-3 font-mono font-bold text-amber-400">{inv.id}</td>
                      <td className="p-3">
                        <div className="font-semibold text-white">{inv.residentName}</div>
                        <div className="text-[10px] text-slate-400 font-mono">
                          {inv.accountId} • Ward {inv.ward}
                        </div>
                      </td>
                      <td className="p-3 text-slate-300 max-w-xs">{inv.description}</td>
                      <td className="p-3 text-right font-mono font-bold text-white">${inv.amount.toFixed(2)}</td>
                      <td className="p-3 text-slate-400 font-mono">{inv.createdDate}</td>
                      <td className="p-3 text-slate-400 font-mono">{inv.dueDate}</td>
                      <td className="p-3">
                        <span
                          className={`px-2 py-0.5 rounded text-[11px] font-bold ${
                            isPaid
                              ? 'bg-emerald-500/20 text-emerald-300'
                              : isOverdue
                              ? 'bg-red-500/20 text-red-300'
                              : 'bg-amber-500/20 text-amber-300'
                          }`}
                        >
                          {inv.status}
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

      {/* TAB CONTENT: PAYMENTS */}
      {activeTab === 'PAYMENTS' && (
        <div className="rounded-2xl bg-slate-900/90 border border-slate-800 p-5 shadow-md">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-950 text-slate-400 uppercase tracking-wider font-semibold">
                <tr>
                  <th className="p-3">Tx ID</th>
                  <th className="p-3">Account & Payer</th>
                  <th className="p-3">Channel / Provider</th>
                  <th className="p-3 text-right">Amount (USD)</th>
                  <th className="p-3">Timestamp</th>
                  <th className="p-3">Audit Block Hash</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {payments.map((p, index) => (
                  <tr key={p.id || `pay-${index}`} className="hover:bg-slate-800/40">
                    <td className="p-3 font-mono font-bold text-emerald-400">{p.id}</td>
                    <td className="p-3 font-semibold text-white">
                      {p.residentName} <span className="text-slate-400 font-mono">({p.accountId})</span>
                    </td>
                    <td className="p-3 text-slate-300">
                      {p.channel} <span className="text-slate-500 font-mono">[{p.provider}]</span>
                    </td>
                    <td className="p-3 text-right font-mono font-bold text-emerald-400">${p.amount.toFixed(2)}</td>
                    <td className="p-3 text-slate-400 font-mono">{p.timestamp.replace('T', ' ').slice(0, 19)}</td>
                    <td className="p-3 font-mono text-[11px] text-purple-400">{p.auditHash?.slice(0, 18)}...</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* CREATE INVOICE MODAL */}
      {showCreateInvoiceModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4">
          <div className="w-full max-w-lg rounded-2xl bg-slate-900 border border-amber-500/40 p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2 text-amber-400">
                <FileText className="h-5 w-5" />
                <h3 className="text-lg font-bold text-white">Issue Council Rates Assessment</h3>
              </div>
              <button
                onClick={() => setShowCreateInvoiceModal(false)}
                className="text-slate-400 hover:text-white cursor-pointer"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleCreateInvoice} className="space-y-4 text-xs">
              <div>
                <label className="block text-slate-400 mb-1 font-semibold">Select Council Account</label>
                <select
                  value={selectedAccountId}
                  onChange={(e) => setSelectedAccountId(e.target.value)}
                  className="w-full rounded-xl bg-slate-950 border border-slate-800 px-3 py-2 text-white font-mono focus:outline-none focus:border-amber-500 cursor-pointer"
                >
                  {accounts.map((a) => (
                    <option key={a.id} value={a.id}>
                      {a.id} - {a.residentName} (Ward {a.ward}, Current Balance: ${a.outstandingBalance})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-slate-400 mb-1 font-semibold">Assessment Amount (USD)</label>
                <input
                  type="number"
                  step="0.50"
                  value={invoiceAmount}
                  onChange={(e) => setInvoiceAmount(e.target.value)}
                  className="w-full rounded-xl bg-slate-950 border border-slate-800 px-3 py-2 text-white font-mono text-sm focus:outline-none focus:border-amber-500"
                  required
                />
              </div>

              <div>
                <label className="block text-slate-400 mb-1 font-semibold">Assessment Description</label>
                <input
                  type="text"
                  value={invoiceDesc}
                  onChange={(e) => setInvoiceDesc(e.target.value)}
                  className="w-full rounded-xl bg-slate-950 border border-slate-800 px-3 py-2 text-white focus:outline-none focus:border-amber-500"
                  required
                />
              </div>

              <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-[11px] text-slate-400 space-y-1">
                <div className="flex items-center gap-1 text-purple-400 font-semibold">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  Statutory Audit Guarantee
                </div>
                <p>This action will immediately update the account balance and append an immutable SHA-256 block to the council audit ledger.</p>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowCreateInvoiceModal(false)}
                  className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-4 py-2 rounded-xl bg-amber-600 hover:bg-amber-500 text-white font-bold shadow-md shadow-amber-500/20 cursor-pointer"
                >
                  {isSubmitting ? 'Recording...' : 'Authorize & Issue Invoice'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
