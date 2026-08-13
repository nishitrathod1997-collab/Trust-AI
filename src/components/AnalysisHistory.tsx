import React from 'react';
import { X, History, Trash2, ArrowRight, ShieldCheck, AlertTriangle, AlertOctagon } from 'lucide-react';
import { AnalysisResult } from '../types/trustai';

interface AnalysisHistoryProps {
  isOpen: boolean;
  onClose: () => void;
  history: AnalysisResult[];
  onSelectResult: (result: AnalysisResult) => void;
  onClearHistory: () => void;
}

export const AnalysisHistory: React.FC<AnalysisHistoryProps> = ({
  isOpen,
  onClose,
  history,
  onSelectResult,
  onClearHistory,
}) => {
  if (!isOpen) return null;

  const getLabelBadge = (label: string) => {
    switch (label) {
      case 'CERTAIN':
        return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30';
      case 'UNCERTAIN':
        return 'bg-[#c5a368]/10 text-[#c5a368] border-[#c5a368]/30';
      case 'NEEDS VERIFICATION':
      default:
        return 'bg-rose-500/10 text-rose-400 border-rose-500/30';
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/80 backdrop-blur-md flex justify-end">
      <div className="w-full max-w-md bg-[#0a0a0a] border-l border-white/10 h-full flex flex-col shadow-2xl animate-in slide-in-from-right duration-300">
        {/* Drawer Header */}
        <div className="p-5 border-b border-white/10 flex items-center justify-between bg-[#141414]">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-[#c5a368]/10 border border-[#c5a368]/30 flex items-center justify-center text-[#c5a368]">
              <History className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-serif-display text-base font-normal text-white">Analysis History</h3>
              <p className="text-[10px] uppercase tracking-widest text-slate-400">Saved in browser localStorage</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-[#202020] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* History List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {history.length === 0 ? (
            <div className="text-center py-12 text-slate-500">
              <History className="w-10 h-10 mx-auto mb-2 text-[#c5a368]/30" />
              <p className="text-sm font-medium text-slate-300">No previous analyses found</p>
              <p className="text-xs text-slate-500 mt-1">
                Your analyzed questions will automatically save here.
              </p>
            </div>
          ) : (
            history.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  onSelectResult(item);
                  onClose();
                }}
                className="w-full p-4 rounded-xl bg-[#141414] border border-white/5 hover:border-[#c5a368]/40 text-left transition-all group flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="font-serif-display text-sm font-medium text-white line-clamp-1 group-hover:text-[#c5a368] transition-colors">
                      "{item.question}"
                    </span>
                    <span className={`text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded border ${getLabelBadge(item.reliabilityLabel)}`}>
                      {item.reliabilityScore}/100
                    </span>
                  </div>

                  <p className="text-xs text-slate-400 line-clamp-2 mb-3 font-normal leading-relaxed">
                    {item.answer}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-white/5 text-[10px] font-mono text-slate-500">
                  <span>{new Date(item.timestamp).toLocaleDateString()} {new Date(item.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                  <span className="text-[#c5a368] font-bold uppercase tracking-wider group-hover:translate-x-1 transition-transform flex items-center gap-1">
                    Reopen <ArrowRight className="w-3 h-3" />
                  </span>
                </div>
              </button>
            ))
          )}
        </div>

        {/* Drawer Footer */}
        {history.length > 0 && (
          <div className="p-4 border-t border-white/10 bg-[#141414] flex items-center justify-between">
            <span className="text-[10px] uppercase tracking-widest text-slate-400 font-bold">
              {history.length} Saved Item{history.length > 1 ? 's' : ''}
            </span>
            <button
              onClick={onClearHistory}
              className="px-3.5 py-1.5 bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 rounded-lg text-xs font-bold uppercase tracking-wider border border-rose-500/30 transition-colors flex items-center gap-1.5"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Clear History</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
