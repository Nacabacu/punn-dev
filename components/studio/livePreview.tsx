'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';

import { previewMarkdown } from '@/app/(studio)/studio/actions';

const DEBOUNCE_MS = 400;

interface Props {
  title: string;
  markdown: string;
  /** Server-rendered preview of the initial markdown, shown until the first edit. */
  initialContent: ReactNode;
}

/** Renders the markdown on the server with the real blog pipeline, debounced while typing. */
const LivePreview = ({ title, markdown, initialContent }: Props) => {
  const [content, setContent] = useState<ReactNode>(initialContent);
  const renderedMarkdown = useRef(markdown);
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  useEffect(() => {
    if (markdown === renderedMarkdown.current) return;
    let cancelled = false;
    const timer = setTimeout(async () => {
      setPending(true);
      try {
        const rendered = await previewMarkdown(markdown);
        if (cancelled) return;
        renderedMarkdown.current = markdown;
        setContent(rendered);
        setError(null);
      } catch (err) {
        if (!cancelled) setError(err instanceof Error ? err.message : 'Preview failed.');
      } finally {
        if (!cancelled) setPending(false);
      }
    }, DEBOUNCE_MS);
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [markdown]);

  return (
    <section
      aria-label="Preview"
      className="border-border bg-bg relative rounded-lg border p-6 lg:h-[75vh] lg:overflow-y-auto"
    >
      <span className="text-muted absolute top-2 right-3 text-xs">
        {pending ? 'Rendering...' : 'Preview'}
      </span>
      {error && (
        <p className="mb-4 rounded-md border border-red-500/40 bg-red-500/10 px-3 py-2 text-sm text-red-600 dark:text-red-400">
          {error}
        </p>
      )}
      <article className="prose prose-blog max-w-none">
        {title && <h1>{title}</h1>}
        {content}
      </article>
    </section>
  );
};

export default LivePreview;
