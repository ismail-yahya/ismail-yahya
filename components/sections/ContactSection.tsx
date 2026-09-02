'use client';

// 'use client' required because: manages local copy-to-clipboard status state

import * as React from 'react';

import CVSelector from '@/components/ui/CVSelector';
import SectionHeading from '@/components/ui/SectionHeading';

interface ContactSectionProps {
  className?: string;
}

/**
 * ContactSection displays static contact details, social links,
 * copy-to-clipboard email, and a downloadable CV CTA.
 */
export default function ContactSection({ className = '' }: ContactSectionProps): React.JSX.Element {
  const [copied, setCopied] = React.useState<boolean>(false);
  const email = 'ismailyahyayos@gmail.com';

  const copyEmail = async (): Promise<void> => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback if clipboard fails (ignore, user can click mailto link)
    }
  };

  return (
    <section id="contact" className={`scroll-mt-24 pb-12 ${className}`}>
      <SectionHeading
        number="08"
        title="Get In Touch"
        subtitle="Let's build something together. I'm open to freelance or remote full-time opportunities."
      />

      <div className="mt-12 p-8 md:p-12 rounded-xl border border-border bg-bg-secondary max-w-3xl mx-auto flex flex-col items-center text-center gap-6">
        <span className="font-mono text-accent text-xs uppercase tracking-widest font-semibold">
          {'// // 08_CONTACT_CHANNEL'}
        </span>

        <h3 className="font-serif text-2xl md:text-3xl font-bold text-text-primary">
          Let&apos;s connect and discuss your projects.
        </h3>

        {/* Interactive Copy Email */}
        <div className="flex flex-col sm:flex-row items-center gap-3 w-full max-w-md mt-2">
          <a
            href={`mailto:${email}`}
            className="w-full flex-grow p-3 rounded border border-border bg-bg-primary text-text-primary font-mono text-sm hover:text-accent hover:border-accent/40 focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none transition-all select-all truncate text-center sm:text-left"
          >
            {email}
          </a>
          <button
            onClick={copyEmail}
            className="w-full sm:w-auto px-6 py-3 rounded bg-accent text-white dark:text-[#dad7cd] font-semibold text-sm hover:bg-accent-hover focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none transition-colors whitespace-nowrap"
          >
            {copied ? 'Copied!' : 'Copy Email'}
          </button>
        </div>

        {/* Secondary Contact Channels & CV */}
        <div className="flex flex-col sm:flex-row items-center gap-6 mt-4 font-mono text-xs select-none">
          <a
            href="https://linkedin.com/in/ismail-yahya"
            target="_blank"
            rel="noopener noreferrer"
            className="text-text-secondary hover:text-accent focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none transition-colors"
          >
            [ LinkedIn ]
          </a>
          <a
            href="https://github.com/ismail-yahya"
            target="_blank"
            rel="noopener noreferrer"
            className="text-text-secondary hover:text-accent focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none transition-colors"
          >
            [ GitHub ]
          </a>
          <a
            href="tel:+905399161900"
            className="text-text-secondary hover:text-accent focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none transition-colors"
          >
            [ +90 539 916 1900 ]
          </a>
        </div>

        <div className="mt-2">
          <CVSelector>
            <button
              type="button"
              className="inline-flex items-center justify-center rounded border border-border bg-transparent px-6 py-3 text-xs font-semibold font-mono text-text-primary hover:bg-bg-primary focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none transition-colors duration-200"
            >
              &gt; DOWNLOAD_CV_DOCUMENT
            </button>
          </CVSelector>
        </div>
      </div>
    </section>
  );
}
