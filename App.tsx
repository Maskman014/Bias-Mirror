
import React, { useState, useEffect } from 'react';
import Layout from './components/Layout.tsx';
import QuestionCard from './components/QuestionCard.tsx';
import AnalysisDashboard from './components/AnalysisDashboard.tsx';
import { QUESTIONS } from './constants.ts';
import { AppState, UserAnswer, AnalysisResult } from './types.ts';
import { analyzeThinkingPatterns } from './services/geminiService.ts';

const InfoSection: React.FC<{ title: string; children: React.ReactNode; onBack: () => void; accentColor?: string }> = ({ 
  title, children, onBack, accentColor = "indigo" 
}) => (
  <div className="max-w-4xl mx-auto px-6 py-20 animate-in fade-in slide-in-from-bottom-4 duration-500">
    <button 
      type="button"
      onClick={onBack} 
      className={`mb-12 flex items-center gap-2 text-${accentColor}-400 hover:text-${accentColor}-300 transition-colors font-bold uppercase tracking-widest text-xs bg-transparent border-none`}
    >
      ← Return Home
    </button>
    <h1 className="text-4xl md:text-6xl font-black mb-12 text-white">{title}</h1>
    <div className="prose prose-invert prose-slate max-w-none text-slate-300 leading-relaxed space-y-6">
      {children}
    </div>
  </div>
);

