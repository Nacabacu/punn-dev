import { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';

import TagChip from '@/components/tagChip';
import TextLink from '@/components/textLink';
import { AUTHOR, BLOG_URL, BLOGS_URL, HOME_URL, WEBSITE_URL } from '@/const';
import { getAdjacentPosts, getAllPosts, getPost } from '@/lib/blog/content';
import { getOutline, type OutlineItem } from '@/lib/blog/outline';
import { renderMarkdown } from '@/lib/blog/render';
import type { PostMeta } from '@/lib/blog/types';
import { formatDate } from '@/utils/date';

interface Params {
  params: Promise<{ slug: string }>;
}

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

const AdjacentLink = ({
  post,
  label,
  align,
}: {
  post?: PostMeta;
  label: string;
  align: 'left' | 'right';
}) =>
  post ? (
    <Link
      href={`${BLOG_URL}/${post.slug}`}
      className={`group border-border hover:border-accent flex flex-1 flex-col gap-1 rounded-lg border p-4 transition-colors ${align === 'right' ? 'sm:text-right' : ''}`}
    >
      <span className="text-muted font-mono text-xs">{label}</span>
      <span className="group-hover:text-link font-medium text-pretty transition-colors">
        {post.title}
      </span>
    </Link>
  ) : (
    <span className="hidden flex-1 sm:block" />
  );

// Short posts don't need an outline; it appears once a post has this many sections.
const OUTLINE_MIN_HEADINGS = 4;

const Outline = ({ items }: { items: OutlineItem[] }) => (
  <nav aria-labelledby="outline-title" className="border-border mb-10 border-b pb-8">
    <h2 id="outline-title" className="text-muted mb-3 text-sm font-medium">
      On this page
    </h2>
    <ol className="flex flex-col gap-1 text-sm">
      {items.map((item) => (
        <li key={item.id} className={item.depth === 3 ? 'pl-4' : undefined}>
          <a
            href={`#${item.id}`}
            className="hover:text-link -my-1 inline-block py-1 underline-offset-4 hover:underline"
          >
            {item.text}
          </a>
        </li>
      ))}
    </ol>
  </nav>
);

const AuthorNote = () => (
  <aside
    aria-label="About the author"
    className="border-border bg-surface mt-16 flex flex-col gap-3 rounded-lg border p-5"
  >
    <p className="font-medium">
      Written by{' '}
      <Link href={HOME_URL} className="text-link underline-offset-4 hover:underline">
        {AUTHOR.name}
      </Link>
      , {AUTHOR.role}.
    </p>
    <p className="text-muted text-sm leading-6">{AUTHOR.bio}</p>
    <p className="flex gap-5 text-sm">
      <a
        href={AUTHOR.github}
        target="_blank"
        rel="noopener noreferrer"
        className="text-link -my-2 inline-block py-2 underline-offset-4 hover:underline"
      >
        GitHub
      </a>
      <a
        href={AUTHOR.linkedin}
        target="_blank"
        rel="noopener noreferrer"
        className="text-link -my-2 inline-block py-2 underline-offset-4 hover:underline"
      >
        LinkedIn
      </a>
    </p>
  </aside>
);

const BlogPage = async ({ params }: Params) => {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) {
    notFound();
  }

  const content = await renderMarkdown(post.body);
  const { newer, older } = getAdjacentPosts(post.slug);
  const outline = getOutline(post.body);

  return (
    <article className="pt-10 sm:pt-14">
      <header className="border-border mb-10 border-b pb-8">
        <TextLink href={BLOGS_URL} direction="back">
          All posts
        </TextLink>
        <h1 className="mt-6 text-3xl leading-tight font-bold tracking-tight text-balance sm:text-4xl">
          {post.title}
        </h1>
        <p className="text-muted mt-4 font-mono text-sm">
          <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
          <span className="mx-2">·</span>
          {post.readingMinutes} min read
        </p>
        {post.tags.length > 0 && (
          <div className="mt-5 flex flex-wrap gap-2">
            {post.tags.map((tag) => (
              <TagChip key={tag.slug} tag={tag} />
            ))}
          </div>
        )}
      </header>

      {outline.length >= OUTLINE_MIN_HEADINGS && <Outline items={outline} />}

      <div className="prose prose-blog sm:prose-lg max-w-none">{content}</div>

      <AuthorNote />

      {(newer || older) && (
        <nav aria-label="More posts" className="mt-8 flex flex-col gap-3 sm:flex-row">
          <AdjacentLink post={older} label="Previous post" align="left" />
          <AdjacentLink post={newer} label="Next post" align="right" />
        </nav>
      )}
    </article>
  );
};

export default BlogPage;
