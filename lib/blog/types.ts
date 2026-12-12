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

/**
 * An image path. `{theme}` in it is replaced with `light` or `dark`, for screenshots taken in both
 * themes, e.g. `/images/projects/yakuta/{theme}-song.jpg`.
 */
export type ThemedSrc = string;

interface ProjectBase {
  name: string;
  description: string;
  image: ThemedSrc;
}

/** Live and open source: the card links out to the site and the repo. */
export interface PublicProject extends ProjectBase {
  visibility: 'public';
  url: string;
  githubUrl: string;
  /** This site itself: "visiting" it from its own card opens a joke dialog instead. */
  isThisSite?: boolean;
}

/** Closed source: the card describes it, with no links. */
export interface PrivateProject extends ProjectBase {
  visibility: 'private';
}

export type Project = PublicProject | PrivateProject;
