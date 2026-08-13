import React from 'react';
import { X, ShieldCheck, Search, Layers, Scale, CheckCircle2 } from 'lucide-react';

interface HowItWorksModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const HowItWorksModal: React.FC<HowItWorksModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const steps = [
    { num: '01', title: 'User Question Submission', desc: 'User submits any natural language question without needing manual paper uploads.' },
    { num: '02', title: 'Initial Answer Generation', desc: 'Gemini generates a comprehensive initial response to the prompt.' },
    { num: '03', title: 'Factual Claim Extraction', desc: 'Breaks down the generated answer into distinct, testable factual assertions.' },
    { num: '04', title: 'Targeted Search Query Formulation', desc: 'Constructs targeted web search queries for each extracted claim.' },
    { num: '05', title: 'Automatic Evidence Discovery', desc: 'Retrieves real-time web search grounding results across authoritative domains.' },
    { num: '06', title: 'Multi-Source Retrieval', desc: 'Gathers multiple independent sources per claim to avoid single-source reliance.' },
    { num: '07', title: 'Domain & Source Quality Analysis', desc: 'Evaluates publisher authority (.gov, .edu, academic papers, official docs vs blogs).' },
    { num: '08', title: 'Claim-by-Claim Verification', desc: 'Evaluates each source against individual extracted claims independently.' },
    { num: '09', title: 'Exact Number Mismatch Checking', desc: 'Detects statistics, percentages, and numerical distortions (e.g. 37% vs 10-15%).' },
    { num: '10', title: 'Date & Entity Verification', desc: 'Verifies founding dates, historical events, named entities, and research paper citations.' },
    { num: '11', title: 'Contradiction & Conflict Detection', desc: 'Identifies discrepancies where credible sources report conflicting data.' },
    { num: '12', title: 'Evidence Coverage Calculation', desc: 'Calculates the exact percentage of claims backed by verified evidence.' },
    { num: '13', title: 'Source Agreement Index', desc: 'Computes multi-source agreement ratio while weighting source quality.' },
    { num: '14', title: 'Deterministic Reliability Score', desc: 'Backend code calculates score (0-100) and maps to CERTAIN, UNCERTAIN, or NEEDS VERIFICATION.' },
    { num: '15', title: 'Human-Readable Decision Summary', desc: 'Provides transparent "Why Trust" and "Why Not Trust" explanations.' },
  ];

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-[#0a0a0a] border border-white/10 rounded-2xl max-w-3xl w-full max-h-[90vh] flex flex-col shadow-2xl overflow-hidden animate-in fade-in duration-200">
        {/* Modal Header */}
        <div className="p-5 border-b border-white/10 flex items-center justify-between bg-[#141414]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#c5a368]/10 border border-[#c5a368]/30 flex items-center justify-center text-[#c5a368]">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-serif-display text-xl font-normal text-white">TrustAI Analysis Workflow</h3>
              <p className="text-[10px] uppercase tracking-widest text-[#c5a368]">15-Step Automatic Evidence Discovery & Verification Engine</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-[#202020] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Content */}
        <div className="p-6 overflow-y-auto space-y-3">
          {steps.map((step) => (
            <div
              key={step.num}
              className="p-3.5 rounded-xl bg-[#141414] border border-white/5 flex items-start gap-3.5"
            >
              <span className="font-mono text-xs font-bold text-[#c5a368] bg-[#c5a368]/10 border border-[#c5a368]/30 px-2 py-1 rounded shrink-0">
                {step.num}
              </span>
              <div>
                <h4 className="font-serif-display text-sm font-medium text-white mb-0.5">
                  {step.title}
                </h4>
                <p className="text-xs text-slate-300 font-normal leading-relaxed">
                  {step.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Modal Footer */}
        <div className="p-4 border-t border-white/10 bg-[#141414] text-center">
          <button
            onClick={onClose}
            className="px-6 py-2 bg-[#c5a368] hover:bg-white text-black rounded-xl text-xs font-bold uppercase tracking-widest shadow transition-all"
          >
            Got It
          </button>
        </div>
      </div>
    </div>
  );
};
