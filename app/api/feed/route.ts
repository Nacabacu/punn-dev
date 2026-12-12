import RSS from 'rss';

import { BLOG_URL, WEBSITE_URL } from '@/const';
import { getAllPosts } from '@/lib/blog/content';

export const dynamic = 'force-static';

export function GET() {
  const feed = new RSS({
    title: 'Punn',
    description: "Punn's programming blogs",
    site_url: WEBSITE_URL,
    feed_url: `${WEBSITE_URL}/api/feed`,
    image_url: `${WEBSITE_URL}/default-og.png`,
    pubDate: new Date(),
    copyright: `All rights reserved ${new Date().getFullYear()}`,
  });

  for (const post of getAllPosts()) {
    feed.item({
      title: post.title,
      guid: `${WEBSITE_URL}${BLOG_URL}/${post.slug}`,
      url: `${WEBSITE_URL}${BLOG_URL}/${post.slug}`,
      description: post.excerpt,
      date: post.publishedAt,
      categories: post.tags.map((tag) => tag.name),
    });
  }

  return new Response(feed.xml(), {
    headers: { 'Content-Type': 'application/rss+xml' },
  });
}
