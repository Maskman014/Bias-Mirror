
import React from 'react';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, ResponsiveContainer } from 'recharts';
import { AnalysisResult } from '../types.ts';

interface AnalysisDashboardProps {
  result: AnalysisResult;
  onReset: () => void;
}

const AnalysisDashboard: React.FC<AnalysisDashboardProps> = ({ result, onReset }) => {
  // Ensure data is valid for Recharts
  const radarData = result.decisionStyle.map(item => ({
    trait: item.trait,
    score: item.score,
    fullMark: 10
  }));

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <div className="text-center mb-16 animate-in fade-in slide-in-from-top-4 duration-1000">
        <h1 className="text-4xl md:text-6xl font-black mb-4 bg-clip-text text-transparent bg-gradient-to-r from-white via-indigo-200 to-slate-500">
          Your Thinking Mirror
        </h1>
        <p className="text-slate-400 max-w-2xl mx-auto text-lg">
          We've mapped your cognitive architecture. Here is how your mind navigates complexity and perceives truth.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
        {/* Summary Card */}
        <div className="lg:col-span-2 glass rounded-3xl p-8 flex flex-col justify-center">
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
            <span className="w-8 h-8 rounded-full bg-indigo-500/20 text-indigo-400 flex items-center justify-center text-sm italic">i</span>
            Executive Summary
          </h2>
          <p className="text-slate-300 text-lg leading-relaxed mb-8">
            {result.summary}
          </p>
          <div className="mt-auto flex flex-wrap gap-3">
            {result.decisionStyle.map(style => (
               <div key={style.trait} className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-xs font-medium text-slate-300">
                  {style.trait}: <span className="text-indigo-400">{style.score}/10</span>
               </div>
            ))}
          </div>
        </div>

        {/* Radar Chart for Decision Style */}
        <div className="glass rounded-3xl p-8 flex flex-col items-center">
          <h2 className="text-xl font-bold mb-6 w-full text-left">Cognitive Profile</h2>
          <div className="w-full h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="80%" data={radarData}>
                <PolarGrid stroke="#334155" />
                <PolarAngleAxis dataKey="trait" tick={{ fill: '#94a3b8', fontSize: 10 }} />
                <Radar
                  name="Score"
                  dataKey="score"
                  stroke="#6366f1"
                  fill="#6366f1"
                  fillOpacity={0.6}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>
          <p className="text-slate-500 text-xs mt-4 text-center">
            A balanced shape indicates high flexibility in reasoning.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
        {/* Bias Breakdown */}
        <div className="lg:col-span-2 glass rounded-3xl p-8">
          <h2 className="text-2xl font-bold mb-8">Bias Spectrum</h2>
          <div className="space-y-8">
            {result.biasProfile.map((bias, idx) => (
              <div key={bias.name} className="group">
                <div className="flex justify-between items-end mb-2">
                  <div>
                    <h3 className="text-lg font-bold text-white group-hover:text-indigo-400 transition-colors">{bias.name}</h3>
                    <p className="text-sm text-slate-500">{bias.description}</p>
                  </div>
                  <span className="text-2xl font-black text-slate-200">{bias.level}%</span>
                </div>
                <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-indigo-500 to-violet-500 transition-all duration-1000 ease-out"
                    style={{ width: `${bias.level}%`, transitionDelay: `${idx * 200}ms` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Framing & Contradictions */}
        <div className="flex flex-col gap-8">
          <div className="glass rounded-3xl p-8 border-l-4 border-l-amber-500/50">
            <h2 className="text-xl font-bold mb-4 text-amber-200 flex items-center gap-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path></svg>
              Logical Tensions
            </h2>
            <ul className="space-y-3">
              {result.contradictions.map((c, i) => (
                <li key={i} className="text-sm text-slate-300 leading-relaxed">• {c}</li>
              ))}
              {result.contradictions.length === 0 && (
                <li className="text-sm text-slate-500 italic">No significant contradictions detected. Your thinking is remarkably consistent.</li>
              )}
            </ul>
          </div>
          <div className="glass rounded-3xl p-8 border-l-4 border-l-cyan-500/50">
            <h2 className="text-xl font-bold mb-4 text-cyan-200">Framing Bias</h2>
            <p className="text-sm text-slate-300 leading-relaxed">
              {result.framingInsights}
            </p>
          </div>
        </div>
      </div>

      {/* Blind Spots & Growth */}
      <div className="mb-12">
        <h2 className="text-3xl font-bold mb-8 text-center">Blind Spots & Cognitive Growth</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {result.blindSpots.map((spot, i) => (
            <div key={i} className="glass rounded-3xl p-6 border border-white/5 hover:border-indigo-500/30 transition-all group">
              <h3 className="text-xl font-bold mb-3 text-white group-hover:text-indigo-400 transition-colors">{spot.title}</h3>
              <p className="text-slate-400 text-sm mb-4 leading-relaxed">{spot.explanation}</p>
              <div className="bg-indigo-500/10 p-4 rounded-xl border border-indigo-500/20">
                <span className="block text-xs font-bold text-indigo-400 uppercase mb-1">Growth Action</span>
                <p className="text-xs text-indigo-100">{spot.suggestion}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pb-12">
        <button 
          type="button"
          onClick={() => window.print()}
          className="px-8 py-3 bg-white/10 hover:bg-white/15 text-white rounded-full font-bold transition-all border border-white/10"
        >
          Download PDF Report
        </button>
        <button 
          type="button"
          onClick={onReset}
          className="px-8 py-3 bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white rounded-full font-bold transition-all shadow-xl shadow-indigo-500/20 border-none"
        >
          Start New Reflection
        </button>
      </div>
    </div>
  );
};

export default AnalysisDashboard;
