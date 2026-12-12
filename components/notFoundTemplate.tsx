'use client';

import Link from 'next/link';
import { useSyncExternalStore } from 'react';

import { BLOGS_URL, HOME_URL } from '@/const';

/** One is picked at random on each page load. */
export const NOT_FOUND_MESSAGES = [
  'This page took a wrong turn somewhere.',
  'Nothing here but an empty <div>.',
  'This page returned undefined.',
  'Looks like this link wandered off.',
  "Even git log can't find this one.",
  'This page was garbage collected.',
  'This page is still sitting in drafts.',
  'Somebody forgot to commit this page.',
  "You've reached the end of the internet. Well, of this site.",
  'This route exists only in your imagination.',
];

// Picked once per page load. The server render uses the first message; the client swaps in
// the random one after hydration, so there is no hydration mismatch.
const randomIndex = Math.floor(Math.random() * NOT_FOUND_MESSAGES.length);
const noop = () => () => {};

const LINKS = [
  { url: BLOGS_URL, label: 'Browse all posts' },
  { url: HOME_URL, label: 'Back home' },
];

const NotFoundTemplate = () => {
  const index = useSyncExternalStore(
    noop,
    () => randomIndex,
    () => 0,
  );

  return (
    <div className="flex grow flex-col items-center justify-center px-6 py-24 text-center">
      <p className="text-accent font-mono text-6xl font-bold">404</p>
      <h1 className="mt-4 max-w-md text-xl font-semibold">{NOT_FOUND_MESSAGES[index]}</h1>
      <p className="text-muted mt-2 text-sm">The page you asked for doesn&apos;t exist.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        {LINKS.map(({ url, label }, i) => (
          <Link
            key={url}
            href={url}
            className={
              i === 0
                ? 'bg-accent text-accent-fg rounded-full px-5 py-2.5 text-sm font-medium transition-opacity hover:opacity-90'
                : 'border-border hover:border-accent hover:text-link rounded-full border px-5 py-2.5 text-sm transition-colors'
            }
          >
            {label}
          </Link>
        ))}
      </div>
    </div>
  );
};

export default NotFoundTemplate;
