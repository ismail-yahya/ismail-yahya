# TASKS.md — Project Execution Plan: Personal Developer Portfolio

> This document is the single source of truth for building this project from zero to production.
> Work proceeds milestone by milestone. A milestone must meet its Definition of Done before the next begins.
> All tasks must conform to the standards in `CONVENTIONS.md` and be executed by the appropriate agent defined in `AGENTS.md`.

---

## Milestone 1: Foundation

**Goal:** A fully running local development environment with clean project structure, all tooling configured and passing, and the complete file scaffold in place.

**Definition of Done:** `npm run dev` starts the site without errors. `tsc --noEmit`, `eslint .`, and `prettier --check .` all pass with zero errors. The pre-commit hook fires on `git commit`. All directories and config files defined in `TDD.md` exist in their correct locations.

**Includes:**

- [x] Next.js 14 project initialized with App Router and TypeScript
- [x] Directory structure created per `TDD.md` (`app/`, `components/`, `lib/`, `data/`, `types/`, `content/posts/`, `public/`, `styles/`)
- [x] `tsconfig.json` configured with `strict: true` and `@/` path alias
- [x] Tailwind CSS installed and configured with CSS variable token system in `styles/globals.css`
- [x] `next/font` configured with all required typefaces (display serif, body sans-serif, monospace)
- [x] ESLint configured with `next/core-web-vitals` and `@typescript-eslint/recommended` ruleset
- [x] Prettier configured with project `.prettierrc` settings
- [x] Husky installed and pre-commit hook created
- [x] `lint-staged` configured for `.ts/.tsx` and `.json/.md/.css` targets
- [x] `.env.example` created with all three variables documented
- [x] `.env.local` added to `.gitignore`
- [x] `types/index.ts` created with all seven data model interfaces (`Project`, `Post`, `Skill`, `Certification`, `Experience`, `FaqItem`, `Stat`)
- [x] All five `data/` files scaffolded with typed empty arrays
- [x] `next.config.ts` created with remote image pattern for `raw.githubusercontent.com` and HTTP security headers
- [x] `next-sitemap.config.js` created referencing `NEXT_PUBLIC_SITE_URL`
- [x] `postbuild` script added to `package.json`
- [x] Repository initialized with initial commit on `main`

**Dependencies:** None

---

## Milestone 2: Design System & Theme

**Goal:** The complete visual foundation — color tokens, typography scale, dark/light mode, and all shared UI primitives — is implemented and verifiable in the browser.

**Definition of Done:** Toggling dark/light mode switches the theme correctly with no flash of unstyled content. The orange accent `#F97316` is identical in both modes. All UI primitive components (`Button`, `Badge`, `Card`, `SectionHeading`) render correctly in both themes. The `cn()` utility is available project-wide.

**Includes:**

- [x] CSS variable token system defined for all theme values (`--bg-primary`, `--bg-secondary`, `--text-primary`, `--text-secondary`, `--accent`, `--accent-hover`, `--border`) in both `:root` and `.dark` scopes in `styles/globals.css`
- [x] Tailwind config extended with token aliases mapping to CSS variables
- [x] `next-themes` installed and `ThemeProvider` wrapping `app/layout.tsx`
- [x] `ThemeToggle` client component created in `components/layout/`
- [x] `clsx` and `tailwind-merge` installed; `cn()` utility exported from `lib/theme.ts`
- [x] `Button` primitive component created in `components/ui/`
- [x] `Badge` primitive component created in `components/ui/`
- [x] `Card` primitive component created in `components/ui/`
- [x] `SectionHeading` primitive component created in `components/ui/`
- [x] Root `app/layout.tsx` created with `ThemeProvider`, font variables applied, and `<html>` `suppressHydrationWarning` set

**Dependencies:** Milestone 1

---

## Milestone 3: Layout Shell & Navigation

**Goal:** The full-page shell — `Navbar`, `Footer`, and the single-scroll home page skeleton — is rendered and navigable.

**Definition of Done:** The floating pill `Navbar` is visible and scrolls with the page. The theme toggle works. All section anchors scroll to their correct positions. The blog route (`/blog`) and individual post route (`/blog/[slug]`) exist and render without errors (empty state is acceptable). The `Footer` renders in both themes.

**Includes:**

- [x] `Navbar` component created in `components/layout/` with floating pill shape, section anchor links, and `ThemeToggle`
- [x] `Footer` component created in `components/layout/`
- [x] `app/layout.tsx` updated to include `Navbar` and `Footer` wrapping `{children}`
- [x] `app/page.tsx` created as the home page shell with empty section placeholders for all eight sections
- [x] `app/blog/page.tsx` created as an empty blog index page
- [x] `app/blog/[slug]/page.tsx` created as an empty post page shell
- [x] `app/og/route.tsx` created as a stub OG image generation route
- [x] Section anchor IDs defined on all home page section placeholders

