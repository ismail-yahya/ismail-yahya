# Conventions & Standards: Personal Developer Portfolio

> This document defines the non-negotiable standards for this project.
> All contributors — human and AI — must follow these rules precisely and consistently.

---

## 1. Project Structure

```
portfolio/
├── app/                          # Next.js App Router — all routes live here
│   ├── layout.tsx                # Root layout: ThemeProvider, fonts, Navbar, Footer
│   ├── page.tsx                  # Home page: all single-scroll sections
│   ├── blog/
│   │   ├── page.tsx              # Blog index: post listing + tag filter
│   │   └── [slug]/
│   │       └── page.tsx          # Individual post: MDX render + SEO
│   └── og/
│       └── route.tsx             # Dynamic OG image generation route
├── components/
│   ├── layout/                   # Structural components: Navbar, Footer, ThemeToggle
│   ├── sections/                 # Full-width page sections: Hero, Projects, Skills, etc.
│   ├── blog/                     # Blog-specific components: PostCard, TagFilter, PostList
│   └── ui/                       # Primitive shared components: Button, Badge, Card, SectionHeading
├── content/
│   └── posts/                    # Blog posts as .md / .mdx files — one file per post
├── data/                         # Static TypeScript data files — typed constants only
│   ├── skills.ts
│   ├── certifications.ts
│   ├── experience.ts
│   ├── faq.ts
│   └── stats.ts
├── lib/                          # Pure data-fetching and utility functions — no React
│   ├── github.ts                 # GitHub API client (build-time only)
│   ├── posts.ts                  # Blog post loader and parser
│   └── theme.ts                  # Theme token constants
├── public/
│   ├── cv.pdf                    # Downloadable CV — updated manually
│   └── images/                   # Static local assets: avatar, cert logos, post covers
│       └── posts/                # Cover images for blog posts
├── styles/
│   └── globals.css               # CSS variables (theme tokens), Tailwind base imports, resets
├── types/                        # Shared TypeScript interfaces and type definitions
│   └── index.ts                  # All exported types: Project, Post, Skill, Certification, etc.
├── next.config.ts
├── tailwind.config.ts
├── tsconfig.json
├── .env.local                    # Local environment variables — never committed
├── .env.example                  # Documented variable names with empty values — committed
└── next-sitemap.config.js        # next-sitemap configuration
```

**Directory rules:**

- `app/` contains only route files (`page.tsx`, `layout.tsx`, `route.tsx`) and no reusable component logic.
- `components/` contains all React components. Subdivided by function — never by page.
- `lib/` contains only functions that return data. No JSX, no React imports, no side effects beyond API calls.
- `data/` contains only TypeScript constant arrays/objects typed against interfaces in `types/index.ts`. No logic.
- `types/` exports all shared interfaces. No inline type definitions are permitted in `components/`, `lib/`, or `data/`.

---

## 2. Naming Conventions

| Artifact                 | Convention                      | Example                                                     |
| ------------------------ | ------------------------------- | ----------------------------------------------------------- |
| Files (React components) | PascalCase, `.tsx` extension    | `ProjectZigZagItem.tsx`                                     |
| Files (utilities / lib)  | camelCase, `.ts` extension      | `github.ts`, `posts.ts`                                     |
| Files (data constants)   | camelCase, `.ts` extension      | `skills.ts`, `certifications.ts`                            |
| Files (blog posts)       | kebab-case, `.md` or `.mdx`     | `my-first-rag-system.md`                                    |
| Folders                  | kebab-case                      | `components/blog/`, `components/ui/`                        |
| React components         | PascalCase                      | `PostCard`, `TagFilter`, `AsciiHeading`                     |
| Variables (local)        | camelCase                       | `selectedTag`, `isOpen`, `postList`                         |
| Functions                | camelCase, verb prefix          | `getPortfolioRepos`, `getAllPosts`, `checkCoverImageExists` |
| TypeScript interfaces    | PascalCase, no `I` prefix       | `Project`, `Post`, `Skill`, `FaqItem`                       |
| TypeScript type aliases  | PascalCase                      | `ChartType`, `ProficiencyLevel`                             |
| Constants (module-level) | SCREAMING_SNAKE_CASE            | `REVALIDATE_INTERVAL`, `COVER_IMAGE_PATH`                   |
| Environment variables    | SCREAMING_SNAKE_CASE            | `GITHUB_TOKEN`, `GITHUB_USERNAME`                           |
| CSS custom properties    | `--kebab-case` with `--` prefix | `--bg-primary`, `--accent`, `--text-secondary`              |
| Tailwind config keys     | camelCase                       | `fontFamily.mono`, `colors.accent`                          |

**Additional naming rules:**

