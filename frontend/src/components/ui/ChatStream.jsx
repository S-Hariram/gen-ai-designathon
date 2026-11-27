import React, { useState } from 'react';
import { Send, Loader2, Sparkles } from 'lucide-react';
import { Button } from './Button';

export const ChatStream = ({ endpoint = '/api/v1/ai/stream', placeholder = 'Ask the AI Copilot...' }) => {
  const [prompt, setPrompt] = useState('');
  const [output, setOutput] = useState('');
  const [streaming, setStreaming] = useState(false);

  const handleStream = (e) => {
    e.preventDefault();
    if (!prompt.trim() || streaming) return;

    setOutput('');
    setStreaming(true);

    const url = `${endpoint}?prompt=${encodeURIComponent(prompt)}`;
    const eventSource = new EventSource(url);

    eventSource.onmessage = (event) => {
      if (event.data === '[DONE]') {
        eventSource.close();
        setStreaming(false);
      } else {
        setOutput((prev) => prev + event.data);
      }
    };

    eventSource.onerror = () => {
      eventSource.close();
      setStreaming(false);
    };
  };

  return (
    <div className="w-full bg-slate-900 border border-hexaware-border/30 rounded-card p-5 shadow-sm">
      <div className="flex items-center space-x-2 mb-3 pb-2 border-b border-hexaware-border/20">
        <Sparkles className="h-4 w-4 text-hexaware-electric" />
        <h4 className="text-xs font-headline font-semibold text-slate-200 tracking-wider">
          AI Copilot
        </h4>
      </div>

      {output && (
        <div className="mb-4 p-4 rounded-button bg-slate-950/70 border border-hexaware-border/20 text-sm text-slate-200 leading-relaxed font-body whitespace-pre-wrap">
          {output}
          {streaming && <span className="inline-block w-1.5 h-4 ml-1 bg-hexaware-electric animate-pulse" />}
        </div>
      )}

      <form onSubmit={handleStream} className="flex gap-2">
        <input
          type="text"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder={placeholder}
          disabled={streaming}
          className="flex-1 px-3.5 py-2 bg-slate-950 border border-hexaware-border/40 rounded-button text-sm text-white placeholder-slate-500 focus:outline-none focus:border-hexaware-electric transition"
        />
        <Button type="submit" disabled={streaming || !prompt.trim()} size="sm">
          {streaming ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
          <span>Send</span>
        </Button>
      </form>
    </div>
  );
};
