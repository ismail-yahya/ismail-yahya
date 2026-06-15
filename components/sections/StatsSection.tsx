import * as React from 'react';

import SectionHeading from '@/components/ui/SectionHeading';
import { stats as defaultStats } from '@/data/stats';
import { type Stat } from '@/types';

interface StatsSectionProps {
  stats?: Stat[];
  className?: string;
}

/**
 * Renders a bar-style wireframe chart.
 */
function BarChart(): React.JSX.Element {
  return (
    <svg className="w-full h-12 text-text-secondary" viewBox="0 0 120 40" fill="none">
      <rect
        x="10"
        y="25"
        width="12"
        height="15"
        className="stroke-border"
        strokeWidth="1"
        strokeDasharray="2 2"
      />
      <rect
        x="32"
        y="18"
        width="12"
        height="22"
        className="stroke-border"
        strokeWidth="1"
        strokeDasharray="2 2"
      />
      <rect
        x="54"
        y="12"
        width="12"
        height="28"
        className="stroke-border"
        strokeWidth="1"
        strokeDasharray="2 2"
      />
      <rect
        x="76"
        y="5"
        width="12"
        height="35"
        className="stroke-accent fill-accent/10"
        strokeWidth="1"
      />
      <rect
        x="98"
        y="15"
        width="12"
        height="25"
        className="stroke-border"
        strokeWidth="1"
        strokeDasharray="2 2"
      />
    </svg>
  );
}

/**
 * Renders a line-style wireframe chart.
 */
function LineChart(): React.JSX.Element {
  return (
    <svg className="w-full h-12 text-text-secondary" viewBox="0 0 120 40" fill="none">
      <path
        d="M10 32 L32 28 L54 12 L76 18 L98 5"
        className="stroke-accent"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="10" cy="32" r="3" className="fill-bg-primary stroke-border" strokeWidth="1" />
      <circle cx="32" cy="28" r="3" className="fill-bg-primary stroke-border" strokeWidth="1" />
      <circle cx="54" cy="12" r="3" className="fill-bg-primary stroke-border" strokeWidth="1" />
      <circle cx="76" cy="18" r="3" className="fill-bg-primary stroke-border" strokeWidth="1" />
      <circle cx="98" cy="5" r="3" className="fill-accent stroke-accent" strokeWidth="1" />
      {/* Reference line */}
      <line
        x1="10"
        y1="35"
        x2="110"
        y2="35"
        className="stroke-border"
        strokeWidth="1"
        strokeDasharray="2 4"
      />
    </svg>
  );
}

/**
 * Renders a grid-style wireframe chart.
 */
function GridChart(): React.JSX.Element {
  return (
    <svg className="w-full h-12 text-text-secondary" viewBox="0 0 120 40" fill="none">
      {Array.from({ length: 6 }).map((_, col) =>
        Array.from({ length: 2 }).map((_, row) => {
          const isHighlighted = (col + row) % 3 === 0;
          return (
            <rect
              key={`${col}-${row}`}
              x={10 + col * 18}
              y={6 + row * 16}
              width="12"
              height="10"
              rx="2"
              className={
                isHighlighted ? 'fill-accent/20 stroke-accent' : 'fill-transparent stroke-border'
              }
              strokeWidth="1"
            />
          );
        }),
      )}
    </svg>
  );
}

/**
 * StatsSection displays high-level professional statistics with custom
 * wireframe SVG charts (bar, line, grid).
 */
export default function StatsSection({
  stats = defaultStats,
  className = '',
}: StatsSectionProps): React.JSX.Element {
  return (
    <section id="stats" className={`scroll-mt-24 ${className}`}>
      <SectionHeading
        number="01"
        title="Stats &amp; Impact"
        subtitle="A quick overview of professional metrics and professional background."
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
        {stats.map((stat, index) => {
          return (
            <div
              key={index}
              className="flex flex-col p-6 rounded-lg border border-border bg-bg-secondary justify-between gap-6"
            >
              {/* Stat Value & Unit */}
              <div className="flex flex-col gap-1">
                <span className="font-mono text-text-secondary text-xs uppercase tracking-wider">
                  {stat.label}
                </span>
                <div className="flex items-baseline gap-1 mt-1">
                  <span className="font-serif text-4xl md:text-5xl font-bold text-accent">
                    {stat.value}
                  </span>
                  <span className="font-mono text-text-secondary text-sm">{stat.unit}</span>
                </div>
              </div>

              {/* Wireframe Chart */}
              <div className="pt-4 border-t border-border/50 flex items-center justify-center">
                {stat.chartType === 'bar' && <BarChart />}
                {stat.chartType === 'line' && <LineChart />}
                {stat.chartType === 'grid' && <GridChart />}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
