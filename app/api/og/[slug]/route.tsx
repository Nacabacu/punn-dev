import { ImageResponse } from 'next/og';

import { getAllPosts, getPost } from '@/lib/blog/content';

export const generateStaticParams = () => getAllPosts().map(({ slug }) => ({ slug }));

// Light-theme tokens from app/globals.css (ImageResponse cannot read CSS variables).
const BG = '#dde3e3';
const FG = '#1c2427';
const MUTED = '#4f5d63';
const ACCENT = '#0070f3';

export async function GET(_request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);

  if (!post) {
    return new Response('Error: post not found', { status: 404 });
  }

  const { ogTitle, title, tags } = post;

  return new ImageResponse(
    <div
      style={{ background: BG, color: FG, borderTop: `16px solid ${ACCENT}` }}
      tw="flex h-full w-full flex-col justify-between p-16"
    >
      <div tw="flex text-4xl font-bold">
        punn<span style={{ color: ACCENT }}>.</span>dev
      </div>
      <div tw="flex text-7xl font-bold leading-tight" style={{ letterSpacing: '-0.02em' }}>
        {ogTitle ?? title}
      </div>
      <div tw="flex">
        {tags.map((tag) => (
          <div
            key={tag.slug}
            style={{ color: MUTED, border: `2px solid ${ACCENT}` }}
            tw="mr-4 flex rounded-full px-6 py-2 text-3xl lowercase"
          >
            {`#${tag.name}`}
          </div>
        ))}
      </div>
    </div>,
    { width: 1200, height: 630 },
  );
}
