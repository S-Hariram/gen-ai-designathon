import React from 'react';
import { cn } from '../../utils/cn';

export const Button = ({
  children,
  className,
  variant = 'primary',
  size = 'md',
  disabled,
  ...props
}) => {
  const baseStyles = 'inline-flex items-center justify-center font-headline font-medium transition duration-150 disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none';

  const variants = {
    primary: 'bg-hexaware-blue hover:bg-[#3223be] text-white rounded-button shadow-sm',
    secondary: 'bg-slate-900 border border-hexaware-border/40 hover:bg-slate-800 text-slate-200 rounded-button',
    electric: 'bg-hexaware-electric/20 border border-hexaware-electric/40 hover:bg-hexaware-electric/30 text-hexaware-electric rounded-button',
    ghost: 'bg-transparent hover:bg-slate-800 text-slate-300 rounded-button',
    danger: 'bg-hexaware-error hover:bg-red-700 text-white rounded-button',
  };

  const sizes = {
    sm: 'text-xs px-3 py-1.5 gap-1.5',
    md: 'text-sm px-4 py-2 gap-2',
    lg: 'text-base px-5 py-2.5 gap-2.5',
  };

  return (
    <button
      className={cn(baseStyles, variants[variant], sizes[size], className)}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  );
};
