import * as React from 'react';

import { cn } from '@/lib/theme';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'outline';
  size?: 'sm' | 'md' | 'lg';
}

export default function Button({
  className,
  variant = 'primary',
  size = 'md',
  children,
  ...props
}: ButtonProps): React.JSX.Element {
  const baseStyles =
    'inline-flex items-center justify-center rounded font-medium transition-colors focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50';

  const variants = {
    primary: 'bg-accent text-white dark:text-[#dad7cd] hover:bg-accent-hover',
    secondary: 'bg-bg-secondary text-text-primary hover:bg-border',
    outline: 'border border-border bg-transparent text-text-primary hover:bg-bg-secondary',
    ghost: 'bg-transparent text-text-secondary hover:bg-bg-secondary hover:text-text-primary',
  };

  const sizes = {
    sm: 'px-3 py-1.5 text-xs font-mono',
    md: 'px-4 py-2 text-sm',
    lg: 'px-6 py-3 text-base',
  };

  return (
    <button className={cn(baseStyles, variants[variant], sizes[size], className)} {...props}>
      {children}
    </button>
  );
}
