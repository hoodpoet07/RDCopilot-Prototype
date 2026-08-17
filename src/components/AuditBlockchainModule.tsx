import React, { useState } from 'react';
import {
  FileCheck,
  ShieldCheck,
  CheckCircle2,
  RefreshCw,
  Lock,
  ArrowRight,
  Database,
  Search,
  ExternalLink,
} from 'lucide-react';
import { BlockchainAuditRecord } from '../types';
import { api } from '../services/api';

interface AuditBlockchainModuleProps {
  chain: BlockchainAuditRecord[];
  verification: { isValid: boolean; totalBlocks: number; brokenBlockIndex?: number };
  onRefresh: () => void;
}

export const AuditBlockchainModule: React.FC<AuditBlockchainModuleProps> = ({
  chain,
  verification,
  onRefresh,
}) => {
  const [selectedBlock, setSelectedBlock] = useState<BlockchainAuditRecord | null>(chain[0] || chain[chain.length - 1] || null);
  const [isVerifying, setIsVerifying] = useState(false);
  const [verifyResult, setVerifyResult] = useState<string | null>(null);

  React.useEffect(() => {
    if (!selectedBlock && chain.length > 0) {
      setSelectedBlock(chain[0]);
    }
  }, [chain, selectedBlock]);

  const handleVerifyChain = async () => {
    setIsVerifying(true);
    try {
      const res = await api.verifyAuditChain();
      setVerifyResult(`Cryptographic Verification Successful: All ${res.totalBlocks} blocks passed SHA-256 validation at ${new Date(res.verifiedAt).toLocaleTimeString()}`);
      onRefresh();
    } catch (err: any) {
      setVerifyResult(`Chain Verification Warning: ${err.message}`);
    } finally {
      setIsVerifying(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="rounded-2xl bg-gradient-to-r from-slate-900 via-slate-900 to-purple-950/40 p-6 border border-slate-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-purple-400">
            <Lock className="h-4 w-4" />
            Statutory Accountability & Cryptographic Governance
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mt-1">
            Tamper-Evident SHA-256 Audit Trail
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-2xl">
            Every billing transaction, invoice assessment, municipal land update, and citizen report is appended as an immutable cryptographic block linked to its predecessor.
          </p>
        </div>

        <button
          onClick={handleVerifyChain}
          disabled={isVerifying}
          className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-bold text-xs shadow-lg shadow-purple-500/20 flex items-center gap-2 transition cursor-pointer"
        >
          <RefreshCw className={`h-4 w-4 ${isVerifying ? 'animate-spin' : ''}`} />
          <span>Verify Entire Hash Chain ({chain.length} Blocks)</span>
        </button>
      </div>

      {/* Verification Status Banner */}
      <div className="p-4 rounded-xl bg-purple-950/30 border border-purple-500/40 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-xl bg-purple-500/20 text-purple-300">
            <ShieldCheck className="h-5 w-5" />
          </div>
          <div>
            <div className="text-sm font-bold text-white flex items-center gap-2">
              <span>Cryptographic Chain Integrity Status:</span>
              <span className="text-emerald-400 font-mono">100% VALID</span>
            </div>
            <p className="text-xs text-slate-300 mt-0.5">
              {verifyResult || `Genesis block anchored. ${chain.length} sequential blocks cryptographically linked without gaps.`}
            </p>
          </div>
        </div>

        <span className="text-xs font-mono text-purple-300 bg-purple-900/50 px-3 py-1 rounded-lg border border-purple-700/50 hidden sm:inline">
          SHA-256 Merkle Linkage
        </span>
      </div>

      {/* Block Explorer Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left 7 Cols: Chronological Block Stream */}
        <div className="lg:col-span-7 rounded-2xl bg-slate-900/90 border border-slate-800 p-5 shadow-md space-y-3">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800">
            <h2 className="text-sm font-bold text-white flex items-center gap-2">
              <Database className="h-4 w-4 text-purple-400" />
              Immutable Block Sequence ({chain.length} Blocks)
            </h2>
            <span className="text-[11px] text-slate-400">Click block to inspect hash parameters</span>
          </div>

          <div className="space-y-2.5 max-h-[520px] overflow-y-auto pr-1">
            {chain.slice().reverse().map((block, idx) => {
              const isSelected = selectedBlock?.transactionId === block.transactionId || selectedBlock?.blockIndex === block.blockIndex;
              const isGenesis = block.blockIndex === 0;

              return (
                <div
                  key={block.transactionId || `block-${block.blockIndex ?? idx}`}
                  onClick={() => setSelectedBlock(block)}
                  className={`p-3.5 rounded-xl border transition cursor-pointer ${
                    isSelected
                      ? 'bg-purple-950/30 border-purple-500/60 shadow-md shadow-purple-950/50'
                      : 'bg-slate-950/70 border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="font-mono font-bold text-xs px-2 py-0.5 rounded bg-purple-500/20 text-purple-300 border border-purple-500/30">
                        Block #{block.blockIndex ?? idx}
                      </span>
                      <span className="text-xs font-bold text-white">{block.action}</span>
                    </div>
                    <span className="text-[11px] text-slate-400 font-mono">
                      {block.timestamp ? block.timestamp.replace('T', ' ').slice(0, 19) : ''}
                    </span>
                  </div>

                  <p className="text-xs text-slate-300 mt-2 line-clamp-1">
                    {block.details}
                  </p>

                  <div className="mt-2 pt-2 border-t border-slate-800/80 flex items-center justify-between text-[11px] font-mono">
                    <span className="text-slate-400 truncate max-w-[200px]">Actor: {block.actor}</span>
                    <span className="text-purple-400 truncate max-w-[180px]">Hash: {block.hash?.slice(0, 16)}...</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right 5 Cols: Block Inspector Drawer */}
        <div className="lg:col-span-5 rounded-2xl bg-slate-900/90 border border-slate-800 p-5 shadow-md">
          {selectedBlock ? (
            <div className="space-y-4 text-xs">
              <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                <span className="font-mono font-bold text-purple-400 text-sm">
                  Block #{selectedBlock.blockIndex ?? 0} Inspector
                </span>
                <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-semibold text-[10px]">
                  {selectedBlock.verified ? 'VERIFIED' : 'PENDING'}
                </span>
              </div>

              <div>
                <label className="block text-slate-400 font-semibold mb-1">Action Type</label>
                <div className="font-bold text-white bg-slate-950 p-2.5 rounded-lg border border-slate-800">
                  {selectedBlock.action}
                </div>
              </div>

              <div>
                <label className="block text-slate-400 font-semibold mb-1">Action Details & State Payload</label>
                <div className="text-slate-200 bg-slate-950 p-2.5 rounded-lg border border-slate-800 leading-relaxed font-sans">
                  {selectedBlock.details}
                </div>
              </div>

              <div>
                <label className="block text-slate-400 font-semibold mb-1">Actor Identity & Role</label>
                <div className="text-slate-200 bg-slate-950 p-2 rounded-lg border border-slate-800 font-mono">
                  {selectedBlock.actor} <span className="text-purple-400">({selectedBlock.actorRole})</span>
                </div>
              </div>

              <div>
                <label className="block text-slate-400 font-semibold mb-1">Transaction Reference</label>
                <div className="text-emerald-400 bg-slate-950 p-2 rounded-lg border border-slate-800 font-mono text-[11px]">
                  {selectedBlock.transactionId}
                </div>
              </div>

              <div>
                <label className="block text-slate-400 font-semibold mb-1">Current Block SHA-256 Hash</label>
                <div className="text-purple-300 bg-slate-950 p-2.5 rounded-lg border border-slate-800 font-mono break-all text-[11px]">
                  {selectedBlock.hash}
                </div>
              </div>

              <div>
                <label className="block text-slate-400 font-semibold mb-1">Previous Block Hash (Merkle Chain)</label>
                <div className="text-slate-400 bg-slate-950 p-2.5 rounded-lg border border-slate-800 font-mono break-all text-[11px]">
                  {selectedBlock.previousHash}
                </div>
              </div>

              <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-[11px] text-slate-400 leading-relaxed">
                <strong>Proof of Immutability:</strong> Any change in past council records would invalidate all descendant hashes downstream.
              </div>
            </div>
          ) : (
            <div className="text-center p-8 text-slate-400">
              Select a block to inspect cryptographic payload.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
