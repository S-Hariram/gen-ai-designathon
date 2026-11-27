import React from 'react';
import { Navbar } from './components/common/Navbar';
import { ChatStream } from './components/ui/ChatStream';

export const App = () => {
  return (
    <div className="min-h-screen bg-slate-950 flex flex-col font-sans">
      <Navbar />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        <ChatStream placeholder="Enter your prompt or query..." />
      </main>

      <footer className="border-t border-hexaware-border/20 py-6 text-center text-xs text-hexaware-silver font-body">
        &copy; 2026 Enterprise AI Studio &bull; Hexaware Technologies
      </footer>
    </div>
  );
};

export default App;
