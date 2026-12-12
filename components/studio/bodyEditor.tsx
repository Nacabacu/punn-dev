'use client';

import { faImage } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { useRef, useState, type ClipboardEvent, type DragEvent } from 'react';

import { uploadImage } from '@/app/(studio)/studio/actions';

/** Same limit as `MAX_IMAGE_BYTES` in lib/blog/writer.ts (checked again on the server). */
const MAX_IMAGE_BYTES = 10 * 1024 * 1024;

interface Props {
  value: string;
  onChange: (value: string) => void;
  /** Images are stored under public/images/blog/<slug>/, so uploads need a slug. */
  slug: string;
}

/** Markdown textarea with image upload (button, drag-and-drop or paste). */
const BodyEditor = ({ value, onChange, slug }: Props) => {
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  /**
   * Inserts `markdown` as its own paragraph at the cursor (so an image becomes a <figure>),
   * reading the textarea's latest value.
   */
  const insertAtCursor = (markdown: string) => {
    const el = textareaRef.current;
    const current = el?.value ?? value;
    const start = el?.selectionStart ?? current.length;
    const end = el?.selectionEnd ?? current.length;
    const before = current.slice(0, start);
    const after = current.slice(end);
    const lead = !before || before.endsWith('\n\n') ? '' : before.endsWith('\n') ? '\n' : '\n\n';
    const trail = after.startsWith('\n\n') ? '' : after.startsWith('\n') ? '\n' : '\n\n';
    const text = lead + markdown + trail;
    onChange(before + text + after);
    requestAnimationFrame(() => {
      el?.focus();
      el?.setSelectionRange(start + text.length, start + text.length);
    });
  };

  const upload = async (files: File[]) => {
    const images = files.filter((file) => file.type.startsWith('image/'));
    if (!images.length) return;
    if (!slug) {
      setMessage('Add a title (or slug) before uploading images.');
      return;
    }
    setUploading(true);
    setMessage(null);
    for (const file of images) {
      if (file.size > MAX_IMAGE_BYTES) {
        setMessage(`${file.name} is larger than 10 MB.`);
        continue;
      }
      const formData = new FormData();
      formData.set('slug', slug);
      formData.set('file', file);
      try {
        const result = await uploadImage(formData);
        if (result.ok) insertAtCursor(`![${result.alt}](${result.url})`);
        else setMessage(result.error);
      } catch {
        setMessage(
          `Uploading ${file.name} failed. Server Actions accept 1 MB bodies by default; raise experimental.serverActions.bodySizeLimit in next.config.mjs for larger images.`,
        );
      }
    }
    setUploading(false);
  };

  const handleDrop = (event: DragEvent<HTMLTextAreaElement>) => {
    if (!event.dataTransfer.files.length) return;
    event.preventDefault();
    void upload([...event.dataTransfer.files]);
  };

  const handlePaste = (event: ClipboardEvent<HTMLTextAreaElement>) => {
    const files = [...event.clipboardData.files].filter((file) => file.type.startsWith('image/'));
    if (!files.length) return;
    event.preventDefault();
    void upload(files);
  };

  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center gap-3 text-sm">
        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          disabled={uploading}
          className="border-border bg-surface hover:bg-accent-soft flex items-center gap-2 rounded-md border px-3 py-1.5 disabled:opacity-50"
        >
          <FontAwesomeIcon icon={faImage} />
          {uploading ? 'Uploading...' : 'Insert image'}
        </button>
        <span className="text-muted text-xs">or drop / paste images into the editor</span>
        <input
          ref={fileInputRef}
          type="file"
          accept="image/png,image/jpeg,image/gif,image/webp,image/avif,image/svg+xml"
          multiple
          hidden
          onChange={(event) => {
            void upload([...(event.target.files ?? [])]);
            event.target.value = '';
          }}
        />
      </div>
      {message && <p className="text-sm text-red-600 dark:text-red-400">{message}</p>}
      <textarea
        ref={textareaRef}
        name="body"
        aria-label="Markdown body"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        onDragOver={(event) => {
          if (event.dataTransfer.types.includes('Files')) event.preventDefault();
        }}
        onDrop={handleDrop}
        onPaste={handlePaste}
        spellCheck
        placeholder="Write markdown..."
        className="border-border bg-surface focus:border-accent h-[60vh] w-full resize-y rounded-lg border p-4 font-mono text-sm leading-6 outline-none lg:h-[calc(75vh-2.75rem)]"
      />
    </div>
  );
};

export default BodyEditor;
