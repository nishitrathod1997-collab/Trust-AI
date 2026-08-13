import React, { useState } from 'react';
import { Bot, Copy, Check, MessageSquare } from 'lucide-react';

interface AnswerCardProps {
  question: string;
  answer: string;
}

export const AnswerCard: React.FC<AnswerCardProps> = ({ question, answer }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(answer);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-[#141414] border border-white/10 rounded-2xl p-6 shadow-2xl mb-6">
      <div className="flex items-center justify-between pb-4 mb-4 border-b border-white/10">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-[#c5a368]/10 border border-[#c5a368]/30 flex items-center justify-center text-[#c5a368]">
            <Bot className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[10px] font-bold text-[#c5a368] uppercase tracking-[0.25em] block">
              AI GENERATED ANSWER
            </span>
            <h2 className="font-serif-display text-lg sm:text-xl font-normal text-white line-clamp-1">
              "{question}"
            </h2>
          </div>
        </div>

        <button
          onClick={handleCopy}
          className="px-3.5 py-1.5 text-xs bg-[#1a1a1a] hover:bg-[#222222] text-slate-300 hover:text-white rounded-lg border border-white/10 transition-colors flex items-center gap-1.5"
          title="Copy AI Answer"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-emerald-400" />
              <span className="text-emerald-400 font-medium">Copied</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5 text-[#c5a368]" />
              <span>Copy Answer</span>
            </>
          )}
        </button>
      </div>

      <div className="text-slate-200 text-sm sm:text-base leading-relaxed font-normal bg-[#0a0a0a] p-5 rounded-xl border border-white/5 border-l-2 border-l-[#c5a368] whitespace-pre-wrap">
        {answer}
      </div>
    </div>
  );
};
