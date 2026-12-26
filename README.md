# shinyim

Personal site with collections and blog, built with [Hono](https://hono.dev) + [Bun](https://bun.sh), deployed on [Cloudflare Workers](https://workers.cloudflare.com).

## Features

- **Collections** — Curated links organized by category with filtering
- **Blog** — Full blog system with post listing, individual posts, tag filtering, and reading time estimates
- **Dark Theme** — Animated mesh gradient background with glassmorphism cards
- **API** — JSON endpoints for both collections and blog posts

## Development

```bash
bun install
bun run dev
```

Open [http://localhost:8787](http://localhost:8787)

## Deploy

```bash
bun run deploy
```

## Project Structure

```
src/
├── index.ts           # Hono app entry & routes
├── layout.ts          # HTML layout template (shared CSS)
├── api.ts             # JSON API routes (/api/collections, /api/posts)
├── data/
│   ├── collections.ts # Collection data
│   └── posts.ts       # Blog post data
└── blog/
    ├── index.ts       # Blog routes (/blog, /blog/:slug)
    ├── render.ts      # Markdown-to-HTML renderer
    ├── types.ts       # BlogPost interface definitions
    └── post-utils.ts  # Frontmatter parsing, reading time, date formatting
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

Add an entry to `src/data/posts.ts` following this structure:

```ts
{
  slug: "my-new-post",
  title: "My Amazing Title",
  summary: "A brief one-line summary of the post.",
  date: "2026-03-01",
  tags: ["Tag1", "Tag2"],
  cover: "gradient-edge", // gradient-edge | gradient-cloud | gradient-design | gradient-bun
  readingTime: 5,
  content: `<h2>Section</h2><p>Raw HTML content goes here.</p>`,
}
```

The `content` field should contain valid HTML. The markdown renderer is available if you want to preprocess your content through `renderMarkdown()` before storing it.