**Dependencies:** Milestone 2

---

## Milestone 4: Data Layer

**Goal:** All three data sources — GitHub API, Markdown blog posts, and static TypeScript data files — are fully implemented, typed, and returning correct data at build time.

**Definition of Done:** `getPortfolioRepos()` returns a typed `Project[]` from the GitHub API (or `[]` on failure). `getAllPosts(true)` returns only published posts sorted by date. `getPostBySlug()` returns a full `Post` with content. All five `data/` files contain at least one real entry conforming to their interface. All Vitest tests for `lib/github.ts` and `lib/posts.ts` pass.

**Includes:**

- [x] `@octokit/rest` installed
- [x] `lib/github.ts` implemented: `getPortfolioRepos()` with try/catch, cover image URL construction, `REVALIDATE_INTERVAL` and `COVER_IMAGE_PATH` constants
- [x] `gray-matter` and `next-mdx-remote` installed
- [x] `rehype-pretty-code` and `shiki` installed
- [x] `lib/posts.ts` implemented: `getAllPosts()`, `getPostBySlug()`, `getAllTags()` with frontmatter validation and build-time error throwing for missing required fields
- [x] `data/skills.ts` populated with real skill entries
- [x] `data/certifications.ts` populated with real certification entries
- [x] `data/experience.ts` populated with real work experience entries
- [x] `data/faq.ts` populated with real FAQ entries
- [x] `data/stats.ts` populated with real stat entries
- [x] `Vitest` installed and configured
- [x] `lib/github.test.ts` written with 100% error-path coverage (mocked API failure returns `[]`)
- [x] `lib/posts.test.ts` written with 100% coverage on all exported functions
- [x] Schema validation tests written for all five `data/*.ts` files

**Dependencies:** Milestone 1

---

## Milestone 5: Home Page Sections

**Goal:** All eight sections of the single-scroll home page are fully implemented, populated with real data, and visually correct in both dark and light modes on mobile and desktop.

**Definition of Done:** Every section defined in PRD.md (Hero, Stats, Projects, Skills, Certifications, Experience, Blog Preview, FAQ, Contact) is fully rendered with real content. The zig-zag project layout alternates correctly. The accordion FAQ opens and closes. The terminal window renders in the Hero. The theme toggle switches all sections correctly. The page is responsive from 375px to 1920px.

**Includes:**

- [x] `HeroSection` implemented with ASCII/pixelated heading, terminal window mockup, primary CTA, and secondary CTA
- [x] `AsciiHeading` component implemented in `components/ui/` using chosen font strategy (documented in component)
- [x] `TerminalWindow` component implemented in `components/ui/` with OS-style traffic-light chrome
- [x] `StatsSection` implemented with wireframe chart components pulling from `data/stats.ts`
- [x] `ProjectsSection` implemented pulling `Project[]` from `lib/github.ts` via `app/page.tsx` props
- [x] `ProjectZigZagItem` component implemented with ordinal number, cover image (with `onError` fallback), tags, title, description, and links
- [x] `SkillsSection` implemented pulling from `data/skills.ts` with monospace metadata rendering
- [x] `CertificationsSection` implemented pulling from `data/certifications.ts`
- [x] `ExperienceSection` implemented as a timeline pulling from `data/experience.ts`
- [x] `BlogPreviewSection` implemented showing 3 latest published posts from `lib/posts.ts`
- [x] `FAQSection` implemented pulling from `data/faq.ts`
- [x] `AccordionItem` client component implemented with `useState` open/close behavior
- [x] `ContactSection` implemented with static email, social links, and downloadable CV button
- [x] `app/page.tsx` updated to call `getPortfolioRepos()` and `getAllPosts(true)` at build time and pass data as props to all sections
- [x] `export const revalidate = 86400` set at `app/page.tsx` route segment level

**Dependencies:** Milestones 3, 4

---

## Milestone 6: Blog

**Goal:** The blog index and individual post pages are fully implemented — listing, filtering, rendering MDX, and generating SEO metadata per post.

**Definition of Done:** `/blog` lists all published posts sorted by date. Tag filtering works without page reload. Each post renders at `/blog/[slug]` with syntax-highlighted code, frontmatter metadata, and correct SEO tags. Draft posts (`published: false`) do not appear on any page. At least one real blog post is published.

**Includes:**

