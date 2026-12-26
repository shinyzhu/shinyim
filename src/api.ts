import { Hono } from "hono";
import { collections } from "./data/collections";
import { posts as allPosts } from "./data/posts";

export const api = new Hono();

// ── Collections ───────────────────────────────────────────────────────
// GET /api/collections — return all collection items
api.get("/collections", (c) => {
  const category = c.req.query("category");
  const data = category
    ? collections.filter((item) => item.category.toLowerCase() === category.toLowerCase())
    : collections;
  return c.json({ data, total: data.length });
});

// ── Blog Posts ────────────────────────────────────────────────────────
// GET /api/posts — return all posts (optional ?tag=X)
api.get("/posts", (c) => {
  const tag = c.req.query("tag");
  let data = [...allPosts].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );
  if (tag) {
    data = data.filter((p) => p.tags.map((t) => t.toLowerCase()).includes(tag.toLowerCase()));
  }
  // Expose metadata only (no HTML content) for listing
  return c.json({
    data: data.map(({ content: _, rawMarkdown: __, ...rest }) => rest),
    total: data.length,
  });
});

// GET /api/posts/:slug — return single post full data
api.get("/posts/:slug", (c) => {
  const slug = c.req.param("slug");
  const post = allPosts.find((p) => p.slug === slug);
  if (!post) return c.json({ error: "Post not found" }, 404);
  return c.json({ data: post });
});

// ── Health ────────────────────────────────────────────────────────────
// GET /api/health — health check
api.get("/health", (c) => {
  return c.json({ status: "ok", timestamp: new Date().toISOString() });
});
