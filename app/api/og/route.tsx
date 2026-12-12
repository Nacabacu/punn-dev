import { ImageResponse } from 'next/og';

import { AUTHOR } from '@/const';
import { loadOgFonts, OG_COLORS, OG_SIZE, OgFrame } from '@/lib/og/frame';

export const dynamic = 'force-static';

/** Default share image for pages without their own (home, blog index, tags). */
export async function GET() {
  return new ImageResponse(
    <OgFrame>
      <div tw="flex flex-col">
        <div tw="flex text-8xl font-bold" style={{ letterSpacing: '-0.02em' }}>
          {AUTHOR.name}
        </div>
        <div tw="mt-4 flex text-5xl" style={{ color: OG_COLORS.accent }}>
          {AUTHOR.role}
        </div>
        <div tw="mt-10 flex max-w-4xl text-3xl leading-snug" style={{ color: OG_COLORS.muted }}>
          {AUTHOR.bio}
        </div>
      </div>
    </OgFrame>,
    { ...OG_SIZE, fonts: await loadOgFonts() },
  );
}
