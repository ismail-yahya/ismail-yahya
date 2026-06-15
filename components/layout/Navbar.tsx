import * as React from 'react';

import Link from 'next/link';

import ThemeToggle from './ThemeToggle';

export default function Navbar(): React.JSX.Element {
  const navItems = [
    { label: 'Projects', href: '/#projects' },
    { label: 'Skills', href: '/#skills' },
    { label: 'Experience', href: '/#experience' },
    { label: 'Blog', href: '/blog' },
    { label: 'FAQ', href: '/#faq' },
  ];

  return (
    <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-6 px-6 py-2 rounded-full border border-border bg-bg-primary/80 backdrop-blur-md shadow-lg max-w-lg w-auto transition-all">
      <Link
        href="/"
        className="font-serif font-bold text-accent hover:opacity-80 transition-opacity focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none rounded px-1"
      >
        IY
      </Link>
      <div className="h-4 w-px bg-border" />
      <div className="flex items-center gap-4 text-xs font-mono font-medium">
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="text-text-secondary hover:text-accent transition-colors focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none rounded px-1"
          >
            {item.label}
          </Link>
        ))}
      </div>
      <div className="h-4 w-px bg-border" />
      <ThemeToggle />
    </nav>
  );
}