- Test files are colocated with the unit under test and named `ComponentName.test.tsx` or `functionName.test.ts`.
- Blog post slugs are derived exactly from the filename (minus extension). The filename `my-rag-system.md` produces the route `/blog/my-rag-system`. Never diverge from this convention.
- Section components in `components/sections/` must be named `[SectionName]Section.tsx` (e.g., `HeroSection.tsx`, `ProjectsSection.tsx`).

---

## 3. Coding Standards

### 3.1 Next.js App Router (React)

**Server vs. Client components:**

- Every component is a Server Component by default. Do not add `'use client'` unless the component requires browser APIs (`localStorage`, `window`), React event handlers, or `useState`/`useEffect`.
- Only three components in this project require `'use client'`: `ThemeToggle`, `TagFilter`, and `AccordionItem`. Any new `'use client'` component requires an explicit justification comment at the top of the file.
- Never call `lib/github.ts` or `lib/posts.ts` from a client component. All data fetching happens in server components (`app/page.tsx`, `app/blog/page.tsx`, `app/blog/[slug]/page.tsx`) and is passed down as props.

**Component structure (enforce this order within every `.tsx` file):**

1. Imports (external libraries, then internal — see import ordering rules below)
2. Type/interface definitions local to this file (prefer `types/index.ts` unless single-use)
3. Constants local to this file
4. The component function (default export)
5. Helper sub-components if any (named exports)

**Props:**

- Every component must have an explicitly typed props interface. Never use inline `{ prop: type }` in function signatures.
- Use destructuring in function parameters: `function PostCard({ title, date, tags }: PostCardProps)`.
- Boolean props must default to `false` when optional. Never leave an optional boolean prop without a default.

**`next/image` usage:**

- Use `next/image` for every image without exception. Never use a raw `<img>` tag except inside the cover image fallback handler where `onError` is required (this is the only permitted exception).
- Always provide `alt` text. Alt text must describe the image content, not its location or filename.
- Always provide explicit `width` and `height` on `next/image` for static images. Use `fill` only for images inside a positioned container.

**`next/link` usage:**

- Use `next/link` for all internal navigation. Never use `<a href>` for internal routes.
- Use `<a href target="_blank" rel="noopener noreferrer">` for all external links. Never use `next/link` for external URLs.

**Accessibility (non-negotiable):**

- Every interactive element (`button`, `a`, custom components) must have a `focus-visible:` Tailwind class providing a visible focus ring.
- Icon-only buttons must include `aria-label`.
- Section components must use semantic HTML5 elements (`<section>`, `<article>`, `<nav>`, `<main>`, `<header>`, `<footer>`). Never use `<div>` where a semantic element is appropriate.
- All animations must be wrapped in `motion-safe:` Tailwind variants or inside `@media (prefers-reduced-motion: no-preference)` CSS blocks.

**Tailwind CSS:**

- Apply the `dark:` variant for every color utility that differs between themes. Never hard-code a color hex in JSX inline styles — always use a CSS variable or Tailwind token.
- Responsive classes use mobile-first ordering: base → `sm:` → `md:` → `lg:` → `xl:`. Never skip breakpoints or apply desktop-first overrides.
- Class lists longer than 6 utilities must use the `cn()` utility (from `clsx` + `tailwind-merge`) for readability and conflict resolution.
- Never use `@apply` in component files. `@apply` is permitted only in `styles/globals.css` for base HTML element resets.

### 3.2 TypeScript

- Set `strict: true` in `tsconfig.json`. No exceptions.
- `any` is forbidden everywhere. Use `unknown` when the type is genuinely unknown, then narrow with type guards.
- All functions must have explicit return types. TypeScript inference on return types is not permitted for exported functions.
- All interfaces for data models (`Project`, `Post`, `Skill`, etc.) must be defined in `types/index.ts` and imported where needed. Do not re-declare them locally.
- Use `type` for unions and primitives. Use `interface` for object shapes. Never mix the two for the same purpose.
- Optional fields use `?`. Fields that can be `null` at runtime must be typed `field: string | null`, not `field?: string`.
- Enums are forbidden. Use `as const` objects with a derived type alias:
  ```ts
  export const PROFICIENCY_LEVELS = ['beginner', 'intermediate', 'advanced'] as const;
  export type ProficiencyLevel = (typeof PROFICIENCY_LEVELS)[number];
  ```

### 3.3 Data Files (`/data/*.ts`)

- Each file exports a single named constant array typed against its interface: `export const skills: Skill[] = [...]`.
- No logic, no conditionals, no function calls inside data files. Pure declarative data only.
- All string fields that represent dates must use ISO 8601 format: `"YYYY-MM-DD"`.
- Fields that accept `null` (e.g., `endDate: string | null` on a current role) must be explicitly set to `null`, not omitted.

### 3.4 Library Functions (`/lib/*.ts`)

