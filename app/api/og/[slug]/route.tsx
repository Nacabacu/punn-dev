import { ImageResponse } from 'next/og';

import { AUTHOR } from '@/const';
import { getAllPosts, getPost } from '@/lib/blog/content';
import { loadOgFonts, OG_COLORS, OG_SIZE, OgFrame } from '@/lib/og/frame';
import { formatDate } from '@/utils/date';

export const generateStaticParams = () => getAllPosts().map(({ slug }) => ({ slug }));

/** Share image for one post: title, date, reading time and tags. */
export async function GET(_request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);

  if (!post) {
    return new Response('Error: post not found', { status: 404 });
  }

  const { ogTitle, title, tags, publishedAt, readingMinutes } = post;

  return new ImageResponse(
    <OgFrame meta={`${formatDate(publishedAt)} · ${readingMinutes} min read`}>
      <div
        tw="flex text-7xl font-bold"
        style={{ letterSpacing: '-0.02em', lineHeight: 1.1, textWrap: 'balance' }}
      >
        {ogTitle ?? title}
      </div>
      <div tw="flex w-full items-center justify-between">
        <div tw="flex">
          {tags.map((tag) => (
            <div
              key={tag.slug}
              style={{
                color: OG_COLORS.muted,
                background: OG_COLORS.surface,
                border: `2px solid ${OG_COLORS.border}`,
                fontFamily: 'Geist Mono',
              }}
              tw="mr-4 flex rounded-full px-6 py-2 text-2xl lowercase"
            >
              {`#${tag.name}`}
            </div>
          ))}
        </div>
        <div tw="flex text-2xl" style={{ color: OG_COLORS.muted }}>
          {AUTHOR.name}
        </div>
      </div>
    </OgFrame>,
    { ...OG_SIZE, fonts: await loadOgFonts() },
  );
}
