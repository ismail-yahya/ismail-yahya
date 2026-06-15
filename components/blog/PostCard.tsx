import * as React from 'react';

import Image from 'next/image';
import Link from 'next/link';

import Badge from '@/components/ui/Badge';
import Card from '@/components/ui/Card';
import { type Post } from '@/types';

interface PostCardProps {
  post: Post;
  className?: string;
}

/**
 * PostCard renders a preview card of a single blog post.
 * It includes the cover image, date, reading time, title, excerpt, and tags.
 */
export default function PostCard({ post, className = '' }: PostCardProps): React.JSX.Element {
  const formatDate = (dateString: string): string => {
    const options: Intl.DateTimeFormatOptions = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
  };

  return (
    <Card hoverable className={`flex flex-col gap-4 overflow-hidden h-full ${className}`}>
      <div className="relative aspect-video w-full overflow-hidden rounded bg-bg-primary border border-border/50">
        <Image
          src={post.coverImage}
          alt={`Cover image for ${post.title}`}
          fill
          className="object-cover transition-transform duration-300 hover:scale-[1.02]"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
      </div>

      <div className="flex flex-col flex-1 gap-2">
        <div className="flex justify-between font-mono text-[10px] text-text-secondary uppercase select-none">
          <span>{formatDate(post.date)}</span>
          <span>{post.readingTime} Min Read</span>
        </div>

        <h3 className="font-serif text-xl font-bold text-text-primary hover:text-accent transition-colors">
          <Link
            href={`/blog/${post.slug}`}
            className="focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none rounded block"
          >
            {post.title}
          </Link>
        </h3>

        <p className="font-sans text-sm text-text-secondary leading-relaxed line-clamp-3 select-none flex-grow">
          {post.excerpt}
        </p>

        <div className="flex flex-wrap gap-1.5 mt-4 select-none">
          {post.tags.map((tag) => (
            <Badge key={tag} variant="secondary">
              {tag}
            </Badge>
          ))}
        </div>
      </div>
    </Card>
  );
}
