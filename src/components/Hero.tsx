import React from 'react';
import { ShieldAlert, Search, Layers, Scale } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <div className="text-center pt-8 pb-6 px-4 sm:px-6">
      <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#c5a368]/10 border border-[#c5a368]/30 text-[#c5a368] text-xs font-semibold mb-6 shadow-sm uppercase tracking-wider">
        <ShieldAlert className="w-4 h-4 text-[#c5a368]" />
        <span>Don't just ask AI for an answer. Ask AI why you should trust it.</span>
      </div>

      <h1 className="font-serif-display text-4xl sm:text-6xl lg:text-7xl font-light text-white tracking-tight leading-[1.1] max-w-4xl mx-auto mb-6">
        Can you trust this <span className="italic text-[#c5a368] font-normal">AI answer?</span>
      </h1>

      <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto font-normal leading-relaxed mb-8 border-l border-[#c5a368] pl-6 text-left sm:text-center sm:border-l-0 sm:pl-0">
        TrustAI automatically discovers real-world evidence, cross-verifies independent sources, detects subtle factual contradictions, and explicitly labels whether an answer is <span className="text-emerald-400 font-semibold">Certain</span>, <span className="text-[#c5a368] font-semibold">Uncertain</span>, or <span className="text-rose-400 font-semibold">Needs Verification</span>.
      </p>

      {/* Value prop badges */}
      <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-6 text-xs text-slate-400 font-medium max-w-3xl mx-auto pt-4 border-t border-white/10">
        <div className="flex items-center gap-1.5">
          <Search className="w-3.5 h-3.5 text-[#c5a368]" />
          <span className="uppercase tracking-wider text-[11px]">Automatic Evidence Discovery</span>
        </div>
        <div className="w-1 h-1 rounded-full bg-[#c5a368]/40 hidden sm:block"></div>
        <div className="flex items-center gap-1.5">
          <Layers className="w-3.5 h-3.5 text-[#c5a368]" />
          <span className="uppercase tracking-wider text-[11px]">Claim-by-Claim Verification</span>
        </div>
        <div className="w-1 h-1 rounded-full bg-[#c5a368]/40 hidden sm:block"></div>
        <div className="flex items-center gap-1.5">
          <Scale className="w-3.5 h-3.5 text-[#c5a368]" />
          <span className="uppercase tracking-wider text-[11px]">Disagreement Detection</span>
        </div>
      </div>
    </div>
  );
};

