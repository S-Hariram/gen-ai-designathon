import React from 'react';
import ReactDOM from 'react-dom/client';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ToastProvider } from './components/ui/Toast';
import App from './App';
import './index.css';
import { logger } from './utils/logger';

// Create a client with hackathon-optimized caching (5 minutes stale time)
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // Data stays fresh for 5 mins (instant tab switching)
      gcTime: 1000 * 60 * 15,    // Cached in memory for 15 mins
      retry: 1,
      refetchOnWindowFocus: false, // Prevents sudden unexpected network queries during live presentations
    },
  },
});

logger.info('APP', 'TanStack Query Client Initialized with 5m Cache');

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <QueryClientProvider client={queryClient}>
      <ToastProvider>
        <App />
      </ToastProvider>
    </QueryClientProvider>
  </React.StrictMode>
);
