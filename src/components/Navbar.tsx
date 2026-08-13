import React from 'react';
import { ShieldCheck, History, BookOpen, RefreshCw } from 'lucide-react';

interface NavbarProps {
  onOpenHistory: () => void;
  onOpenHowItWorks: () => void;
  onReset: () => void;
  hasResult: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenHistory,
  onOpenHowItWorks,
  onReset,
  hasResult,
}) => {
  return (
    <header className="sticky top-0 z-40 bg-[#0a0a0a]/95 backdrop-blur-md border-b border-white/10 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand Logo */}
        <button
          onClick={onReset}
          className="flex items-center gap-3 text-left group focus:outline-none"
        >
          <div className="w-9 h-9 rounded-xl bg-[#c5a368]/20 border border-[#c5a368]/40 p-0.5 shadow-md group-hover:border-[#c5a368] transition-colors flex items-center justify-center">
            <ShieldCheck className="w-5 h-5 text-[#c5a368]" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-serif-display font-light text-xl tracking-tight text-white group-hover:text-[#c5a368] transition-colors">
                TRUST<span className="italic font-normal text-[#c5a368]">AI</span>
              </span>
              <span className="text-[9px] uppercase tracking-[0.2em] font-bold px-1.5 py-0.5 rounded bg-[#c5a368]/10 text-[#c5a368] border border-[#c5a368]/30">
                v1.0
              </span>
            </div>
            <p className="text-[10px] uppercase tracking-widest text-slate-400 font-medium hidden sm:block">
              Evidence Confidence Labeler
            </p>
          </div>
        </button>

        {/* Action Buttons */}
        <div className="flex items-center gap-2 sm:gap-3">
          {hasResult && (
            <button
              onClick={onReset}
              className="px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-300 hover:text-white bg-[#141414] hover:bg-[#1a1a1a] border border-white/10 rounded-lg transition-all flex items-center gap-1.5"
            >
              <RefreshCw className="w-3.5 h-3.5 text-[#c5a368]" />
              <span className="hidden sm:inline">New Analysis</span>
            </button>
          )}

          <button
            onClick={onOpenHowItWorks}
            className="px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-300 hover:text-white bg-[#141414] hover:bg-[#1a1a1a] border border-white/10 rounded-lg transition-all flex items-center gap-1.5"
          >
            <BookOpen className="w-3.5 h-3.5 text-[#c5a368]" />
            <span>How It Works</span>
          </button>

          <button
            onClick={onOpenHistory}
            className="px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.15em] text-black bg-[#c5a368] hover:bg-white border border-[#c5a368] rounded-lg shadow-sm transition-all flex items-center gap-1.5"
          >
            <History className="w-3.5 h-3.5 text-black" />
            <span>History</span>
          </button>
        </div>
      </div>
    </header>
  );
};

