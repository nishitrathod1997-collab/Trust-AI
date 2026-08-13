import React from 'react';
import { CheckCircle2, AlertTriangle, XCircle, HelpCircle, Hash, Calendar, UserCheck, BookOpen, FileCheck } from 'lucide-react';
import { FactualClaim, EvidenceSource } from '../types/trustai';

interface ClaimVerificationProps {
  claims: FactualClaim[];
  sources: EvidenceSource[];
}

export const ClaimVerification: React.FC<ClaimVerificationProps> = ({ claims, sources }) => {
  const getStatusBadge = (status: FactualClaim['status']) => {
    switch (status) {
      case 'SUPPORTED':
        return {
          bg: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30',
          icon: CheckCircle2,
          text: '🟢 SUPPORTED',
        };
      case 'PARTIALLY_SUPPORTED':
        return {
          bg: 'bg-amber-500/10 text-amber-400 border-amber-500/30',
          icon: AlertTriangle,
          text: '🟡 PARTIALLY SUPPORTED',
        };
      case 'CONTRADICTS':
      case 'UNSUPPORTED':
        return {
          bg: 'bg-rose-500/10 text-rose-400 border-rose-500/30',
          icon: XCircle,
          text: '🔴 UNSUPPORTED',
        };
      case 'INSUFFICIENT_EVIDENCE':
      default:
        return {
          bg: 'bg-slate-800 text-slate-300 border-slate-700',
          icon: HelpCircle,
          text: '⚪ INSUFFICIENT EVIDENCE',
        };
    }
  };

  const getCategoryIcon = (category: FactualClaim['category']) => {
    switch (category) {
      case 'numeric':
        return <Hash className="w-3.5 h-3.5 text-cyan-400" />;
      case 'date':
        return <Calendar className="w-3.5 h-3.5 text-amber-400" />;
      case 'entity':
        return <UserCheck className="w-3.5 h-3.5 text-indigo-400" />;
      case 'research':
        return <BookOpen className="w-3.5 h-3.5 text-purple-400" />;
      case 'assertion':
      default:
        return <FileCheck className="w-3.5 h-3.5 text-slate-400" />;
    }
  };

  return (
    <div className="bg-[#141414] border border-white/10 rounded-2xl p-6 shadow-2xl mb-6">
      <div className="flex items-center justify-between pb-4 mb-4 border-b border-white/10">
        <div>
          <span className="text-[10px] font-bold text-[#c5a368] uppercase tracking-[0.25em] block">
            GRANULAR EVIDENCE VERIFICATION
          </span>
          <h3 className="font-serif-display text-lg font-normal text-white flex items-center gap-2">
            <FileCheck className="w-4.5 h-4.5 text-[#c5a368]" />
            Claim-by-Claim Verification
          </h3>
          <p className="text-xs text-slate-400 mt-0.5">
            Every factual claim extracted and cross-verified independently against real-world sources.
          </p>
        </div>
        <span className="text-[10px] uppercase font-bold tracking-widest bg-[#0a0a0a] text-[#c5a368] px-3 py-1 rounded-full border border-[#c5a368]/30">
          {claims.length} Claims Identified
        </span>
      </div>

      <div className="space-y-4">
        {claims.map((item, idx) => {
          const statusBadge = getStatusBadge(item.status);
          const StatusIcon = statusBadge.icon;

          // Find linked supporting & contradicting sources
          const supportingSourcesList = sources.filter((s) => item.supportingSourceIds.includes(s.id));
          const contradictingSourcesList = sources.filter((s) => item.contradictingSourceIds.includes(s.id));

          return (
            <div
              key={item.id || idx}
              className="p-4.5 rounded-xl bg-[#0a0a0a] border border-white/5 hover:border-white/10 transition-all"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                <div className="flex items-center gap-2.5">
                  <span className="w-6 h-6 rounded-lg bg-[#c5a368]/10 text-[#c5a368] border border-[#c5a368]/30 text-xs font-bold flex items-center justify-center font-mono">
                    {idx + 1}
                  </span>
                  <span className="text-[9px] font-bold text-slate-300 uppercase tracking-widest px-2.5 py-0.5 rounded bg-[#141414] border border-white/10 flex items-center gap-1.5">
                    {getCategoryIcon(item.category)}
                    <span>{item.category}</span>
                  </span>
                </div>

                <span className={`self-start sm:self-auto text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full border ${statusBadge.bg} flex items-center gap-1.5`}>
                  <StatusIcon className="w-3.5 h-3.5" />
                  <span>{statusBadge.text}</span>
                </span>
              </div>

              {/* Claim Text */}
              <p className="text-sm sm:text-base font-semibold text-white mb-2 leading-relaxed font-serif-display">
                "{item.claim}"
              </p>

              {/* Reason */}
              <p className="text-xs text-slate-300 font-normal leading-relaxed mb-3">
                {item.reason}
              </p>

              {/* Mismatch Alert Box 1: Numerical Claim Mismatch */}
              {item.numericalMismatch && (
                <div className="mb-3 p-3 rounded-lg bg-[#c5a368]/10 border border-[#c5a368]/30 text-xs text-[#c5a368] flex items-start gap-2">
                  <AlertTriangle className="w-4 h-4 text-[#c5a368] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold uppercase tracking-wider text-[10px] block text-[#c5a368]">
                      ⚠ Numerical claim mismatch detected!
                    </span>
                    <span>
                      AI claimed <code className="bg-[#141414] px-1 py-0.5 rounded text-white border border-white/10">{item.numericalMismatch.expected}</code>, but verified source indicates <code className="bg-[#141414] px-1 py-0.5 rounded text-white border border-white/10">{item.numericalMismatch.found}</code>. {item.numericalMismatch.details}
                    </span>
                  </div>
                </div>
              )}

              {/* Mismatch Alert Box 2: Date Verification Mismatch */}
              {item.dateMismatch && (
                <div className="mb-3 p-3 rounded-lg bg-rose-500/10 border border-rose-500/30 text-xs text-rose-300 flex items-start gap-2">
                  <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold uppercase tracking-wider text-[10px] block text-rose-400">
                      🔴 Date verification mismatch detected!
                    </span>
                    <span>
                      AI stated <code className="bg-[#141414] px-1 py-0.5 rounded text-white border border-white/10">{item.dateMismatch.expected}</code>, but authoritative records confirm <code className="bg-[#141414] px-1 py-0.5 rounded text-white border border-white/10">{item.dateMismatch.found}</code>. {item.dateMismatch.details}
                    </span>
                  </div>
                </div>
              )}

              {/* Mismatch Alert Box 3: Research Paper Verification */}
              {item.researchStatus && (
                <div className={`mb-3 p-3 rounded-lg border text-xs flex items-start gap-2 ${
                  item.researchStatus.found && !item.researchStatus.overstatement
                    ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
                    : 'bg-[#c5a368]/10 border-[#c5a368]/30 text-[#c5a368]'
                }`}>
                  <BookOpen className="w-4 h-4 text-[#c5a368] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold uppercase tracking-wider text-[10px] block">
                      {item.researchStatus.found ? 'Research Paper Verified ✓' : '⚠ Research Study Could Not Be Verified'}
                    </span>
                    <span>{item.researchStatus.details}</span>
                  </div>
                </div>
              )}

              {/* Referenced Sources Footer */}
              <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-white/5 text-[11px] text-slate-400">
                <span className="font-semibold text-slate-500 uppercase tracking-wider text-[10px]">Sources:</span>
                {supportingSourcesList.length > 0 ? (
                  supportingSourcesList.map((s) => (
                    <span key={s.id} className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-mono text-[10px]">
                      ✓ {s.domain}
                    </span>
                  ))
                ) : (
                  <span className="text-slate-500 font-mono text-[10px]">No direct supporting web sources</span>
                )}

                {contradictingSourcesList.map((s) => (
                  <span key={s.id} className="px-2 py-0.5 rounded bg-rose-500/10 text-rose-400 border border-rose-500/20 font-mono text-[10px]">
                    ✗ {s.domain}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
