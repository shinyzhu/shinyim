import { Hono } from "hono";
import type { Context } from "hono";
import { layout } from "../layout";
import { getSortedPosts, getAllTags } from "../data/generated-posts";
import type { GeneratedPost } from "../data/generated-posts";
import { formatDate } from "./post-utils";

const app = new Hono();

// ── Helper: build shared CSS for all blog pages ────────────────────────
function blogCSS(title: string): string {
  return `
    body {
      font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
      background: #050a14;
      color: #e6edf3;
      line-height: 1.7;
      min-height: 100vh;
    }
    a { color: #9b8afb; text-decoration: none; transition: color 0.2s; }
    a:hover { color: #00d4aa; }

    /* Background */
    .bg-mesh {
      position: fixed; inset: 0; z-index: -1; overflow: hidden;
    }
    .bg-mesh::before, .bg-mesh::after {
      content: ''; position: absolute;
      border-radius: 50%; filter: blur(120px); opacity: 0.35;
      animation: float 20s ease-in-out infinite;
    }
    .bg-mesh::before {
      width: 600px; height: 600px;
      background: radial-gradient(circle, #6e56cf 0%, transparent 70%);
      top: -200px; left: -100px;
    }
    .bg-mesh::after {
      width: 500px; height: 500px;
      background: radial-gradient(circle, #00d4aa 0%, transparent 70%);
      bottom: -150px; right: -100px;
      animation-delay: -10s; animation-duration: 25s;
    }
    @keyframes float {
      0%, 100% { transform: translate(0, 0) scale(1); }
      33% { transform: translate(60px, -40px) scale(1.1); }
      66% { transform: translate(-40px, 30px) scale(0.95); }
    }

    /* Nav */
    nav {
      display: flex; justify-content: space-between; align-items: center;
      max-width: 960px; margin: 0 auto; padding: 1.5rem 1.5rem 0;
    }
    .nav-brand {
      font-size: 1.1rem; font-weight: 700;
      background: linear-gradient(135deg, #e6edf3, #9b8afb);
      -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;
    }
    .nav-links { display: flex; gap: 1rem; }
    .nav-link {
      color: #7d8590; font-size: 0.85rem; font-weight: 500;
      padding: 0.35rem 0.75rem; border-radius: 8px;
      transition: all 0.25s;
    }
    .nav-link:hover, .nav-link.active {
      color: #e6edf3; background: rgba(255,255,255,0.06);
    }

    /* Blog listing */
    .blog-hero {
      text-align: center; padding: 3rem 1.5rem 1rem;
    }
    .blog-hero h1 {
      font-size: 2rem; font-weight: 800; margin-bottom: 0.5rem;
      background: linear-gradient(135deg, #e6edf3, #9b8afb, #00d4aa);
      -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;
    }
    .blog-hero p { color: #7d8590; font-size: 1rem; }

    /* Tags filter */
    .tags-bar {
      display: flex; flex-wrap: wrap; gap: 0.4rem;
      justify-content: center; margin: 1.5rem auto 2rem;
      max-width: 960px; padding: 0 1.5rem;
    }
    .tag-btn {
      background: rgba(255,255,255,0.03);
      border: 1px solid rgba(255,255,255,0.08);
      color: #7d8590; padding: 0.3rem 0.8rem;
      border-radius: 8px; cursor: pointer;
      font-size: 0.75rem; font-weight: 500; font-family: inherit;
      transition: all 0.25s;
    }
    .tag-btn:hover {
      background: rgba(255,255,255,0.06);
      border-color: rgba(255,255,255,0.15);
      color: #e6edf3;
    }
    .tag-btn.active {
      background: linear-gradient(135deg, #6e56cf, #8b5cf6);
      color: #fff; border-color: transparent;
      box-shadow: 0 4px 15px rgba(110,86,207,0.35);
    }

    /* Post cards grid */
    .posts-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(340px, 1fr));
      gap: 1.25rem;
      max-width: 960px; margin: 0 auto;
      padding: 0 1.5rem 4rem;
    }
    .post-card {
      background: rgba(255,255,255,0.03);
      border: 1px solid rgba(255,255,255,0.08);
      border-radius: 16px; padding: 1.5rem;
      transition: all 0.35s cubic-bezier(0.34, 1.56, 0.64, 1);
      backdrop-filter: blur(12px);
      display: flex; flex-direction: column;
      position: relative; overflow: hidden;
    }
    .post-card::before {
      content: ''; position: absolute; inset: 0;
      border-radius: inherit;
      background: radial-gradient(circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(255,255,255,0.06), transparent 60%);
      opacity: 0; transition: opacity 0.3s; pointer-events: none;
    }
    .post-card:hover::before { opacity: 1; }
    .post-card:hover {
      border-color: rgba(255,255,255,0.15);
      transform: translateY(-4px);
      box-shadow: 0 20px 40px rgba(0,0,0,0.3), 0 0 30px rgba(110,86,207,0.2);
    }

    /* Cover bar */
    .post-cover {
      height: 4px; border-radius: 2px; margin-bottom: 1rem;
    }
    .cover-gradient-edge { background: linear-gradient(90deg, #6e56cf, #00d4aa); }
    .cover-gradient-cloud { background: linear-gradient(90deg, #f472b6, #fb923c); }
    .cover-gradient-design { background: linear-gradient(90deg, #00d4aa, #6e56cf); }
    .cover-gradient-bun { background: linear-gradient(90deg, #fb923c, #f472b6); }
    .cover-default { background: linear-gradient(90deg, #6e56cf, #00d4aa); }

    .post-card h2 {
      font-size: 1.05rem; font-weight: 700; margin-bottom: 0.4rem;
      color: #e6edf3;
    }
    .post-card h2:hover { color: #9b8afb; }
    .post-meta {
      display: flex; align-items: center; gap: 0.75rem;
      color: #7d8590; font-size: 0.78rem; margin-bottom: 0.75rem;
    }
    .post-summary {
      font-size: 0.85rem; color: #a0aab4; line-height: 1.6;
      flex: 1; display: -webkit-box; -webkit-line-clamp: 3;
      -webkit-box-orient: vertical; overflow: hidden;
    }
    .post-tags {
      display: flex; flex-wrap: wrap; gap: 0.35rem; margin-top: 1rem;
    }
    .post-tag {
      font-size: 0.65rem; font-weight: 600; text-transform: uppercase;
      letter-spacing: 0.05em;
      background: rgba(110,86,207,0.12); color: #9b8afb;
      padding: 0.15rem 0.55rem; border-radius: 5px;
      border: 1px solid rgba(110,86,207,0.15);
    }

    /* Blog post detail */
    .post-detail {
      max-width: 720px; margin: 0 auto; padding: 0 1.5rem 4rem;
    }
    .post-detail-header {
      padding: 3rem 0 1.5rem;
    }
    .post-detail h1 {
      font-size: 2.2rem; font-weight: 800; margin-bottom: 0.75rem;
      line-height: 1.25;
      background: linear-gradient(135deg, #e6edf3, #9b8afb);
      -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;
    }
    .post-detail-meta {
      display: flex; align-items: center; gap: 1rem;
      color: #7d8590; font-size: 0.85rem; margin-bottom: 1.5rem;
    }
    .post-detail-content {
      font-size: 1rem; line-height: 1.8; color: #cdd3dc;
    }
    .post-detail-content h2 {
      font-size: 1.5rem; font-weight: 700; margin: 2rem 0 0.75rem;
      color: #e6edf3;
    }
    .post-detail-content h3 {
      font-size: 1.2rem; font-weight: 600; margin: 1.5rem 0 0.5rem;
      color: #e6edf3;
    }
    .post-detail-content p { margin-bottom: 1rem; }
    .post-detail-content a { color: #9b8afb; }
    .post-detail-content a:hover { color: #00d4aa; }
    .post-detail-content ul, .post-detail-content ol {
      margin: 0 0 1rem 1.5rem;
    }
    .post-detail-content li { margin-bottom: 0.3rem; }
    .post-detail-content blockquote {
      border-left: 3px solid #6e56cf;
      padding: 0.5rem 1rem; margin: 1rem 0;
      background: rgba(110,86,207,0.06);
      border-radius: 0 8px 8px 0;
      color: #a0aab4; font-style: italic;
    }
    .post-detail-content pre {
      background: rgba(0,0,0,0.4);
      border: 1px solid rgba(255,255,255,0.08);
      border-radius: 10px; padding: 1rem 1.25rem;
      margin: 1rem 0; overflow-x: auto;
    }
    .post-detail-content code {
      font-family: 'SF Mono', 'Fira Code', monospace;
      font-size: 0.85rem;
    }
    .post-detail-content .blog-code {
      color: #cdd3dc;
    }
    .post-detail-content .blog-inline-code {
      background: rgba(255,255,255,0.08);
      padding: 0.15rem 0.4rem; border-radius: 4px;
      font-size: 0.85em; color: #00d4aa;
    }
    .post-detail-content hr {
      border: none; border-top: 1px solid rgba(255,255,255,0.08);
      margin: 2rem 0;
    }
    .post-detail-content img {
      max-width: 100%; border-radius: 12px; margin: 1rem 0;
    }

    /* Footer */
    footer {
      text-align: center; padding: 2.5rem 1rem;
      color: #7d8590; font-size: 0.8rem;
      border-top: 1px solid rgba(255,255,255,0.08);
    }
    footer a { color: #9b8afb; }

    /* Scrollbar */
    ::-webkit-scrollbar { width: 8px; }
    ::-webkit-scrollbar-track { background: transparent; }
    ::-webkit-scrollbar-thumb {
      background: rgba(255,255,255,0.1); border-radius: 4px;
    }
    ::-webkit-scrollbar-thumb:hover { background: rgba(255,255,255,0.2); }

    @media (max-width: 640px) {
      .posts-grid { grid-template-columns: 1fr; }
      .post-detail h1 { font-size: 1.6rem; }
      nav { padding: 1rem 1rem 0; }
      .blog-hero { padding: 2rem 1rem 1rem; }
    }
  `;
}

