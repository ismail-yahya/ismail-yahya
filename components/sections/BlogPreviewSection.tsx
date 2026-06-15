import * as React from 'react';

import Link from 'next/link';

import SectionHeading from '@/components/ui/SectionHeading';
import { type Post } from '@/types';

interface BlogPreviewSectionProps {
  posts: Post[];
  className?: string;
}

/**
 * BlogPreviewSection renders the 3 most recent published posts on the home page,
 * with links to the blog index page and detail pages.
 */
export default function BlogPreviewSection({
  posts,
  className = '',
}: BlogPreviewSectionProps): React.JSX.Element {
  // Grab the 3 latest posts
  const previewPosts = posts.slice(0, 3);

  const formatDate = (dateString: string): string => {
    const options: Intl.DateTimeFormatOptions = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
  };

  return (
    <section id="blog" className={`scroll-mt-24 ${className}`}>
      <SectionHeading
        number="06"
        title="Latest Articles"
        subtitle="Tutorials, architectural logs, and engineering insights."
      />

      <div className="flex flex-col gap-8 mt-12">
        {previewPosts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {previewPosts.map((post) => (
              <article
                key={post.slug}
                className="p-6 rounded-lg border border-border bg-bg-secondary flex flex-col justify-between gap-4 hover:border-accent/30 transition-all duration-200"
              >
                <div className="flex flex-col gap-2">
                  {/* Monospace Metadata */}
                  <div className="flex justify-between font-mono text-[10px] text-text-secondary uppercase select-none">
                    <span>{formatDate(post.date)}</span>
                    <span>{post.readingTime} Min Read</span>
                  </div>

                  {/* Title */}
                  <h3 className="font-serif text-lg font-bold text-text-primary hover:text-accent transition-colors">
                    <Link
                      href={`/blog/${post.slug}`}
                      className="focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none rounded"
                    >
                      {post.title}
                    </Link>
                  </h3>

                  {/* Excerpt */}
                  <p className="font-sans text-sm text-text-secondary leading-relaxed line-clamp-3 select-none">
                    {post.excerpt}
                  </p>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 mt-2 select-none">
                  {post.tags.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className="font-mono text-[10px] px-2 py-0.5 rounded border border-border bg-bg-primary text-text-secondary"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        ) : (
          /* Empty state */
          <div className="rounded-lg border border-border border-dashed p-8 bg-bg-secondary flex flex-col items-center justify-center text-center font-mono gap-2 py-12 select-none">
            <span className="text-text-primary text-sm font-semibold">
              No Articles Published Yet
            </span>
            <span className="text-text-secondary text-xs">
              Stay tuned for technical write-ups and tutorials!
            </span>
          </div>
        )}

        {/* View All CTA */}
        <div className="flex justify-center mt-4">
          <Link
            href="/blog"
            className="inline-flex items-center justify-center rounded border border-border bg-transparent px-6 py-3 text-sm font-semibold text-text-primary hover:bg-bg-secondary focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none transition-colors duration-200"
          >
            View All Articles
          </Link>
        </div>
      </div>
    </section>
  );
}
