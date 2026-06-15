import fs from 'fs';
import path from 'path';

import matter from 'gray-matter';

import { type Post } from '@/types';

const POSTS_DIRECTORY = path.join(process.cwd(), 'content/posts');

/**
 * Retrieves all blog posts from the posts directory, validated and sorted by date descending.
 *
 * @param onlyPublished If true, filters out drafts. Default is true.
 * @returns An array of Post objects.
 */
export function getAllPosts(onlyPublished = true): Post[] {
  if (!fs.existsSync(POSTS_DIRECTORY)) {
    return [];
  }

  const filenames = fs.readdirSync(POSTS_DIRECTORY);
  const posts: Post[] = [];

  for (const filename of filenames) {
    if (!filename.endsWith('.md') && !filename.endsWith('.mdx')) {
      continue;
    }

    const filePath = path.join(POSTS_DIRECTORY, filename);
    const fileContent = fs.readFileSync(filePath, 'utf8');
    const { data, content } = matter(fileContent);

    // Validate required fields
    const requiredFields = [
      'title',
      'date',
      'published',
      'tags',
      'excerpt',
      'coverImage',
      'readingTime',
    ];

    for (const field of requiredFields) {
      if (data[field] === undefined || data[field] === null) {
        throw new Error(
          `[portfolio/lib/posts.ts] Missing required field "${field}" in post: ${filename}`,
        );
      }
    }

    const slug = filename.replace(/\.mdx?$/, '');

    const post: Post = {
      slug,
      title: data.title,
      excerpt: data.excerpt,
      date: data.date,
      tags: data.tags,
      readingTime: data.readingTime,
      coverImage: data.coverImage,
      published: data.published,
      content,
    };

    if (onlyPublished && !post.published) {
      continue;
    }

    posts.push(post);
  }

  // Sort by date descending
  return posts.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

/**
 * Retrieves a single blog post by its slug.
 *
 * @param slug The URL slug of the post.
 * @returns The Post object if found and published, otherwise null.
 */
export function getPostBySlug(slug: string): Post | null {
  const mdPath = path.join(POSTS_DIRECTORY, `${slug}.md`);
  const mdxPath = path.join(POSTS_DIRECTORY, `${slug}.mdx`);

  let finalPath = '';
  let filename = '';

  if (fs.existsSync(mdPath)) {
    finalPath = mdPath;
    filename = `${slug}.md`;
  } else if (fs.existsSync(mdxPath)) {
    finalPath = mdxPath;
    filename = `${slug}.mdx`;
  } else {
    return null;
  }

  const fileContent = fs.readFileSync(finalPath, 'utf8');
  const { data, content } = matter(fileContent);

  const requiredFields = [
    'title',
    'date',
    'published',
    'tags',
    'excerpt',
    'coverImage',
    'readingTime',
  ];

  for (const field of requiredFields) {
    if (data[field] === undefined || data[field] === null) {
      throw new Error(
        `[portfolio/lib/posts.ts] Missing required field "${field}" in post: ${filename}`,
      );
    }
  }

  const post: Post = {
    slug,
    title: data.title,
    excerpt: data.excerpt,
    date: data.date,
    tags: data.tags,
    readingTime: data.readingTime,
    coverImage: data.coverImage,
    published: data.published,
    content,
  };

  if (!post.published) {
    return null;
  }

  return post;
}

/**
 * Retrieves all unique tags from all published posts.
 *
 * @returns An array of unique tag strings.
 */
export function getAllTags(): string[] {
  const posts = getAllPosts(true);
  const tagsSet = new Set<string>();
  posts.forEach((post) => {
    post.tags.forEach((tag) => tagsSet.add(tag));
  });
  return Array.from(tagsSet);
}
