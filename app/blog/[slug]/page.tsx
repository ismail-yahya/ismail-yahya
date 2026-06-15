import * as React from 'react';

import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';

import type { Metadata } from 'next';
import { MDXRemote } from 'next-mdx-remote/rsc';
import rehypePrettyCode from 'rehype-pretty-code';

import Badge from '@/components/ui/Badge';
import { getAllPosts, getPostBySlug } from '@/lib/posts';
import { cn } from '@/lib/theme';

interface BlogPostProps {
  params: {
    slug: string;
  };
}

const mdxComponents = {
  h1: ({ className, ...props }: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h1
      className={cn('font-serif text-3xl font-bold mt-10 mb-4 text-text-primary', className)}
      {...props}
    />
  ),
  h2: ({ className, ...props }: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h2
      className={cn(
        'font-serif text-2xl font-bold mt-8 mb-4 text-text-primary border-b border-border pb-2',
        className,
      )}
      {...props}
    />
  ),
  h3: ({ className, ...props }: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h3
      className={cn('font-serif text-xl font-bold mt-6 mb-3 text-text-primary', className)}
      {...props}
    />
  ),
  p: ({ className, ...props }: React.HTMLAttributes<HTMLParagraphElement>) => (
    <p
      className={cn('font-sans text-base leading-relaxed mb-4 text-text-secondary', className)}
      {...props}
    />
  ),
  ul: ({ className, ...props }: React.HTMLAttributes<HTMLUListElement>) => (
    <ul className={cn('list-disc pl-6 mb-6 text-text-secondary space-y-2', className)} {...props} />
  ),
  ol: ({ className, ...props }: React.HTMLAttributes<HTMLOListElement>) => (
    <ol
      className={cn('list-decimal pl-6 mb-6 text-text-secondary space-y-2', className)}
      {...props}
    />
  ),
  li: ({ className, ...props }: React.HTMLAttributes<HTMLLIElement>) => (
    <li className={cn('font-sans text-base leading-relaxed', className)} {...props} />
  ),
  a: ({ className, href, ...props }: React.AnchorHTMLAttributes<HTMLAnchorElement>) => {
    const isInternal = href?.startsWith('/') || href?.startsWith('#');
    if (isInternal) {
      return (
        <Link
          href={href || '/'}
          className={cn(
            'text-accent hover:underline font-medium focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none rounded',
            className,
          )}
          {...props}
        />
      );
    }
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={cn(
          'text-accent hover:underline font-medium focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none rounded',
          className,
        )}
        {...props}
      />
    );
  },
  pre: ({ className, ...props }: React.HTMLAttributes<HTMLPreElement>) => (
    <pre
      className={cn(
        'font-mono text-xs md:text-sm p-4 rounded border border-border overflow-x-auto my-6 bg-bg-secondary text-text-primary relative',
        className,
      )}
      {...props}
    />
  ),
  code: ({ className, ...props }: React.HTMLAttributes<HTMLElement>) => {
    const isInline = !className;
    if (isInline) {
      return (
        <code
          className={cn(
            'font-mono text-xs md:text-sm bg-bg-secondary px-1.5 py-0.5 rounded border border-border text-accent font-medium',
            className,
          )}
          {...props}
        />
      );
    }
    return <code className={cn('font-mono text-xs md:text-sm', className)} {...props} />;
  },
  hr: ({ className, ...props }: React.HTMLAttributes<HTMLHRElement>) => (
    <hr className={cn('my-8 border-t border-border', className)} {...props} />
  ),
  blockquote: ({ className, ...props }: React.HTMLAttributes<HTMLQuoteElement>) => (
    <blockquote
      className={cn(
        'border-l-4 border-accent bg-bg-secondary px-4 py-2 italic my-6 text-text-secondary rounded-r',
        className,
      )}
      {...props}
    />
  ),
};

export async function generateMetadata({ params }: BlogPostProps): Promise<Metadata> {
  const post = getPostBySlug(params.slug);
  if (!post) {
    return {
      title: 'Post Not Found',
    };
  }

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';
  const ogImageUrl = `${siteUrl}/og?title=${encodeURIComponent(post.title)}&subtitle=${encodeURIComponent(post.excerpt)}`;

  return {
    title: post.title,
    description: post.excerpt,
    alternates: {
      canonical: `/blog/${post.slug}`,
    },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      url: `/blog/${post.slug}`,
      type: 'article',
      publishedTime: post.date,
      authors: ['İsmail Yahya'],
      tags: post.tags,
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: post.title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.excerpt,
      images: [ogImageUrl],
    },
  };
}

export async function generateStaticParams(): Promise<{ slug: string }[]> {
  const posts = getAllPosts(true);
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export default function BlogPost({ params }: BlogPostProps): React.JSX.Element {
  const post = getPostBySlug(params.slug);

  if (!post) {
    notFound();
  }

  const formatDate = (dateString: string): string => {
    const options: Intl.DateTimeFormatOptions = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
  };

  const mdxOptions = {
    mdxOptions: {
      remarkPlugins: [],
      rehypePlugins: [
        [
          rehypePrettyCode,
          {
            theme: 'one-dark-pro',
            keepBackground: true,
          },
        ],
      ],
    },
  };
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    headline: post.title,
    description: post.excerpt,
    image: post.coverImage.startsWith('http') ? post.coverImage : `${siteUrl}${post.coverImage}`,
    datePublished: post.date,
    author: {
      '@type': 'Person',
      name: 'İsmail Yahya',
      url: siteUrl,
    },
    publisher: {
      '@type': 'Organization',
      name: 'İsmail Yahya',
      logo: {
        '@type': 'ImageObject',
        url: `${siteUrl}/favicon.ico`,
      },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `${siteUrl}/blog/${post.slug}`,
    },
  };

  return (
    <main className="mx-auto max-w-4xl px-6 py-32 min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <Link
        href="/blog"
        className="inline-flex items-center text-sm font-mono text-accent hover:underline mb-8 focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none rounded px-1"
      >
        &larr; Back to Blog
      </Link>

      <article>
        <header className="mb-8 flex flex-col gap-4">
          <div className="flex justify-between font-mono text-xs text-text-secondary uppercase select-none">
            <span>{formatDate(post.date)}</span>
            <span>{post.readingTime} Min Read</span>
          </div>

          <h1 className="font-serif text-3xl font-bold tracking-tight text-text-primary md:text-5xl leading-tight">
            {post.title}
          </h1>

          <div className="flex flex-wrap gap-1.5 mt-2 select-none">
            {post.tags.map((tag) => (
              <Badge key={tag} variant="secondary">
                #{tag}
              </Badge>
            ))}
          </div>

          <div className="relative aspect-video w-full overflow-hidden rounded border border-border mt-6">
            <Image
              src={post.coverImage}
              alt={`Cover image for ${post.title}`}
              fill
              className="object-cover"
              sizes="(max-width: 1200px) 100vw, 1200px"
              priority
            />
          </div>
        </header>

        <div className="prose dark:prose-invert max-w-none">
          <MDXRemote
            source={post.content}
            components={mdxComponents}
            options={mdxOptions as unknown as React.ComponentProps<typeof MDXRemote>['options']}
          />
        </div>
      </article>
    </main>
  );
}