- `lib/github.ts` must never be imported in any file under `components/` or `app/blog/`. It is consumed exclusively in `app/page.tsx`.
- `lib/posts.ts` must never be imported in any client component.
- Every exported function in `lib/` must have a JSDoc comment describing its purpose, parameters, and return value.
- Build-time functions that call external APIs must wrap all calls in `try/catch` and handle failures explicitly (see Section 4).

### 3.5 General Rules (All Layers)

- No magic numbers or magic strings. Extract to a named constant.
- No dead code. Remove unused variables, imports, and components before committing.
- No `console.log` in committed code. Use `console.error` for build-time error reporting in `lib/` only.
- Single responsibility: each component, function, and data file does exactly one thing.
- No commented-out code blocks in committed files. Use git history instead.
- Import ordering (enforced by ESLint `import/order`):
  1. Node built-ins (`fs`, `path`)
  2. External packages (`react`, `next`, `@octokit/rest`)
  3. Internal aliases (`@/types`, `@/lib`, `@/components`)
  4. Relative imports (`./PostCard`, `../ui/Button`)
  5. Style imports (`./Component.module.css`) — only if applicable

---

## 4. Error Handling & Logging

### Error Handling

**Build-time data fetching (`lib/github.ts`, `lib/posts.ts`):**

- Wrap every external API call in `try/catch`.
- On catch: log the error with `console.error`, then return a safe empty value (`[]` for arrays, `null` for single entities). Never re-throw from a data fetching function — a failed fetch must not crash the build.
- Frontmatter validation failures in `lib/posts.ts` are the exception: a post missing required fields (`title`, `date`, `published`) must throw a build-time error with a descriptive message identifying the offending file. Silently skipping a malformed post is forbidden.

**Client-side image loading:**

- The cover image `<img>` element in `ProjectZigZagItem` must implement an `onError` handler that sets a local state flag to render the fallback placeholder. The `onError` handler must not call `console.error` — image 404s are expected behavior, not errors.

**Client components (`TagFilter`, `AccordionItem`, `ThemeToggle`):**

- These components contain no async operations. No try/catch is needed.
- If a future client component introduces an async operation, it must be wrapped in an Error Boundary at the section level.

### Logging

- `console.error` is the only permitted log level in committed code, and only within `lib/` functions.
- Log format for build-time errors: `[portfolio/lib/{filename}] {description}: {error.message}`.
- Never log environment variable values, API tokens, or any credential at any level.
- Never log full GitHub API response objects — log only the derived field that failed (e.g., the repo name).

---

## 5. State Management & Data Fetching

### State Ownership Rules

| State                 | Owner                          | Mechanism                                              |
| --------------------- | ------------------------------ | ------------------------------------------------------ |
| Theme (dark/light)    | `next-themes` provider         | `useTheme()` hook — never manual `localStorage` access |
| Tag filter selection  | `TagFilter` component          | `useState<string \| null>`                             |
| Accordion open/closed | `AccordionItem` component      | `useState<boolean>`                                    |
| All portfolio data    | Server components (build time) | Props passed down — no client state                    |

Promoting local state to a global store is not permitted in Phase 1. There is no global state store. If a state value needs to be shared between two components, lift it to their nearest common server ancestor and pass it as props.

### Data Fetching Rules

- All data fetching occurs at build time inside server components or `lib/` functions. Zero client-side `fetch` calls exist in this project.
- `lib/github.ts` is called only once, in `app/page.tsx`, with `{ next: { revalidate: 86400 } }` passed to the underlying fetch call inside `@octokit/rest`.
- `lib/posts.ts` reads the filesystem synchronously using Node's `fs` module. This is valid only at build time — never call filesystem APIs from a client component.
- Data returned from `lib/` functions must be serializable (plain objects and arrays only). No class instances, no functions, no `undefined` values in returned objects. Use `null` for absent optional values.

---

## 6. Testing Standards

### Coverage Requirements

This is a solo developer project with no CI test gate for Phase 1. Testing is focused on build-time data logic where failures are silent and hard to catch.

Required test coverage:

- `lib/posts.ts` — 100% coverage on all exported functions.
- `lib/github.ts` — 100% coverage on the error handling path (mock GitHub API failure).
- `data/*.ts` — schema validation tests asserting each data file conforms to its TypeScript interface at runtime.

No coverage requirement is set for React components in Phase 1.

### Testing Rules

- Use **Vitest** as the test runner. Do not use Jest.
- Test files are colocated with the file under test: `lib/posts.test.ts` lives in `lib/`.
- Test only exported functions. Do not test private implementation details.
- Do not test Next.js framework behavior (routing, ISR revalidation, `next/image` optimization). Test only application logic.
- Do not mock TypeScript types — mock at the function boundary with typed mock objects.

### Test Structure

Use the Arrange / Act / Assert pattern within every test case:

