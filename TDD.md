# Technical Design Document: Personal Developer Portfolio

## 1. Architecture Overview

The system is a fully static Next.js application with Incremental Static Regeneration (ISR). There is no persistent backend server, no database, and no runtime API layer exposed to the public. All data resolution — GitHub project fetching and blog post parsing — happens at build time on Vercel's build infrastructure. The browser receives pre-rendered HTML, CSS, and minimal JavaScript.

The three data sources are:

1. **GitHub REST API** — queried at build time via `@octokit/rest` to fetch portfolio-tagged repositories.
2. **Local Markdown files** — blog posts stored in `/content/posts/` inside the repository, parsed at build time via `gray-matter` and rendered via `next-mdx-remote`.
3. **Static TypeScript data files** — skills, certifications, experience, FAQ, and stats stored as typed constants in `/data/`.

```mermaid
graph TD
    subgraph Build["Build Time (Vercel CI)"]
        GH["GitHub REST API"] -->|Fetch portfolio repos| GitHubLib["lib/github.ts"]
        Posts["/content/posts/*.md"] -->|Parse frontmatter + MDX| PostsLib["lib/posts.ts"]
        StaticData["/data/*.ts"] -->|Import typed constants| Pages
        GitHubLib --> Pages["Next.js Page Components (SSG/ISR)"]
        PostsLib --> Pages
    end

    subgraph Output["Static Output"]
        Pages -->|next build| HTML["Pre-rendered HTML + JS bundles"]
    end

    subgraph CDN["Vercel Edge CDN"]
        HTML --> CDN_Node["Global Edge Nodes"]
    end

    subgraph Client["Browser"]
        CDN_Node -->|Serve static assets| Browser["Visitor Browser"]
        Browser -->|Theme toggle| LocalStorage["localStorage (theme preference)"]
        Browser -->|Cover images| RawGH["raw.githubusercontent.com CDN"]
    end

    subgraph ISR["ISR Revalidation (24h)"]
        Vercel_ISR["Vercel Background Revalidation"] -->|Re-fetch GitHub API| GitHubLib
    end
```

**Key architectural properties:**

- No server process runs at request time. All pages are served from CDN edge nodes.
- The GitHub token is only available during build — it is never bundled into client JavaScript.
- ISR revalidation runs every 86,400 seconds (24h) for the projects page, keeping project data fresh without a full redeploy.
- Blog publishing requires only a `git push` to `main`; Vercel auto-deploys and re-parses all posts.

---

## 2. Technology Stack

| Layer               | Technology                     | Rationale                                                                                                                                                             |
| ------------------- | ------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Framework           | Next.js 14 (App Router)        | Required for SSG + ISR in a single framework; App Router enables per-route `revalidate` config needed for FR-5.                                                       |
| Language            | TypeScript                     | Provides compile-time safety for GitHub API response shapes, post frontmatter schema, and static data structures — critical given no runtime validation layer exists. |
| Styling             | Tailwind CSS + CSS Variables   | Tailwind's `dark:` variant system directly implements FR-20; CSS variables provide the theme token layer for the `#F97316` brand constant.                            |
| Blog Parsing        | `gray-matter`                  | Parses YAML frontmatter from `.md` files at build time (FR-12, FR-15, FR-16). Lightweight, zero runtime dependency.                                                   |
| Blog Rendering      | `next-mdx-remote`              | Renders MDX content server-side, enabling React components inside blog posts (FR-14). Supports syntax highlighting via `rehype-pretty-code`.                          |
| Syntax Highlighting | `rehype-pretty-code` + `shiki` | Build-time syntax highlighting with zero client-side JS, satisfying NFR-1 (performance).                                                                              |
| GitHub Integration  | `@octokit/rest`                | Typed GitHub API client for build-time repo fetching (FR-5). Prevents raw `fetch` call mismanagement against a rate-limited API.                                      |
| Theme Management    | `next-themes`                  | Handles `localStorage` persistence, `prefers-color-scheme` default, and flash-of-unstyled-content prevention for FR-20.                                               |
| SEO                 | `next-seo` + `next-sitemap`    | `next-seo` manages per-page meta and JSON-LD (FR-16, NFR-4); `next-sitemap` auto-generates `sitemap.xml` and `robots.txt` on build.                                   |
| Font Loading        | `next/font`                    | Self-hosts all typefaces, eliminating external font requests and layout shift (NFR-1, PRD Technical Considerations).                                                  |
| Deployment          | Vercel                         | Native Next.js ISR support, automatic preview deployments per branch, environment variable management for `GITHUB_TOKEN` (NFR-6).                                     |

