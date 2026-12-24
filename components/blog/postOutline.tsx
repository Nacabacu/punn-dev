'use client';

import clsx from 'clsx';
import { useRef, useSyncExternalStore } from 'react';

import type { OutlineItem } from '@/lib/blog/outline';

interface PostOutlineProps {
  items: OutlineItem[];
  /** Id of an element placed right after the post body; the docked outline hides once it is reached. */
  endId: string;
}

// The sticky header is 4rem tall; anything above this line counts as scrolled past.
const HEADER_OFFSET = 80;

const subscribe = (onChange: () => void) => {
  window.addEventListener('scroll', onChange, { passive: true });
  window.addEventListener('resize', onChange);
  return () => {
    window.removeEventListener('scroll', onChange);
    window.removeEventListener('resize', onChange);
  };
};

const OutlineList = ({
  items,
  activeId,
  tabbable = true,
}: {
  items: OutlineItem[];
  activeId?: string;
  tabbable?: boolean;
}) => (
  <ol className="flex flex-col gap-1 text-sm">
    {items.map((item) => {
      const active = item.id === activeId;
      return (
        <li key={item.id} className={item.depth === 3 ? 'pl-4' : undefined}>
          <a
            href={`#${item.id}`}
            data-track="outline_link_clicked"
            data-track-section={item.text}
            tabIndex={tabbable ? undefined : -1}
            aria-current={active ? 'location' : undefined}
            className={clsx(
              'hover:text-link -my-1 inline-block py-1 underline-offset-4 transition-colors hover:underline',
              active && 'text-link font-medium',
            )}
          >
            {item.text}
          </a>
        </li>
      );
    })}
  </ol>
);

/**
 * "On this page" for long posts. It first sits in the reading flow under the post header.
 * On wide screens (xl), once that inline copy scrolls under the header, a copy docks in the left
 * margin, follows the reader and marks the current section; it leaves again at the end of the post.
 * Narrow screens only ever show the inline copy.
 */
const PostOutline = ({ items, endId }: PostOutlineProps) => {
  const inlineRef = useRef<HTMLElement>(null);

  const docked = useSyncExternalStore(
    subscribe,
    () => {
      const inline = inlineRef.current;
      const end = document.getElementById(endId);
      if (!inline || !end) return false;
      const pastInline = inline.getBoundingClientRect().bottom < HEADER_OFFSET;
      const beforeEnd = end.getBoundingClientRect().top > window.innerHeight * 0.55;
      return pastInline && beforeEnd;
    },
    () => false,
  );

  // The current section is the last heading at or above the line where a clicked heading lands
  // (the page's scroll-padding-top), so following an outline link marks that link, not the one before.
  const activeId = useSyncExternalStore(
    subscribe,
    () => {
      const landing =
        parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || HEADER_OFFSET;
      let current = items[0]?.id ?? '';
      for (const item of items) {
        const heading = document.getElementById(item.id);
        if (heading && heading.getBoundingClientRect().top <= landing + 8) current = item.id;
      }
      return current;
    },
    () => '',
  );

  return (
    <>
      <nav
        ref={inlineRef}
        aria-labelledby="outline-title"
        className="border-border mb-10 border-b pb-8"
      >
        <h2 id="outline-title" className="text-muted mb-3 text-sm font-medium">
          On this page
        </h2>
        <OutlineList items={items} />
      </nav>

      {/* Docked copy: duplicates the inline list for sighted mouse/touch users on wide screens. */}
      <aside
        aria-hidden
        inert={!docked}
        className={clsx(
          'fixed top-24 hidden max-h-[calc(100dvh-8rem)] w-52 overflow-y-auto xl:block',
          'left-[calc((100vw-42rem)/2-16rem)]',
          'transition-[opacity,translate] duration-300 ease-out motion-reduce:transition-none',
          docked ? 'translate-x-0 opacity-100' : 'pointer-events-none -translate-x-3 opacity-0',
        )}
      >
        <p className="text-muted mb-3 text-sm font-medium">On this page</p>
        <OutlineList items={items} activeId={activeId} tabbable={false} />
      </aside>
    </>
  );
};

export default PostOutline;
