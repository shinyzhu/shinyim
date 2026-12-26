import type { BlogPostWithContent } from "../blog/types";

export const posts: BlogPostWithContent[] = [
  {
    slug: "hono-edge-framework-2025",
    title: "Why Hono Is My Go-To Framework for Edge Computing",
    summary: "Exploring how Hono's minimal design and edge-native features make it perfect for deploying fast APIs on Cloudflare Workers.",
    date: "2026-01-15",
    tags: ["Edge", "Hono", "Cloudflare"],
    cover: "gradient-edge",
    readingTime: 6,
    content: `<h2>The Edge Revolution</h2>
<p>The way we build web applications has fundamentally changed. Edge computing brings computation closer to users, reducing latency and improving experience. Among the frameworks designed for this paradigm, <strong>Hono</strong> stands out.</p>

<h2>Minimal, Fast, Flexible</h2>
<p>Hono follows a minimalist philosophy — no magic, no heavy abstractions. It gives you a clean API that feels familiar if you've used Express or Koa:</p>

<pre><code class="blog-code">import { Hono } from 'hono';
const app = new Hono();

app.get('/api/hello', (c) => {
  return c.json({ message: 'Hello from the edge!' });
});</code></pre>

<h2>Why It Matters</h2>
<ul>
<li><strong>Type Safety</strong> — Full TypeScript support out of the box</li>
<li><strong>Multiruntime</strong> — Runs on Cloudflare Workers, Deno, Bun, Node.js</li>
<li><strong>Middlewares</strong> — Rich ecosystem with auth, CORS, caching built in</li>
</ul>

<h2>Getting Started</h2>
<p>Setting up a Hono project takes less than a minute. With Cloudflare Wrangler, you get serverless deployment in one command. The learning curve is shallow, but the capabilities are deep.</p>

<blockquote>
The best framework is the one that gets out of your way and lets you focus on what matters.
</blockquote>

<p>Whether you're building an API gateway, a static site host, or a real-time service, Hono provides the right balance of simplicity and power for the edge.</p>`,
  },
  {
    slug: "cloudflare-workers-best-practices",
    title: "Cloudflare Workers Best Practices You Should Know",
    summary: "Practical tips and patterns for writing production-ready serverless functions on Cloudflare Workers.",
    date: "2026-01-28",
    tags: ["Cloudflare", "Serverless", "Best Practices"],
    cover: "gradient-cloud",
    readingTime: 8,
    content: `<h2>Before You Start</h2>
<p>Cloudflare Workers offer incredible performance with cold starts under 5ms. But getting production code right requires understanding some nuances of the platform.</p>

<h2>1. Use Compatibility Flags Wisely</h2>
<p>Enable only the features you need. Over-enabling compatibility flags can introduce unexpected behavior:</p>

<pre><code class="blog-code">compatibility_date = "2025-02-28"
compatibility_flags = ["nodejs_compat"]</code></pre>

<h2>2. Structure Your Code</h2>
<div>Organize your Worker into logical modules rather than one monolithic file. This improves testability and maintainability.</div>

<pre><code class="blog-code">
src/
├── index.ts     # Entry point & routes
├── api/         # API route handlers
├── middleware/  # Custom middlewares
└── utils/       # Shared utilities
</code></pre>

<h2>3. Error Handling</h2>
<p>Always wrap sensitive operations in try-catch blocks. On the edge, unexpected errors can take down your entire request pipeline. Consider using a global error handler.</p>

<h2>4. Caching Strategies</h2>
<p>Leverage the <code>Cache-Control</code> header aggressively. Cloudflare's global CDN means cached responses serve from the nearest location to the user.</p>

<h2>Summary</h2>
<p>These practices have helped me build reliable, performant services at scale. The key is understanding the platform's constraints and working with them, not against them.</p>`,
  },
  {
    slug: "modern-css-dark-theme-guide",
    title: "Building Beautiful Dark Themes with Modern CSS",
    summary: "A deep dive into CSS variables, gradients, glassmorphism, and animations for creating stunning dark UIs.",
    date: "2026-02-10",
    tags: ["CSS", "Design", "UI"],
    cover: "gradient-design",
    readingTime: 5,
    content: `<h2>Why Dark Themes?</h2>
<p>Dark themes aren't just trendy — they reduce eye strain, save battery on OLED screens, and create a sleek visual identity. Let's explore how to build one that doesn't look flat.</p>

<h2>CSS Custom Properties</h2>
<p>The secret to flexible theming is CSS custom properties. Define your palette once, reuse everywhere:</p>

<pre><code class="blog-code">
:root {
  --bg: #050a14;
  --surface: rgba(255, 255, 255, 0.03);
  --border: rgba(255, 255, 255, 0.08);
  --text: #e6edf3;
  --accent: #6e56cf;
}
</code></pre>

<h2>Glassmorphism Effect</h2>
<p>Add depth with backdrop blur and subtle borders:</p>

<pre><code class="blog-code">
.card {
  background: var(--surface);
  border: 1px solid var(--border);
  backdrop-filter: blur(12px);
  border-radius: 16px;
}
</code></pre>

<h2>Animated Backgrounds</h2>
<p>Use pseudo-elements with animated radial gradients to create living backgrounds:</p>

<pre><code class="blog-code">
.bg-mesh::before {
  width: 600px; height: 600px;
  background: radial-gradient(circle, var(--accent), transparent 70%);
  filter: blur(120px);
  animation: float 20s ease-in-out infinite;
}
</code></pre>

<h2>Hover Interactions</h2>
<p>Micro-interactions matter. Add spotlight effects that follow the mouse cursor using CSS custom properties updated via JavaScript.</p>

<blockquote>
Great design is invisible. Users notice when it's missing, not when it's there.
</blockquote>

<p>The combination of variables, gradients, and motion transforms a simple dark page into something memorable.</p>`,
  },
  {
    slug: "bun-vs-nodejs-benchmark",
    title: "Bun vs Node.js: A Practical Comparison",
    summary: "Real-world benchmarks comparing startup time, runtime performance, and developer experience between Bun and Node.js.",
    date: "2026-02-20",
    tags: ["Bun", "Node.js", "Performance"],
    cover: "gradient-bun",
    readingTime: 7,
    content: `<h2>Performance Matters</h2>
<p>In modern web development, every millisecond counts. Let's compare two popular JavaScript runtimes side by side.</p>

<h2>Startup Time</h2>
<p>Bun shines in cold start scenarios. Its compiled architecture means scripts execute significantly faster:</p>

<pre><code class="blog-code">
# Bun
$ bun run index.ts        # ~15ms
$ bun install              # ~2s (vs npm's 45s)

# Node.js  
$ node index.mjs           # ~80ms
$ npm install              # ~45s
</code></pre>

<h2>Runtime Performance</h2>
<p>For CPU-bound workloads, both engines perform similarly thanks to V8. But Bun's built-in tools reduce overhead:</p>

<ul>
<li>No transpilation needed for TypeScript</li>
<li>Built-in testing framework</li>
<li>Native bundler eliminates webpack/Vite overhead</li>
</ul>

<h2>Developer Experience</h2>
<p>Bun's all-in-one approach is compelling. One tool replaces Node, npm/yarn/pnpm, TypeScript compiler, jest, and esbuild. For personal projects and internal tools, the productivity gain is substantial.</p>

<h2>When to Choose What</h2>
<table>
<thead>
<tr><th>Scenario</th><th>Recommendation</th></tr>
</thead>
<tbody>
<tr><td>Enterprise apps</td><td>Node.js (larger ecosystem)</td></tr>
<tr><td>Edge functions</td><td>Either (Bun faster startup)</td></tr>
<tr><td>Personal projects</td><td>Bun (developer experience wins)</td></tr>
<tr><td>Serverless</td><td>Cloudflare Workers</td></tr>
</tbody>
</table>

<h2>Final Thoughts</h2>
<p>I use both daily. Node.js remains the safe choice for production systems with complex dependency trees. Bun is my go-to for rapid prototyping and performance-sensitive workloads.</p>`,
  },
];

// Return sorted posts (newest first)
export function getSortedPosts(): BlogPostWithContent[] {
  return [...posts].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

// Get all unique tags across posts
export function getAllTags(): string[] {
  const tagSet = new Set<string>();
  posts.forEach((post) => post.tags.forEach((tag) => tagSet.add(tag)));
  return [...tagSet].sort();
}
