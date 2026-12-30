# AGENTS.md

This file gives coding agents repository-specific guidance. Keep changes focused and preserve unrelated work in the working tree.

## Project Overview

This is Ziwen Hua's personal site and blog, based on AstroPaper v7.2.1. It is an Astro 7 static site using TypeScript, React 19 for the Giscus comments island, Tailwind CSS 4, Markdown/MDX, Pagefind search, and generated Open Graph images.

- Package manager: pnpm 11 (`packageManager` is pinned in `package.json`)
- TypeScript: strict Astro configuration with the `@/*` alias mapped to `src/*`
- Output: static files in `dist/`
- Deployment: Cloudflare Pages or a multi-stage Docker image served by Nginx

## Commands

Run commands from the repository root.

```bash
pnpm install      # Install dependencies
pnpm dev          # Start the Astro dev server at localhost:4321
pnpm build        # astro check → astro build → Pagefind index → copy index to public/
pnpm preview      # Preview the production build
pnpm sync         # Generate Astro/content collection types
pnpm format       # Format the entire repository with Prettier
pnpm format:check # Check formatting without changing files
pnpm lint         # Run ESLint, including TypeScript and Astro rules
```

`pnpm build` performs type-checking first, so TypeScript or Astro diagnostics fail the build. To inspect build output independently of type errors, use `pnpm astro build && pnpm pagefind --site dist && node copy-pagefind.mjs`. Do not run `astro check` and `astro build` at the same time: they write the same content cache and the build can fail.

The production Docker image builds with pnpm and serves `dist/` from Nginx on port 80. `docker-compose.yml` is intended for development and exposes the Astro server on port 4321.

## Architecture

### Routes (`src/pages/`)

| Route | Source | Purpose |
| --- | --- | --- |
| `/` | `index.astro` | Profile hero, education, featured posts, and recent posts |
| `/about/` | `about.astro` + `src/content/pages/about.md` | Bilingual about page with Markdown, code, and math |
| `/CV/` | `CV.astro` + `src/content/pages/cv.md` | CV drawn from the PDF in the `myCV` repository, with download and open buttons |
| `/posts/` | `posts/[...page].astro` | Paginated post listing |
| `/posts/[slug]/` | `posts/[...slug]/index.astro` | Static blog post pages |
| `/posts/[slug]/index.png` | `posts/[...slug]/index.png.ts` | Per-post dynamic OG images |
| `/tags/` | `tags/index.astro` | Tag index |
| `/tags/[tag]/` | `tags/[tag]/[...page].astro` | Paginated posts for a tag |
| `/search/` | `search.astro` | Pagefind search UI |
| `/archives/` | `archives/index.astro` | Complete post archive, controlled by `features.showArchives` |
| `/404` | `404.astro` | Custom not-found page |
| `/rss.xml` | `rss.xml.ts` | RSS feed |
| `/robots.txt` | `robots.txt.ts` | Robots metadata |
| `/og.png` | `og.png.ts` | Generated site-wide OG image |

### Important Files

- `astro-paper.config.ts`: all site settings, such as URL, author, pagination, features, language, timezone, social links and share links. `src/config.ts` only fills in defaults, so do not edit it for settings.
- `src/custom/`: this site's own additions, which AstroPaper never changes. `Comments.tsx` holds the Giscus configuration, `PostEnd.astro` renders it, `Head.astro` loads the KaTeX styles and the Chinese font, and `CvViewer.tsx` with `CvPages.tsx` shows the CV with `react-pdf`. Keep `pdfjs-dist` on the exact version `react-pdf` depends on, or the CV fails to load.
- `src/content.config.ts`: the `posts` and `pages` content collections and their frontmatter schemas.
- `src/i18n/`: the theme's interface text.
- `astro.config.ts`: sitemap, React, MDX, Markdown math/callout/table processing, Shiki transformers, Tailwind Vite integration, responsive images, environment schema, and font configuration.
- `src/utils/`: post filtering/sorting, tags and paths, slugs, OG generation, and Shiki helpers.
- `src/styles/theme.css`: light/dark color tokens. `src/styles/global.css`: Tailwind 4 setup and shared layout utilities.
- `src/custom/miSans.ts`: finds the files of MiSans, from Xiaomi's web font service, that hold a set of characters.
- `src/custom/chineseFont.ts`: gives pages MiSans for Chinese text, limited to the characters found in `src/` when the build starts. Noto Sans SC covers the few characters Xiaomi leaves out, such as `？`. Restart `pnpm dev` after adding new characters.
- `src/utils/loadChineseFont.ts`: fetches the same fonts at build time so Chinese titles show in OG images. The theme font has no Chinese characters.
- `src/styles/typography.css`: prose and Markdown-content styling.

