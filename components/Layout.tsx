
import React from 'react';
import { AppState } from '../types.ts';

interface LayoutProps {
  children: React.ReactNode;
  onNavigate: (state: AppState) => void;
  currentState: AppState;
  onOpenSignIn: () => void;
  isLoggedIn?: boolean;
  userEmail?: string | null;
}

const Layout: React.FC<LayoutProps> = ({ 
  children, 
  onNavigate, 
  currentState, 
  onOpenSignIn,
  isLoggedIn = false,
  userEmail = null
}) => {
  return (
    <div className="min-h-screen relative flex flex-col bg-slate-950 text-slate-100 selection:bg-indigo-500/30">
      {/* Dynamic Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-900/20 blur-[120px] rounded-full animate-pulse"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-blue-900/10 blur-[120px] rounded-full"></div>
        <div className="absolute top-[20%] right-[10%] w-[30%] h-[30%] bg-violet-900/10 blur-[120px] rounded-full animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      <header className="relative z-50 w-full border-b border-white/5 backdrop-blur-md bg-slate-950/50 sticky top-0">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <button 
            type="button"
            className="flex items-center gap-2 cursor-pointer group bg-transparent border-none p-0"
            onClick={() => onNavigate(AppState.LANDING)}
          >
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center shadow-lg shadow-indigo-500/20 group-hover:scale-110 transition-transform">
              <span className="text-white font-bold text-lg">B</span>
            </div>
            <span className="text-xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">Bias Mirror</span>
          </button>
          
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
            <button 
              type="button"
              onClick={() => onNavigate(AppState.HOW_IT_WORKS)}
              className={`transition-colors bg-transparent border-none ${currentState === AppState.HOW_IT_WORKS ? 'text-indigo-400' : 'text-slate-400 hover:text-white'}`}
            >
              How it works
            </button>
            <button 
              type="button"
              onClick={() => onNavigate(AppState.METHODOLOGY)}
              className={`transition-colors bg-transparent border-none ${currentState === AppState.METHODOLOGY ? 'text-indigo-400' : 'text-slate-400 hover:text-white'}`}
            >
              Methodology
            </button>
            <button 
              type="button"
              onClick={() => onNavigate(AppState.PRIVACY)}
              className={`transition-colors bg-transparent border-none ${currentState === AppState.PRIVACY ? 'text-indigo-400' : 'text-slate-400 hover:text-white'}`}
            >
              Privacy
            </button>
          </nav>

          <div className="flex items-center gap-4">
             {isLoggedIn ? (
               <div className="flex items-center gap-3">
                 <span className="text-xs text-slate-400 hidden sm:inline">{userEmail}</span>
                 <div className="w-8 h-8 rounded-full bg-indigo-600 flex items-center justify-center font-bold text-xs text-white border border-white/20">
                   {userEmail?.charAt(0).toUpperCase()}
                 </div>
               </div>
             ) : (
               <button 
                 type="button"
                 onClick={onOpenSignIn}
                 className="px-5 py-2 text-sm font-semibold bg-white/5 border border-white/10 rounded-full hover:bg-white/10 hover:border-white/20 transition-all text-slate-200"
               >
                 Sign In
               </button>
             )}
          </div>
        </div>
      </header>

      <main className="relative z-10 flex-1">
        {children}
      </main>

      <footer className="relative z-10 border-t border-white/5 bg-slate-950/50 py-10 mt-20">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-slate-500 text-sm">
            <p>© 2025 Bias Mirror. Reflecting the unseen architecture of the mind.</p>
          </div>
          <div className="flex gap-6 text-slate-500 text-sm">
            <a href="#" className="hover:text-indigo-400 transition-colors">Twitter</a>
            <a href="#" className="hover:text-indigo-400 transition-colors">Documentation</a>
            <a href="#" className="hover:text-indigo-400 transition-colors">Support</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
