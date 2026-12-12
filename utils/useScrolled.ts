'use client';

import { useSyncExternalStore } from 'react';

const subscribe = (onChange: () => void) => {
  window.addEventListener('scroll', onChange, { passive: true });
  return () => window.removeEventListener('scroll', onChange);
};

/** True once the page is scrolled past `offset` pixels. Always false during SSR. */
export const useScrolled = (offset: number) =>
  useSyncExternalStore(
    subscribe,
    () => window.scrollY > offset,
    () => false,
  );
