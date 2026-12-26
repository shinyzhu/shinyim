import { Hono } from "hono";
import { api } from "./api";
import { blog } from "./blog";
import { collections } from "./data/collections";
import { getSortedPosts } from "./data/generated-posts";
import { layout } from "./layout";

const app = new Hono();

// ── Blog routes ───────────────────────────────────────────────────────
app.route("/blog", blog);

// ── Pages ─────────────────────────────────────────────────────────────
app.get("/", (c) => {
  const categories = [...new Set(collections.map((item) => item.category))];
  const recentPosts = getSortedPosts().slice(0, 3);

  // Build navigation
  const navLinks = `
    <a href="/" class="nav-link active">Home</a>
    <a href="/blog" class="nav-link">Blog</a>
    <a href="/api/health" class="nav-link" style="padding:0.35rem;">&#9889;</a>
  `;

  // Filter buttons for collections
  const filterButtons = categories
    .map(
      (cat) =>
        `<button class="filter-btn" data-category="${cat}">${cat}</button>`
    )
    .join("");

  // Collection cards
  const cards = collections
    .map(
      (item) => `
      <a href="${item.url}" target="_blank" rel="noopener" class="card" data-category="${item.category}">
        <div class="card-icon">${item.icon}</div>
        <div class="card-body">
          <h3>${item.title}</h3>
          <p>${item.description}</p>
          <span class="card-tag">${item.category}</span>
        </div>
      </a>`
    )
    .join("");

  // Recent post cards
  const recentCards = recentPosts.map(
    (p) => `
    <article class="post-preview" style="animation: cardIn 0.4s ease backwards; animation-delay: ${Math.random() * 0.15}s">
      <div class="post-cover-bar" style="background: linear-gradient(90deg, #6e56cf, #00d4aa); height:3px; border-radius:2px; margin-bottom:0.75rem;"></div>
      <a href="/blog/${p.slug}" style="display:block;">
        <h3 style="font-size:0.95rem; font-weight:600; margin-bottom:0.25rem;">${p.title}</h3>
      </a>
      <div style="color:#7d8590; font-size:0.75rem; margin-bottom:0.4rem;">
        ${p.date.replace(/-/g, "/")} &#9670; ${p.readingTime || 5} min read
      </div>
      <p style="font-size:0.8rem; color:#a0aab4; display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical; overflow:hidden; line-height:1.5;">${p.summary}</p>
    </article>`
  ).join("");

  const body = `
    <main>
      <!-- Hero -->
      <section class="hero">
        <div class="avatar-wrapper">
          <img src="https://github.com/shinyzhu.png" alt="avatar" class="avatar" />
        </div>
        <h1>shinyzhu</h1>
        <p class="tagline">Personal Collection &amp; Aggregation</p>
        <div class="social-links">
          <a href="https://github.com/shinyzhu" target="_blank" rel="noopener" class="social-link">
            <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/></svg>
            GitHub
          </a>
          <a href="https://linkedin.com/in/shinyzhu" target="_blank" rel="noopener" class="social-link">
            <svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
            LinkedIn
          </a>
          <a href="https://twitter.com/shinyzhu" target="_blank" rel="noopener" class="social-link">
            <svg viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
            X / Twitter
          </a>
          <a href="https://dev.to/shinyzhu" target="_blank" rel="noopener" class="social-link">
            <svg viewBox="0 0 24 24" fill="currentColor"><path d="M7.42 10.05c-.18-.16-.46-.23-.84-.23H6v4.36h.58c.37 0 .65-.08.83-.23.2-.16.3-.46.3-.93v-2.06c0-.46-.1-.74-.29-.91zM0 4.94v14.12h24V4.94H0zM8.56 15.3c-.44.58-1.06.77-2.53.77H4.71V8.53h1.4c1.67 0 2.16.18 2.6.9.27.43.29.6.29 2.72 0 2.24-.04 2.37-.44 3.15zm4.38-3.22c0 .42-.05.73-.14.94-.09.2-.24.38-.44.52-.19.14-.43.23-.71.27-.1.02-.27.03-.49.03H10v-5.3h1.16c.64 0 1.09.12 1.36.37s.42.71.42 1.42v1.75zm7.33.23c0 .8-.04 1.35-.13 1.62-.09.27-.27.49-.55.66s-.63.26-1.07.26c-.42 0-.74-.07-1-.22-.26-.14-.45-.37-.56-.67-.11-.30-.17-.85-.17-1.65v-.73h1.18v.8c0 .64.02 1.01.07 1.11.05.1.16.15.34.15.18 0 .3-.06.36-.18.06-.11.08-.49.08-1.11v-.73h-2.04V8.53h3.49v1.18h-2.31v1.57h1.18c.71 0 1.2.15 1.47.44z"/></svg>
            DEV
          </a>
          <a href="https://medium.com/@shinyzhu" target="_blank" rel="noopener" class="social-link">
            <svg viewBox="0 0 24 24" fill="currentColor"><path d="M13.54 12a6.8 6.8 0 01-6.77 6.82A6.8 6.8 0 010 12a6.8 6.8 0 016.77-6.82A6.8 6.8 0 0113.54 12zm7.42 0c0 3.54-1.51 6.42-3.38 6.42-1.87 0-3.39-2.88-3.39-6.42s1.52-6.42 3.39-6.42 3.38 2.88 3.38 6.42M24 12c0 3.17-.53 5.75-1.19 5.75-.66 0-1.19-2.58-1.19-5.75s.53-5.75 1.19-5.75C23.47 6.25 24 8.83 24 12z"/></svg>
            Medium
          </a>
          <a href="https://youtube.com/@shinyzhu" target="_blank" rel="noopener" class="social-link">
            <svg viewBox="0 0 24 24" fill="currentColor"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
            YouTube
          </a>
        </div>
      </section>

      <!-- Collections -->
      <section class="collections" id="collections">
        <div class="section-header">
          <h2>Collections</h2>
          <div class="section-line"></div>
        </div>
        <div class="filter-bar">
          <button class="filter-btn active" data-category="all">All</button>
          ${filterButtons}
        </div>
        <div class="grid" id="collection-grid">
          ${cards}
        </div>
      </section>

      <!-- Latest Blog Posts -->
      <section class="blog-preview" id="latest-blog">
        <div class="section-header">
          <h2>Latest Posts</h2>
          <a href="/blog" class="view-all">View all &rarr;</a>
        </div>
        <div class="grid grid-preview">
          ${recentCards}
        </div>
      </section>
    </main>

    <footer>
      <p>Built by <a href="https://github.com/shinyzhu">shinyzhu</a> with Hono &amp; Cloudflare Workers</p>
    </footer>

    <script>
      document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
          const category = btn.dataset.category;
          let delay = 0;
          document.querySelectorAll('.card').forEach(card => {
            const match = category === 'all' || card.dataset.category === category;
            if (match) {
              card.style.display = '';
              card.style.animation = 'none';
              card.offsetHeight;
              card.style.animation = 'cardIn 0.4s ease ' + delay + 's backwards';
              delay += 0.04;
            } else {
              card.style.display = 'none';
            }
          });
        });
      });

      // Post tag filter for blog listing page
      const tagsBar = document.querySelector('.tags-bar');
      if (tagsBar) {
        tagsBar.addEventListener('click', e => {
          const btn = e.target.closest('.tag-btn');
          if (!btn) return;
          tagsBar.querySelectorAll('.tag-btn').forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
          const tag = btn.dataset.tag;
          document.querySelectorAll('.post-card').forEach(card => {
            const tags = card.dataset.tags || '';
            const match = tag === 'all' || tags.split(',').includes(tag);
            card.style.display = match ? '' : 'none';
          });
        });
      }
    </script>`;

  return c.html(layout("shinyim — Personal Site", body));
});

// ── API routes ────────────────────────────────────────────────────────
app.route("/api", api);

export default app;
