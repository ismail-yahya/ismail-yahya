import * as React from 'react';

import AsciiHeading from '@/components/ui/AsciiHeading';
import CVSelector from '@/components/ui/CVSelector';
import TerminalWindow from '@/components/ui/TerminalWindow';

interface HeroSectionProps {
  className?: string;
}

/**
 * HeroSection renders the main intro for Ismail Yahya.
 * Includes retro AsciiHeading, terminal window mockup, and CTAs.
 */
export default function HeroSection({ className = '' }: HeroSectionProps): React.JSX.Element {
  return (
    <section
      id="hero"
      className={`min-h-[85vh] flex flex-col justify-center py-12 md:py-20 scroll-mt-24 ${className}`}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        {/* Left Side Info */}
        <div className="lg:col-span-7 flex flex-col gap-6 text-left">
          <div className="flex flex-col gap-2">
            <span className="font-mono text-accent text-sm md:text-base tracking-widest font-semibold block">
              &gt;_ WELCOME_TO_PORTFOLIO
            </span>
            <AsciiHeading
              text="İsmail Yahya"
              className="text-4xl sm:text-5xl md:text-6xl tracking-tight"
            />
          </div>

          <h2 className="font-mono text-lg sm:text-xl md:text-2xl text-text-primary font-semibold">
            &gt; Full Stack Developer &amp; AI Engineer
          </h2>

          <p className="font-sans text-sm sm:text-base text-text-secondary leading-relaxed max-w-xl">
            Computer Engineering graduate specializing in building production-grade web applications
            and machine learning pipelines. Track record of delivering complete systems, from
            multi-tenant SaaS platforms to real-time sign language recognition systems.
          </p>

          <div className="flex flex-wrap items-center gap-4 mt-2">
            {/* Primary CTA: scroll-to-projects */}
            <a
              href="#projects"
              className="inline-flex items-center justify-center rounded bg-accent px-6 py-3 text-sm font-semibold text-white dark:text-[#dad7cd] hover:bg-accent-hover focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none transition-colors duration-200"
            >
              View My Work
            </a>

            {/* Secondary CTA: select & view CV */}
            <CVSelector>
              <button
                type="button"
                className="inline-flex items-center justify-center rounded border border-border bg-transparent px-6 py-3 text-sm font-semibold text-text-primary hover:bg-bg-secondary focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none transition-colors duration-200"
              >
                Download CV
              </button>
            </CVSelector>
          </div>
        </div>

        {/* Right Side Terminal Mockup */}
        <div className="lg:col-span-5 w-full flex justify-center lg:justify-end">
          <TerminalWindow />
        </div>
      </div>
    </section>
  );
}
