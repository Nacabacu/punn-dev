import { Metadata } from 'next';
import { notFound } from 'next/navigation';

import Header from '@/components/header';
import TagButton from '@/components/tagButton';
import { BLOG_URL, WEBSITE_URL } from '@/const';
import { getAllPosts, getPost } from '@/lib/blog/content';
import { renderMarkdown } from '@/lib/blog/render';
import { formatDate } from '@/utils/date';

interface Params {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export const generateStaticParams = () => getAllPosts().map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Params): Promise<Metadata | undefined> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) {
    return;
  }

  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: 'article',
      publishedTime: post.publishedAt,
      tags: post.tags.map((tag) => tag.name),
      locale: 'en_US',
      url: `${WEBSITE_URL}${BLOG_URL}/${post.slug}`,
      siteName: 'Punn.dev',
      images: {
        url: `${WEBSITE_URL}/api/og/${post.slug}`,
        width: 1200,
        height: 630,
      },
    },
  };
}

const BlogPage = async ({ params }: Params) => {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) {
    notFound();
  }

  const content = await renderMarkdown(post.body);
  const proseBaseStyle = 'prose prose-stone dark:prose-invert';
  const prosePTagStyle =
    'prose-p:text-md prose-p:leading-7 sm:prose-p:text-lg sm:prose-p:leading-8';
  const proseBlockquoteStyle =
    'prose-blockquote:text-md prose-blockquote:leading-7 sm:prose-blockquote:text-lg sm:prose-blockquote:leading-8';
  const proseLiStyle =
    'prose-li:text-md prose-li:leading-7 sm:prose-li:text-lg sm:prose-li:leading-8';
  const proseH4Style = 'prose-h4:text-lg prose-h4:leading-9';
  const articleStyle = `w-full text-start ${proseBaseStyle} ${prosePTagStyle} ${proseBlockquoteStyle} ${proseLiStyle} ${proseH4Style}`;

  return (
    <>
      <Header title={post.title} />
      <time dateTime={post.publishedAt} className="text-primary dark:text-primaryDark text-center">
        {formatDate(post.publishedAt)}
      </time>
      <div className="mt-4 mb-8 text-center">
        {post.tags.map((tag) => (
          <TagButton key={tag.slug} name={tag.name} slug={tag.slug} />
        ))}
      </div>
      <article className={articleStyle}>{content}</article>
    </>
  );
};

export default BlogPage;
