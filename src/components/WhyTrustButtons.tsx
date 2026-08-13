import React, { useState } from 'react';
import { ThumbsUp, ThumbsDown, ChevronDown, ChevronUp, ShieldCheck, AlertTriangle } from 'lucide-react';

interface WhyTrustButtonsProps {
  whyTrust: string;
  whyNotTrust: string;
}

export const WhyTrustButtons: React.FC<WhyTrustButtonsProps> = ({
  whyTrust,
  whyNotTrust,
}) => {
  const [openSection, setOpenSection] = useState<'trust' | 'notTrust' | null>(null);

  const toggleSection = (section: 'trust' | 'notTrust') => {
    setOpenSection((prev) => (prev === section ? null : section));
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
      {/* Why Should I Trust This? */}
      <div className="bg-[#141414] border border-white/10 rounded-2xl overflow-hidden shadow-2xl transition-all">
        <button
          onClick={() => toggleSection('trust')}
          className="w-full p-4 flex items-center justify-between text-left hover:bg-[#1a1a1a] transition-colors"
        >
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
              <ThumbsUp className="w-4 h-4" />
            </div>
            <div>
              <span className="text-sm font-bold text-white block">
                Why should I trust this?
              </span>
              <span className="text-[10px] uppercase font-bold tracking-widest text-emerald-400">
                Positive verification signals
              </span>
            </div>
          </div>

          {openSection === 'trust' ? (
            <ChevronUp className="w-5 h-5 text-slate-400" />
          ) : (
            <ChevronDown className="w-5 h-5 text-slate-400" />
          )}
        </button>

        {openSection === 'trust' && (
          <div className="p-4 pt-3 border-t border-white/5 bg-[#0a0a0a] text-xs text-slate-200 leading-relaxed">
            <div className="flex gap-2.5">
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <p className="font-normal">{whyTrust}</p>
            </div>
          </div>
        )}
      </div>

      {/* Why Shouldn't I Trust This? */}
      <div className="bg-[#141414] border border-white/10 rounded-2xl overflow-hidden shadow-2xl transition-all">
        <button
          onClick={() => toggleSection('notTrust')}
          className="w-full p-4 flex items-center justify-between text-left hover:bg-[#1a1a1a] transition-colors"
        >
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-[#c5a368]/10 border border-[#c5a368]/30 flex items-center justify-center text-[#c5a368]">
              <ThumbsDown className="w-4 h-4" />
            </div>
            <div>
              <span className="text-sm font-bold text-white block">
                Why shouldn't I trust this?
              </span>
              <span className="text-[10px] uppercase font-bold tracking-widest text-[#c5a368]">
                Risk factors & missing evidence
              </span>
            </div>
          </div>

          {openSection === 'notTrust' ? (
            <ChevronUp className="w-5 h-5 text-slate-400" />
          ) : (
            <ChevronDown className="w-5 h-5 text-slate-400" />
          )}
        </button>

        {openSection === 'notTrust' && (
          <div className="p-4 pt-3 border-t border-white/5 bg-[#0a0a0a] text-xs text-slate-200 leading-relaxed">
            <div className="flex gap-2.5">
              <AlertTriangle className="w-4 h-4 text-[#c5a368] shrink-0 mt-0.5" />
              <p className="font-normal">{whyNotTrust}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
