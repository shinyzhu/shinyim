export interface CollectionItem {
  title: string;
  description: string;
  url: string;
  icon: string;
  category: string;
}

export const collections: CollectionItem[] = [
  // ── Tools ──────────────────────────────────────────
  {
    title: "Hono",
    description: "Lightweight, ultrafast web framework for the Edge",
    url: "https://hono.dev",
    icon: "🔥",
    category: "Tools",
  },
  {
    title: "Bun",
    description: "Incredibly fast JavaScript runtime, bundler & package manager",
    url: "https://bun.sh",
    icon: "🥟",
    category: "Tools",
  },
  {
    title: "Cloudflare Workers",
    description: "Serverless execution environment on the edge",
    url: "https://workers.cloudflare.com",
    icon: "⚡",
    category: "Tools",
  },
  {
    title: "VS Code",
    description: "Lightweight but powerful source code editor",
    url: "https://code.visualstudio.com",
    icon: "💻",
    category: "Tools",
  },

  // ── Resources ──────────────────────────────────────
  {
    title: "MDN Web Docs",
    description: "Comprehensive documentation for web technologies",
    url: "https://developer.mozilla.org",
    icon: "📖",
    category: "Resources",
  },
  {
    title: "Can I Use",
    description: "Browser support tables for modern web technologies",
    url: "https://caniuse.com",
    icon: "🔍",
    category: "Resources",
  },
  {
    title: "web.dev",
    description: "Guidance for modern web development by Google",
    url: "https://web.dev",
    icon: "🌐",
    category: "Resources",
  },

  // ── Inspiration ────────────────────────────────────
  {
    title: "Dribbble",
    description: "Discover the world's top designers & creatives",
    url: "https://dribbble.com",
    icon: "🎨",
    category: "Inspiration",
  },
  {
    title: "Awwwards",
    description: "The awards of design, creativity and innovation",
    url: "https://www.awwwards.com",
    icon: "🏆",
    category: "Inspiration",
  },
  {
    title: "GitHub Trending",
    description: "See what the GitHub community is most excited about",
    url: "https://github.com/trending",
    icon: "📈",
    category: "Inspiration",
  },

  // ── Fun ────────────────────────────────────────────
  {
    title: "Product Hunt",
    description: "The best new products in tech, every day",
    url: "https://www.producthunt.com",
    icon: "🚀",
    category: "Fun",
  },
  {
    title: "Hacker News",
    description: "Social news focused on computer science and entrepreneurship",
    url: "https://news.ycombinator.com",
    icon: "🗞️",
    category: "Fun",
  },
];
