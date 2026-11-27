import React from 'react';
import { Navbar } from './components/common/Navbar';
import { ItemList } from './features/items/ItemList';
import { Rocket, ShieldCheck, Zap } from 'lucide-react';

export const App = () => {
  return (
    <div className="min-h-screen bg-slate-950 flex flex-col font-sans">
      <Navbar />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Hackathon Header Banner */}
        <section className="mb-10 p-6 rounded-2xl bg-gradient-to-r from-indigo-950/60 via-slate-900 to-slate-900 border border-indigo-500/20">
          <div className="max-w-3xl">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 text-xs font-medium mb-3">
              <Rocket className="h-3.5 w-3.5 text-indigo-400" />
              <span>Hackathon Ready Base</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              Enterprise Full-Stack Hackathon Template
            </h1>
            <p className="mt-2 text-sm text-slate-400 leading-relaxed">
              Equipped with strict 4-tier separation (API &rarr; Service &rarr; Repository &rarr; Schemas),
              pure React (JavaScript / JSX) frontend with modular API clients, and live SQLite database persistence.
            </p>

            <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-slate-300">
              <div className="flex items-center space-x-2 bg-slate-800/50 p-2.5 rounded-lg border border-slate-700/50">
                <ShieldCheck className="h-4 w-4 text-emerald-400" />
                <span>Strict Layer Isolation</span>
              </div>
              <div className="flex items-center space-x-2 bg-slate-800/50 p-2.5 rounded-lg border border-slate-700/50">
                <Zap className="h-4 w-4 text-amber-400" />
                <span>Pure React (No TS)</span>
              </div>
              <div className="flex items-center space-x-2 bg-slate-800/50 p-2.5 rounded-lg border border-slate-700/50">
                <Rocket className="h-4 w-4 text-indigo-400" />
                <span>Team Parallel Git Flow</span>
              </div>
            </div>
          </div>
        </section>

        {/* Core Demo Feature */}
        <ItemList />
      </main>

      <footer className="border-t border-slate-800 py-6 text-center text-xs text-slate-500">
        Built for Gen AI Designathon &bull; React (JavaScript / JSX) + FastAPI (Python) &bull; Follows standards in SKILLS.md
      </footer>
    </div>
  );
};

export default App;
