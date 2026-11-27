import React from 'react';
import { cn } from '../../utils/cn';

export const Badge = ({ children, variant = 'default', className, ...props }) => {
  const variants = {
    default: 'bg-slate-800 text-slate-300 border-slate-700',
    primary: 'bg-hexaware-blue/15 text-indigo-300 border-hexaware-blue/30',
    electric: 'bg-hexaware-electric/15 text-cyan-300 border-hexaware-electric/30',
    success: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30',
    warning: 'bg-hexaware-honey/15 text-amber-300 border-hexaware-honey/30',
    danger: 'bg-hexaware-error/15 text-rose-400 border-hexaware-error/30',
  };

  return (
    <span
      className={cn(
        'inline-flex items-center text-xs font-medium px-2.5 py-0.5 rounded-full border',
        variants[variant],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
};
