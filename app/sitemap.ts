import { MetadataRoute } from 'next';

import { BLOGS_URL, BLOG_URL, PROJECTS_URL, TAG_URL, WEBSITE_URL } from '@/const';
import { getAllPosts, getAllTags } from '@/lib/blog/content';

export default function sitemap(): MetadataRoute.Sitemap {
  const postUrls = getAllPosts().map((post) => ({
    url: `${WEBSITE_URL}${BLOG_URL}/${post.slug}`,
    lastModified: new Date(post.publishedAt).toISOString(),
  }));

  const tagUrls = getAllTags().map((tag) => ({
    url: `${WEBSITE_URL}${TAG_URL}/${tag.slug}`,
  }));

  return [
    { url: WEBSITE_URL },
    { url: `${WEBSITE_URL}${BLOGS_URL}` },
    { url: `${WEBSITE_URL}${PROJECTS_URL}` },
    { url: `${WEBSITE_URL}${TAG_URL}` },
    ...postUrls,
    ...tagUrls,
  ];
}
