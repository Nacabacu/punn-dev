import Link from 'next/link';

import { BLOGS_URL, HOME_URL } from '@/const';

const LINKS = [
  { url: BLOGS_URL, label: 'Browse all posts' },
  { url: HOME_URL, label: 'Back home' },
];

const NotFoundTemplate = () => (
  <div className="flex grow flex-col items-center justify-center px-6 py-24 text-center">
    <p className="text-accent font-mono text-6xl font-bold">404</p>
    <h1 className="mt-4 max-w-md text-xl font-semibold">Nothing here but an empty &lt;div&gt;.</h1>
    <p className="text-muted mt-2 text-sm">
      Oh, actually, it&apos;s not empty. But there&apos;s nothing here anyway.
    </p>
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

export default NotFoundTemplate;
