import React from 'react';
import { Layers, Scale, Search, CheckCircle, XCircle, Award, Info } from 'lucide-react';
import { SourceQuality } from '../types/trustai';

interface ConfidenceSignalsProps {
  evidenceCoverage: number;
  sourceAgreement: number;
  sourceCount: number;
  supportingSources: number;
  contradictingSources: number;
  sourceQuality: SourceQuality;
}

export const ConfidenceSignals: React.FC<ConfidenceSignalsProps> = ({
  evidenceCoverage,
  sourceAgreement,
  sourceCount,
  supportingSources,
  contradictingSources,
  sourceQuality,
}) => {
  return (
    <div className="bg-[#141414] border border-white/10 rounded-2xl p-6 shadow-2xl mb-6">
      <div className="flex items-center justify-between pb-4 mb-4 border-b border-white/10">
        <h3 className="font-serif-display text-base font-normal text-white flex items-center gap-2">
          <Layers className="w-4 h-4 text-[#c5a368]" />
          AI CONFIDENCE SIGNALS
        </h3>
        <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">
          Evidence Metrics & Grounding Diagnostics
        </span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5 mb-4">
        {/* Metric 1: Evidence Coverage */}
        <div className="bg-[#0a0a0a] p-3.5 rounded-xl border border-white/5 text-center flex flex-col justify-between">
          <div className="text-[10px] font-bold text-[#c5a368] uppercase tracking-widest mb-1 flex items-center justify-center gap-1">
            <Layers className="w-3.5 h-3.5 text-[#c5a368]" />
            <span>Coverage</span>
          </div>
          <div className="text-2xl font-light text-white my-1 font-serif-display">
            {evidenceCoverage}%
          </div>
          <span className="text-[10px] text-slate-400 font-medium">
            Claims backed
          </span>
        </div>

        {/* Metric 2: Source Agreement */}
        <div className="bg-[#0a0a0a] p-3.5 rounded-xl border border-white/5 text-center flex flex-col justify-between">
          <div className="text-[10px] font-bold text-[#c5a368] uppercase tracking-widest mb-1 flex items-center justify-center gap-1">
            <Scale className="w-3.5 h-3.5 text-[#c5a368]" />
            <span>Agreement</span>
          </div>
          <div className="text-2xl font-light text-white my-1 font-serif-display">
            {sourceAgreement}%
          </div>
          <span className="text-[10px] text-slate-400 font-medium">
            Sources in sync
          </span>
        </div>

        {/* Metric 3: Sources Checked */}
        <div className="bg-[#0a0a0a] p-3.5 rounded-xl border border-white/5 text-center flex flex-col justify-between">
          <div className="text-[10px] font-bold text-[#c5a368] uppercase tracking-widest mb-1 flex items-center justify-center gap-1">
            <Search className="w-3.5 h-3.5 text-[#c5a368]" />
            <span>Checked</span>
          </div>
          <div className="text-2xl font-light text-white my-1 font-serif-display">
            {sourceCount}
          </div>
          <span className="text-[10px] text-slate-400 font-medium">
            Sources analyzed
          </span>
        </div>

        {/* Metric 4: Supporting Sources */}
        <div className="bg-[#0a0a0a] p-3.5 rounded-xl border border-white/5 text-center flex flex-col justify-between">
          <div className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest mb-1 flex items-center justify-center gap-1">
            <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />
            <span>Supporting</span>
          </div>
          <div className="text-2xl font-light text-emerald-400 my-1 font-serif-display">
            {supportingSources}
          </div>
          <span className="text-[10px] text-slate-400 font-medium">
            Confirming claims
          </span>
        </div>

        {/* Metric 5: Contradicting Sources */}
        <div className="bg-[#0a0a0a] p-3.5 rounded-xl border border-white/5 text-center flex flex-col justify-between">
          <div className="text-[10px] font-bold text-rose-400 uppercase tracking-widest mb-1 flex items-center justify-center gap-1">
            <XCircle className="w-3.5 h-3.5 text-rose-400" />
            <span>Conflicting</span>
          </div>
          <div className={`text-2xl font-light my-1 font-serif-display ${contradictingSources > 0 ? 'text-rose-400' : 'text-slate-200'}`}>
            {contradictingSources}
          </div>
          <span className="text-[10px] text-slate-400 font-medium">
            Disagreeing sources
          </span>
        </div>

        {/* Metric 6: Source Quality */}
        <div className="bg-[#0a0a0a] p-3.5 rounded-xl border border-white/5 text-center flex flex-col justify-between">
          <div className="text-[10px] font-bold text-[#c5a368] uppercase tracking-widest mb-1 flex items-center justify-center gap-1">
            <Award className="w-3.5 h-3.5 text-[#c5a368]" />
            <span>Quality</span>
          </div>
          <div className="my-1">
            <span className={`text-xs font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full border ${
              sourceQuality === 'HIGH'
                ? 'bg-[#c5a368]/10 text-[#c5a368] border-[#c5a368]/30'
                : sourceQuality === 'MEDIUM'
                ? 'bg-amber-500/10 text-amber-400 border-amber-500/30'
                : 'bg-rose-500/10 text-rose-400 border-rose-500/30'
            }`}>
              {sourceQuality}
            </span>
          </div>
          <span className="text-[10px] text-slate-400 font-medium">
            Publisher authority
          </span>
        </div>
      </div>

      {/* Perplexity note (as required by Prompt Rule 27) */}
      <div className="bg-[#0a0a0a] p-3 rounded-xl border border-white/5 text-[11px] text-slate-400 flex items-center gap-2">
        <Info className="w-4 h-4 text-[#c5a368] shrink-0" />
        <span>
          <strong className="text-slate-200">Perplexity status:</strong> Token-level perplexity unavailable for this model API. Confidence is calculated using legitimate evidence coverage, multi-source agreement, and contradiction detection signals.
        </span>
      </div>
    </div>
  );
};