---

## 3. Data Models & Schema

There is no database. Data entities are either fetched from the GitHub API, parsed from Markdown frontmatter, or defined as TypeScript constants. The following models represent the canonical shapes used throughout the application.

```mermaid
erDiagram
    PROJECT {
        string name
        string description
        string primaryLanguage
        string[] topics
        int stargazersCount
        string coverImageUrl
        string repoUrl
        string homepageUrl
        bool hasCoverImage
    }

    POST {
        string slug
        string title
        string excerpt
        string date
        string[] tags
        int readingTime
        string coverImage
        bool published
        string content
    }

    SKILL {
        string name
        string category
        int yearsOfUse
        string proficiencyLevel
    }

    CERTIFICATION {
        string title
        string issuer
        string date
        string credentialUrl
        string logoImage
    }

    EXPERIENCE {
        string role
        string organization
        string startDate
        string endDate
        string[] contributions
        bool isCurrent
    }

    FAQ_ITEM {
        string question
        string answer
        int order
    }

    STAT {
        string label
        string value
        string unit
        string chartType
    }
```

**Entity notes:**

**PROJECT** — Hydrated at build time from the GitHub REST API response. `coverImageUrl` is constructed deterministically as `https://raw.githubusercontent.com/{username}/{name}/main/.github/assets/cover.png`. `hasCoverImage` is set by a HEAD request during build; if false, the UI renders a fallback placeholder (FR-6).

**POST** — Parsed from `/content/posts/{slug}.md` frontmatter via `gray-matter`. The `slug` field is derived from the filename, not stored explicitly. `published: false` posts are filtered at build time before `generateStaticParams` runs (FR-15). `content` holds the raw MDX string passed to `next-mdx-remote`.

**SKILL** — Defined in `/data/skills.ts` as a typed array. `yearsOfUse` drives the monospace metadata display (FR-9).

**CERTIFICATION** — Defined in `/data/certifications.ts`. `credentialUrl` links to the issuing organization's verification page (FR-10).

**EXPERIENCE** — Defined in `/data/experience.ts`. `isCurrent` drives the "Present" label on open-ended roles (FR-11).

**FAQ_ITEM** — Defined in `/data/faq.ts`. `order` controls render sequence in the accordion (FR-19).

**STAT** — Defined in `/data/stats.ts`. `chartType` hints to the Stats component which wireframe chart variant to render (FR-17).

---

## 4. API Design

This is a static site — there are no runtime HTTP API endpoints exposed to the browser. All data fetching occurs at build time within Next.js server functions. The "API surface" described here refers to the internal TypeScript function contracts used between the data layer and page components.

### GitHub Data Layer (`lib/github.ts`)

| Function                | Signature                                | Description                                                                                                                                                                     |
| ----------------------- | ---------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `getPortfolioRepos`     | `() => Promise<PROJECT[]>`               | Fetches all public repos with topic `portfolio`, constructs cover image URLs, and returns typed `PROJECT[]`. Called inside `page.tsx` with `{ next: { revalidate: 86400 } }`.   |
| `checkCoverImageExists` | `(repoName: string) => Promise<boolean>` | Issues a HEAD request to the raw GitHub CDN URL for the repo's cover image. Returns `false` on any non-200 response. Results are used to set `hasCoverImage` on each `PROJECT`. |

**GitHub API call details:**

