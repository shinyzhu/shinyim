export function layout(title: string, body: string, extraCSS?: string): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${title}</title>
  <meta name="description" content="shinyzhu's personal collection aggregation" />
  <link rel="icon" href="https://github.com/shinyzhu.png" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
  <style>
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

    :root {
      --bg: #050a14;
      --surface: rgba(255, 255, 255, 0.03);
      --surface-hover: rgba(255, 255, 255, 0.06);
      --border: rgba(255, 255, 255, 0.08);
      --border-hover: rgba(255, 255, 255, 0.15);
      --text: #e6edf3;
      --text-muted: #7d8590;
      --accent: #6e56cf;
      --accent-light: #9b8afb;
      --accent-glow: rgba(110, 86, 207, 0.35);
      --cyan: #00d4aa;
      --pink: #f472b6;
      --orange: #fb923c;
      --radius: 16px;
    }

    body {
      font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
      background: var(--bg);
      color: var(--text);
      line-height: 1.6;
      min-height: 100vh;
      overflow-x: hidden;
    }

    /* Animated mesh gradient background */
    .bg-mesh {
      position: fixed;
      inset: 0;
      z-index: -1;
      overflow: hidden;
    }
    .bg-mesh::before,
    .bg-mesh::after {
      content: '';
      position: absolute;
      border-radius: 50%;
      filter: blur(120px);
      opacity: 0.4;
      animation: float 20s ease-in-out infinite;
    }
    .bg-mesh::before {
      width: 600px; height: 600px;
      background: radial-gradient(circle, var(--accent) 0%, transparent 70%);
      top: -200px; left: -100px;
    }
    .bg-mesh::after {
      width: 500px; height: 500px;
      background: radial-gradient(circle, var(--cyan) 0%, transparent 70%);
      bottom: -150px; right: -100px;
      animation-delay: -10s;
      animation-duration: 25s;
    }
    .bg-orb {
      position: absolute;
      width: 400px; height: 400px;
      border-radius: 50%;
      background: radial-gradient(circle, var(--pink) 0%, transparent 70%);
      filter: blur(100px);
      opacity: 0.25;
      top: 40%; left: 50%;
      transform: translate(-50%, -50%);
      animation: float 30s ease-in-out infinite reverse;
    }
    @keyframes float {
      0%, 100% { transform: translate(0, 0) scale(1); }
      33% { transform: translate(60px, -40px) scale(1.1); }
      66% { transform: translate(-40px, 30px) scale(0.95); }
    }

    /* Noise overlay */
    .bg-noise {
      position: fixed;
      inset: 0;
      z-index: -1;
      opacity: 0.03;
      background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
    }

    a { color: var(--accent-light); text-decoration: none; transition: color 0.2s; }
    a:hover { color: var(--cyan); }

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

    /* Hero */
    .hero {
      text-align: center;
      padding: 3rem 1.5rem 2rem;
      position: relative;
    }
    .avatar-wrapper {
      margin-bottom: 1.25rem;
      position: relative;
      display: inline-block;
    }
    .avatar-wrapper::before {
      content: '';
      position: absolute;
      inset: -6px;
      border-radius: 50%;
      background: conic-gradient(from 0deg, var(--accent), var(--cyan), var(--pink), var(--orange), var(--accent));
      animation: spin 6s linear infinite;
      opacity: 0.8;
    }
    .avatar-wrapper::after {
      content: '';
      position: absolute;
      inset: -6px;
      border-radius: 50%;
      background: conic-gradient(from 0deg, var(--accent), var(--cyan), var(--pink), var(--orange), var(--accent));
      animation: spin 6s linear infinite;
      filter: blur(20px);
      opacity: 0.5;
    }
    @keyframes spin { to { transform: rotate(360deg); } }
    .avatar {
      width: 108px;
      height: 108px;
      border-radius: 50%;
      border: 4px solid var(--bg);
      position: relative;
      z-index: 1;
      transition: transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
    }
    .avatar:hover {
      transform: scale(1.08) rotate(3deg);
    }
    .hero h1 {
      font-size: 2.5rem;
      font-weight: 800;
      margin-bottom: 0.25rem;
      background: linear-gradient(135deg, var(--text) 0%, var(--accent-light) 50%, var(--cyan) 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }
    .tagline {
      color: var(--text-muted);
      font-size: 1.05rem;
      margin-bottom: 1.5rem;
      font-weight: 400;
    }

    /* Social links */
    .social-links {
      display: flex;
      gap: 0.5rem;
      justify-content: center;
      flex-wrap: wrap;
    }
    .social-link {
      display: inline-flex;
      align-items: center;
      gap: 0.4rem;
      padding: 0.45rem 0.9rem;
      border-radius: 10px;
      background: var(--surface);
      border: 1px solid var(--border);
      color: var(--text-muted);
      font-size: 0.8rem;
      font-weight: 500;
      transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
      backdrop-filter: blur(10px);
    }
    .social-link:hover {
      color: var(--text);
      border-color: var(--border-hover);
      background: var(--surface-hover);
      transform: translateY(-3px);
      box-shadow: 0 8px 25px rgba(0, 0, 0, 0.3);
    }
    .social-link svg {
      width: 16px;
      height: 16px;
      flex-shrink: 0;
    }

    /* Section */
    .collections {
      max-width: 1040px;
      margin: 0 auto;
      padding: 1.5rem 1.5rem 4rem;
    }
    .section-header {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      margin-bottom: 1.25rem;
    }
    .section-header h2 {
      font-size: 1.35rem;
      font-weight: 700;
    }
    .section-line {
      flex: 1;
      height: 1px;
      background: linear-gradient(to right, var(--border), transparent);
    }

    /* Filter */
    .filter-bar {
      display: flex;
      flex-wrap: wrap;
      gap: 0.4rem;
      margin-bottom: 1.75rem;
    }
    .filter-btn {
      background: var(--surface);
      border: 1px solid var(--border);
      color: var(--text-muted);
      padding: 0.4rem 1rem;
      border-radius: 10px;
      cursor: pointer;
      font-size: 0.8rem;
      font-weight: 500;
      font-family: inherit;
      transition: all 0.25s cubic-bezier(0.34, 1.56, 0.64, 1);
      backdrop-filter: blur(10px);
    }
    .filter-btn:hover {
      background: var(--surface-hover);
      border-color: var(--border-hover);
      color: var(--text);
      transform: translateY(-1px);
    }
    .filter-btn.active {
      background: linear-gradient(135deg, var(--accent), #8b5cf6);
      color: #fff;
      border-color: transparent;
      box-shadow: 0 4px 15px var(--accent-glow);
    }

    /* Grid */
    .grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
      gap: 1rem;
    }

    /* Card */
    .card {
      position: relative;
      display: flex;
      gap: 0.85rem;
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: var(--radius);
      padding: 1.15rem;
      color: var(--text);
      transition: all 0.35s cubic-bezier(0.34, 1.56, 0.64, 1);
      backdrop-filter: blur(12px);
      overflow: hidden;
    }
    .card::before {
      content: '';
      position: absolute;
      inset: 0;
      border-radius: inherit;
      background: radial-gradient(circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(255,255,255,0.06), transparent 60%);
      opacity: 0;
      transition: opacity 0.3s;
      pointer-events: none;
    }
    .card:hover::before { opacity: 1; }
    .card:hover {
      border-color: var(--border-hover);
      transform: translateY(-4px);
      box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3), 0 0 30px var(--accent-glow);
      color: var(--text);
    }
    .card-icon {
      font-size: 2rem;
      flex-shrink: 0;
      width: 44px;
      height: 44px;
      display: flex;
      align-items: center;
      justify-content: center;
      background: rgba(255,255,255,0.04);
      border-radius: 12px;
      transition: transform 0.3s;
    }
    .card:hover .card-icon {
      transform: scale(1.15) rotate(-5deg);
    }
    .card-body { flex: 1; min-width: 0; }
    .card-body h3 {
      font-size: 0.9rem;
      font-weight: 600;
      margin-bottom: 0.2rem;
    }
    .card-body p {
      font-size: 0.78rem;
      color: var(--text-muted);
      margin-bottom: 0.5rem;
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
      line-height: 1.5;
    }
    .card-tag {
      display: inline-block;
      font-size: 0.65rem;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      background: linear-gradient(135deg, rgba(110, 86, 207, 0.15), rgba(0, 212, 170, 0.1));
      color: var(--accent-light);
      padding: 0.2rem 0.6rem;
      border-radius: 6px;
      border: 1px solid rgba(110, 86, 207, 0.2);
    }

    /* Card appear animation */
    .card, .post-preview {
      animation: cardIn 0.5s ease backwards;
    }
    @keyframes cardIn {
      from { opacity: 0; transform: translateY(20px); }
      to { opacity: 1; transform: translateY(0); }
    }

    /* Footer */
    footer {
      text-align: center; padding: 2.5rem 1rem;
      color: var(--text-muted); font-size: 0.8rem;
      border-top: 1px solid var(--border); backdrop-filter: blur(10px);
    }
    footer a { color: var(--accent-light); }

    /* Scroll bar */
    ::-webkit-scrollbar { width: 8px; }
    ::-webkit-scrollbar-track { background: transparent; }
    ::-webkit-scrollbar-thumb {
      background: rgba(255,255,255,0.1);
      border-radius: 4px;
    }
    ::-webkit-scrollbar-thumb:hover { background: rgba(255,255,255,0.2); }

    /* Blog preview on homepage */
    .blog-preview {
      max-width: 1040px; margin: 0 auto;
      padding: 0 1.5rem 3rem;
    }
    .section-header {
      display: flex; align-items: center; gap: 0.75rem;
      margin-bottom: 1.25rem;
    }
    .section-header h2 { font-size: 1.35rem; font-weight: 700; }
    .section-line {
      flex: 1; height: 1px;
      background: linear-gradient(to right, var(--border), transparent);
    }
    .view-all {
      color: var(--accent-light); font-size: 0.85rem; font-weight: 500;
      padding: 0.35rem 0.5rem; border-radius: 6px;
      transition: all 0.25s;
    }
    .view-all:hover {
      color: var(--cyan); background: rgba(0,212,170,0.06);
    }
    .grid-preview {
      grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
      gap: 1.25rem;
    }
    .post-preview {
      background: var(--surface); border: 1px solid var(--border);
      border-radius: var(--radius); padding: 1.25rem;
      transition: all 0.35s cubic-bezier(0.34, 1.56, 0.64, 1);
      backdrop-filter: blur(12px); position: relative; overflow: hidden;
    }
    .post-preview::before {
      content: ''; position: absolute; inset: 0;
      border-radius: inherit;
      background: radial-gradient(circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(255,255,255,0.06), transparent 60%);
      opacity: 0; transition: opacity 0.3s; pointer-events: none;
    }
    .post-preview:hover::before { opacity: 1; }
    .post-preview:hover {
      border-color: var(--border-hover);
      transform: translateY(-3px);
      box-shadow: 0 15px 35px rgba(0,0,0,0.25), 0 0 25px var(--accent-glow);
    }
    .post-preview h3 {
      font-size: 0.95rem; font-weight: 600; margin-bottom: 0.35rem;
      color: var(--text);
    }
    .post-preview h3:hover { color: var(--accent-light); }

    @media (max-width: 640px) {
      nav { padding: 1rem 1rem 0; }
      .nav-brand, .nav-link { font-size: 0.9rem; }
      .hero { padding: 3rem 1rem 1.5rem; }
      .hero h1 { font-size: 1.75rem; }
      .avatar { width: 88px; height: 88px; }
      .grid, .grid-preview { grid-template-columns: 1fr; }
      .social-links { gap: 0.4rem; }
      .social-link { padding: 0.35rem 0.7rem; font-size: 0.75rem; }
    }
  </style>${extraCSS ? '\n  <style>\n' + extraCSS + '\n  </style>' : ''}
</head>
<body>
  <div class="bg-mesh"><div class="bg-orb"></div></div>
  <div class="bg-noise"></div>
  ${body}
  <script>
    // Card & post spotlight effect
    document.querySelectorAll('.card, .post-preview').forEach((el, i) => {
      el.style.animationDelay = (i * 0.06) + 's';
      el.addEventListener('mousemove', e => {
        const rect = el.getBoundingClientRect();
        el.style.setProperty('--mouse-x', ((e.clientX - rect.left) / rect.width * 100) + '%');
        el.style.setProperty('--mouse-y', ((e.clientY - rect.top) / rect.height * 100) + '%');
      });
    });
  </script>
</body>
</html>`;
}
