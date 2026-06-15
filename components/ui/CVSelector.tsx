'use client';

// 'use client' required because: manages CV selector modal state, refs, keyboard event listeners, and dynamic body scroll styling.

import * as React from 'react';

interface CVSelectorProps {
  children: React.ReactNode;
}

export default function CVSelector({ children }: CVSelectorProps): React.JSX.Element {
  const [isOpen, setIsOpen] = React.useState<boolean>(false);
  const modalRef = React.useRef<HTMLDivElement>(null);

  const aiCvUrl =
    'https://docs.google.com/document/d/1hwcWc1DnwI1d15GebpIGbehuycjFgfA3c6M04r3OVt0/edit?usp=sharing';
  const fullStackCvUrl =
    'https://docs.google.com/document/d/1uJzV0UAGUmkILCla_sSewn9Iz54NfpwnHaX_cq-HEt4/edit?usp=sharing';

  const handleOpen = (e: React.MouseEvent): void => {
    e.preventDefault();
    setIsOpen(true);
  };

  const handleClose = (): void => {
    setIsOpen(false);
  };

  // Close on Escape key
  React.useEffect((): (() => void) => {
    const handleKeyDown = (e: KeyboardEvent): void => {
      if (e.key === 'Escape') {
        handleClose();
      }
    };
    if (isOpen) {
      document.addEventListener('keydown', handleKeyDown);
      // Prevent body scrolling when modal is open
      document.body.style.overflow = 'hidden';
    }
    return (): void => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  // Close on outside click
  const handleBackdropClick = (e: React.MouseEvent): void => {
    if (modalRef.current && !modalRef.current.contains(e.target as Node)) {
      handleClose();
    }
  };

  return (
    <>
      <div onClick={handleOpen} className="inline-block cursor-pointer">
        {children}
      </div>

      {isOpen && (
        <div
          onClick={handleBackdropClick}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 backdrop-blur-sm p-4 transition-opacity duration-300 animate-fade-in"
        >
          <div
            ref={modalRef}
            className="w-full max-w-md bg-bg-primary border border-border rounded-xl p-6 md:p-8 shadow-2xl relative flex flex-col gap-6 animate-scale-up font-mono"
          >
            {/* Corner retro decorations */}
            <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-accent" />
            <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-accent" />
            <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-accent" />
            <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-accent" />

            {/* Header */}
            <div className="flex justify-between items-start border-b border-border/60 pb-4">
              <div className="flex flex-col gap-1">
                <span className="text-xs uppercase text-accent font-semibold tracking-wider">
                  &gt;_ SELECT_CV_PROFILE
                </span>
                <h3 className="text-lg font-bold text-text-primary">Choose a CV Document</h3>
              </div>
              <button
                onClick={handleClose}
                className="p-1.5 rounded border border-border bg-transparent text-text-secondary hover:text-accent hover:border-accent/40 focus:outline-none transition-colors"
                aria-label="Close modal"
              >
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Content/Options */}
            <div className="flex flex-col gap-4">
              <a
                href={aiCvUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleClose}
                className="group flex flex-col gap-2 p-4 rounded-lg border border-border bg-bg-secondary hover:border-accent hover:bg-bg-primary transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-accent"
              >
                <div className="flex justify-between items-center">
                  <span className="text-sm font-bold text-text-primary group-hover:text-accent transition-colors">
                    AI Engineering CV
                  </span>
                  <span className="text-xs text-text-secondary group-hover:text-accent transition-colors">
                    [ Open ↗ ]
                  </span>
                </div>
                <p className="text-xs font-sans text-text-secondary leading-relaxed">
                  Tailored for Machine Learning pipelines, NLP/LLM applications, Computer Vision,
                  and AI research roles.
                </p>
              </a>

              <a
                href={fullStackCvUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleClose}
                className="group flex flex-col gap-2 p-4 rounded-lg border border-border bg-bg-secondary hover:border-accent hover:bg-bg-primary transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-accent"
              >
                <div className="flex justify-between items-center">
                  <span className="text-sm font-bold text-text-primary group-hover:text-accent transition-colors">
                    Full Stack Developer CV
                  </span>
                  <span className="text-xs text-text-secondary group-hover:text-accent transition-colors">
                    [ Open ↗ ]
                  </span>
                </div>
                <p className="text-xs font-sans text-text-secondary leading-relaxed">
                  Tailored for web applications, React/Next.js frontends, Node.js/databases, and
                  cloud system architectures.
                </p>
              </a>
            </div>

            {/* Footer info */}
            <div className="text-[10px] text-text-secondary border-t border-border/40 pt-4 flex items-center justify-between">
              <span>Host: google_docs</span>
              <span>Press [ESC] to exit</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