- Endpoint used: `GET /users/{username}/repos?type=public&per_page=100`
- Filtered client-side by: `topics.includes('portfolio')`
- Auth header: `Authorization: Bearer {GITHUB_TOKEN}` — injected from environment, never exposed to client bundles.

**Error handling contract:** If the GitHub API call throws (network failure, rate limit, 5xx), `getPortfolioRepos` must catch the error, log it server-side, and return the last successfully cached result if available, or an empty array. This satisfies NFR-5.

---

### Blog Data Layer (`lib/posts.ts`)

| Function        | Signature                             | Description                                                                                                                                    |
| --------------- | ------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| `getAllPosts`   | `(publishedOnly?: boolean) => POST[]` | Reads all `.md`/`.mdx` files from `/content/posts/`, parses frontmatter, filters by `published` flag, and returns sorted by `date` descending. |
| `getPostBySlug` | `(slug: string) => POST \| null`      | Returns a single post including its raw `content` string for MDX rendering. Returns `null` if slug not found.                                  |
| `getAllTags`    | `() => string[]`                      | Derives a deduplicated, sorted list of all tags across published posts. Used to populate the tag filter UI (FR-13).                            |

---

## 5. Frontend Architecture

### Routing Structure (App Router)

```
app/
├── layout.tsx               # Root: ThemeProvider, fonts, Navbar, Footer
├── page.tsx                 # Home: all single-page sections (Hero → Contact)
└── blog/
    ├── page.tsx             # Blog index: post listing + tag filter
    └── [slug]/
        └── page.tsx         # Individual post: MDX render + SEO metadata
```

The home page (`/`) is a single long-scroll page rendering all portfolio sections in sequence. The blog lives at `/blog` and `/blog/[slug]`, with slugs generated statically via `generateStaticParams`.

### Component Hierarchy

```
app/layout.tsx
├── ThemeProvider (next-themes)
├── Navbar
│   ├── NavLinks (pill floating bar)
│   └── ThemeToggle
├── {children}
└── Footer

app/page.tsx
├── HeroSection
│   ├── AsciiHeading          ← FR-2: pixelated display typography
│   ├── TerminalWindow        ← FR-3: CLI mockup with traffic-light chrome
│   └── CTAButtons            ← FR-4
├── StatsSection              ← FR-17: wireframe chart components
├── ProjectsSection           ← FR-5 to FR-8
│   └── ProjectZigZagItem[]   ← alternating layout, ordinal numbers
├── SkillsSection             ← FR-9
├── CertificationsSection     ← FR-10
├── ExperienceSection         ← FR-11: timeline
├── BlogPreviewSection        ← shows 3 latest posts with link to /blog
├── FAQSection                ← FR-19: accordion
│   └── AccordionItem[]
└── ContactSection            ← FR-18

app/blog/page.tsx
├── TagFilter                 ← FR-13: client component, no page reload
└── PostList
    └── PostCard[]            ← FR-12

app/blog/[slug]/page.tsx
├── PostHeader (title, date, tags, reading time)
├── MDXContent                ← FR-14: next-mdx-remote render
└── PostFooter
```

### State Management

No global state store is required. State is scoped as follows:

- **Theme state** — managed entirely by `next-themes`. No React state needed.
- **Tag filter state** — local `useState` in the `TagFilter` client component on `/blog`. A single `selectedTag: string | null` value. This component is marked `'use client'`; the `PostList` receives filtered posts as a derived value.
- **Accordion state** — local `useState` per `AccordionItem` component (`isOpen: boolean`).
- **All other data** — passed as props from server components (pages) to presentational components. No client-side data fetching.

### Data Flow

```
Server Component (page.tsx)
  → calls lib/github.ts or lib/posts.ts at build time
  → receives typed data arrays
  → passes as props to section components (server components)
  → section components render static HTML

Exception: TagFilter (client component)
  → receives full post list as prop from server
  → filters locally in browser using useState
  → no fetch, no API call
```

