// GENERATED FILE — do not edit manually.
// Regenerate: npx mts scripts/compile-blog.mjs

export interface GeneratedPost {
  slug: string;
  title: string;
  summary: string;
  date: string;
  tags: string[];
  cover?: string;
  readingTime?: number;
  content: string;
}

export const posts: GeneratedPost[] = [
  {
    slug: "bun-vs-nodejs-benchmark",
    title: "Bun vs Node.js — A Practical Comparison",
    summary: "Real-world benchmarks comparing startup time, runtime performance, and developer experience between Bun and Node.js.",
    date: "2026-02-20",
    tags: ["Bun","Node.js","Performance"],
    cover: "gradient-bun",
    readingTime: 7,
    content: "<h2>Performance Matters</h2>\n<p>In modern web development, every millisecond counts. Let's compare two popular JavaScript runtimes side by side.</p>\n<h2>Startup Time</h2>\n<p>Bun shines in cold start scenarios. Its compiled architecture means scripts execute significantly faster:</p>\n<pre><code class=\"blog-code\"># Bun\n$ bun run index.ts        # ~15ms\n$ bun install              # ~2s (vs npm's 45s)\n\n# Node.js  \n$ node index.mjs           # ~80ms\n$ npm install              # ~45s</code></pre>\n<h2>Runtime Performance</h2>\n<p>For CPU-bound workloads, both engines perform similarly thanks to V8. But Bun's built-in tools reduce overhead:</p>\n<ul>\n<li>No transpilation needed for TypeScript</li>\n<li>Built-in testing framework</li>\n<li>Native bundler eliminates webpack/Vite overhead</li>\n</ul>\n<h2>Developer Experience</h2>\n<p>Bun's all-in-one approach is compelling. One tool replaces Node, npm/pnpm, TypeScript compiler, jest, and esbuild. For personal projects and internal tools, the productivity gain is substantial.</p>\n<h2>When to Choose What</h2>\n<p>| Scenario | Recommendation |</p>\n<p>|---|---|</p>\n<p>| Enterprise apps | Node.js (larger ecosystem) |</p>\n<p>| Edge functions | Either (Bun faster startup) |</p>\n<p>| Personal projects | Bun (developer experience wins) |</p>\n<p>| Serverless | Cloudflare Workers |</p>\n<h2>Final Thoughts</h2>\n<p>I use both daily. Node.js remains the safe choice for production systems with complex dependency trees. Bun is my go-to for rapid prototyping and performance-sensitive workloads.</p>"
  },
  {
    slug: "cloudflare-workers-best-practices",
    title: "Cloudflare Workers Best Practices You Should Know",
    summary: "Practical tips and patterns for writing production-ready serverless functions on Cloudflare Workers.",
    date: "2026-01-28",
    tags: ["Cloudflare","Serverless","Best Practices"],
    cover: "gradient-cloud",
    readingTime: 8,
    content: "<h2>Before You Start</h2>\n<p>Cloudflare Workers offer incredible performance with cold starts under 5ms. But getting production code right requires understanding some nuances of the platform.</p>\n<h2>1. Use Compatibility Flags Wisely</h2>\n<p>Enable only the features you need. Over-enabling compatibility flags can introduce unexpected behavior:</p>\n<pre><code class=\"blog-code\">compatibility_date = &quot;2025-02-28&quot;\ncompatibility_flags = [&quot;nodejs_compat&quot;]</code></pre>\n<h2>2. Structure Your Code</h2>\n<p>Organize your Worker into logical modules rather than one monolithic file. This improves testability and maintainability:</p>\n<pre><code class=\"blog-code\">src/\n├── index.ts     # Entry point &amp; routes\n├── api/         # API route handlers\n├── middleware/  # Custom middlewares\n└── utils/       # Shared utilities</code></pre>\n<h2>3. Error Handling</h2>\n<p>Always wrap sensitive operations in try-catch blocks. On the edge, unexpected errors can take down your entire request pipeline. Consider using a global error handler.</p>\n<h2>4. Caching Strategies</h2>\n<p>Leverage the <code class=\"blog-inline-code\">Cache-Control</code> header aggressively. Cloudflare's global CDN means cached responses serve from the nearest location to the user.</p>\n<h2>Summary</h2>\n<p>These practices have helped me build reliable, performant services at scale. The key is understanding the platform's constraints and working with them, not against them.</p>"
  },
  {
    slug: "hono-edge-framework-2025",
    title: "Why Hono Is My Go-To Framework for Edge Computing",
    summary: "Exploring how Hono's minimal design and edge-native features make it perfect for deploying fast APIs on Cloudflare Workers.",
    date: "2026-01-15",
    tags: ["Edge","Hono","Cloudflare"],
    cover: "gradient-edge",
    readingTime: 6,
    content: "<h2>The Edge Revolution</h2>\n<p>The way we build web applications has fundamentally changed. Edge computing brings computation closer to users, reducing latency and improving experience. Among the frameworks designed for this paradigm, <strong>Hono</strong> stands out.</p>\n<h2>Minimal, Fast, Flexible</h2>\n<p>Hono follows a minimalist philosophy — no magic, no heavy abstractions. It gives you a clean API that feels familiar if you've used Express or Koa:</p>\n<pre><code class=\"blog-code\">import { Hono } from 'hono';\nconst app = new Hono();\n\napp.get('/api/hello', (c) =&gt; {\n  return c.json({ message: 'Hello from the edge!' });\n});</code></pre>\n<h2>Why It Matters</h2>\n<ul>\n<li><strong>Type Safety</strong> — Full TypeScript support out of the box</li>\n<li><strong>Multiruntime</strong> — Runs on Cloudflare Workers, Deno, Bun, Node.js</li>\n<li><strong>Middlewares</strong> — Rich ecosystem with auth, CORS, caching built in</li>\n</ul>\n<h2>Getting Started</h2>\n<p>Setting up a Hono project takes less than a minute. With Cloudflare Wrangler, you get serverless deployment in one command. The learning curve is shallow, but the capabilities are deep.</p>\n<blockquote>The best framework is the one that gets out of your way and lets you focus on what matters.</blockquote>\n<p>Whether you're building an API gateway, a static site host, or a real-time service, Hono provides the right balance of simplicity and power for the edge.</p>"
  },
  {
    slug: "modern-css-dark-theme-guide",
    title: "Building Beautiful Dark Themes with Modern CSS",
    summary: "A deep dive into CSS variables, gradients, glassmorphism, and animations for creating stunning dark UIs.",
    date: "2026-02-10",
    tags: ["CSS","Design","UI"],
    cover: "gradient-design",
    readingTime: 5,
    content: "<h2>Why Dark Themes?</h2>\n<p>Dark themes aren't just trendy — they reduce eye strain, save battery on OLED screens, and create a sleek visual identity. Let's explore how to build one that doesn't look flat.</p>\n<h2>CSS Custom Properties</h2>\n<p>The secret to flexible theming is CSS custom properties. Define your palette once, reuse everywhere:</p>\n<pre><code class=\"blog-code\">:root {\n  --bg: #050a14;\n  --surface: rgba(255, 255, 255, 0.03);\n  --border: rgba(255, 255, 255, 0.08);\n  --text: #e6edf3;\n  --accent: #6e56cf;\n}</code></pre>\n<h2>Glassmorphism Effect</h2>\n<p>Add depth with backdrop blur and subtle borders:</p>\n<pre><code class=\"blog-code\">.card {\n  background: var(--surface);\n  border: 1px solid var(--border);\n  backdrop-filter: blur(12px);\n  border-radius: 16px;\n}</code></pre>\n<h2>Animated Backgrounds</h2>\n<p>Use pseudo-elements with animated radial gradients to create living backgrounds:</p>\n<pre><code class=\"blog-code\">.bg-mesh::before {\n  width: 600px; height: 600px;\n  background: radial-gradient(circle, var(--accent), transparent 70%);\n  filter: blur(120px);\n  animation: float 20s ease-in-out infinite;\n}</code></pre>\n<h2>Hover Interactions</h2>\n<p>Micro-interactions matter. Add spotlight effects that follow the mouse cursor using CSS custom properties updated via JavaScript.</p>\n<blockquote>Great design is invisible. Users notice when it's missing, not when it's there.</blockquote>\n<p>The combination of variables, gradients, and motion transforms a simple dark page into something memorable.</p>"
  },
];

export function getSortedPosts(): GeneratedPost[] {
  return [...posts].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export function getAllTags(): string[] {
  const tagSet = new Set<string>();
  posts.forEach((p) => p.tags.forEach((t) => tagSet.add(t)));
  return [...tagSet].sort();
}
