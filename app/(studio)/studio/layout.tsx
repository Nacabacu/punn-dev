import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';

import { isDev } from '@/lib/blog/writer';

export const metadata: Metadata = {
  title: 'Studio',
  robots: { index: false, follow: false },
};

/** Local authoring studio. It does not exist outside `next dev`. */
const StudioLayout = ({ children }: { children: React.ReactNode }) => {
  if (!isDev()) notFound();

  return (
    <div className="min-h-screen">
      <header className="border-border bg-surface border-b">
        <nav className="mx-auto flex max-w-7xl items-center gap-6 px-4 py-3 text-sm">
          <Link href="/studio" className="font-semibold">
            Studio
          </Link>
          <span className="text-muted">Local only. Commit and push to publish.</span>
          <Link href="/" className="text-link ml-auto hover:underline">
            Back to site
          </Link>
        </nav>
      </header>
      <main className="mx-auto max-w-7xl px-4 py-8">{children}</main>
    </div>
  );
};

export default StudioLayout;
