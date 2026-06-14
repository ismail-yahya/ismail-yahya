import * as React from 'react';

import SectionHeading from '@/components/ui/SectionHeading';

export default function Home(): React.JSX.Element {
  return (
    <main className="mx-auto max-w-5xl px-6 py-24 flex flex-col gap-32">
      {/* Hero Section */}
      <section id="hero" className="min-h-[70vh] flex flex-col justify-center pt-20">
        <h1 className="font-serif text-5xl font-bold tracking-tight text-accent md:text-7xl">
          İsmail Yahya
        </h1>
        <p className="mt-4 font-mono text-lg text-text-secondary md:text-xl">
          &gt; Full Stack Developer &amp; AI Engineer
        </p>
        <p className="mt-6 font-sans text-base text-text-secondary max-w-xl">
          Computer Engineering graduate specializing in building production-grade web applications
          and machine learning pipelines.
        </p>
      </section>

      {/* Stats Section */}
      <section id="stats" className="scroll-mt-24">
        <SectionHeading
          number="01"
          title="Stats &amp; Impact"
          subtitle="A quick overview of professional metrics and professional background."
        />
        <div className="h-48 rounded border border-border border-dashed flex items-center justify-center text-text-secondary font-mono text-sm bg-bg-secondary">
          {/* Stats charts placeholder */}
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="scroll-mt-24">
        <SectionHeading
          number="02"
          title="Featured Projects"
          subtitle="Dynamically loaded from GitHub. Built with robust tech stacks."
        />
        <div className="h-48 rounded border border-border border-dashed flex items-center justify-center text-text-secondary font-mono text-sm bg-bg-secondary">
          {/* Projects grid placeholder */}
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="scroll-mt-24">
        <SectionHeading
          number="03"
          title="Technical Toolchain"
          subtitle="Languages, frameworks, databases, and AI models utilized."
        />
        <div className="h-48 rounded border border-border border-dashed flex items-center justify-center text-text-secondary font-mono text-sm bg-bg-secondary">
          {/* Skills grid placeholder */}
        </div>
      </section>

      {/* Certifications Section */}
      <section id="certifications" className="scroll-mt-24">
        <SectionHeading
          number="04"
          title="Certifications"
          subtitle="Credential links and verification details."
        />
        <div className="h-48 rounded border border-border border-dashed flex items-center justify-center text-text-secondary font-mono text-sm bg-bg-secondary">
          {/* Certifications grid placeholder */}
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="scroll-mt-24">
        <SectionHeading
          number="05"
          title="Work Experience"
          subtitle="Timeline of professional internships, freelance, and contributions."
        />
        <div className="h-48 rounded border border-border border-dashed flex items-center justify-center text-text-secondary font-mono text-sm bg-bg-secondary">
          {/* Experience timeline placeholder */}
        </div>
      </section>

      {/* Blog Preview Section */}
      <section id="blog" className="scroll-mt-24">
        <SectionHeading
          number="06"
          title="Latest Articles"
          subtitle="Tutorials, architectural logs, and engineering insights."
        />
        <div className="h-48 rounded border border-border border-dashed flex items-center justify-center text-text-secondary font-mono text-sm bg-bg-secondary">
          {/* Blog posts preview placeholder */}
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="scroll-mt-24">
        <SectionHeading
          number="07"
          title="Frequently Asked Questions"
          subtitle="Answers to common professional inquiries."
        />
        <div className="h-48 rounded border border-border border-dashed flex items-center justify-center text-text-secondary font-mono text-sm bg-bg-secondary">
          {/* FAQ Accordion placeholder */}
        </div>
      </section>
    </main>
  );
}