### Layout and Component Structure

`src/layouts/Layout.astro` is the base HTML shell. It owns metadata, canonical/OG/Twitter tags, JSON-LD, fonts, view transitions, Google site verification, and the early theme script.

- `src/layouts/PostLayout.astro`: SEO and structured data for posts.
- `src/pages/posts/[...slug]/index.astro` and its `_components/`: post content, side table of contents, tags, edit/share controls, previous/next navigation, image lightbox, heading anchors, and code-copy behavior.
- `src/components/Main.astro`: standard content wrapper with a page title.
- `src/custom/Comments.tsx`: the React client island; all other UI components are Astro components.

Theme files changed for this site, which need care in the next upgrade: `Header.astro` (CV link and three-mode theme button), `Layout.astro` and `scripts/theme.ts` (theme modes), `Footer.astro` (name and status link), `pages/index.astro` (introduction and education), `pages/CV.astro`, `posts/[...slug]/index.png.ts` (Chinese font), `theme.css` (light accent), and `astro.config.ts` (React, math, code themes, and Chinese font).

## Blog Content

Posts live under `src/content/posts/` and may be grouped in subdirectories. The collection glob is `**/[^_]*.{md,mdx}`: it accepts Markdown and MDX files whose **filename** does not begin with `_`; underscores in parent directory names do not exclude their contents.

Supported frontmatter:

```yaml
author: string # defaults to site.author
pubDatetime: date # required
modDatetime: date | null # optional
title: string # required
featured: boolean # optional
draft: boolean # optional
tags: string[] # defaults to ["others"]
ogImage: local image | URL # optional
description: string # required
canonicalURL: string # optional
hideEditPost: boolean # optional
hideToc: boolean # optional
timezone: string # optional
```

Post behavior to preserve:

- `getSortedPosts` removes drafts, respects scheduled publication outside development, and sorts by `modDatetime` falling back to `pubDatetime`.
- Development shows future scheduled posts; production publishes by calendar day in the post or site timezone, not by time of day.
- Static post paths exclude drafts. Generated per-post OG routes also exclude drafts and posts with an explicit `ogImage`.
- Post URLs should be built through `getPostUrl`; tags should be normalized through the slug utilities.

## Styling and Client Behavior

- Tailwind 4 is configured in CSS via `@import "tailwindcss"` and `@theme inline`; there is no `tailwind.config` file.
- Light/dark mode uses `data-theme` on `<html>`, system preference, and `localStorage`. The header button steps through system, light and dark. Only an explicit light or dark choice is stored. `data-theme-mode` on `<html>` holds the mode and picks the button icon. The inline head script prevents a flash before `src/scripts/theme.ts` loads.
- Theme colors are CSS custom properties: light uses blue as the accent and dark uses orange.
- Astro's `ClientRouter` is enabled. Client scripts that must rerun after navigation should use Astro lifecycle events or the appropriate `data-astro-rerun` behavior.
- Searchable post content is marked with `data-pagefind-body`; navigation-only areas use `data-pagefind-ignore`.

## Markdown and Code Blocks

The layout adds a table of contents to posts, so do not write a "Table of contents" heading. Markdown supports callouts, remark math, and KaTeX rendering. Keep `katex` on the version `rehype-katex` uses (0.16), so the styles match the HTML. Shiki uses paired GitHub light/dark themes plus filename, highlight, word-highlight, and diff transformers.

## Environment and Generated Files

- `PUBLIC_GOOGLE_SITE_VERIFICATION` is an optional public client environment variable declared in `astro.config.ts`; when set, `Layout.astro` emits the verification meta tag.
- `dist/`, `.astro/`, and `public/pagefind/` are generated. ESLint ignores them (or the relevant generated subset), and TypeScript excludes build/search output.
- The build copies the generated Pagefind index into `public/pagefind/`; avoid hand-editing that directory.

## Validation

For normal source changes, run the narrowest relevant checks first, then use:

```bash
pnpm format:check
pnpm lint
pnpm build
```

The full build is the final authority because it combines Astro diagnostics, static generation, OG image routes, and Pagefind indexing.
