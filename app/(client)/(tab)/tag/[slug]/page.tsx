import { Metadata } from 'next';
import { notFound } from 'next/navigation';

import BlogCard from '@/components/blogCard';
import Header from '@/components/header';
import { DEFAULT_OG_IMAGE, TAG_URL, WEBSITE_URL } from '@/const';
import { getAllTags, getPostsByTag } from '@/lib/blog/content';

interface Params {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export const generateStaticParams = () => getAllTags().map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  return {
    title: `#${slug}`,
    description: `Posts with the tag ${slug}`,
    openGraph: {
      title: `#${slug}`,
      description: `Posts with the tag ${slug}`,
      type: 'website',
      locale: 'en_US',
      url: `${WEBSITE_URL}${TAG_URL}/${slug}`,
      siteName: 'Punn.dev',
      images: {
        url: DEFAULT_OG_IMAGE,
        width: 1200,
        height: 630,
        type: 'image/png',
      },
    },
  };
}

const TagPage = async ({ params }: Params) => {
  const { slug } = await params;
  const posts = getPostsByTag(slug);

  if (posts.length === 0) {
    notFound();
  }

  return (
    <>
      <Header title={`#${slug}`} />
      <div className="flex w-full flex-col gap-4">
        {posts.map((post) => (
          <BlogCard key={post.slug} post={post} />
        ))}
      </div>
    </>
  );
};

export default TagPage;
