'use server';

import { renderMarkdown } from '@/lib/blog/render';
import { assertDev, saveImage, writePost, type EditablePost } from '@/lib/blog/writer';

export type ActionResult<T = object> = ({ ok: true } & T) | { ok: false; error: string };

const errorMessage = (error: unknown) =>
  error instanceof Error ? error.message : 'Something went wrong.';

/** Renders markdown with the same pipeline as `/blog/<slug>`. */
export const previewMarkdown = async (markdown: string) => {
  assertDev();
  if (typeof markdown !== 'string') throw new Error('Expected markdown text.');
  return renderMarkdown(markdown);
};

/** Input comes from the client, so check every field's type before writing. */
const toEditablePost = (input: unknown): EditablePost => {
  const value = (input ?? {}) as Record<string, unknown>;
  const str = (key: string) => {
    if (typeof value[key] !== 'string') throw new Error(`\`${key}\` must be text.`);
    return value[key] as string;
  };
  const tags = value.tags;
  if (!Array.isArray(tags) || !tags.every((tag) => typeof tag === 'string')) {
    throw new Error('`tags` must be a list of text.');
  }
  return {
    slug: str('slug'),
    title: str('title'),
    ogTitle: str('ogTitle'),
    publishedAt: str('publishedAt'),
    excerpt: str('excerpt'),
    tags,
    draft: value.draft === true,
    body: str('body'),
  };
};

export const savePost = async (
  input: EditablePost,
  mode: 'create' | 'update',
): Promise<ActionResult<{ slug: string }>> => {
  assertDev();
  try {
    if (mode !== 'create' && mode !== 'update') throw new Error('Invalid save mode.');
    const post = toEditablePost(input);
    // `/studio/new` is the editor route, so a post named "new" could never be opened again.
    if (post.slug === 'new') throw new Error('The slug "new" is reserved by the studio.');
    writePost(post, mode);
    return { ok: true, slug: post.slug };
  } catch (error) {
    return { ok: false, error: errorMessage(error) };
  }
};

export const uploadImage = async (
  formData: FormData,
): Promise<ActionResult<{ url: string; alt: string }>> => {
  assertDev();
  try {
    const slug = formData.get('slug');
    const file = formData.get('file');
    if (typeof slug !== 'string') throw new Error('Missing slug.');
    if (!(file instanceof File)) throw new Error('Missing file.');
    return { ok: true, ...(await saveImage(slug, file)) };
  } catch (error) {
    return { ok: false, error: errorMessage(error) };
  }
};
