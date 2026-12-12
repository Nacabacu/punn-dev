import fs from 'node:fs';
import path from 'node:path';
import { cache } from 'react';

import matter from 'gray-matter';

import { slugify } from './slug';
import type { Post, PostFrontmatter, PostMeta, Project, Tag, TagCount } from './types';

export const CONTENT_DIR = path.join(process.cwd(), 'content');
export const POSTS_DIR = path.join(CONTENT_DIR, 'posts');
const PROJECTS_FILE = path.join(CONTENT_DIR, 'projects.json');

const WORDS_PER_MINUTE = 200;
const showDrafts = process.env.NODE_ENV === 'development';

const toTag = (name: string): Tag => ({ name, slug: slugify(name) });

const readingMinutes = (body: string) =>
  Math.max(1, Math.round(body.split(/\s+/).filter(Boolean).length / WORDS_PER_MINUTE));

/** First plain paragraph of the body, used when a post has no excerpt. */
const fallbackExcerpt = (body: string) => {
  const paragraph = body
    .split(/\n{2,}/)
    .map((block) => block.trim())
    .find((block) => block && !/^(#|```|>|-|\d+\.|!\[|<)/.test(block));
  if (!paragraph) return '';
  const plain = paragraph.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/[`*_~]/g, '');
  return plain.length > 200 ? `${plain.slice(0, 197).trimEnd()}...` : plain;
};

const assertFrontmatter = (slug: string, data: Record<string, unknown>): PostFrontmatter => {
  const errors: string[] = [];
  if (typeof data.title !== 'string' || !data.title) errors.push('`title` is required');
  const publishedAt =
    data.publishedAt instanceof Date ? data.publishedAt.toISOString() : data.publishedAt;
  if (typeof publishedAt !== 'string' || Number.isNaN(Date.parse(publishedAt))) {
    errors.push('`publishedAt` must be an ISO date');
  }
  if (data.tags !== undefined && !Array.isArray(data.tags)) errors.push('`tags` must be a list');
  if (errors.length)
    throw new Error(`Invalid frontmatter in content/posts/${slug}.md: ${errors.join(', ')}`);
  return { ...(data as unknown as PostFrontmatter), publishedAt: publishedAt as string };
};

export const parsePost = (slug: string, source: string): Post => {
  const { data, content } = matter(source);
  const fm = assertFrontmatter(slug, data);
  const body = content.trim();
  return {
    slug,
    title: fm.title,
    ogTitle: fm.ogTitle,
    publishedAt: fm.publishedAt,
    excerpt: fm.excerpt?.trim() || fallbackExcerpt(body),
    tags: (fm.tags ?? []).map(String).map(toTag),
    draft: fm.draft === true,
    readingMinutes: readingMinutes(body),
    body,
  };
};

const loadAllPosts = cache((): Post[] => {
  if (!fs.existsSync(POSTS_DIR)) return [];
  return fs
    .readdirSync(POSTS_DIR)
    .filter((file) => file.endsWith('.md'))
    .map((file) =>
      parsePost(file.replace(/\.md$/, ''), fs.readFileSync(path.join(POSTS_DIR, file), 'utf8')),
    )
    .filter((post) => showDrafts || !post.draft)
    .sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt));
});

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const toMeta = ({ body, ...meta }: Post): PostMeta => meta;

export const getAllPosts = (): PostMeta[] => loadAllPosts().map(toMeta);

export const getPost = (slug: string): Post | undefined =>
  loadAllPosts().find((post) => post.slug === slug);

export const getPostsByTag = (tagSlug: string): PostMeta[] =>
  getAllPosts().filter((post) => post.tags.some((tag) => tag.slug === tagSlug));

export const getAllTags = (): TagCount[] => {
  const counts = new Map<string, TagCount>();
  for (const post of getAllPosts()) {
    for (const tag of post.tags) {
      const entry = counts.get(tag.slug) ?? { ...tag, postCount: 0 };
      entry.postCount += 1;
      counts.set(tag.slug, entry);
    }
  }
  return [...counts.values()].sort(
    (a, b) => b.postCount - a.postCount || a.name.localeCompare(b.name),
  );
};

export const getTag = (tagSlug: string): Tag | undefined =>
  getAllTags().find((tag) => tag.slug === tagSlug);

export const getAllProjects = cache((): Project[] =>
  fs.existsSync(PROJECTS_FILE) ? JSON.parse(fs.readFileSync(PROJECTS_FILE, 'utf8')) : [],
);

/** Newer and older neighbours of a post, for "next / previous" links. */
export const getAdjacentPosts = (slug: string): { newer?: PostMeta; older?: PostMeta } => {
  const posts = getAllPosts();
  const index = posts.findIndex((post) => post.slug === slug);
  if (index === -1) return {};
  return { newer: posts[index - 1], older: posts[index + 1] };
};
