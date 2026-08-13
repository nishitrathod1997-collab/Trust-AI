import React from 'react';
import { ExternalLink, Globe, CheckCircle2, XCircle, AlertTriangle, FileText, Award } from 'lucide-react';
import { EvidenceSource } from '../types/trustai';

interface SourceCardProps {
  sources: EvidenceSource[];
}

export const SourceCard: React.FC<SourceCardProps> = ({ sources }) => {
  if (sources.length === 0) {
    return (
      <div className="bg-[#141414] border border-white/10 rounded-2xl p-6 shadow-2xl mb-6 text-center">
        <Globe className="w-8 h-8 text-slate-600 mx-auto mb-2" />
        <h3 className="font-serif-display text-base font-normal text-slate-300">
          No external evidence sources available
        </h3>
        <p className="text-xs text-slate-500 mt-1 max-w-md mx-auto">
          No external web sources or user evidence documents were found for this query. You can manually attach evidence above.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-[#141414] border border-white/10 rounded-2xl p-6 shadow-2xl mb-6">
      <div className="flex items-center justify-between pb-4 mb-4 border-b border-white/10">
        <div>
          <span className="text-[10px] font-bold text-[#c5a368] uppercase tracking-[0.25em] block">
            VERIFIED CITATIONS
          </span>
          <h3 className="font-serif-display text-lg font-normal text-white flex items-center gap-2">
            <Globe className="w-4.5 h-4.5 text-[#c5a368]" />
            Evidence Sources ({sources.length})
          </h3>
          <p className="text-xs text-slate-400 mt-0.5">
            Real retrieved documents and web search grounding sources used in cross-verification.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {sources.map((source, idx) => (
          <div
            key={source.id || idx}
            className="p-4 rounded-xl bg-[#0a0a0a] border border-white/5 hover:border-white/10 transition-all flex flex-col justify-between"
          >
            <div>
              {/* Header tags */}
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                <span
                  className={`text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded border ${
                    source.isUserProvided
                      ? 'bg-[#c5a368]/10 text-[#c5a368] border-[#c5a368]/30'
                      : 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
                  }`}
                >
                  {source.isUserProvided ? 'User-provided source' : 'Discovered source'}
                </span>

                <span
                  className={`text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border ${
                    source.quality === 'HIGH'
                      ? 'bg-[#c5a368]/10 text-[#c5a368] border-[#c5a368]/30'
                      : 'bg-[#181818] text-slate-400 border-white/10'
                  }`}
                >
                  {source.quality} Quality
                </span>
              </div>

              {/* Title */}
              <h4 className="font-serif-display text-sm font-semibold text-white mb-1.5 line-clamp-2 leading-snug">
                {source.title}
              </h4>

              {/* Publisher & Domain */}
              <div className="text-xs text-slate-400 mb-2.5 flex items-center gap-2 flex-wrap">
                <span className="font-semibold text-slate-300">{source.publisher}</span>
                <span>•</span>
                <span className="font-mono text-[#c5a368]">{source.domain}</span>
                {source.pubDate && (
                  <>
                    <span>•</span>
                    <span className="text-slate-500">{source.pubDate}</span>
                  </>
                )}
              </div>

              {/* Relevant Snippet */}
              <p className="text-xs text-slate-300 bg-[#141414] p-3 rounded-lg border border-white/5 mb-3 line-clamp-3 leading-relaxed font-normal">
                "{source.snippet}"
              </p>
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between pt-2.5 border-t border-white/5 text-xs">
              <span className="text-[10px] uppercase font-bold tracking-wider text-emerald-400 flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>{source.evidenceStrength} Evidence</span>
              </span>

              {source.url && source.url !== '#user-evidence' ? (
                <a
                  href={source.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1 bg-[#1a1a1a] hover:bg-[#222222] text-slate-200 hover:text-white rounded-lg border border-white/10 transition-colors inline-flex items-center gap-1.5 font-bold uppercase tracking-wider text-[10px]"
                >
                  <span>Open Source</span>
                  <ExternalLink className="w-3.5 h-3.5 text-[#c5a368]" />
                </a>
              ) : (
                <span className="text-[10px] uppercase font-mono text-slate-500">Internal Document</span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
