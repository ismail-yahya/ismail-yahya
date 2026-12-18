'use client';
// 'use client' required because: manages scroll state, active section tracking, route changes, and mobile menu state.

import * as React from 'react';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

import ThemeToggle from '@/components/layout/ThemeToggle';
import { cn } from '@/lib/theme';

interface NavLink {
  label: string;
  href: string;
  sectionId: string | null;
}

interface IconProps {
  className?: string;
}

const NAV_LINKS: NavLink[] = [
  { label: 'Home', href: '/#hero', sectionId: 'hero' },
  { label: 'Projects', href: '/#projects', sectionId: 'projects' },
  { label: 'Skills', href: '/#skills', sectionId: 'skills' },
  { label: 'Certifications', href: '/#certifications', sectionId: 'certifications' },
  { label: 'Experience', href: '/#experience', sectionId: 'experience' },
  { label: 'Blog', href: '/blog', sectionId: null },
  { label: 'FAQ', href: '/#faq', sectionId: 'faq' },
];

const SCROLL_THRESHOLD = 40;
const ACTIVE_SECTION_OFFSET = 200;
const FOCUS_RING =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg-primary';

/**
 * Navbar renders the fixed floating navigation bar cloned from the Owais Media
 * design and adapted to the portfolio's sections, theme tokens, and LTR layout.
 */