- [x] `PostCard` component implemented in `components/blog/`
- [x] `PostList` component implemented in `components/blog/`
- [x] `TagFilter` client component implemented in `components/blog/` with `useState<string | null>` and client-side filtering
- [x] `app/blog/page.tsx` implemented: calls `getAllPosts(true)` and `getAllTags()`, passes data to `TagFilter` and `PostList`
- [x] `app/blog/[slug]/page.tsx` implemented: calls `getPostBySlug()`, renders MDX via `next-mdx-remote`, displays post metadata
- [x] `generateStaticParams` implemented in `app/blog/[slug]/page.tsx` using `getAllPosts(true)`
- [x] `rehype-pretty-code` configured in the MDX compilation pipeline for syntax highlighting
- [x] At least one real blog post created in `content/posts/` with all required frontmatter fields
- [x] One draft post created in `content/posts/` with `published: false` to verify filtering

**Dependencies:** Milestones 3, 4

---

## Milestone 7: SEO & Metadata

**Goal:** Every page has complete, correct SEO metadata — Open Graph tags, JSON-LD structured data, sitemap, and robots.txt.

**Definition of Done:** `next-seo` `DefaultSEO` is configured. Each blog post page overrides meta with frontmatter values. `sitemap.xml` and `robots.txt` are generated on `npm run build`. The OG image route returns a valid image response. Lighthouse SEO score ≥ 95.

**Includes:**

- [x] Native Next.js 14 Metadata API used instead of `next-seo` (standard for App Router)
- [x] Default metadata config added to `app/layout.tsx` with site title, description, and Open Graph defaults
- [x] `app/blog/[slug]/page.tsx` updated to generate per-post `<title>`, meta description, Open Graph tags, and JSON-LD `TechArticle` schema from frontmatter
- [x] JSON-LD `Person` schema added to `app/page.tsx` (home page)
- [x] `app/og/route.tsx` implemented using `@vercel/og` (via `ImageResponse`) to generate dynamic Open Graph images
- [x] `next-sitemap` configured and `postbuild` script verified to generate `sitemap.xml` and `robots.txt` on build
- [x] Canonical URLs set on all pages via native Next.js Metadata API

**Dependencies:** Milestones 5, 6

---

## Milestone 8: Quality, Accessibility & Performance

**Goal:** The site meets all NFRs — Lighthouse Performance ≥ 95, Accessibility ≥ 95, WCAG AA contrast in both themes, all tests passing, and all CI checks green.

**Definition of Done:** Lighthouse audit (desktop and mobile) scores ≥ 95 for Performance and Accessibility. All `tsc --noEmit`, `eslint .`, and Vitest runs pass with zero errors. All interactive elements have visible focus states. No `prefers-reduced-motion` violations. CLS < 0.1, LCP < 2.0s, TBT < 200ms on desktop.

**Includes:**

- [x] Full Lighthouse audit run on home page and a blog post page in both dark and light modes
- [x] All `focus-visible:` focus ring classes verified on every interactive element
- [x] All `motion-safe:` / `@media (prefers-reduced-motion)` wrappers verified on all animations
- [x] WCAG AA contrast verified for all text/background color pairs in both themes
- [x] All `next/image` components verified to have descriptive `alt` attributes
- [x] All external `<a>` tags verified to have `rel="noopener noreferrer"`
- [x] `tsc --noEmit` run and all TypeScript errors resolved
- [x] `eslint .` run and all lint errors resolved
- [x] Full Vitest suite run and all tests passing
- [x] QA & Security Reviewer agent review completed for all sections and lib files

**Dependencies:** Milestones 5, 6, 7

---

## Milestone 9: Deployment

**Goal:** The site is live on a custom domain over HTTPS, environment variables are correctly scoped in Vercel, and the CI/CD pipeline is active.

**Definition of Done:** The production URL loads the site correctly in both dark and light modes. `GITHUB_TOKEN` is verified as build-time only (not exposed in browser bundle). Vercel preview deployments work on non-`main` branches. The Vercel build log shows `next-sitemap` running as `postbuild`. ISR revalidation is confirmed active (24h).

**Includes:**

- [ ] Vercel project created and linked to the GitHub repository
- [ ] `GITHUB_TOKEN`, `GITHUB_USERNAME`, and `NEXT_PUBLIC_SITE_URL` set as environment variables in Vercel (correct scopes)
- [ ] Custom domain configured in Vercel dashboard with HTTPS verified
- [ ] Production deployment triggered and site verified at custom domain
- [ ] Vercel preview deployment tested on a feature branch
- [ ] Production build log inspected to confirm `postbuild` (next-sitemap) runs successfully
- [ ] Browser DevTools Network tab inspected to confirm `GITHUB_TOKEN` is absent from all client bundles
- [ ] Smoke test: all nine home page sections render, blog index loads, one post renders, theme toggle works, CV download works
- [ ] Security headers verified in browser DevTools (`Content-Security-Policy`, `X-Frame-Options`, `X-Content-Type-Options`)

**Dependencies:** Milestone 8
