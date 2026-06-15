import * as React from 'react';

import Image from 'next/image';

import SectionHeading from '@/components/ui/SectionHeading';
import { certifications as defaultCertifications } from '@/data/certifications';
import { type Certification } from '@/types';

interface CertificationsSectionProps {
  certifications?: Certification[];
  className?: string;
}

/**
 * CertificationsSection renders professional certifications as a grid
 * of interactive cards with SVGs loaded via next/image.
 */
export default function CertificationsSection({
  certifications = defaultCertifications,
  className = '',
}: CertificationsSectionProps): React.JSX.Element {
  const formatDate = (dateString: string): string => {
    const options: Intl.DateTimeFormatOptions = { year: 'numeric', month: 'long' };
    return new Date(dateString).toLocaleDateString('en-US', options);
  };

  return (
    <section id="certifications" className={`scroll-mt-24 ${className}`}>
      <SectionHeading
        number="04"
        title="Certifications"
        subtitle="Credential links and verification details."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12">
        {certifications.map((cert) => {
          return (
            <a
              key={cert.title}
              href={cert.credentialUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-5 rounded-lg border border-border bg-bg-secondary flex gap-5 items-center hover:border-accent/30 focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none transition-all duration-200"
            >
              {/* Logo */}
              <div className="relative w-14 h-14 rounded-lg bg-bg-primary overflow-hidden flex-shrink-0 flex items-center justify-center p-1 border border-border/50">
                <Image
                  src={cert.logoImage}
                  alt={`${cert.issuer} logo`}
                  width={48}
                  height={48}
                  className="object-contain"
                />
              </div>

              {/* Title & Metadata */}
              <div className="flex flex-col gap-1 select-none">
                <h3 className="font-serif text-base font-bold text-text-primary group-hover:text-accent transition-colors">
                  {cert.title}
                </h3>
                <span className="font-mono text-xs text-text-secondary">{cert.issuer}</span>
                <span className="font-mono text-[10px] text-text-secondary uppercase">
                  Issued {formatDate(cert.date)}
                </span>
              </div>
            </a>
          );
        })}
      </div>
    </section>
  );
}