export default function Navbar(): React.JSX.Element {
  const pathname = usePathname();
  const [scrolled, setScrolled] = React.useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const [activeSection, setActiveSection] = React.useState('hero');

  React.useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  React.useEffect(() => {
    const handleScroll = (): void => {
      setScrolled(window.scrollY > SCROLL_THRESHOLD);

      if (pathname !== '/') {
        setActiveSection(pathname.startsWith('/blog') ? 'blog' : '');
        return;
      }

      const scrollPosition = window.scrollY + ACTIVE_SECTION_OFFSET;
      let currentSection = 'hero';

      for (const link of NAV_LINKS) {
        if (!link.sectionId) {
          continue;
        }
        const sectionEl = document.getElementById(link.sectionId);
        if (sectionEl && sectionEl.offsetTop <= scrollPosition) {
          currentSection = link.sectionId;
        }
      }

      setActiveSection(currentSection);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [pathname]);

  const isLinkActive = (link: NavLink): boolean => {
    if (link.sectionId) {
      return activeSection === link.sectionId;
    }
    return pathname.startsWith(link.href);
  };

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 motion-safe:transition-all motion-safe:duration-500 motion-safe:ease-cinematic">
      {/* ========================================================================= */}
      {/* DESKTOP & TABLET NAVBAR (hidden on small screens)                          */}
      {/* ========================================================================= */}
      <div className="pointer-events-auto hidden w-full lg:block">
        <div
          className={cn(
            'mx-auto motion-safe:transition-all motion-safe:duration-500 motion-safe:ease-cinematic',
            scrolled
              ? 'mt-4 w-[92%] max-w-6xl rounded-full border border-border bg-[color-mix(in_srgb,var(--bg-primary)_88%,transparent)] px-6 py-2.5 shadow-xl backdrop-blur-xl'
              : 'w-full max-w-7xl bg-transparent px-8 py-6',
          )}
        >
          <div className="flex items-center justify-between">
            {/* Brand Logo & Title */}
            <Link
              href="/#hero"
              className={cn(
                'group flex items-center gap-3 rounded-xl motion-safe:transition-transform motion-safe:duration-300 hover:scale-[1.02]',
                FOCUS_RING,
              )}
            >
              <div
                className={cn(
                  'relative flex shrink-0 items-center justify-center rounded-xl bg-accent font-serif font-bold text-white shadow-sm dark:text-[#dad7cd] motion-safe:transition-all motion-safe:duration-500',
                  scrolled ? 'h-9 w-10 text-sm' : 'h-11 w-14 text-lg',
                )}
              >
                IY
              </div>

              <div className="flex flex-col text-left">
                <span className="flex items-center gap-1.5 text-base font-black tracking-tight text-text-primary">
                  İsmail Yahya
                  <span className="inline-block h-2 w-2 rounded-full bg-accent motion-safe:animate-pulse" />
                </span>
                {!scrolled && (
                  <span className="text-[11px] font-bold text-text-secondary motion-safe:transition-all motion-safe:duration-300">
                    Full Stack &amp; AI Engineer
                  </span>
                )}
              </div>
            </Link>

            {/* Navigation Links Pill Bar */}
            <nav
              aria-label="Primary"
              className={cn(
                'flex items-center gap-0.5 rounded-full motion-safe:transition-all motion-safe:duration-500',
                scrolled
                  ? 'border border-border bg-bg-secondary p-1'
                  : 'border border-border bg-[color-mix(in_srgb,var(--bg-primary)_75%,transparent)] px-2 py-1.5 shadow-sm backdrop-blur-md',
              )}
            >
              {NAV_LINKS.map((link) => {
                const isActive = isLinkActive(link);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    aria-current={isActive ? 'page' : undefined}
                    className={cn(
                      'relative rounded-full px-3 py-1.5 text-xs font-bold motion-safe:transition-all motion-safe:duration-300',
                      FOCUS_RING,
                      isActive
                        ? 'bg-accent text-white shadow-sm dark:text-[#dad7cd]'
                        : 'text-text-primary hover:bg-bg-primary hover:text-accent',
                    )}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>

            {/* Action CTA Button */}
            <div className="flex items-center gap-3">
              <Link
                href="/#contact"
                className={cn(
                  'group inline-flex items-center gap-2 rounded-full bg-accent font-bold text-white shadow-md motion-safe:transition-all motion-safe:duration-300 hover:-translate-y-0.5 hover:bg-accent-hover hover:shadow-lg dark:text-[#dad7cd]',
                  FOCUS_RING,
                  scrolled ? 'px-4 py-2 text-xs' : 'px-5 py-2.5 text-xs',
                )}
              >
                <CalendarIcon className="h-3.5 w-3.5" />
                <span>Get in Touch</span>
                <ArrowRightIcon className="h-3.5 w-3.5 motion-safe:transition-transform group-hover:translate-x-1" />
              </Link>
              <ThemeToggle />
            </div>
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* MOBILE NAVBAR & FLOATING PILL (visible on small screens)                   */}
      {/* ========================================================================= */}
      <div className="pointer-events-auto block w-full px-4 lg:hidden">
        {/* 1. UNSCROLLED MOBILE STATE */}
        {!scrolled && (
          <div className="flex w-full items-center justify-between py-4 motion-safe:transition-all motion-safe:duration-500">
            {/* Brand Logo */}
            <Link href="/#hero" className={cn('flex items-center gap-2.5 rounded-xl', FOCUS_RING)}>
              <div className="flex h-10 w-11 shrink-0 items-center justify-center rounded-xl bg-accent font-serif text-base font-bold text-white shadow-sm dark:text-[#dad7cd]">
                IY
              </div>
              <div className="flex flex-col text-left">
                <span className="flex items-center gap-1 text-sm font-black text-text-primary">
                  İsmail Yahya
                  <span className="inline-block h-1.5 w-1.5 rounded-full bg-accent motion-safe:animate-pulse" />
                </span>
                <span className="text-[10px] font-bold text-text-secondary">
                  Full Stack Developer
                </span>
              </div>
            </Link>

            {/* Right Buttons: Theme, CTA & Menu */}
            <div className="flex items-center gap-2">
              <Link
                href="/#contact"
                className={cn(
                  'inline-flex items-center rounded-full bg-accent px-3.5 py-2 text-xs font-bold text-white shadow-sm hover:bg-accent-hover dark:text-[#dad7cd]',
                  FOCUS_RING,
                )}
              >
                <span>Contact</span>
              </Link>

              <ThemeToggle />

              <button
                type="button"
                onClick={() => setMobileMenuOpen((isOpen) => !isOpen)}
                className={cn(
                  'flex h-9 w-9 items-center justify-center rounded-full border border-border bg-bg-primary text-text-primary shadow-sm hover:text-accent',
                  FOCUS_RING,
                )}
                aria-label={mobileMenuOpen ? 'Close main menu' : 'Open main menu'}
                aria-expanded={mobileMenuOpen}
                aria-controls="mobile-navigation"
              >
                {mobileMenuOpen ? (
                  <CloseIcon className="h-4 w-4" />
                ) : (
                  <MenuIcon className="h-4 w-4" />
                )}
              </button>
            </div>
          </div>
        )}

        {/* 2. SCROLLED MOBILE FLOATING PILL BADGE */}
        {scrolled && (
          <div className="fixed inset-x-4 top-3 z-50 mx-auto max-w-[92%] motion-safe:animate-fade-in lg:hidden">
            <div className="flex items-center justify-between rounded-full border border-accent-hover bg-accent px-3.5 py-2 text-white shadow-2xl backdrop-blur-xl dark:text-[#dad7cd]">
              {/* Mini Brand Icon & Title */}
              <Link
                href="/#hero"
                className={cn('flex items-center gap-2 rounded-full', FOCUS_RING)}
              >
                <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white/15 p-1 font-serif text-[10px] font-bold">
                  IY
                </div>
                <span className="text-xs font-black tracking-tight">İsmail Yahya</span>
              </Link>

              {/* Action Buttons: Quick CTA, Theme & Drawer Trigger */}
              <div className="flex items-center gap-2">
                <Link
                  href="/#contact"
                  className={cn(
                    'rounded-full bg-bg-primary px-3 py-1 text-[11px] font-black text-text-primary shadow-sm hover:bg-bg-secondary',
                    FOCUS_RING,
                  )}
                >
                  Get in Touch
                </Link>

                <ThemeToggle />

                <button
                  type="button"
                  onClick={() => setMobileMenuOpen((isOpen) => !isOpen)}
                  className={cn(
                    'flex h-7 w-7 items-center justify-center rounded-full bg-white/20 text-white hover:bg-white/30',
                    FOCUS_RING,
                  )}
                  aria-label={mobileMenuOpen ? 'Close main menu' : 'Open main menu'}
                  aria-expanded={mobileMenuOpen}
                  aria-controls="mobile-navigation"
                >
                  {mobileMenuOpen ? (
                    <CloseIcon className="h-3.5 w-3.5" />
                  ) : (
                    <MenuIcon className="h-3.5 w-3.5" />
                  )}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* ========================================================================= */}
      {/* MOBILE DRAWER MODAL MENU                                                   */}
      {/* ========================================================================= */}
      {mobileMenuOpen && (
        <div
          id="mobile-navigation"
          className="pointer-events-auto fixed inset-x-4 top-16 z-50 rounded-3xl border border-border bg-bg-primary p-6 shadow-2xl backdrop-blur-2xl motion-safe:animate-fade-in lg:hidden"
        >
          {/* Drawer Header */}
          <div className="mb-4 flex items-center justify-between border-b border-border pb-4">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-accent font-serif text-xs font-bold text-white dark:text-[#dad7cd]">
                IY
              </div>
              <span className="text-sm font-black text-text-primary">Quick Navigation</span>
            </div>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              className={cn(
                'flex h-8 w-8 items-center justify-center rounded-full bg-bg-secondary text-text-primary hover:text-accent',
                FOCUS_RING,
              )}
              aria-label="Close main menu"
            >
              <CloseIcon className="h-4 w-4" />
            </button>
          </div>

          {/* Drawer Links */}
          <nav aria-label="Mobile" className="flex flex-col gap-2">
            {NAV_LINKS.map((link) => {
              const isActive = isLinkActive(link);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  aria-current={isActive ? 'page' : undefined}
                  className={cn(
                    'flex items-center justify-between rounded-xl px-4 py-3 text-xs font-bold transition-colors',
                    FOCUS_RING,
                    isActive
                      ? 'bg-accent text-white shadow-sm dark:text-[#dad7cd]'
                      : 'text-text-primary hover:bg-bg-secondary hover:text-accent',
                  )}
                >
                  <span>{link.label}</span>
                  <ArrowRightIcon className="h-3.5 w-3.5" />
                </Link>
              );
            })}

            {/* Mobile Drawer CTA */}
            <Link
              href="/#contact"
              onClick={() => setMobileMenuOpen(false)}
              className={cn(
                'mt-3 flex items-center justify-center gap-2 rounded-xl bg-accent p-3.5 text-xs font-bold text-white shadow-lg hover:bg-accent-hover dark:text-[#dad7cd]',
                FOCUS_RING,
              )}
            >
              <CalendarIcon className="h-4 w-4" />
              <span>Let&apos;s Work Together</span>
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}

function MenuIcon({ className }: IconProps): React.JSX.Element {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <line x1="4" y1="6" x2="20" y2="6" />
      <line x1="4" y1="12" x2="20" y2="12" />
      <line x1="4" y1="18" x2="20" y2="18" />
    </svg>
  );
}

function CloseIcon({ className }: IconProps): React.JSX.Element {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  );
}

function ArrowRightIcon({ className }: IconProps): React.JSX.Element {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="12 5 19 12 12 19" />
    </svg>
  );
}

function CalendarIcon({ className }: IconProps): React.JSX.Element {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
      <line x1="16" y1="2" x2="16" y2="6" />
      <line x1="8" y1="2" x2="8" y2="6" />
      <line x1="3" y1="10" x2="21" y2="10" />
    </svg>
  );
}
