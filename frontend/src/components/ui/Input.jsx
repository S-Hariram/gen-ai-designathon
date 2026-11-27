import React from 'react';
import { cn } from '../../utils/cn';

export const Input = ({ label, error, className, ...props }) => {
  return (
    <div className="w-full">
      {label && (
        <label className="block text-xs font-headline font-medium text-slate-300 mb-1.5">
          {label}
        </label>
      )}
      <input
        className={cn(
          'w-full px-3.5 py-2 bg-slate-900 border border-hexaware-border/40 rounded-button text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-hexaware-electric focus:ring-1 focus:ring-hexaware-electric transition duration-150',
          error && 'border-hexaware-error focus:border-hexaware-error focus:ring-hexaware-error',
          className
        )}
        {...props}
      />
      {error && <p className="text-xs text-rose-400 mt-1">{error}</p>}
    </div>
  );
};

export const Textarea = ({ label, error, className, rows = 3, ...props }) => {
  return (
    <div className="w-full">
      {label && (
        <label className="block text-xs font-headline font-medium text-slate-300 mb-1.5">
          {label}
        </label>
      )}
      <textarea
        rows={rows}
        className={cn(
          'w-full px-3.5 py-2 bg-slate-900 border border-hexaware-border/40 rounded-button text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-hexaware-electric focus:ring-1 focus:ring-hexaware-electric transition duration-150 resize-none',
          error && 'border-hexaware-error focus:border-hexaware-error focus:ring-hexaware-error',
          className
        )}
        {...props}
      />
      {error && <p className="text-xs text-rose-400 mt-1">{error}</p>}
    </div>
  );
};
