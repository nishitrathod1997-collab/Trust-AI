import React from 'react';
import { BookOpen, Newspaper, ExternalLink, CheckCircle2, AlertTriangle, XCircle, Building2, GraduationCap } from 'lucide-react';
import { EvidenceSource } from '../types/trustai';

interface ResearchAndNewsInsightsProps {
  sources: EvidenceSource[];
}

export const ResearchAndNewsInsights: React.FC<ResearchAndNewsInsightsProps> = ({ sources }) => {
  if (!sources || sources.length === 0) return null;

  // Filter research/academic sources
  const researchSources = sources.filter(
    (s) => s.sourceType === 'RESEARCH_PAPER' || s.sourceType === 'ACADEMIC'
  );

  // Filter news/government/official sources
  const newsAndOfficialSources = sources.filter(
    (s) =>
      s.sourceType === 'NEWS' ||
      s.sourceType === 'GOVERNMENT' ||
      s.sourceType === 'OFFICIAL_DOCS' ||
      s.sourceType === 'ORGANIZATION'
  );

  if (researchSources.length === 0 && newsAndOfficialSources.length === 0) {
    return null;
  }

  const getRelationBadge = (status: EvidenceSource['evidenceStatus']) => {
    switch (status) {
      case 'SUPPORTS':
        return {
          bg: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30',
          text: '🟢 Supports AI Claim',
        };
      case 'PARTIALLY_SUPPORTS':
        return {
          bg: 'bg-amber-500/10 text-amber-400 border-amber-500/30',
          text: '🟡 Partially Supports',
        };
      case 'CONTRADICTS':
        return {
          bg: 'bg-rose-500/10 text-rose-400 border-rose-500/30',
          text: '🔴 Contradicts AI Claim',
        };
      case 'INSUFFICIENT':
      default:
        return {
          bg: 'bg-slate-800 text-slate-300 border-slate-700',
          text: '⚪ Unverified Finding',
        };
    }
  };

  return (
    <div className="space-y-6 mb-6">
      {/* SECTION 1: WHAT THE RESEARCH SHOWS */}
      {researchSources.length > 0 && (
        <div className="bg-[#141414] border border-white/10 rounded-2xl p-6 shadow-2xl">
          <div className="flex items-center justify-between pb-4 mb-4 border-b border-white/10">
            <div>
              <span className="text-[10px] font-bold text-[#c5a368] uppercase tracking-[0.25em] block">
                ACADEMIC & SCIENTIFIC EVIDENCE
              </span>
              <h3 className="font-serif-display text-lg font-normal text-white flex items-center gap-2">
                <GraduationCap className="w-5 h-5 text-[#c5a368]" />
                What the Research Shows
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">
                Peer-reviewed academic papers and institutional studies cross-referenced against the claim.
              </p>
            </div>
            <span className="text-[10px] uppercase font-bold tracking-widest bg-[#0a0a0a] text-[#c5a368] px-3 py-1 rounded-full border border-[#c5a368]/30">
              {researchSources.length} Paper(s)
            </span>
          </div>

          <div className="space-y-3">
            {researchSources.map((source, idx) => {
              const relation = getRelationBadge(source.evidenceStatus);

              return (
                <div
                  key={source.id || idx}
                  className="p-4 rounded-xl bg-[#0a0a0a] border border-white/5 flex flex-col sm:flex-row sm:items-start justify-between gap-4"
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                      <span className="text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-purple-500/10 text-purple-300 border border-purple-500/20">
                        {source.publisher || source.domain}
                      </span>
                      {source.pubDate && (
                        <span className="text-[10px] font-mono text-slate-500">
                          Published: {source.pubDate}
                        </span>
                      )}
                    </div>

                    <h4 className="font-serif-display text-sm font-semibold text-white mb-2">
                      {source.title}
                    </h4>

                    <div className="bg-[#141414] p-3 rounded-lg border border-white/5 mb-2">
                      <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider block mb-1">
                        Actual Finding / Evidence:
                      </span>
                      <p className="text-xs text-slate-300 leading-relaxed font-normal">
                        "{source.snippet}"
                      </p>
                    </div>
                  </div>

                  <div className="flex sm:flex-col items-center sm:items-end justify-between shrink-0 gap-3 border-t sm:border-t-0 pt-2 sm:pt-0 border-white/5">
                    <span
                      className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded border ${relation.bg}`}
                    >
                      {relation.text}
                    </span>

                    {source.url && source.url !== '#user-evidence' && (
                      <a
                        href={source.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-3 py-1 bg-[#1a1a1a] hover:bg-[#222222] text-slate-300 hover:text-white rounded-lg border border-white/10 transition-colors inline-flex items-center gap-1.5 font-bold uppercase tracking-wider text-[10px]"
                      >
                        <span>[Open Paper]</span>
                        <ExternalLink className="w-3 h-3 text-[#c5a368]" />
                      </a>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* SECTION 2: WHAT CREDIBLE SOURCES REPORT */}
      {newsAndOfficialSources.length > 0 && (
        <div className="bg-[#141414] border border-white/10 rounded-2xl p-6 shadow-2xl">
          <div className="flex items-center justify-between pb-4 mb-4 border-b border-white/10">
            <div>
              <span className="text-[10px] font-bold text-[#c5a368] uppercase tracking-[0.25em] block">
                NEWS & OFFICIAL DOCUMENTATION
              </span>
              <h3 className="font-serif-display text-lg font-normal text-white flex items-center gap-2">
                <Newspaper className="w-5 h-5 text-[#c5a368]" />
                What Credible Sources Report
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">
                Official documentation, government portals, and established news organizations.
              </p>
            </div>
            <span className="text-[10px] uppercase font-bold tracking-widest bg-[#0a0a0a] text-[#c5a368] px-3 py-1 rounded-full border border-[#c5a368]/30">
              {newsAndOfficialSources.length} Source(s)
            </span>
          </div>

          <div className="space-y-3">
            {newsAndOfficialSources.map((source, idx) => {
              const relation = getRelationBadge(source.evidenceStatus);

              return (
                <div
                  key={source.id || idx}
                  className="p-4 rounded-xl bg-[#0a0a0a] border border-white/5 flex flex-col sm:flex-row sm:items-start justify-between gap-4"
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                      <span className="text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-[#c5a368]/10 text-[#c5a368] border border-[#c5a368]/30 font-mono">
                        {source.publisher || source.domain}
                      </span>
                      <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">
                        {source.sourceType}
                      </span>
                    </div>

                    <h4 className="font-serif-display text-sm font-semibold text-white mb-2">
                      {source.title}
                    </h4>

                    <div className="bg-[#141414] p-3 rounded-lg border border-white/5 mb-2">
                      <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider block mb-1">
                        Reported Evidence:
                      </span>
                      <p className="text-xs text-slate-300 leading-relaxed font-normal">
                        "{source.snippet}"
                      </p>
                    </div>
                  </div>

                  <div className="flex sm:flex-col items-center sm:items-end justify-between shrink-0 gap-3 border-t sm:border-t-0 pt-2 sm:pt-0 border-white/5">
                    <span
                      className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded border ${relation.bg}`}
                    >
                      {relation.text}
                    </span>

                    {source.url && source.url !== '#user-evidence' && (
                      <a
                        href={source.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-3 py-1 bg-[#1a1a1a] hover:bg-[#222222] text-slate-300 hover:text-white rounded-lg border border-white/10 transition-colors inline-flex items-center gap-1.5 font-bold uppercase tracking-wider text-[10px]"
                      >
                        <span>[Open Source]</span>
                        <ExternalLink className="w-3 h-3 text-[#c5a368]" />
                      </a>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
