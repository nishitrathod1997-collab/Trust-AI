import React from 'react';
import {
  CheckCircle2,
  AlertTriangle,
  XCircle,
  HelpCircle,
  ArrowRight,
  ExternalLink,
  ShieldCheck,
  Scale,
  FileText,
} from 'lucide-react';
import { FactualClaim, EvidenceSource } from '../types/trustai';

interface AiVersusEvidenceProps {
  claims: FactualClaim[];
  sources: EvidenceSource[];
  answer: string;
}

export const AiVersusEvidence: React.FC<AiVersusEvidenceProps> = ({ claims, sources }) => {
  const getStatusBadge = (status: FactualClaim['status']) => {
    switch (status) {
      case 'SUPPORTED':
        return {
          bg: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30',
          icon: CheckCircle2,
          text: '🟢 SUPPORTED',
          resultBadge: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
          resultText: 'MATCHED BY EVIDENCE',
        };
      case 'PARTIALLY_SUPPORTED':
        return {
          bg: 'bg-amber-500/10 text-amber-400 border-amber-500/30',
          icon: AlertTriangle,
          text: '🟡 PARTIALLY SUPPORTED',
          resultBadge: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
          resultText: 'PARTIAL EVIDENCE MATCH',
        };
      case 'CONTRADICTS':
      case 'UNSUPPORTED':
        return {
          bg: 'bg-rose-500/10 text-rose-400 border-rose-500/30',
          icon: XCircle,
          text: '🔴 CONTRADICTED',
          resultBadge: 'bg-rose-500/15 text-rose-300 border-rose-500/30',
          resultText: 'EVIDENCE MISMATCH',
        };
      case 'INSUFFICIENT_EVIDENCE':
      default:
        return {
          bg: 'bg-slate-800 text-slate-300 border-slate-700',
          icon: HelpCircle,
          text: '⚪ INSUFFICIENT EVIDENCE',
          resultBadge: 'bg-slate-800 text-slate-300 border-slate-700',
          resultText: 'UNVERIFIED CLAIM',
        };
    }
  };

  return (
    <div className="bg-[#141414] border border-white/10 rounded-2xl p-6 shadow-2xl mb-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 mb-5 border-b border-white/10">
        <div>
          <span className="text-[10px] font-bold text-[#c5a368] uppercase tracking-[0.25em] block">
            CLAIM COMPARISON MATRIX
          </span>
          <h3 className="font-serif-display text-lg sm:text-xl font-normal text-white flex items-center gap-2">
            <Scale className="w-5 h-5 text-[#c5a368]" />
            AI Answer vs Real Evidence
          </h3>
          <p className="text-xs text-slate-400 mt-0.5">
            Direct side-by-side comparison of AI claims against independently retrieved real-world source evidence.
          </p>
        </div>
        <span className="text-[10px] uppercase font-bold tracking-widest bg-[#0a0a0a] text-[#c5a368] px-3.5 py-1.5 rounded-full border border-[#c5a368]/30 self-start sm:self-auto">
          {claims.length} Claims Compared
        </span>
      </div>

      <div className="space-y-6">
        {claims.map((claim, idx) => {
          const statusBadge = getStatusBadge(claim.status);
          const StatusIcon = statusBadge.icon;

          // Find primary supporting source snippet
          const supportingSource = sources.find((s) => claim.supportingSourceIds.includes(s.id));
          const contradictingSource = sources.find((s) => claim.contradictingSourceIds.includes(s.id));
          const relevantSource = supportingSource || contradictingSource || sources[idx % Math.max(1, sources.length)];

          const snippetText =
            relevantSource && relevantSource.snippet
              ? relevantSource.snippet
              : 'No direct evidence snippet was returned from retrieved web sources for this specific claim.';

          return (
            <div
              key={claim.id || idx}
              className="rounded-xl bg-[#0a0a0a] border border-white/10 overflow-hidden shadow-lg transition-all"
            >
              {/* Claim Header */}
              <div className="bg-[#181818] px-4 py-3 border-b border-white/10 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="w-5 h-5 rounded-md bg-[#c5a368]/15 text-[#c5a368] border border-[#c5a368]/30 text-xs font-bold font-mono flex items-center justify-center">
                    {idx + 1}
                  </span>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                    Category: <span className="text-white">{claim.category}</span>
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <span
                    className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full border ${statusBadge.bg} flex items-center gap-1`}
                  >
                    <StatusIcon className="w-3.5 h-3.5" />
                    <span>{statusBadge.text}</span>
                  </span>
                </div>
              </div>

              {/* Side-by-Side Comparison Layout */}
              <div className="p-4 sm:p-5 grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Left Box: AI Claim */}
                <div className="p-4 rounded-xl bg-[#141414] border border-white/5 flex flex-col justify-between">
                  <div>
                    <span className="text-[9px] font-bold text-[#c5a368] uppercase tracking-[0.2em] block mb-1">
                      AI GENERATED CLAIM
                    </span>
                    <p className="text-sm font-serif-display font-medium text-white leading-relaxed mb-3">
                      "{claim.claim}"
                    </p>
                  </div>
                  <div className="pt-2 border-t border-white/5 text-[11px] text-slate-400">
                    <span className="text-slate-500 font-medium">Extracted from Gemini Answer</span>
                  </div>
                </div>

                {/* Right Box: What Real Evidence Says */}
                <div className="p-4 rounded-xl bg-[#141414] border border-white/5 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-[9px] font-bold text-emerald-400 uppercase tracking-[0.2em]">
                        WHAT REAL EVIDENCE SAYS
                      </span>
                      {relevantSource && (
                        <span className="text-[10px] font-mono text-[#c5a368] truncate max-w-[150px]">
                          {relevantSource.publisher || relevantSource.domain}
                        </span>
                      )}
                    </div>

                    <p className="text-xs font-normal text-slate-200 leading-relaxed mb-3 italic bg-[#0a0a0a] p-3 rounded-lg border border-white/5">
                      "{snippetText}"
                    </p>
                  </div>

                  {relevantSource && relevantSource.url && relevantSource.url !== '#user-evidence' ? (
                    <div className="pt-2 border-t border-white/5 flex items-center justify-between text-[11px]">
                      <span className="text-slate-400 truncate max-w-[200px]">
                        Source: <strong className="text-white">{relevantSource.domain}</strong>
                      </span>
                      <a
                        href={relevantSource.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[10px] font-bold uppercase tracking-wider text-[#c5a368] hover:text-white flex items-center gap-1 font-mono bg-[#1a1a1a] px-2 py-1 rounded border border-white/10"
                      >
                        <span>[Open Source]</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  ) : (
                    <div className="pt-2 border-t border-white/5 text-[11px] text-slate-500">
                      <span>No external URL citation linked</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Mismatch Warnings if any */}
              {claim.numericalMismatch && (
                <div className="mx-4 mb-4 p-3 rounded-xl bg-[#c5a368]/10 border border-[#c5a368]/30 text-xs text-[#c5a368] flex items-start gap-2.5">
                  <AlertTriangle className="w-4 h-4 text-[#c5a368] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold uppercase tracking-wider text-[10px] block">
                      ⚠ Numerical Claim Mismatch
                    </span>
                    <span>
                      AI claimed <code className="bg-[#0a0a0a] px-1.5 py-0.5 rounded text-white border border-white/10">{claim.numericalMismatch.expected}</code>, whereas verified records indicate <code className="bg-[#0a0a0a] px-1.5 py-0.5 rounded text-white border border-white/10">{claim.numericalMismatch.found}</code>. {claim.numericalMismatch.details}
                    </span>
                  </div>
                </div>
              )}

              {claim.dateMismatch && (
                <div className="mx-4 mb-4 p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-xs text-rose-300 flex items-start gap-2.5">
                  <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold uppercase tracking-wider text-[10px] block text-rose-400">
                      🔴 Date Verification Mismatch
                    </span>
                    <span>
                      AI claimed <code className="bg-[#0a0a0a] px-1.5 py-0.5 rounded text-white border border-white/10">{claim.dateMismatch.expected}</code>, but verified source confirms <code className="bg-[#0a0a0a] px-1.5 py-0.5 rounded text-white border border-white/10">{claim.dateMismatch.found}</code>. {claim.dateMismatch.details}
                    </span>
                  </div>
                </div>
              )}

              {/* Verdict Bar */}
              <div className="bg-[#0f0f0f] px-4 py-3 border-t border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
                    Verification Verdict:
                  </span>
                  <span
                    className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded border font-mono ${statusBadge.resultBadge}`}
                  >
                    {statusBadge.resultText}
                  </span>
                </div>

                <p className="text-xs text-slate-300 font-normal">
                  <span className="font-semibold text-slate-400">Reason:</span> {claim.reason}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
