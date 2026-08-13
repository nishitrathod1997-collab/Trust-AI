import React from 'react';
import { ShieldCheck, AlertTriangle, AlertOctagon } from 'lucide-react';

interface VerificationRecommendationProps {
  score: number;
  recommendationText: string;
}

export const VerificationRecommendation: React.FC<VerificationRecommendationProps> = ({
  score,
  recommendationText,
}) => {
  const isHigh = score >= 90;
  const isMedium = score >= 70 && score < 90;

  return (
    <div
      className={`p-5 rounded-2xl border shadow-2xl mb-6 flex items-start gap-4 ${
        isHigh
          ? 'bg-[#141414] border-emerald-500/30 text-emerald-200'
          : isMedium
          ? 'bg-[#141414] border-[#c5a368]/30 text-[#c5a368]'
          : 'bg-[#141414] border-rose-500/30 text-rose-200'
      }`}
    >
      <div
        className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border ${
          isHigh
            ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400'
            : isMedium
            ? 'bg-[#c5a368]/10 border-[#c5a368]/30 text-[#c5a368]'
            : 'bg-rose-500/10 border-rose-500/20 text-rose-400'
        }`}
      >
        {isHigh ? (
          <ShieldCheck className="w-5 h-5" />
        ) : isMedium ? (
          <AlertTriangle className="w-5 h-5" />
        ) : (
          <AlertOctagon className="w-5 h-5" />
        )}
      </div>

      <div>
        <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] mb-1">
          VERIFICATION RECOMMENDATION
        </h4>
        <p className="text-xs sm:text-sm font-normal leading-relaxed text-slate-200">
          {recommendationText}
        </p>
      </div>
    </div>
  );
};
