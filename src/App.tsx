import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { QuestionInput } from './components/QuestionInput';
import { OptionalEvidence } from './components/OptionalEvidence';
import { AnalysisProgress } from './components/AnalysisProgress';
import { AnswerCard } from './components/AnswerCard';
import { ReliabilityScore } from './components/ReliabilityScore';
import { ConfidenceSignals } from './components/ConfidenceSignals';
import { WhyTrustButtons } from './components/WhyTrustButtons';
import { ClaimVerification } from './components/ClaimVerification';
import { ContradictionAlert } from './components/ContradictionAlert';
import { VerificationRecommendation } from './components/VerificationRecommendation';
import { SourceCard } from './components/SourceCard';
import { VerificationSteps } from './components/VerificationSteps';
import { AiVersusEvidence } from './components/AiVersusEvidence';
import { ResearchAndNewsInsights } from './components/ResearchAndNewsInsights';
import { AnalysisHistory } from './components/AnalysisHistory';
import { HowItWorksModal } from './components/HowItWorksModal';
import { DebugPanel } from './components/DebugPanel';
import { AnalysisResult, UserEvidenceItem, AnalyzeResponse } from './types/trustai';
import { AlertCircle, AlertTriangle, RotateCcw, ShieldCheck, Sparkles } from 'lucide-react';

