import * as React from 'react';

import ProjectZigZagItem from '@/components/sections/ProjectZigZagItem';
import SectionHeading from '@/components/ui/SectionHeading';
import { type Project } from '@/types';

interface ProjectsSectionProps {
  projects: Project[];
  className?: string;
  githubUsername?: string;
}

/**
 * ProjectsSection displays the list of projects fetched from GitHub
 * in an alternating zig-zag layout, with a CTA to view all repos on GitHub.
 */
export default function ProjectsSection({
  projects,
  className = '',
  githubUsername = 'ismail-yahya',
}: ProjectsSectionProps): React.JSX.Element {
  const githubUrl = `https://github.com/${githubUsername}?tab=repositories`;

  return (
    <section id="projects" className={`scroll-mt-24 ${className}`}>
      <SectionHeading
        number="02"
        title="Featured Projects"
        subtitle="Dynamically loaded from GitHub. Built with robust tech stacks."
      />

      <div className="flex flex-col gap-16 md:gap-24 mt-12">
        {projects.length > 0 ? (
          projects.map((project, index) => (
            <ProjectZigZagItem key={project.name} project={project} index={index} />
          ))
        ) : (
          /* Empty / Fallback State if no projects fetched */
          <div className="rounded-lg border border-border border-dashed p-8 bg-bg-secondary flex flex-col items-center justify-center text-center font-mono gap-4 py-16">
            <span className="text-accent text-3xl font-bold">!</span>
            <div className="flex flex-col gap-1">
              <span className="text-text-primary text-sm font-semibold">No Projects Found</span>
              <span className="text-text-secondary text-xs max-w-sm">
                No repositories with the topic{' '}
                <code className="text-accent">&quot;portfolio&quot;</code> were found for the
                configured GitHub user.
              </span>
            </div>
          </div>
        )}
      </div>

      {/* GitHub CTA */}
      <div className="mt-16 flex items-center justify-center">
        <a
          href={githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-3 px-6 py-3 rounded-lg border border-border bg-bg-secondary hover:border-accent/40 hover:bg-accent/5 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          {/* GitHub icon */}
          <svg
            viewBox="0 0 24 24"
            className="w-4 h-4 text-text-secondary group-hover:text-accent transition-colors duration-200 flex-shrink-0"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
          </svg>

          <span className="font-mono text-sm text-text-secondary group-hover:text-text-primary transition-colors duration-200">
            View all repositories on GitHub
          </span>

          {/* Arrow icon */}
          <svg
            viewBox="0 0 16 16"
            className="w-3.5 h-3.5 text-text-secondary/50 group-hover:text-accent group-hover:translate-x-0.5 transition-all duration-200 flex-shrink-0"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.5}
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M3 8h10M9 4l4 4-4 4" />
          </svg>
        </a>
      </div>
    </section>
  );
}
