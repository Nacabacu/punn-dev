import { Metadata } from 'next';
import { notFound } from 'next/navigation';

import Header from '@/components/header';
import PostList from '@/components/postList';
import { DEFAULT_OG_IMAGE, TAG_URL, WEBSITE_URL } from '@/const';
import { getAllTags, getPostsByTag, getTag } from '@/lib/blog/content';

interface Params {
  params: Promise<{ slug: string }>;
}

export const generateStaticParams = () => getAllTags().map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  if (getPostsByTag(slug).length === 0) {
    return { title: 'Page not found' };
  }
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

  const tag = getTag(slug);

  return (
    <>
      <Header
        title={<span className="lowercase">#{tag?.name ?? slug}</span>}
        description={`${posts.length} ${posts.length === 1 ? 'post' : 'posts'}`}
      />
      <PostList posts={posts} headingAs="h2" />
    </>
  );
};

export default TagPage;
