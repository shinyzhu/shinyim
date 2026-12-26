export interface BlogPost {
  slug: string;
  title: string;
  summary: string;
  date: string; // ISO date string YYYY-MM-DD
  tags: string[];
  cover?: string; // optional cover image URL or gradient color
  readingTime?: number; // estimated minutes
}

export interface BlogPostWithContent extends BlogPost {
  content: string; // rendered HTML
  rawMarkdown?: string;
}
