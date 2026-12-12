/**
 * File-writing helpers for the local studio (`/studio`). Server-side only, development only.
 * Every path is resolved and checked to stay inside `content/posts` or `public/images/blog`.
 */
import fs from 'node:fs';
import path from 'node:path';

import matter from 'gray-matter';

import { POSTS_DIR } from './content';
import { slugify } from './slug';

export const IMAGES_DIR = path.join(process.cwd(), 'public', 'images', 'blog');
export const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
export const MAX_IMAGE_BYTES = 10 * 1024 * 1024;

/** MIME type -> file extension for the image types the studio accepts. */
const IMAGE_TYPES: Record<string, string> = {
  'image/png': 'png',
  'image/jpeg': 'jpg',
  'image/gif': 'gif',
  'image/webp': 'webp',
  'image/avif': 'avif',
  'image/svg+xml': 'svg',
};

/** A post as edited in the studio: raw frontmatter values, no derived fields. */
export interface EditablePost {
  slug: string;
  title: string;
  ogTitle: string;
  publishedAt: string;
  excerpt: string;
  tags: string[];
  draft: boolean;
  body: string;
}

export const isDev = () => process.env.NODE_ENV === 'development';

export const assertDev = () => {
  if (!isDev()) throw new Error('The studio is only available in development.');
};

export const isValidSlug = (slug: unknown): slug is string =>
  typeof slug === 'string' && slug.length <= 200 && SLUG_PATTERN.test(slug);

/** Joins `segments` onto `root` and throws if the result escapes `root`. */
const resolveInside = (root: string, ...segments: string[]) => {
  const resolved = path.resolve(root, ...segments);
  if (!resolved.startsWith(root + path.sep)) throw new Error('Path escapes the content folder.');
  return resolved;
};

const postPath = (slug: string) => {
  if (!isValidSlug(slug)) throw new Error(`Invalid slug "${slug}".`);
  return resolveInside(POSTS_DIR, `${slug}.md`);
};

export const postExists = (slug: string) => fs.existsSync(postPath(slug));

/** Reads a post's raw frontmatter and body for editing (excerpt is not auto-filled). */
export const readEditablePost = (slug: string): EditablePost | undefined => {
  if (!isValidSlug(slug)) return undefined;
  const file = postPath(slug);
  if (!fs.existsSync(file)) return undefined;

  const { data, content } = matter(fs.readFileSync(file, 'utf8'));
  const str = (value: unknown) => (typeof value === 'string' ? value : '');
  const publishedAt =
    data.publishedAt instanceof Date ? data.publishedAt.toISOString() : str(data.publishedAt);
  return {
    slug,
    title: str(data.title),
    ogTitle: str(data.ogTitle),
    publishedAt,
    excerpt: str(data.excerpt),
    tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
    draft: data.draft === true,
    body: content.replace(/^\n+/, '').trimEnd(),
  };
};

/** Frontmatter in a fixed key order, without empty optional fields. */
export const serializePost = (post: EditablePost) => {
  const data: Record<string, unknown> = { title: post.title.trim() };
  if (post.ogTitle.trim()) data.ogTitle = post.ogTitle.trim();
  data.publishedAt = new Date(post.publishedAt).toISOString();
  if (post.excerpt.trim()) data.excerpt = post.excerpt.trim();
  const tags = post.tags.map((tag) => tag.trim()).filter(Boolean);
  if (tags.length) data.tags = tags;
  if (post.draft) data.draft = true;
  return matter.stringify(`\n${post.body.trim()}\n`, data);
};

/** Throws a readable error if the post is not something we can write. */
const validatePost = (post: EditablePost) => {
  if (!isValidSlug(post.slug)) {
    throw new Error('Slug must be lowercase letters, numbers and single dashes.');
  }
  if (!post.title.trim()) throw new Error('Title is required.');
  if (Number.isNaN(Date.parse(post.publishedAt))) throw new Error('Publish date is invalid.');
};

/**
 * Writes `content/posts/<slug>.md`.
 * `create` refuses to replace an existing file; otherwise the file must already exist.
 */
export const writePost = (post: EditablePost, mode: 'create' | 'update') => {
  validatePost(post);
  const file = postPath(post.slug);
  const source = serializePost(post);
  fs.mkdirSync(POSTS_DIR, { recursive: true });
  if (mode === 'create') {
    try {
      fs.writeFileSync(file, source, { flag: 'wx' });
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code === 'EEXIST') {
        throw new Error(`content/posts/${post.slug}.md already exists.`);
      }
      throw error;
    }
  } else {
    if (!fs.existsSync(file)) throw new Error(`content/posts/${post.slug}.md does not exist.`);
    fs.writeFileSync(file, source);
  }
};

/**
 * Saves an uploaded image to `public/images/blog/<slug>/<name>.<ext>` without overwriting
 * (adds `-1`, `-2`, ... on clashes). Returns the public URL and a default alt text.
 */
export const saveImage = async (slug: string, file: File) => {
  if (!isValidSlug(slug)) throw new Error('Set a valid slug before uploading images.');
  const ext = IMAGE_TYPES[file.type];
  if (!ext) throw new Error(`Unsupported file type "${file.type || 'unknown'}".`);
  if (file.size > MAX_IMAGE_BYTES) throw new Error('Images must be 10 MB or smaller.');

  const dir = resolveInside(IMAGES_DIR, slug);
  fs.mkdirSync(dir, { recursive: true });

  const base = slugify(path.parse(file.name).name).slice(0, 80) || 'image';
  const bytes = Buffer.from(await file.arrayBuffer());
  for (let i = 0; i < 1000; i++) {
    const name = i === 0 ? `${base}.${ext}` : `${base}-${i}.${ext}`;
    try {
      fs.writeFileSync(resolveInside(dir, name), bytes, { flag: 'wx' });
      return { url: `/images/blog/${slug}/${name}`, alt: base.replace(/-/g, ' ') };
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code !== 'EEXIST') throw error;
    }
  }
  throw new Error('Could not find a free file name.');
};
