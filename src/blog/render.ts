/** Simple markdown-to-HTML renderer using only built-in JS (no deps). */

export function renderMarkdown(md: string): string {
  const lines = md.split("\n");
  const htmlLines: string[] = [];
  let inList = false;
  let inCodeBlock = false;
  const codeContent: string[] = [];
  const lineItems: string[] = lines; // typed as non-undefined

  lineItems.forEach((line) => {
    // Code blocks
    if (line.startsWith("```")) {
      if (inCodeBlock) {
        htmlLines.push(`<pre><code class="blog-code">${escapeHtml(codeContent.join("\n"))}</code></pre>`);
        codeContent.length = 0;
        inCodeBlock = false;
      } else {
        if (inList) { htmlLines.push("</ul>"); inList = false; }
        inCodeBlock = true;
      }
      return;
    }
    if (inCodeBlock) {
      codeContent.push(line);
      return;
    }

    // Headings
    const headingMatch = line.match(/^(#{1,6})\s+(.+)$/);
    if (headingMatch) {
      if (inList) { htmlLines.push("</ul>"); inList = false; }
      const level = headingMatch[1]?.length ?? 2;
      const text = inlineFormat(headingMatch[2] ?? "");
      htmlLines.push(`<h${level}>${text}</h${level}>`);
      return;
    }

    // Empty line
    if (line.trim() === "") {
      if (inList) { htmlLines.push("</ul>"); inList = false; }
      return;
    }

    // Unordered list items
    const liMatch = line.match(/^[-*]\s+(.+)$/);
    if (liMatch) {
      if (!inList) { htmlLines.push("<ul>"); inList = true; }
      htmlLines.push(`<li>${inlineFormat(liMatch[1] ?? "")}</li>`);
      return;
    }

    // Ordered list items
    const olMatch = line.match(/^\d+\.\s+(.+)$/);
    if (olMatch) {
      if (!inList) { htmlLines.push("<ol>"); inList = true; }
      htmlLines.push(`<li>${inlineFormat(olMatch[1] ?? "")}</li>`);
      return;
    }

    // Blockquote
    const bqMatch = line.match(/^>\s?(.*)$/);
    if (bqMatch) {
      if (inList) { htmlLines.push("</ul>"); inList = false; }
      htmlLines.push(`<blockquote>${inlineFormat(bqMatch[1] ?? "")}</blockquote>`);
      return;
    }

    // Horizontal rule
    if (/^(-{3}|_{3}|\*{3})$/.test(line.trim())) {
      if (inList) { htmlLines.push("</ul>"); inList = false; }
      htmlLines.push("<hr>");
      return;
    }

    // Paragraph
    if (inList) { htmlLines.push("</ul>"); inList = false; }
    htmlLines.push(`<p>${inlineFormat(line)}</p>`);
  });

  if (inList) htmlLines.push("</ul>");
  if (inCodeBlock && codeContent.length > 0) {
    htmlLines.push(`<pre><code class="blog-code">${escapeHtml(codeContent.join("\n"))}</code></pre>`);
  }

  return htmlLines.join("\n");
}

function inlineFormat(text: string): string {
  text = text.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
  text = text.replace(/\*(.+?)\*/g, "<em>$1</em>");
  text = text.replace(/`([^`]+)`/g, '<code class="blog-inline-code">$1</code>');
  text = text.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>');
  text = text.replace(/!\[([^\]]*)\]\(([^)]+)\)/g, '<img src="$2" alt="$1" loading="lazy">');
  return text;
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
