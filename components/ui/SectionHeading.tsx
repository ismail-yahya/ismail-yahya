import * as React from 'react';

import { cn } from '@/lib/theme';

export interface SectionHeadingProps extends React.HTMLAttributes<HTMLDivElement> {
  title: string;
  subtitle?: string;
  number?: string;
}

export default function SectionHeading({
  className,
  title,
  subtitle,
  number,
  ...props
}: SectionHeadingProps): React.JSX.Element {
  return (
    <div className={cn('flex flex-col mb-12', className)} {...props}>
      <div className="flex items-baseline gap-2">
        {number && (
          <span className="font-mono text-lg font-bold text-accent md:text-xl">{number}</span>
        )}
        <h2 className="font-serif text-3xl font-bold tracking-tight text-text-primary md:text-4xl">
          {title}
        </h2>
      </div>
      {subtitle && (
        <p className="mt-2 font-sans text-sm text-text-secondary md:text-base max-w-2xl">
          {subtitle}
        </p>
      )}
    </div>
  );
}
