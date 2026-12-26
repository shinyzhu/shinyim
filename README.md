# shinyim

Personal site with collections and blog, built with [Hono](https://hono.dev) + [Bun](https://bun.sh), deployed on [Cloudflare Workers](https://workers.cloudflare.com).

## Features

- **Collections** — Curated links organized by category with filtering
- **Blog** — Markdown-driven blog: write `.md` files, auto-rendered as HTML
- **Dark Theme** — Animated mesh gradient background with glassmorphism cards
- **API** — JSON endpoints for both collections and blog posts

## Development

```bash
bun install
bun run dev          # Compiles .md → TS data, starts dev server
```

Open [http://localhost:8787](http://localhost:8787)

## Deploy

```bash
bun run deploy       # Auto-compiles blog, deploys to CF Workers
```

## Project Structure

```
src/
├── index.ts           # Hono app entry & routes
├── layout.ts          # HTML layout template (shared CSS)
├── api.ts             # JSON API routes
├── data/
│   ├── collections.ts # Collection data
│   └── generated-posts.ts  # ← AUTO-GENERATED from src/data/blog/posts/*.md
└── data/
    └── blog/
        └── posts/     # ← Write your blog posts here as Markdown!
            ├── hono-edge-framework-2025.md
            ├── cloudflare-workers-best-practices.md
            ├── modern-css-dark-theme-guide.md
            └── bun-vs-nodejs-benchmark.md
└── blog/
    ├── index.ts       # Blog route handlers (/blog, /blog/:slug)
    ├── render.ts      # Markdown-to-HTML renderer
    ├── types.ts       # BlogPost interface definitions
    └── post-utils.ts  # Frontmatter parsing, reading time, date formatting
scripts/
└── compile-blog.mjs   # Blog compiler: reads .md → writes generated-posts.ts
```

## Routes

| Route | Description |
|---|---|
| `GET /` | Home page with collections & latest blog posts |
| `GET /blog` | Blog listing with tag filtering |
| `GET /blog/:slug` | Individual blog post |
| `GET /api/collections` | List all collections (`?category=Tools`) |
| `GET /api/posts` | List blog posts metadata (`?tag=Edge`) |
| `GET /api/posts/:slug` | Get full blog post content |
| `GET /api/health` | Health check |

## Adding a New Blog Post

1. Create a file in `src/data/blog/posts/` using a slug for the filename:
   ```bash
   touch src/data/blog/posts/my-new-post.md
   ```

2. Add frontmatter + Markdown content:
   ```markdown
   ---
   title: My New Post Title
   date: 2026-03-01
   tags:
     - Category1
     - Category2
   cover: gradient-edge    # optional: gradient-edge | gradient-cloud | gradient-design | gradient-bun
   readingTime: 5          # estimated reading minutes
   summary: A brief one-line summary of this post.
   ---

   ## Section One

   Write your content in **Markdown**. Code blocks, lists, blockquotes —
   everything works. The compiler renders it to HTML automatically.

   ```ts
   console.log("Hello!");
   ```

3. Run the compiler:
   ```bash
   bun run compile-blog
   ```

   Or just run `dev` or `deploy` — the compiler runs automatically.

### Supported Frontmatter Fields

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `title` | string | Yes | Post title displayed in listings |
| `date` | YYYY-MM-DD | Yes | Publication date |
| `tags` | YAML list \| inline array | Yes | Tags for filtering; e.g. `[Web, Dev]` or multi-line `- Tag` |
| `summary` | string | Yes | Short description shown in cards |
| `cover` | string | No | Gradient color bar; values: `gradient-edge`, `gradient-cloud`, `gradient-design`, `gradient-bun` |
| `readingTime` | number | No | Estimated read time in minutes |

### Supported Markdown

Headers (`#` through `######`), bold, italic, inline code, code blocks, unordered/ordered lists, blockquotes, horizontal rules, links, and images. Tables are not supported (rendered as plain paragraphs).