export default function App() {
  const [state, setState] = useState<AppState>(AppState.LANDING);
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);
  const [answers, setAnswers] = useState<UserAnswer[]>([]);
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showSignIn, setShowSignIn] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [analysisProgress, setAnalysisProgress] = useState(0);
  const [loadingText, setLoadingText] = useState("Initializing Bias Matrix...");

  // Analysis progress animation and text cycle
  useEffect(() => {
    let interval: any;
    if (state === AppState.ANALYZING) {
      setAnalysisProgress(0);
      interval = setInterval(() => {
        setAnalysisProgress(prev => {
          const next = prev + (100 / 8); // Speeds up the perceived progress to 8 seconds
          
          if (next > 80) setLoadingText("Synthesizing Cognitive Growth Plan...");
          else if (next > 50) setLoadingText("Detecting Framing Heuristics...");
          else if (next > 20) setLoadingText("Processing Neural Decision Paths...");
          
          return Math.min(next, 99);
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [state]);

  const startQuiz = () => {
    setAnswers([]);
    setCurrentQuestionIdx(0);
    setState(AppState.QUESTIONNAIRE);
  };

  const handleAnswer = (val: string | number) => {
    const existing = answers.find(a => a.questionId === QUESTIONS[currentQuestionIdx].id);
    if (existing) {
      setAnswers(answers.map(a => a.questionId === QUESTIONS[currentQuestionIdx].id ? { ...a, answer: val } : a));
    } else {
      setAnswers([...answers, { questionId: QUESTIONS[currentQuestionIdx].id, answer: val, confidence: 3 }]);
    }
  };

  const handleConfidence = (val: number) => {
    const existing = answers.find(a => a.questionId === QUESTIONS[currentQuestionIdx].id);
    if (existing) {
      setAnswers(answers.map(a => a.questionId === QUESTIONS[currentQuestionIdx].id ? { ...a, confidence: val } : a));
    } else {
      setAnswers([...answers, { questionId: QUESTIONS[currentQuestionIdx].id, answer: '', confidence: val }]);
    }
  };

  const nextQuestion = () => {
    if (currentQuestionIdx < QUESTIONS.length - 1) {
      setCurrentQuestionIdx(currentQuestionIdx + 1);
    } else {
      submitAnswers();
    }
  };

  const prevQuestion = () => {
    if (currentQuestionIdx > 0) {
      setCurrentQuestionIdx(currentQuestionIdx - 1);
    }
  };

  const submitAnswers = async () => {
    setState(AppState.ANALYZING);
    setIsLoading(true);
    setError(null);
    try {
      const result = await analyzeThinkingPatterns(answers);
      setAnalysisResult(result);
      setState(AppState.RESULTS);
    } catch (err: any) {
      setError(err.message || 'Analysis failed. Please try again.');
      setState(AppState.QUESTIONNAIRE);
    } finally {
      setIsLoading(false);
    }
  };

  const handleMockSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    const emailInput = (e.target as any).querySelector('input[type="email"]');
    const email = emailInput?.value || "user@example.com";
    setUserEmail(email);
    setIsLoggedIn(true);
    setShowSignIn(false);
  };

  const currentAnswer = answers.find(a => a.questionId === QUESTIONS[currentQuestionIdx].id);

  return (
    <Layout 
      currentState={state} 
      onNavigate={setState} 
      onOpenSignIn={() => setShowSignIn(true)}
      isLoggedIn={isLoggedIn}
      userEmail={userEmail}
    >
      {/* Sign In Modal */}
      {showSignIn && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-slate-950/80 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="glass w-full max-w-md rounded-3xl p-8 border-white/10 shadow-2xl relative animate-in zoom-in-95 duration-300">
            <button 
              type="button"
              onClick={() => setShowSignIn(false)} 
              className="absolute top-4 right-4 text-slate-500 hover:text-white transition-colors bg-transparent border-none"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
            </button>
            <h2 className="text-2xl font-bold mb-6 text-white">Sign In to Bias Mirror</h2>
            <form onSubmit={handleMockSignIn} className="space-y-4">
              <button 
                type="button"
                onClick={() => { setIsLoggedIn(true); setUserEmail("google.user@gmail.com"); setShowSignIn(false); }}
                className="w-full py-3 bg-white text-slate-950 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-slate-200 transition-colors"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/></svg>
                Continue with Google
              </button>
              <div className="relative my-6">
                <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-white/10"></div></div>
                <div className="relative flex justify-center text-xs uppercase"><span className="bg-slate-950 px-2 text-slate-500">Or use email</span></div>
              </div>
              <input required type="email" placeholder="Email address" className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-white placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-500" />
              <button type="submit" className="w-full py-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl font-bold transition-all">Sign In</button>
            </form>
          </div>
        </div>
      )}

      {state === AppState.LANDING && (
        <div className="max-w-7xl mx-auto px-6 py-24 flex flex-col items-center text-center">
          <div className="inline-block px-4 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-sm font-bold tracking-widest uppercase mb-8 animate-in fade-in slide-in-from-top-4 duration-700">
            Cognitive Diagnostics 1.0
          </div>
          <h1 className="text-5xl md:text-8xl font-black mb-6 tracking-tight animate-in fade-in slide-in-from-bottom-4 duration-1000">
            See how you think,<br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 via-violet-400 to-cyan-400">not what you think.</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-400 max-w-2xl mb-12 animate-in fade-in duration-1000 delay-300">
            The world's first AI cognitive mirror. Most tools analyze your opinions. We analyze the machinery behind them—your biases, your logic, and your invisible mental maps.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 animate-in fade-in duration-1000 delay-500">
            <button 
              type="button"
              onClick={startQuiz}
              className="px-10 py-5 bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white rounded-full font-bold text-lg transition-all shadow-2xl shadow-indigo-500/40 hover:scale-105 active:scale-95"
            >
              Start Self-Reflection
            </button>
            <button 
              type="button"
              onClick={() => setState(AppState.HOW_IT_WORKS)}
              className="px-10 py-5 glass hover:bg-white/10 text-white rounded-full font-bold text-lg transition-all"
            >
              Learn More
            </button>
          </div>

          <div className="mt-32 grid grid-cols-1 md:grid-cols-3 gap-8 w-full">
            {[
              { title: "Bias Detection", desc: "Identify confirmation bias, loss aversion, and other invisible scripts." },
              { title: "Decision DNA", desc: "Uncover whether you rely on intuition, logic, or social proof." },
              { title: "Mental Rigidity", desc: "Measure your cognitive flexibility and openness to new data." }
            ].map((feature, i) => (
              <div key={i} className="glass p-8 rounded-3xl border-white/5 text-left group hover:border-indigo-500/30 transition-all">
                <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 flex items-center justify-center mb-6 text-indigo-400 font-bold group-hover:bg-indigo-500 group-hover:text-white transition-all">
                  0{i+1}
                </div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-slate-400 text-sm">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {state === AppState.HOW_IT_WORKS && (
        <InfoSection title="How it Works" onBack={() => setState(AppState.LANDING)} accentColor="indigo">
          <p className="text-xl text-indigo-200">Bias Mirror is an interactive cognitive mapping tool that translates your responses into a visual architecture of your mind.</p>
          <h2 className="text-2xl font-bold text-white mt-8">The Process</h2>
          <ol className="list-decimal pl-5 space-y-4">
            <li><strong>Interactive Stimuli:</strong> You are presented with scenarios designed to trigger specific heuristics—mental shortcuts we use daily.</li>
            <li><strong>Confidence Mapping:</strong> We track not just what you choose, but how certain you are. High confidence in biased answers indicates a "blind spot."</li>
            <li><strong>Pattern Synthesis:</strong> Our Gemini-powered AI engine analyzes the logic across multiple answers to find contradictions and deep-seated framing patterns.</li>
            <li><strong>Visual Feedback:</strong> Results are rendered using multi-modal charts, showing you exactly where your "Mirror" is distorted.</li>
          </ol>
        </InfoSection>
      )}

      {state === AppState.METHODOLOGY && (
        <InfoSection title="Our Methodology" onBack={() => setState(AppState.LANDING)} accentColor="violet">
          <p className="text-xl text-violet-200">Our approach is rooted in the field of Behavioral Economics and Cognitive Psychology, specifically referencing the work of Kahneman and Tversky.</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
            <div className="bg-white/5 p-6 rounded-2xl border border-white/10">
              <h3 className="font-bold text-white mb-2">Dual Process Theory</h3>
              <p className="text-sm text-slate-400">We analyze System 1 (Intuitive) and System 2 (Analytical) engagement based on response complexity and decision speed.</p>
            </div>
            <div className="bg-white/5 p-6 rounded-2xl border border-white/10">
              <h3 className="font-bold text-white mb-2">Heuristic Benchmarking</h3>
              <p className="text-sm text-slate-400">Our questions are calibrated against known biases like the Availability Heuristic and the Sunk Cost Fallacy.</p>
            </div>
          </div>
        </InfoSection>
      )}

      {state === AppState.PRIVACY && (
        <InfoSection title="Privacy & Security" onBack={() => setState(AppState.LANDING)} accentColor="cyan">
          <div className="bg-cyan-900/10 border border-cyan-500/20 p-8 rounded-3xl">
            <h2 className="text-2xl font-bold text-cyan-400 mb-4">Your Mind is Yours.</h2>
            <p className="mb-4">Bias Mirror operates with a strictly "Ephemeral Data" policy:</p>
            <ul className="list-disc pl-5 space-y-2">
              <li>Responses are never permanently stored on our servers.</li>
              <li>Analysis happens in real-time and is deleted once you close your session.</li>
              <li>AI analysis is anonymized—no personally identifiable information is sent to the LLM.</li>
              <li>We do not sell your cognitive profiles to third parties.</li>
            </ul>
          </div>
        </InfoSection>
      )}

      {state === AppState.QUESTIONNAIRE && (
        <div className="max-w-4xl mx-auto px-6 py-12 md:py-24">
          <div className="mb-12 flex flex-col items-center">
            <div className="w-full h-1 bg-slate-800 rounded-full mb-4 relative overflow-hidden">
              <div 
                className="absolute top-0 left-0 h-full bg-gradient-to-r from-indigo-500 to-violet-500 transition-all duration-500"
                style={{ width: `${((currentQuestionIdx + 1) / QUESTIONS.length) * 100}%` }}
              ></div>
            </div>
            <div className="flex justify-between w-full">
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em]">Mind Mapping Progress</span>
              <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-[0.2em]">
                {currentQuestionIdx + 1} / {QUESTIONS.length}
              </span>
            </div>
          </div>

          <QuestionCard 
            question={QUESTIONS[currentQuestionIdx]}
            answer={currentAnswer?.answer}
            confidence={currentAnswer?.confidence || 3}
            onAnswer={handleAnswer}
            onConfidence={handleConfidence}
          />

          <div className="mt-12 flex justify-between max-w-2xl mx-auto px-4">
            <button 
              type="button"
              onClick={prevQuestion}
              disabled={currentQuestionIdx === 0}
              className={`px-8 py-3 rounded-full font-bold transition-all flex items-center gap-2 bg-transparent border-none ${currentQuestionIdx === 0 ? 'text-slate-700' : 'text-slate-400 hover:text-white'}`}
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path></svg>
              Back
            </button>
            <button 
              type="button"
              onClick={nextQuestion}
              disabled={!currentAnswer?.answer}
              className={`px-12 py-4 rounded-full font-bold transition-all shadow-xl group flex items-center gap-2 border-none ${
                !currentAnswer?.answer 
                  ? 'bg-slate-800 text-slate-600 cursor-not-allowed opacity-50' 
                  : 'bg-gradient-to-r from-indigo-600 to-violet-600 text-white hover:shadow-indigo-500/30'
              }`}
            >
              {currentQuestionIdx === QUESTIONS.length - 1 ? 'Reveal Your Mind' : 'Next Insight'}
              <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path></svg>
            </button>
          </div>

          {error && (
            <div className="mt-8 p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400 text-sm text-center">
              {error}
            </div>
          )}
        </div>
      )}

      {state === AppState.ANALYZING && (
        <div className="flex-1 flex flex-col items-center justify-center py-24 px-6 text-center">
          <div className="relative mb-16">
            <div className="w-48 h-48 rounded-full border-2 border-indigo-500/10 border-t-indigo-500 animate-spin"></div>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-3xl font-black text-indigo-400">{Math.floor(analysisProgress)}%</div>
            </div>
            <div className="absolute inset-[-20px] rounded-full border border-indigo-500/5 animate-pulse"></div>
          </div>
          <h2 className="text-3xl md:text-4xl font-black mb-4 bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-500">Mirroring Your Mind...</h2>
          <p className="text-slate-400 max-w-md mb-8">
            Our AI is processing your decision patterns, analyzing logical consistency, and identifying cognitive clusters.
          </p>
          
          <div className="w-full max-w-xs h-1.5 bg-slate-900 rounded-full overflow-hidden mb-12">
            <div 
              className="h-full bg-indigo-500 transition-all duration-300"
              style={{ width: `${analysisProgress}%` }}
            ></div>
          </div>

          <div className="space-y-4 text-[10px] text-indigo-400/60 font-bold uppercase tracking-[0.3em] flex flex-col items-center">
            <div className="animate-pulse">{loadingText}</div>
          </div>
        </div>
      )}

      {state === AppState.RESULTS && analysisResult && (
        <AnalysisDashboard 
          result={analysisResult} 
          onReset={() => setState(AppState.LANDING)}
        />
      )}
    </Layout>
  );
}