export function App() {
  const [question, setQuestion] = useState('');
  const [userEvidence, setUserEvidence] = useState<UserEvidenceItem[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // History & Modal Drawer states
  const [history, setHistory] = useState<AnalysisResult[]>([]);
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);
  const [isHowItWorksOpen, setIsHowItWorksOpen] = useState(false);

  // Load history from localStorage on initial load
  useEffect(() => {
    try {
      const saved = localStorage.getItem('trustai_history');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          setHistory(parsed);
        }
      }
    } catch (e) {
      console.warn('Failed to load history from localStorage:', e);
    }
  }, []);

  // Save item to history
  const saveToHistory = (result: AnalysisResult) => {
    setHistory((prev) => {
      const filtered = prev.filter((item) => item.id !== result.id && item.question !== result.question);
      const updated = [result, ...filtered].slice(0, 20); // Keep latest 20
      try {
        localStorage.setItem('trustai_history', JSON.stringify(updated));
      } catch (e) {
        console.warn('Failed to save history:', e);
      }
      return updated;
    });
  };

  const handleClearHistory = () => {
    setHistory([]);
    try {
      localStorage.removeItem('trustai_history');
    } catch (e) {
      console.warn('Failed to clear history:', e);
    }
  };

  // Run Analysis via REST API /api/analyze
  const handleAnalyze = async () => {
    if (!question.trim() || isLoading) return;

    setIsLoading(true);
    setErrorMsg(null);
    setAnalysisResult(null);

    try {
      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: question.trim(),
          userEvidence: userEvidence.map((e) => ({
            id: e.id,
            type: e.type,
            title: e.title,
            content: e.content,
            fileName: e.fileName,
          })),
        }),
      });

      const json: AnalyzeResponse = await response.json();

      if (json.success && json.data) {
        setAnalysisResult(json.data);
        saveToHistory(json.data);
      } else {
        setErrorMsg(json.error || 'Failed to analyze answer. Please check network connection.');
      }
    } catch (err: any) {
      console.error('Analysis error:', err);
      setErrorMsg(err.message || 'An unexpected error occurred during TrustAI verification.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setAnalysisResult(null);
    setQuestion('');
    setErrorMsg(null);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-emerald-500 selection:text-slate-950">
      {/* Top Navbar */}
      <Navbar
        onOpenHistory={() => setIsHistoryOpen(true)}
        onOpenHowItWorks={() => setIsHowItWorksOpen(true)}
        onReset={handleReset}
        hasResult={!!analysisResult}
      />

      {/* Main Container */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-8">
        {/* Error Alert Banner */}
        {errorMsg && (
          <div className="max-w-3xl mx-auto mb-6 p-4 rounded-2xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-sm flex items-center justify-between gap-3 shadow-lg">
            <div className="flex items-center gap-2.5">
              <AlertCircle className="w-5 h-5 text-rose-400 shrink-0" />
              <span>{errorMsg}</span>
            </div>
            <button
              onClick={handleAnalyze}
              className="px-3 py-1 bg-rose-600 hover:bg-rose-500 text-white rounded-lg text-xs font-semibold shrink-0 flex items-center gap-1 transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Retry
            </button>
          </div>
        )}

        {/* State 1: Input / Hero view (when no active result and not loading) */}
        {!analysisResult && !isLoading && (
          <div className="space-y-8 animate-in fade-in duration-300">
            <Hero />
            <QuestionInput
              question={question}
              setQuestion={setQuestion}
              onAnalyze={handleAnalyze}
              isLoading={isLoading}
            />
            <OptionalEvidence
              userEvidence={userEvidence}
              setUserEvidence={setUserEvidence}
            />
          </div>
        )}

        {/* State 2: Progress interface during analysis */}
        {isLoading && <AnalysisProgress question={question} />}

        {/* State 3: Analysis Results Dashboard */}
        {analysisResult && !isLoading && (
          <div className="space-y-6 animate-in fade-in duration-400">
            {/* Top Action Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-800">
              <div className="flex items-center gap-2 text-xs text-slate-400 font-medium">
                <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
                <span>Verification Complete for: <strong className="text-white">"{analysisResult.question}"</strong></span>
              </div>

              <button
                onClick={handleReset}
                className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white rounded-xl text-xs font-semibold border border-slate-700 transition-all flex items-center gap-2"
              >
                <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
                <span>Analyze Another Question</span>
              </button>
            </div>

            {/* Warning Banner if API limit or system warning exists */}
            {analysisResult.warning && (
              <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs flex items-center gap-3 shadow-lg">
                <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0" />
                <div>
                  <span className="font-bold block text-sm text-amber-200">System Notification</span>
                  <span>{analysisResult.warning}</span>
                </div>
              </div>
            )}

            {/* Debug & Diagnostics Panel */}
            <DebugPanel debugInfo={analysisResult.debugInfo} />

            {/* 1. AI Generated Answer */}
            <AnswerCard
              question={analysisResult.question}
              answer={analysisResult.answer}
            />

            {/* 2. Reliability Score Meter */}
            <ReliabilityScore
              score={analysisResult.reliabilityScore}
              label={analysisResult.reliabilityLabel}
              reason={analysisResult.reason}
            />

            {/* 3. Dedicated Comparison Matrix: AI Answer vs Real Evidence */}
            <AiVersusEvidence
              claims={analysisResult.claims}
              sources={analysisResult.sources}
              answer={analysisResult.answer}
            />

            {/* 4. Specialized Academic & News Breakdowns */}
            <ResearchAndNewsInsights sources={analysisResult.sources} />

            {/* 5. AI Confidence Signals */}
            <ConfidenceSignals
              evidenceCoverage={analysisResult.evidenceCoverage}
              sourceAgreement={analysisResult.sourceAgreement}
              sourceCount={analysisResult.sourceCount}
              supportingSources={analysisResult.supportingSources}
              contradictingSources={analysisResult.contradictingSources}
              sourceQuality={analysisResult.sourceQuality}
            />

            {/* 4. How Was This Verified? Step-by-Step Audit Trail */}
            <VerificationSteps steps={analysisResult.verificationSteps} />

            {/* 5. Why Trust / Why Not Trust Expanders */}
            <WhyTrustButtons
              whyTrust={analysisResult.whyTrust}
              whyNotTrust={analysisResult.whyNotTrust}
            />

            {/* 5. Claim-by-Claim Verification */}
            <ClaimVerification
              claims={analysisResult.claims}
              sources={analysisResult.sources}
            />

            {/* 6. Contradictions Alert */}
            <ContradictionAlert
              contradictions={analysisResult.contradictions}
              sourcesCount={analysisResult.sources.length}
            />

            {/* 7. Verification Recommendation */}
            <VerificationRecommendation
              score={analysisResult.reliabilityScore}
              recommendationText={analysisResult.recommendationText}
            />

            {/* 8. Evidence Sources */}
            <SourceCard
              sources={analysisResult.sources}
            />
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-900 bg-slate-950 py-6 text-center text-xs text-slate-500">
        <div className="max-w-6xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span className="font-bold text-slate-300">TRUSTAI</span>
            <span>— AI Hallucination Confidence Labeler</span>
          </div>
          <p className="text-[11px] text-slate-600">
            Measures evidence-based reliability. Does not guarantee 100% absolute truth.
          </p>
        </div>
      </footer>

      {/* History Drawer */}
      <AnalysisHistory
        isOpen={isHistoryOpen}
        onClose={() => setIsHistoryOpen(false)}
        history={history}
        onSelectResult={(res) => {
          setAnalysisResult(res);
          setQuestion(res.question);
        }}
        onClearHistory={handleClearHistory}
      />

      {/* How It Works Modal */}
      <HowItWorksModal
        isOpen={isHowItWorksOpen}
        onClose={() => setIsHowItWorksOpen(false)}
      />
    </div>
  );
}

export default App;
