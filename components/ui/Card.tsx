import * as React from 'react';

import { cn } from '@/lib/theme';

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  hoverable?: boolean;
}

export default function Card({
  className,
  hoverable = false,
  children,
  ...props
}: CardProps): React.JSX.Element {
  const baseStyles = 'rounded border border-border bg-bg-secondary p-6 transition-all';
  const hoverStyles = hoverable ? 'hover:border-accent/40 hover:shadow-lg' : '';

  return (
    <div className={cn(baseStyles, hoverStyles, className)} {...props}>
      {children}
    </div>
  );
}
