import React from 'react';
import { cn } from '../../utils/cn';

export const Card = ({ children, className, ...props }) => {
  return (
    <div
      className={cn(
        'bg-slate-900 border border-hexaware-border/30 rounded-card p-6 shadow-sm',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
};
