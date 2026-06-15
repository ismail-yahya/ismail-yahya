import * as React from 'react';

import SectionHeading from '@/components/ui/SectionHeading';
import { stats as defaultStats } from '@/data/stats';
import { type Stat } from '@/types';

interface StatsSectionProps {
  stats?: Stat[];
  className?: string;
}

/**
 * Renders a premium bar-style chart with growth animations on hover.
 */
function BarChart(): React.JSX.Element {
  return (
    <svg
      className="w-full h-16 text-text-secondary overflow-visible"
      viewBox="0 0 120 48"
      fill="none"
    >
      <defs>
        <linearGradient id="barGrad" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.2" />
          <stop offset="100%" stopColor="var(--accent)" />
        </linearGradient>
      </defs>
      {[
        { x: 10, y: 32, h: 12, delay: '0s' },
        { x: 30, y: 24, h: 20, delay: '0.15s' },
        { x: 50, y: 16, h: 28, delay: '0.3s' },
        { x: 70, y: 8, h: 36, delay: '0.45s' },
        { x: 90, y: 20, h: 24, delay: '0.6s' },
      ].map((b, idx) => (
        <rect
          key={idx}
          x={b.x}
          y={b.y}
          width="12"
          height={b.h}
          rx="2"
          className="transition-all duration-700 ease-out fill-transparent stroke-border bar-rect"
          strokeWidth="1.5"
          style={{
            animation: `growBar 1.5s ease-out forwards ${b.delay}`,
            transformOrigin: 'bottom',
          }}
        />
      ))}
      <line x1="5" y1="45" x2="115" y2="45" className="stroke-border/60" strokeWidth="1.5" />
    </svg>
  );
}

/**
 * Renders a sleek line chart with area gradient and glowing points.
 */
function LineChart(): React.JSX.Element {
  return (
    <svg
      className="w-full h-16 text-text-secondary overflow-visible"
      viewBox="0 0 120 48"
      fill="none"
    >
      <defs>
        <linearGradient id="lineGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.25" />
          <stop offset="100%" stopColor="var(--accent)" stopOpacity="0" />
        </linearGradient>
      </defs>
      {/* Area under the path */}
      <path
        d="M 10 40 L 10 32 L 32 26 L 54 10 L 76 18 L 98 4 L 98 40 Z"
        fill="url(#lineGrad)"
        className="opacity-0 transition-opacity duration-1000 ease-in-out line-area"
        style={{ animation: 'fadeIn 1s ease-in-out forwards 0.5s' }}
      />
      {/* Stroke path */}
      <path
        d="M 10 32 L 32 26 L 54 10 L 76 18 L 98 4"
        className="stroke-accent line-path"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray="200"
        strokeDashoffset="200"
        style={{ animation: 'drawLine 1.8s cubic-bezier(0.4, 0, 0.2, 1) forwards' }}
      />
      {/* Nodes */}
      {[
        { cx: 10, cy: 32, delay: '0.2s' },
        { cx: 32, cy: 26, delay: '0.4s' },
        { cx: 54, cy: 10, delay: '0.6s' },
        { cx: 76, cy: 18, delay: '0.8s' },
        { cx: 98, cy: 4, delay: '1s', glow: true },
      ].map((pt, idx) => (
        <g key={idx}>
          {pt.glow && (
            <circle cx={pt.cx} cy={pt.cy} r="6" className="fill-accent/30 animate-ping" />
          )}
          <circle
            cx={pt.cx}
            cy={pt.cy}
            r="3.5"
            className={`fill-bg-primary stroke-accent transition-all duration-300 hover:r-5 ${pt.glow ? 'fill-accent stroke-accent' : 'stroke-border'}`}
            strokeWidth="2"
            style={{
              opacity: 0,
              animation: `fadeIn 0.5s ease-out forwards ${pt.delay}`,
            }}
          />
        </g>
      ))}
    </svg>
  );
}

/**
 * Renders a contribution grid-style chart with sequential pulse animations.
 */
function GridChart(): React.JSX.Element {
  return (
    <svg
      className="w-full h-16 text-text-secondary overflow-visible"
      viewBox="0 0 120 48"
      fill="none"
    >
      {Array.from({ length: 6 }).map((_, col) =>
        Array.from({ length: 3 }).map((_, row) => {
          const isHighlighted = (col * 2 + row * 3) % 4 === 0;
          const delay = (col + row) * 0.1;
          return (
            <rect
              key={`${col}-${row}`}
              x={6 + col * 18}
              y={4 + row * 14}
              width="13"
              height="10"
              rx="2.5"
              className={`transition-all duration-300 stroke-border grid-cell ${
                isHighlighted ? 'fill-accent/20 stroke-accent/50' : 'fill-transparent'
              }`}
              strokeWidth="1.5"
              style={{
                animation: isHighlighted ? `gridPulse 3s ease-in-out infinite alternate` : 'none',
                animationDelay: `${delay}s`,
              }}
            />
          );
        }),
      )}
    </svg>
  );
}

