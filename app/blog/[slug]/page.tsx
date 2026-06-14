import * as React from 'react';

interface BlogPostProps {
  params: {
    slug: string;
  };
}

export default function BlogPost({ params }: BlogPostProps): React.JSX.Element {
  return (
    <main className="mx-auto max-w-3xl px-6 py-32 min-h-screen">
      <article>
        <header className="mb-8">
          <h1 className="font-serif text-4xl font-bold tracking-tight text-text-primary md:text-5xl">
            Blog Post: {params.slug}
          </h1>
          <p className="mt-2 font-mono text-xs text-text-secondary">Slug: {params.slug}</p>
        </header>
        <div className="prose dark:prose-invert font-sans text-text-secondary">
          <p>This is a placeholder for the blog post content.</p>
        </div>
      </article>
    </main>
  );
}
