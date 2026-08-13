import React, { useState } from 'react';
import { Terminal, ChevronDown, ChevronRight, Activity, CheckCircle, AlertTriangle, XCircle } from 'lucide-react';
import { DebugInfo } from '../types/trustai';

interface DebugPanelProps {
  debugInfo?: DebugInfo;
}

export const DebugPanel: React.FC<DebugPanelProps> = ({ debugInfo }) => {
  const [isOpen, setIsOpen] = useState(false);

  if (!debugInfo) return null;

  const isSuccess = debugInfo.geminiRequestStatus === 'SUCCESS';
  const is429 = debugInfo.geminiRequestStatus === '429_RATE_LIMITED';

  return (
    <div className="bg-[#0f0f0f] border border-amber-500/30 rounded-2xl p-4 shadow-2xl mb-6 text-xs font-mono">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between text-left focus:outline-none"
      >
        <div className="flex items-center gap-2">
          <Terminal className="w-4 h-4 text-amber-400" />
          <span className="font-bold text-amber-400 uppercase tracking-widest text-[11px]">
            ⚡ DEBUG & DIAGNOSTICS PANEL (DEVELOPMENT MODE)
          </span>
          <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
            isSuccess
              ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
              : is429
              ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
              : 'bg-rose-500/20 text-rose-400 border border-rose-500/30'
          }`}>
            {debugInfo.geminiRequestStatus}
          </span>
        </div>

        <div className="flex items-center gap-2 text-slate-400">
          <span className="text-[10px] uppercase tracking-wider font-semibold">
            Score: {debugInfo.finalScore}/100 ({debugInfo.finalVerificationStatus})
          </span>
          {isOpen ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
        </div>
      </button>

      {isOpen && (
        <div className="mt-4 pt-4 border-t border-slate-800 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 text-slate-300">
          <div className="bg-[#161616] p-3 rounded-lg border border-slate-800">
            <span className="text-slate-500 text-[10px] block uppercase font-bold mb-1">
              GEMINI REQUEST
            </span>
            <div className="space-y-1">
              <div><span className="text-slate-400">Status:</span> <span className={isSuccess ? 'text-emerald-400 font-bold' : 'text-amber-400 font-bold'}>{debugInfo.geminiRequestStatus}</span></div>
              <div><span className="text-slate-400">Response:</span> {debugInfo.geminiResponseStatus}</div>
              <div><span className="text-slate-400">Model:</span> <span className="text-amber-300">{debugInfo.model}</span></div>
            </div>
          </div>

          <div className="bg-[#161616] p-3 rounded-lg border border-slate-800">
            <span className="text-slate-500 text-[10px] block uppercase font-bold mb-1">
              SEARCH GROUNDING
            </span>
            <div className="space-y-1">
              <div><span className="text-slate-400">Grounding Enabled:</span> <span className="text-emerald-400 font-bold">{debugInfo.groundingEnabled ? 'TRUE' : 'FALSE'}</span></div>
              <div><span className="text-slate-400">Grounding Chunks:</span> <span className="text-amber-300 font-bold">{debugInfo.groundingChunksCount}</span></div>
              <div><span className="text-slate-400">Sources Extracted:</span> <span className="text-amber-300 font-bold">{debugInfo.sourcesExtracted}</span></div>
            </div>
          </div>

          <div className="bg-[#161616] p-3 rounded-lg border border-slate-800">
            <span className="text-slate-500 text-[10px] block uppercase font-bold mb-1">
              CLAIMS & VERIFICATION
            </span>
            <div className="space-y-1">
              <div><span className="text-slate-400">Claims Extracted:</span> {debugInfo.claimsExtracted}</div>
              <div><span className="text-slate-400">Supported:</span> <span className="text-emerald-400 font-bold">{debugInfo.supportingClaims}</span> | <span className="text-amber-400">Partial: {debugInfo.partialClaims}</span></div>
              <div><span className="text-slate-400">Contradicted:</span> <span className="text-rose-400 font-bold">{debugInfo.contradictedClaims}</span> | <span className="text-slate-400">Unsupported: {debugInfo.unsupportedClaims}</span></div>
            </div>
          </div>

          <div className="col-span-1 md:col-span-2 lg:col-span-3 bg-[#161616] p-3 rounded-lg border border-slate-800 flex items-center justify-between">
            <div>
              <span className="text-slate-500 text-[10px] block uppercase font-bold">
                DETERMINISTIC SCORE OUTPUT
              </span>
              <span className="text-xl font-bold text-white">
                {debugInfo.finalScore} / 100
              </span>
              <span className="text-xs text-amber-400 ml-2 font-semibold">
                [{debugInfo.finalVerificationStatus}]
              </span>
            </div>
            <div className="text-right text-[11px] text-slate-400 max-w-xs">
              Query: "{debugInfo.question}"
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
