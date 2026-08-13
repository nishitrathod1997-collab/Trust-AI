import React from 'react';
import { ShieldCheck, AlertTriangle, AlertOctagon, HelpCircle } from 'lucide-react';
import { ReliabilityLabel } from '../types/trustai';

interface ReliabilityScoreProps {
  score: number;
  label: ReliabilityLabel;
  reason: string;
}

export const ReliabilityScore: React.FC<ReliabilityScoreProps> = ({
  score,
  label,
  reason,
}) => {
  // Label color configurations
  const getBadgeConfig = () => {
    switch (label) {
      case 'CERTAIN':
        return {
          bg: 'bg-emerald-500/10',
          border: 'border-emerald-500/30',
          text: 'text-emerald-400',
          icon: ShieldCheck,
          accentBg: 'from-emerald-500 to-teal-400',
          gaugeColor: '#c5a368', // gold primary gauge color for top reliability
          badgeText: '🟢 CERTAIN',
        };
      case 'UNCERTAIN':
        return {
          bg: 'bg-[#c5a368]/10',
          border: 'border-[#c5a368]/30',
          text: 'text-[#c5a368]',
          icon: AlertTriangle,
          accentBg: 'from-[#c5a368] to-amber-500',
          gaugeColor: '#c5a368', // gold/amber
          badgeText: '🟡 UNCERTAIN',
        };
      case 'NEEDS VERIFICATION':
      default:
        return {
          bg: 'bg-rose-500/10',
          border: 'border-rose-500/30',
          text: 'text-rose-400',
          icon: AlertOctagon,
          accentBg: 'from-rose-500 to-red-400',
          gaugeColor: '#f43f5e', // rose
          badgeText: '🔴 NEEDS VERIFICATION',
        };
    }
  };

  const config = getBadgeConfig();
  const IconComponent = config.icon;

  return (
    <div className="p-6 rounded-2xl border border-white/10 bg-[#141414] backdrop-blur-sm shadow-2xl mb-6">
      <div className="flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Score Radial/Meter Box */}
        <div className="flex items-center gap-5">
          <div className="relative w-24 h-24 flex items-center justify-center shrink-0">
            {/* SVG Circular Ring Gauge */}
            <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
              <path
                className="text-[#1c1c1c]"
                strokeWidth="3.5"
                stroke="currentColor"
                fill="none"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
              <path
                strokeWidth="3.5"
                strokeDasharray={`${score}, 100`}
                strokeLinecap="round"
                stroke={config.gaugeColor}
                fill="none"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                className="transition-all duration-1000 ease-out"
              />
            </svg>

            <div className="absolute text-center flex flex-col items-center justify-center">
              <span className="text-2xl font-black text-white tracking-tight leading-none">
                {score}
              </span>
              <span className="text-[9px] text-[#c5a368] font-bold uppercase tracking-widest mt-0.5">
                / 100
              </span>
            </div>
          </div>

          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <span className={`px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-[0.2em] border ${config.border} ${config.bg} ${config.text} flex items-center gap-1.5 shadow-sm`}>
                <IconComponent className="w-3.5 h-3.5" />
                <span>{config.badgeText}</span>
              </span>
            </div>
            <h3 className="font-serif-display text-xl font-normal text-white tracking-tight">
              Reliability Score
            </h3>
            <p className="text-xs text-slate-300 font-normal mt-0.5 max-w-sm">
              Deterministic calculation based on claim support, source authority, and cross-verification agreement.
            </p>
          </div>
        </div>

        {/* Reason summary box */}
        <div className="w-full md:w-auto md:max-w-md bg-[#0a0a0a] p-4 rounded-xl border border-white/5 text-xs">
          <span className="text-[10px] font-bold text-[#c5a368] uppercase tracking-[0.25em] block mb-1 flex items-center gap-1.5">
            <HelpCircle className="w-3.5 h-3.5 text-[#c5a368]" />
            WHY THIS SCORE?
          </span>
          <p className="text-slate-200 leading-relaxed font-normal">
            "{reason}"
          </p>
        </div>
      </div>
    </div>
  );
};
