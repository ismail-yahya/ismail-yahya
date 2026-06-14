# Product Requirements Document: Personal Developer Portfolio

## 1. Overview

This product is a personal portfolio website for a full-stack and AI-focused software developer, designed to serve as a professional online presence, career asset, and content publishing platform. The site combines automated GitHub integration, a self-managed blog, and a distinctive visual identity — built on Next.js and deployed to Vercel.

---

## 2. Problem Statement

Software developers actively competing for remote and global roles need a public-facing presence that does three things simultaneously: presents their work credibly, stays current without manual maintenance overhead, and stands out visually among dozens of generic template-based portfolios. No existing off-the-shelf solution satisfies all three without compromise.

---

## 3. Value Proposition

1. **Zero-maintenance project showcase** — Projects are fetched live from GitHub using a standardized convention, meaning the portfolio updates itself as the developer's work evolves.
2. **Distinctive, branded visual identity** — A carefully composed design system — ASCII hero typography, terminal window, zig-zag project layouts, monospace metadata, and a consistent `#F97316` orange across both dark and light modes — creates an identity that reads as intentional and personal, not templated.

---

## 4. Target Users

**Primary:** The portfolio owner — a full-stack / AI-focused developer based in Turkey, targeting remote and global roles, with active freelance and open-source work to showcase.

**Secondary:**

- Recruiters and hiring managers evaluating candidates for remote engineering roles.
- Potential freelance clients or collaborators assessing technical range and credibility.

---

## 5. User Personas

**Persona 1: The Developer (Owner)**

- **Context:** Actively job-seeking, maintaining multiple projects, writing technical content, and iterating on personal branding.
- **Key Goals:** Keep the portfolio current with minimal effort; publish blog posts without a CMS; present a professional identity to global employers.
- **Pain Points:** Manual portfolio updates are time-consuming; generic templates don't reflect individual identity; disconnected tools (CV, GitHub, blog) create inconsistent presence.

**Persona 2: The Recruiter**

- **Context:** Reviews dozens of developer profiles per week, often on desktop, with 30–60 seconds per candidate before deciding to dig deeper.
- **Key Goals:** Quickly assess skills, project quality, and professional credibility.
- **Pain Points:** Portfolios that bury key information; outdated project lists; no clear contact path.

**Persona 3: The Technical Collaborator / Client**

- **Context:** A developer or technical lead evaluating someone for a contract or open-source contribution.
- **Key Goals:** Understand the developer's technical depth, toolchain, and communication style (via blog).
- **Pain Points:** Portfolios that show projects without context, tech stack, or outcomes.

---

## 6. User Stories

**Developer (Owner)**

- As the developer, I want to add a `portfolio` topic to a GitHub repo so that the project appears on my site automatically without editing any code.
- As the developer, I want to write a blog post in Markdown and push it to GitHub so that it publishes to my site immediately without a CMS.
- As the developer, I want to set `published: false` in a post's frontmatter so that I can draft articles without them going live.
- As the developer, I want to toggle between dark and light mode so that the site works well in any viewing environment.

**Recruiter**

- As a recruiter, I want to see the developer's name, role, top skills, and a contact path within the first viewport so that I can qualify them in under 30 seconds.
- As a recruiter, I want to download a CV/résumé directly from the site so that I can share it internally without extra steps.

**Technical Collaborator / Client**

- As a collaborator, I want to browse projects with tech stack context and live/repo links so that I can assess technical fit quickly.
- As a collaborator, I want to read blog posts filtered by tag so that I can find content relevant to my technical area.

---

## 7. Functional Requirements

### Navigation

- **FR-1: Floating Pill Navigation** — The site must display a fixed, pill-shaped floating navigation bar that remains visible during scroll, containing links to all primary sections and a dark/light mode toggle.

### Hero Section

