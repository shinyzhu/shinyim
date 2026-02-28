# shinyim

Personal collection aggregation website built with [Hono](https://hono.dev) + [Bun](https://bun.sh), deployed on [Cloudflare Workers](https://workers.cloudflare.com).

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

## API

| Endpoint | Description |
|---|---|
| `GET /api/collections` | List all collections (optional `?category=Tools`) |
| `GET /api/health` | Health check |

## Project Structure

```
src/
├── index.ts           # Hono app entry & routes
├── layout.ts          # HTML layout template
├── api.ts             # JSON API routes
└── data/
    └── collections.ts # Collection data
```