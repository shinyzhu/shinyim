#!/usr/bin/env node
/**
 * Blog Compiler — compiles .md files in src/data/blog/posts/ into
 * a typed TypeScript module (src/data/generated-posts.ts).
 *
 * Usage: node scripts/compile-blog.mjs [--watch]
 */

import { readFileSync, writeFileSync, readdirSync, statSync } from "fs";
import { join, basename } from "path";

const BLOG_DIR = join(process.cwd(), "src", "data", "blog", "posts");
const OUTPUT_FILE = join(process.cwd(), "src", "data", "generated-posts.ts");

// ── Minimal Markdown parser ─────────────────────────────────────────────

function inlineFormat(text) {
  text = text.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
  text = text.replace(/\*(.+?)\*/g, "<em>$1</em>");
  text = text.replace(/`([^`]+)`/g, '<code class="blog-inline-code">$1</code>');
  text = text.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>');
  text = text.replace(/!\[([^\]]*)\]\(([^)]+)\)/g, '<img src="$2" alt="$1" loading="lazy">');
  return text;
}

function escapeHtml(str) {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function renderMarkdown(md) {
  const lines = md.split("\n");
  const htmlLines = [];
  let inList = false;
  let inCodeBlock = false;
  const codeContent = [];

  for (let i = 0; i < lines.length; i++) {
    var line = lines[i];

    if (line.startsWith("```")) {
      if (inCodeBlock) {
        htmlLines.push("<pre><code class=\"blog-code\">" + escapeHtml(codeContent.join("\n")) + "</code></pre>");
        codeContent.length = 0;
        inCodeBlock = false;
      } else {
        if (inList) { htmlLines.push("</ul>"); inList = false; }
        inCodeBlock = true;
      }
      continue;
    }
    if (inCodeBlock) {
      codeContent.push(line);
      continue;
    }

    var headingMatch = line.match(/^(#{1,6})\s+(.+)$/);
    if (headingMatch) {
      if (inList) { htmlLines.push("</ul>"); inList = false; }
      htmlLines.push("<h" + headingMatch[1].length + ">" + inlineFormat(headingMatch[2]) + "</h" + headingMatch[1].length + ">");
      continue;
    }

    if (line.trim() === "") {
      if (inList) { htmlLines.push("</ul>"); inList = false; }
      continue;
    }

    var liMatch = line.match(/^[-*]\s+(.+)$/);
    if (liMatch) {
      if (!inList) { htmlLines.push("<ul>"); inList = true; }
      htmlLines.push("<li>" + inlineFormat(liMatch[1]) + "</li>");
      continue;
    }

    var olMatch = line.match(/^\d+\.\s+(.+)$/);
    if (olMatch) {
      if (!inList) { htmlLines.push("<ol>"); inList = true; }
      htmlLines.push("<li>" + inlineFormat(olMatch[1]) + "</li>");
      continue;
    }

    var bqMatch = line.match(/^>\s?(.*)$/);
    if (bqMatch) {
      if (inList) { htmlLines.push("</ul>"); inList = false; }
      htmlLines.push("<blockquote>" + inlineFormat(bqMatch[1]) + "</blockquote>");
      continue;
    }

    if (/^(-{3}|_{3}|\*{3})$/.test(line.trim())) {
      if (inList) { htmlLines.push("</ul>"); inList = false; }
      htmlLines.push("<hr>");
      continue;
    }

    if (inList) { htmlLines.push("</ul>"); inList = false; }
    htmlLines.push("<p>" + inlineFormat(line) + "</p>");
  }

  if (inList) htmlLines.push("</ul>");
  if (inCodeBlock && codeContent.length > 0) {
    htmlLines.push("<pre><code class=\"blog-code\">" + escapeHtml(codeContent.join("\n")) + "</code></pre>");
  }

  return htmlLines.join("\n");
}

// ── Frontmatter parser ──────────────────────────────────────────────────