---

## 6. Security Design

### Authentication

No user authentication exists in Phase 1. The site is fully public and read-only for all visitors.

### GitHub Token Protection

- `GITHUB_TOKEN` is stored as a Vercel environment variable scoped to build-time only.
- It is consumed exclusively inside `lib/github.ts`, which runs only in Node.js build context.
- Next.js App Router server components never expose server-only environment variables to client bundles. `GITHUB_TOKEN` must **not** be prefixed with `NEXT_PUBLIC_` — doing so would expose it in the browser bundle.
- Vercel's build log scrubbing prevents token values from appearing in deployment logs.

### Data Security

- No user data is collected or stored. No forms, no authentication, no cookies beyond theme preference.
- Theme preference is stored in `localStorage` — a non-sensitive, client-side value.
- All external resources (GitHub CDN images) are loaded over HTTPS.

### Input Validation

- Blog post frontmatter is parsed at build time. A TypeScript schema interface enforces expected field types. Missing required fields (e.g., absent `title`) must throw a build-time error rather than silently producing a malformed page.
- GitHub API responses are typed via `@octokit/rest` TypeScript definitions. No raw `any` casts are permitted in `lib/github.ts`.
- No user-supplied input reaches any server or data store — the contact section displays static information only.

### Content Security

- A `Content-Security-Policy` header should be configured in `next.config.ts` to restrict script sources to `'self'` and explicitly allow `raw.githubusercontent.com` for image sources.
- `X-Frame-Options: DENY` and `X-Content-Type-Options: nosniff` headers should be set via `next.config.ts` headers configuration.

---

## 7. Infrastructure & Deployment

### Environment Structure

| Environment | Trigger                 | URL              | Purpose                             |
| ----------- | ----------------------- | ---------------- | ----------------------------------- |
| Production  | Push to `main`          | `yourdomain.com` | Live public site                    |
| Preview     | Push to any branch / PR | `*.vercel.app`   | Review layout changes, new sections |
| Local       | `npm run dev`           | `localhost:3000` | Development                         |

### Environment Variables

| Variable               | Scope           | Description                                                              |
| ---------------------- | --------------- | ------------------------------------------------------------------------ |
| `GITHUB_TOKEN`         | Build-time only | GitHub PAT with `read:public_repo` scope. Never prefixed `NEXT_PUBLIC_`. |
| `GITHUB_USERNAME`      | Build-time only | GitHub username for API query construction.                              |
| `NEXT_PUBLIC_SITE_URL` | Build + Client  | Canonical site URL, used for Open Graph and sitemap generation.          |

### CI/CD Pipeline

```
git push origin main
    ↓
Vercel detects push via GitHub webhook
    ↓
Install dependencies (npm ci)
    ↓
Build: next build
  ├── lib/github.ts runs → fetches portfolio repos from GitHub API
  ├── lib/posts.ts runs → parses all published .md files
  ├── Static pages generated (SSG)
  ├── Blog post pages generated via generateStaticParams
  └── next-sitemap generates sitemap.xml + robots.txt
    ↓
Output deployed to Vercel Edge CDN
    ↓
Production URL updated (zero-downtime atomic deployment)
```

### ISR Revalidation

The projects data page (`app/page.tsx`) sets `export const revalidate = 86400` at the route segment level. Vercel will serve the cached static page on all requests and trigger a background rebuild of only that route every 24 hours, re-fetching the GitHub API without a full site redeploy.

### Custom Domain

The custom domain is configured in the Vercel dashboard with automatic HTTPS via Let's Encrypt. `www` redirect to apex (or vice versa) is configured at the DNS level.

---

## 8. Non-Functional Requirements Coverage

- **NFR-1 (Performance):** SSG produces pre-rendered HTML served from Vercel's CDN edge — no server-side rendering latency. `next/image` provides automatic WebP conversion and lazy loading, reducing LCP. `next/font` eliminates font-related layout shift (CLS). `rehype-pretty-code` performs syntax highlighting at build time, eliminating Prism/Highlight.js client bundles (TBT). Target: Lighthouse ≥ 95.