- **FR-2: ASCII Hero Typography** — The hero section must display the developer's name or headline using large ASCII/pixelated display typography as the primary visual statement.
- **FR-3: Terminal Window Mockup** — The hero section must include a terminal/CLI window mockup displaying a representative code snippet or command, styled with OS-style window chrome (traffic light dots).
- **FR-4: Primary CTA** — The hero must include a primary call-to-action button (e.g., "View My Work") and a secondary ghost/text button (e.g., "Download CV").

### Projects Section

- **FR-5: GitHub-Driven Project Fetch** — The system must fetch all public repositories tagged with the `portfolio` topic from the developer's GitHub account at build time, with ISR revalidation every 24 hours.
- **FR-6: Cover Image Convention** — For each fetched repo, the system must attempt to load a cover image from `.github/assets/cover.png` via the raw GitHub CDN. If the file is absent, a fallback placeholder must be displayed.
- **FR-7: Zig-Zag Project Layout** — Projects must be displayed in an alternating zig-zag layout: each entry shows a large ordinal number, project mockup/cover image, category tags, title, description, and links (live URL + GitHub repo).
- **FR-8: Project Metadata** — Each project card must display: name, description, primary language, GitHub topics as tags, star count, and links to the live site and repository.

### Skills Section

- **FR-9: Skills Display** — The system must display a curated list of programming languages and tools, sourced from a static data file, with proficiency indicators. Metadata (e.g., years of use) must render in monospace font.

### Certifications Section

- **FR-10: Certifications Display** — The system must display certification entries including title, issuing organization, date, and a link or image. Data sourced from a static file.

### Experience Section

- **FR-11: Work Experience Timeline** — The system must display a chronological timeline of work experience entries including role, organization, duration, and key contributions.

### Blog Section

- **FR-12: Post Listing** — The blog index must list all published posts sorted by date descending, each showing title, excerpt, date, tags, and estimated reading time.
- **FR-13: Tag Filtering** — The blog index must support filtering posts by tag without a page reload.
- **FR-14: Individual Post Pages** — Each post must render at a unique URL slug derived from its filename, with full Markdown/MDX content, frontmatter-driven metadata, and syntax-highlighted code blocks.
- **FR-15: Draft Support** — Posts with `published: false` in frontmatter must be excluded from all production builds and listings.
- **FR-16: SEO Per Post** — Each post page must generate unique `<title>`, meta description, Open Graph tags, and JSON-LD `Article` structured data from frontmatter.

### Stats Section

- **FR-17: Wireframe Stats Display** — The site must include a stats/metrics section displaying key professional data points using minimalist wireframe-style chart components (e.g., line, bar, or grid).

### Contact Section

- **FR-18: Contact Information** — The contact section must display the developer's email, relevant social/professional links, and a downloadable CV button.

### FAQ Section

- **FR-19: Accordion FAQ** — The site must include an accordion-style FAQ section where each question expands to reveal its answer inline, with no page navigation required.

### Theme System

- **FR-20: Dark/Light Mode Toggle** — The site must support a user-toggled dark/light mode. Dark mode: near-black background (`#111110`) + orange accents. Light mode: warm off-white background (`#F7F4F0`) + same orange accents. The preference must persist across sessions via `localStorage`.

---

## 8. Non-Functional Requirements

- **NFR-1: Performance** — Lighthouse Performance score ≥ 95. LCP < 2.0s, CLS < 0.1, TBT < 200ms on desktop.
- **NFR-2: Responsiveness** — All sections must render correctly and maintain design integrity on viewports from 375px (mobile) to 1920px (desktop).
- **NFR-3: Accessibility** — All interactive elements must have visible keyboard focus states. Color contrast ratios must meet WCAG AA in both dark and light modes. `prefers-reduced-motion` must suppress non-essential animations.
- **NFR-4: SEO** — Every page must have unique meta title, description, and Open Graph tags. A `sitemap.xml` and `robots.txt` must be auto-generated on each build.
- **NFR-5: Reliability** — GitHub API unavailability at build time must not break the build. Cached or fallback data must be used if the API is unreachable.
- **NFR-6: Security** — The GitHub personal access token must never be exposed to the client. All API calls must occur at build time server-side only.

---

## 9. Technical Considerations

