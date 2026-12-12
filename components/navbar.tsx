'use client';

import clsx from 'clsx';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

import { BLOG_URL, BLOGS_URL, HOME_URL, TAG_URL } from '@/const';

import Container from './container';
import ThemeSwitch from './themeSwitch';
import Webring from './webring';

// Tags lives in the footer until tags hold more than one post each.
const LINKS = [{ name: 'Blog', url: BLOGS_URL, match: [BLOGS_URL, BLOG_URL, TAG_URL] }];

const isActive = (pathname: string, prefixes: string[]) =>
  prefixes.some((prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`));

const Navbar = () => {
  const pathname = usePathname();

  return (
    <header
      className={clsx(
        'bg-bg/80 sticky top-0 z-50 border-b backdrop-blur-md transition-colors',
        pathname === HOME_URL ? 'border-transparent' : 'border-border',
      )}
    >
      <Container className="flex h-16 items-center justify-between">
        <Link href={HOME_URL} className="text-lg font-semibold tracking-tight" title="Home">
          punn<span className="text-accent">.</span>dev
        </Link>
        <nav aria-label="Main" className="flex items-center gap-1 sm:gap-2">
          {LINKS.map(({ name, url, match }) => {
            const active = isActive(pathname, match);
            return (
              <Link
                key={name}
                href={url}
                aria-current={active ? 'page' : undefined}
                className={clsx(
                  'rounded-md px-3 py-2.5 text-sm transition-colors sm:px-2.5 sm:py-1.5',
                  active ? 'text-fg bg-surface font-medium' : 'text-muted hover:text-fg',
                )}
              >
                {name}
              </Link>
            );
          })}
          <span className="bg-border mx-1 h-5 w-px" aria-hidden />
          <Webring />
          <ThemeSwitch />
        </nav>
      </Container>
    </header>
  );
};

export default Navbar;
