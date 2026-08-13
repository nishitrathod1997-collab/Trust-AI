import React from 'react';
import { AlertTriangle, CheckCircle2, ShieldAlert } from 'lucide-react';
import { Contradiction } from '../types/trustai';

interface ContradictionAlertProps {
  contradictions: Contradiction[];
  sourcesCount?: number;
}

export const ContradictionAlert: React.FC<ContradictionAlertProps> = ({ contradictions, sourcesCount = 0 }) => {
  if (sourcesCount === 0) {
    return (
      <div className="bg-[#141414] border border-slate-700/50 rounded-2xl p-4 shadow-2xl mb-6 flex items-center gap-3">
        <div className="w-9 h-9 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center text-slate-400 shrink-0">
          <ShieldAlert className="w-5 h-5 text-slate-400" />
        </div>
        <div>
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300">
            ⚪ Contradiction Audit: Not Verified
          </h4>
          <p className="text-xs text-slate-400 font-normal mt-0.5">
            No independent web sources were retrieved, so cross-source contradiction auditing could not be completed.
          </p>
        </div>
      </div>
    );
  }

  if (contradictions.length === 0) {
    return (
      <div className="bg-[#141414] border border-emerald-500/30 rounded-2xl p-4 shadow-2xl mb-6 flex items-center gap-3">
        <div className="w-9 h-9 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 shrink-0">
          <CheckCircle2 className="w-5 h-5" />
        </div>
        <div>
          <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-400">
            ✓ No significant contradictions detected.
          </h4>
          <p className="text-xs text-slate-300 font-normal mt-0.5">
            Retrieved independent sources demonstrate consistent factual alignment across primary assertions.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#141414] border border-[#c5a368]/40 rounded-2xl p-5 shadow-2xl mb-6">
      <div className="flex items-center gap-3 mb-3 pb-3 border-b border-white/10">
        <div className="w-9 h-9 rounded-xl bg-[#c5a368]/10 border border-[#c5a368]/30 flex items-center justify-center text-[#c5a368] shrink-0">
          <ShieldAlert className="w-5 h-5 text-[#c5a368]" />
        </div>
        <div>
          <h4 className="text-xs font-bold text-[#c5a368] uppercase tracking-[0.2em]">
            ⚠ CONFLICTING EVIDENCE DETECTED ({contradictions.length})
          </h4>
          <p className="text-xs text-slate-300 font-normal">
            Multiple independent sources disagree or report conflicting measurements/facts.
          </p>
        </div>
      </div>

      <div className="space-y-3">
        {contradictions.map((item, idx) => (
          <div
            key={item.id || idx}
            className="p-3.5 rounded-xl bg-[#0a0a0a] border border-[#c5a368]/20 text-xs text-slate-200"
          >
            <div className="flex items-center justify-between mb-1.5">
              <span className="font-semibold text-[#c5a368] flex items-center gap-1.5">
                <AlertTriangle className="w-3.5 h-3.5 text-[#c5a368]" />
                Conflict: "{item.claimText}"
              </span>
              <span className="text-[9px] uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-[#141414] text-[#c5a368] border border-[#c5a368]/30">
                {item.severity} Severity
              </span>
            </div>

            <p className="text-slate-300 mb-2 leading-relaxed font-normal">
              {item.description}
            </p>

            <div className="flex items-center gap-2 text-[10px] font-mono text-slate-400">
              <span className="px-2 py-0.5 bg-[#141414] rounded border border-white/10 text-slate-200">
                {item.sourceAName}
              </span>
              <span className="text-[#c5a368] font-bold">vs</span>
              <span className="px-2 py-0.5 bg-[#141414] rounded border border-white/10 text-slate-200">
                {item.sourceBName}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
