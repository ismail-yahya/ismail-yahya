import * as React from 'react';

import type { Metadata } from 'next';

import TagFilter from '@/components/blog/TagFilter';
import SectionHeading from '@/components/ui/SectionHeading';
import { getAllPosts, getAllTags } from '@/lib/posts';

export const metadata: Metadata = {
  title: 'Blog',
  description: 'Tutorials, architectural logs, and engineering insights by İsmail Yahya.',
  alternates: {
    canonical: '/blog',
  },
  openGraph: {
    title: 'Blog | İsmail Yahya',
    description: 'Tutorials, architectural logs, and engineering insights by İsmail Yahya.',
    url: '/blog',
    type: 'website',
  },
};

export default function BlogIndex(): React.JSX.Element {
  const posts = getAllPosts(true);
  const tags = getAllTags();

  return (
    <main className="mx-auto max-w-5xl px-6 py-32 min-h-screen">
      <SectionHeading
        number="00"
        title="Blog"
        subtitle="Tutorials, architectural logs, and engineering insights."
      />
      <div className="mt-8">
        <TagFilter posts={posts} tags={tags} />
      </div>
    </main>
  );
}
