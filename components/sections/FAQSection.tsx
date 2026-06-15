import * as React from 'react';

import AccordionItem from '@/components/ui/AccordionItem';
import SectionHeading from '@/components/ui/SectionHeading';
import { faq as defaultFaq } from '@/data/faq';
import { type FaqItem } from '@/types';

interface FAQSectionProps {
  faq?: FaqItem[];
  className?: string;
}

/**
 * FAQSection renders an interactive FAQ accordion utilizing local AccordionItem
 * components to reveal answers inline.
 */
export default function FAQSection({
  faq = defaultFaq,
  className = '',
}: FAQSectionProps): React.JSX.Element {
  // Sort by order field
  const sortedFaq = React.useMemo(() => {
    return [...faq].sort((a, b) => a.order - b.order);
  }, [faq]);

  return (
    <section id="faq" className={`scroll-mt-24 ${className}`}>
      <SectionHeading
        number="07"
        title="Frequently Asked Questions"
        subtitle="Answers to common professional inquiries."
      />

      <div className="flex flex-col gap-4 mt-12 max-w-3xl mx-auto">
        {sortedFaq.map((item) => (
          <AccordionItem key={item.order} question={item.question} answer={item.answer} />
        ))}
      </div>
    </section>
  );
}