/**
 * Renders an elegant circular radial gauge chart.
 */
function RadialChart(): React.JSX.Element {
  const radius = 18;
  const circumference = 2 * Math.PI * radius;
  const targetOffset = circumference * (1 - 0.75); // 75% complete

  return (
    <svg
      className="w-full h-16 text-text-secondary overflow-visible"
      viewBox="0 0 120 48"
      fill="none"
    >
      <circle cx="60" cy="24" r={radius} className="stroke-border/40" strokeWidth="3.5" />
      <circle
        cx="60"
        cy="24"
        r={radius}
        className="stroke-accent transition-all duration-1000 ease-out"
        strokeWidth="3.5"
        strokeLinecap="round"
        transform="rotate(-90 60 24)"
        style={
          {
            animation: 'drawRadial 1.5s cubic-bezier(0.4, 0, 0.2, 1) forwards 0.2s',
            strokeDasharray: circumference,
            strokeDashoffset: circumference,
            '--target-offset': targetOffset,
          } as React.CSSProperties & Record<string, string | number>
        }
      />
      <circle cx="60" cy="24" r="3" className="fill-accent animate-pulse" />
    </svg>
  );
}

/**
 * StatsSection displays high-level professional statistics with custom
 * animated, interactive SVG charts and glowing cards.
 */
export default function StatsSection({
  stats = defaultStats,
  className = '',
}: StatsSectionProps): React.JSX.Element {
  return (
    <section id="stats" className={`scroll-mt-24 ${className}`}>
      <style
        dangerouslySetInnerHTML={{
          __html: `
        @keyframes growBar {
          from {
            height: 0;
            y: 44;
            fill: transparent;
            stroke: var(--border);
          }
          to {
            fill: url(#barGrad);
            stroke: var(--accent);
          }
        }
        @keyframes drawLine {
          to {
            stroke-dashoffset: 0;
          }
        }
        @keyframes fadeIn {
          to {
            opacity: 1;
          }
        }
        @keyframes gridPulse {
          0% {
            fill: rgba(var(--accent), 0.05);
            stroke: var(--border);
          }
          50% {
            fill: rgba(249, 115, 22, 0.35); /* Accent fallback */
            fill: color-mix(in srgb, var(--accent) 35%, transparent);
            stroke: var(--accent);
            filter: drop-shadow(0 0 2px var(--accent));
          }
          100% {
            fill: rgba(var(--accent), 0.05);
            stroke: var(--border);
          }
        }
        @keyframes drawRadial {
          to {
            stroke-dashoffset: var(--target-offset);
          }
        }
        .stat-card {
          position: relative;
          overflow: hidden;
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
        }
        .stat-card::before {
          content: '';
          position: absolute;
          inset: 0;
          border-radius: inherit;
          padding: 1px;
          background: linear-gradient(to bottom right, transparent, transparent);
          -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
          -webkit-mask-composite: xor;
          mask-composite: exclude;
          pointer-events: none;
          transition: background 0.4s ease;
        }
        .stat-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 12px 30px -10px rgba(0, 0, 0, 0.15);
          background-color: color-mix(in srgb, var(--bg-secondary) 90%, var(--accent) 3%);
          border-color: color-mix(in srgb, var(--border) 60%, var(--accent) 40%);
        }
        .dark .stat-card:hover {
          box-shadow: 0 12px 30px -10px rgba(0, 0, 0, 0.5);
          background-color: color-mix(in srgb, var(--bg-secondary) 95%, var(--accent) 5%);
        }
        .stat-card:hover::before {
          background: linear-gradient(135deg, var(--accent) 0%, transparent 60%);
        }
      `,
        }}
      />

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
              className="stat-card flex flex-col p-6 rounded-xl border border-border bg-bg-secondary justify-between gap-6 group"
            >
              {/* Stat Value & Unit */}
              <div className="flex flex-col gap-1">
                <span className="font-mono text-text-secondary text-xs uppercase tracking-widest font-semibold transition-colors duration-300 group-hover:text-accent">
                  {stat.label}
                </span>
                <div className="flex items-baseline gap-1 mt-2">
                  <span className="font-serif text-4xl md:text-5xl font-black text-text-primary group-hover:text-accent transition-colors duration-300">
                    {stat.value}
                  </span>
                  <span className="font-mono text-text-secondary text-xs font-semibold ml-1 uppercase tracking-wider">
                    {stat.unit}
                  </span>
                </div>
              </div>

              {/* Wireframe Chart Container */}
              <div className="pt-5 border-t border-border/40 flex items-center justify-center min-h-[72px]">
                {stat.chartType === 'bar' && <BarChart />}
                {stat.chartType === 'line' && <LineChart />}
                {stat.chartType === 'grid' && <GridChart />}
                {stat.chartType === 'radial' && <RadialChart />}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
