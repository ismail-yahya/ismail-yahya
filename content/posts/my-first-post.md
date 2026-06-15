---
title: 'Building a Modern Developer Portfolio with Next.js 14'
excerpt: 'How I designed and engineered a retro-modern developer portfolio with Next.js 14, MDX, and Tailwind CSS.'
date: '2026-06-14'
tags: [nextjs, tailwindcss, react, typescript]
readingTime: 5
coverImage: '/images/posts/my-first-post.png'
published: true
---

Welcome to my developer blog! In this first post, I will walk you through how I built this portfolio and blogging platform from scratch using modern web technologies.

## Why Next.js 14?

I wanted a framework that supports **Static Site Generation (SSG)** and **Incremental Static Regeneration (ISR)** out of the box. Next.js 14 App Router makes this incredibly simple. By fetching projects from GitHub at build time and revalidating them every 24 hours, the portfolio maintains high performance and up-to-date data.

Here is a summary of our design objectives:

1. **Vibrant Design System**: Sleek dark and warm light modes using custom CSS variable theme tokens.
2. **Automated Integrations**: Built-time fetching of GitHub repositories.
3. **No CMS overhead**: A local Markdown-based blog that builds statically.

## The MDX Compilation Setup

We compile our Markdown and MDX files server-side using `next-mdx-remote/rsc`. To highlight code blocks, we integrate `rehype-pretty-code` and `shiki`.

Here is an example code snippet showing how to render custom MDX elements in React:

```tsx
import * as React from 'react';
import { MDXRemote } from 'next-mdx-remote/rsc';

interface PostContentProps {
  source: string;
}

export default function PostContent({ source }: PostContentProps): React.JSX.Element {
  return (
    <div className="prose dark:prose-invert max-w-none">
      <MDXRemote source={source} />
    </div>
  );
}
```

## Creating Custom MDX Components

Since we didn't install the Tailwind typography plugin, we map default HTML tags to custom components in Next.js:

- **Headings**: Stylized font-serif titles.
- **Lists**: Bulleted and numbered items with proper padding.
- **Links**: Pixel-perfect custom hover behaviors.

> [!NOTE]
> Customizing MDX elements via a components map allows complete control over the design system without bloat.

### Code Block Highlighting Example

Let's test an asynchronous TypeScript function:

```typescript
async function fetchUserRepos(username: string): Promise<string[]> {
  try {
    const response = await fetch(`https://api.github.com/users/${username}/repos`);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    return data.map((repo: any) => repo.name);
  } catch (error) {
    console.error('Failed to fetch repositories:', error);
    return [];
  }
}
```

And that is it! We have a working MDX system running beautifully with Shiki themes.
