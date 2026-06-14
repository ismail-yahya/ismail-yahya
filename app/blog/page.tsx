import * as React from 'react';

import SectionHeading from '@/components/ui/SectionHeading';

export default function BlogIndex(): React.JSX.Element {
  return (
    <main className="mx-auto max-w-5xl px-6 py-32 min-h-screen">
      <SectionHeading title="Blog" subtitle="Tutorials, logs, and dev journey logs." />
      <div className="h-48 rounded border border-border border-dashed flex items-center justify-center text-text-secondary font-mono text-sm bg-bg-secondary">
        {/* Blog posts listing placeholder */}
      </div>
    </main>
  );
}
