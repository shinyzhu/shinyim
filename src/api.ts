import { Hono } from "hono";
import { collections } from "./data/collections";

export const api = new Hono();

// GET /api/collections — return all collection items
api.get("/collections", (c) => {
  const category = c.req.query("category");
  const data = category
    ? collections.filter((item) => item.category.toLowerCase() === category.toLowerCase())
    : collections;
  return c.json({ data, total: data.length });
});

// GET /api/health — health check
api.get("/health", (c) => {
  return c.json({ status: "ok", timestamp: new Date().toISOString() });
});