```ts
it('returns empty array when GitHub API throws', async () => {
  // Arrange
  vi.mocked(octokit.repos.listForUser).mockRejectedValueOnce(new Error('rate limited'));

  // Act
  const result = await getPortfolioRepos();

  // Assert
  expect(result).toEqual([]);
});
```

`describe` blocks group by function name. `it` descriptions complete the sentence "it [description]" and describe behavior, not implementation.

---

## 7. Git Workflow

### Branch Naming

```
<type>/<short-description>
```

| Type       | Use for                                              |
| ---------- | ---------------------------------------------------- |
| `feat`     | New section, component, or feature                   |
| `fix`      | Bug fix or broken layout correction                  |
| `content`  | Adding/editing blog posts or data files              |
| `style`    | Visual/CSS changes with no logic change              |
| `refactor` | Code restructure with no behavior change             |
| `chore`    | Dependency updates, config changes, tooling          |
| `docs`     | Changes to `CONVENTIONS.md`, `README`, or other docs |

Examples: `feat/projects-section`, `content/add-rag-post`, `fix/dark-mode-flash`, `chore/update-octokit`

### Commit Message Format

Follow **Conventional Commits**:

```
<type>(<scope>): <short description in imperative mood>
```

- `type`: one of `feat | fix | content | style | refactor | test | chore | docs`
- `scope`: the affected area — a component name, lib file, or section name (lowercase, no path separators)
- Short description: imperative mood, lowercase, no period, max 72 characters

**Examples:**

```
feat(hero): add ascii heading component with press-start-2p font
fix(github): return empty array on api rate limit error
content(blog): add post on rag system architecture
style(projects): fix zig-zag layout collapse on mobile
chore(deps): upgrade next to 14.2.5
refactor(posts): extract frontmatter validation to separate function
```

Do not use generic scopes like `misc`, `various`, or `update`.

### Pull Request Rules

- PRs targeting `main` must pass: TypeScript compile check (`tsc --noEmit`), ESLint (`eslint .`), and Vercel preview build.
- PR titles follow the same Conventional Commits format as commit messages.
- Each PR addresses one concern. Mixed-purpose PRs (e.g., new feature + dependency update) are not permitted.
- Squash merge into `main`. Merge commits are not permitted.
- Self-review is required before merge: verify the Vercel preview URL renders correctly in both dark and light mode on mobile and desktop before merging.

---

## 8. Environment & Configuration

- All environment variables are documented in `.env.example` with empty values and a one-line comment explaining each. `.env.example` is committed to the repository.
- `.env.local` is never committed. It is listed in `.gitignore`.
- Never hardcode values that belong in environment variables: GitHub usernames, site URLs, and tokens must always come from `process.env`.
- Server-only variables (`GITHUB_TOKEN`, `GITHUB_USERNAME`) must never be prefixed with `NEXT_PUBLIC_`. Assigning a secret to a `NEXT_PUBLIC_` variable is a critical security violation.
- `NEXT_PUBLIC_SITE_URL` must include the protocol and no trailing slash: `https://yourdomain.com`.
- Accessing `process.env` is only permitted in `lib/` files and `next.config.ts`. Page components and React components must never access `process.env` directly — receive values via props or constants exported from `lib/`.

---

## 9. Code Formatting & Linting

| Tool                    | Purpose                                                | Enforcement                                  |
| ----------------------- | ------------------------------------------------------ | -------------------------------------------- |
| **ESLint**              | TypeScript + React + import rules                      | Pre-commit hook (Husky) + Vercel build check |
| **Prettier**            | Code formatting (indentation, quotes, trailing commas) | Pre-commit hook (Husky + lint-staged)        |
| **TypeScript Compiler** | Type checking (`tsc --noEmit`)                         | Pre-commit hook + Vercel build check         |

**Prettier configuration (`.prettierrc`):**

- `printWidth`: 100
- `tabWidth`: 2
- `useTabs`: false
- `semi`: true
- `singleQuote`: true
- `trailingComma`: 'all'
- `bracketSpacing`: true
- `arrowParens`: 'always'

**ESLint ruleset (`eslint.config.mjs`):**

- Extends: `next/core-web-vitals`, `@typescript-eslint/recommended`
- `@typescript-eslint/no-explicit-any`: `error`
- `@typescript-eslint/explicit-function-return-type`: `error` (for exported functions)
- `import/order`: `error` with groups defined per Section 3.5
- `no-console`: `error` with `{ allow: ['error'] }` exception
- `react/self-closing-comp`: `error`
- `@next/next/no-img-element`: `error` (enforces `next/image` usage)

**Husky + lint-staged (`package.json`):**

```
lint-staged:
  "*.{ts,tsx}": ["eslint --fix", "prettier --write"]
  "*.{json,md,css}": ["prettier --write"]
```

All formatting and lint errors must be resolved before a commit is accepted. Bypassing the pre-commit hook with `--no-verify` is not permitted.
