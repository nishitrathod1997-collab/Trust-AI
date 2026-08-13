import React from 'react';
import { Search, Sparkles, HelpCircle } from 'lucide-react';

interface QuestionInputProps {
  question: string;
  setQuestion: (val: string) => void;
  onAnalyze: () => void;
  isLoading: boolean;
}

export const DEMO_QUESTIONS = [
  {
    label: "Easy verified fact",
    text: "Who invented Python?",
    category: "Fact Verification",
  },
  {
    label: "Multiple-source confirmation",
    text: "What is the capital of Australia?",
    category: "Entity Verification",
  },
  {
    label: "Scientific evidence",
    text: "Did caffeine improve athletic performance?",
    category: "Study Verification",
  },
  {
    label: "Date verification",
    text: "Was the first iPhone released in 2007?",
    category: "Date Check",
  },
  {
    label: "Potential hallucinated statistic",
    text: "Did a 2024 study prove that X increases productivity by 42%?",
    category: "Hallucination Check",
  },
];

export const QuestionInput: React.FC<QuestionInputProps> = ({
  question,
  setQuestion,
  onAnalyze,
  isLoading,
}) => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (question.trim() && !isLoading) {
      onAnalyze();
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto px-4">
      <form onSubmit={handleSubmit} className="relative group">
        <div className="relative flex items-center bg-[#141414] border border-white/10 focus-within:border-[#c5a368] rounded-2xl shadow-2xl transition-all p-2">
          <div className="pl-3.5 pr-2 text-[#c5a368]">
            <Search className="w-5 h-5 text-[#c5a368]" />
          </div>

          <input
            type="text"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="Ask anything... (e.g. Who invented Python? or Did caffeine improve athletic performance?)"
            className="w-full bg-transparent text-white placeholder-slate-500 text-sm sm:text-base focus:outline-none py-2.5 pr-3 font-normal"
            disabled={isLoading}
          />

          <button
            type="submit"
            disabled={!question.trim() || isLoading}
            className={`px-6 py-3 rounded-xl font-bold text-xs uppercase tracking-[0.15em] shadow-lg transition-all flex items-center gap-2 whitespace-nowrap shrink-0 ${
              question.trim() && !isLoading
                ? 'bg-[#c5a368] hover:bg-white text-black shadow-[#c5a368]/20 hover:scale-[1.01] cursor-pointer'
                : 'bg-[#1c1c1c] text-slate-600 cursor-not-allowed border border-white/5'
            }`}
          >
            <Sparkles className="w-4 h-4 text-black" />
            <span>Analyze Answer</span>
          </button>
        </div>

        <div className="flex items-center justify-between text-xs text-slate-400 mt-3 px-2">
          <span className="flex items-center gap-2 text-[#c5a368] font-medium text-[11px] uppercase tracking-wider">
            <span className="w-2 h-2 rounded-full bg-[#c5a368] animate-ping"></span>
            TrustAI automatically searches authoritative sources.
          </span>
          <span className="text-slate-500 text-[11px] uppercase tracking-widest hidden sm:inline">
            No manual upload required
          </span>
        </div>
      </form>

      {/* Demo Questions Section */}
      <div className="mt-8 pt-6 border-t border-white/5">
        <div className="flex items-center justify-between mb-3">
          <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#c5a368] flex items-center gap-1.5">
            <HelpCircle className="w-3.5 h-3.5 text-[#c5a368]" />
            Try Example Questions:
          </span>
        </div>

        <div className="flex flex-wrap gap-2.5">
          {DEMO_QUESTIONS.map((item, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => {
                setQuestion(item.text);
              }}
              className="text-left text-xs bg-[#141414] hover:bg-[#1a1a1a] text-slate-300 hover:text-white px-3.5 py-2.5 rounded-xl border border-white/5 hover:border-[#c5a368]/40 transition-all group flex items-center gap-2.5"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#c5a368] group-hover:scale-125 transition-transform"></span>
              <span className="font-medium text-slate-200">{item.text}</span>
              <span className="text-[9px] uppercase font-bold tracking-wider bg-[#0a0a0a] text-[#c5a368] px-2 py-0.5 rounded border border-[#c5a368]/20">
                {item.label}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
