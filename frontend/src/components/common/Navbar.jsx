import React from 'react';
import { Sparkles, Layers, Activity } from 'lucide-react';
import { Badge } from '../ui/Badge';

export const Navbar = () => {
  return (
    <header className="border-b border-hexaware-border/20 bg-slate-950/90 backdrop-blur sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="h-10 w-10 rounded-button bg-hexaware-blue/20 border border-hexaware-blue/40 flex items-center justify-center text-hexaware-brightblue shadow-sm">
            <Sparkles className="h-5 w-5 text-hexaware-electric" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h1 className="text-base font-headline font-semibold text-white tracking-tight leading-none">
                Hexaware GenAI Platform
              </h1>
              <Badge variant="electric">Q1 2024</Badge>
            </div>
            <p className="text-xs text-hexaware-silver font-body mt-1">
              Enterprise 4-Tier Architecture &bull; Sub-15ms Latency
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-3">
          <div className="flex items-center space-x-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-medium">
            <Activity className="h-3.5 w-3.5 animate-pulse" />
            <span>FastAPI Backend Online</span>
          </div>
          <div className="hidden sm:flex items-center space-x-1.5 text-xs text-slate-300 border border-hexaware-border/30 px-3 py-1.5 rounded-button bg-slate-900/60">
            <Layers className="h-3.5 w-3.5 text-hexaware-brightblue" />
            <span>Hexaware Standards</span>
          </div>
        </div>
      </div>
    </header>
  );
};
