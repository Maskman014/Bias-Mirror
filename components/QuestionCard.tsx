
import React from 'react';
import { Question } from '../types';

interface QuestionCardProps {
  question: Question;
  answer: string | number | undefined;
  confidence: number;
  onAnswer: (val: string | number) => void;
  onConfidence: (val: number) => void;
}

const QuestionCard: React.FC<QuestionCardProps> = ({ question, answer, confidence, onAnswer, onConfidence }) => {
  return (
    <div className="w-full max-w-2xl mx-auto glass rounded-3xl p-8 md:p-12 shadow-2xl border-white/10 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="mb-8">
        <span className="inline-block px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-400 text-xs font-bold uppercase tracking-widest mb-4">
          {question.category}
        </span>
        <h2 className="text-2xl md:text-3xl font-bold leading-tight text-white mb-2">
          {question.text}
        </h2>
      </div>

      <div className="space-y-8">
        {/* Input Area based on type */}
        <div className="min-h-[140px] flex flex-col justify-center">
          {question.type === 'choice' && question.options && (
            <div className="grid grid-cols-1 gap-4">
              {question.options.map((opt) => (
                <button
                  key={opt}
                  onClick={() => onAnswer(opt)}
                  className={`w-full p-4 rounded-xl text-left transition-all border ${
                    answer === opt 
                      ? 'bg-indigo-600 border-indigo-400 text-white shadow-lg shadow-indigo-500/20' 
                      : 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10'
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>
          )}

          {question.type === 'scale' && (
            <div className="flex flex-col items-center">
              <div className="flex justify-between w-full mb-4 px-2 text-sm text-slate-400">
                <span>Not at all</span>
                <span>Neutral</span>
                <span>Extremely</span>
              </div>
              <div className="flex justify-between w-full gap-2">
                {[1, 2, 3, 4, 5].map((val) => (
                  <button
                    key={val}
                    onClick={() => onAnswer(val)}
                    className={`flex-1 aspect-square md:aspect-auto md:h-14 rounded-xl flex items-center justify-center font-bold text-xl transition-all border ${
                      answer === val
                        ? 'bg-indigo-600 border-indigo-400 text-white shadow-lg shadow-indigo-500/20'
                        : 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10'
                    }`}
                  >
                    {val}
                  </button>
                ))}
              </div>
            </div>
          )}

          {question.type === 'text' && (
            <textarea
              value={answer as string || ''}
              onChange={(e) => onAnswer(e.target.value)}
              placeholder="Type your reflection here..."
              className="w-full h-32 bg-white/5 border border-white/10 rounded-xl p-4 text-slate-200 placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all resize-none"
            />
          )}
        </div>

        {/* Confidence Slider */}
        <div className="pt-8 border-t border-white/5">
          <div className="flex justify-between items-center mb-4">
            <label className="text-sm font-semibold text-slate-400 uppercase tracking-wider">How confident are you in this answer?</label>
            <span className="text-indigo-400 font-bold">{confidence}/5</span>
          </div>
          <input
            type="range"
            min="1"
            max="5"
            step="1"
            value={confidence}
            onChange={(e) => onConfidence(parseInt(e.target.value))}
            className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-500"
          />
          <div className="flex justify-between mt-2 text-[10px] text-slate-500 uppercase tracking-tighter">
            <span>Guessed</span>
            <span>Certain</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuestionCard;
