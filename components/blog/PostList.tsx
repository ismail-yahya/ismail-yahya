import * as React from 'react';

import { type Post } from '@/types';

import PostCard from './PostCard';

interface PostListProps {
  posts: Post[];
  className?: string;
}

/**
 * PostList renders a grid of blog PostCard components.
 * If there are no posts, it displays a stylized empty state.
 */
export default function PostList({ posts, className = '' }: PostListProps): React.JSX.Element {
  if (posts.length === 0) {
    return (
      <div className="rounded-lg border border-border border-dashed p-8 bg-bg-secondary flex flex-col items-center justify-center text-center font-mono gap-2 py-16 select-none w-full">
        <span className="text-text-primary text-sm font-semibold">No Articles Found</span>
        <span className="text-text-secondary text-xs">
          Try selecting a different tag filter or check back later!
        </span>
      </div>
    );
  }

  return (
    <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 ${className}`}>
      {posts.map((post) => (
        <article key={post.slug} className="h-full">
          <PostCard post={post} />
        </article>
      ))}
    </div>
  );
}
