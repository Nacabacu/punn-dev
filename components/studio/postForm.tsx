'use client';

import Link from 'next/link';
import { useRef, useState, useTransition, type FormEvent, type ReactNode } from 'react';

import { savePost } from '@/app/(studio)/studio/actions';
import { slugify } from '@/lib/blog/slug';
import type { EditablePost } from '@/lib/blog/writer';

import BodyEditor from './bodyEditor';
import LivePreview from './livePreview';

interface Props {
  initialPost: EditablePost;
  /** Server-rendered preview of `initialPost.body`. */
  initialPreview: ReactNode;
  mode: 'create' | 'update';
}

type Status = { type: 'success' | 'error'; text: string } | null;

const inputClass =
  'w-full rounded-md border border-border bg-surface px-3 py-2 text-sm outline-none focus:border-accent disabled:opacity-60';

/** ISO string -> value for <input type="datetime-local"> in the browser's time zone. */
const toLocalInput = (iso: string) => {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return '';
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
};

const Field = ({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: string;
  children: ReactNode;
}) => (
  <label className="flex flex-col gap-1 text-sm">
    <span className="font-medium">{label}</span>
    {children}
    {hint && <span className="text-muted text-xs">{hint}</span>}
  </label>
);

const PostForm = ({ initialPost, initialPreview, mode: initialMode }: Props) => {
  const [mode, setMode] = useState(initialMode);
  const [post, setPost] = useState(initialPost);
  const [slugEdited, setSlugEdited] = useState(false);
  const [tagsText, setTagsText] = useState(initialPost.tags.join(', '));
  const [publishedLocal, setPublishedLocal] = useState(() => toLocalInput(initialPost.publishedAt));
  // Last saved timestamp, so an untouched date is written back exactly (no git churn).
  const [savedPublishedAt, setSavedPublishedAt] = useState(initialPost.publishedAt);
  const [status, setStatus] = useState<Status>(null);
  const [saving, startSaving] = useTransition();
  const formRef = useRef<HTMLFormElement>(null);

  const isNew = mode === 'create';
  const update = (patch: Partial<EditablePost>) => setPost((prev) => ({ ...prev, ...patch }));

  const handleTitle = (title: string) =>
    update(isNew && !slugEdited ? { title, slug: slugify(title) } : { title });

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const publishedAt =
      publishedLocal === toLocalInput(savedPublishedAt)
        ? savedPublishedAt
        : publishedLocal && new Date(publishedLocal).toISOString();
    const tags = tagsText
      .split(',')
      .map((tag) => tag.trim())
      .filter(Boolean);

    startSaving(async () => {
      const result = await savePost({ ...post, publishedAt, tags }, mode);
      if (!result.ok) {
        setStatus({ type: 'error', text: result.error });
        return;
      }
      setStatus({ type: 'success', text: `Saved content/posts/${result.slug}.md` });
      setSavedPublishedAt(publishedAt);
      if (isNew) {
        setMode('update');
        window.history.replaceState(null, '', `/studio/${result.slug}`);
      }
    });
  };

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      onKeyDown={(event) => {
        if ((event.metaKey || event.ctrlKey) && event.key === 's') {
          event.preventDefault();
          formRef.current?.requestSubmit();
        }
      }}
      className="flex flex-col gap-6"
    >
      <div className="flex flex-wrap items-center gap-4">
        <h1 className="mr-auto text-2xl font-bold">{isNew ? 'New post' : 'Edit post'}</h1>
        {status && (
          <p
            role="status"
            className={
              status.type === 'success'
                ? 'text-sm text-green-700 dark:text-green-400'
                : 'text-sm text-red-600 dark:text-red-400'
            }
          >
            {status.text}
          </p>
        )}
        {!isNew && (
          <Link
            href={`/blog/${post.slug}`}
            target="_blank"
            className="text-link text-sm hover:underline"
          >
            View on site
          </Link>
        )}
        <button
          type="submit"
          disabled={saving}
          className="bg-accent text-accent-fg rounded-md px-4 py-2 text-sm font-medium disabled:opacity-60"
        >
          {saving ? 'Saving...' : 'Save'}
        </button>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Field label="Title">
          <input
            className={inputClass}
            value={post.title}
            onChange={(event) => handleTitle(event.target.value)}
            required
          />
        </Field>
        <Field
          label="Slug"
          hint={isNew ? `content/posts/${post.slug || '<slug>'}.md` : 'Fixed after creation.'}
        >
          <input
            className={`${inputClass} font-mono`}
            value={post.slug}
            onChange={(event) => {
              setSlugEdited(true);
              update({ slug: event.target.value });
            }}
            disabled={!isNew}
            pattern="[a-z0-9]+(-[a-z0-9]+)*"
            required
          />
        </Field>
        <Field label="OG title" hint="Optional. Used on the social card image.">
          <input
            className={inputClass}
            value={post.ogTitle}
            onChange={(event) => update({ ogTitle: event.target.value })}
          />
        </Field>
        <Field label="Published at">
          <input
            type="datetime-local"
            className={inputClass}
            value={publishedLocal}
            onChange={(event) => setPublishedLocal(event.target.value)}
            required
            suppressHydrationWarning
          />
        </Field>
        <Field label="Excerpt" hint="Optional. Defaults to the first paragraph.">
          <textarea
            className={`${inputClass} resize-y`}
            rows={2}
            value={post.excerpt}
            onChange={(event) => update({ excerpt: event.target.value })}
          />
        </Field>
        <div className="flex flex-col gap-4">
          <Field label="Tags" hint="Comma-separated, e.g. Web APIs, Next.js">
            <input
              className={inputClass}
              value={tagsText}
              onChange={(event) => setTagsText(event.target.value)}
            />
          </Field>
          <label className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={post.draft}
              onChange={(event) => update({ draft: event.target.checked })}
              className="accent-accent size-4"
            />
            Draft (only visible in development)
          </label>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <BodyEditor value={post.body} onChange={(body) => update({ body })} slug={post.slug} />
        <LivePreview title={post.title} markdown={post.body} initialContent={initialPreview} />
      </div>
    </form>
  );
};

export default PostForm;
