import * as React from 'react';

import SectionHeading from '@/components/ui/SectionHeading';
import { experience as defaultExperience } from '@/data/experience';
import { type Experience } from '@/types';

interface ExperienceSectionProps {
  experience?: Experience[];
  className?: string;
}

/**
 * ExperienceSection renders a vertical chronological timeline of the developer's
 * career history, formatted with semantic details and contributions.
 */
export default function ExperienceSection({
  experience = defaultExperience,
  className = '',
}: ExperienceSectionProps): React.JSX.Element {
  const formatDateRange = (startDateStr: string, endDateStr: string | null): string => {
    const options: Intl.DateTimeFormatOptions = { year: 'numeric', month: 'short' };
    const start = new Date(startDateStr).toLocaleDateString('en-US', options);

    if (!endDateStr) {
      return `${start} — Present`;
    }

    const end = new Date(endDateStr).toLocaleDateString('en-US', options);
    return `${start} — ${end}`;
  };

  return (
    <section id="experience" className={`scroll-mt-24 ${className}`}>
      <SectionHeading
        number="05"
        title="Work Experience"
        subtitle="Timeline of professional internships, freelance, and contributions."
      />

      <div className="relative border-l border-border ml-4 md:ml-6 mt-12 pl-6 md:pl-10 flex flex-col gap-12 select-none">
        {experience.map((exp, index) => {
          return (
            <div key={index} className="relative flex flex-col gap-3 group">
              {/* Timeline Dot Marker */}
              <span className="absolute -left-[31px] md:-left-[47px] top-1.5 w-4.5 h-4.5 rounded-full border-2 border-accent bg-bg-primary group-hover:bg-accent transition-colors duration-200" />

              {/* Role & Organization */}
              <div className="flex flex-col md:flex-row md:items-baseline md:justify-between gap-1">
                <div className="flex flex-col">
                  <h3 className="font-serif text-lg md:text-xl font-bold text-text-primary">
                    {exp.role}
                  </h3>
                  <span className="font-mono text-sm text-accent">{exp.organization}</span>
                </div>
                {/* Monospace Duration */}
                <span className="font-mono text-xs text-text-secondary">
                  {formatDateRange(exp.startDate, exp.endDate)}
                </span>
              </div>

              {/* Contributions list */}
              <ul className="flex flex-col gap-2 list-disc pl-5 mt-2">
                {exp.contributions.map((contribution, cIdx) => (
                  <li key={cIdx} className="font-sans text-sm text-text-secondary leading-relaxed">
                    {contribution}
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </section>
  );
}