function parseFrontmatter(raw) {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  if (!match) return { meta: {}, content: raw };

  const fmLines = match[1].split("\n").filter((l) => l.trim());
  const meta = {};

  let currentListKey = null;
  const currentListItems = [];

  const flushList = () => {
    if (currentListKey && currentListItems.length > 0) {
      meta[currentListKey] = [...currentListItems];
    }
    currentListKey = null;
    currentListItems.length = 0;
  };

  for (const line of fmLines) {
    // Check for block-list item "- ...", even if no colon
    if (currentListKey !== null) {
      const dashItemMatch = line.match(/^\s*-\s+(.+)$/);
      if (dashItemMatch) {
        currentListItems.push(dashItemMatch[1]);
        continue;
      }
      // Not a list item → end of block list
      flushList();
      // Fall through to key:value handling below
    }

    // Look for "key: value"
    const idx = line.indexOf(":");
    if (idx === -1) continue;

    const key = line.slice(0, idx).trim();
    const valAfterColon = line.slice(idx + 1).trim();

    if (key === "") continue;

    // Inline YAML list: tags: [A, B, C]
    if (valAfterColon !== "") {
      const inlineListMatch = valAfterColon.match(/^\[(.+)\]$/);
      if (inlineListMatch) {
        meta[key] = inlineListMatch[1]
          .split(",")
          .map((t) => t.trim())
          .filter(Boolean);
        flushList();
        continue;
      }

      // Plain key: value
      meta[key] = valAfterColon;
      continue;
    }

    // Block-list start: "tags:" with nothing after colon
    flushList();
    currentListKey = key;
  }

  flushList();

  return { meta, content: match[2] ?? "" };
}

// ── Collect all .md files ───────────────────────────────────────────────

function collectMdFiles(dir) {
  const entries = readdirSync(dir);
  const files = [];
  for (const entry of entries) {
    const fullPath = join(dir, entry);
    const st = statSync(fullPath);
    if (st.isDirectory()) {
      files.push(...collectMdFiles(fullPath));
    } else if (entry.endsWith(".md")) {
      files.push(fullPath);
    }
  }
  return files.sort();
}

// ── Compile ─────────────────────────────────────────────────────────────

function jsonEscape(s) {
  return JSON.stringify(s);
}

function compile() {
  console.log("📦 Compiling blog posts from " + BLOG_DIR);

  const mdFiles = collectMdFiles(BLOG_DIR);
  if (mdFiles.length === 0) {
    console.warn("⚠️  No .md files found in blog/posts directory.");
    return;
  }

  const postEntries = [];

  for (const filePath of mdFiles) {
    const raw = readFileSync(filePath, "utf-8");
    const { meta, content } = parseFrontmatter(raw);
    const slug = basename(filePath, ".md");
    const html = renderMarkdown(content);

    const tagsArr = meta.tags ?? [];

    const entry = [
      "  {",
      '    slug: "' + slug + '",',
      '    title: ' + jsonEscape(meta.title ?? slug) + ",",
      '    summary: ' + jsonEscape(meta.summary ?? "") + ",",
      '    date: "' + (meta.date ?? "") + '",',
      '    tags: ' + JSON.stringify(tagsArr) + ",",
      '    cover: ' + (meta.cover ? jsonEscape(meta.cover) : "undefined") + ",",
      '    readingTime: ' + (meta.readingTime ?? 0) + ",",
      '    content: ' + jsonEscape(html),
      "  },",
    ].join("\n");

    postEntries.push(entry);
  }

  const output = [
    "// GENERATED FILE — do not edit manually.",
    "// Regenerate: npx mts scripts/compile-blog.mjs",
    "",
    "export interface GeneratedPost {",
    "  slug: string;",
    "  title: string;",
    "  summary: string;",
    "  date: string;",
    "  tags: string[];",
    "  cover?: string;",
    "  readingTime?: number;",
    "  content: string;",
    "}",
    "",
    "export const posts: GeneratedPost[] = [",
    ...postEntries,
    "];",
    "",
    "export function getSortedPosts(): GeneratedPost[] {",
    "  return [...posts].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());",
    "}",
    "",
    "export function getAllTags(): string[] {",
    "  const tagSet = new Set<string>();",
    "  posts.forEach((p) => p.tags.forEach((t) => tagSet.add(t)));",
    "  return [...tagSet].sort();",
    "}",
    "",
  ].join("\n");

  writeFileSync(OUTPUT_FILE, output, "utf-8");
  console.log("✅ Wrote " + mdFiles.length + " post(s) → generated-posts.ts");
}

// ── Main ────────────────────────────────────────────────────────────────

var watchMode = process.argv.includes("--watch");
compile();

if (watchMode) {
  import("fs").then(({ watch }) => {
    console.log("👀 Watching for changes…");
    watch(join(BLOG_DIR), { recursive: true }, (_event, filename) => {
      if ((filename || "").endsWith(".md")) {
        console.log("✏️  Change detected — recompiling…");
        compile();
      }
    });
  });
}
