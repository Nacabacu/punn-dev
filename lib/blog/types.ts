export interface Tag {
  name: string;
  slug: string;
}

export interface TagCount extends Tag {
  postCount: number;
}

/** Frontmatter as written in `content/posts/<slug>.md`. */
export interface PostFrontmatter {
  title: string;
  /** Longer title for the OG image / social cards. Falls back to `title`. */
  ogTitle?: string;
  publishedAt: string;
  excerpt?: string;
  tags?: string[];
  /** Drafts render in development only. */
  draft?: boolean;
}

export interface PostMeta {
  slug: string;
  title: string;
  ogTitle?: string;
  publishedAt: string;
  excerpt: string;
  tags: Tag[];
  draft: boolean;
  readingMinutes: number;
}

export interface Post extends PostMeta {
  /** Raw markdown body (frontmatter stripped). Render it with `renderMarkdown`. */
  body: string;
}

export interface Project {
  name: string;
  description: string;
  url: string;
  githubUrl: string;
  image: string;
}
