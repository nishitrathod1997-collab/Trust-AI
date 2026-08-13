import React, { useEffect, useState } from 'react';
import { CheckCircle2, Loader2, Circle, Sparkles, ShieldCheck } from 'lucide-react';

interface AnalysisProgressProps {
  question: string;
}

interface Step {
  id: number;
  label: string;
  status: 'pending' | 'loading' | 'completed';
}

export const AnalysisProgress: React.FC<AnalysisProgressProps> = ({ question }) => {
  const [steps, setSteps] = useState<Step[]>([
    { id: 1, label: 'Generating AI answer', status: 'loading' },
    { id: 2, label: 'Extracting factual claims', status: 'pending' },
    { id: 3, label: 'Searching for evidence', status: 'pending' },
    { id: 4, label: 'Cross-verifying sources', status: 'pending' },
    { id: 5, label: 'Detecting contradictions', status: 'pending' },
    { id: 6, label: 'Calculating reliability score', status: 'pending' },
  ]);

  useEffect(() => {
    const timeouts: NodeJS.Timeout[] = [];

    // Simulate progress sequence through analysis stages
    timeouts.push(
      setTimeout(() => {
        setSteps((prev) =>
          prev.map((s) =>
            s.id === 1 ? { ...s, status: 'completed' } : s.id === 2 ? { ...s, status: 'loading' } : s
          )
        );
      }, 700)
    );

    timeouts.push(
      setTimeout(() => {
        setSteps((prev) =>
          prev.map((s) =>
            s.id === 2 ? { ...s, status: 'completed' } : s.id === 3 ? { ...s, status: 'loading' } : s
          )
        );
      }, 1500)
    );

    timeouts.push(
      setTimeout(() => {
        setSteps((prev) =>
          prev.map((s) =>
            s.id === 3 ? { ...s, status: 'completed' } : s.id === 4 ? { ...s, status: 'loading' } : s
          )
        );
      }, 2500)
    );

    timeouts.push(
      setTimeout(() => {
        setSteps((prev) =>
          prev.map((s) =>
            s.id === 4 ? { ...s, status: 'completed' } : s.id === 5 ? { ...s, status: 'loading' } : s
          )
        );
      }, 3400)
    );

    timeouts.push(
      setTimeout(() => {
        setSteps((prev) =>
          prev.map((s) =>
            s.id === 5 ? { ...s, status: 'completed' } : s.id === 6 ? { ...s, status: 'loading' } : s
          )
        );
      }, 4200)
    );

    return () => timeouts.forEach((t) => clearTimeout(t));
  }, []);

  return (
    <div className="w-full max-w-3xl mx-auto my-8 px-4">
      <div className="bg-[#141414] border border-white/10 rounded-2xl p-6 shadow-2xl relative overflow-hidden">
        {/* Glow effect */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-[#c5a368]/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="flex items-center gap-3 mb-6 pb-4 border-b border-white/10">
          <div className="w-10 h-10 rounded-xl bg-[#c5a368]/10 border border-[#c5a368]/30 flex items-center justify-center shrink-0">
            <Sparkles className="w-5 h-5 text-[#c5a368] animate-spin" />
          </div>
          <div>
            <h3 className="font-serif-display text-lg font-normal text-white flex items-center gap-2">
              Analyzing Reliability & Discovering Evidence
            </h3>
            <p className="text-xs text-slate-400 truncate max-w-xl">
              Query: <span className="text-slate-200 italic font-medium">"{question}"</span>
            </p>
          </div>
        </div>

        {/* Steps List */}
        <div className="space-y-3.5">
          {steps.map((step) => (
            <div
              key={step.id}
              className={`flex items-center justify-between p-3.5 rounded-xl transition-all ${
                step.status === 'loading'
                  ? 'bg-[#c5a368]/10 border border-[#c5a368]/40'
                  : step.status === 'completed'
                  ? 'bg-[#1c1c1c] border border-white/5'
                  : 'opacity-40 bg-[#101010]'
              }`}
            >
              <div className="flex items-center gap-3">
                {step.status === 'completed' && (
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                )}
                {step.status === 'loading' && (
                  <Loader2 className="w-5 h-5 text-[#c5a368] animate-spin shrink-0" />
                )}
                {step.status === 'pending' && (
                  <Circle className="w-5 h-5 text-slate-600 shrink-0" />
                )}

                <span
                  className={`text-xs sm:text-sm font-medium ${
                    step.status === 'completed'
                      ? 'text-slate-200'
                      : step.status === 'loading'
                      ? 'text-[#c5a368] font-bold'
                      : 'text-slate-500'
                  }`}
                >
                  {step.label}
                </span>
              </div>

              <span className="text-[10px] uppercase font-mono tracking-wider">
                {step.status === 'completed' && (
                  <span className="text-emerald-400 font-bold">Completed ✓</span>
                )}
                {step.status === 'loading' && (
                  <span className="text-[#c5a368] font-bold animate-pulse">In Progress...</span>
                )}
                {step.status === 'pending' && (
                  <span className="text-slate-600">Pending</span>
                )}
              </span>
            </div>
          ))}
        </div>

        <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between text-xs text-slate-400">
          <span className="flex items-center gap-1.5 text-slate-300">
            <ShieldCheck className="w-4 h-4 text-[#c5a368]" />
            Real-time web search grounding enabled
          </span>
          <span className="text-[10px] uppercase tracking-widest text-slate-500 font-mono">
            Gemini 3.6 Flash Engine
          </span>
        </div>
      </div>
    </div>
  );
};