- **NFR-2 (Responsiveness):** Tailwind CSS mobile-first utility classes enforce responsive breakpoints across all components. The viewport range 375px–1920px is covered by Tailwind's `sm`, `md`, `lg`, and `xl` breakpoints. The zig-zag project layout collapses to a single-column stack on mobile.

- **NFR-3 (Accessibility):** Tailwind's `focus-visible:` utilities provide keyboard focus states on all interactive elements. The `next-themes` implementation avoids FOUC via an inline script that reads `localStorage` before first paint, preventing theme flicker. The `prefers-reduced-motion` media query is respected by wrapping all CSS animations in `@media (prefers-reduced-motion: no-preference)` blocks. WCAG AA contrast is enforced by the token system — `#F97316` on `#111110` (dark) and `#F97316` on `#F7F4F0` (light) both pass AA for large text; body text uses high-contrast off-white/charcoal pairs.

- **NFR-4 (SEO):** `next-seo` is configured with a `DefaultSEO` object in `app/layout.tsx`. Each blog post page overrides this with frontmatter-derived values. `next-sitemap` runs as a `postbuild` npm script, generating `sitemap.xml` and `robots.txt` from the built page manifest automatically.

- **NFR-5 (Reliability):** `lib/github.ts` wraps all API calls in try/catch. On failure, it returns an empty array and logs the error server-side. The build will not fail due to GitHub API unavailability — it will produce a projects section with no entries, which is preferable to a broken deployment. ISR means a previously successful build's output remains served during any failed revalidation attempt.

- **NFR-6 (Security):** `GITHUB_TOKEN` is a server-only environment variable, consumed exclusively at build time in `lib/github.ts`. It is never assigned to a `NEXT_PUBLIC_` variable. Vercel's build environment isolates it from client bundles. HTTP security headers are configured in `next.config.ts`.

---

## 9. Open Questions & Decisions

- **Cover image HEAD check at build time:** Verifying whether each repo's `.github/assets/cover.png` exists requires an additional HTTP request per repo during build. For a large number of repos, this adds build time. An alternative is to skip the check and let the browser handle the 404 gracefully via an `onError` handler on the `<img>` tag, swapping in the fallback. Decision: implement browser-side `onError` fallback as the primary strategy; remove the HEAD check from the build pipeline to keep build times fast.

- **ASCII/Pixelated hero typography implementation:** Three options exist: (a) use a pixel/bitmap web font (e.g., _Press Start 2P_ via `next/font/google`), (b) render the heading as an SVG with embedded text, or (c) use a CSS `font-face` with a custom bitmap font. Option (a) is simplest and most maintainable; option (b) gives the most precise cross-browser control. Decision deferred to implementation — either is acceptable, but the chosen approach must be documented in the component.

- **Stats section data source:** The PRD specifies a wireframe stats/charts section (FR-17) but does not define what data is displayed. Options: (a) hardcoded professional stats (years of experience, projects completed, technologies used), (b) dynamic stats derived from GitHub API (total stars, total repos, top languages). Option (a) is simpler and avoids additional API calls. Option (b) is more impressive but adds build complexity. **Recommendation:** use option (a) with static `/data/stats.ts` for MVP, consistent with the architecture's preference for static data files.

- **Blog preview on home page:** The PRD includes a `BlogPreviewSection` on the home page showing the 3 latest posts. This requires `lib/posts.ts` to run at build time for the home page route in addition to the `/blog` route. This is architecturally straightforward but must be explicitly implemented — it is not automatic.

- **`revalidate` scope:** Setting `export const revalidate = 86400` at the page level in `app/page.tsx` revalidates the entire home page every 24 hours, including all static sections. If the static data (skills, certifications, etc.) is large, this is wasteful. A future optimization is to move the projects fetch to a dedicated `/projects` route segment. For MVP, whole-page revalidation is acceptable.
