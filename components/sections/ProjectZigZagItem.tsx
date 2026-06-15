'use client';

// 'use client' required because: tracks image load failure to render fallback wireframe

import * as React from 'react';

import { type Project } from '@/types';

interface ProjectZigZagItemProps {
  project: Project;
  index: number;
}

/**
 * ProjectZigZagItem renders a single project card in an alternating layout.
 * The SVG placeholder is always rendered underneath. The real img sits on top
 * and hides itself on error — this prevents the browser alt-text from ever showing.
 * raw img required for onError fallback — see TDD.md
 */
export default function ProjectZigZagItem({
  project,
  index,
}: ProjectZigZagItemProps): React.JSX.Element {
  const [imgFailed, setImgFailed] = React.useState<boolean>(false);

  const formattedIndex = String(index + 1).padStart(2, '0');
  const isEven = index % 2 === 0;

  const handleImageError = (): void => {
    setImgFailed(true);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center py-8">
      {/* Project Cover Image */}
      <div
        aria-label={`Cover image for ${project.name}`}
        className={`col-span-1 lg:col-span-6 relative aspect-[16/10] w-full overflow-hidden rounded-lg border border-border bg-bg-secondary ${
          isEven ? 'lg:order-1' : 'lg:order-2'
        }`}
      >
        {/* Placeholder — always rendered beneath. Visible when img fails or has no src. */}
        <div className="absolute inset-0 w-full h-full p-6 flex flex-col justify-between font-mono bg-bg-secondary select-none">
          {/* Top bar */}
          <div className="flex items-center gap-2">
            <div className="flex gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-border" />
              <span className="w-2.5 h-2.5 rounded-full bg-border" />
              <span className="w-2.5 h-2.5 rounded-full bg-border" />
            </div>
            <span className="text-[10px] text-text-secondary/50 ml-auto">
              {project.primaryLanguage || 'Code'}
            </span>
          </div>

          {/* Center content */}
          <div className="flex flex-col items-center justify-center gap-3 flex-1 py-4">
            <svg
              viewBox="0 0 48 48"
              className="w-10 h-10 text-accent/30"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.5}
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <polyline points="16,14 6,24 16,34" />
              <polyline points="32,14 42,24 32,34" />
              <line x1="28" y1="10" x2="20" y2="38" />
            </svg>
            <span className="text-accent text-xl font-bold font-serif text-center">
              {project.name}
            </span>
            <span className="text-text-secondary/50 text-[10px] font-mono tracking-wider uppercase">
              No preview available
            </span>
          </div>

          {/* Bottom bar */}
          <div className="flex items-center justify-between text-[10px] text-text-secondary/30 border-t border-border/30 pt-3">
            <span className="truncate max-w-[60%]">{project.repoUrl.replace('https://', '')}</span>
            <span>★ {project.stargazersCount}</span>
          </div>
        </div>

        {/* Real image — absolutely positioned on top; hidden on error so placeholder shows through.
            alt="" intentionally suppresses browser alt-text; the container aria-label carries accessibility. */}
        {!imgFailed && (
          /* raw img required for onError fallback — see TDD.md */
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={project.coverImageUrl}
            alt=""
            aria-hidden="true"
            className="absolute inset-0 w-full h-full object-cover select-none"
            onError={handleImageError}
          />
        )}
      </div>

      {/* Project Details */}
      <div
        className={`col-span-1 lg:col-span-6 flex flex-col gap-4 ${
          isEven ? 'lg:order-2 lg:pl-4' : 'lg:order-1 lg:pr-4'
        }`}
      >
        {/* Ordinal Number */}
        <div className="font-mono text-5xl md:text-6xl font-extrabold text-border select-none leading-none">
          {formattedIndex}
        </div>

        {/* Title & Stars */}
        <div className="flex items-baseline justify-between gap-4">
          <h3 className="font-serif text-2xl md:text-3xl font-bold text-text-primary">
            {project.name}
          </h3>
          {project.stargazersCount > 0 && (
            <span className="font-mono text-xs text-text-secondary flex items-center gap-1">
              ★ {project.stargazersCount}
            </span>
          )}
        </div>

        {/* Description */}
        <p className="font-sans text-sm sm:text-base text-text-secondary leading-relaxed">
          {project.description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 my-2">
          {project.primaryLanguage && (
            <span className="font-mono text-xs px-2.5 py-1 rounded border border-accent/20 bg-accent/5 text-accent">
              {project.primaryLanguage}
            </span>
          )}
          {project.topics.map((topic) => {
            if (topic === 'portfolio') return null;
            return (
              <span
                key={topic}
                className="font-mono text-xs px-2.5 py-1 rounded border border-border bg-bg-secondary text-text-secondary"
              >
                {topic}
              </span>
            );
          })}
        </div>

        {/* Links */}
        <div className="flex items-center gap-4 mt-2">
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center font-mono text-xs font-semibold text-accent hover:text-accent-hover focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none py-1.5 transition-colors duration-150"
          >
            [ Source Code ]
          </a>
          {project.homepageUrl && (
            <a
              href={project.homepageUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center font-mono text-xs font-semibold text-text-primary hover:text-accent focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none py-1.5 transition-colors duration-150"
            >
              [ Live Demo ]
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
