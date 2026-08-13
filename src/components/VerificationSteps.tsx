import React from 'react';
import { CheckCircle2, AlertTriangle, XCircle, ShieldCheck } from 'lucide-react';
import { VerificationStep } from '../types/trustai';

interface VerificationStepsProps {
  steps?: VerificationStep[];
}

export const VerificationSteps: React.FC<VerificationStepsProps> = ({ steps }) => {
  if (!steps || steps.length === 0) return null;

  return (
    <div className="bg-[#141414] border border-white/10 rounded-2xl p-6 shadow-2xl mb-6">
      <div className="flex items-center justify-between pb-4 mb-4 border-b border-white/10">
        <div>
          <span className="text-[10px] font-bold text-[#c5a368] uppercase tracking-[0.25em] block">
            TRANSPARENT AUDIT TRAIL
          </span>
          <h3 className="font-serif-display text-lg font-normal text-white flex items-center gap-2">
            <ShieldCheck className="w-4.5 h-4.5 text-[#c5a368]" />
            How Was This Verified?
          </h3>
          <p className="text-xs text-slate-400 mt-0.5">
            Step-by-step verification process executed by the backend TrustAI engine.
          </p>
        </div>
        <span className="text-[10px] uppercase font-bold tracking-widest bg-[#0a0a0a] text-[#c5a368] px-3 py-1 rounded-full border border-[#c5a368]/30">
          {steps.length} Steps Executed
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
        {steps.map((step) => {
          const isComplete = step.status === 'COMPLETE';
          const isWarning = step.status === 'WARNING';

          return (
            <div
              key={step.stepNumber}
              className={`p-3.5 rounded-xl bg-[#0a0a0a] border flex flex-col justify-between transition-all ${
                isComplete
                  ? 'border-emerald-500/20'
                  : isWarning
                  ? 'border-[#c5a368]/30'
                  : 'border-rose-500/30'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <span className="text-[10px] font-mono font-bold text-[#c5a368] bg-[#141414] px-2 py-0.5 rounded border border-white/10">
                    Step {step.stepNumber}
                  </span>
                  {isComplete ? (
                    <span className="text-emerald-400 text-xs flex items-center gap-1 font-bold">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>✓ Passed</span>
                    </span>
                  ) : isWarning ? (
                    <span className="text-[#c5a368] text-xs flex items-center gap-1 font-bold">
                      <AlertTriangle className="w-3.5 h-3.5" />
                      <span>⚠ Warning</span>
                    </span>
                  ) : (
                    <span className="text-rose-400 text-xs flex items-center gap-1 font-bold">
                      <XCircle className="w-3.5 h-3.5" />
                      <span>✗ Failed</span>
                    </span>
                  )}
                </div>

                <h4 className="font-serif-display text-sm font-semibold text-white mb-1">
                  {step.title}
                </h4>
                <p className="text-xs text-slate-300 leading-relaxed font-normal">
                  {step.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