- The site is statically generated with incremental revalidation — there is no persistent server or database. All dynamic content (GitHub projects, blog posts) must be resolvable at build time or via ISR.
- The GitHub API has rate limits. Build-time fetching with a `GITHUB_TOKEN` environment variable is required to avoid hitting unauthenticated limits.
- Blog content lives inside the portfolio repository itself (`/content/posts/`). No external CMS dependency exists, which simplifies deployment but means the developer must push to GitHub to publish.
- Cover images are served from GitHub's raw CDN, not self-hosted. A network failure fetching these images must degrade gracefully (fallback placeholder), not break rendering.
- The `#F97316` orange accent must remain visually consistent across both themes — it is the single brand constant and must not be adjusted per mode.
- Font loading must use `next/font` to self-host typefaces and eliminate layout shift from external font requests.

---

## 10. Success Metrics (KPIs)

- A recruiter can identify the developer's name, role, top 3 skills, and a contact path within the first viewport on desktop and mobile.
- A developer can add a new project to the portfolio by tagging a GitHub repo and pushing a cover image — with zero changes to the site's codebase.
- A new blog post pushed to `main` is live on the production URL within 5 minutes.
- The site achieves a Lighthouse Performance score ≥ 95 and Accessibility score ≥ 95 on both desktop and mobile audits.
- All pages pass WCAG AA color contrast requirements in both dark and light modes.

---

## 11. Risks, Assumptions & Dependencies

**Risks:**

- GitHub API changes or rate limit policy updates could break the project fetch pipeline.
- A large number of pinned repos without cover images will result in a row of fallback placeholders, weakening the visual impact of the Projects section.
- ASCII/pixelated hero typography may not render consistently across all browsers without a carefully chosen web-safe font or SVG fallback.

**Assumptions:**

- The developer will maintain the `.github/assets/cover.png` convention consistently across featured repos.
- Blog post volume in Phase 1 will be low enough (< 50 posts) that no pagination is required at launch.
- The site will be deployed under a custom domain configured in Vercel.

**Dependencies:**

- GitHub REST API (public repo access via personal access token).
- Vercel platform for hosting, preview deployments, and ISR.
- `next-themes` for theme persistence behavior.
- Raw GitHub CDN (`raw.githubusercontent.com`) for serving cover images.

---

## 12. MVP Scope Boundary

### In Scope

- Floating pill navigation with section links and theme toggle
- Hero section: ASCII typography, terminal window mockup, primary + secondary CTAs
- Projects section: GitHub-integrated, zig-zag layout, cover image convention
- Skills section: static data, monospace metadata
- Certifications section: static data
- Work Experience timeline: static data
- Blog section: Markdown-on-GitHub, tag filtering, individual post pages, draft support, SEO per post
- Stats/wireframe charts section
- Accordion FAQ section
- Contact section with downloadable CV
- Full dark/light mode system with `#F97316` orange as brand constant
- SEO: per-page meta, Open Graph, JSON-LD, sitemap, robots.txt
- Responsive design: 375px–1920px

### Out of Scope

- CMS or admin panel of any kind
- Comments, reactions, or any social features on blog posts
- User authentication or accounts
- Contact form with backend email delivery (static contact info only in Phase 1)
- Multi-language or RTL support
- Analytics dashboard or visitor tracking UI
- Pagination for blog posts (deferred until post count exceeds 50)
- Search functionality across projects or blog posts

---

## 13. High-Level Roadmap

- **Phase 1 (MVP):** Full portfolio site with GitHub-integrated projects, static skills/certifications/experience data, blog with Markdown-on-GitHub workflow, stats section, FAQ, contact, dark/light theme system, SEO, and Vercel deployment.
- **Phase 2:** Contact form with email delivery integration; blog post search; reading progress indicator on post pages; Open Graph image auto-generation per post.
- **Phase 3:** Pagination for blog; tag/category pages with dedicated URLs; RSS feed for blog; optional comments via a privacy-respecting third-party service (e.g., Giscus); analytics integration (e.g., Plausible or Umami).
