'use client';

// 'use client' required because: manages local open/closed toggle state

import * as React from 'react';

interface AccordionItemProps {
  question: string;
  answer: string;
}

/**
 * AccordionItem renders a collapsible FAQ card that toggles open/closed
 * with a smooth CSS height transition and keyboard accessibility.
 */
export default function AccordionItem({ question, answer }: AccordionItemProps): React.JSX.Element {
  const [isOpen, setIsOpen] = React.useState<boolean>(false);

  const toggleAccordion = (): void => {
    setIsOpen((prev) => !prev);
  };

  return (
    <div className="border border-border rounded-lg overflow-hidden bg-bg-secondary transition-all duration-200">
      <button
        onClick={toggleAccordion}
        className="w-full flex items-center justify-between p-5 text-left font-mono font-medium text-sm sm:text-base text-text-primary hover:text-accent focus:outline-none focus-visible:ring-2 focus-visible:ring-accent transition-colors select-none"
        aria-expanded={isOpen}
      >
        <span>{question}</span>
        <span
          className={`ml-4 transform transition-transform duration-300 text-accent ${
            isOpen ? 'rotate-180' : ''
          }`}
        >
          ▲
        </span>
      </button>

      <div
        className={`transition-all duration-300 ease-in-out ${
          isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0 pointer-events-none'
        }`}
      >
        <div className="p-5 border-t border-border font-sans text-sm text-text-secondary leading-relaxed bg-bg-primary/50">
          {answer}
        </div>
      </div>
    </div>
  );
}
