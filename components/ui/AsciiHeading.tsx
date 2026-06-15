import * as React from 'react';

interface AsciiHeadingProps {
  text: string;
  className?: string;
}

/**
 * AsciiHeading renders pixelated headings using the Google Font 'Press Start 2P'
 * configured in the project's Tailwind config under 'font-pixel'.
 * This satisfies Option (a) from TDD.md.
 */
export default function AsciiHeading({
  text,
  className = '',
}: AsciiHeadingProps): React.JSX.Element {
  return (
    <h1
      className={`font-pixel uppercase leading-none text-accent tracking-wider select-none ${className}`}
    >
      {text}
    </h1>
  );
}