// ── GET /blog — Blog listing page ──────────────────────────────────────
app.get("/", (c: Context) => {
  const allPosts = getSortedPosts();
  const tags = getAllTags();

  // Build tag buttons
  const tagButtons = [
    `<button class="tag-btn active" data-tag="all">All</button>`,
    ...tags.map((t) => `<button class="tag-btn" data-tag="${t}">${t}</button>`).join(""),
  ].join("");

  // Build post cards
  const postCards = allPosts
    .map(
      (p: GeneratedPost) => `
      <article class="post-card" data-tags="${p.tags.join(",")}">
        <div class="post-cover ${p.cover ? `cover-${p.cover}` : "cover-default"}"></div>
        <a href="/blog/${p.slug}">
          <h2>${p.title}</h2>
        </a>
        <div class="post-meta">
          <span>${formatDate(p.date)}</span>
          <span>&#9670;</span>
          <span>${p.readingTime || estimateReadingTime(p.summary)} min read</span>
        </div>
        <p class="post-summary">${p.summary}</p>
        <div class="post-tags">
          ${p.tags.map((t) => `<span class="post-tag">${t}</span>`).join("")}
        </div>
      </article>`
    )
    .join("");

  const body = `
    <nav>
      <a href="/" class="nav-brand">&larr; shinyim</a>
      <div class="nav-links">
        <a href="/" class="nav-link">Home</a>
        <a href="/blog" class="nav-link active">Blog</a>
      </div>
    </nav>

    <section class="blog-hero">
      <h1>Blog</h1>
      <p>Thoughts on web development, design, and technology.</p>
    </section>

    <div class="tags-bar">
      ${tagButtons}
    </div>

    <div class="posts-grid">
      ${postCards}
    </div>
  `;

  return c.html(layout("shinyim — Blog", body, blogCSS("Blog")));
});

