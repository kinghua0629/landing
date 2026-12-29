# Project Memory: landing (AstroPaper)

## Project Overview

Personal blog/profile site for Ziwen Hua (Oscar Hua). Based on AstroPaper template.

- **Website**: https://oscarhua0629.com/
- **Author**: Ziwen Hua
- **GitHub**: https://github.com/kinghua0629/

## Tech Stack

- **Framework**: Astro 7.0.6 + React 19 + MDX
- **Styling**: Tailwind CSS 4.3 (via Vite plugin)
- **Package Manager**: pnpm
- **Search**: Pagefind (static search)
- **Comments**: Giscus
- **Deployment**: Docker (Nginx) or static deployment
- **Language**: TypeScript

## Build Commands

```bash
# Development
pnpm dev

# Production build (includes type checking)
pnpm build
# Equivalent to: astro check && astro build && pagefind --site dist && node copy-pagefind.mjs

# Type checking only
astro check
```

## Architecture

### Directory Structure

```
src/
├── pages/           # Route pages (index, about, CV, posts, tags, archives)
├── layouts/         # Layout components (Layout, PostLayout)
├── components/      # UI components (Header, Footer, Card, Comments, etc.)
├── content/posts/   # Blog content (Markdown/MDX)
│   ├── _Announcements/
│   ├── _Application/
│   ├── _CS50/
│   └── _GRE/
├── utils/           # Utility functions
├── assets/          # Static resources (icons, images)
├── styles/          # Global CSS + Tailwind
└── custom/          # Own additions (comments, KaTeX styles)
```

### Key Files

- `astro.config.ts` - Astro configuration (plugins, Markdown, fonts, Shiki)
- `astro-paper.config.ts` - Site settings, social links, share links
- `src/custom/Comments.tsx` - Giscus config
- `src/content.config.ts` - Blog post schema (frontmatter fields)

## Discovered Durable Knowledge

### Content Collections

Blog posts use Markdown/MDX with frontmatter schema:
- `author` (string, defaults to site.author)
- `pubDatetime` (date, required)
- `modDatetime` (date, optional)
- `title` (string, required)
- `featured` (boolean, optional)
- `draft` (boolean, optional)
- `tags` (string array, defaults to ["others"])
- `ogImage` (image or string, optional)
- `description` (string, required)

Directories prefixed with `_` (e.g., `_Announcements/`) are excluded from glob loader - posts must be manually referenced.

### Deployment

Docker multi-stage build:
1. **Build stage**: Node LTS + pnpm → `pnpm run build`
2. **Runtime stage**: Nginx Alpine → serves static files from `/usr/share/nginx/html`

## Patterns

- Posts organized by category folders under `src/content/posts/`
- Featured posts displayed separately on homepage
- Pagination for post lists (configurable via `posts.perPage`)
- Dynamic OG image generation per post
- Theme switching (light/dark) with system preference detection

## Gotchas

- Build command includes `astro check` - TypeScript errors will fail the build
- Pagefind runs after build and copies to `public/` - ensure `dist/pagefind` exists
- Content prefixed with `_` in blog directories won't be auto-loaded by glob loader
