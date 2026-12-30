# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
pnpm dev          # Start Astro dev server (localhost)
pnpm build        # Full production build: astro check → astro build → pagefind index → copy to public/
pnpm preview      # Preview production build locally
pnpm sync         # Generate Astro content collection types
pnpm format       # Prettier (entire project)
pnpm format:check # Check formatting without writing
pnpm lint         # ESLint (flat config, typescript-eslint + eslint-plugin-astro)
```

**Note**: `pnpm build` includes TypeScript type-checking via `astro check` — TS errors will fail the build. To build skipping type-check, run `astro build && pagefind --site dist && node copy-pagefind.mjs`. Never run `astro check` and `astro build` at the same time: they share a content cache and the build can fail.

## Architecture

**Astro 7 blog** (based on AstroPaper v7.2.1) for Ziwen Hua. Static site deployed via Docker (Nginx) or Cloudflare Pages.

### File-based Routing (`src/pages/`)

| Path | File |
|---|---|
| `/` | `index.astro` — hero + featured/recent posts |
| `/about/` | `about.astro` + `src/content/pages/about.md` — bilingual English/Chinese, LaTeX, code blocks |
| `/CV/` | `CV.astro` + `src/content/pages/cv.md` — CV drawn from the `myCV` PDF with `react-pdf` |
| `/posts/` | `posts/[...page].astro` — paginated post list |
| `/posts/[slug]/` | `posts/[...slug]/index.astro` — individual post |
| `/tags/` | `tags/index.astro` — all tags |
| `/tags/[tag]/` | `tags/[tag]/[...page].astro` — posts by tag |
| `/search/` | `search.astro` — Pagefind static search |
| `/archives/` | `archives/index.astro` — all posts |
| `/rss.xml` / `/robots.txt` / `/og.png` | Generated endpoints |

### Key Source Files

- **`astro-paper.config.ts`** — All site settings (URL, author, pagination, features, timezone, social and share links). `src/config.ts` only fills in defaults
- **`src/custom/`** — This site's own additions, never changed by AstroPaper: Giscus comments (`Comments.tsx`, `PostEnd.astro`) and KaTeX styles (`Head.astro`)
- **`src/content.config.ts`** — Zod schemas for the `posts` and `pages` collections
- **`src/custom/miSans.ts`** — Finds the files of MiSans, from Xiaomi's web font service, that hold a set of characters
- **`src/custom/chineseFont.ts`** — Gives pages MiSans for Chinese text, limited to the characters found in `src/` when the build starts. Noto Sans SC covers the few characters Xiaomi leaves out, such as `？`
- **`src/utils/loadChineseFont.ts`** — Loads the same fonts at build time so Chinese titles show in OG images
- **`astro.config.ts`** — Integrations (sitemap, react, mdx), Markdown plugins (remark-math, rehype-katex, callouts), Shiki highlighting, Tailwind v4 via Vite plugin, fonts

`AGENTS.md` lists the theme files changed for this site, which need care in the next AstroPaper upgrade.

### Content Organization

Blog posts live in category subdirectories under `src/content/posts/`:
- `_Announcements/`, `_Application/`, `_CS50/`, `_GRE/`, `_Projects/`
- Directories starting with `_` are excluded from the content collection glob (`**/[^_]*.{md,mdx}`), but individual `.md` files within them still match — only files starting with `_` are excluded, not directories.
- Post frontmatter: `author`, `pubDatetime`, `modDatetime?`, `title`, `featured?`, `draft?`, `tags`, `ogImage?`, `description`, `timezone?`, `hideToc?`
- The layout adds the table of contents, so posts need no "Table of contents" heading

### Theme System

Light/dark mode via `data-theme` attribute on `<html>`, set by system preference unless the visitor picks light or dark (stored in localStorage). The header button steps through system → light → dark, with the mode in `data-theme-mode`. Inline script in `<head>` prevents FOUC. CSS custom properties define accent colors (blue for light, orange for dark). Tailwind v4 configuration is CSS-first (`@theme inline` in `src/styles/theme.css`, no `tailwind.config`).

### Known Issues

- **`pdfjs-dist` must match `react-pdf`**: update both together, or the CV page fails to load.
- **`katex` stays on 0.16**: `rehype-katex` renders with 0.16, and the styles must match that HTML.

### Layout Hierarchy

`Layout.astro` (base HTML: head, meta, OG, fonts, theme script) → `PostLayout.astro` (post SEO) → `posts/[...slug]/index.astro` (post page). Other pages use `Layout.astro` with `components/Main.astro` and `Breadcrumb.astro`.