// ── GET /blog/:slug — Individual post page ─────────────────────────────
app.get("/:slug", (c: Context) => {
  const slug = c.req.param("slug");
  const allPosts = getSortedPosts();
  const post = allPosts.find((p: GeneratedPost) => p.slug === slug);

  if (!post) {
    return c.notFound();
  }

  // Previous / next navigation
  const idx = allPosts.findIndex((p: GeneratedPost) => p.slug === slug);
  const prevPost = idx > 0 ? allPosts[idx - 1] : null;
  const nextPost = idx < allPosts.length - 1 ? allPosts[idx + 1] : null;

  const navHtml = prevPost || nextPost
    ? `
      <div style="display:flex;justify-content:space-between;margin-top:2.5rem;padding-top:1.5rem;border-top:1px solid rgba(255,255,255,0.08)">
        ${prevPost
          ? `<a href="/blog/${prevPost.slug}" style="flex:1;text-align:left;color:#7d8590;font-size:0.85rem"><span style="color:#9b8afb">&#8592;</span> ${prevPost.title}</a>`
          : "<div/>"}
        ${nextPost
          ? `<a href="/blog/${nextPost.slug}" style="flex:1;text-align:right;color:#7d8590;font-size:0.85rem">${nextPost.title} <span style="color:#9b8afb">&#8594;</span></a>`
          : "<div/>"}
      </div>`
    : "";

  const body = `
    <nav>
      <a href="/" class="nav-brand">&larr; shinyim</a>
      <div class="nav-links">
        <a href="/" class="nav-link">Home</a>
        <a href="/blog" class="nav-link active">Blog</a>
      </div>
    </nav>

    <article class="post-detail">
      <div class="post-detail-header">
        <div class="post-cover ${post.cover ? `cover-${post.cover}` : "cover-default"}" style="margin-bottom:1.5rem;height:6px;border-radius:3px;"></div>
        <h1>${post.title}</h1>
        <div class="post-detail-meta">
          <span>${formatDate(post.date)}</span>
          <span>&#9670;</span>
          <span>${post.readingTime || estimateReadingTime(post.content)} min read</span>
        </div>
      </div>

      <div class="post-detail-content">
        ${post.content}
      </div>

      ${navHtml}

      <div class="post-tags" style="margin-top:1.5rem;">
        ${post.tags.map((t) => `<span class="post-tag">${t}</span>`).join("")}
      </div>
    </article>
  `;

  return c.html(
    layout(`shinyim — ${post.title}`, body, blogCSS(post.title))
  );
});

// ── Utility: estimate reading time (inline fallback) ───────────────────
function estimateReadingTime(text: string): number {
  const words = text.trim().split(/\s+/).length;
  return Math.max(1, Math.ceil(words / 200));
}

export { app as blog };
