import Link from 'next/link';

import { BLOG_URL } from '@/const';
import type { PostMeta } from '@/lib/blog/types';
import { formatDate, formatDayMonth } from '@/utils/date';

interface PostListProps {
  posts: PostMeta[];
  showExcerpt?: boolean;
  /** One level below the section heading the list sits under. */
  headingAs?: 'h2' | 'h3';
  /** Inside a year group the year is already shown, so dates drop it. */
  dateFormat?: 'full' | 'dayMonth';
}

const PostList = ({
  posts,
  showExcerpt = true,
  headingAs: Title = 'h3',
  dateFormat = 'full',
}: PostListProps) => (
  <ul className="-mx-3 flex flex-col">
    {posts.map((post) => (
      <li key={post.slug}>
        <Link
          href={`${BLOG_URL}/${post.slug}`}
          className="group hover:bg-surface flex flex-col gap-1 rounded-lg px-3 py-3 transition-colors sm:flex-row sm:gap-6"
        >
          <time
            dateTime={post.publishedAt}
            className={`text-muted shrink-0 pt-0.5 font-mono text-sm ${dateFormat === 'full' ? 'sm:w-28' : 'sm:w-16'}`}
          >
            {dateFormat === 'full'
              ? formatDate(post.publishedAt)
              : formatDayMonth(post.publishedAt)}
          </time>
          <div className="min-w-0">
            <Title className="group-hover:text-link font-medium transition-colors">
              {post.title}
              {post.draft && (
                <span className="bg-accent-soft text-link ml-2 rounded px-1.5 py-0.5 align-middle font-mono text-[10px] uppercase">
                  draft
                </span>
              )}
            </Title>
            {showExcerpt && post.excerpt && (
              <p className="text-muted mt-1 line-clamp-2 max-w-[68ch] text-sm">{post.excerpt}</p>
            )}
          </div>
        </Link>
      </li>
    ))}
  </ul>
);

export default PostList;
