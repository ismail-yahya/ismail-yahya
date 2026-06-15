import * as React from 'react';

export default function Footer(): React.JSX.Element {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-bg-primary py-12 transition-colors">
      <div className="mx-auto max-w-5xl px-6 flex flex-col md:flex-row items-center justify-between gap-6 text-sm text-text-secondary">
        <div>
          <p className="font-mono text-xs">
            &copy; {currentYear} {'//'} İsmail Yahya. Built with Next.js &amp; Tailwind.
          </p>
        </div>
        <div className="flex items-center gap-6 font-mono text-xs font-medium">
          <a
            href="https://github.com/ismail-yahya"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-accent transition-colors focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none rounded px-1"
          >
            GitHub
          </a>
          <a
            href="https://linkedin.com/in/ismail-yahya"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-accent transition-colors focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none rounded px-1"
          >
            LinkedIn
          </a>
          <a
            href="mailto:ismailyahyayos@gmail.com"
            className="hover:text-accent transition-colors focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none rounded px-1"
          >
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}
