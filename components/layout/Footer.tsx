'use client';

import * as React from 'react';

import Link from 'next/link';

export default function Footer(): React.JSX.Element {
  const currentYear = new Date().getFullYear();

  const handleScrollToTop = (): void => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-border bg-bg-primary py-12 transition-colors relative overflow-hidden">
      {/* Decorative grid element */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.02] dark:opacity-[0.05]">
        <div className="absolute left-1/4 top-0 bottom-0 w-px bg-text-primary" />
        <div className="absolute left-3/4 top-0 bottom-0 w-px bg-text-primary" />
      </div>

      <div className="mx-auto max-w-5xl px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pb-8 border-b border-border/50">
          {/* Column 1: Info & Branding */}
          <div className="flex flex-col gap-3">
            <h3 className="font-serif text-lg font-bold text-accent">İsmail Yahya</h3>
            <p className="text-xs text-text-secondary leading-relaxed max-w-xs font-sans">
              Computer Engineer specializing in production-grade web applications and machine
              learning pipelines.
            </p>
            {/* Pulsing Status Indicator */}
            <div className="flex items-center gap-2 mt-1">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span className="font-mono text-[10px] tracking-wider text-text-secondary uppercase">
                Available for opportunities
              </span>
            </div>
          </div>

          {/* Column 2: Navigation */}
          <div className="flex flex-col gap-3">
            <h4 className="font-mono text-xs font-bold tracking-wider text-text-primary uppercase">
              Navigation
            </h4>
            <nav className="grid grid-cols-2 gap-2 text-xs font-mono">
              <Link
                href="/#projects"
                className="hover:text-accent transition-colors text-text-secondary"
              >
                &gt; Projects
              </Link>
              <Link
                href="/#skills"
                className="hover:text-accent transition-colors text-text-secondary"
              >
                &gt; Skills
              </Link>
              <Link
                href="/#experience"
                className="hover:text-accent transition-colors text-text-secondary"
              >
                &gt; Experience
              </Link>
              <Link
                href="/blog"
                className="hover:text-accent transition-colors text-text-secondary"
              >
                &gt; Blog
              </Link>
              <Link
                href="/#faq"
                className="hover:text-accent transition-colors text-text-secondary"
              >
                &gt; FAQ
              </Link>
            </nav>
          </div>

          {/* Column 3: Connect & Contact */}
          <div className="flex flex-col gap-3">
            <h4 className="font-mono text-xs font-bold tracking-wider text-text-primary uppercase">
              Connect
            </h4>
            <div className="flex flex-col gap-2 text-xs font-mono">
              <a
                href="https://github.com/ismail-yahya"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-accent transition-colors text-text-secondary"
              >
                <span>&gt; GitHub</span>
              </a>
              <a
                href="https://linkedin.com/in/ismail-yahya"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-accent transition-colors text-text-secondary"
              >
                <span>&gt; LinkedIn</span>
              </a>
              <a
                href="mailto:ismailyahyayos@gmail.com"
                className="inline-flex items-center gap-1 hover:text-accent transition-colors text-text-secondary"
              >
                <span>&gt; Email</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 text-[11px] font-mono text-text-secondary">
          <div className="flex items-center gap-1.5 flex-wrap justify-center sm:justify-start">
            <span>&copy; {currentYear}</span>
            <span className="text-accent/50">{'//'}</span>
            <span className="text-text-primary font-semibold">İsmail Yahya</span>
            <span className="text-accent/50">{'//'}</span>
            <span>All rights reserved</span>
          </div>

          <button
            onClick={handleScrollToTop}
            type="button"
            className="flex items-center gap-1 hover:text-accent transition-colors focus-visible:ring-1 focus-visible:ring-accent focus-visible:outline-none rounded px-2 py-1 border border-border bg-bg-secondary text-[10px]"
          >
            <span>Back to top</span>
            <span className="text-xs">&uarr;</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
