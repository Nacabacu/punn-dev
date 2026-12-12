import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

import type { ReactNode } from 'react';

export const OG_SIZE = { width: 1200, height: 630 };

// Light-theme tokens from app/globals.css (ImageResponse cannot read CSS variables).
export const OG_COLORS = {
  bg: '#dde3e3',
  surface: '#e9eeee',
  border: '#c2cbcb',
  fg: '#1c2427',
  muted: '#4f5d63',
  accent: '#0070f3',
};

const font = (file: string) => readFile(join(process.cwd(), 'assets/fonts', file));

/** Geist and Geist Mono, the site's own typefaces. Read once per process. */
export const loadOgFonts = async () => {
  const [regular, bold, mono] = await Promise.all([
    font('Geist-400.ttf'),
    font('Geist-700.ttf'),
    font('GeistMono-400.ttf'),
  ]);
  return [
    { name: 'Geist', data: regular, weight: 400 as const, style: 'normal' as const },
    { name: 'Geist', data: bold, weight: 700 as const, style: 'normal' as const },
    { name: 'Geist Mono', data: mono, weight: 400 as const, style: 'normal' as const },
  ];
};

/** Shared card layout: wordmark and an optional meta line on top, content below. */
export const OgFrame = ({ meta, children }: { meta?: string; children: ReactNode }) => (
  <div
    style={{ background: OG_COLORS.bg, color: OG_COLORS.fg, fontFamily: 'Geist' }}
    tw="flex h-full w-full flex-col justify-between px-20 py-16"
  >
    <div tw="flex w-full items-center justify-between">
      <div tw="flex text-4xl font-bold" style={{ letterSpacing: '-0.02em' }}>
        punn<span style={{ color: OG_COLORS.accent }}>.</span>dev
      </div>
      {meta && (
        <div tw="flex text-2xl" style={{ color: OG_COLORS.muted, fontFamily: 'Geist Mono' }}>
          {meta}
        </div>
      )}
    </div>
    {children}
  </div>
);
