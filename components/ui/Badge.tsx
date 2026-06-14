import * as React from 'react';

import { cn } from '@/lib/theme';

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'accent' | 'outline' | 'secondary';
}

export default function Badge({
  className,
  variant = 'secondary',
  children,
  ...props
}: BadgeProps): React.JSX.Element {
  const baseStyles =
    'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-mono font-medium transition-colors';

  const variants = {
    accent: 'bg-accent/10 text-accent border border-accent/20',
    outline: 'border border-border text-text-secondary bg-transparent',
    secondary: 'bg-bg-secondary text-text-secondary border border-transparent',
  };

  return (
    <span className={cn(baseStyles, variants[variant], className)} {...props}>
      {children}
    </span>
  );
}
