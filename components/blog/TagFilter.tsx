'use client';
// 'use client' required because: manages local state for selected tag to filter posts dynamically without page reloads

import * as React from 'react';

import Button from '@/components/ui/Button';
import { type Post } from '@/types';

import PostList from './PostList';

interface TagFilterProps {
  posts: Post[];
  tags: string[];
}

/**
 * TagFilter renders a row of filter buttons for all unique blog tags.
 * It manages the selected tag in state and renders the PostList with filtered posts.
 */
export default function TagFilter({ posts, tags }: TagFilterProps): React.JSX.Element {
  const [selectedTag, setSelectedTag] = React.useState<string | null>(null);

  const filteredPosts = React.useMemo(() => {
    if (!selectedTag) {
      return posts;
    }
    return posts.filter((post) => post.tags.includes(selectedTag));
  }, [posts, selectedTag]);

  return (
    <div className="flex flex-col gap-10">
      {/* Filters */}
      <div className="flex flex-wrap gap-2 items-center">
        <span className="font-mono text-xs text-text-secondary uppercase select-none mr-2">
          Filter by:
        </span>
        <Button
          variant={selectedTag === null ? 'primary' : 'outline'}
          size="sm"
          onClick={() => setSelectedTag(null)}
          className="rounded"
        >
          all
        </Button>
        {tags.map((tag) => (
          <Button
            key={tag}
            variant={selectedTag === tag ? 'primary' : 'outline'}
            size="sm"
            onClick={() => setSelectedTag(tag)}
            className="rounded font-mono"
          >
            {tag}
          </Button>
        ))}
      </div>

      {/* Post list */}
      <PostList posts={filteredPosts} />
    </div>
  );
}
