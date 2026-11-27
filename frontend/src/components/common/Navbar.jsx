import React from 'react';
import { Sparkles, Activity, Bell } from 'lucide-react';

export const Navbar = () => {
  return (
    <header className="border-b border-hexaware-border/20 bg-slate-950/90 backdrop-blur sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand Logo & Name */}
        <div className="flex items-center space-x-3">
          <div className="h-9 w-9 rounded-button bg-hexaware-blue flex items-center justify-center text-white shadow-sm">
            <Sparkles className="h-4 w-4" />
          </div>
          <div>
            <h1 className="text-base font-headline font-semibold text-white tracking-tight leading-none">
              Enterprise AI Studio
            </h1>
            <p className="text-xs text-hexaware-silver font-body mt-1">
              Intelligent Workspace
            </p>
          </div>
        </div>

        {/* Status & Actions */}
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-medium">
            <Activity className="h-3 w-3 animate-pulse" />
            <span>Operational</span>
          </div>

          <button
            className="p-2 text-slate-400 hover:text-white rounded-button hover:bg-slate-900 transition"
            title="Notifications"
          >
            <Bell className="h-4 w-4" />
          </button>
        </div>
      </div>
    </header>
  );
};
