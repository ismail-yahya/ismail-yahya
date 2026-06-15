import fs from 'fs';

import { vi, describe, it, expect, beforeEach } from 'vitest';

import { getAllPosts, getPostBySlug, getAllTags } from './posts';

vi.mock('fs');

describe('posts service tests', () => {
  beforeEach(() => {
    vi.resetAllMocks();
  });

  describe('getAllPosts', () => {
    it('should return empty array if posts directory does not exist', () => {
      // Arrange
      vi.mocked(fs.existsSync).mockReturnValue(false);

      // Act
      const posts = getAllPosts();

      // Assert
      expect(posts).toEqual([]);
      expect(fs.existsSync).toHaveBeenCalled();
    });

    it('should read, parse and return published posts sorted by date', () => {
      // Arrange
      vi.mocked(fs.existsSync).mockReturnValue(true);
      vi.mocked(fs.readdirSync).mockReturnValue([
        'post1.md',
        'post2.mdx',
        'draft.md',
        'random.txt', // should be ignored
      ] as unknown as ReturnType<typeof fs.readdirSync>);

      const mockFiles: Record<string, string> = {
        'post1.md': `---
title: Post One
excerpt: Excerpt One
date: '2026-05-01'
tags: [tag1, tag2]
readingTime: 5
coverImage: /cover1.png
published: true
---
Content One`,
        'post2.mdx': `---
title: Post Two
excerpt: Excerpt Two
date: '2026-06-01'
tags: [tag2, tag3]
readingTime: 8
coverImage: /cover2.png
published: true
---
Content Two`,
        'draft.md': `---
title: Draft Post
excerpt: Draft Excerpt
date: '2026-04-01'
tags: [tag1]
readingTime: 3
coverImage: /draft-cover.png
published: false
---
Draft Content`,
      };

      vi.mocked(fs.readFileSync).mockImplementation((pathStr) => {
        const basename = typeof pathStr === 'string' ? pathStr.split(/[\\/]/).pop() : '';
        if (basename && mockFiles[basename]) {
          return mockFiles[basename];
        }
        throw new Error(`File not found: ${pathStr}`);
      });

      // Act
      const posts = getAllPosts(true);

      // Assert
      expect(posts).toHaveLength(2);
      expect(posts[0].slug).toBe('post2');
      expect(posts[1].slug).toBe('post1');
      expect(posts[0].title).toBe('Post Two');
      expect(posts[1].title).toBe('Post One');
    });

    it('should include draft posts if onlyPublished is false', () => {
      // Arrange
      vi.mocked(fs.existsSync).mockReturnValue(true);
      vi.mocked(fs.readdirSync).mockReturnValue(['post1.md', 'draft.md'] as unknown as ReturnType<
        typeof fs.readdirSync
      >);

      const mockFiles: Record<string, string> = {
        'post1.md': `---
title: Post One
excerpt: Excerpt One
date: '2026-05-01'
tags: [tag1]
readingTime: 5
coverImage: /cover1.png
published: true
---
Content One`,
        'draft.md': `---
title: Draft Post
excerpt: Draft Excerpt
date: '2026-04-01'
tags: [tag1]
readingTime: 3
coverImage: /draft-cover.png
published: false
---
Draft Content`,
      };

      vi.mocked(fs.readFileSync).mockImplementation((pathStr) => {
        const basename = typeof pathStr === 'string' ? pathStr.split(/[\\/]/).pop() : '';
        if (basename && mockFiles[basename]) {
          return mockFiles[basename];
        }
        throw new Error('File not found');
      });

      // Act
      const posts = getAllPosts(false);

      // Assert
      expect(posts).toHaveLength(2);
      expect(posts.map((p) => p.slug)).toContain('draft');
    });

    it('should throw build error if required frontmatter field is missing', () => {
      // Arrange
      vi.mocked(fs.existsSync).mockReturnValue(true);
      vi.mocked(fs.readdirSync).mockReturnValue(['badpost.md'] as unknown as ReturnType<
        typeof fs.readdirSync
      >);
      vi.mocked(fs.readFileSync).mockReturnValue(`---
title: Bad Post
excerpt: Excerpt
date: '2026-05-01'
tags: [tag1]
readingTime: 5
coverImage: /cover.png
# published is missing!
---
Content`);

      // Act & Assert
      expect(() => getAllPosts()).toThrow(
        '[portfolio/lib/posts.ts] Missing required field "published" in post: badpost.md',
      );
    });
  });

  describe('getPostBySlug', () => {
    it('should return parsed post if file exists and is published', () => {
      // Arrange
      vi.mocked(fs.existsSync).mockImplementation((pathStr) => {
        if (typeof pathStr === 'string') {
          return pathStr.endsWith('existing-slug.md');
        }
        return false;
      });

      vi.mocked(fs.readFileSync).mockReturnValue(`---
title: Existing Post
excerpt: Excerpt
date: '2026-05-01'
tags: [tag1]
readingTime: 5
coverImage: /cover.png
published: true
---
Body content`);

      // Act
      const post = getPostBySlug('existing-slug');

      // Assert
      expect(post).not.toBeNull();
      expect(post?.slug).toBe('existing-slug');
      expect(post?.title).toBe('Existing Post');
      expect(post?.content.trim()).toBe('Body content');
    });

    it('should return null if file does not exist', () => {
      // Arrange
      vi.mocked(fs.existsSync).mockReturnValue(false);

      // Act
      const post = getPostBySlug('non-existent');

      // Assert
      expect(post).toBeNull();
    });

    it('should return null if post is not published', () => {
      // Arrange
      vi.mocked(fs.existsSync).mockImplementation((pathStr) => {
        if (typeof pathStr === 'string') {
          return pathStr.endsWith('draft.md');
        }
        return false;
      });

      vi.mocked(fs.readFileSync).mockReturnValue(`---
title: Draft Post
excerpt: Draft Excerpt
date: '2026-04-01'
tags: [tag1]
readingTime: 3
coverImage: /draft-cover.png
published: false
---
Draft Content`);

      // Act
      const post = getPostBySlug('draft');

      // Assert
      expect(post).toBeNull();
    });
  });

  describe('getAllTags', () => {
    it('should aggregate unique tags from all published posts', () => {
      // Arrange
      vi.mocked(fs.existsSync).mockReturnValue(true);
      vi.mocked(fs.readdirSync).mockReturnValue(['post1.md', 'post2.md'] as unknown as ReturnType<
        typeof fs.readdirSync
      >);

      const mockFiles: Record<string, string> = {
        'post1.md': `---
title: Post One
excerpt: Excerpt One
date: '2026-05-01'
tags: [tag1, tag2]
readingTime: 5
coverImage: /cover1.png
published: true
---
Content One`,
        'post2.md': `---
title: Post Two
excerpt: Excerpt Two
date: '2026-06-01'
tags: [tag2, tag3]
readingTime: 8
coverImage: /cover2.png
published: true
---
Content Two`,
      };

      vi.mocked(fs.readFileSync).mockImplementation((pathStr) => {
        const basename = typeof pathStr === 'string' ? pathStr.split(/[\\/]/).pop() : '';
        if (basename && mockFiles[basename]) {
          return mockFiles[basename];
        }
        throw new Error('File not found');
      });

      // Act
      const tags = getAllTags();

      // Assert
      expect(tags).toHaveLength(3);
      expect(tags).toContain('tag1');
      expect(tags).toContain('tag2');
      expect(tags).toContain('tag3');
    });
  });
});
